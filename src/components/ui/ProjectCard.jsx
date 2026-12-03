import { motion as Motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function ProjectVisual({ project, compact = false }) {
  if (project.image) {
    return (
      <img
        className="project-image"
        src={project.image}
        alt={`${project.title} project`}
        loading="lazy"
      />
    );
  }

  return (
    <div
      className={`project-placeholder${compact ? " is-compact" : ""}`}
      role="img"
      aria-label={`A preview image for ${project.title} has not been supplied yet`}
    >
      <span className="placeholder-index" aria-hidden="true">
        {project.id === "kabarbaik" ? "01" : "02"}
      </span>
      <span className="placeholder-orbit placeholder-orbit-one" aria-hidden="true" />
      <span className="placeholder-orbit placeholder-orbit-two" aria-hidden="true" />
      <span className="placeholder-caption">Project preview to be added</span>
    </div>
  );
}

export { ProjectVisual };

export default function ProjectCard({ project, index }) {
  return (
    <Motion.article
      className={`project-card project-card-${index + 1}`}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.22 }}
    >
      <Link
        className="project-card-link"
        to={`/projects/${project.slug}`}
        aria-label={`View ${project.title} project details`}
      >
        <div className="project-card-visual">
          <ProjectVisual project={project} />
          <span className="project-open" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <div className="project-card-content">
          <div className="project-card-meta">
            <span>{project.category}</span>
            <span>0{index + 1}</span>
          </div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          {project.techStack?.length > 0 && (
            <ul className="tag-list" aria-label={`${project.title} technologies`}>
              {project.techStack.map((technology) => (
                <li className="tag" key={technology}>
                  {technology}
                </li>
              ))}
            </ul>
          )}
        </div>
      </Link>
    </Motion.article>
  );
}
