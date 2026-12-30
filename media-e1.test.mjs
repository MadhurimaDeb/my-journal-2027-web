import {PGlite} from '@electric-sql/pglite'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const db=new PGlite()
const a='11111111-1111-4111-8111-111111111111',b='22222222-2222-4222-8222-222222222222'
await db.exec(`create role anon;create role authenticated;create schema auth;
create table auth.users(id uuid primary key);insert into auth.users values ('${a}'),('${b}');
create function auth.uid() returns uuid language sql as $$select current_setting('test.uid')::uuid$$;
create function public.journal_access() returns text language sql as $$select current_setting('test.access')$$;
create table journals(owner uuid primary key,journal jsonb);
create table snapshots(id bigint, doc jsonb);
create function journal_history(point_id bigint) returns jsonb language sql as $$select case when point_id is null then coalesce(jsonb_agg(jsonb_build_object('id',id)),'[]'::jsonb) else (select doc from public.snapshots where id=point_id) end from public.snapshots$$;
insert into journals values ('${a}','{"rows":[]}'),('${b}','{"rows":[]}');`)
await db.exec(fs.readFileSync('media-e1.sql','utf8'))
const call=async(op,id=a,payload=null)=>(await db.query('select journal_media_e1($1,auth.uid(),$2,$3) as answer',[op,id,payload])).rows[0].answer
const photo='data:image/jpeg;base64,AAAA'
await db.exec(`grant usage on schema auth to authenticated;set role authenticated;set test.uid='${a}';set test.access='approved'`)
await assert.rejects(db.exec('select * from journal_private.media'))
await assert.rejects(db.query("select journal_media_e1('put',$1,$2,$3)",[b,a,photo]),/Access denied/)
await call('put',a,photo);await call('put',a,photo);assert.equal(await call('read'),photo)
await assert.rejects(call('put',a,photo+'AAAA'))
await db.exec(`set test.uid='${b}'`);await assert.rejects(call('read'))
await db.exec(`set test.uid='${a}';set test.access='revoked'`);await assert.rejects(call('read'))
await db.exec(`reset role;set test.access='approved'`)
const doc=JSON.stringify({rows:[{_album:[{id:a}]}]})
await db.exec(`set test.uid='${b}'`)
await assert.rejects(db.exec(`update journals set journal='${doc}' where owner='${b}'`))
await db.exec(`set test.uid='${a}';update journals set journal='${doc}' where owner='${a}';update journal_private.media set created=now()-interval '2 days'`)
assert.equal(await call('prune'),'0')
await db.exec(`insert into snapshots values(1,'${doc}');update journals set journal='{"rows":[]}'`)
assert.equal(await call('prune'),'0')
await db.exec('delete from public.snapshots');assert.equal(await call('prune'),'1')
await db.exec(`insert into journal_private.media select '${a}',gen_random_uuid(),'${photo}' from generate_series(1,200)`)
await assert.rejects(call('put',b,photo),/capacity/)
await db.exec(`delete from auth.users where id='${a}'`)
assert.equal((await db.query('select count(*) as n from journal_private.media')).rows[0].n,0)
await db.exec(`set test.uid='${b}';insert into journal_private.media select '${b}',gen_random_uuid(),'${photo}'||repeat('A',695648) from generate_series(1,23)`)
await assert.rejects(call('put',a,photo+'A'.repeat(20000)),/capacity/)
await db.close();console.log('Postgres E1 passed')
