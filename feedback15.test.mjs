// Run with Node and @electric-sql/pglite. Fictional identities only.
import {PGlite} from '@electric-sql/pglite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {randomUUID as id} from 'node:crypto'
const db=new PGlite()
const ids=Object.fromEntries(['host','free','owner','trial','other','lifetime','unverified','next'].map(k=>[k,id()]))
const email=k=>k+'@example.invalid'
const run=s=>db.exec(s)
const as=async(k,role='authenticated')=>run('reset role; set role '+role+";set test.uid='"+ids[k]+"'")
const admin=async sql=>run('reset role;'+sql)
try {
await run(`create role authenticated; create role anon; create schema auth; create schema journal_g1;
grant usage on schema journal_g1 to authenticated;
create table auth.users(id uuid primary key,email_confirmed_at timestamptz,deleted_at timestamptz,banned_until timestamptz);
create function auth.uid() returns uuid language sql as $$select current_setting('test.uid')::uuid$$;
create function public.journal_access() returns text language sql as $$select 'approved'::text$$;
create schema journal_private;
create table journal_private.manager(id uuid);
create table journal_private.members(uid uuid,plan text,started timestamptz default now(),ends timestamptz default now()+interval '1 day',paused boolean default false,cancelled boolean default false);
create table journal_private.preferences(uid uuid,erase_after timestamptz);
create table journal_private.orders(uid uuid,state text,plan text);
insert into journal_private.manager values('${ids.owner}');
insert into journal_private.members(uid,plan) values('${ids.host}','monthly'),('${ids.trial}','trial');`)
for(const [key,uid] of Object.entries(ids))await db.query('insert into auth.users values($1,$2)',[uid,key==='unverified'?null:new Date()])
await run(readFileSync(new URL('supabase/migrations/20270102120000_journal_feedback.sql',import.meta.url),'utf8'))
const call=async(k,op='check',p={},expected=ids[k])=>{
 await as(k)
 return (await db.query('select public.journal_feedback15($1,$2,$3::jsonb) v',[op,expected,JSON.stringify(p)])).rows[0].v
}
await assert.rejects(call('host','analytics'))
await assert.rejects(call('host','check',{},ids.owner))
await assert.rejects(call('unverified'))
await as('free','anon')
await assert.rejects(run("select public.journal_feedback15('check',null)"))
for(const k of ['owner','host','trial','free'])assert.deepEqual(await call(k),{})
for(const t of ['clock','seen','notes'])await assert.rejects(run('select * from journal_g1.feedback_'+t))
await admin("update journal_g1.feedback_clock set opened=now()-interval '6 days 23 hours'")
assert.deepEqual(await call('host'),{})
await admin("update journal_g1.feedback_clock set opened=now()-interval '7 days'")
const response={key:'week',stars:4,reason:'ease',note:'<b>One more idea</b>'}
assert.equal((await call('host')).kind,'week')
for(const invalid of [{stars:6},{reason:'invalid'},{note:'x'.repeat(501)},{key:'cancel'}])await assert.rejects(call('host','send',{...response,...invalid}))
assert.equal((await call('host','send',response)).saved,true)
assert.deepEqual(await call('host','send',response),{})
assert.equal((await call('trial','skip',response)).saved,true)
assert.deepEqual(await call('trial'),{})
await admin("update journal_private.members set ends=now()-interval '1 day' where plan='monthly';insert into journal_private.orders values('"+ids.host+"','pending','monthly')")
assert.deepEqual(await call('host'),{})
await admin("update journal_private.orders set state='declined'")
const lapse=await call('host')
assert.equal(lapse.kind,'expired')
await admin("update journal_private.members set ends=now()+interval '1 month' where plan='monthly'")
assert.deepEqual(await call('host','send',{...response,key:lapse.key}),{})
await admin("update journal_private.members set cancelled=true")
for(const kind of ['cancel','delete']){
 if(kind==='delete')await admin("insert into journal_private.preferences values('"+ids.host+"',now()+interval '7 days')")
 const q=await call('host')
 assert.equal(q.kind,kind)
 assert.equal((await call('host','send',{...response,key:q.key})).saved,true)
 assert.deepEqual(await call('host'),{})
}
await admin("delete from auth.users where id='"+ids.host+"'")
const report=await call('owner','analytics')
assert.equal(report.comments.length,3)
assert(!JSON.stringify(report).includes(ids.host))
assert.equal(report.groups.reduce((n,g)=>n+g.n,0),3)
await admin("select 1")
assert.equal((await db.query('select count(*) n from journal_g1.feedback_seen where member=$1',[ids.host])).rows[0].n,0)
console.log('Passed feedback eligibility, skip, validation, expiry, pending payments, cancellation, deletion, replay, privacy and manager checks')
}finally{await db.close()}
