"use client";

import Reveal from "./Reveal";
import Glyph from "./icons/Glyph";
import { TECH, type TechItem } from "@/lib/tech";

const CATEGORIES: { label: string; ids: TechItem["category"][] }[] = [
  { label: "Languages", ids: ["language"] },
  { label: "Frameworks & Tools", ids: ["framework", "tool"] },
  { label: "Concepts", ids: ["concept"] },
];

const LOOP = [...TECH, ...TECH];

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-24 md:px-20">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-[0.35]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-soft)] blur-[150px]" />

      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-faint)]">
              02 / Skills
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              What I Work With
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--text-faint)] sm:text-base">
              Languages, frameworks and tools I reach for when building,
              experimenting and solving problems.
            </p>
          </div>
        </Reveal>

        {/* One clean, continuously moving row instead of a cluttered grid */}
        <Reveal delay={80}>
          <div
            className="group relative mt-12 rounded-[28px] border-2 py-8"
            style={{
              borderColor: "var(--border-strong)",
              background: "linear-gradient(180deg, var(--bg-card) 0%, var(--bg-soft) 100%)",
              boxShadow: "0 30px 70px -35px rgba(0,0,0,0.6)",
            }}
          >
            <div
              style={{
                overflowX: "hidden",
                overflowY: "visible",
                maskImage:
                  "linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)",
              }}
            >
              <div
                className="animate-marquee flex w-max items-center gap-3 px-2 py-2 group-hover:[animation-play-state:paused]"
                style={{ animationDuration: "38s" }}
              >
                {LOOP.map((tech, i) => (
                  <div
                    key={`${tech.id}-${i}`}
                    className="relative flex shrink-0 items-center gap-2.5 rounded-full border-2 px-4 py-2.5 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110"
                    style={{
                      borderColor: `${tech.color}66`,
                      background: `linear-gradient(160deg, ${tech.color}33, var(--bg-card) 75%)`,
                      boxShadow: `0 6px 16px -8px ${tech.color}66`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = tech.color;
                      e.currentTarget.style.boxShadow = `0 14px 28px -6px ${tech.color}99`;
                      e.currentTarget.style.zIndex = "20";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = `${tech.color}66`;
                      e.currentTarget.style.boxShadow = `0 6px 16px -8px ${tech.color}66`;
                      e.currentTarget.style.zIndex = "0";
                    }}
                  >
                    <Glyph
                      type={tech.glyph}
                      strokeWidth={2}
                      className="h-4 w-4 shrink-0"
                      style={{ color: tech.color }}
                    />
                    <span className="whitespace-nowrap text-sm font-medium text-[var(--text)]">
                      {tech.short ?? tech.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Static, organized breakdown underneath — easy to scan, no motion/clutter */}
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {CATEGORIES.map((cat, ci) => {
            const items = TECH.filter((t) => cat.ids.includes(t.category));
            return (
              <Reveal key={cat.label} delay={ci * 80}>
                <div
                  className="h-full rounded-2xl border p-5"
                  style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--text-faint-2)]">
                    {cat.label}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5">
                    {items.map((t) => (
                      <span
                        key={t.id}
                        className="text-sm text-[var(--text-muted)]"
                      >
                        {t.short ?? t.label}
                        {items[items.length - 1].id !== t.id && (
                          <span className="text-[var(--text-faint-2)]">,</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={220}>
          <div className="mt-10 flex justify-center">
            <div className="flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-5 py-3">
              <span className="h-1.5 w-1.5 animate-glow rounded-full bg-[var(--accent)]" />
              <span className="text-[10px] uppercase tracking-[0.35em] text-[var(--text-faint)]">
                Always Learning • Always Building
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
