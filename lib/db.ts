import { Pool, types } from "pg";

// Return Postgres "date" columns as plain "YYYY-MM-DD" text (no timezone surprises)
types.setTypeParser(1082, (value: string) => value);

// Reuse one connection pool, even when Next.js reloads files in development
const globalForDb = globalThis as unknown as { pgPool?: Pool };

export const pool =
  globalForDb.pgPool ?? new Pool({ connectionString: process.env.DATABASE_URL });

if (process.env.NODE_ENV !== "production") {
  globalForDb.pgPool = pool;
}
