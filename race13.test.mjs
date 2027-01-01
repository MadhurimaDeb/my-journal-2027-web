// Run with postgres@3.4.7 and PostgreSQL 17 binaries on PATH.
// Creates its own empty cluster, listening only on a private Unix socket.
import postgres from 'postgres'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {randomUUID} from 'node:crypto'
import assert from 'node:assert/strict'
const dir=mkdtempSync('/tmp/journal-race-'), data=dir+'/data'
const run=(cmd,...args)=>execFileSync(cmd,args,{stdio:'inherit'})
let started=false,sql
try{
 run('initdb','-U','postgres','-A','trust','-D',data,'--no-locale','-E','UTF8')
 run('pg_ctl','-D',data,'-l',dir+'/log','-o',"-c listen_addresses='' -k "+dir,'-w','start')
 started=true
 sql=postgres({path:dir+'/.s.PGSQL.5432',user:'postgres',database:'postgres',max:3})
 const host=randomUUID()
 await sql.unsafe(`create role authenticated; create role anon; create schema auth;
 create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz,deleted_at timestamptz,banned_until timestamptz);
 insert into auth.users values ('${host}','host@example.invalid',now(),null,null);
 create function auth.uid() returns uuid language sql as $$select '${host}'::uuid$$;`)
 await sql.unsafe(`create schema journal_private;
 create table public.journals(owner uuid,journal jsonb);
 create table journal_private.manager(id uuid);
 create table journal_private.preferences(uid uuid,erase_after timestamptz);
 create table journal_private.members(uid uuid,paused boolean,plan text,ends timestamptz);
 insert into journal_private.members values('${host}',false,'monthly',now()+interval '2 days');`)
 const setup=await sql.reserve()
 await setup.unsafe(readFileSync(new URL('supabase/migrations/20270101085146_journal_albums_sharing.sql',import.meta.url),'utf8'))
 setup.release()
 const call=async(tx,op,p={})=>(await tx`select public.shared_tasks_g1(${op},${host},${tx.json(p)}) v`)[0].v
 const boards=[]
 for(const title of ['A','B']) boards.push((await call(sql,'create',{title})).id)
 const invite=(tx,i)=>call(tx,'invite',{board:boards[i%2],email:i+'@example.invalid',name:'Guest '+i,role:'viewer'})
 for(let i=0;i<4;i++)await invite(sql,i)
 let second
 await sql.begin(async tx=>{
  await tx`set local role authenticated`
  await invite(tx,4)
  second=sql.begin(async other=>{
   await other`set local role authenticated`
   await invite(other,5)
  }).then(()=>null,e=>e)
  for(let i=0;i<100;i++){
   const [row]=await sql`select count(*) n from pg_stat_activity where wait_event_type='Lock' and query like '%shared_tasks_g1%'`
   if(+row.n)return
   await new Promise(resolve=>setTimeout(resolve,20))
  }
  throw Error('Second connection did not wait on the host lock')
 })
 assert.match((await second).message,/List allowance reached/)
 assert.deepEqual((await call(sql,'home')).capacity,{used:5,total:5})
 console.log('Passed G2 two independent connections competing for one remaining place')
}finally{
 if(sql)await sql.end({timeout:3})
 if(started)run('pg_ctl','-D',data,'-m','fast','-w','stop')
 rmSync(dir,{recursive:true,force:true})
}
