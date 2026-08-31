import Oneko from "@/components/Oneko";
import Dock from "@/components/Dock";
import Hero from "@/components/Hero";
import Focus from "@/components/Focus";
import About from "@/components/About";
import Skills from "@/components/Skills";
import GithubActivity from "@/components/GithubActivity";
import CodingProfiles from "@/components/CodingProfiles";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import CTA from "@/components/CTA";
import Quote from "@/components/Quote";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Oneko />
      <Dock />

      <Hero />
      <Focus />
      <About />
      <Skills />
      <GithubActivity />
      <CodingProfiles />
      <Services />
      <Projects />
      <CTA />
      <Quote />
      <Contact />
      <Footer />
    </main>
  );
}
