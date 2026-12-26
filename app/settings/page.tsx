import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { SettingsView } from "@/components/settings-view";
import { requireUser } from "@/lib/session";

// Settings needs the user's name and email, so it reads the user itself.
async function SettingsContent() {
  const user = await requireUser();
  return (
    <AppShell user={{ name: user.name, email: user.email }}>
      <SettingsView name={user.name} email={user.email} />
    </AppShell>
  );
}

export default function SettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-500">
          Loading...
        </div>
      }
    >
      <SettingsContent />
    </Suspense>
  );
}