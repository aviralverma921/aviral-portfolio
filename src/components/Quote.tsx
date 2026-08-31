import Reveal from "./Reveal";

export default function Quote() {
  return (
    <section className="relative overflow-hidden px-6 py-20 md:px-20">
      {/* Layered aurora glow instead of a single flat blob */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-soft)] opacity-90 blur-[130px]" />
      <div className="pointer-events-none absolute left-[30%] top-[20%] h-[240px] w-[240px] rounded-full bg-[#38bdf8] opacity-[0.08] blur-[110px]" />
      <div className="pointer-events-none absolute right-[25%] bottom-[15%] h-[220px] w-[220px] rounded-full bg-[#f472b6] opacity-[0.08] blur-[110px]" />

      <Reveal>
        <div
          className="relative mx-auto max-w-3xl overflow-hidden rounded-[28px] border-2 px-8 py-14 text-center sm:px-16"
          style={{
            borderColor: "var(--border-strong)",
            background:
              "radial-gradient(120% 140% at 50% -10%, var(--bg-card-hover) 0%, var(--bg-card) 45%, var(--bg-soft) 100%)",
            boxShadow:
              "0 30px 80px -35px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.05)",
          }}
        >
          {/* Top accent bar, matching the rest of the site's highlighted panels */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--accent), #38bdf8, #f472b6, transparent)",
            }}
          />
          {/* Subtle fine grid texture so the panel isn't a flat gradient */}
          <div className="dot-grid pointer-events-none absolute inset-0 opacity-[0.15]" />

          <span
            aria-hidden
            className="pointer-events-none absolute -left-3 -top-8 select-none text-[9rem] leading-none text-[var(--border-strong)] opacity-70"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            &ldquo;
          </span>

          <p className="relative text-[10px] font-semibold uppercase tracking-[0.4em] text-[var(--accent)]">
            Bhagavad Gita · Chapter 2, Verse 47
          </p>

          {/* Original Sanskrit — ancient public-domain scripture */}
          <p
            className="relative mt-6 text-2xl leading-relaxed text-[var(--text)] sm:text-3xl"
            style={{ fontFamily: "var(--font-devanagari)" }}
          >
            कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।
            <br />
            मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥
          </p>

          <p
            className="relative mt-4 text-sm italic tracking-wide text-[var(--text-faint)] sm:text-base"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            karmaṇy-evādhikāras te mā phaleṣu kadācana
            <br />
            mā karma-phala-hetur bhūr mā te saṅgo &lsquo;stv akarmaṇi
          </p>

          <div className="relative mx-auto mt-7 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[var(--border-strong)]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--accent)]" />
            <span className="h-px w-12 bg-[var(--border-strong)]" />
          </div>

          {/* A plain-language gloss in my own words, not a copy of any single
              translator's copyrighted wording */}
          <p
            className="relative mx-auto mt-7 max-w-xl text-lg leading-8 text-[var(--text-muted)] sm:text-xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Focus on doing the work itself — the outcome isn&apos;t fully in
            your hands. Don&apos;t let the chase for results be your only
            reason to act, and don&apos;t use that as an excuse to stop
            acting either.
          </p>

          <p className="relative mt-7 text-xs uppercase tracking-[0.3em] text-[var(--text-faint-2)]">
            — a principle I try to build by
          </p>
        </div>
      </Reveal>
    </section>
  );
}
