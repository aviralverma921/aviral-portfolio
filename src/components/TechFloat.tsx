"use client";

import { TECH } from "@/lib/tech";
import Glyph from "./icons/Glyph";

const ROW = TECH.filter((t) =>
  ["mongodb", "nodejs", "react", "nextjs", "python", "javascript", "typescript", "tailwind", "git"].includes(t.id)
);

// Duplicate the row so the track can loop seamlessly at -50% translate.
const LOOP = [...ROW, ...ROW];

export default function TechFloat() {
  return (
    <div
      className="group relative overflow-hidden rounded-[28px] border-2 px-4 py-10 sm:px-10"
      style={{
        borderColor: "var(--border-strong)",
        background: "linear-gradient(180deg, var(--bg-card) 0%, var(--bg-soft) 100%)",
        boxShadow: "0 30px 70px -35px rgba(0,0,0,0.6)",
      }}
    >
      {/* Top accent bar */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--accent), #38bdf8, #f472b6, transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[90px]"
        style={{ background: "var(--accent)" }}
      />

      <p className="relative text-center text-xs font-semibold uppercase tracking-[0.4em] text-[var(--text)] opacity-90">
        My Stack
      </p>
      <h2 className="relative mt-2 text-center text-2xl font-bold tracking-tight sm:text-3xl">
        Technologies
      </h2>

      <div
        className="relative mt-10"
        style={{
          overflowX: "hidden",
          overflowY: "visible",
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div
          className="animate-marquee flex w-max items-center gap-5 py-4 group-hover:[animation-play-state:paused]"
          style={{ animationDuration: "26s" }}
        >
          {LOOP.map((tech, i) => (
            <div
              key={`${tech.id}-${i}`}
              title={tech.label}
              className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-125 sm:h-[76px] sm:w-[76px]"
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
                strokeWidth={2.2}
                className="h-8 w-8 sm:h-10 sm:w-10"
                style={{ color: tech.color, filter: "brightness(1.45) saturate(1.5)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
