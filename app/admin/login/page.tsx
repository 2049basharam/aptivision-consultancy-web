"use client";

import { Eye, EyeOff, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/layout/BrandLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center">
      <div className="rounded-2xl border border-hairline bg-surface p-8 shadow-sm space-y-6">
        <div className="space-y-4">
          <BrandLogo />
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
              Internal Administration
            </p>
            <h1 className="mt-1 font-editorial text-2xl font-semibold text-ink">
              Aptivision Executive Console
            </h1>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Authorised access for publishing internal vacancies, reviewing candidate
              applications, and managing B2B client enquiries.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
            >
              Work Email
            </label>
            <input
              id="admin-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand focus:bg-surface"
              placeholder="name@aptivisiontechnologies.com"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
            >
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-hairline-strong bg-canvas px-3.5 py-2.5 pr-10 text-sm text-ink outline-none focus:border-brand focus:bg-surface"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-ink-muted hover:text-ink cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {error ? (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
            >
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="w-full cursor-pointer rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover disabled:opacity-60"
          >
            {submitting ? "Verifying credentials..." : "Sign in"}
          </button>
        </form>

        <div className="flex items-center justify-between border-t border-hairline pt-4 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-brand" />
            <span>Protected HTTP-only session</span>
          </span>
          <Link href="/" className="font-medium text-brand hover:underline">
            Public website &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
