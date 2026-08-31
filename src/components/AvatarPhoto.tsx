export default function AvatarPhoto({ size = 64 }: { size?: number }) {
  return (
    <div
      className="float-slow relative shrink-0 rounded-full"
      style={{ width: size, height: size }}
    >
      <span
        className="absolute -inset-1 animate-glow rounded-full"
        style={{ boxShadow: `0 0 0 3px var(--accent), 0 0 24px var(--accent)` }}
        aria-hidden
      />
      <img
        src="/aviral-avatar.jpg"
        alt="Aviral Verma"
        width={size}
        height={size}
        className="relative h-full w-full rounded-full border-2 object-cover"
        style={{ borderColor: "var(--accent)" }}
      />
    </div>
  );
}
