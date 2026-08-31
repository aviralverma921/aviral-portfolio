import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";
import { SiteSettingsProvider } from "@/components/SiteSettings";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Elegant serif for quote/scripture-style text.
const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// Proper Devanagari glyph support for the Sanskrit verse — a generic serif
// fallback often renders Devanagari poorly or not at all.
const notoDevanagari = Noto_Serif_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
});

export const metadata: Metadata = {
  title: "Aviral Verma — Portfolio",
  description:
    "Aviral Verma — Computer Science & Engineering student building software, exploring AI/ML, and turning ideas into working products.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${notoDevanagari.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <SiteSettingsProvider>{children}</SiteSettingsProvider>
      </body>
    </html>
  );
}
