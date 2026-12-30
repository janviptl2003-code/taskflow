"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatShort, toDateString, todayString } from "@/lib/dates";
import {
  PRIORITY_LABELS,
  PRIORITY_STYLES,
  STATUS_LABELS,
  type Priority,
  type Status,
  type Task,
} from "@/lib/types";

const card =
  "rounded-3xl bg-white dark:bg-[#1c1930] shadow-[0_8px_30px_rgba(76,29,149,0.06)] ring-1 ring-slate-900/5 dark:ring-white/10";

const STATUS_BAR: Record<Status, string> = {
  todo: "from-slate-300 to-slate-400",
  progress: "from-amber-300 to-orange-400",
  done: "from-emerald-400 to-teal-500",
};

const PRIORITY_COLOR: Record<Priority, string> = {
  high: "bg-red-500",
  medium: "bg-amber-400",
  low: "bg-slate-300 dark:bg-slate-500",
};

function Bar({ value, max, className }: { value: number; max: number; className: string }) {
  const width = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className="h-3 rounded-full bg-slate-100 dark:bg-white/10">
      <div
        className={`h-3 rounded-full bg-gradient-to-r transition-all duration-500 ${className}`}
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

export function StatsView() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Task[]>("/api/tasks")
      .then(setTasks)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="mt-10 text-slate-500 dark:text-slate-400">Loading your stats...</p>;
  }
  if (error) {
    return (
      <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600 dark:bg-red-500/10 dark:text-red-400">
        {error}
      </p>
    );
  }

  const today = todayString();
  const [ty, tm, td] = today.split("-").map(Number);
  const inSevenDays = toDateString(new Date(ty, tm - 1, td + 7));
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === "done");
  const open = tasks.filter((t) => t.status !== "done");
  const percent = total ? Math.round((done.length / total) * 100) : 0;

  const byStatus = (["todo", "progress", "done"] as Status[]).map((s) => ({
    key: s,
    count: tasks.filter((t) => t.status === s).length,
  }));
  const maxStatus = Math.max(1, ...byStatus.map((s) => s.count));

  const byPriority = (["high", "medium", "low"] as Priority[]).map((p) => {
    const all = tasks.filter((t) => t.priority === p);
    return { key: p, total: all.length, done: all.filter((t) => t.status === "done").length };
  });
  const maxPriority = Math.max(1, ...byPriority.map((p) => p.total));

  const outlook = [
    { label: "Overdue", count: open.filter((t) => t.dueDate && t.dueDate < today).length, tone: "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400" },
    { label: "Due today", count: open.filter((t) => t.dueDate === today).length, tone: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300" },
    { label: "Next 7 days", count: open.filter((t) => t.dueDate && t.dueDate > today && t.dueDate <= inSevenDays).length, tone: "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300" },
    { label: "Later", count: open.filter((t) => t.dueDate && t.dueDate > inSevenDays).length, tone: "bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300" },
    { label: "No due date", count: open.filter((t) => !t.dueDate).length, tone: "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300" },
  ];

  const nextUp = open
    .filter((t) => !!t.dueDate)
    .sort((a, b) => (a.dueDate! < b.dueDate! ? -1 : a.dueDate! > b.dueDate! ? 1 : 0))
    .slice(0, 5);

  // Donut: circle with r=52 has a circumference of about 326.7
  const circumference = 2 * Math.PI * 52;

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-violet-600 to-indigo-700 p-7 text-white shadow-xl shadow-violet-500/25 md:p-9">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
        <div className="relative">
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Stats</h1>
          <p className="mt-2 text-violet-100">
            {total === 0
              ? "Add some tasks and your numbers will show up here."
              : `${done.length} of ${total} tasks done, ${open.length} still open.`}
          </p>
        </div>
      </div>

      {total === 0 ? (
        <div className={`${card} mt-6 p-10 text-center`}>
          <p className="text-lg font-bold">Nothing to show yet</p>
          <p className="mt-2 text-slate-500 dark:text-slate-400">Your stats appear once you add your first task.</p>
          <Link
            href="/dashboard"
            className="mt-6 inline-flex h-12 items-center rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 text-sm font-bold text-white shadow-lg shadow-violet-500/30 transition hover:brightness-110"
          >
            Go to My Tasks
          </Link>
        </div>
      ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {/* Completion ring */}
          <section className={`${card} flex flex-col items-center p-7`}>
            <h2 className="self-start font-bold">Completion</h2>
            <div className="relative mt-5 h-44 w-44">
              <svg viewBox="0 0 120 120" className="h-44 w-44 -rotate-90" aria-hidden="true">
                <defs>
                  <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#4f46e5" />
                  </linearGradient>
                </defs>
                <circle cx="60" cy="60" r="52" fill="none" strokeWidth="12" className="stroke-slate-100 dark:stroke-white/10" />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  strokeWidth="12"
                  strokeLinecap="round"
                  stroke="url(#ring)"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference * (1 - percent / 100)}
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-extrabold tracking-tight">{percent}%</span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">completed</span>
              </div>
            </div>
            <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
              {done.length} done, {open.length} to go
            </p>
          </section>

          {/* By status */}
          <section className={`${card} p-7`}>
            <h2 className="font-bold">By status</h2>
            <div className="mt-5 space-y-5">
              {byStatus.map((s) => (
                <div key={s.key}>
                  <div className="mb-2 flex justify-between text-sm font-semibold">
                    <span>{STATUS_LABELS[s.key]}</span>
                    <span className="text-slate-500 dark:text-slate-400">{s.count}</span>
                  </div>
                  <Bar value={s.count} max={maxStatus} className={STATUS_BAR[s.key]} />
                </div>
              ))}
            </div>
          </section>

          {/* By priority */}
          <section className={`${card} p-7`}>
            <h2 className="font-bold">By priority</h2>
            <div className="mt-5 space-y-5">
              {byPriority.map((p) => (
                <div key={p.key}>
                  <div className="mb-2 flex justify-between text-sm font-semibold">
                    <span>{PRIORITY_LABELS[p.key]}</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {p.done} of {p.total} done
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 dark:bg-white/10">
                    <div className="h-3 overflow-hidden rounded-full transition-all duration-500" style={{ width: `${Math.round((p.total / maxPriority) * 100)}%` }}>
                      <div className="flex h-3">
                        <div className={PRIORITY_COLOR[p.key]} style={{ width: `${p.total ? (p.done / p.total) * 100 : 0}%` }} />
                        <div className={`${PRIORITY_COLOR[p.key]} opacity-40`} style={{ width: `${p.total ? ((p.total - p.done) / p.total) * 100 : 0}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-400">Solid part = done, faded part = still open.</p>
          </section>

          {/* Due date outlook */}
          <section className={`${card} p-7 lg:col-span-2`}>
            <h2 className="font-bold">Open tasks by due date</h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {outlook.map((o) => (
                <div key={o.label} className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                  <span className={`inline-flex rounded-xl px-2.5 py-1 text-xs font-bold ${o.tone}`}>{o.label}</span>
                  <p className="mt-3 text-3xl font-extrabold tracking-tight">{o.count}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Next up */}
          <section className={`${card} p-7`}>
            <h2 className="font-bold">Coming up</h2>
            {nextUp.length === 0 ? (
              <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">No open tasks with a due date.</p>
            ) : (
              <ul className="mt-5 space-y-3">
                {nextUp.map((t) => (
                  <li key={t.id} className="flex items-center gap-3">
                    <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${PRIORITY_STYLES[t.priority]}`}>
                      {PRIORITY_LABELS[t.priority]}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold">{t.title}</span>
                    <span
                      className={`shrink-0 text-xs font-semibold ${
                        t.dueDate! < today ? "text-red-500" : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {formatShort(t.dueDate!)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}