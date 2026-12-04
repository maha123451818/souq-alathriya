import { PGlite } from "@electric-sql/pglite";
import fs from "node:fs";
const root = process.argv[2] ?? new URL("..", import.meta.url).pathname;
const db = new PGlite();
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log("  ✓", m); } else { fail++; console.log("  ✗", m); } };
async function expectErr(sql, re, m) { try { await db.exec(sql); ok(false, m + " (no error)"); } catch (e) { ok(re.test(e.message), m + " → " + e.message.split("\n")[0]); } }

await db.exec(`
create schema auth; create schema storage;
create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb default '{}');
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
create table storage.buckets (id text primary key, name text, public boolean);
create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text);
create function storage.foldername(name text) returns text[] language sql immutable as $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name,'/'),1)-1] $$;
alter table storage.objects enable row level security;
create role authenticated;
`);
for (const f of ["0001_init.sql", "0002_seed_skills.sql"]) {
  await db.exec(fs.readFileSync(`${root}/supabase/migrations/${f}`, "utf8").replace(/create extension[^;]*;/, ""));
  console.log("loaded", f);
}
await db.exec(`grant usage on schema public, auth, storage to authenticated;
grant all on all tables in schema public, storage to authenticated;
grant execute on all functions in schema public, auth, storage to authenticated;`);

const U = { a: "11111111-1111-1111-1111-111111111111", b: "22222222-2222-2222-2222-222222222222", m: "33333333-3333-3333-3333-333333333333", s: "44444444-4444-4444-4444-444444444444", ad: "55555555-5555-5555-5555-555555555555" };
const O = { a: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", b: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb" };
await db.exec(`insert into auth.users (id, email, raw_user_meta_data) values
 ('${U.a}','a@x','{"full_name":"Owner A"}'),('${U.b}','b@x','{}'),('${U.m}','m@x','{}'),('${U.s}','s@x','{}'),('${U.ad}','ad@x','{}');`);
const prof = await db.query(`select count(*)::int n, max(full_name) filter (where id='${U.a}') fa from profiles`);
console.log("Profiles trigger"); ok(prof.rows[0].n === 5 && prof.rows[0].fa === "Owner A", "a profile is created for every auth user");
await db.exec(`update profiles set platform_role='staff' where id='${U.s}'; update profiles set platform_role='admin' where id='${U.ad}';
insert into organizations (id,name) values ('${O.a}','Org A'),('${O.b}','Org B');
insert into organization_members values ('${O.a}','${U.a}','client_owner'),('${O.b}','${U.b}','client_owner'),('${O.a}','${U.m}','client_member');
insert into products (organization_id,name) values ('${O.a}','PA'),('${O.b}','PB');
insert into campaigns (id,organization_id,name,channel) values ('c0000000-0000-0000-0000-00000000000a','${O.a}','CA','instagram');
insert into ads (id,organization_id,format,headline) values ('d0000000-0000-0000-0000-00000000000a','${O.a}','image','AdA');
insert into approvals (id,organization_id,kind,ref_table,ref_id,title) values
 ('e0000000-0000-0000-0000-00000000000a','${O.a}','ad','ads','d0000000-0000-0000-0000-00000000000a','Approve ad A'),
 ('e0000000-0000-0000-0000-00000000000b','${O.a}','campaign_launch','campaigns','c0000000-0000-0000-0000-00000000000a','Launch CA');
insert into tasks (organization_id,title,owner) values ('${O.a}','client task','client'),('${O.a}','team task','agency');`);

const as = async (uid, fn) => { await db.exec(`set role authenticated; select set_config('request.jwt.claim.sub','${uid ?? ""}',false);`); try { return await fn(); } finally { await db.exec(`reset role; select set_config('request.jwt.claim.sub','',false);`); } };
const q = async (sql) => (await db.query(sql)).rows;

