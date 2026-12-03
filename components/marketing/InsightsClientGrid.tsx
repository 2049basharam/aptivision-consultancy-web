"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { InsightArticle } from "@/content/insights";

const CATEGORIES = [
  "All",
  "GCC & Global Hiring",
  "Compliance & Labour Codes",
  "Talent Acquisition",
  "Workforce Strategy",
] as const;

export function InsightsClientGrid({ articles }: { articles: InsightArticle[] }) {
  const [selected, setSelected] = useState<string>("All");
  const filtered =
    selected === "All" ? articles : articles.filter((a) => a.category === selected);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                active
                  ? "bg-brand text-white"
                  : "bg-surface border border-hairline text-ink-secondary hover:text-ink"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="p-8 rounded-xl border border-hairline bg-surface text-sm text-ink-secondary">
          No briefings published in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="bg-surface border border-hairline rounded-xl p-6 flex flex-col justify-between space-y-4 hover:border-brand/50 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono text-brand font-semibold">
                  <span>{article.category}</span>
                  <span className="text-ink-muted font-normal">{article.readTime}</span>
                </div>
                <h2 className="text-lg font-semibold text-ink leading-snug">
                  {article.title}
                </h2>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs">
                <span className="text-ink-muted">{article.publishedAt}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-brand">
                  <span>Read Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
