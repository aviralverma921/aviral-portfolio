type Props = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function MailIcon({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 6.5 8 6 8-6" />
    </svg>
  );
}

export function ChatIcon({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M4 20l1.4-3.8A8 8 0 1 1 8.6 19.4L4 20Z" />
      <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" />
    </svg>
  );
}

export function NetworkIcon({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <circle cx="6" cy="6" r="2.4" />
      <circle cx="18" cy="6" r="2.4" />
      <circle cx="12" cy="18" r="2.4" />
      <path d="M8 7.2 10.5 16" />
      <path d="M16 7.2 13.5 16" />
      <path d="M8.3 6h7.4" />
    </svg>
  );
}

export function CameraIcon({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.4" />
    </svg>
  );
}

export function CodeIcon({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M9 6 3 12l6 6" />
      <path d="M15 6l6 6-6 6" />
    </svg>
  );
}

export function ExternalArrow({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

export function DocumentIcon({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M7 3h7l4 4v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v4h4" />
      <path d="M8.5 12.5h7M8.5 15.5h7M8.5 9.5h3" />
    </svg>
  );
}

export function SendIcon({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="m21 3-9 18-3-7-7-3 19-8Z" />
      <path d="M12 13 21 3" />
    </svg>
  );
}
