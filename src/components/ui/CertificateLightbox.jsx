import { useEffect, useRef } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useReducedMotion,
} from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function CertificateLightbox({
  certificates,
  activeIndex,
  onClose,
  onChange,
}) {
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const isOpen = activeIndex !== null;
  const certificate = isOpen ? certificates[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus();
  }, [isOpen, activeIndex]);

  const handleKeyDown = (event) => {
    if (event.key === "Escape") onClose();
    if (event.key === "ArrowRight") {
      onChange((activeIndex + 1) % certificates.length);
    }
    if (event.key === "ArrowLeft") {
      onChange((activeIndex - 1 + certificates.length) % certificates.length);
    }
    if (event.key === "Tab") {
      const buttons = event.currentTarget.querySelectorAll("button");
      const firstButton = buttons[0];
      const lastButton = buttons[buttons.length - 1];

      if (event.shiftKey && document.activeElement === firstButton) {
        event.preventDefault();
        lastButton.focus();
      } else if (!event.shiftKey && document.activeElement === lastButton) {
        event.preventDefault();
        firstButton.focus();
      }
    }
  };

  return (
    <AnimatePresence>
      {certificate && (
        <Motion.div
          className="lightbox-backdrop"
          role="presentation"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <Motion.div
            className="lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`${certificate.title} certificate`}
            tabIndex={-1}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onKeyDown={handleKeyDown}
          >
            <div className="lightbox-toolbar">
              <p>
                {certificate.issuer} <span>·</span> {certificate.year}
              </p>
              <button
                ref={closeButtonRef}
                className="icon-button lightbox-close"
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
              >
                <X size={20} />
              </button>
            </div>
            <div className="lightbox-image-wrap">
              <img src={certificate.image} alt={certificate.alt} />
            </div>
            <div className="lightbox-caption">
              <h2>{certificate.title}</h2>
              <div className="lightbox-controls">
                <button
                  className="icon-button"
                  type="button"
                  onClick={() =>
                    onChange((activeIndex - 1 + certificates.length) % certificates.length)
                  }
                  aria-label="Previous certificate"
                >
                  <ChevronLeft size={20} />
                </button>
                <span>
                  {activeIndex + 1} / {certificates.length}
                </span>
                <button
                  className="icon-button"
                  type="button"
                  onClick={() => onChange((activeIndex + 1) % certificates.length)}
                  aria-label="Next certificate"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
