import {PGlite} from '@electric-sql/pglite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const db=new PGlite()
const a='11111111-1111-4111-8111-111111111111',b='22222222-2222-4222-8222-222222222222'
await db.exec(`create role anon;create role authenticated;create schema auth;
create table auth.users(id uuid primary key);
insert into auth.users values ('${a}'),('${b}');
create function auth.uid() returns uuid language sql stable as $$ select current_setting('test.uid',true)::uuid $$;
grant usage on schema auth to authenticated;`)
await db.exec(readFileSync(new URL('../../docs/product/sql/001-carnets-beta.sql',import.meta.url),'utf8'))
const table='public.gravity_notebooks_beta',select='select * from '+table
await db.exec('set role anon')
await assert.rejects(db.query(select),/permission denied/)
await db.exec(`set role authenticated; set test.uid='${a}'`)
const insert=`insert into ${table}(mutation,snapshot) values ('${a}','{"book":{}}')`
await db.exec(insert)
await assert.rejects(db.exec(insert),/duplicate/)
await db.exec(`set test.uid='${b}'`)
assert.equal((await db.query(select)).rows.length,0)
assert.equal((await db.query(`update ${table} set revision=2,mutation='${b}'`)).affectedRows,0)
await assert.rejects(db.exec(`insert into ${table} values ('${a}',1,'${b}','{"book":{}}')`),/row-level security/)
await db.exec(insert)
await assert.rejects(db.exec(`update ${table} set revision=1`),/Stale/)
const cas=`update ${table} set revision=2,mutation='${b}' where revision=1 returning revision`
assert.equal((await db.query(cas)).rows.length,1)
assert.equal((await db.query(cas)).rows.length,0)
await db.exec(`set test.uid='${a}'`)
assert.equal((await db.query(select)).rows[0].revision,1)
await db.close()
console.log('OK PostgreSQL local · isolation, écritures, conflit, doublon')
