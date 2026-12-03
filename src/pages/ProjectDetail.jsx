import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import Navigation from "../components/layout/Navigation.jsx";
import Footer from "../components/layout/Footer.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import { ProjectVisual } from "../components/ui/ProjectCard.jsx";
import { projects } from "../data/projects.js";

export default function ProjectDetail({ isSplashComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const { slug } = useParams();
  const projectIndex = projects.findIndex((project) => project.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    return (
      <>
        <Navigation />
        <main className="not-found page-container">
          <p className="eyebrow">PROJECT / NOT FOUND</p>
          <h1 className="display-heading">This project isn&apos;t in the collection.</h1>
          <Link className="text-link" to="/#work">
            <ArrowLeft size={15} aria-hidden="true" /> Back to selected works
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const previousProject = projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <>
      <Navigation />
      <main className="project-detail page-container">
        <Link className="back-link" to="/#work">
          <ArrowLeft size={15} aria-hidden="true" /> Selected works
        </Link>
        <Motion.header
          className="project-detail-header"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={
            shouldReduceMotion || isSplashComplete
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 18 }
          }
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
        >
          <p className="eyebrow">{project.category}</p>
          <h1 className="project-detail-title">{project.title}</h1>
          <p className="project-detail-description">{project.description}</p>
        </Motion.header>
        <Motion.div
          className="project-detail-visual"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={
            shouldReduceMotion || isSplashComplete
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 20 }
          }
          transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: 0.08 }}
        >
          <ProjectVisual project={project} compact />
        </Motion.div>
        <Reveal>
          <div className="project-detail-content">
            <section>
              <p className="eyebrow">OVERVIEW</p>
              <p className="project-overview">{project.overview}</p>
            </section>
            {project.techStack?.length > 0 && (
              <section>
                <p className="eyebrow">TECHNOLOGIES</p>
                <ul className="tag-list">
                  {project.techStack.map((technology) => (
                    <li className="tag" key={technology}>{technology}</li>
                  ))}
                </ul>
              </section>
            )}
            {project.role && (
              <section>
                <p className="eyebrow">MY ROLE</p>
                <p className="project-overview">{project.role}</p>
              </section>
            )}
            {project.demo && (
              <a className="text-link" href={project.demo} target="_blank" rel="noreferrer">
                Visit project <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </Reveal>
        <Reveal>
          <nav className="project-pagination" aria-label="Other projects">
            <Link to={`/projects/${previousProject.slug}`}>
              <span className="eyebrow">PREVIOUS PROJECT</span>
              <span>{previousProject.title}</span>
            </Link>
            <Link to={`/projects/${nextProject.slug}`}>
              <span className="eyebrow">NEXT PROJECT</span>
              <span>{nextProject.title}</span>
            </Link>
          </nav>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
