import { motion } from "motion/react";
import type { BrainPartSection, SectionId } from "./Sectionregistry";

interface BrainPartDialogProps {
  brainPart: BrainPartSection;
  onOpenSection: (sectionId: SectionId) => void;
  onClose: () => void;
}

export default function BrainPartDialog({ brainPart, onOpenSection, onClose }: BrainPartDialogProps) {
  return (
    <motion.div
      className="absolute inset-0"
      style={{ zIndex: 31 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(2, 6, 23, 0.48)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        onClick={(event) => event.stopPropagation()}
        style={{
          position: "absolute",
          right: "4vw",
          bottom: "8vh",
          width: "min(360px, 88vw)",
          borderRadius: "26px",
          border: `1px solid color-mix(in srgb, ${brainPart.color} 38%, transparent)`,
          background: `radial-gradient(130% 90% at 0% 0%, color-mix(in srgb, ${brainPart.color} 16%, transparent) 0%, transparent 62%), var(--glass-skin), rgba(12, 12, 14, 0.72)`,
          backdropFilter: "var(--glass-blur, blur(20px) saturate(160%))",
          WebkitBackdropFilter: "var(--glass-blur, blur(20px) saturate(160%))",
          boxShadow: `0 34px 80px -20px rgba(0,0,0,0.9), 0 0 50px -18px color-mix(in srgb, ${brainPart.color} 55%, transparent), var(--clay-mould)`,
          padding: "24px",
          color: "white",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <div>
            <p style={{ margin: 0, fontSize: "0.6rem", letterSpacing: "0.24em", textTransform: "uppercase", color: "rgba(169,180,199,0.6)" }}>
              Brain Part
            </p>
            <h2 style={{ margin: "8px 0 0", fontSize: "1.05rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              {brainPart.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(255,255,255,0.05)",
              boxShadow: "inset 0 1px 1px rgba(255,255,255,0.24), inset 0 -3px 6px rgba(0,0,0,0.3)",
              color: "white",
              borderRadius: "999px",
              padding: "8px 12px",
              cursor: "pointer",
              fontSize: "0.62rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              transition: "transform 0.24s ease, box-shadow 0.24s ease",
            }}
          >
            Close
          </button>
        </div>

        <p style={{ margin: "16px 0 0", lineHeight: 1.7, color: "#A9B4C7", fontSize: "0.9rem" }}>
          {brainPart.desc}
        </p>

        <button
          onClick={() => onOpenSection(brainPart.sectionId)}
          style={{
            marginTop: "18px",
            width: "100%",
            border: `1px solid color-mix(in srgb, ${brainPart.color} 70%, transparent)`,
            background: `linear-gradient(160deg, color-mix(in srgb, ${brainPart.color} 40%, transparent) 0%, color-mix(in srgb, ${brainPart.color} 14%, transparent) 100%)`,
            boxShadow: `inset 0 2px 2px rgba(255,255,255,0.3), inset 0 -4px 8px rgba(0,0,0,0.3), 0 14px 30px -10px color-mix(in srgb, ${brainPart.color} 70%, transparent)`,
            color: "white",
            borderRadius: "999px",
            padding: "12px 16px",
            cursor: "pointer",
            fontSize: "0.74rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontWeight: 700,
            transition: "transform 0.24s ease, box-shadow 0.24s ease",
          }}
        >
          {brainPart.ctaLabel}
        </button>
      </motion.div>
    </motion.div>
  );
}
