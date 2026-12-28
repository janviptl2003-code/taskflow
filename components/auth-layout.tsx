import Link from "next/link";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const points = [
  "A board with To Do, In Progress and Completed",
  "A calendar that shows every due date",
  "Private to you: only you can see your tasks",
];

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-[#F6F5FB] text-slate-900 dark:bg-[#0f0d1a] dark:text-slate-100 lg:grid-cols-2">
      {/* Left: brand panel */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-violet-700 via-purple-700 to-indigo-900 p-12 text-white lg:flex lg:flex-col">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-fuchsia-400/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-sky-400/30 blur-3xl" />
        <Link href="/" className="relative flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-violet-600 shadow-lg shadow-violet-950/30">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12l5 5L20 7" />
            </svg>
          </span>
          TaskFlow
        </Link>

        <div className="relative my-auto max-w-md">
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
            Plan your day.
            <br />
            Finish what matters.
          </h2>
          <p className="mt-4 text-lg text-violet-100">
            One calm place for every task, deadline and priority.
          </p>
          <ul className="mt-8 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-violet-50">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-violet-600 shadow-lg shadow-violet-950/30">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right: form */}
      <div className="relative flex flex-col px-6 py-8 sm:px-12">
        <div className="flex items-center justify-between">
          <div className="lg:invisible">
            <Logo />
          </div>
          <ThemeToggle compact />
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-10">
          <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">{subtitle}</p>

          <div className="mt-8 rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgba(76,29,149,0.08)] ring-1 ring-slate-900/5 dark:bg-[#1c1930] dark:ring-white/10 sm:p-8">
            {children}
          </div>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">{footer}</p>
        </div>
      </div>
    </div>
  );
}