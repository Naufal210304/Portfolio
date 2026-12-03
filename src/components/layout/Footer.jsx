import { ArrowUpRight } from "lucide-react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { profile } from "../../data/profile.js";

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Motion.footer
      className="site-footer page-container"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
    >
      <a className="footer-mark" href="/" aria-label={`${profile.name}, home`}>
        {profile.shortName}<span>.</span>
      </a>
      <p>{profile.additionalLabel}</p>
      <a className="back-to-top" href="/#top">
        Back to top <ArrowUpRight size={15} aria-hidden="true" />
      </a>
      <span className="footer-copyright">© {new Date().getFullYear()}</span>
    </Motion.footer>
  );
}
