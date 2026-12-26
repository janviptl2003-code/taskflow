import { betterAuth } from "better-auth";
import { getMigrations } from "better-auth/db/migration";
import pg from "pg";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// 1) Login tables (user, session, account, verification) - created by Better Auth
const auth = betterAuth({ database: pool, emailAndPassword: { enabled: true } });
const { runMigrations } = await getMigrations(auth.options);
await runMigrations();
console.log("Done: login tables are ready");

// 2) Our own tasks table
await pool.query(`
  create table if not exists tasks (
    id          bigint generated always as identity primary key,
    user_id     text not null references "user"(id) on delete cascade,
    title       text not null check (char_length(title) between 1 and 200),
    status      text not null default 'todo' check (status in ('todo', 'progress', 'done')),
    priority    text not null default 'medium' check (priority in ('low', 'medium', 'high')),
    due_date    date,
    created_at  timestamptz not null default now()
  )
`);
await pool.query(`create index if not exists tasks_user_id_idx on tasks (user_id)`);
console.log("Done: tasks table is ready");

await pool.end();
