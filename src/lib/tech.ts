export type Glyph =
  | "code"
  | "atom"
  | "hex"
  | "leaf"
  | "branch"
  | "wave"
  | "swap"
  | "chip"
  | "graph"
  | "cup"
  | "n";

export interface TechItem {
  id: string;
  label: string;
  short?: string;
  color: string; // accent color for glow/badge
  glyph: Glyph;
  category: "language" | "framework" | "tool" | "concept";
}

export const TECH: TechItem[] = [
  { id: "cpp", label: "C++", color: "#6699ff", glyph: "code", category: "language" },
  { id: "java", label: "Java", color: "#f0a13b", glyph: "cup", category: "language" },
  { id: "python", label: "Python", color: "#3776ab", glyph: "code", category: "language" },
  { id: "javascript", label: "JavaScript", short: "JS", color: "#f0db4f", glyph: "code", category: "language" },
  { id: "typescript", label: "TypeScript", short: "TS", color: "#3178c6", glyph: "code", category: "language" },
  { id: "html", label: "HTML", color: "#e34f26", glyph: "code", category: "language" },
  { id: "css", label: "CSS", color: "#2965f1", glyph: "code", category: "language" },
  { id: "react", label: "React", color: "#61dafb", glyph: "atom", category: "framework" },
  { id: "nextjs", label: "Next.js", color: "#ffffff", glyph: "n", category: "framework" },
  { id: "nodejs", label: "Node.js", color: "#8cc84b", glyph: "hex", category: "framework" },
  { id: "tailwind", label: "Tailwind CSS", color: "#38bdf8", glyph: "wave", category: "framework" },
  { id: "mongodb", label: "MongoDB", color: "#4db33d", glyph: "leaf", category: "tool" },
  { id: "git", label: "Git", color: "#f34f29", glyph: "branch", category: "tool" },
  { id: "github", label: "GitHub", color: "#e5e5e5", glyph: "branch", category: "tool" },
  { id: "restapi", label: "REST API", short: "API", color: "#c084fc", glyph: "swap", category: "concept" },
  { id: "ml", label: "Machine Learning", short: "ML", color: "#f472b6", glyph: "chip", category: "concept" },
  { id: "dsa", label: "DSA", color: "#34d399", glyph: "graph", category: "concept" },
];

export const byId = (id: string) => TECH.find((t) => t.id === id);
