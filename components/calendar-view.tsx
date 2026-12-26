"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { buildMonth, formatLong, monthTitle, todayString } from "@/lib/dates";
import {
  PRIORITY_LABELS,
  PRIORITY_STYLES,
  STATUS_LABELS,
  type Priority,
  type Status,
  type Task,
} from "@/lib/types";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const CHIP_STYLES: Record<Status, string> = {
  todo: "bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200",
  progress: "bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300",
  done: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 line-through",
};

const fieldClass =
  "h-11 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/60 dark:bg-white/5 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white dark:focus:bg-[#1c1930] focus:ring-4 focus:ring-violet-100 dark:focus:ring-violet-500/20";

export function CalendarView() {
  const today = todayString();
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [selected, setSelected] = useState(today);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");

  useEffect(() => {
    api<Task[]>("/api/tasks")
      .then(setTasks)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const cells = useMemo(() => buildMonth(cursor.year, cursor.month), [cursor]);

  const byDate = useMemo(() => {
    const map = new Map<string, Task[]>();
    for (const task of tasks) {
      if (!task.dueDate) continue;
      map.set(task.dueDate, [...(map.get(task.dueDate) ?? []), task]);
    }
    return map;
  }, [tasks]);

  const noDateCount = tasks.filter((t) => !t.dueDate).length;
  const dayTasks = byDate.get(selected) ?? [];

  function changeMonth(step: number) {
    const d = new Date(cursor.year, cursor.month + step, 1);
    setCursor({ year: d.getFullYear(), month: d.getMonth() });
  }

  function goToToday() {
    const now = new Date();
    setCursor({ year: now.getFullYear(), month: now.getMonth() });
    setSelected(today);
  }

  async function addTask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim()) return;
    setError("");
    try {
      const task = await api<Task>("/api/tasks", {
        method: "POST",
        body: JSON.stringify({ title, priority, dueDate: selected }),
      });
      setTasks((current) => [...current, task]);
      setTitle("");
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function setStatus(id: number, status: Status) {
    setError("");
    try {
      const updated = await api<Task>("/api/tasks", {
        method: "PATCH",
        body: JSON.stringify({ id, status }),
      });
      setTasks((current) => current.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function removeTask(id: number) {
    setError("");
    try {
      await api(`/api/tasks?id=${id}`, { method: "DELETE" });
      setTasks((current) => current.filter((t) => t.id !== id));
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Calendar</h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">See your tasks by due date.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => changeMonth(-1)}
            aria-label="Previous month"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white dark:bg-[#1c1930] text-slate-600 dark:text-slate-300 shadow-sm ring-1 ring-slate-900/5 dark:ring-white/10 transition hover:bg-violet-50 dark:hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-violet-300"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <span className="min-w-44 text-center text-lg font-extrabold">{monthTitle(cursor.year, cursor.month)}</span>
          <button
            onClick={() => changeMonth(1)}
            aria-label="Next month"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white dark:bg-[#1c1930] text-slate-600 dark:text-slate-300 shadow-sm ring-1 ring-slate-900/5 dark:ring-white/10 transition hover:bg-violet-50 dark:hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-violet-300"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
          <button
            onClick={goToToday}
            className="h-10 rounded-xl bg-white dark:bg-[#1c1930] px-4 text-sm font-semibold text-slate-600 dark:text-slate-300 shadow-sm ring-1 ring-slate-900/5 dark:ring-white/10 transition hover:bg-violet-50 dark:hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-violet-300"
          >
            Today
          </button>
        </div>
      </div>

      {error && (
        <p className="mt-4 rounded-2xl bg-red-50 dark:bg-red-500/10 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400">{error}</p>
      )}

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_20rem]">
        <div className="overflow-hidden rounded-3xl bg-white dark:bg-[#1c1930] shadow-[0_8px_30px_rgba(76,29,149,0.06)] ring-1 ring-slate-900/5 dark:ring-white/10">
          <div className="grid grid-cols-7 border-b border-slate-100 dark:border-white/5 bg-violet-50/50 dark:bg-violet-500/10 text-center text-xs font-bold uppercase tracking-wide text-violet-700/70 dark:text-violet-300/70">
            {WEEKDAYS.map((d) => (
              <div key={d} className="py-3">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {cells.map((cell) => {
              const list = byDate.get(cell.date) ?? [];
              const isSelected = cell.date === selected;
              const isToday = cell.date === today;
              return (
                <button
                  key={cell.date}
                  onClick={() => setSelected(cell.date)}
                  className={`flex h-28 flex-col items-stretch gap-1 border-b border-r border-slate-100 dark:border-white/5 p-2 text-left transition hover:bg-violet-50/60 dark:hover:bg-violet-500/10 ${
                    cell.inMonth ? "bg-white dark:bg-[#1c1930]" : "bg-slate-50/60 dark:bg-white/5 text-slate-300 dark:text-slate-600"
                  } ${isSelected ? "bg-violet-50 dark:bg-violet-500/10 ring-2 ring-inset ring-violet-500" : ""}`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                      isToday ? "bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/30" : ""
                    }`}
                  >
                    {cell.day}
                  </span>
                  {list.slice(0, 2).map((t) => (
                    <span
                      key={t.id}
                      className={`truncate rounded-lg px-2 py-0.5 text-[11px] font-semibold ${CHIP_STYLES[t.status]}`}
                    >
                      {t.title}
                    </span>
                  ))}
                  {list.length > 2 && (
                    <span className="px-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      +{list.length - 2} more
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <aside className="h-fit rounded-3xl bg-white dark:bg-[#1c1930] p-6 shadow-[0_8px_30px_rgba(76,29,149,0.06)] ring-1 ring-slate-900/5 dark:ring-white/10">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">Selected day</p>
          <h2 className="mt-1 text-lg font-extrabold">{formatLong(selected)}</h2>

          {loading ? (
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Loading...</p>
          ) : dayTasks.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-slate-300 dark:border-white/20 p-5 text-center text-sm text-slate-400">
              Nothing due this day
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {dayTasks.map((task) => (
                <div key={task.id} className="rounded-2xl bg-slate-50/70 dark:bg-white/5 p-4 ring-1 ring-slate-900/5 dark:ring-white/10">
                  <p className={`break-words font-semibold ${task.status === "done" ? "text-slate-400 line-through" : ""}`}>
                    {task.title}
                  </p>
                  <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${PRIORITY_STYLES[task.priority]}`}>
                    {PRIORITY_LABELS[task.priority]}
                  </span>
                  <div className="mt-2 flex items-center justify-between">
                    <select
                      value={task.status}
                      onChange={(e) => setStatus(task.id, e.target.value as Status)}
                      aria-label="Change status"
                      className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#1c1930] px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 outline-none focus:border-violet-500"
                    >
                      {(Object.keys(STATUS_LABELS) as Status[]).map((s) => (
                        <option key={s} value={s}>
                          {STATUS_LABELS[s]}
                        </option>
                      ))}
                    </select>
                    <button onClick={() => removeTask(task.id)} className="text-xs text-slate-400 hover:text-red-500 dark:hover:text-red-400">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={addTask} className="mt-5 space-y-2 border-t border-slate-100 dark:border-white/5 pt-5">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Add a task for this day</p>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title"
              maxLength={200}
              className={`${fieldClass} w-full`}
            />
            <div className="flex gap-2">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                aria-label="Priority"
                className={`${fieldClass} flex-1`}
              >
                {(Object.keys(PRIORITY_LABELS) as Priority[]).map((p) => (
                  <option key={p} value={p}>
                    {PRIORITY_LABELS[p]}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="h-11 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 text-sm font-bold text-white shadow-lg shadow-violet-500/30 transition hover:brightness-110"
              >
                Add
              </button>
            </div>
          </form>

          {noDateCount > 0 && (
            <p className="mt-5 text-xs text-slate-500 dark:text-slate-400">
              {noDateCount} {noDateCount === 1 ? "task has" : "tasks have"} no due date.{" "}
              <Link href="/dashboard" className="font-semibold text-violet-600 dark:text-violet-400 hover:underline">
                See them on My Tasks
              </Link>
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}