"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatShort, todayString } from "@/lib/dates";
import {
  PRIORITY_LABELS,
  PRIORITY_STYLES,
  STATUS_LABELS,
  type Priority,
  type Status,
  type Task,
} from "@/lib/types";

const columns: { key: Status; dot: string }[] = [
  { key: "todo", dot: "bg-slate-400" },
  { key: "progress", dot: "bg-amber-400" },
  { key: "done", dot: "bg-emerald-500" },
];

const PRIORITY_BAR: Record<Priority, string> = {
  low: "bg-slate-300",
  medium: "bg-amber-400",
  high: "bg-red-500",
};

const card = "rounded-3xl bg-white dark:bg-[#1c1930] shadow-[0_8px_30px_rgba(76,29,149,0.06)] ring-1 ring-slate-900/5 dark:ring-white/10";

const fieldClass =
  "h-12 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/60 dark:bg-white/5 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white dark:focus:bg-[#1c1930] focus:ring-4 focus:ring-violet-100 dark:focus:ring-violet-500/20";

export function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState("");
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    api<Task[]>("/api/tasks")
      .then(setTasks)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function addTask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim()) return;
    setError("");
    setAdding(true);
    try {
      const task = await api<Task>("/api/tasks", {
        method: "POST",
        body: JSON.stringify({ title, priority, dueDate: dueDate || null }),
      });
      setTasks((current) => [...current, task]);
      setTitle("");
      setDueDate("");
      setPriority("medium");
    } catch (err) {
      setError((err as Error).message);
    }
    setAdding(false);
  }

  async function moveTask(id: number, status: Status) {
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

  async function deleteTask(id: number) {
    setError("");
    try {
      await api(`/api/tasks?id=${id}`, { method: "DELETE" });
      setTasks((current) => current.filter((t) => t.id !== id));
    } catch (err) {
      setError((err as Error).message);
    }
  }

  const today = todayString();
  const doneCount = tasks.filter((t) => t.status === "done").length;
  const progressCount = tasks.filter((t) => t.status === "progress").length;
  const overdueCount = tasks.filter((t) => !!t.dueDate && t.status !== "done" && t.dueDate < today).length;
  const percent = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  const stats = [
    { label: "Total tasks", value: tasks.length, tone: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300" },
    { label: "In progress", value: progressCount, tone: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300" },
    { label: "Completed", value: doneCount, tone: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" },
    { label: "Overdue", value: overdueCount, tone: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400" },
  ];

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-violet-600 to-indigo-700 p-7 text-white shadow-xl shadow-violet-500/25 md:p-9">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-24 right-24 h-56 w-56 rounded-full bg-white/5" />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">My Tasks</h1>
            <p className="mt-2 text-violet-100">
              {tasks.length === 0
                ? "Add your first task to get started."
                : `${doneCount} of ${tasks.length} tasks completed. Keep going!`}
            </p>
          </div>
          <div className="w-full max-w-xs">
            <div className="mb-2 flex justify-between text-sm font-semibold">
              <span>Progress</span>
              <span>{percent}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/20">
              <div
                className="h-2.5 rounded-full bg-white dark:bg-[#1c1930] transition-all duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className={`${card} p-5`}>
            <span className={`inline-flex rounded-xl px-2.5 py-1 text-xs font-bold ${stat.tone}`}>
              {stat.label}
            </span>
            <p className="mt-3 text-3xl font-extrabold tracking-tight">{stat.value}</p>
          </div>
        ))}
      </div>

      <form onSubmit={addTask} className={`${card} mt-6 flex flex-wrap gap-3 p-4`}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          maxLength={200}
          className={`${fieldClass} min-w-[14rem] flex-1`}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          aria-label="Priority"
          className={fieldClass}
        >
          {(Object.keys(PRIORITY_LABELS) as Priority[]).map((p) => (
            <option key={p} value={p}>
              {PRIORITY_LABELS[p]} priority
            </option>
          ))}
        </select>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          aria-label="Due date"
          className={fieldClass}
        />
        <button
          type="submit"
          disabled={adding}
          className="h-12 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 text-sm font-bold text-white shadow-lg shadow-violet-500/30 transition hover:brightness-110 disabled:opacity-60"
        >
          {adding ? "Adding..." : "+ Add Task"}
        </button>
      </form>

      {error && (
        <p className="mt-4 rounded-2xl bg-red-50 dark:bg-red-500/10 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400">{error}</p>
      )}

      {loading ? (
        <p className="mt-10 text-slate-500 dark:text-slate-400">Loading your tasks...</p>
      ) : (
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {columns.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.key);
            return (
              <section key={col.key} className="rounded-3xl bg-white/60 dark:bg-white/5 p-4 ring-1 ring-slate-900/5 dark:ring-white/10">
                <div className="mb-4 flex items-center gap-2 px-1">
                  <span className={`h-2.5 w-2.5 rounded-full ${col.dot}`} />
                  <h2 className="font-bold">{STATUS_LABELS[col.key]}</h2>
                  <span className="ml-auto rounded-full bg-white dark:bg-[#1c1930] px-2.5 py-0.5 text-xs font-bold text-slate-500 dark:text-slate-400 shadow-sm">
                    {colTasks.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {colTasks.map((task) => {
                    const overdue = !!task.dueDate && task.status !== "done" && task.dueDate < today;
                    return (
                      <div
                        key={task.id}
                        className="group relative overflow-hidden rounded-2xl bg-white dark:bg-[#1c1930] p-4 pl-5 shadow-sm ring-1 ring-slate-900/5 dark:ring-white/10 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/10"
                      >
                        <span className={`absolute inset-y-0 left-0 w-1.5 ${PRIORITY_BAR[task.priority]}`} />
                        <p
                          className={`break-words font-semibold ${
                            task.status === "done" ? "text-slate-400 line-through" : ""
                          }`}
                        >
                          {task.title}
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs font-semibold">
                          <span className={`rounded-full px-2.5 py-0.5 ${PRIORITY_STYLES[task.priority]}`}>
                            {PRIORITY_LABELS[task.priority]}
                          </span>
                          {task.dueDate && (
                            <span
                              className={`rounded-full px-2.5 py-0.5 ${
                                overdue ? "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400" : "bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400"
                              }`}
                            >
                              {overdue ? "Overdue: " : "Due "}
                              {formatShort(task.dueDate)}
                            </span>
                          )}
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <select
                            value={task.status}
                            onChange={(e) => moveTask(task.id, e.target.value as Status)}
                            aria-label="Move task"
                            className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 outline-none focus:border-violet-500"
                          >
                            {columns.map((c) => (
                              <option key={c.key} value={c.key}>
                                {STATUS_LABELS[c.key]}
                              </option>
                            ))}
                          </select>
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-400 transition hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-500 dark:hover:text-red-400"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    );
                  })}
                  {colTasks.length === 0 && (
                    <p className="rounded-2xl border border-dashed border-slate-300 dark:border-white/20 p-6 text-center text-sm text-slate-400">
                      No tasks here
                    </p>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}