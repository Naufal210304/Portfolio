import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../../hooks/useTheme.js";

const navigationItems = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export default function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("");
  const [menuLocation, setMenuLocation] = useState(null);
  const onHomePage = location.pathname === "/";
  const locationKey = `${location.pathname}${location.hash}`;
  const menuOpen = menuLocation === locationKey;

  useEffect(() => {
    if (!onHomePage) return undefined;

    const sections = navigationItems
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio);

        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [onHomePage]);

  const sectionLink = (id) => (onHomePage ? `#${id}` : `/#${id}`);

  return (
    <Motion.header
      className="site-header"
      initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: "easeOut" }}
    >
      <nav className="floating-nav" aria-label="Main navigation">
        <Link className="nav-monogram" to="/" aria-label="Muhammad Naufal Mufid, home">
          NM<span>.</span>
        </Link>

        <ul
          id="primary-navigation-links"
          className={`nav-links${menuOpen ? " is-open" : ""}`}
        >
          {navigationItems.map(({ id, label }) => {
            const isActive = onHomePage && activeSection === id;

            return (
              <li key={id}>
                <Link
                  to={sectionLink(id)}
                  className={`nav-link${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMenuLocation(null)}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="nav-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            className="icon-button menu-toggle"
            type="button"
            onClick={() => setMenuLocation(menuOpen ? null : locationKey)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation-links"
          >
            <AnimatePresence initial={false} mode="wait">
              <Motion.span
                key={menuOpen ? "close" : "open"}
                initial={shouldReduceMotion ? false : { opacity: 0, rotate: -45, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, rotate: 45, scale: 0.8 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.16, ease: "easeOut" }}
                aria-hidden="true"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </Motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>
    </Motion.header>
  );
}
