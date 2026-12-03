import { Fragment } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import DownloadCV from "../components/ui/DownloadCV.jsx";
import { profile } from "../data/profile.js";

const titleVariants = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.08, staggerChildren: 0.055 },
  },
};

const titleWordVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ isSplashComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const nameParts = profile.name.split(" ");
  const revealState = isSplashComplete || shouldReduceMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 12 };

  return (
    <section className="hero page-container" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <Motion.p
          className="eyebrow hero-eyebrow"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={revealState}
          transition={{ duration: 0.3 }}
        >
          {profile.eyebrow}
        </Motion.p>
        <Motion.h1
          id="hero-title"
          className="hero-title"
          aria-label={`${profile.name}.`}
          initial={shouldReduceMotion ? false : "hidden"}
          animate={isSplashComplete || shouldReduceMotion ? "visible" : "hidden"}
          variants={titleVariants}
        >
          {nameParts.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <Motion.span
                className="hero-title-word"
                variants={titleWordVariants}
                aria-hidden="true"
              >
                {word}
              </Motion.span>
              {index < nameParts.length - 1 ? " " : null}
            </Fragment>
          ))}
          <Motion.span
            className="hero-period"
            variants={titleWordVariants}
            aria-hidden="true"
          >
            .
          </Motion.span>
        </Motion.h1>
        <Motion.div
          className="hero-role-row"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={revealState}
          transition={{ duration: 0.35, delay: 0.78 }}
        >
          <span className="hero-rule" aria-hidden="true" />
          <p className="hero-role">{profile.professionalTitle}</p>
        </Motion.div>
        <Motion.p
          className="hero-introduction"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={revealState}
          transition={{ duration: 0.4, delay: 0.84 }}
        >
          {profile.introduction}
        </Motion.p>
        <Motion.p
          className="hero-additional-label"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={revealState}
          transition={{ duration: 0.35, delay: 0.9 }}
        >
          {profile.additionalLabel}
        </Motion.p>
        <Motion.div
          className="hero-actions"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={revealState}
          transition={{ duration: 0.35, delay: 0.98 }}
        >
          <a className="button button-primary" href="#work">
            Explore My Work <ArrowRight size={16} aria-hidden="true" />
          </a>
          <DownloadCV />
          <a className="hero-connect-link" href="#contact">
            Let&apos;s Connect
          </a>
        </Motion.div>
      </div>
      <Motion.div
        className="hero-art"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={revealState}
        transition={{ duration: 0.45, delay: 1.12 }}
        aria-hidden="true"
      >
        <span className="hero-art-ring" />
        <span className="hero-art-disc" />
        <span className="hero-art-spark">✳</span>
        <span className="hero-art-note">A DIGITAL ATELIER<br />FOR THOUGHTFUL WORK</span>
      </Motion.div>
      <Link className="scroll-cue" to="/#about">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} aria-hidden="true" />
      </Link>
      <span className="hero-index" aria-hidden="true">01 — 06</span>
    </section>
  );
}
