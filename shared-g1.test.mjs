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
const call=async(k,op,p={},expected=ids[k])=>{
 await as(k)
 return (await db.query('select public.shared_tasks_g1($1,$2,$3::jsonb) v',[op,expected,JSON.stringify(p)])).rows[0].v
}
const deny=async (...args)=>assert.rejects(call(...args))
try{
await run("create role anon; create role authenticated; create schema auth; create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz,deleted_at timestamptz,banned_until timestamptz);create function auth.uid() returns uuid language sql as $$select current_setting('test.uid')::uuid$$;create table public.journals(owner uuid,journal jsonb);create table public.fixture(uid uuid,blocked boolean default false,paused boolean default false,plan text,ends timestamptz)")
for(const [k,uid] of Object.entries(ids)){
 await db.query('insert into auth.users values($1,$2,$3)',[uid,email(k),k==='unverified'?null:new Date().toISOString()])
 await db.query("insert into public.fixture(uid,plan,ends) values($1,$2,now()+interval '2 days')",[uid,k==='host'?'monthly':k])
}
await run("insert into public.journals values('"+ids.host+"','{\"secret\":\"not in shared tasks\"}')")
await run(readFileSync(new URL('shared-g1.sql',import.meta.url),'utf8'))
await deny('host','home')
await admin('create or replace view journal_g1.entitlements as select * from public.fixture')
await as('free','anon');await assert.rejects(run("select public.shared_tasks_g1('home',null)"),/permission denied/)
await as('host')
for(const t of ['tasks','lists','grants','notes','activity','eligible','entitlements'])await assert.rejects(run('select * from journal_g1.'+t),/permission denied/)
await deny('free','home',{},ids.host);await deny('unverified','home')
for(const k of ['trial','free','other'])await deny(k,'create',{title:'Not allowed'})
for(const k of ['owner','lifetime','host'])assert.equal((await call(k,'home')).host,true)
const board=(await call('host','create',{title:'Weekend picnic'})).id
const second=(await call('lifetime','create',{title:'Workshop'})).id
await deny('host','create',{title:'Duplicate'})
await deny('owner','read',{board});await deny('free','read',{board})
console.log('Passed G1 default denial, anonymous and direct access, identity checks, paid parity and owner isolation')
const invite=async(k,role='viewer',list=board,host='host')=>{
 await call(host,'invite',{board:list,email:email(k),role,name:k==='free'?'Mira':k})
 const a=(await call(k,'home')).pending.find(x=>x.board===list)
 return {board:list,grant:a.id}
}
const grant=await invite('free')
await deny('free','read',{board})
await deny('other','accept',grant)
await deny('free','accept',{...grant,board:second})
await deny('host','invite',{board,email:email('free').toUpperCase(),role:'editor',name:'Copy'})
await call('free','accept',grant)
await deny('free','accept',grant)
const list=async(k='free',b=board)=>call(k,'read',{board:b})
let view=await list()
assert.equal(view.role,'viewer');assert(!JSON.stringify(view).includes('@'));assert(!JSON.stringify(view).includes('secret'))
const task=id(),payload={board,task,title:'Pack cups',due:'2027-05-12',assigned:grant.grant}
await call('host','add',payload)
await deny('free','add',{...payload,task:id()})
const note={board,task,id:id(),body:'I will bring them'}
await deny('free','comment',note);await deny('free','role',{...grant,role:'editor'})
await call('host','role',{...grant,role:'commenter'})
await call('free','comment',note);await deny('free','comment',note)
await deny('free','complete',{board,task,version:1})
await call('host','role',{...grant,role:'editor'})
await call('free','edit',{...payload,version:1,title:'Pack mugs'})
await deny('host','edit',{...payload,version:1,title:'Stale'})
await call('free','complete',{board,task,version:2})
view=await list()
assert(view.tasks[0].done);assert.equal(view.tasks[0].title,'Pack mugs')
assert.equal(view.tasks[0].comments[0].author,'Mira')
assert.equal(view.history[0].action,'complete')
await deny('free','invite',{board,email:email('other'),role:'viewer',name:'Other'})
await deny('lifetime','comment',{...note,id:id(),board:second})
await deny('lifetime','add',{...payload,task:id(),board:second})
await deny('lifetime','complete',{board:second,task,version:3})
console.log('Passed G1 verified single-use invitations, role changes, comments, assignment, version conflicts and cross-list denial')
const cancelled=await invite('other')
await call('host','cancel',cancelled);await deny('other','accept',cancelled)
const expired=await invite('other')
await admin("update journal_g1.grants set expires=now()-interval '1 day' where id='"+expired.grant+"'")
await deny('other','accept',expired)
const declined=await invite('other');await call('other','decline',declined);await deny('other','accept',declined)
const trial=await invite('trial')
await call('trial','accept',trial)
await admin("update public.fixture set ends=now()-interval '1 day' where uid='"+ids.trial+"'")
assert.equal((await list('trial')).role,'viewer')
await call('trial','leave',{board});await deny('trial','watch',{board})
const change=async(k,s)=>admin('update public.fixture set '+s+" where uid='"+ids[k]+"'")
await change('free','blocked=true');await deny('free','read',{board});await change('free','blocked=false')
await change('host','paused=true');await deny('free','watch',{board});await deny('host','read',{board})
await change('host',"paused=false,ends=now()-interval '1 day'")
await deny('free','read',{board});assert.deepEqual((await call('free','home')).lists,[])
await change('host',"ends=now()+interval '1 day'")
await call('host','remove',grant)
await deny('free','watch',{board});await deny('free','read',{board});await deny('free','reopen',{board,task,version:4})
await change('host',"plan='lifetime'");await deny('free','read',{board})
const retained=await list('host')
assert.equal(retained.tasks[0].assigned,null);assert.equal(retained.tasks[0].comments[0].author,'Mira')
await admin("select 1")
assert.deepEqual((await db.query('select journal from public.journals')).rows,[{journal:{secret:'not in shared tasks'}}])
console.log('Passed G1 expiry, cancellation, decline, leave, participant lapse, suspension, renewal, revocation and private data isolation')
}finally{await db.close()}
