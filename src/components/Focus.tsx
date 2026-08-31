import Reveal from "./Reveal";
import Glyph from "./icons/Glyph";

const ITEMS = [
  {
    id: "cse",
    title: "Computer Science & Engineering",
    sub: "B.Tech, currently studying",
    meta: "In progress",
    glyph: "code" as const,
  },
  {
    id: "aiml",
    title: "Artificial Intelligence & Machine Learning",
    sub: "Self-directed study & projects",
    meta: "Ongoing interest",
    glyph: "chip" as const,
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    sub: "Daily practice & problem solving",
    meta: "Ongoing",
    glyph: "graph" as const,
  },
];

export default function Focus() {
  return (
    <section className="px-6 py-24 md:px-20">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-faint)]">
            Right now
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Currently Focused On
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {ITEMS.map((item, i) => (
            <Reveal key={item.id} delay={i * 60}>
              <div className="flex items-center gap-5 py-5">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                  style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}
                >
                  <Glyph type={item.glyph} className="h-5 w-5 text-[var(--accent)]" />
                </span>

                <div className="flex-1">
                  <p className="font-medium text-[var(--text)]">{item.title}</p>
                  <p className="text-sm text-[var(--text-faint)]">{item.sub}</p>
                </div>

                <span className="hidden shrink-0 rounded-full border border-[var(--border)] px-3 py-1 text-[10px] uppercase tracking-widest text-[var(--text-faint)] sm:inline-block">
                  {item.meta}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
