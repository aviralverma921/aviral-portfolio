"use client";

import { useEffect, useState } from "react";
import TechIcon from "./TechIcon";
import { byId } from "@/lib/tech";
import { ExternalArrow } from "./icons/Social";

export interface ProjectDetail {
  id: string;
  title: string;
  tag: string;
  status: string;
  longDescription: string;
  tech: string[];
  repo?: string;
  liveUrl?: string;
  /** Paths under /public, e.g. "/projects/iot-health-1.jpg". Leave empty to fall back to the card's illustration. */
  images?: string[];
  fallback: React.ReactNode;
}

export default function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectDetail;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);
  const hasImages = (project.images?.length ?? 0) > 0;
  const slideCount = hasImages ? project.images!.length : 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % slideCount);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + slideCount) % slideCount);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, slideCount]);

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2"
        style={{ borderColor: "var(--border-strong)", background: "var(--bg-card)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)] transition hover:text-[var(--text)]"
        >
          ✕
        </button>

        {/* Image gallery */}
        <div className="relative h-64 w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-soft)] sm:h-80">
          {hasImages ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.images![index]}
              alt={`${project.title} screenshot ${index + 1}`}
              className="h-full w-full object-cover"
            />
          ) : (
            project.fallback
          )}

          {slideCount > 1 && (
            <>
              <button
                type="button"
                onClick={() => setIndex((i) => (i - 1 + slideCount) % slideCount)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-black/70"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % slideCount)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-black/70"
              >
                ›
              </button>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                {Array.from({ length: slideCount }).map((_, i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full transition-all"
                    style={{
                      background: i === index ? "var(--accent)" : "rgba(255,255,255,0.35)",
                      width: i === index ? 16 : 6,
                    }}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--text-faint-2)]">
            {project.tag} • {project.status}
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight">{project.title}</h3>

          <p className="mt-4 text-sm leading-7 text-[var(--text-muted)] sm:text-base">
            {project.longDescription}
          </p>

          <div className="mt-6">
            <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-[var(--text-faint-2)]">
              Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((id) => {
                const t = byId(id);
                if (!t) return null;
                return <TechIcon key={id} tech={t} size={34} />;
              })}
            </div>
          </div>

          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--text)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition hover:scale-105"
            >
              View on GitHub <ExternalArrow className="h-3.5 w-3.5" />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 mt-7 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
            >
              Live Demo <ExternalArrow className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
