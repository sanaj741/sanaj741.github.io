import { portfolio } from "@/data/portfolio";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { MotionCard, MotionItem, MotionLink, MotionStagger, RevealSection } from "@/components/motion-wrappers";

export function ProjectsSection() {
  return (
    <RevealSection className="content-section section-wrap" id="projects">
      <div className="section-heading-row">
        <SectionHeading label="selected work" title="Projects across the web and the workshop" />
        <MotionLink className="text-link" href="#contact">Discuss a similar project <span aria-hidden="true">↗</span></MotionLink>
      </div>
      <MotionStagger className="project-grid">
        {portfolio.projects.map((project, index) => <MotionItem className="project-grid-item" key={project.title}><MotionCard className="motion-card"><ProjectCard project={project} projectNumber={index + 1} /></MotionCard></MotionItem>)}
      </MotionStagger>
    </RevealSection>
  );
}
