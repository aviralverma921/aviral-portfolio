import Reveal from "./Reveal";
import { CONTACT } from "@/lib/contact";
import { ChatIcon } from "./icons/Social";

export default function CTA() {
  return (
    <section className="px-6 md:px-20">
      <Reveal>
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] px-6 py-14 text-center">
          <p className="text-lg text-[var(--text-muted)]">
            Hey, you scrolled this far, let&apos;s talk.
          </p>
          <a
            href={`mailto:${CONTACT.email}?subject=Let's talk`}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-6 py-3 text-sm font-medium text-[var(--bg)] transition hover:scale-105"
          >
            <ChatIcon className="h-4 w-4" />
            Start a conversation
          </a>
        </div>
      </Reveal>
    </section>
  );
}
