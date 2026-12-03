import { useEffect, useRef } from "react";

const FINE_POINTER_QUERY = "(pointer: fine) and (hover: hover)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const TEXT_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"]';

function isSupported() {
  return (
    window.matchMedia(FINE_POINTER_QUERY).matches &&
    !window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const root = document.documentElement;
    if (!dot || !ring || !isSupported()) return undefined;

    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;
    let animationFrame = 0;
    let hasPointer = false;

    const updateInteractiveState = (target) => {
      const element = target instanceof Element ? target : null;
      const input = element?.closest(TEXT_INPUT_SELECTOR);
      const disabled = element?.closest(":disabled, [aria-disabled='true']");
      const interactive = element?.closest("a, button, [role='button']");
      const viewable = element?.closest(".project-card, .certificate-image-button");

      root.classList.toggle("cursor-native", Boolean(input));
      ring.classList.toggle("is-interactive", Boolean(interactive && !disabled && !input));
      ring.classList.toggle("is-view", Boolean(viewable && !disabled && !input));
      ring.classList.toggle("is-disabled", Boolean(disabled));
    };

    const animateRing = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      if (Math.abs(targetX - ringX) + Math.abs(targetY - ringY) > 0.5) {
        animationFrame = window.requestAnimationFrame(animateRing);
      } else {
        animationFrame = 0;
      }
    };

    const handlePointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      ring.classList.add("is-visible");
      ring.classList.remove("is-hidden");
      dot.classList.add("is-visible");
      updateInteractiveState(event.target);

      if (!hasPointer) {
        ringX = targetX;
        ringY = targetY;
        hasPointer = true;
      }

      if (!animationFrame) animationFrame = window.requestAnimationFrame(animateRing);
    };

    const handlePointerOut = (event) => {
      if (event.relatedTarget) return;
      ring.classList.add("is-hidden");
      dot.classList.remove("is-visible");
      root.classList.remove("cursor-native");
      ring.classList.remove("is-interactive", "is-view", "is-disabled");
    };

    const handlePointerDown = () => ring.classList.add("is-pressed");
    const handlePointerUp = () => ring.classList.remove("is-pressed");

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerout", handlePointerOut);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("pointerup", handlePointerUp);
    root.classList.add("has-custom-cursor");

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerout", handlePointerOut);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointerup", handlePointerUp);
      root.classList.remove("has-custom-cursor", "cursor-native");
      ring.classList.remove("is-interactive", "is-view", "is-hidden", "is-visible", "is-disabled");
      dot.classList.remove("is-visible");
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      <span ref={ringRef} className="custom-cursor custom-cursor-ring" aria-hidden="true" />
      <span ref={dotRef} className="custom-cursor custom-cursor-dot" aria-hidden="true" />
    </>
  );
}
