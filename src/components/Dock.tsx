"use client";

import type { ReactElement } from "react";
import { useSiteSettings } from "./SiteSettings";

const NAV_ITEMS: { id: string; label: string; icon: ReactElement }[] = [
  {
    id: "home",
    label: "Home",
    icon: (
      <path d="M4 11.5 12 4l8 7.5M6 10v9h5v-5h2v5h5v-9" />
    ),
  },
  {
    id: "projects",
    label: "Projects",
    icon: (
      <path d="M4 7h5l2 2h9v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
    ),
  },
  {
    id: "about",
    label: "About",
    icon: (
      <>
        <path d="M5 4h11a2 2 0 0 1 2 2v14l-7-3-7 3V6a2 2 0 0 1 1-2Z" />
      </>
    ),
  },
  {
    id: "skills",
    label: "Skills",
    icon: (
      <>
        <rect x="4" y="4" width="7" height="7" rx="1.2" />
        <rect x="13" y="4" width="7" height="7" rx="1.2" />
        <rect x="4" y="13" width="7" height="7" rx="1.2" />
        <rect x="13" y="13" width="7" height="7" rx="1.2" />
      </>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 6.5 8 6 8-6" />
      </>
    ),
  },
];

function IconButton({
  label,
  onClick,
  href,
  children,
  active,
}: {
  label: string;
  onClick?: () => void;
  href?: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  const className =
    "group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--bg-card-hover)]" +
    (active ? " text-[var(--accent)]" : " text-[var(--text-muted)] hover:text-[var(--text)]");

  const content = (
    <>
      {children}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--bg-card)] px-2 py-1 text-[10px] text-[var(--text-muted)] opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        {label}
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} aria-label={label} className={className}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" aria-label={label} onClick={onClick} className={className}>
      {content}
    </button>
  );
}

export default function Dock() {
  const { theme, toggleTheme, catEnabled, toggleCat } = useSiteSettings();

  return (
    <nav
      className="fixed bottom-5 left-1/2 z-[999] -translate-x-1/2 px-2"
      aria-label="Primary"
    >
      <div className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-card)]/90 px-2 py-2 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        {NAV_ITEMS.map((item) => (
          <IconButton key={item.id} label={item.label} href={`#${item.id}`}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.7}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[18px] w-[18px]"
            >
              {item.icon}
            </svg>
          </IconButton>
        ))}

        <span className="mx-1 h-6 w-px bg-[var(--border)]" />

        {/* Cat cursor-follower toggle */}
        <IconButton label={catEnabled ? "Hide cat" : "Show cat"} onClick={toggleCat} active={catEnabled}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.7}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[18px] w-[18px]"
          >
            <path d="M5 10 3 4l4.5 3.2A9 9 0 0 1 12 6c1.6 0 3.1.42 4.5 1.2L21 4l-2 6" />
            <path d="M4.5 12A7.5 7.5 0 0 0 12 20a7.5 7.5 0 0 0 7.5-8c0-1-.2-2-.6-2.8" />
            <circle cx="9.5" cy="13" r="0.8" fill="currentColor" stroke="none" />
            <circle cx="14.5" cy="13" r="0.8" fill="currentColor" stroke="none" />
          </svg>
        </IconButton>

        {/* Theme toggle */}
        <IconButton label={theme === "dark" ? "Switch to light" : "Switch to dark"} onClick={toggleTheme}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.7}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[18px] w-[18px]"
          >
            {theme === "dark" ? (
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
            ) : (
              <>
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" />
              </>
            )}
          </svg>
        </IconButton>
      </div>
    </nav>
  );
}
