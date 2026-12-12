// Runs the real migration in an in-process Postgres with a stub of Supabase auth.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const A = "00000000-0000-0000-0000-00000000000a";
const B = "00000000-0000-0000-0000-00000000000b";

test("schema, row level security and limits", async () => {
  const db = new PGlite();
  await db.exec(`
    create schema auth;
    create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb default '{}', email_confirmed_at timestamptz default now());
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('app.uid', true),'')::uuid $$;
    create role anon; create role authenticated; create role service_role;
    grant usage on schema auth to anon, authenticated; grant execute on function auth.uid() to anon, authenticated;`);
  await db.exec(readFileSync(new URL("../supabase/migrations/0001_init.sql", import.meta.url), "utf8"));
  // Grants come only from the migrations, as on a project without automatic privileges.
  await db.exec(readFileSync(new URL("../supabase/migrations/0002_grants.sql", import.meta.url), "utf8"));
  await db.exec(`insert into auth.users (id,email) values ('${A}','a@x.test'), ('${B}','b@x.test');`);

  const as = async (uid) => db.exec(`reset role; select set_config('app.uid','${uid}',false); set role authenticated;`);
  const rows = async (sql) => (await db.query(sql)).rows;

  await as(A);
  await db.query(`insert into emails (subject, body, score, report) values ('s','b',80,'{}')`);
  assert.equal((await rows("select * from emails")).length, 1);
  for (let i = 0; i < 5; i++) assert.equal((await rows("select consume_usage('analysis') ok"))[0].ok, true);
  assert.equal((await rows("select consume_usage('analysis') ok"))[0].ok, false, "free limit enforced");
  await assert.rejects(db.query(`insert into subscriptions (user_id, plan) values ('${A}','pro')`));
  await assert.rejects(db.query(`update subscriptions set plan='pro'`));
  assert.equal((await rows("select my_plan() p"))[0].p, "basic", "user cannot upgrade themselves");
  await assert.rejects(db.query(`insert into payment_requests (user_id,plan,cycle,status) values ('${A}','pro','yearly','approved')`));
  await db.query("select create_team('Team A')");
  await db.query(`insert into invites (org_id,email) values (my_org(),'b@x.test')`);

  await assert.rejects(db.query(`update profiles set email='spoof@x.test'`), "email is not user-editable");
  await assert.rejects(db.query(`select effective_plan('${B}')`));
  await db.exec("reset role; set role anon;");
  await db.query(`insert into game_scores (name, score) values ('n', 100)`);
  await assert.rejects(db.query("select * from contact_messages"));

  await as(B);
  assert.equal((await rows("select * from emails")).length, 0, "tenant isolation");
  assert.equal((await rows("select * from profiles")).length, 1);
  assert.equal((await rows("select * from team_stats()")).length, 0);
  const [inv] = await rows("select * from my_invites()");
  await db.query(`select accept_invite('${inv.id}')`);

  await as(A);
  assert.equal((await rows("select * from team_stats()")).length, 2);
  await db.exec(`reset role; update subscriptions set plan='team', seats=2 where user_id='${A}';`);
  await as(B);
  assert.equal((await rows("select my_plan() p"))[0].p, "team", "seat inherited from owner");
});
