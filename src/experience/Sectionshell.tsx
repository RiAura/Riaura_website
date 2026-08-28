import { motion } from "motion/react";
import { Brain, X } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import NeuralPlexus from "./components/NeuralPlexus";

interface SectionShellProps {
  eyebrow: string;
  title: string;
  accentColor: string;
  onClose: () => void;
  children: ReactNode;
  background?: string; // optional per-section override
}

/**
 * Chrome shared by every section page (Home, Programs, Company, Franchise,
 * Contact, About, Events). Styles live in styles/section.css and key off an
 * `--accent` custom property set here, so the page takes the colour of the nav
 * node that opened it.
 */
export default function SectionShell({
  eyebrow,
  title,
  accentColor,
  onClose,
  children,
  background,
}: SectionShellProps) {
  return (
    <motion.div
      className="sec"
      style={{ "--accent": accentColor, ...(background ? { background } : {}) } as CSSProperties}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <NeuralPlexus />
      <div className="sec__hairline" aria-hidden />
      <div className="sec__glow sec__glow--top" aria-hidden />
      <div className="sec__glow sec__glow--corner" aria-hidden />
      <div className="sec__grain" aria-hidden />

      <div className="sec__bar">
        <span className="sec__wordmark">
          <Brain size={16} strokeWidth={1.7} />
          RIAURA
        </span>
        <button className="sec__close" onClick={onClose} aria-label="Close section">
          <X size={13} strokeWidth={2.2} />
          Close
        </button>
      </div>

      <motion.div
        className="sec__body"
        initial={{ y: 18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 12, opacity: 0 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
      >
        <p className="sec__eyebrow">{eyebrow}</p>
        <h1 className="sec__title">{title}</h1>
        {children}
      </motion.div>
    </motion.div>
  );
}
