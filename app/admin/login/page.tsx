"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center">
      <div className="rounded-xl border border-[#E7E2F0] bg-white p-8 shadow-sm">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#4A0FA6]">
          Internal Administration
        </p>
        <h1 className="mt-2 font-serif text-2xl font-semibold text-[#160A2E]">
          Aptivision Consultancy Console
        </h1>
        <p className="mt-2 text-sm text-[#5A516D]">
          Authorised access for publishing internal vacancies and reviewing client
          consultation enquiries.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-medium uppercase tracking-wide text-[#5A516D]"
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
              className="mt-1.5 w-full rounded-lg border border-[#D8D0E5] bg-white px-3.5 py-2.5 text-sm text-[#140B24] outline-none focus:border-[#4A0FA6]"
              placeholder="name@aptivisiontechnologies.com"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-medium uppercase tracking-wide text-[#5A516D]"
            >
              Password
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#D8D0E5] bg-white px-3.5 py-2.5 text-sm text-[#140B24] outline-none focus:border-[#4A0FA6]"
            />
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
            className="w-full rounded-lg bg-[#160A2E] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#4A0FA6] disabled:opacity-60"
          >
            {submitting ? "Verifying..." : "Sign in"}
          </button>
        </form>

        <div className="mt-6 border-t border-[#EFEBF5] pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-medium text-[#5A516D] hover:text-[#4A0FA6]"
          >
            Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
