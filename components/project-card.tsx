import type { Project } from "@/data/portfolio";
import { MotionLink } from "@/components/motion-wrappers";

function ProjectArtwork({ kind, projectNumber }: { kind: Project["visual"]; projectNumber: number }) {
  return (
    <div className={`project-art project-art--${kind}`} aria-hidden="true">
      {kind === "robot" || kind === "embedded" ? (
        <div className="art-device"><span /><span /><span /></div>
      ) : kind === "dashboard" ? (
        <div className="art-dashboard-visual"><i /><i /><i /><b /><b /><b /></div>
      ) : kind === "iot" ? (
        <div className="art-iot"><span /><span /><span /><i /></div>
      ) : (
        <div className="art-browser"><div><i /><i /><i /></div><b /><b /><b /></div>
      )}
      <span className="art-index mono">{String(projectNumber).padStart(2, "0")}</span>
      <span className="art-crosshair">+</span>
    </div>
  );
}

export function ProjectCard({ project, projectNumber }: { project: Project; projectNumber: number }) {
  return (
    <article className="project-card">
      <ProjectArtwork kind={project.visual} projectNumber={projectNumber} />
      <div className="project-body">
        <div className="tag-row"><span className="project-category">{project.category}</span><span className="project-id mono">PROJECT / {String(projectNumber).padStart(2, "0")}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label="Technologies">
          {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        {project.liveUrl || project.codeUrl ? (
          <div className="project-links">
            {project.liveUrl ? <MotionLink href={project.liveUrl} target="_blank" rel="noreferrer">Live <span aria-hidden="true">↗</span></MotionLink> : null}
            {project.codeUrl ? <MotionLink href={project.codeUrl} target="_blank" rel="noreferrer">Code <span aria-hidden="true">↗</span></MotionLink> : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
