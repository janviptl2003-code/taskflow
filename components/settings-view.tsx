"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { PasswordInput } from "@/components/password-input";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

const inputClass =
  "h-12 w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/60 dark:bg-white/5 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white dark:focus:bg-[#1c1930] focus:ring-4 focus:ring-violet-100 dark:focus:ring-violet-500/20";

const primaryBtn =
  "h-11 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 text-sm font-bold text-white shadow-lg shadow-violet-500/30 transition hover:brightness-110";

function initials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "?"
  );
}

const labelClass = "mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400";

function Message({ text, ok }: { text: string; ok?: boolean }) {
  if (!text) return null;
  return (
    <p
      className={`rounded-2xl px-4 py-3 text-sm font-medium ${
        ok ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400"
      }`}
    >
      {text}
    </p>
  );
}

export function SettingsView({ name, email }: { name: string; email: string }) {
  const router = useRouter();

  // Profile
  const [newName, setNewName] = useState(name);
  const [profileMsg, setProfileMsg] = useState({ text: "", ok: false });

  // Password
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState({ text: "", ok: false });

  // Tasks
  const [confirmClear, setConfirmClear] = useState(false);
  const [dataMsg, setDataMsg] = useState({ text: "", ok: false });

  // Delete account
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteMsg, setDeleteMsg] = useState({ text: "", ok: false });

  async function saveProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const clean = newName.trim();
    if (!clean) {
      setProfileMsg({ text: "Please enter your name.", ok: false });
      return;
    }
    const { error } = await authClient.updateUser({ name: clean });
    if (error) {
      setProfileMsg({ text: error.message ?? "Could not save your name.", ok: false });
      return;
    }
    setProfileMsg({ text: "Name saved.", ok: true });
    router.refresh();
  }

  async function changePassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { error } = await authClient.changePassword({
      currentPassword,
      newPassword,
      revokeOtherSessions: true,
    });
    if (error) {
      setPasswordMsg({ text: error.message ?? "Could not change your password.", ok: false });
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setPasswordMsg({ text: "Password changed.", ok: true });
  }

  async function clearTasks() {
    try {
      await api("/api/tasks?all=true", { method: "DELETE" });
      setDataMsg({ text: "All your tasks were deleted.", ok: true });
    } catch (err) {
      setDataMsg({ text: (err as Error).message, ok: false });
    }
    setConfirmClear(false);
  }

  async function deleteAccount(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { error } = await authClient.deleteUser({ password: deletePassword });
    if (error) {
      setDeleteMsg({ text: error.message ?? "Could not delete your account.", ok: false });
      return;
    }
    router.push("/");
    router.refresh();
  }

  const card = "rounded-3xl bg-white dark:bg-[#1c1930] p-6 shadow-[0_8px_30px_rgba(76,29,149,0.06)] ring-1 ring-slate-900/5 dark:ring-white/10 md:p-7";

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight">Settings</h1>
      <p className="mt-1 text-slate-500 dark:text-slate-400">Manage your account and your data.</p>

      <div className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-violet-600 to-indigo-700 p-6 text-white shadow-xl shadow-violet-500/25 md:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-white/10" />
        <div className="relative flex items-center gap-5">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white/20 text-2xl font-extrabold ring-4 ring-white/30">
            {initials(name)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-2xl font-extrabold tracking-tight">{name}</p>
            <p className="truncate text-violet-100">{email}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className={card}>
          <h2 className="text-lg font-bold">Profile</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Change how your name appears in TaskFlow.</p>
          <form onSubmit={saveProfile} className="mt-5 space-y-4">
            <div>
              <label htmlFor="name" className={labelClass}>
                Full name
              </label>
              <input id="name" value={newName} onChange={(e) => setNewName(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>
                Email
              </label>
              <input id="email" value={email} readOnly className={`${inputClass} text-slate-500 dark:text-slate-400`} />
            </div>
            <Message text={profileMsg.text} ok={profileMsg.ok} />
            <button type="submit" className={primaryBtn}>
              Save changes
            </button>
          </form>
        </section>

        <section className={card}>
          <h2 className="text-lg font-bold">Change password</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Other devices will be logged out after you change it.</p>
          <form onSubmit={changePassword} className="mt-5 space-y-4">
            <div>
              <label htmlFor="current" className={labelClass}>
                Current password
              </label>
              <PasswordInput
                id="current"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="new" className={labelClass}>
                New password
              </label>
              <PasswordInput
                id="new"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="At least 8 characters"
                className={inputClass}
              />
            </div>
            <Message text={passwordMsg.text} ok={passwordMsg.ok} />
            <button type="submit" className={primaryBtn}>
              Update password
            </button>
          </form>
        </section>
      </div>

      <section className="mt-6 rounded-3xl bg-red-50/60 dark:bg-red-500/10 p-6 ring-1 ring-red-200 dark:ring-red-500/30 md:p-7">
        <h2 className="text-lg font-bold text-red-600 dark:text-red-400">Danger zone</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">These actions cannot be undone.</p>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl bg-white dark:bg-[#1c1930] p-5 ring-1 ring-slate-900/5 dark:ring-white/10">
            <h3 className="font-bold">Delete all my tasks</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Removes every task. Your account stays.</p>
            <div className="mt-4 space-y-3">
              <Message text={dataMsg.text} ok={dataMsg.ok} />
              {confirmClear ? (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-semibold">Are you sure?</span>
                  <button onClick={clearTasks} className="h-10 rounded-xl bg-red-600 px-5 text-sm font-bold text-white hover:bg-red-700">
                    Yes, delete them
                  </button>
                  <button onClick={() => setConfirmClear(false)} className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100">
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmClear(true)}
                  className="h-10 rounded-xl border border-slate-200 dark:border-white/10 px-5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                >
                  Delete all my tasks
                </button>
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#1c1930] p-5 ring-1 ring-slate-900/5 dark:ring-white/10">
            <h3 className="font-bold">Delete my account</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Removes your account and all of your tasks for good.</p>
            <div className="mt-4">
              {confirmDelete ? (
                <form onSubmit={deleteAccount} className="space-y-4">
                  <div>
                    <label htmlFor="delete-password" className={labelClass}>
                      Type your password to confirm
                    </label>
                    <PasswordInput
                      id="delete-password"
                      required
                      value={deletePassword}
                      onChange={(e) => setDeletePassword(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <Message text={deleteMsg.text} ok={deleteMsg.ok} />
                  <div className="flex items-center gap-3">
                    <button type="submit" className="h-10 rounded-xl bg-red-600 px-5 text-sm font-bold text-white hover:bg-red-700">
                      Delete my account
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmDelete(false);
                        setDeletePassword("");
                        setDeleteMsg({ text: "", ok: false });
                      }}
                      className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  onClick={() => setConfirmDelete(true)}
                  className="h-10 rounded-xl border border-red-200 dark:border-red-500/30 px-5 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                >
                  Delete my account
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}