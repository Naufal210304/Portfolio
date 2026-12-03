import { ArrowDownToLine } from "lucide-react";
import { profile } from "../../data/profile.js";

export default function DownloadCV({ className = "" }) {
  if (!profile.cv) return null;

  return (
    <a
      className={`button button-secondary ${className}`.trim()}
      href={profile.cv}
      download="muhammad-naufal-mufid-cv.pdf"
    >
      Download CV <ArrowDownToLine size={16} aria-hidden="true" />
    </a>
  );
}
