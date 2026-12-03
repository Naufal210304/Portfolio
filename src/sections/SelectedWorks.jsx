import Reveal from "../components/ui/Reveal.jsx";
import ProjectCard from "../components/ui/ProjectCard.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { projects } from "../data/projects.js";

export default function SelectedWorks() {
  return (
    <section className="section-shell works-section" id="work">
      <Reveal>
        <SectionHeading
          index="02"
          title="Selected works"
          description="A small collection of projects exploring useful ideas and thoughtful digital experiences."
        />
      </Reveal>
      <div className="works-grid">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.08}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
