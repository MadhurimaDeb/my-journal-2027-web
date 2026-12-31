-- G1 + G2 + G3 REVIEW ONLY. Replace the empty entitlement view with a trusted, live
-- membership projection before deployment. No journal or billing table writes.
begin;
create schema journal_g1;
revoke all on schema journal_g1 from public,anon,authenticated;
grant usage on schema journal_g1 to authenticated;
-- One row per account, including free verified invitees. Missing rows deny.
create view journal_g1.entitlements as
 select null::uuid uid, false::boolean blocked, false::boolean paused,
 null::text plan,null::timestamptz ends where false;
create view journal_g1.eligible as
 select u.id uid,lower(trim(u.email)) email,
 (not e.paused and (e.plan in ('owner','lifetime') or
  (e.plan='monthly' and e.ends>clock_timestamp()))) is_host
 from auth.users u join journal_g1.entitlements e on e.uid=u.id
 where not e.blocked and u.email_confirmed_at is not null and nullif(trim(u.email),'') is not null
 and u.deleted_at is null and (u.banned_until is null or u.banned_until<=clock_timestamp());

create table journal_g1.lists(
 id uuid primary key default gen_random_uuid(), host uuid not null,
 kind text not null default 'list' check(kind in ('list','project','tracker','event','goal','trip','album','expense')),
 amount numeric, currency text,
 check(case when kind='expense' then amount is not null and amount>0 and amount<1000000000000
   and scale(amount)<=3 and currency is not null and currency ~ '^[A-Z]{3}$'
   else amount is null and currency is null end),
 title text not null check(length(title) between 1 and 90), version bigint not null default 1
);
create table journal_g1.grants(
 id uuid primary key default gen_random_uuid(), board uuid not null references journal_g1.lists,
 email text not null, recipient uuid, nickname text not null check(length(nickname) between 1 and 40),
 permission text not null check(permission in ('viewer','commenter','editor')),
 state text not null default 'pending' check(state in ('pending','accepted','cancelled','revoked','declined','expired','left')),
 expires timestamptz not null default clock_timestamp()+interval '7 days',
 check(state<>'accepted' or recipient is not null)
);
create unique index one_address on journal_g1.grants(board,email) where state in ('pending','accepted');
create unique index one_name on journal_g1.grants(board,lower(nickname)) where state in ('pending','accepted');
create unique index one_member on journal_g1.grants(recipient,board) where state='accepted';
create index mailed_g1 on journal_g1.grants(email) where state='pending';
create table journal_g1.tasks(
 id uuid primary key, board uuid not null references journal_g1.lists, title text not null check(length(title) between 1 and 180),
 due date check(due between date '1000-01-01' and date '9999-12-31'), assigned uuid references journal_g1.grants, done boolean not null default false,
 version int not null default 1, created timestamptz not null default clock_timestamp(), author text not null
);
create index tasks_by_list on journal_g1.tasks(board,created);
create table journal_g1.notes(
 id uuid primary key, task uuid not null references journal_g1.tasks, author text not null,
 body text not null check(length(body) between 1 and 1200), created timestamptz not null default clock_timestamp()
);
create index notes_by_task on journal_g1.notes(task,created);
create table journal_g1.activity(
 board uuid not null references journal_g1.lists, version bigint not null,
 actor uuid not null, author text not null, action text not null, task uuid,
 created timestamptz not null default clock_timestamp(), primary key(board,version)
);
alter table journal_g1.lists enable row level security;
alter table journal_g1.grants enable row level security;
alter table journal_g1.tasks enable row level security;
alter table journal_g1.notes enable row level security;
alter table journal_g1.activity enable row level security;
revoke all on all tables in schema journal_g1 from public,anon,authenticated;

