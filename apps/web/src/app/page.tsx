import { ContributionGrid } from "@/components/portfolio/ContributionGrid";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { Navbar } from "@/components/portfolio/Navbar";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { TechStack } from "@/components/portfolio/TechStack";
import { ScanlineEffect } from "@/components/ui/ScanlineEffect";
import { TerminalGrid } from "@/components/ui/TerminalGrid";

export default function Home() {
  return (
    <>
      <ScanlineEffect />
      <TerminalGrid />

      <div className="container-narrow relative z-10 min-h-screen border-terminal-border border-x">
        <Navbar />
        <Hero />
        <TechStack />
        <ExperienceSection />
        <ProjectsSection />
        <ContributionGrid />
        <Footer />
      </div>
    </>
  );
}
