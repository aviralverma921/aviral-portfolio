import AvatarPhoto from "./AvatarPhoto";
import Reveal from "./Reveal";
import TechFloat from "./TechFloat";
import { CONTACT, SOCIAL_LINKS } from "@/lib/contact";
import { byId } from "@/lib/tech";
import {
  MailIcon,
  ChatIcon,
  NetworkIcon,
  CodeIcon,
  CameraIcon,
  DocumentIcon,
  SendIcon,
} from "./icons/Social";

const SOCIAL_ICONS = {
  email: MailIcon,
  whatsapp: ChatIcon,
  linkedin: NetworkIcon,
  github: CodeIcon,
  instagram: CameraIcon,
};

function InlineBadge({ id }: { id: string }) {
  const tech = byId(id);
  if (!tech) return null;
  return (
    <span
      className="mx-0.5 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 align-middle text-xs font-medium"
      style={{
        borderColor: "var(--border)",
        background: "var(--bg-card)",
        color: tech.color,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: tech.color }}
      />
      {tech.short ?? tech.label}
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-grid relative overflow-hidden px-6 pb-24 pt-40 md:px-20 md:pt-48"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[var(--accent-soft)] blur-[140px]" />

      <div className="relative mx-auto max-w-4xl">
        <Reveal>
          <div className="mb-6 flex items-center gap-3">
            <AvatarPhoto size={64} />
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              I&apos;m Aviral.{" "}
              <span className="text-[var(--text-muted)]">
                A Computer Science Engineer.
              </span>
            </h1>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <p className="max-w-2xl text-base leading-8 text-[var(--text-muted)] sm:text-lg">
            I build interactive software using <InlineBadge id="react" />
            <InlineBadge id="python" />
            <InlineBadge id="nextjs" /> and <InlineBadge id="typescript" />
            . With a focus on{" "}
            <span className="font-semibold text-[var(--text)]">
              Data Structures &amp; Algorithms
            </span>
            , I am enthusiastic about{" "}
            <span className="font-semibold text-[var(--text)]">
              Artificial Intelligence
            </span>{" "}
            and turning ideas into practical, working software.
          </p>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={CONTACT.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-6 py-3 text-sm font-medium text-[var(--bg)] transition hover:scale-105"
            >
              <DocumentIcon className="h-4 w-4" />
              Resume / CV
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-6 py-3 text-sm text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
            >
              <SendIcon className="h-4 w-4" />
              Get in touch
            </a>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-8 flex items-center gap-4 text-[var(--text-faint)]">
            {SOCIAL_LINKS.map((link) => {
              const Icon = SOCIAL_ICONS[link.id as keyof typeof SOCIAL_ICONS];
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  aria-label={link.label}
                  className="transition hover:-translate-y-0.5 hover:text-[var(--text)]"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>

      <div className="relative mx-auto mt-24 max-w-5xl">
        <TechFloat />
      </div>
    </section>
  );
}
