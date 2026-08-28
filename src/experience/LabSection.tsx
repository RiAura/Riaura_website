import { motion } from "motion/react";
import type { CSSProperties } from "react";

interface LabSectionProps {
  lab: {
    name: string;
    desc: string;
    color: string;
  };
  onClose: () => void;
}

/**
 * A lab page. Styles live in styles/section.css and key off an `--accent`
 * custom property, so each lab is dressed in its own colour — the same one its
 * orb and pathway use in the 3D scene.
 */
export default function LabSection({ lab, onClose }: LabSectionProps) {
  return (
    <motion.div
      className="lab-modal"
      style={{ "--accent": lab.color } as CSSProperties}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32 }}
      onClick={onClose}
    >
      <div className="lab-modal__scrim" />

      <motion.div
        className="lab-modal__panel"
        initial={{ opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        // The scrim closes on click; the panel must not.
        onClick={(event) => event.stopPropagation()}
      >
        <div className="lab-modal__head">
          <span className="lab-modal__tag">
            <span className="lab-modal__tag-dot" />
            Lab
          </span>
        </div>

        <h2 className="lab-modal__title">{lab.name}</h2>
        <div className="lab-modal__rule" />
        <p className="lab-modal__desc">{lab.desc}</p>

        <div className="lab-modal__actions">
          <button className="lab-modal__btn lab-modal__btn--primary" onClick={onClose}>
            Continue
          </button>
          <button className="lab-modal__btn lab-modal__btn--ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
