import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

const STATUSES = ["todo", "progress", "done"];
const PRIORITIES = ["low", "medium", "high"];

// What we send back for each task
const COLUMNS = `id::int as id, title, status, priority, due_date as "dueDate"`;

function unauthorized() {
  return NextResponse.json({ error: "Please log in." }, { status: 401 });
}

function bad(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

// GET /api/tasks -> all tasks of the logged-in user
export async function GET() {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  const { rows } = await pool.query(
    `select ${COLUMNS} from tasks where user_id = $1 order by created_at, id`,
    [user.id]
  );
  return NextResponse.json(rows);
}

// POST /api/tasks -> create a task
export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  const body = await request.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const status = body?.status ?? "todo";
  const priority = body?.priority ?? "medium";
  const dueDate = body?.dueDate ? String(body.dueDate) : null;

  if (!title || title.length > 200) return bad("Task title must be 1 to 200 characters.");
  if (!STATUSES.includes(status)) return bad("Invalid status.");
  if (!PRIORITIES.includes(priority)) return bad("Invalid priority.");
  if (dueDate && !isValidDate(dueDate)) return bad("Invalid due date.");

  const { rows } = await pool.query(
    `insert into tasks (user_id, title, status, priority, due_date)
     values ($1, $2, $3, $4, $5)
     returning ${COLUMNS}`,
    [user.id, title, status, priority, dueDate]
  );
  return NextResponse.json(rows[0], { status: 201 });
}

// PATCH /api/tasks -> change a task. Body: { id, title?, status?, priority?, dueDate? }
export async function PATCH(request: Request) {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  const body = await request.json().catch(() => null);
  const id = Number(body?.id);
  if (!Number.isInteger(id)) return bad("Missing task id.");

  let title: string | null = null;
  if (body.title !== undefined) {
    title = typeof body.title === "string" ? body.title.trim() : "";
    if (!title || title.length > 200) return bad("Task title must be 1 to 200 characters.");
  }
  const status = body.status ?? null;
  if (status !== null && !STATUSES.includes(status)) return bad("Invalid status.");
  const priority = body.priority ?? null;
  if (priority !== null && !PRIORITIES.includes(priority)) return bad("Invalid priority.");

  // dueDate: a date string sets it, null clears it, leaving it out keeps it
  const changeDueDate = body.dueDate !== undefined;
  const dueDate = body.dueDate ? String(body.dueDate) : null;
  if (dueDate && !isValidDate(dueDate)) return bad("Invalid due date.");

  const { rows } = await pool.query(
    `update tasks set
       title    = coalesce($3, title),
       status   = coalesce($4, status),
       priority = coalesce($5, priority),
       due_date = case when $6::boolean then $7::date else due_date end
     where id = $1 and user_id = $2
     returning ${COLUMNS}`,
    [id, user.id, title, status, priority, changeDueDate, dueDate]
  );
  if (rows.length === 0) {
    return NextResponse.json({ error: "Task not found." }, { status: 404 });
  }
  return NextResponse.json(rows[0]);
}

// DELETE /api/tasks?id=5 -> delete one task
// DELETE /api/tasks?all=true -> delete all of your tasks
export async function DELETE(request: Request) {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  const params = new URL(request.url).searchParams;

  if (params.get("all") === "true") {
    await pool.query(`delete from tasks where user_id = $1`, [user.id]);
    return NextResponse.json({ ok: true });
  }

  const id = Number(params.get("id"));
  if (!Number.isInteger(id)) return bad("Missing task id.");

  const result = await pool.query(`delete from tasks where id = $1 and user_id = $2`, [
    id,
    user.id,
  ]);
  if (result.rowCount === 0) {
    return NextResponse.json({ error: "Task not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}