"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { CONTACT } from "@/lib/contact";
import { ExternalArrow } from "./icons/Social";

const LEETCODE_COLOR = "#ffa116";
const HACKERRANK_COLOR = "#2ec866";

interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking: number;
}

type LeetState =
  | { status: "idle" | "loading" }
  | { status: "error" }
  | { status: "ready"; stats: LeetCodeStats };

function StatPanel({
  color,
  label,
  children,
}: {
  color: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border p-6"
      style={{
        borderColor: `${color}40`,
        background: `linear-gradient(160deg, ${color}1a, #0a0a0a 70%)`,
        boxShadow: `0 12px 30px -14px ${color}55`,
      }}
    >
      <p
        className="text-[11px] font-semibold uppercase tracking-[0.3em]"
        style={{ color }}
      >
        {label}
      </p>
      {children}
    </div>
  );
}

function LeetCodeCard() {
  const username = CONTACT.leetcodeUsername;
  const configured = username && username !== "YOUR_LEETCODE_USERNAME";
  const [state, setState] = useState<LeetState>({
    status: configured ? "loading" : "idle",
  });

  useEffect(() => {
    if (!configured) return;
    let cancelled = false;

    // Community-run public stats endpoint — no auth required.
    fetch(`https://leetcode-stats.tashif.codes/${username}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch LeetCode stats");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        if (data.status === "error") throw new Error(data.message);
        setState({
          status: "ready",
          stats: {
            totalSolved: data.totalSolved,
            easySolved: data.easySolved,
            mediumSolved: data.mediumSolved,
            hardSolved: data.hardSolved,
            ranking: data.ranking,
          },
        });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error" });
      });

    return () => {
      cancelled = true;
    };
  }, [configured, username]);

  return (
    <StatPanel color={LEETCODE_COLOR} label="LeetCode">
      {state.status === "ready" ? (
        <>
          <p className="mt-2 text-3xl font-bold">
            {state.stats.totalSolved}
            <span className="ml-2 text-sm font-normal text-[var(--text-faint)]">
              problems solved
            </span>
          </p>
          <div className="mt-4 flex gap-4 text-sm">
            <span className="text-emerald-400">{state.stats.easySolved} Easy</span>
            <span className="text-amber-400">{state.stats.mediumSolved} Medium</span>
            <span className="text-rose-400">{state.stats.hardSolved} Hard</span>
          </div>
          <p className="mt-3 text-xs text-[var(--text-faint)]">
            Global rank #{state.stats.ranking.toLocaleString()}
          </p>
        </>
      ) : (
        <p className="mt-2 text-sm text-[var(--text-faint)]">
          {!configured
            ? "Add your LeetCode username in lib/contact.ts to show live stats here."
            : state.status === "error"
            ? `Couldn't load stats for @${username} right now.`
            : "Fetching stats…"}
        </p>
      )}

      <a
        href={`https://leetcode.com/${configured ? username : "u"}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] transition hover:text-[var(--text)]"
      >
        View profile <ExternalArrow className="h-3.5 w-3.5" />
      </a>
    </StatPanel>
  );
}

function HackerRankCard() {
  const username = CONTACT.hackerrankUsername;
  const configured = username && username !== "YOUR_HACKERRANK_USERNAME";

  return (
    <StatPanel color={HACKERRANK_COLOR} label="HackerRank">
      <p className="mt-2 text-sm leading-6 text-[var(--text-faint)]">
        {configured
          ? `Badges and problem-solving practice on HackerRank as @${username}.`
          : "Add your HackerRank username in lib/contact.ts to link your profile here."}
      </p>

      <a
        href={`https://www.hackerrank.com/${configured ? username : ""}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] transition hover:text-[var(--text)]"
      >
        View profile <ExternalArrow className="h-3.5 w-3.5" />
      </a>
    </StatPanel>
  );
}

export default function CodingProfiles() {
  return (
    <section className="px-6 py-16 md:px-20">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-faint)]">
            Practice
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Coding Profiles
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <LeetCodeCard />
            <HackerRankCard />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
