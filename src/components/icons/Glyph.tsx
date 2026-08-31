import type { CSSProperties } from "react";
import type { Glyph as GlyphType } from "@/lib/tech";

export default function Glyph({
  type,
  className,
  strokeWidth = 1.6,
  style,
}: {
  type: GlyphType;
  className?: string;
  strokeWidth?: number;
  style?: CSSProperties;
}) {
  const common = {
    className,
    style,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "code":
      return (
        <svg {...common}>
          <path d="M9 6 3 12l6 6" />
          <path d="M15 6l6 6-6 6" />
        </svg>
      );
    case "atom":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case "hex":
      return (
        <svg {...common}>
          <path d="M12 3 20 7.5v9L12 21 4 16.5v-9Z" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...common}>
          <path d="M20 4c0 9-6 14-14 14-1 0-2-2-2-4C4 7 12 4 20 4Z" />
          <path d="M6 18c2-5 6-9 12-12" />
        </svg>
      );
    case "branch":
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="9" r="2.2" />
          <path d="M6 8.2V15.8" />
          <path d="M6 15.8C6 12 9.5 11 12 11c2 0 4-.5 6-1.4" />
        </svg>
      );
    case "wave":
      return (
        <svg {...common}>
          <path d="M3 9c1.5-2 3.5-3 6-3 4 0 4 3 8 3 2.5 0 4.5-1 6-3" />
          <path d="M3 15c1.5-2 3.5-3 6-3 4 0 4 3 8 3 2.5 0 4.5-1 6-3" />
        </svg>
      );
    case "swap":
      return (
        <svg {...common}>
          <path d="M4 8h13" />
          <path d="M13 4l4 4-4 4" />
          <path d="M20 16H7" />
          <path d="M11 12l-4 4 4 4" />
        </svg>
      );
    case "chip":
      return (
        <svg {...common}>
          <rect x="7" y="7" width="10" height="10" rx="1.5" />
          <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
        </svg>
      );
    case "graph":
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="2" />
          <circle cx="18" cy="6" r="2" />
          <circle cx="12" cy="18" r="2" />
          <path d="M7.6 7.2 10.6 16" />
          <path d="M16.4 7.2 13.4 16" />
          <path d="M8 6h8" />
        </svg>
      );
    case "cup":
      return (
        <svg {...common}>
          <path d="M6 8h10v6a5 5 0 0 1-5 5 5 5 0 0 1-5-5V8Z" />
          <path d="M16 9h1.5a2.5 2.5 0 0 1 0 5H16" />
          <path d="M8 3.5c-.6.5-.6 1 0 1.5M12 3.5c-.6.5-.6 1 0 1.5" />
        </svg>
      );
    case "n":
      return (
        <svg {...common}>
          <path d="M6 19V5h2.2l9.6 12.6V5" />
        </svg>
      );
    default:
      return null;
  }
}
