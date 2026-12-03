import { ArrowUpRight } from "lucide-react";
import Reveal from "../components/ui/Reveal.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { profile } from "../data/profile.js";

export default function About() {
  return (
    <section className="section-shell about-section" id="about">
      <Reveal>
        <SectionHeading
          index="01"
          title="A Little About Me"
        />
      </Reveal>
      <div className="about-layout">
        <Reveal className="about-lead-wrap" delay={0.05}>
          <p className="about-lead">{profile.about[0]}</p>
          <p className="about-education">
            {profile.education}
            <span>·</span>
            {profile.currentSemester}th semester
            <span>·</span>
            {profile.location}
          </p>
        </Reveal>
        <Reveal className="about-body" delay={0.12}>
          {profile.about.slice(1).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <a className="text-link" href="#contact">
            Get in touch <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
