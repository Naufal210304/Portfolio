import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { profile } from "../../data/profile.js";

const COMPLETION_DELAY = 1500;
const REDUCED_MOTION_COMPLETION_DELAY = 250;
const STATUS_TRANSITION = 0.3;
const CONTENT_EXIT_TRANSITION = 0.45;
const SPLIT_TRANSITION = 1.55;
const CINEMATIC_EASE = [0.76, 0, 0.24, 1];

function SplashArtwork({ progress, ready, shouldReduceMotion, onReadyStatusComplete }) {
  return (
    <>
      <div className="splash-content">
        <Motion.span
          className="splash-monogram"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
          aria-hidden="true"
        >
          {profile.shortName}
        </Motion.span>
        <p className="splash-name">{profile.name}</p>
        <p className="eyebrow splash-label">DIGITAL PORTFOLIO</p>
        <div className="splash-message-slot">
          <AnimatePresence initial={false} mode="sync">
            <Motion.p
              key={ready ? "ready" : "loading"}
              className="splash-message"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{
                duration: shouldReduceMotion ? 0.15 : STATUS_TRANSITION,
                ease: "easeOut",
              }}
              onAnimationComplete={onReadyStatusComplete}
            >
              {ready ? "Experience ready." : "Preparing the experience…"}
            </Motion.p>
          </AnimatePresence>
        </div>
        <div className="splash-progress-meta">
          <span className="eyebrow">INITIAL RESOURCES</span>
          <span className="splash-percentage">{progress}%</span>
        </div>
        <div
          className="splash-progress-track"
          role="progressbar"
          aria-label="Initial website resource readiness"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <Motion.span
            className="splash-progress-value"
            initial={false}
            animate={{ scaleX: progress / 100 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: "easeOut" }}
          />
        </div>
      </div>
      <span className="splash-decoration" aria-hidden="true">NM / 01</span>
    </>
  );
}

function waitForEvent(target, eventName, timeoutMs) {
  if (
    (eventName === "DOMContentLoaded" && document.readyState !== "loading") ||
    (eventName === "load" && document.readyState === "complete")
  ) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    let timeoutId;
    const finish = () => {
      window.clearTimeout(timeoutId);
      target.removeEventListener(eventName, finish);
      resolve();
    };

    target.addEventListener(eventName, finish, { once: true });
    timeoutId = window.setTimeout(finish, timeoutMs);
  });
}

function waitForFonts() {
  if (!document.fonts?.ready) return Promise.resolve();

  return new Promise((resolve) => {
    const timeoutId = window.setTimeout(resolve, 3000);
    document.fonts.ready.then(
      () => {
        window.clearTimeout(timeoutId);
        resolve();
      },
      () => {
        window.clearTimeout(timeoutId);
        resolve();
      },
    );
  });
}

function waitForApplicationPaint() {
  return new Promise((resolve) => {
    window.requestAnimationFrame(() => window.requestAnimationFrame(resolve));
  });
}

export default function SplashScreen({ onRevealStart, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [appreciationComplete, setAppreciationComplete] = useState(false);
  const [curtainOpening, setCurtainOpening] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const completionTimerRef = useRef(null);
  const readySplitPanelsRef = useRef(new Set());
  const curtainStartedRef = useRef(false);
  const primaryExitCompleteRef = useRef(false);
  const completedCurtainPanelsRef = useRef(new Set());
  const completedRef = useRef(false);
  const ready = progress >= 100;

  useEffect(() => {
    let cancelled = false;
    let completedWeight = 0;
    const readinessChecks = [
      [20, waitForEvent(document, "DOMContentLoaded", 3000)],
      [25, waitForEvent(window, "load", 5000)],
      [30, waitForFonts()],
      [25, waitForApplicationPaint()],
    ];

    readinessChecks.forEach(([weight, readiness]) => {
      readiness.then(() => {
        if (cancelled) return;
        completedWeight += weight;
        setProgress(Math.min(completedWeight, 100));
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => () => {
    if (completionTimerRef.current !== null) {
      window.clearTimeout(completionTimerRef.current);
    }
  }, []);

  const handleReadyStatusComplete = () => {
    if (!ready || completionTimerRef.current !== null || completedRef.current) return;
    completionTimerRef.current = window.setTimeout(() => {
      completionTimerRef.current = null;
      setAppreciationComplete(true);
    }, shouldReduceMotion ? REDUCED_MOTION_COMPLETION_DELAY : COMPLETION_DELAY);
  };

  const startCurtainIfReady = () => {
    if (
      curtainStartedRef.current ||
      !primaryExitCompleteRef.current ||
      readySplitPanelsRef.current.size < 2
    ) {
      return;
    }

    curtainStartedRef.current = true;
    onRevealStart();
    setCurtainOpening(true);
  };

  const handleContentExitComplete = () => {
    if (!appreciationComplete || primaryExitCompleteRef.current) return;
    primaryExitCompleteRef.current = true;
    startCurtainIfReady();
  };

  const handleSplitArtworkComplete = (panel) => {
    if (!appreciationComplete || curtainOpening) return;
    readySplitPanelsRef.current.add(panel);
    startCurtainIfReady();
  };

  const handleCurtainPanelComplete = (panel) => {
    if (!curtainOpening || completedRef.current) return;
    completedCurtainPanelsRef.current.add(panel);
    if (completedCurtainPanelsRef.current.size < 2) return;
    completedRef.current = true;
    onComplete();
  };

  return (
    <div
      className={`atelier-splash${curtainOpening ? " is-opening" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={ready ? "Experience ready." : `Loading portfolio, ${progress}% complete`}
    >
      <Motion.div
        className="splash-primary-layer"
        initial={false}
        animate={{ opacity: appreciationComplete ? 0 : 1 }}
        transition={{
          duration: shouldReduceMotion ? 0.15 : CONTENT_EXIT_TRANSITION,
          ease: "easeOut",
        }}
        onAnimationComplete={handleContentExitComplete}
      >
        <SplashArtwork
          progress={progress}
          ready={ready}
          shouldReduceMotion={shouldReduceMotion}
          onReadyStatusComplete={handleReadyStatusComplete}
        />
      </Motion.div>
      {["top", "bottom"].map((panel) => (
        <Motion.div
          key={panel}
          className={`splash-split-layer splash-split-layer-${panel}`}
          initial={false}
          animate={{
            opacity: appreciationComplete && (!curtainOpening || !shouldReduceMotion) ? 1 : 0,
            y: !curtainOpening || shouldReduceMotion
              ? "0%"
              : panel === "top"
                ? "-100%"
                : "100%",
          }}
          transition={{
            opacity: {
              duration: shouldReduceMotion ? 0.15 : CONTENT_EXIT_TRANSITION,
              ease: "easeOut",
            },
            y: {
              duration: shouldReduceMotion ? 0 : SPLIT_TRANSITION,
              ease: CINEMATIC_EASE,
            },
          }}
          onAnimationComplete={() => (
            curtainOpening
              ? handleCurtainPanelComplete(panel)
              : handleSplitArtworkComplete(panel)
          )}
          aria-hidden="true"
        >
          <SplashArtwork
            progress={progress}
            ready={ready}
            shouldReduceMotion={shouldReduceMotion}
          />
        </Motion.div>
      ))}
    </div>
  );
}
