begin;
set local lock_timeout='3s';
create table journal_g1.feedback_clock(
 member uuid primary key references auth.users(id) on delete cascade,
 opened timestamptz not null default now()
);
create table journal_g1.feedback_seen(
 member uuid references auth.users(id) on delete cascade,
 occasion text not null, primary key(member,occasion)
);
-- No account key, email, member identifier or payment reference in analytics.
create table journal_g1.feedback_notes(
 day date not null default (now() at time zone 'UTC')::date,
 moment text not null check(moment in ('week','cancel','expired','delete')),
 stars integer not null check(stars between 1 and 5),
 reason text not null check(reason in ('ease','features','price','time','privacy','technical','other')),
 note text not null check(length(note)<=500)
);
alter table journal_g1.feedback_clock enable row level security;
alter table journal_g1.feedback_seen enable row level security;
alter table journal_g1.feedback_notes enable row level security;
revoke all on journal_g1.feedback_clock,journal_g1.feedback_seen,journal_g1.feedback_notes from public,anon,authenticated;
create function journal_g1.feedback_impl(op text, expected uuid, p jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 u uuid:=auth.uid(); m journal_private.members%rowtype; deletion timestamptz;
 since_use timestamptz; kind text; occasion_key text; anchor timestamptz;
begin
 if u is null or expected is distinct from u or not exists(
   select from auth.users where id=u and email_confirmed_at is not null and deleted_at is null
   and (banned_until is null or banned_until<=now())
 ) then raise exception 'Access unavailable'; end if;
 if exists(select from journal_private.manager where id=u) then
  if op<>'analytics' then return '{}'::jsonb; end if;
  return jsonb_build_object(
   'groups',coalesce((select jsonb_agg(to_jsonb(g)) from
    (select moment,reason,stars,count(*) as n from journal_g1.feedback_notes group by moment,reason,stars) g),'[]'::jsonb),
   'comments',coalesce((select jsonb_agg(to_jsonb(c)) from
    (select day,moment,reason,stars,note from journal_g1.feedback_notes where note<>'' order by day desc limit 100) c),'[]'::jsonb));
 end if;
 if op is null or op not in ('check','send','skip') then raise exception 'Access unavailable'; end if;
 select * into m from journal_private.members where uid=u;
 select erase_after into deletion from journal_private.preferences where uid=u;
 if deletion is not null then kind:='delete';anchor:=deletion;
 elsif m.cancelled then kind:='cancel';anchor:=m.started;
 elsif m.plan='monthly' and m.ends<=now() and not coalesce(m.paused,false) then
  if not exists(select from journal_private.orders where uid=u and state='pending' and plan in ('monthly','lifetime')) then
   kind:='expired';anchor:=m.ends;
  end if;
 elsif m.plan is not null and not coalesce(m.paused,false) then
  select opened into since_use from journal_g1.feedback_clock where member=u;
  if since_use is null and op='check' and public.journal_access()='approved' then
   insert into journal_g1.feedback_clock(member) values(u) on conflict do nothing;
  elsif since_use<=now()-interval '7 days' then kind:='week';end if;
 end if;
 if kind is null then return '{}'::jsonb; end if;
 occasion_key:=kind||coalesce(extract(epoch from anchor)::text,'');
 if exists(select from journal_g1.feedback_seen where member=u and occasion=occasion_key) then return '{}'::jsonb;end if;
 if op='check' then return jsonb_build_object('kind',kind,'key',occasion_key); end if;
 if (p->>'key') is distinct from occasion_key then raise exception 'Feedback window changed';end if;
 insert into journal_g1.feedback_seen values(u,occasion_key) on conflict do nothing;
 if not found then return '{}'::jsonb;end if;
 if op='send' then
  if coalesce(p->>'stars','') !~ '^[1-5]$' or jsonb_typeof(p->'note') is distinct from 'string' then raise exception 'Invalid response'; end if;
  insert into journal_g1.feedback_notes(moment,stars,reason,note)
   values(kind,(p->>'stars')::integer,p->>'reason',trim(p->>'note'));
 end if;
 return jsonb_build_object('saved',true);
end $$;
create function public.journal_feedback15(op text,expected uuid,p jsonb default '{}'::jsonb)
returns jsonb language sql security invoker set search_path='' as $$
 select journal_g1.feedback_impl(op,expected,p)
$$;
revoke all on function journal_g1.feedback_impl(text,uuid,jsonb),public.journal_feedback15(text,uuid,jsonb) from public,anon,authenticated;
grant execute on function journal_g1.feedback_impl(text,uuid,jsonb),public.journal_feedback15(text,uuid,jsonb) to authenticated;
notify pgrst,'reload schema';
commit;
