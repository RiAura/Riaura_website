import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import NeuralPlexus from "./components/NeuralPlexus";

// ─── Data ──────────────────────────────────────────────────────────────────────
interface NeuronNode {
  id: string;
  label: string;
  color: string;
  position: { top: number; left: number };
  seed: number; // for dendrite variation
  description: string;
}

// Positions nudged to clear the title text and screen edges, and to sit
// symmetrically around the brain (which is centered at ~50%, 50%).
const NEURON_DATA: NeuronNode[] = [
  {
    id: "labs", label: "HI Labs", color: "#3FA8E0", position: { top: 19, left: 39 }, seed: 0,
    description: "Hands-on experiments and applied research spaces where ideas get tested against reality.",
  },
  {
    id: "courses", label: "HI Courses", color: "#3FE08A", position: { top: 22, left: 63 }, seed: 2.8,
    description: "Structured learning paths that build skills step by step, at your own pace.",
  },
  {
    id: "workshops", label: "HI Workshops", color: "#E0A93F", position: { top: 62, left: 38 }, seed: 3,
    description: "Live, guided sessions focused on practical skill-building with direct feedback.",
  },
  {
    id: "events", label: "HI Events", color: "#E0475C", position: { top: 62, left: 61 }, seed:3,
    description: "Community gatherings, talks, and showcases — where the network connects in person.",
  },
];

// ─── Organic soma shape (unchanged blob outline) ─────────────────────────────
const BLOB_PATH =
  "M100,18 C124,16 146,30 158,50 C172,66 182,88 176,110 " +
  "C182,132 170,154 150,166 C130,180 104,182 82,172 " +
  "C58,164 38,146 30,122 C20,100 26,74 42,56 " +
  "C56,38 78,20 100,18 Z";

interface DendritePath {
  d: string;
  width: number;
  opacity: number;
}
interface SynapseDot {
  x: number;
  y: number;
  r: number;
  opacity: number;
}

/**
 * Builds dendrite fibers that fan mostly toward `biasAngle` (the direction
 * of the brain, in radians, SVG/page coordinates where 0 = right, +y = down)
 * so each node visually "reaches into" the neural network rather than
 * spraying evenly in every direction. A handful of short secondary fibers
 * point elsewhere for a more organic, less symmetrical silhouette.
 */
function buildDendrites(seed: number, biasAngle: number): { paths: DendritePath[]; dots: SynapseDot[] } {
  const paths: DendritePath[] = [];
  const dots: SynapseDot[] = [];
  const rand = (n: number) => {
    const x = Math.sin(seed * 999 + n * 37.13) * 10000;
    return x - Math.floor(x);
  };

  // ── Primary fibers: reach toward the brain ──────────────────────────────
  const primaryCount = 6;
  for (let i = 0; i < primaryCount; i++) {
    const spread = (i / (primaryCount - 1) - 0.5) * (Math.PI * 0.62); // ±56°
    const angle = biasAngle + spread + (rand(i) - 0.5) * 0.12;
    const startR = 84 + rand(i + 10) * 8;
    const len = 70 + rand(i + 20) * 55;
    const bend = (rand(i + 30) - 0.5) * 0.5;

    const x1 = 100 + Math.cos(angle) * startR;
    const y1 = 100 + Math.sin(angle) * startR;
    const endR = startR + len;
    const midR = startR + len * 0.55;
    const midAngle = angle + bend * 0.5;
    const qx = 100 + Math.cos(midAngle) * midR;
    const qy = 100 + Math.sin(midAngle) * midR;
    const endAngle = angle + bend;
    const x2 = 100 + Math.cos(endAngle) * endR;
    const y2 = 100 + Math.sin(endAngle) * endR;

    paths.push({
      d: `M${x1.toFixed(1)},${y1.toFixed(1)} Q${qx.toFixed(1)},${qy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`,
      width: 2.6 - i * 0.05,
      opacity: 0.85 - Math.abs(spread) * 0.35,
    });
    dots.push({ x: x2, y: y2, r: 2.2, opacity: 0.9 });

    // one fork branching off the main fiber, roughly halfway along
    if (rand(i + 40) > 0.25) {
      const forkAngle = midAngle + (rand(i + 50) - 0.5) * 0.9;
      const forkLen = len * (0.35 + rand(i + 60) * 0.25);
      const fx2 = 100 + Math.cos(forkAngle) * (midR + forkLen);
      const fy2 = 100 + Math.sin(forkAngle) * (midR + forkLen);
      paths.push({
        d: `M${qx.toFixed(1)},${qy.toFixed(1)} L${fx2.toFixed(1)},${fy2.toFixed(1)}`,
        width: 1.2,
        opacity: 0.45,
      });
      dots.push({ x: fx2, y: fy2, r: 1.4, opacity: 0.6 });
    }
  }

  // ── Secondary fibers: short, scattered, for a fuller organic silhouette ──
  const secondaryCount = 3;
  for (let i = 0; i < secondaryCount; i++) {
    const angle = biasAngle + Math.PI + (rand(i + 70) - 0.5) * Math.PI * 0.9;
    const startR = 80 + rand(i + 80) * 6;
    const len = 26 + rand(i + 90) * 20;
    const x1 = 100 + Math.cos(angle) * startR;
    const y1 = 100 + Math.sin(angle) * startR;
    const x2 = 100 + Math.cos(angle) * (startR + len);
    const y2 = 100 + Math.sin(angle) * (startR + len);
    paths.push({
      d: `M${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)}`,
      width: 1.4,
      opacity: 0.4,
    });
  }

  return { paths, dots };
}


