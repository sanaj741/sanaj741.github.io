import type { ReactNode } from "react";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { MotionCard, MotionItem, MotionStagger, RevealSection } from "@/components/motion-wrappers";

const icons: Record<string, ReactNode> = {
  web: <><rect x="3" y="5" width="26" height="19" rx="2" /><path d="M11 29h10m-5-5v5M9 11l-3 4 3 4m14-8 3 4-3 4" /></>,
  robot: <><circle cx="9" cy="24" r="3" /><circle cx="18" cy="12" r="3" /><path d="m11 22 5-8m5-3 6-3m0 0v6m0-6h-6" /></>,
  chip: <><rect x="8" y="8" width="16" height="16" rx="2" /><path d="M12 3v5m8-5v5m-8 16v5m8-5v5M3 12h5m-5 8h5m16-8h5m-5 8h5" /></>,
  chart: <><path d="m4 24 7-8 5 5 8-12 5 4M4 28h26" /></>,
};

export function ServicesSection() {
  return (
    <RevealSection className="content-section section-wrap" id="services">
      <SectionHeading label="services" title="How I can help your team" />
      <MotionStagger className="service-grid">
        {portfolio.services.map((service) => (
          <MotionItem key={service.title}><MotionCard className="motion-card"><article className="service-card">
            <svg className="service-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[service.icon]}</svg>
            <h3>{service.title}</h3><p>{service.description}</p><span className="service-arrow" aria-hidden="true">↗</span>
          </article></MotionCard></MotionItem>
        ))}
      </MotionStagger>
    </RevealSection>
  );
}
