import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { MotionLink, RevealSection } from "@/components/motion-wrappers";

export function AboutSection() {
  return (
    <RevealSection className="about-section section-wrap" id="about">
      <div className="about-visual">
        <div className="about-portrait">
          <Image
            className="about-portrait-image"
            src="/sanaj-portrait.png"
            alt="Portrait of Sanaj M"
            fill
            sizes="(max-width: 680px) 100vw, 370px"
            unoptimized
          />
          <span className="portrait-caption mono">BUILT WITH CURIOSITY</span>
        </div>
        <span className="location-pill mono">{portfolio.location}</span>
      </div>
      <div className="about-copy">
        <p className="eyebrow">/ about me</p>
        <h2>{portfolio.about.heading}</h2>
        {portfolio.about.paragraphs.map((paragraph) => <p className="about-paragraph" key={paragraph}>{paragraph}</p>)}
        <div className="fact-grid">{portfolio.about.facts.map((fact) => <div key={fact.label}><span className="eyebrow">{fact.label}</span><strong>{fact.value}</strong></div>)}</div>
        <div className="about-actions"><MotionLink className="button button-primary" href="#contact">Let’s work together <span aria-hidden="true">↗</span></MotionLink>{portfolio.about.cvUrl ? <MotionLink className="text-link" href={portfolio.about.cvUrl} download>Download CV <span aria-hidden="true">↓</span></MotionLink> : <MotionLink className="text-link" href="#projects">See what I build <span aria-hidden="true">↓</span></MotionLink>}</div>
      </div>
    </RevealSection>
  );
}
