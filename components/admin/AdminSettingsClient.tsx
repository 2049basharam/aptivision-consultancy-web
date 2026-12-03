"use client";

import { KeyRound, ShieldCheck, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export interface TeamAdminRow {
  id: string;
  email: string;
  name: string;
  role: "SUPER_ADMIN" | "HR_EDITOR";
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
}

export function AdminSettingsClient({
  currentAdminId,
  currentAdminEmail,
  canManageUsers,
  initialUsers,
}: {
  currentAdminId: string;
  currentAdminEmail: string;
  canManageUsers: boolean;
  initialUsers: TeamAdminRow[];
}) {
  const router = useRouter();

  // Password rotation state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwBusy, setPwBusy] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSuccess, setPwSuccess] = useState<string | null>(null);

  // Team user state
  const [users, setUsers] = useState<TeamAdminRow[]>(initialUsers);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newUserPassword, setNewUserPassword] = useState("");
  const [newRole, setNewRole] = useState<"HR_EDITOR" | "SUPER_ADMIN">("HR_EDITOR");
  const [userCreateBusy, setUserCreateBusy] = useState(false);
  const [userBusyId, setUserBusyId] = useState<string | null>(null);
  const [teamError, setTeamError] = useState<string | null>(null);
  const [teamSuccess, setTeamSuccess] = useState<string | null>(null);

  async function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPwError(null);
    setPwSuccess(null);

    if (newPassword.length < 10) {
      setPwError("New password must be at least 10 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError("New password and confirmation do not match.");
      return;
    }

    setPwBusy(true);
    try {
      const res = await fetch("/api/admin/settings/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setPwError(data.error || "Unable to update password.");
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPwSuccess("Password updated and older sessions revoked.");
    } catch {
      setPwError("Network error while updating password.");
    } finally {
      setPwBusy(false);
    }
  }

  async function handleCreateUser(e: React.FormEvent) {
    e.preventDefault();
    setTeamError(null);
    setTeamSuccess(null);

    if (newUserPassword.length < 10) {
      setTeamError("Initial password must be at least 10 characters long.");
      return;
    }

    setUserCreateBusy(true);
    try {
      const res = await fetch("/api/admin/settings/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName,
          email: newEmail,
          password: newUserPassword,
          role: newRole,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        user?: TeamAdminRow;
        error?: string;
      };
      if (!res.ok || !data.user) {
        setTeamError(data.error || "Unable to create admin account.");
        return;
      }

      setUsers((prev) => [data.user!, ...prev]);
      setNewName("");
      setNewEmail("");
      setNewUserPassword("");
      setNewRole("HR_EDITOR");
      setTeamSuccess(`Provisioned ${data.user.email} (${data.user.role}).`);
      router.refresh();
    } catch {
      setTeamError("Network error while creating admin account.");
    } finally {
      setUserCreateBusy(false);
    }
  }

  async function updateUser(
    id: string,
    payload: { isActive?: boolean; role?: "HR_EDITOR" | "SUPER_ADMIN" }
  ) {
    setUserBusyId(id);
    setTeamError(null);
    setTeamSuccess(null);
    try {
      const res = await fetch("/api/admin/settings/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...payload }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        user?: TeamAdminRow;
        error?: string;
      };
      if (!res.ok || !data.user) {
        setTeamError(data.error || "Unable to update admin account.");
        return;
      }
      setUsers((prev) => prev.map((u) => (u.id === id ? data.user! : u)));
      setTeamSuccess(`Updated access settings for ${data.user.email}.`);
      router.refresh();
    } catch {
      setTeamError("Network error while updating account.");
    } finally {
      setUserBusyId(null);
    }
  }

  return (
    <div className="space-y-8">
      {/* Password Rotation */}
      <section className="rounded-xl border border-hairline bg-surface p-6 space-y-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-tint text-brand">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-editorial text-xl font-semibold text-ink">
              Rotate Account Password
            </h2>
            <p className="text-sm text-ink-secondary">
              Signed in as <span className="font-medium text-ink">{currentAdminEmail}</span>. Changing your password invalidates all other active sessions.
            </p>
          </div>
        </div>

        <form onSubmit={handlePasswordSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Current Password
            </span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full rounded-lg border border-hairline-strong bg-white px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              New Password (min 10 chars)
            </span>
            <input
              type="password"
              required
              minLength={10}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-lg border border-hairline-strong bg-white px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Confirm New Password
            </span>
            <input
              type="password"
              required
              minLength={10}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-lg border border-hairline-strong bg-white px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none"
            />
          </label>

          <div className="md:col-span-3 flex flex-wrap items-center justify-between gap-3 pt-1">
            <div>
              {pwError ? (
                <p className="text-sm font-medium text-red-700">{pwError}</p>
              ) : null}
              {pwSuccess ? (
                <p className="text-sm font-medium text-emerald-700">{pwSuccess}</p>
              ) : null}
            </div>
            <button
              type="submit"
              disabled={pwBusy}
              className="cursor-pointer rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover disabled:opacity-50"
            >
              {pwBusy ? "Updating Password..." : "Update Password"}
            </button>
          </div>
        </form>
      </section>

      {/* Team Access Governance */}
      {canManageUsers ? (
        <section className="rounded-xl border border-hairline bg-surface p-6 space-y-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-tint text-brand">
              <UserPlus className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-editorial text-xl font-semibold text-ink">
                Team Admin Accounts
              </h2>
              <p className="text-sm text-ink-secondary">
                Provision <code className="font-mono text-xs">HR_EDITOR</code> recruiters for day-to-day hiring and enquiries, or manage existing access.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleCreateUser}
            className="rounded-lg border border-hairline bg-canvas p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            <input
              type="text"
              required
              placeholder="Full name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="rounded-lg border border-hairline-strong bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none"
            />
            <input
              type="email"
              required
              placeholder="Work email (@aptivision...)"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              className="rounded-lg border border-hairline-strong bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none"
            />
            <input
              type="password"
              required
              minLength={10}
              placeholder="Temp password (10+ chars)"
              value={newUserPassword}
              onChange={(e) => setNewUserPassword(e.target.value)}
              className="rounded-lg border border-hairline-strong bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none"
            />
            <div className="flex items-center gap-2">
              <select
                aria-label="New admin role"
                value={newRole}
                onChange={(e) =>
                  setNewRole(e.target.value as "HR_EDITOR" | "SUPER_ADMIN")
                }
                className="flex-1 rounded-lg border border-hairline-strong bg-white px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none"
              >
                <option value="HR_EDITOR">HR_EDITOR</option>
                <option value="SUPER_ADMIN">SUPER_ADMIN</option>
              </select>
              <button
                type="submit"
                disabled={userCreateBusy}
                className="cursor-pointer shrink-0 rounded-lg bg-brand px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-hover disabled:opacity-50"
              >
                {userCreateBusy ? "Adding..." : "Add User"}
              </button>
            </div>
          </form>

          {teamError ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-sm text-red-700">
              {teamError}
            </p>
          ) : null}
          {teamSuccess ? (
            <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-sm text-emerald-700">
              {teamSuccess}
            </p>
          ) : null}

          <div className="space-y-3">
            {users.map((u) => {
              const isSelf = u.id === currentAdminId;
              return (
                <div
                  key={u.id}
                  className="rounded-lg border border-hairline bg-white p-4 flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-sm text-ink">{u.name}</span>
                      {isSelf ? (
                        <span className="rounded-full bg-surface-tint px-2 py-0.5 font-mono text-[10px] font-semibold text-brand">
                          YOU
                        </span>
                      ) : null}
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          u.isActive
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-slate-100 text-slate-600 border border-slate-200"
                        }`}
                      >
                        {u.isActive ? "ACTIVE" : "SUSPENDED"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-secondary">
                      {u.email} &middot; Last login:{" "}
                      {u.lastLoginAt
                        ? new Date(u.lastLoginAt).toLocaleString("en-IN")
                        : "Never"}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={`Role for ${u.email}`}
                      disabled={isSelf || userBusyId === u.id}
                      value={u.role}
                      onChange={(e) =>
                        void updateUser(u.id, {
                          role: e.target.value as "HR_EDITOR" | "SUPER_ADMIN",
                        })
                      }
                      className="rounded-lg border border-hairline-strong bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink disabled:opacity-60"
                    >
                      <option value="HR_EDITOR">HR_EDITOR</option>
                      <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                    </select>

                    {!isSelf ? (
                      <button
                        type="button"
                        disabled={userBusyId === u.id}
                        onClick={() =>
                          void updateUser(u.id, { isActive: !u.isActive })
                        }
                        className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors disabled:opacity-50 ${
                          u.isActive
                            ? "border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                            : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        }`}
                      >
                        {u.isActive ? "Suspend" : "Reactivate"}
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <section className="rounded-xl border border-hairline bg-surface p-5 flex items-center gap-3 text-sm text-ink-secondary">
          <ShieldCheck className="h-5 w-5 text-brand shrink-0" />
          <span>
            Team account creation and permission management require a <code className="font-mono text-xs text-ink">SUPER_ADMIN</code> role.
          </span>
        </section>
      )}
    </div>
  );
}
