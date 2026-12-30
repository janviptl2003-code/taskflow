"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { authClient } from "@/lib/auth-client";

type ShellUser = { name: string; email: string };

const icon = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-[18px] w-[18px]",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

const links = [
  {
    href: "/dashboard",
    label: "My Tasks",
    svg: (
      <svg {...icon}>
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="M12 11h4" />
        <path d="M12 16h4" />
        <path d="M8 11h.01" />
        <path d="M8 16h.01" />
      </svg>
    ),
  },
  {
    href: "/calendar",
    label: "Calendar",
    svg: (
      <svg {...icon}>
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <path d="M8 13h.01" />
        <path d="M12 13h.01" />
        <path d="M16 13h.01" />
        <path d="M8 17h.01" />
        <path d="M12 17h.01" />
        <path d="M16 17h.01" />
      </svg>
    ),
  },
  {
    href: "/stats",
    label: "Stats",
    svg: (
      <svg {...icon}>
        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
        <path d="M18 17V9" />
        <path d="M13 17V5" />
        <path d="M8 17v-3" />
      </svg>
    ),
  },
  {
    href: "/settings",
    label: "Settings",
    svg: (
      <svg {...icon}>
        <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
];

function initials(name: string) {
  const letters = name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return letters || "?";
}

export function AppShell({ user, children }: { user: ShellUser; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logOut() {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F6F5FB] dark:bg-[#0f0d1a] bg-[radial-gradient(60rem_28rem_at_60%_-8rem,rgba(139,92,246,0.16),transparent)] text-slate-900 dark:text-slate-100">
      <div className="mx-auto flex max-w-[120rem] gap-6 p-4 md:p-6">
        {/* Sidebar (desktop) */}
        <aside className="sticky top-6 hidden h-[calc(100vh-3rem)] w-64 shrink-0 flex-col rounded-3xl bg-white dark:bg-[#1c1930] p-5 shadow-[0_8px_30px_rgba(76,29,149,0.06)] ring-1 ring-slate-900/5 dark:ring-white/10 md:flex">
          <div className="px-2 pt-1">
            <Logo />
          </div>

          <p className="mt-8 px-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">Menu</p>
          <nav className="mt-2 space-y-1">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30"
                      : "text-slate-500 dark:text-slate-400 hover:bg-violet-50 dark:hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-violet-300"
                  }`}
                >
                  {link.svg}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-2xl bg-violet-50/70 dark:bg-violet-500/10 p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white">
                {initials(user.name)}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">{user.name}</p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
              </div>
            </div>
            <ThemeToggle />
            <button onClick={logOut} className="mt-2 w-full rounded-xl bg-white dark:bg-[#1c1930] py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 shadow-sm ring-1 ring-slate-900/5 dark:ring-white/10 transition hover:text-red-600 dark:hover:text-red-400"
            >
              Log out
            </button>
          </div>
        </aside>

        <div className="min-w-0 flex-1 pb-24 md:pb-6">
          {/* Top bar (mobile) */}
          <header className="mb-6 flex items-center justify-between md:hidden">
            <Logo />
<div className="flex items-center gap-2">
<ThemeToggle compact />
<button onClick={logOut}
              className="rounded-xl bg-white dark:bg-[#1c1930] px-3 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 shadow-sm ring-1 ring-slate-900/5 dark:ring-white/10"
            >
              Log out
            </button>
</div>
</header>

          <main className="px-1 py-1 md:px-4 md:py-4">{children}</main>
        </div>
      </div>

      {/* Bottom menu (mobile) */}
      <nav className="fixed inset-x-4 bottom-4 z-20 flex justify-around rounded-2xl bg-white/90 dark:bg-[#1c1930]/90 p-1.5 shadow-[0_8px_30px_rgba(76,29,149,0.15)] ring-1 ring-slate-900/5 dark:ring-white/10 backdrop-blur md:hidden">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2 text-[11px] font-semibold ${
                active ? "bg-violet-600 text-white" : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {link.svg}
              {link.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}