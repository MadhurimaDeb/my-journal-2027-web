// Run with postgres@3.4.7 and PostgreSQL 17 binaries on PATH.
// Creates its own empty cluster, listening only on a private Unix socket.
import postgres from 'postgres'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {randomUUID} from 'node:crypto'
import assert from 'node:assert/strict'
const dir=mkdtempSync('/tmp/journal-recovery-'), data=dir+'/data'
const run=(cmd,...args)=>execFileSync(cmd,args,{stdio:'inherit'})
let started=false,sql
try{
 run('initdb','-U','postgres','-A','trust','-D',data,'--no-locale','-E','UTF8')
 run('pg_ctl','-D',data,'-l',dir+'/log','-o',"-c listen_addresses='' -k "+dir,'-w','start')
 started=true
 sql=postgres({path:dir+'/.s.PGSQL.5432',user:'postgres',database:'postgres',max:3})
 // Exercise the actual app commit routine against a disposable database.
 // The fixture is intentionally separate from production policies and tables.
 const source=readFileSync(new URL('index.html',import.meta.url),'utf8')
 const start=source.indexOf('function canonical(value)')
 const end=source.indexOf('async function sync()',start)
 assert(start>0&&end>start)
 const makeCommit=new Function('client','user','rev','identity','admitted','photosE1',
   source.slice(start,end)+';return commitH2')
 const session={},owner=randomUUID()
 await sql`create table rehearsal(owner uuid primary key,revision int not null,journal jsonb not null)`
 await sql`insert into rehearsal values(${owner},7,'{"rows":[]}')`
 const read=async()=> (await sql`select revision,journal from rehearsal where owner=${owner}`)[0]
 let unblock,startedWrite,second
 const locked=new Promise(resolve=>{startedWrite=resolve})
 const wait=new Promise(resolve=>{unblock=resolve})
 function tab(base,mode){
 const client={from(table){
 assert.equal(table,'journals')
 const filters={}
 let rec
 return {update(r){rec=r;return this},eq(k,v){filters[k]=v;return this},select(){return this},
 async single(){
 assert.equal(filters.owner,owner);assert.equal(filters.revision,base)
 const data=await sql.begin(async tx=>{
 const [row]=await tx`update rehearsal set journal=${tx.json(rec.journal)},revision=${rec.revision}
 where owner=${filters.owner} and revision=${filters.revision} returning revision`
 if(mode==='hold'){startedWrite();await wait}
 if(mode==='rollback')throw Error('interrupted before commit')
 return row
 })
 if(mode==='lost')throw Error('interrupted after commit')
 return {data}
 },async maybeSingle(){assert.equal(filters.owner,owner);return {data:await read()}}}
 }}
 const commit=makeCommit(client,owner,base,session,()=>true,()=>[])
 return journal=>commit(journal,owner,base,session)
 }
 const old=await read(),one={rows:['morning']},two={rows:['evening']}
 const first=tab(7,'hold')(one)
 await Promise.race([locked,first])
 try{
 second=assert.rejects(tab(7)(two),/Another session/)
 let blocked=false
 for(let n=0;n<100;n++){
 const [row]=await sql`select count(*) n from pg_stat_activity where wait_event_type='Lock' and query like '%update rehearsal%'`
 if(+row.n){blocked=true;break}
 await new Promise(resolve=>setTimeout(resolve,20))
 }
 assert(blocked,'second writer must contend for the row')
 }finally{unblock()}
 assert.equal(await first,8);await second
 assert.deepEqual(await read(),{revision:8,journal:one})
 await assert.rejects(tab(8,'rollback')(two),/Save failed/)
 assert.deepEqual(await read(),{revision:8,journal:one})
 assert.equal(await tab(8,'lost')(two),9)
 assert.deepEqual(await read(),{revision:9,journal:two})
 assert.equal(await tab(9)(old.journal),10)
 assert.deepEqual(await read(),{revision:10,journal:old.journal})
 console.log('Passed H2 competing connections, transaction rollback, lost reply and content recovery')
 // Rehearse the observed policy combination. Account and access decisions are fixtures.
 await sql.unsafe(`
 create role member_fixture;
 create table policy_fixture(owner text primary key, note text);
 insert into policy_fixture values ('one','rose'),('two','garden');
 alter table policy_fixture enable row level security;
 grant select,update,insert on policy_fixture to member_fixture;
 create policy own_rows on policy_fixture for all to member_fixture
 using (owner=current_setting('fixture.identity')) with check (owner=current_setting('fixture.identity'));
 create policy admission on policy_fixture as restrictive for all to member_fixture
 using (current_setting('fixture.plan') in ('owner','approved'))
 with check (current_setting('fixture.plan') in ('owner','approved'));`)
 for(const [identity,plan,expected] of [['one','approved','rose'],['two','owner','garden'],['one','pending',null]]){
 await sql.begin(async tx=>{
 await tx`set local role member_fixture`
 await tx`select set_config('fixture.identity',${identity},true),set_config('fixture.plan',${plan},true)`
 const visible=async()=>Array.from(await tx`select note from policy_fixture`,r=>r.note)
 assert.deepEqual(await visible(),expected?[expected]:[])
 assert.equal((await tx`update policy_fixture set note='no' where owner<>${identity}`).count,0)
 await tx`select set_config('fixture.plan','expired',true)`
 assert.deepEqual(await visible(),[])
 assert.equal((await tx`update policy_fixture set note='no'`).count,0)
 await tx`select set_config('fixture.plan','approved',true)`
 assert.equal((await visible()).length,1)
 })
 }
 console.log('Passed isolated ownership, pending access, expiry and reinstatement fixtures')
}finally{
 if(sql)await sql.end({timeout:3})
 if(started)run('pg_ctl','-D',data,'-m','fast','-w','stop')
 rmSync(dir,{recursive:true,force:true})
}
