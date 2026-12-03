import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navigation from "./components/layout/Navigation.jsx";
import CustomCursor from "./components/ui/CustomCursor.jsx";
import SplashScreen from "./components/ui/SplashScreen.jsx";
import Home from "./pages/Home.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import { profile } from "./data/profile.js";

const SPLASH_STORAGE_KEY = "portfolio-splash-shown";

function shouldShowSplash() {
  try {
    return window.sessionStorage.getItem(SPLASH_STORAGE_KEY) !== "true";
  } catch {
    return false;
  }
}

function NotFound() {
  return (
    <>
      <Navigation />
      <main className="not-found page-container">
        <p className="eyebrow">404 / PAGE NOT FOUND</p>
        <h1 className="display-heading">This page is off the canvas.</h1>
        <a className="text-link" href="/">
          Return to the portfolio <span aria-hidden="true">↗</span>
        </a>
      </main>
      <footer className="site-footer page-container">
        <span>{profile.shortName}</span>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </>
  );
}

export default function App() {
  const location = useLocation();
  const [showSplash, setShowSplash] = useState(shouldShowSplash);
  const [isHeroReady, setIsHeroReady] = useState(() => !showSplash);

  useEffect(() => {
    if (!location.hash) {
      if (location.pathname !== "/") window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const sectionId = location.hash.slice(1);
    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    });
  }, [location.hash, location.pathname]);

  const handleSplashComplete = () => {
    try {
      window.sessionStorage.setItem(SPLASH_STORAGE_KEY, "true");
    } catch {
      setShowSplash(false);
      return;
    }

    setShowSplash(false);
  };

  const handleHeroRevealStart = () => {
    setIsHeroReady(true);
  };

  return (
    <>
      <div
        className={showSplash ? "app-content-is-splashing" : undefined}
        aria-hidden={showSplash}
        inert={showSplash}
      >
        <Routes>
          <Route path="/" element={<Home isSplashComplete={isHeroReady} />} />
          <Route
            path="/projects/:slug"
            element={<ProjectDetail isSplashComplete={isHeroReady} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      {showSplash && (
        <SplashScreen
          onRevealStart={handleHeroRevealStart}
          onComplete={handleSplashComplete}
        />
      )}
      <CustomCursor />
    </>
  );
}
