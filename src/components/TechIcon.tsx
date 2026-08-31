import Glyph from "./icons/Glyph";
import type { TechItem } from "@/lib/tech";

export default function TechIcon({
  tech,
  size = 40,
}: {
  tech: TechItem;
  size?: number;
}) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-xl border"
      style={{
        width: size,
        height: size,
        borderColor: "var(--border)",
        background:
          "linear-gradient(180deg, var(--bg-card), var(--bg-soft))",
        color: tech.color,
      }}
      title={tech.label}
    >
      <Glyph type={tech.glyph} className="h-[45%] w-[45%]" />
    </span>
  );
}
