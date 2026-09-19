// src/app/page.tsx
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import ResearchSection from "@/components/ResearchSection";
import SiteHeader from "@/components/SiteHeader";

export default function HomePage() {
  return (
    <div>
      <SiteHeader />

      <HeroSection />
      <ProjectsSection />
      <ResearchSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
