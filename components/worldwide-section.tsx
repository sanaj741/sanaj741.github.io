import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { MotionItem, MotionStagger, RevealSection } from "@/components/motion-wrappers";

export function WorldwideSection() {
  return (
    <RevealSection className="worldwide-section section-wrap">
      <div className="worldwide-intro"><SectionHeading label="working worldwide" title="Clear communication in any timezone" /><p>Thoughtful planning, visible progress and a working rhythm that fits your team.</p></div>
      <MotionStagger className="worldwide-grid">{portfolio.workingWorldwide.map((item, index) => <MotionItem key={item.title}><article className="worldwide-item"><span className="mono">0{index + 1} /</span><h3>{item.title}</h3><p>{item.description}</p></article></MotionItem>)}</MotionStagger>
    </RevealSection>
  );
}