-- G2. Only trusted operators can configure capacity or record a verified pack.
create index lists_by_host on journal_g1.lists(host);
create table journal_g1.allowance(
 host uuid primary key, included int not null default 5 check(included between 0 and 10000),
 revision bigint not null default 0
);
create table journal_g1.packs(
 reference text primary key check(reference=lower(trim(reference)) and length(reference) between 1 and 120),
 host uuid not null references journal_g1.allowance,
 places int not null default 5 check(places between 1 and 100),
 status text not null default 'pending' check(status in ('pending','approved','declined'))
);
create index approved_packs on journal_g1.packs(host) where status='approved';
alter table journal_g1.allowance enable row level security;
alter table journal_g1.packs enable row level security;
revoke all on journal_g1.allowance,journal_g1.packs from public,anon,authenticated;

-- Resolve unbound invitations to verified identities once available.
create function journal_g1.capacity(who uuid) returns jsonb
language sql volatile set search_path='' as $$
 with people as (
   select distinct coalesce(g.recipient::text,u.id::text,g.email) person
   from journal_g1.lists l join journal_g1.grants g on g.board=l.id
   left join auth.users u on g.recipient is null and lower(trim(u.email))=g.email
     and u.email_confirmed_at is not null and u.deleted_at is null
   where l.host=who and (g.state='accepted' or (g.state='pending' and g.expires>clock_timestamp()))
 )
 select jsonb_build_object('used',(select count(*) from people),
   'total',coalesce((select included from journal_g1.allowance where host=who),5)
   + coalesce((select sum(places) from journal_g1.packs where host=who and status='approved'),0))
$$;
revoke all on function journal_g1.capacity(uuid) from public,anon,authenticated;

