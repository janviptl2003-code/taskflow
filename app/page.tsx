import Link from "next/link";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const svgProps = {
  viewBox: "0 0 24 24",
  className: "h-6 w-6",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const features = [
  {
    title: "Task board",
    text: "Move work from To Do to In Progress to Completed. See everything at a glance.",
    icon: (
      <svg {...svgProps}>
        <rect x="3" y="3" width="7" height="18" rx="2" />
        <rect x="14" y="3" width="7" height="10" rx="2" />
      </svg>
    ),
  },
  {
    title: "Calendar view",
    text: "Every due date on a monthly calendar. Click a day to see or add tasks.",
    icon: (
      <svg {...svgProps}>
        <path d="M8 2v3M16 2v3" />
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M3 10h18" />
      </svg>
    ),
  },
  {
    title: "Priorities and due dates",
    text: "Mark tasks low, medium or high priority. Overdue tasks are highlighted for you.",
    icon: (
      <svg {...svgProps}>
        <path d="M4 22V4a1 1 0 0 1 1-1h13l-2 5 2 5H5" />
      </svg>
    ),
  },
  {
    title: "Progress tracking",
    text: "A live progress bar and counters show how much you have finished.",
    icon: (
      <svg {...svgProps}>
        <path d="M3 3v18h18" />
        <path d="m7 15 4-4 3 3 5-6" />
      </svg>
    ),
  },
  {
    title: "Private by design",
    text: "Your account and tasks are stored in a secure database. Only you can see them.",
    icon: (
      <svg {...svgProps}>
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
    ),
  },
  {
    title: "Light and dark mode",
    text: "Switch the look any time. TaskFlow remembers your choice.",
    icon: (
      <svg {...svgProps}>
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    ),
  },
];

const steps = [
  { title: "Create your account", text: "Sign up with your email. It is free and takes under a minute." },
  { title: "Add your tasks", text: "Give each task a priority and a due date, or leave the date empty." },
  { title: "Stay on track", text: "Move tasks across the board and watch your progress grow." },
];

const card =
  "rounded-3xl bg-white shadow-[0_8px_30px_rgba(76,29,149,0.06)] ring-1 ring-slate-900/5 dark:bg-[#1c1930] dark:ring-white/10";

export default function LandingPage() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-[#F6F5FB] bg-[radial-gradient(70rem_32rem_at_50%_-10rem,rgba(139,92,246,0.22),transparent)] text-slate-900 dark:bg-[#0f0d1a] dark:text-slate-100">
      <style>{`
        @keyframes tf-float { 0%,100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(220px,-160px,0) scale(1.3); } }
        @keyframes tf-drift { 0%,100% { transform: translate3d(0,0,0) scale(1.1); } 50% { transform: translate3d(-240px,180px,0) scale(0.9); } }
      `}</style>

      {/* Animated gradient background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-24 h-[36rem] w-[36rem] rounded-full bg-violet-500/40 blur-3xl animate-[tf-float_9s_ease-in-out_infinite] dark:bg-violet-600/35" />
        <div className="absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-pink-400/35 blur-3xl animate-[tf-drift_11s_ease-in-out_infinite] dark:bg-pink-500/25" />
        <div className="absolute left-1/4 top-1/2 h-[32rem] w-[32rem] rounded-full bg-indigo-400/35 blur-3xl animate-[tf-drift_10s_ease-in-out_infinite] dark:bg-indigo-500/30" />
        <div className="absolute -bottom-40 right-1/4 h-[34rem] w-[34rem] rounded-full bg-fuchsia-400/30 blur-3xl animate-[tf-float_12s_ease-in-out_infinite] dark:bg-fuchsia-500/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(100,116,139,0.20)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)] dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.10)_1px,transparent_1px)]" />
      </div>

      {/* Top bar */}
      <header className="mx-auto flex max-w-[120rem] items-center justify-between px-6 py-5 lg:px-12 xl:px-20">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 dark:text-slate-300 md:flex">
          <a href="#features" className="hover:text-violet-600 dark:hover:text-violet-400">
            Features
          </a>
          <a href="#how" className="hover:text-violet-600 dark:hover:text-violet-400">
            How it works
          </a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle compact />
          <Link
            href="/login"
            className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-white dark:text-slate-200 dark:hover:bg-white/5 sm:block"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-500/30 transition hover:brightness-110"
          >
            Get started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-[120rem] items-center gap-14 px-6 pb-16 pt-12 lg:grid-cols-2 lg:px-12 xl:px-20 xl:pt-20">
        <div className="text-center lg:text-left">
          <span className="inline-block rounded-full bg-violet-100 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
            Simple task management
          </span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.1] tracking-tight md:text-6xl xl:text-7xl">
            Plan your day.{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
              Finish what matters.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-400 md:text-xl lg:mx-0">
            TaskFlow keeps every task, deadline and priority in one calm place, so you always know what to do next.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Link
              href="/signup"
              className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-4 font-bold text-white shadow-xl shadow-violet-500/30 transition hover:brightness-110"
            >
              Start for free
            </Link>
            <Link
              href="/login"
              className={`${card} px-8 py-4 font-bold text-slate-700 transition hover:text-violet-700 dark:text-slate-200`}
            >
              Log in
            </Link>
          </div>
          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">Free to use. No credit card needed.</p>
        </div>

        {/* Product preview (illustration) */}
        <div className="relative pb-10 pl-0 sm:pl-6">
          <div className="absolute inset-x-6 bottom-0 h-32 rounded-full bg-violet-500/30 blur-3xl" />
          <div className={`${card} relative p-4 md:p-6`}>
            <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 p-5 text-white md:p-6">
              <p className="text-xl font-extrabold md:text-2xl">My Tasks</p>
              <p className="mt-1 text-sm text-violet-100">1 of 3 tasks completed</p>
              <div className="mt-4 h-2 rounded-full bg-white/20">
                <div className="h-2 w-1/3 rounded-full bg-white" />
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { col: "To Do", dot: "bg-slate-400", task: "Prepare project notes", tag: "High", tagStyle: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300" },
                { col: "In Progress", dot: "bg-amber-400", task: "Study for the exam", tag: "Medium", tagStyle: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300" },
                { col: "Completed", dot: "bg-emerald-500", task: "Book the tickets", tag: "Low", tagStyle: "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300" },
              ].map((c) => (
                <div key={c.col} className="rounded-2xl bg-slate-50 p-3 dark:bg-white/5">
                  <div className="mb-2 flex items-center gap-2 text-sm font-bold">
                    <span className={`h-2.5 w-2.5 rounded-full ${c.dot}`} />
                    {c.col}
                  </div>
                  <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-900/5 dark:bg-[#1c1930] dark:ring-white/10">
                    <p className="text-sm font-semibold">{c.task}</p>
                    <span className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${c.tagStyle}`}>
                      {c.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating cards */}
          <div className={`${card} absolute -left-2 bottom-0 flex items-center gap-3 p-4 sm:-left-6`}>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 2v3M16 2v3" />
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M3 10h18" />
              </svg>
            </span>
            <div>
              <p className="text-sm font-bold">Due tomorrow</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Study for the exam</p>
            </div>
          </div>
          <div className={`${card} absolute -right-2 -top-5 flex items-center gap-3 p-4 sm:-right-4`}>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12l5 5L20 7" />
              </svg>
            </span>
            <div>
              <p className="text-sm font-bold">Task completed</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Book the tickets</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-[120rem] scroll-mt-8 px-6 py-20 lg:px-12 xl:px-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Everything you need, nothing you don&apos;t</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">Simple tools that help you get things done.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className={`${card} p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/10`}>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
                {f.icon}
              </div>
              <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-[120rem] scroll-mt-8 px-6 py-10 lg:px-12 xl:px-20">
        <h2 className="text-center text-3xl font-extrabold tracking-tight md:text-4xl">How it works</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className={`${card} p-7`}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-lg font-extrabold text-white shadow-lg shadow-violet-500/30">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-[120rem] px-6 py-20 lg:px-12 xl:px-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-violet-600 to-indigo-700 px-8 py-14 text-center text-white shadow-xl shadow-violet-500/25">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white/5" />
          <h2 className="relative text-3xl font-extrabold tracking-tight md:text-4xl">Ready to get organised?</h2>
          <p className="relative mx-auto mt-3 max-w-md text-violet-100">Create your free account and add your first task in a minute.</p>
          <Link
            href="/signup"
            className="relative mt-8 inline-block rounded-2xl bg-white px-8 py-4 font-bold text-violet-700 shadow-lg transition hover:bg-violet-50"
          >
            Create my account
          </Link>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[120rem] flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-6 py-8 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400 lg:px-12 xl:px-20">
        <Logo />
        <p>TaskFlow. Built with Next.js and PostgreSQL.</p>
      </footer>
    </div>
  );
}