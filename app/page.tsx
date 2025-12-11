// src/app/page.tsx
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import PhotoCarousel from "@/components/PhotoCarousel";

export default function HomePage() {
  return (
    <div>
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="text-sm font-semibold tracking-tight">
            Arash / Frontend Engineer
          </span>
          <nav className="hidden md:flex gap-4 text-sm text-slate-300">
            <a href="#projects" className="hover:text-emerald-400">
              Projects
            </a>
            <a href="#about" className="hover:text-emerald-400">
              About
            </a>
            <a href="#contact" className="hover:text-emerald-400">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
