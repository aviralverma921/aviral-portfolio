"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import TechIcon from "./TechIcon";
import { byId } from "@/lib/tech";
import { CONTACT } from "@/lib/contact";
import { ExternalArrow } from "./icons/Social";
import ProjectModal from "./ProjectModal";

const PROJECTS = [
  {
    id: "iot-health",
    title: "IoT Based Smart Health Monitoring Centre",
    tag: "IoT / Health",
    status: "Completed",
    desc: "A first-semester ECE project using IoT-based sensors to collect and monitor health-related information in real time.",
    // Edit this with more detail once you're ready — shown in the "View Details" modal.
    longDescription:
      "A first-semester ECE project using IoT-based sensors to collect and monitor health-related information in real time. Add more detail here about the sensors used, how data is collected and displayed, and what you learned building it.",
    tech: ["restapi"],
    visual: "iot" as const,
    // Set this to the project's real GitHub repo URL.
    repo: "https://github.com/aviralverma921/Iot-based-health-monitoring-system",
    // Set this if the project has a live/hosted demo link.
    liveUrl: undefined as string | undefined,
    // Drop real screenshots in /public/projects and list their paths here,
    // e.g. ["/projects/iot-1.jpg", "/projects/iot-2.jpg"]. Leave empty to
    // keep the illustrated card art in the modal too.
    images: [] as string[],
  },
  {
    id: "ai-classroom",
    title: "AI Based Smart Classroom System",
    tag: "AI / Web",
    status: "In Progress",
    desc: "An ongoing project building an intelligent classroom management system using AI, machine learning and modern web tech.",
    longDescription:
      "An ongoing project building an intelligent classroom management system using AI, machine learning and modern web tech. Add more detail here about the specific features (attendance, engagement tracking, etc.), the model or approach used, and current progress.",
    tech: ["ml", "react", "nodejs", "mongodb"],
    visual: "ai" as const,
    repo: "https://github.com/aviralverma921/ai-based-smart-classroom",
    liveUrl: undefined as string | undefined,
    images: [] as string[],
  },
];

// Original, hand-drawn illustrations (no third-party photos/screenshots) —
// each reads clearly as its project's theme and animates gently on hover.
function IotVisual() {
  return (
    <svg
      viewBox="0 0 400 200"
      className="h-full w-full transition-transform duration-700 group-hover:scale-105"
    >
      <defs>
        <linearGradient id="iotGrid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#iotGrid)" opacity="0.5" />

      {/* circuit traces */}
      <g stroke="var(--border-strong)" strokeWidth="1.4" fill="none" opacity="0.7">
        <path d="M20 150 H120 V80 H200" />
        <path d="M380 40 H300 V110 H240" />
        <path d="M60 40 V70 H140" />
        <path d="M340 170 H260 V120" />
      </g>
      <g fill="var(--border-strong)">
        <circle cx="20" cy="150" r="3" />
        <circle cx="120" cy="80" r="3" />
        <circle cx="380" cy="40" r="3" />
        <circle cx="60" cy="40" r="3" />
        <circle cx="340" cy="170" r="3" />
      </g>

      {/* ECG pulse line */}
      <path
        d="M20 100 H140 L155 60 L175 140 L195 100 H400"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      >
        <animate
          attributeName="stroke-dasharray"
          values="0,700;700,700"
          dur="2.6s"
          repeatCount="indefinite"
        />
      </path>

      {/* sensor nodes */}
      {[
        [90, 55],
        [230, 150],
        [300, 60],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="14" fill="var(--accent)" opacity="0.12" />
          <circle cx={cx} cy={cy} r="5" fill="var(--accent)">
            <animate
              attributeName="opacity"
              values="1;0.4;1"
              dur="2s"
              begin={`${i * 0.4}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}

      {/* heart glyph */}
      <path
        d="M200 165c-22-14-34-26-34-40a17 17 0 0 1 34-8 17 17 0 0 1 34 8c0 14-12 26-34 40Z"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AiVisual() {
  const nodes: [number, number][] = [
    [60, 100],
    [140, 55],
    [140, 145],
    [220, 30],
    [220, 100],
    [220, 170],
    [300, 65],
    [300, 135],
    [370, 100],
  ];
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 4],
    [2, 5],
    [3, 6],
    [4, 6],
    [4, 7],
    [5, 7],
    [6, 8],
    [7, 8],
  ];

  return (
    <svg
      viewBox="0 0 400 200"
      className="h-full w-full transition-transform duration-700 group-hover:scale-105"
    >
      <defs>
        <radialGradient id="aiGlow" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stopColor="#f472b6" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#f472b6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="200" fill="url(#aiGlow)" />

      <g stroke="var(--border-strong)" strokeWidth="1" opacity="0.8">
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
          />
        ))}
      </g>

      {nodes.map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="12" fill="#f472b6" opacity="0.12" />
          <circle cx={cx} cy={cy} r="4.5" fill="#f472b6">
            <animate
              attributeName="opacity"
              values="0.5;1;0.5"
              dur="2.4s"
              begin={`${i * 0.22}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}

      {/* small "smart board" glyph, bottom-right, ties it to a classroom */}
      <g transform="translate(320,150)" stroke="var(--accent)" strokeWidth="2" fill="none">
        <rect x="-24" y="-16" width="48" height="30" rx="3" />
        <path d="M-8 22h16M0 14v8" />
      </g>
    </svg>
  );
}

function ProjectVisual({ kind }: { kind: "iot" | "ai" }) {
  return (
    <div className="relative h-56 overflow-hidden rounded-t-2xl border-b border-[var(--border)] bg-[var(--bg-soft)]">
      {kind === "iot" ? <IotVisual /> : <AiVisual />}
    </div>
  );
}

export default function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const openProject = PROJECTS.find((p) => p.id === openId);
  return (
    <section id="projects" className="px-6 py-24 md:px-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-faint)]">
            Featured
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Projects
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 90} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[var(--border-strong)] hover:shadow-2xl">
                <ProjectVisual kind={p.visual} />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold leading-snug">{p.title}</h3>
                    <a
                      href={CONTACT.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open on GitHub"
                      className="mt-0.5 shrink-0 text-[var(--text-faint)] transition hover:text-[var(--accent)]"
                    >
                      <ExternalArrow className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-6 text-[var(--text-faint)]">
                    {p.desc}
                  </p>

                  <div className="mt-5">
                    <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-[var(--text-faint-2)]">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {p.tech.map((id) => {
                        const t = byId(id);
                        if (!t) return null;
                        return <TechIcon key={id} tech={t} size={30} />;
                      })}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs">
                    <span className="flex items-center gap-2 text-[var(--text-faint)]">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          p.status === "Completed" ? "bg-emerald-400" : "bg-amber-400"
                        }`}
                      />
                      {p.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => setOpenId(p.id)}
                      className="font-medium text-[var(--text-muted)] transition hover:text-[var(--text)]"
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-10 flex justify-center">
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--border-strong)] px-6 py-3 text-sm text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
            >
              Show all projects
            </a>
          </div>
        </Reveal>
      </div>

      {openProject && (
        <ProjectModal
          project={{
            ...openProject,
            repo: openProject.repo ?? CONTACT.github,
            fallback: <ProjectVisual kind={openProject.visual} />,
          }}
          onClose={() => setOpenId(null)}
        />
      )}
    </section>
  );
}
