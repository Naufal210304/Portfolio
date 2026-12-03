import Reveal from "../components/ui/Reveal.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { skillGroups } from "../data/skills.js";

export default function Skills() {
  return (
    <section className="section-shell skills-section" id="skills">
      <Reveal>
        <SectionHeading
          index="03"
          title="Skills & expertise"
          description="The tools and technologies I use to explore, build, and refine ideas."
        />
      </Reveal>
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <Reveal className="skill-group" key={group.id} delay={index * 0.04}>
            <p className="skill-number">0{index + 1}</p>
            <h3>{group.title}</h3>
            <ul className="tag-list">
              {group.skills.map((skill) => (
                <li className="tag" key={skill}>{skill}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
