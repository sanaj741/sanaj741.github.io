import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { MotionLink, RevealSection } from "@/components/motion-wrappers";

export function ContactSection() {
  return (
    <RevealSection className="contact-section section-wrap" id="contact">
      <div className="contact-copy"><SectionHeading label="contact" title={portfolio.contact.heading} description={portfolio.contact.description} />
        <div className="contact-email"><span className="eyebrow">Email</span><MotionLink href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email} <span aria-hidden="true">↗</span></MotionLink></div>
        <div className="contact-socials">{portfolio.contact.links.map((link) => <MotionLink href={link.href} key={link.label} target="_blank" rel="noreferrer">{link.label} ↗</MotionLink>)}</div>
      </div>
      <MotionLink className="contact-card" href={`mailto:${portfolio.contact.email}?subject=${encodeURIComponent("Let’s build something")}`}>
        <span className="contact-card-top mono">HAVE A PROJECT IN MIND?</span><span className="contact-card-title">Let’s make it real.</span><span className="contact-card-bottom">Start a conversation <span aria-hidden="true">↗</span></span><span className="contact-decoration" aria-hidden="true">↗</span>
      </MotionLink>
    </RevealSection>
  );
}
