import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { MotionItem, MotionStagger, RevealSection, StaggeredBadges } from "@/components/motion-wrappers";

export function SkillsSection() {
  return (
    <RevealSection className="content-section section-wrap" id="skills">
      <SectionHeading
        label={portfolio.skillsHeading.label}
        title={portfolio.skillsHeading.title}
      />
      <MotionStagger className="skills-grid">
        {portfolio.skills.map((skill) => (
          <MotionItem key={skill.title}><article className="skill-card">
            <div className="skill-card-heading"><h3>{skill.title}</h3><span className="mono">{skill.eyebrow}</span></div>
            {skill.groups.map((group) => (
              <div className="skill-group" key={group.label}>
                <p className="eyebrow">{group.label}</p>
                <StaggeredBadges items={group.items} />
              </div>
            ))}
          </article></MotionItem>
        ))}
      </MotionStagger>
    </RevealSection>
  );
}
