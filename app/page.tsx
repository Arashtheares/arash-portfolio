// src/app/page.tsx
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import HobbiesSection from "@/components/HobbiesSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import SiteHeader from "@/components/SiteHeader";

export default function HomePage() {
  return (
    <div>
      <SiteHeader />

      <HeroSection />
      <ProjectsSection />
      <HobbiesSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