// ─── Icon components (unchanged) ─────────────────────────────────────────────
const BrainIcon = ({ color }: { color: string }) => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <path d="M12 21.5c-4.97 0-9-4.03-9-9s4.03-9 9-9 9 4.03 9 9-4.03 9-9 9zM12 17.5a1 1 0 100-2 1 1 0 000 2zM12 6.5a1 1 0 100-2 1 1 0 000 2zM6.5 12a1 1 0 10-2 0 1 1 0 000 2zM17.5 12a1 1 0 10-2 0 1 1 0 000 2z" />
  </svg>
);

const SynapseIcon = ({ color }: { color: string }) => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <path d="M7 6v12M17 6v12M12 4v16" />
    <path d="M10 9a2 2 0 10-4 0 2 2 0 004 0zM18 9a2 2 0 10-4 0 2 2 0 004 0zM14 15a2 2 0 10-4 0 2 2 0 004 0zM6 15a2 2 0 10-4 0 2 2 0 004 0zM22 15a2 2 0 10-4 0 2 2 0 004 0zM10 3a2 2 0 10-4 0 2 2 0 004 0zM18 3a2 2 0 10-4 0 2 2 0 004 0z" />
  </svg>
);

const NodeIcon = ({ color }: { color: string }) => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <path d="M12 2v20M2 12h20M12 12a3 3 0 100-6 3 3 0 000 6zM6 18a2 2 0 10-4 0 2 2 0 004 0zM18 18a2 2 0 10-4 0 2 2 0 004 0z" />
  </svg>
);

const ClipboardIcon = ({ color }: { color: string }) => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <path d="M9 12h6M9 16h6" />
    <rect x="5" y="4" width="14" height="17" rx="2" />
    <path d="M17 4V3a1 1 0 00-1-1H8a1 1 0 00-1 1v1" />
    <path d="M12 10.5l1.5 1.5M12 13.5L10.5 12" />
  </svg>
);