console.log("RLS tenant isolation");
await as(U.a, async () => {
  const p = await q(`select name from products`); ok(p.length === 1 && p[0].name === "PA", "owner A sees only Org A products");
  ok((await q(`select * from organizations`)).length === 1, "owner A sees one organization");
  ok((await q(`select * from skills`)).length === 0, "client cannot read skills library");
  const r = await q(`update products set name='hack' where organization_id='${O.b}' returning id`); ok(r.length === 0, "owner A cannot update Org B products");
  await expectErr(`insert into products (organization_id,name) values ('${O.b}','x')`, /row-level security/, "owner A cannot insert into Org B");
  await expectErr(`update profiles set platform_role='admin' where id='${U.a}'`, /row-level security/, "client cannot promote self to admin");
  ok((await q(`select * from audit_requests`)).length === 0, "client cannot read audit requests");
});
await as(U.b, async () => { ok((await q(`select * from approvals`)).length === 0, "owner B sees no Org A approvals"); });
await as(U.s, async () => { ok((await q(`select * from products`)).length === 2, "staff sees all orgs"); ok((await q(`select * from skills`)).length === 30, "staff reads 30 skills"); });
await as(null, async () => { ok((await q(`select * from products`)).length === 0, "anonymous sees nothing"); await db.exec(`insert into audit_requests (business_name, contact_name, phone, industry, goals) values ('x','y','0500000000','z','g')`).then(() => ok(true, "anonymous can submit audit request"), (e) => ok(false, "anon audit insert: " + e.message)); });

console.log("Tasks");
await as(U.m, async () => {
  const r = await q(`update tasks set status='done' where title='client task' returning id`); ok(r.length === 1, "member ticks a client task");
  const r2 = await q(`update tasks set status='done' where title='team task' returning id`); ok(r2.length === 0, "member cannot change a team task");
  await expectErr(`update tasks set title='renamed' where title='client task'`, /only change task status/, "member cannot rename a task");
});

console.log("Approvals");
await as(U.m, async () => { const r = await q(`update approvals set status='approved' where id='e0000000-0000-0000-0000-00000000000a' returning id`); ok(r.length === 0, "non-owner member cannot decide (RLS)"); });
await as(U.b, async () => { const r = await q(`update approvals set status='approved' where id='e0000000-0000-0000-0000-00000000000a' returning id`); ok(r.length === 0, "other org owner cannot decide"); });
await as(U.s, async () => { await expectErr(`update approvals set status='approved' where id='e0000000-0000-0000-0000-00000000000a'`, /not allowed to decide/, "staff (non-admin) cannot decide for the client"); });
await expectErr(`update approvals set status='approved' where id='e0000000-0000-0000-0000-00000000000a'`, /not allowed to decide/, "service role (no user) cannot decide");
await as(U.a, async () => {
  await expectErr(`update approvals set title='x', status='approved' where id='e0000000-0000-0000-0000-00000000000a'`, /only status and comment/, "owner cannot edit approval content");
  const r = await q(`update approvals set status='approved', comment='ok' where id='e0000000-0000-0000-0000-00000000000a' returning decided_by`); ok(r[0]?.decided_by === U.a, "owner approves; decided_by recorded");
  await expectErr(`update approvals set status='rejected' where id='e0000000-0000-0000-0000-00000000000a'`, /already decided/, "decision cannot be changed afterwards");
});
ok((await q(`select approval_status from ads where id='d0000000-0000-0000-0000-00000000000a'`))[0].approval_status === "approved", "linked ad marked approved");
ok((await q(`select count(*)::int n from activity_log where action='approval.approved' and actor_id='${U.a}'`))[0].n === 1, "decision written to activity log");

console.log("Campaign launch guard");
await expectErr(`insert into campaigns (organization_id,name,channel,status) values ('${O.a}','direct live','instagram','live')`, /requires an approved/, "cannot insert a campaign already live");
await expectErr(`update campaigns set status='live' where id='c0000000-0000-0000-0000-00000000000a'`, /requires an approved/, "cannot go live before launch approval");
await as(U.a, async () => { await q(`update approvals set status='approved' where id='e0000000-0000-0000-0000-00000000000b'`); });
await db.exec(`update campaigns set status='live' where id='c0000000-0000-0000-0000-00000000000a'`); ok(true, "goes live after owner approval");

console.log("Storage");
await db.exec(`insert into storage.objects (bucket_id,name) values ('org-assets','${O.a}/logo.png'),('org-assets','${O.b}/logo.png')`);
await as(U.a, async () => {
  ok((await q(`select name from storage.objects`)).length === 1, "owner A sees only Org A files");
  await expectErr(`insert into storage.objects (bucket_id,name) values ('org-assets','${O.b}/x.png')`, /row-level security/, "owner A cannot upload into Org B folder");
});
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
