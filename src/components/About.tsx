import Reveal from "./Reveal";
import TechIcon from "./TechIcon";
import { TECH } from "@/lib/tech";

const ABOUT_SKILLS = TECH.filter((t) =>
  ["react", "nodejs", "python", "javascript", "typescript", "mongodb", "git", "ml"].includes(t.id)
);

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24 md:px-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-faint)]">
            01 / About
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            About <span className="text-[var(--text-muted)]">Me</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-[280px_1fr] md:items-start">
          <Reveal>
            <div
              className="overflow-hidden rounded-3xl border-2"
              style={{ borderColor: "var(--border-strong)" }}
            >
              <img
                src="/aviral-about.jpg"
                alt="Aviral Verma"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h3 className="text-2xl font-bold">Aviral</h3>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--text-muted)]">
              I&apos;m Aviral Verma, a{" "}
              <span className="font-semibold text-[var(--text)] underline decoration-[var(--accent)] decoration-2 underline-offset-4">
                Computer Science &amp; Engineering
              </span>{" "}
              student who enjoys building things with technology and turning
              ideas into working software.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-faint)]">
              My interests include software development, artificial
              intelligence, machine learning, and problem solving. I enjoy
              learning new technologies and applying them to practical,
              real-world projects.
            </p>

            <div className="mt-8">
              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[var(--text-faint-2)]">
                Skills
              </p>
              <div className="flex flex-wrap gap-2.5">
                {ABOUT_SKILLS.map((tech) => (
                  <TechIcon key={tech.id} tech={tech} size={38} />
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[var(--border)] pt-8">
              {[
                { label: "Student", value: "CSE" },
                { label: "Interest", value: "AI / ML" },
                { label: "Learning", value: "DSA" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-semibold sm:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-[var(--text-faint)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