// ─── Main component ──────────────────────────────────────────────────────────
// This file is App.tsx's "./Programs" import (rendered as ProgramsSection via
// SECTION_COMPONENTS). It matches the SectionComponentProps shape App.tsx
// expects — onClose is required since App.tsx always supplies it when it
// mounts this as the active section overlay.
interface ProgramsSectionProps {
  onClose: () => void; // returns to the main App.tsx brain scene
  /**
   * Fired when a neuron button is clicked, with the node id
   * ("labs" | "courses" | "workshops" | "events"). Wire this to your
   * app's navigation — e.g. open another section overlay or enter a lab.
   * If omitted, clicking still opens the built-in info panel below.
   */
  onSelect?: (id: string) => void;
}

export default function ProgramsSection({ onClose, onSelect }: ProgramsSectionProps) {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const getIcon = (id: string, color: string) => {
    switch (id) {
      case "labs": return <BrainIcon color={color} />;
      case "courses": return <SynapseIcon color={color} />;
      case "workshops": return <NodeIcon color={color} />;
      case "events": return <ClipboardIcon color={color} />;
      default: return null;
    }
  };

  const handleNodeClick = (id: string) => {
    setActiveNode(id);
    onSelect?.(id);
  };

  const activeData = NEURON_DATA.find((n) => n.id === activeNode) ?? null;

  return (
    <>
      <style>{`
        @keyframes hiFloat {
          0%   { transform: translateY(0px); }
          50%  { transform: translateY(-14px); }
          100% { transform: translateY(0px); }
        }
        @keyframes hiPulseRing {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50%      { opacity: 0.75; transform: scale(1.06); }
        }
        @keyframes hiSomaGlow {
          0%, 100% { filter: brightness(1) drop-shadow(0 0 10px currentColor); }
          50%      { filter: brightness(1.18) drop-shadow(0 0 20px currentColor); }
        }
      `}</style>

      <div
        style={{
          // fixed + zIndex 60 so it actually covers the WebGL canvas (z-index 1).
          // It was position:relative with no z-index, so the brain scene rendered
          // straight through the gap between this background and the bubbles.
          position: "fixed",
          inset: 0,
          zIndex: 60,
          background: "radial-gradient(circle, #101828 0%, #030509 72%)",
          color: "#F5F8FF",
          fontFamily: "Inter, system-ui, Avenir, Helvetica, Arial, sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Shared neural-web backdrop — same on every subpage */}
        <NeuralPlexus />

        {/* Back Button — top-left, returns to the main brain scene */}
        <button onClick={() => onClose()} className="rb-back-btn">
          ← Back
        </button>

        {/* Neuron buttons */}
        {NEURON_DATA.map((node, idx) => {
          const dx = 50 - node.position.left;
          const dy = 50 - node.position.top;
          const biasAngle = Math.atan2(dy, dx);
          const { paths, dots } = buildDendrites(node.seed, biasAngle);
          const buttonSize = 150; // px — the visible soma; dendrites extend beyond via overflow
          const isActive = hoveredNode === node.id || activeNode === node.id;

          return (
            <div
              key={node.id}
              onClick={() => handleNodeClick(node.id)}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{
                position: "absolute",
                top: `${node.position.top}%`,
                left: `${node.position.left}%`,
                width: buttonSize,
                height: buttonSize,
                marginTop: -buttonSize / 2,
                marginLeft: -buttonSize / 2,
                cursor: "pointer",
                zIndex: 2,
                pointerEvents: "auto",
                color: node.color,
                animation: `hiFloat ${6 + idx * 0.6}s ease-in-out infinite`,
                animationDelay: `${idx * 0.4}s`,
                transition: "transform 0.25s ease",
                transform: isActive ? "scale(1.06)" : "scale(1)",
              }}
            >
              <div style={{ position: "relative", width: "100%", height: "100%" }}>
                {/* Pulsing outer ring — reinforces the "active neuron" feel */}
                <div
                  style={{
                    position: "absolute",
                    inset: "-14%",
                    borderRadius: "50%",
                    border: `1px solid ${node.color}`,
                    animation: `hiPulseRing ${4 + idx * 0.4}s ease-in-out infinite`,
                    animationDelay: `${idx * 0.3}s`,
                    pointerEvents: "none",
                  }}
                />

                {/* SVG containing dendrites + soma blob */}
                <svg viewBox="0 0 200 200" width="100%" height="100%" style={{ overflow: "visible" }}>
                  <defs>
                    <radialGradient id={`soma-grad-${node.id}`} cx="35%" cy="30%" r="72%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                      <stop offset="32%" stopColor={node.color} stopOpacity="1" />
                      <stop offset="72%" stopColor={node.color} stopOpacity="0.88" />
                      <stop offset="100%" stopColor={node.color} stopOpacity="0.35" />
                    </radialGradient>
                    <filter id={`fiber-glow-${node.id}`} x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="0.6" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* dendrite fibers reaching toward the brain */}
                  <g stroke={node.color} strokeLinecap="round" fill="none" filter={`url(#fiber-glow-${node.id})`}>
                    {paths.map((p, i) => (
                      <path key={i} d={p.d} strokeWidth={p.width} opacity={p.opacity} />
                    ))}
                  </g>

                  {/* synapse terminal dots */}
                  <g fill={node.color}>
                    {dots.map((d, i) => (
                      <circle key={i} cx={d.x} cy={d.y} r={d.r} opacity={d.opacity} />
                    ))}
                  </g>

                  {/* soma blob */}
                  <path
                    d={BLOB_PATH}
                    fill={`url(#soma-grad-${node.id})`}
                    stroke={node.color}
                    strokeWidth={2}
                    style={{ animation: `hiSomaGlow ${4.5 + idx * 0.5}s ease-in-out infinite`, animationDelay: `${idx * 0.3}s` }}
                  />
                </svg>

                {/* Overlay content: icon + label */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    pointerEvents: "none",
                    padding: "0 20%",
                    textAlign: "center",
                  }}
                >
                  <div style={{ marginBottom: 4, zIndex: 2 }}>
                    {getIcon(node.id, node.color)}
                  </div>
                  <span
                    style={{
                      fontFamily: "'Fraunces', Georgia, serif",
                      fontWeight: 700,
                      fontSize: "clamp(11px, 1.1vw, 15px)",
                      letterSpacing: "0.03em",
                      textTransform: "uppercase",
                      color: "#F5F8FF",
                      textShadow: "0 1px 3px rgba(0,0,0,0.5)",
                      lineHeight: 1.25,
                      zIndex: 2,
                    }}
                  >
                    {node.label}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Info panel — opens when a neuron button is clicked */}
        <AnimatePresence>
          {activeData && (
            <motion.div
              key={activeData.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              style={{
                position: "absolute",
                bottom: "6vh",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 20,
                width: "min(90vw, 480px)",
                padding: "22px 28px",
                borderRadius: 24,
                background: `radial-gradient(130% 90% at 50% 0%, color-mix(in srgb, ${activeData.color} 16%, transparent) 0%, transparent 62%), var(--glass-skin), rgba(8,14,28,0.68)`,
                border: `1px solid color-mix(in srgb, ${activeData.color} 45%, transparent)`,
                boxShadow: `0 30px 70px -18px rgba(0,0,0,0.9), 0 0 44px -14px color-mix(in srgb, ${activeData.color} 60%, transparent), var(--clay-mould)`,
                backdropFilter: "var(--glass-blur, blur(20px) saturate(160%))",
                WebkitBackdropFilter: "var(--glass-blur, blur(20px) saturate(160%))",
              }}
            >
              
              <button
                onClick={() => setActiveNode(null)}
                style={{
                  position: "absolute",
                  top: 10,
                  right: 14,
                  background: "none",
                  border: "none",
                  color: "rgba(255,255,255,0.6)",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                  lineHeight: 1,
                }}
                aria-label="Close"
              >
                
              </button>
              <h3
                style={{
                  margin: 0,
                  marginBottom: 6,
                  color: activeData.color,
                  fontSize: "1.15rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                {activeData.label}
              </h3>
              <p style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.5, color: "rgba(255,255,255,0.85)" }}>
                {activeData.description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}