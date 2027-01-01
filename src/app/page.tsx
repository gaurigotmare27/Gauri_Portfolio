import { PageIntroOverlay } from "@/components/animations/PageIntroOverlay";
import { AmbientParticles } from "@/components/animations/AmbientParticles";
import { GsapScrollOrchestrator } from "@/components/animations/GsapScrollOrchestrator";
import { ScrollProgressBar } from "@/components/animations/ScrollProgressBar";
import { CursorSpotlight } from "@/components/animations/CursorSpotlight";
import { Navbar } from "@/components/Navigation/Navbar";
import { HeroSection } from "@/components/Hero/HeroSection";
import { AboutSection } from "@/components/About/AboutSection";
import { SkillsSection } from "@/components/Skills/SkillsSection";
import { ProjectsSection } from "@/components/Projects/ProjectsSection";
import { CertificatesSection } from "@/components/Certificates/CertificatesSection";
import { AchievementsSection } from "@/components/Achievements/AchievementsSection";
import { ContactSection } from "@/components/Contact/ContactSection";
import { Footer } from "@/components/Footer/Footer";

export default function HomePage() {
  return (
    <div className="midnight-atmosphere editorial-grid-bg relative min-h-screen overflow-x-hidden">
      <PageIntroOverlay />
      <ScrollProgressBar />
      <CursorSpotlight />
      <AmbientParticles />
      <GsapScrollOrchestrator />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificatesSection />
        <AchievementsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
