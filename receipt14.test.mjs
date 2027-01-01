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
 create table journal_private.orders(ref text,plan text default 'monthly');
 create table journal_private.checkout(upi text,qr text);
 insert into journal_private.checkout values('test','test');
 create table public.journals(owner uuid,journal jsonb);
 create table journal_private.manager(id uuid);
 create table journal_private.preferences(uid uuid,erase_after timestamptz);
 create table journal_private.members(uid uuid,paused boolean,plan text,ends timestamptz);
 insert into journal_private.members values('${host}',false,'monthly',now()+interval '2 days');`)
 const setup=await sql.reserve()
 await setup.unsafe(readFileSync(new URL('supabase/migrations/20270101085146_journal_albums_sharing.sql',import.meta.url),'utf8'))
 await setup.unsafe(readFileSync(new URL('supabase/migrations/20270101103000_receipt_guard.sql',import.meta.url),'utf8'))
 setup.release()
 const call=async(tx,op,p={})=>(await tx`select public.shared_tasks_g1(${op},${host},${tx.json(p)}) v`)[0].v

 const member=(q,ref)=>q.unsafe('insert into journal_private.orders(ref) values($1)',[ref])
 const pack=(q,ref)=>call(q,'buy_pack',{ref})
 await member(sql,' Existing1 ')
 await assert.rejects(pack(sql,'existing1'),/Duplicate reference/)
 await pack(sql,'Existing2')
 await assert.rejects(member(sql,' EXISTING2 '),/Duplicate reference/)
 await assert.rejects(sql.unsafe("update journal_private.orders set ref='existing2' where ref=' Existing1 '"),/Duplicate reference/)
 await sql.unsafe("update journal_g1.packs set status='approved' where reference='existing2'")
 await sql.unsafe("insert into journal_private.orders(plan) values('trial')")
 for(const [first,last,ref] of [[member,pack,'race001'],[pack,member,'race002']]){
 let second
 await sql.begin(async one=>{
 await first(one,ref)
 second=sql.begin(two=>last(two,ref.toUpperCase())).then(()=>null,e=>e)
 for(let i=0;i<150;i++){
 const [r]=await sql.unsafe("select count(*) n from pg_stat_activity where wait_event_type='Lock' and wait_event='advisory'")
 if(+r.n)return
 await new Promise(resolve=>setTimeout(resolve,10))
 }
 throw Error('No waiting checkout')
 })
 assert.match((await second).message,/Duplicate reference/)
 }
 console.log('Passed membership and pack receipt checks in both directions including concurrent inserts')
}finally{
 if(sql)await sql.end({timeout:3})
 if(started)run('pg_ctl','-D',data,'-m','fast','-w','stop')
 rmSync(dir,{recursive:true,force:true})
}
