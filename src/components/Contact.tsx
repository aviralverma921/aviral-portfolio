import Reveal from "./Reveal";
import { SOCIAL_LINKS } from "@/lib/contact";
import { MailIcon, ChatIcon, NetworkIcon, CodeIcon, CameraIcon, ExternalArrow } from "./icons/Social";

const ICONS = {
  email: MailIcon,
  whatsapp: ChatIcon,
  linkedin: NetworkIcon,
  github: CodeIcon,
  instagram: CameraIcon,
};

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-24 md:px-20">
      <div className="pointer-events-none absolute right-[-150px] top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full border border-[var(--border)]" />
      <div className="pointer-events-none absolute right-[-80px] top-1/2 h-[340px] w-[340px] -translate-y-1/2 rounded-full border border-[var(--border)]" />

      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-faint)]">
            04 / Contact
          </p>
        </Reveal>

        <div className="mt-10 grid gap-14 md:grid-cols-2 md:items-center">
          <Reveal>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[var(--text-faint)]">
              Have an idea?
            </p>
            <h2 className="text-5xl font-black leading-[0.9] tracking-tight sm:text-7xl">
              LET&apos;S
              <br />
              <span className="text-[var(--text-muted)]">TALK.</span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-8 text-[var(--text-faint)]">
              I&apos;m always interested in new ideas, interesting projects,
              collaborations, internships, and opportunities to build
              something meaningful.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <span className="h-2 w-2 animate-glow rounded-full bg-[var(--accent)]" />
              <span className="text-xs uppercase tracking-[0.3em] text-[var(--text-faint)]">
                Open to opportunities
              </span>
            </div>
          </Reveal>

          <div className="space-y-3">
            {SOCIAL_LINKS.map((link, i) => {
              const Icon = ICONS[link.id as keyof typeof ICONS];
              return (
                <Reveal key={link.id} delay={i * 50}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)]"
                        style={{ background: "var(--bg-soft)" }}
                      >
                        <Icon className="h-[18px] w-[18px] text-[var(--text-faint)] transition group-hover:text-[var(--accent)]" />
                      </span>
                      <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-[var(--text-faint-2)]">
                          {link.label}
                        </p>
                        <p className="mt-1 text-base text-[var(--text-muted)] group-hover:text-[var(--text)]">
                          {link.sub}
                        </p>
                      </div>
                    </div>
                    <ExternalArrow className="h-4 w-4 text-[var(--text-faint)] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[var(--text)]" />
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
