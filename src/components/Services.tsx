import Reveal from "./Reveal";
import Glyph from "./icons/Glyph";

const SERVICES = [
  {
    title: "Web Development",
    desc: "Building responsive, modern websites and web applications using React, Next.js and Tailwind CSS.",
    glyph: "code" as const,
  },
  {
    title: "AI / ML Experiments",
    desc: "Exploring machine learning models and applying them to practical, real-world problems.",
    glyph: "chip" as const,
  },
  {
    title: "DSA & Problem Solving",
    desc: "Sharpening algorithmic thinking through consistent data structures & algorithms practice.",
    glyph: "graph" as const,
  },
  {
    title: "IoT & Embedded Projects",
    desc: "Combining sensors and embedded systems with software to build connected, functional prototypes.",
    glyph: "hex" as const,
  },
];

export default function Services() {
  return (
    <section className="px-6 py-24 md:px-20">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-faint)]">
            What I do
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Services
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <div className="flex gap-5 py-6">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                  style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}
                >
                  <Glyph type={s.glyph} className="h-5 w-5 text-[var(--accent)]" />
                </span>
                <div>
                  <p className="font-medium text-[var(--text)]">{s.title}</p>
                  <p className="mt-1 max-w-xl text-sm leading-6 text-[var(--text-faint)]">
                    {s.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
