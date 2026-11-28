import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { HeroSection } from "@/components/hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { QuoteSection } from "@/components/quote-section";
import { ServicesSection } from "@/components/services-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";
import { WorldwideSection } from "@/components/worldwide-section";

export default function Home() {
  return (
    <>
      <div className="top-glow" aria-hidden="true" />
      <SiteHeader />
      <main>
        <HeroSection />
        <QuoteSection />
        <div className="stacked-content">
          <ProjectsSection />
          <ServicesSection />
          <SkillsSection />
          <AboutSection />
          <WorldwideSection />
          <ContactSection />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
