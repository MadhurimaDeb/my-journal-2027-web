-- Review migration. Requires journals(owner uuid, journal jsonb), journal_access()
-- and journal_history(point_id) returning the current member's recovery points.
begin;
create schema if not exists journal_private;
revoke all on schema journal_private from public, anon, authenticated;
create table journal_private.media (
 owner uuid not null references auth.users(id) on delete cascade,
 id uuid not null,
 image text not null check (length(image) between 27 and 700000 and image ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+={0,2}$'),
 created timestamptz not null default now(),
 primary key(owner,id)
);
alter table journal_private.media enable row level security;
revoke all on journal_private.media from public, anon, authenticated;

create function public.journal_media_e1(op text, expected_owner uuid, media_id uuid default null, payload text default null)
returns text language plpgsql security definer set search_path='' as $$
declare
 u uuid:=auth.uid();
 img text;
 doc jsonb;
 points jsonb;
 point jsonb;
 refs text[]:='{}';
 n integer;
begin
 if u is null or u is distinct from expected_owner or coalesce(public.journal_access()::text,'') not in ('owner','approved') then raise exception 'Access denied'; end if;
 if op='read' then
  select image into strict img from journal_private.media where owner=u and id=media_id;
  return img;
 end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(u::text, 817));
 if op='put' then
  select image into img from journal_private.media where owner=u and id=media_id;
  if found then
   if img is distinct from payload then raise exception 'Photo conflict'; end if;
   return 'ok';
  end if;
  if (select coalesce(sum(octet_length(image)),0)+octet_length(payload)>16000000 or count(*)>=200 from journal_private.media where owner=u) then
   raise exception 'Photo capacity reached';
  end if;
  insert into journal_private.media(owner,id,image) values(u,media_id,payload);
  return 'ok';
 elsif op='prune' then
  select journal into strict doc from public.journals where owner=u;
  points:=public.journal_history(point_id=>null)::jsonb;
  if jsonb_typeof(points) is distinct from 'array' then raise exception 'History unavailable'; end if;
  for point in select value from jsonb_array_elements(points || '[{}]'::jsonb) loop
   if point <> '{}'::jsonb then
    if point->>'id' is null then raise exception 'Invalid recovery point'; end if;
    execute format('select public.journal_history(point_id=>%L)::jsonb',point->>'id') into doc;
   else
    select journal into strict doc from public.journals where owner=u;
   end if;
   if jsonb_typeof(doc->'rows') is distinct from 'array' then raise exception 'Invalid journal'; end if;
   refs:=refs || array(select jsonb_path_query(doc,'$.rows[*]._album[*].id') #>> '{}');
  end loop;
  delete from journal_private.media where owner=u and created<now()-interval '24 hours' and not(id::text=any(refs));
  get diagnostics n=row_count;
  return n::text;
 end if;
 raise exception 'Invalid operation';
end $$;
revoke all on function public.journal_media_e1(text,uuid,uuid,text) from public,anon;
grant execute on function public.journal_media_e1(text,uuid,uuid,text) to authenticated;

create function journal_private.check_media() returns trigger language plpgsql security definer set search_path='' as $$
declare photo jsonb;
begin
 if jsonb_path_exists(new.journal,'$.rows[*]._album[*]') then
  if auth.uid() is not null and auth.uid() is distinct from new.owner then raise exception 'Access denied'; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(new.owner::text,817));
  for photo in select jsonb_path_query(new.journal,'$.rows[*]._album[*]') loop
   if photo ? 'src' or not exists(select 1 from journal_private.media where owner=new.owner and id=(photo->>'id')::uuid) then
    raise exception 'Unavailable photo';
   end if;
  end loop;
 end if;
 return new;
end $$;
revoke all on function journal_private.check_media() from public,anon,authenticated;
create trigger check_media_e1 before insert or update of journal on public.journals for each row execute function journal_private.check_media();
commit;