create function journal_g1.dispatch(op text,expected_user uuid,p jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 me uuid:=auth.uid(); member journal_g1.eligible%rowtype;
 b journal_g1.lists%rowtype; g journal_g1.grants%rowtype;
 mine journal_g1.grants%rowtype;
 perm text; label text; event text:=op; tid uuid; target uuid;
 address text:=lower(trim(p->>'email')); recipient_id uuid;
begin
 if me is null or me is distinct from expected_user or jsonb_typeof(p) is distinct from 'object'
 or op is null then raise exception 'Access unavailable'; end if;
 select * into member from journal_g1.eligible where uid=me;
 if not found then raise exception 'Access unavailable'; end if;
 if op='home' then
  return jsonb_build_object('capacity',case when member.is_host then journal_g1.capacity(me) end,'host',coalesce(member.is_host,false),'email',member.email,
   'lists',coalesce((select jsonb_agg(jsonb_build_object('id',l.id,'title',l.title,'kind',l.kind,'role',
    case when l.host=me then 'host' else a.permission end,'owner',h.email) order by l.title)
    from journal_g1.lists l join journal_g1.eligible h on h.uid=l.host and h.is_host
    left join journal_g1.grants a on a.board=l.id and a.recipient=me and a.state='accepted'
    where l.host=me or a.id is not null),'[]'::jsonb),
   'pending',coalesce((select jsonb_agg(jsonb_build_object('id',a.id,'board',l.id,'title',case when l.kind='list' then l.title else 'Shared '||l.kind end,'kind',l.kind,'owner',h.email,
    'name',a.nickname,'role',a.permission,'expires',a.expires))
    from journal_g1.grants a join journal_g1.lists l on l.id=a.board
    join journal_g1.eligible h on h.uid=l.host and h.is_host
    where a.email=member.email and (a.recipient is null or a.recipient=me) and l.host<>me
    and a.state='pending' and a.expires>clock_timestamp()),'[]'::jsonb));
 end if;
 if op='create' then
  if member.is_host is not true then raise exception 'Hosting unavailable'; end if;
  insert into journal_g1.allowance(host) values(me) on conflict do nothing;
  -- One item per scope. No journal key, attachment, source payload or sibling link.
  if p ? 'kind' and (jsonb_typeof(p->'kind')<>'string' or jsonb_typeof(p->'title') is distinct from 'string'
    or (p - array['kind','title','date','amount','currency']) <> '{}'::jsonb)
    then raise exception 'Unexpected shared fields'; end if;
  insert into journal_g1.lists(host,title,kind,amount,currency)
   values(me,trim(p->>'title'),coalesce(p->>'kind','list'),(p->>'amount')::numeric,p->>'currency') returning * into b;
  if b.kind<>'list' then
   insert into journal_g1.tasks(id,board,title,due,author)
    values(gen_random_uuid(),b.id,'Open',nullif(p->>'date','')::date,'Host');
  end if;
  insert into journal_g1.activity(board,version,actor,author,action) values(b.id,1,me,'Host','create');
  return jsonb_build_object('id',b.id);
 end if;
 -- All list changes serialize on one row. Read permission is resolved after waiting.
 select * into b from journal_g1.lists where id=(p->>'board')::uuid for update;
 if not found or not exists(select from journal_g1.eligible where uid=b.host and is_host)
 or not exists(select from journal_g1.eligible where uid=me and email=member.email)
 then raise exception 'Access unavailable'; end if;
 if b.host=me then perm:='host'; label:='Host';
 else
  select * into mine from journal_g1.grants where board=b.id and recipient=me and state='accepted';
  perm:=mine.permission; label:=mine.nickname;
 end if;
 -- Serialize reservations across boards. A real update also forces stale
 -- repeatable-read transactions to retry instead of admitting two final seats.
 if (op='invite' and perm='host') or op='accept' then
  update journal_g1.allowance set revision=revision+1 where host=b.host;
  if not found or not exists(select from journal_g1.eligible where uid=b.host and is_host)
   then raise exception 'Access unavailable'; end if;
 end if;
 if op in ('accept','decline') then
  select * into g from journal_g1.grants where board=b.id and id=(p->>'grant')::uuid
   and state='pending' and email=member.email and (recipient is null or recipient=me) and expires>clock_timestamp();
  if not found or perm is not null then raise exception 'Invitation unavailable'; end if;
  update journal_g1.grants set recipient=me,state=case when op='accept' then 'accepted' else 'declined' end where id=g.id;
  label:=g.nickname;
 elsif perm is null then raise exception 'Access unavailable';
 elsif op='watch' then return jsonb_build_object('version',b.version,'role',perm);
 elsif op='read' then
  return jsonb_build_object('capacity',case when perm='host' then journal_g1.capacity(me) end,'id',b.id,'title',b.title,'kind',b.kind,'amount',b.amount::text,'currency',b.currency,'version',b.version,'role',perm,'name',label,
   'people',coalesce((select jsonb_agg(jsonb_build_object('id',a.id,'name',a.nickname,'role',a.permission,'state',a.state)
     || case when perm='host' then jsonb_build_object('email',a.email,'expires',a.expires) else '{}'::jsonb end order by a.nickname)
    from journal_g1.grants a where a.board=b.id and (a.state='accepted' or
    (perm='host' and a.state='pending' and a.expires>clock_timestamp()))),'[]'::jsonb),
   'tasks',coalesce((select jsonb_agg(jsonb_build_object('id',t.id,'title',t.title,'assigned',t.assigned,
    'due',t.due,'version',t.version,'done',t.done,'author',t.author,'comments',
    coalesce((select jsonb_agg(jsonb_build_object('author',c.author,'body',c.body,'created',c.created) order by c.created)
    from journal_g1.notes c where c.task=t.id),'[]'::jsonb)) order by t.done,t.due,t.created)
    from journal_g1.tasks t where t.board=b.id),'[]'::jsonb),
   'history',coalesce((select jsonb_agg(to_jsonb(v) order by v.version desc) from
    (select version,author,action,created,task from journal_g1.activity where board=b.id
     and action in ('create','add','edit','complete','reopen','comment','Open','In progress','Done') order by version desc limit 30) v),'[]'::jsonb));
 elsif op='invite' and perm='host' then
  if b.kind<>'list' and b.version is distinct from (p->>'version')::bigint
    then raise exception 'Refresh the list before editing'; end if;
  if address is null or length(address)>254 or address !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
   or address=member.email or lower(trim(p->>'name'))='host' then raise exception 'Invalid invitation'; end if;
  update journal_g1.grants set state='expired' where board=b.id and state='pending' and expires<=clock_timestamp();
  select id into recipient_id from auth.users where lower(trim(email))=address and email_confirmed_at is not null and deleted_at is null;
  if recipient_id is not null and exists(select from journal_g1.grants where board=b.id and recipient=recipient_id and state='accepted')
    then raise exception 'Already invited'; end if;
  insert into journal_g1.grants(board,email,nickname,recipient,permission)
   values(b.id,address,trim(p->>'name'),recipient_id,p->>'role') returning * into g;
 elsif (op in ('role','remove','cancel') and perm='host') or (op='leave' and perm<>'host') then
  select * into g from journal_g1.grants where board=b.id and id=case when op='leave' then mine.id else (p->>'grant')::uuid end
   and state=case when op='cancel' then 'pending' else 'accepted' end;
  if not found then raise exception 'Grant unavailable'; end if;
  if op='role' then
   update journal_g1.grants set permission=p->>'role' where id=g.id;
  else
   update journal_g1.grants set state=case op when 'cancel' then 'cancelled' when 'leave' then 'left' else 'revoked' end where id=g.id;
   update journal_g1.tasks set assigned=null,version=version+1 where board=b.id and assigned=g.id;
  end if;
 elsif op='comment' and perm in ('host','editor','commenter') then
  tid:=(p->>'task')::uuid;
  if not exists(select from journal_g1.tasks where board=b.id and id=tid) then raise exception 'Task unavailable'; end if;
  insert into journal_g1.notes(id,task,author,body) values((p->>'id')::uuid,tid,label,trim(p->>'body'));
 elsif op='progress' and b.kind<>'list' and perm in ('host','editor') then
  event:=p->>'status';
  if event is null or event not in ('Open','In progress','Done') then raise exception 'Invalid status'; end if;
  update journal_g1.tasks set title=event,done=event='Done',version=version+1
   where board=b.id and id=(p->>'task')::uuid and version=(p->>'version')::int returning id into tid;
  if not found then raise exception 'Refresh the list before editing'; end if;
 elsif b.kind='list' and op in ('add','edit','complete','reopen') and perm in ('host','editor') then
  tid:=(p->>'task')::uuid;
  target:=nullif(p->>'assigned','')::uuid;
  if target is not null and not exists(select from journal_g1.grants where board=b.id and id=target and state='accepted')
    then raise exception 'Assignment unavailable'; end if;
  if op='add' then
   insert into journal_g1.tasks(id,board,title,due,assigned,author)
    values(tid,b.id,trim(p->>'title'),nullif(p->>'due','')::date,target,label);
  else
   update journal_g1.tasks set version=version+1,
    title=case when op='edit' then trim(p->>'title') else title end,
    due=case when op='edit' then nullif(p->>'due','')::date else due end,
    assigned=case when op='edit' then target else assigned end,
    done=case when op='edit' then done else op='complete' end
    where board=b.id and id=tid and version=(p->>'version')::int;
   if not found then raise exception 'Refresh the list before editing'; end if;
  end if;
 else raise exception 'Action unavailable'; end if;
 -- Check the resulting unique set, rolling back the grant on overflow.
 if op in ('invite','accept') then
  if exists(select from jsonb_to_record(journal_g1.capacity(b.host)) as c(used bigint,total bigint)
    where c.used>c.total) then raise exception 'List allowance reached'; end if;
 end if;
 update journal_g1.lists set version=version+1 where id=b.id returning * into b;
 insert into journal_g1.activity(board,version,actor,author,action,task) values(b.id,b.version,me,label,event,tid);
 return jsonb_build_object('id',b.id,'version',b.version);
end $$;
revoke all on function journal_g1.dispatch(text,uuid,jsonb) from public,anon,authenticated;
grant execute on function journal_g1.dispatch(text,uuid,jsonb) to authenticated;
create function public.shared_tasks_g1(op text,expected_user uuid,p jsonb default '{}'::jsonb)
returns jsonb language sql security invoker set search_path='' as $$
 select journal_g1.dispatch(op,expected_user,p)
$$;
revoke all on function public.shared_tasks_g1(text,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.shared_tasks_g1(text,uuid,jsonb) to authenticated;
commit;
