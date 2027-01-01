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
await run(`
create schema journal_private;
create view journal_private.members as select uid,paused,plan,ends from public.fixture;
create view journal_private.preferences as select uid,case when blocked then now() end erase_after from public.fixture;
create table journal_private.manager(id uuid);
insert into journal_private.manager values ('${ids.owner}');
create table journal_private.checkout(upi text,qr text);
create table journal_private.orders(ref text);
create function public.journal_access() returns text language sql as $$select 'approved'::text$$;
create function public.journal_history(point_id uuid) returns jsonb language sql as $$select '[]'::jsonb$$;
`)
await run(readFileSync(new URL('supabase/migrations/20270101085146_journal_albums_sharing.sql',import.meta.url),'utf8'))
await deny('host','buy_pack',{ref:'test0001'})
await admin("insert into journal_private.checkout values('test','test')")
for(const k of ['trial','owner','free'])await deny(k,'buy_pack',{ref:'test0001'})
await deny('host','buy_pack',{ref:'test0001',places:99})
const img='data:image/jpeg;base64,AAAA'
await as('host')
assert.equal((await db.query("select public.journal_media_e1('put',$1,$2,$3) v",[ids.host,ids.free,img])).rows[0].v,'ok')
await as('free')
await assert.rejects(db.query("select public.journal_media_e1('read',$1,$2)",[ids.host,ids.free]))
await as('host')
assert.equal((await db.query("select public.journal_media_e1('read',$1,$2) v",[ids.host,ids.free])).rows[0].v,img)
await as('free','anon');await assert.rejects(run("select public.shared_tasks_g1('home',null)"),/permission denied/)
await as('host')
for(const t of ['tasks','lists','grants','notes','activity','eligible','entitlements'])await assert.rejects(run('select * from journal_g1.'+t),/permission denied/)
await deny('free','home',{},ids.host);await deny('unverified','home')
for(const k of ['trial','free','other'])await deny(k,'create',{title:'Not allowed'})
for(const k of ['owner','lifetime','host'])assert.equal((await call(k,'home')).host,true)
const board=(await call('host','create',{title:'Weekend picnic'})).id
const second=(await call('lifetime','create',{title:'Workshop'})).id
const extra=(await call('host','create',{title:'Second list'})).id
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
assert.equal((await call('free','read',{board})).capacity,null)
const capacity=async(used,total=5)=>assert.deepEqual((await call('host','home')).capacity,{used,total})
const reserve=(name,board=extra)=>call('host','invite',{board,email:email(name),role:'viewer',name})
await capacity(1)
const again=await invite('free','editor',extra)
await capacity(1)
await call('host','cancel',again)
await capacity(1)
for(let n=2;n<=5;n++)await reserve('guest'+n)
await capacity(5)
await assert.rejects(reserve('guest6',board),/allowance/)
await reserve('guest2',board)
await capacity(5)
const pendingGrant=async(board,name)=>({board,grant:(await call('host','read',{board})).people.find(x=>x.name===name).id})
await call('host','cancel',await pendingGrant(board,'guest2'))
await capacity(5)
await call('host','cancel',await pendingGrant(extra,'guest2'))
await capacity(4)
await reserve('guest6')
await admin("update journal_g1.grants set expires=now() where nickname='guest6'")
await capacity(4)
await reserve('guest7')
await as('host')
for(const t of ['allowance','packs'])await assert.rejects(run('select * from journal_g1.'+t),/permission denied/)
await admin("insert into journal_g1.packs(reference,host,status) values ('one','"+ids.host+"','pending'),('two','"+ids.host+"','declined')")
await capacity(5)
for(let n=0;n<2;n++)await admin("update journal_g1.packs set status='approved' where reference='one' and status='pending'")
await assert.rejects(admin("insert into journal_g1.packs(reference,host,status) values ('one','"+ids.lifetime+"','approved')"),/duplicate key/)
await capacity(5,10)
for(let n=8;n<=12;n++)await reserve('guest'+n)
await capacity(10,10)
await assert.rejects(reserve('guest13',board),/allowance/)
assert.deepEqual((await call('lifetime','home')).capacity,{used:0,total:5})
await admin("update journal_g1.allowance set included=6 where host='"+ids.host+"'")
await capacity(10,11)
console.log('Passed G2 shared places, duplicate grants, reuse, expiry, 5/6 and 10/11 boundaries, restricted packs and approval retries')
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
for(const bad of [{kind:'journal'},{kind:'health'},{kind:'expense'},{kind:'project',balance:10},{kind:'album',photo:'private'},{kind:'goal',amount:'20',currency:'INR'}]){
 await deny('lifetime','create',{title:'Restricted',...bad})
}
const sibling=(await call('lifetime','create',{kind:'goal',title:'Hidden sibling'})).id
for(const kind of ['project','tracker','event','goal','trip','album','expense']){
 const title='Restricted '+kind
 const {id:board}=await call('lifetime','create',{kind,title,date:'2027-04-11',...(kind==='expense'?{amount:'480',currency:'INR'}:{})})
 const proposal={board,email:email('free'),role:'viewer',name:'Guest',version:1}
 await deny('lifetime','invite',{...proposal,version:0})
 await call('lifetime','invite',proposal)
 const invitation=(await call('free','home')).pending.find(x=>x.board===board)
 assert.equal(invitation.title,'Shared '+kind)
 assert(!('amount' in invitation))
 await deny('free','read',{board})
 const grant={board,grant:invitation.id}
 await call('free','accept',grant)
 const read=()=>call('free','read',{board})
 const item=await read()
 assert.equal(item.kind,kind);assert.equal(item.title,title);assert.equal(item.tasks.length,1)
 assert.equal(item.amount,kind==='expense'?'480':null)
 assert(!JSON.stringify(item).includes('Hidden sibling'))
 await deny('free','read',{board:sibling})
 const task=item.tasks[0].id
 const progress={board,task,status:'Done',version:1}
 const comment={board,task,id:id(),body:'This item only'}
 await deny('free','progress',progress);await deny('free','comment',comment)
 await call('lifetime','role',{...grant,role:'commenter'})
 await call('free','comment',comment)
 await deny('free','progress',progress)
 await call('lifetime','role',{...grant,role:'editor'})
 await deny('free','invite',proposal)
 await deny('free','add',{board,task:id(),title:'Sibling'})
 await deny('free','edit',{...progress,title:'Overwrite'})
 await deny('free','progress',{...progress,status:'Secret'})
 await deny('free','comment',{...comment,id:id(),task:(await call('lifetime','read',{board:sibling})).tasks[0].id})
 await call('free','progress',progress)
 await deny('free','progress',{...progress,status:'Open'})
 const updated=await read()
 assert.equal(updated.tasks[0].comments[0].body,comment.body)
 assert.equal(updated.tasks[0].title,'Done')
 assert.equal(updated.history[0].action,'Done')
 await call('lifetime','remove',grant)
 await deny('free','watch',{board});await deny('free','read',{board})
 await deny('free','progress',{...progress,status:'Open',version:2})
 await deny('free','comment',{...comment,id:id()})
}
console.log('Passed G3 seven scopes, field limits, invitation privacy, role changes, conflicts, revocation and sibling isolation')

await call('lifetime','buy_pack',{ref:'Pack1122'})
await deny('lifetime','buy_pack',{ref:'Pack1123'})
const ticket=(await call('lifetime','packs')).orders[0].ticket
const decision={ticket,decision:'approved'}
await deny('lifetime','decide_pack',decision)
await deny('free','packs')
await call('owner','decide_pack',decision)
await deny('owner','decide_pack',decision)
await deny('host','buy_pack',{ref:'pack1122'})
assert.equal((await call('lifetime','home')).capacity.total,10)
await change('lifetime',"plan='monthly',ends=now()-interval '1 day'")
assert.equal((await call('lifetime','home')).capacity,null)
await change('lifetime',"ends=now()+interval '1 day'")
assert.equal((await call('lifetime','home')).capacity.total,10)
await admin("delete from auth.users where id='"+ids.lifetime+"'")
assert.equal((await db.query("select count(*) n from journal_g1.lists where host=$1",[ids.lifetime])).rows[0].n,0)
console.log('Passed 13A–C photo boundaries, one-time approval, renewal and deletion')
}finally{await db.close()}
