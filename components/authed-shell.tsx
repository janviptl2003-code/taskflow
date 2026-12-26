import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { requireUser } from "@/lib/session";

// Checks who is logged in (and sends visitors who are not to /login),
// then shows the page inside the sidebar layout.
async function ShellWithUser({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return <AppShell user={{ name: user.name, email: user.email }}>{children}</AppShell>;
}

export function AuthedShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400">
          Loading...
        </div>
      }
    >
      <ShellWithUser>{children}</ShellWithUser>
    </Suspense>
  );
}