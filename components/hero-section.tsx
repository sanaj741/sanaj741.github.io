import { portfolio } from "@/data/portfolio";
import { MotionLink, MotionItem, MotionStagger } from "@/components/motion-wrappers";
import { RobotSimulation } from "@/components/robot-simulation";

export function HeroSection() {
  return (
    <section className="hero section-wrap" id="top">
      <MotionStagger className="hero-copy" trigger="load">
        <MotionItem><div className="availability"><span className="availability-dot" />{portfolio.availability}</div></MotionItem>
        <MotionItem><h1>{portfolio.intro}</h1></MotionItem>
        <MotionItem><p className="hero-description">{portfolio.summary}</p></MotionItem>
        <MotionItem><div className="hero-actions">
          <MotionLink className="button button-primary" href="#projects">View my work <span aria-hidden="true">↓</span></MotionLink>
          <MotionLink className="button button-outline" href="#contact">Start a project <span aria-hidden="true">↗</span></MotionLink>
        </div></MotionItem>
        <MotionItem><div className="hero-meta mono"><span>{portfolio.location}</span><span>{portfolio.timezone}</span><span>EN · GLOBAL</span></div></MotionItem>
      </MotionStagger>
      <MotionStagger className="hero-art" trigger="load"><MotionItem><RobotSimulation /></MotionItem></MotionStagger>
    </section>
  );
}
