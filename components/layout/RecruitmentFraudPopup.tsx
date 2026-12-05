"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageSquareWarning, ShieldAlert, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const STORAGE_KEY = "apti_fraud_popup_minimized";

/** Floating bottom-right recruitment safety bot widget highlighting Aptivision's zero-fee hiring policy. */
export function RecruitmentFraudPopup() {
  const [minimized, setMinimized] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      setMinimized(saved === "1");
    } catch {
      setMinimized(false);
    }
    setHydrated(true);
  }, []);

  function minimize() {
    setMinimized(true);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
  }

  function expand() {
    setMinimized(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "0");
    } catch {
      // ignore storage errors
    }
  }

  if (!hydrated) return null;

  return (
    <aside
      aria-label="Recruitment Fraud Alert Assistant"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 max-w-[calc(100vw-2rem)]"
    >
      {minimized ? (
        <button
          type="button"
          onClick={expand}
          className="group inline-flex items-center gap-2.5 rounded-full bg-plum-ink text-white border border-brand-accent/45 px-4 py-2.5 text-xs font-semibold shadow-xl hover:bg-brand transition-colors cursor-pointer"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
          </span>
          <ShieldAlert className="w-4 h-4 text-brand-accent shrink-0" />
          <span>Fraud Alert Notice</span>
        </button>
      ) : (
        <div className="w-[330px] max-w-[calc(100vw-2rem)] rounded-2xl border border-brand/30 bg-surface shadow-2xl overflow-hidden">
          <div className="bg-plum-ink text-white px-4 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-400/15 border border-amber-300/35 text-amber-300 flex items-center justify-center shrink-0">
                <MessageSquareWarning className="w-4 h-4" />
              </span>
              <div>
                <div className="text-xs font-semibold leading-tight">
                  Recruitment Fraud Alert
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-brand-accent">
                  Candidate Safety Bot
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={minimize}
              aria-label="Minimize recruitment fraud alert"
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 text-xs text-ink-secondary leading-relaxed">
            <p className="text-ink font-medium">
              Zero Fees Charged to Candidates:
            </p>
            <p>
              {siteConfig.name} never charges job seekers any fee, security deposit, or registration
              payment for interviews, offers, or onboarding.
            </p>
            <div className="pt-1 flex items-center justify-between gap-2">
              <Link
                href="/legal/recruitment-fraud-alert"
                className="inline-flex items-center gap-1 rounded-lg bg-brand hover:bg-brand-hover text-white font-semibold px-3.5 py-2 transition-colors"
              >
                <span>Read Advisory</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={siteConfig.contact.phoneHref}
                className="font-mono text-[11px] font-semibold text-brand hover:underline"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
