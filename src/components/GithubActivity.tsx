"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { CONTACT } from "@/lib/contact";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

type FetchState =
  | { status: "idle" | "loading" }
  | { status: "error" }
  | { status: "ready"; days: ContributionDay[]; total: number };

const LEVEL_COLOR = [
  "var(--bg-card)",
  "rgba(255,122,69,0.28)",
  "rgba(255,122,69,0.5)",
  "rgba(255,122,69,0.72)",
  "rgba(255,122,69,0.95)",
];

function groupByWeek(days: ContributionDay[]) {
  const weeks: ContributionDay[][] = [];
  let current: ContributionDay[] = [];

  days.forEach((day) => {
    const dow = new Date(day.date).getUTCDay();
    if (dow === 0 && current.length) {
      weeks.push(current);
      current = [];
    }
    current.push(day);
  });
  if (current.length) weeks.push(current);
  return weeks;
}

export default function GithubActivity() {
  const username = CONTACT.githubUsername;
  const configured = username && username !== "YOUR_GITHUB_USERNAME";
  const [state, setState] = useState<FetchState>({
    status: configured ? "loading" : "idle",
  });

  useEffect(() => {
    if (!configured) return;

    let cancelled = false;

    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch contributions");
        return res.json();
      })
      .then((data: { contributions: ContributionDay[] }) => {
        if (cancelled) return;
        const days = data.contributions ?? [];
        const total = days.reduce((sum, d) => sum + d.count, 0);
        setState({ status: "ready", days, total });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error" });
      });

    return () => {
      cancelled = true;
    };
  }, [configured, username]);

  const weeks =
    state.status === "ready" ? groupByWeek(state.days) : [];

  return (
    <section className="px-6 py-24 md:px-20">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            GitHub Activity
          </h2>
          {state.status === "ready" ? (
            <p className="mt-2 text-sm text-[var(--text-faint)]">
              @{username}&apos;s coding journey this year · Total:{" "}
              <span className="text-[var(--text)]">{state.total} contributions</span>
            </p>
          ) : (
            <p className="mt-2 text-sm text-[var(--text-faint)]">
              {!configured
                ? "Add your GitHub username in lib/contact.ts to show your real activity here."
                : state.status === "error"
                ? `Couldn't load contributions for @${username} right now.`
                : "Fetching contribution history…"}
            </p>
          )}
        </Reveal>

        <Reveal delay={80}>
          <div className="thin-scroll mt-8 overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            {weeks.length > 0 ? (
              <div className="flex gap-[3px]">
                {weeks.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px]">
                    {week.map((day) => (
                      <div
                        key={day.date}
                        title={`${day.date}: ${day.count} contributions`}
                        className="h-[11px] w-[11px] rounded-[2px]"
                        style={{ background: LEVEL_COLOR[day.level] }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="grid grid-flow-col grid-rows-[repeat(7,11px)] gap-[3px]"
                aria-hidden
              >
                {Array.from({ length: 53 * 7 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-[11px] w-[11px] rounded-[2px]"
                    style={{ background: "var(--bg-soft)" }}
                  />
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
