import { useState } from "react";
import { motion } from "motion/react";
import SectionShell from "./Sectionshell";
import { SECTIONS, type SectionComponentProps } from "./Sectionregistry";
import LabPicker from "./LabPicker";

// ─── Font & colour constants ─────────────────────────────────────────────────
const MONO = "'JetBrains Mono', monospace";
const TEXT_PRIMARY = "#F5F8FF";
const TEXT_SECONDARY = "#8FA0C0";
const BORDER_COLOR = "rgba(255,255,255,0.1)";

// ─── Data ────────────────────────────────────────────────────────────────────
const SIGNALS = [
  {
    tag: "SIGNAL_01",
    title: "Apply & qualify",
    desc: "Tell us about your market, your background, and why this city needs a node. Reviewed weekly.",
  },
  {
    tag: "SIGNAL_02",
    title: "Certify as a lab coach",
    desc: "A 3‑week intensive on curriculum delivery, safety protocol, and the teaching philosophy behind every lab.",
  },
  {
    tag: "SIGNAL_03",
    title: "Launch in your market",
    desc: "Brand system, marketing playbook, and ops tooling hand off. Opening day runs on rails.",
  },
];

const INCLUDED = [
  { title: "Full curriculum", desc: "Every lesson, worksheet, and lab sequence, iterated on for years." },
  { title: "Coach certification", desc: "Structured onboarding so every coach delivers the same experience." },
  { title: "Brand system", desc: "Logo, signage, templates, and guidelines, ready to apply locally." },
  { title: "Marketing playbook", desc: "Launch campaigns, partnership scripts, enrollment funnels." },
  { title: "Ops & tooling", desc: "Scheduling, billing, and reporting, already built." },
  { title: "Ongoing support", desc: "A direct line to HQ for updates and new curriculum drops." },
];

// ─── Network diagram data ──────────────────────────────────────────────────
const HUB = { x: 500, y: 30 };
const NODES = [
  { x: 120, y: 190, value: "24", label: "ACTIVE NODES" },
  { x: 380, y: 190, value: "11", label: "REGIONS LIVE" },
  { x: 620, y: 190, value: "94%", label: "COACH RETENTION" },
  { x: 880, y: 190, value: "4.9", label: "SIGNAL RATING" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function curvePath(x: number, y: number) {
  const midX = (HUB.x + x) / 2;
  const midY = HUB.y + (y - HUB.y) * 0.55;
  return `M${HUB.x},${HUB.y} Q${midX},${midY} ${x},${y}`;
}

// Lightens a #RRGGBB hex color by mixing it toward white — used for any
// TEXT drawn in the accent color, so it stays legible on the dark
// background no matter how dark/muted the raw accent hex is.
function lightenForText(hex: string, amount = 0.55) {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const bigint = parseInt(full, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  const mix = (channel: number) => Math.round(channel + (255 - channel) * amount);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

// Converts a #RRGGBB hex string into an rgba() string so accent colours
// can safely be used with opacity against the dark background.
function hexToRgba(hex: string, alpha: number) {
  const clean = hex.replace("#", "");
  const bigint = parseInt(
    clean.length === 3
      ? clean.split("").map((c) => c + c).join("")
      : clean,
    16
  );
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// ─── Main Component ─────────────────────────────────────────────────────────
export default function Franchise({ onClose, onEnterLab }: SectionComponentProps) {
  const meta = SECTIONS.franchise;
  const accent = meta.accent || "#38BDF8";
  const accentText = lightenForText(accent, 0.55); // legible variant for text, vs. raw accent for borders/glows
  const [activeNode, setActiveNode] = useState<string | null>(null);

  // ─── The required background from NeuralPathwayInterface ────────────────
  const neuralBackground = "radial-gradient(circle, #101828 0%, #030509 70%)";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: -30 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        fontFamily: "Inter, system-ui, Avenir, Helvetica, Arial, sans-serif",
        color: "#F5F8FF",
      }}
    >
      <div className="fr-root" style={{ width: "100%", maxWidth: 760 }}>
        <SectionShell
          background={neuralBackground}   // ← the key change
          eyebrow="Region: Right Temporal — Pattern recognition, sensory interpretation"
          title="Franchise"
          accentColor={accent}
          onClose={onClose}
        >
          {/* ── subtle grid backdrop ── */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: 0.06,
              backgroundImage: `linear-gradient(${accent} 1px, transparent 1px), linear-gradient(90deg, ${accent} 1px, transparent 1px)`,
              backgroundSize: "34px 34px",
              maskImage: "radial-gradient(ellipse at 30% 0%, black, transparent 70%)",
            }}
          />

          {/* ── Header ── */}
          <div
            style={{
              fontFamily: MONO,
              fontSize: 11,
              letterSpacing: "0.18em",
              color: accentText,
              marginBottom: 10,
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontWeight: 600,
            }}
          >
            <span
              className="blink-dot"
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: accent,
                display: "inline-block",
                animation: "fr-blink 1.8s ease-in-out infinite",
              }}
            />
            NETWORK_EXPANSION // OPEN
          </div>

          <p style={{ fontSize: 17, lineHeight: 1.7, color: "#E2E8F0", maxWidth: 620, marginBottom: 36 }}>
            Every lab is a node on the same network. License the curriculum, the
            coach certification, and the brand system, and stand up a node in
            your own city — wired into everything we've already built.
          </p>

          {/* ── Network expansion diagram ── */}
          <div
            style={{
              position: "relative",
              width: "100%",
              marginBottom: 44,
              overflow: "hidden",
              border: `1px solid rgba(255,255,255,0.1)`,
              borderRadius: 26,
              background: "var(--glass-skin), rgba(10,14,24,0.65)",
              backdropFilter: "var(--glass-blur)",
              WebkitBackdropFilter: "var(--glass-blur)",
              boxShadow: "var(--clay-lift), var(--clay-mould)",
              padding: "24px 20px 0",
            }}
          >
            <svg viewBox="0 0 1000 220" style={{ width: "100%", height: "auto", display: "block" }}>
              {NODES.map((n) => (
                <path
                  key={n.label}
                  d={curvePath(n.x, n.y)}
                  fill="none"
                  stroke={accent}
                  strokeWidth={1.5}
                  opacity={0.35}
                />
              ))}
              {NODES.map((n, i) => (
                <circle key={`particle-${n.label}`} r={4} fill="#FFFFFF">
                  <animateMotion
                    dur={`${2.6 + i * 0.4}s`}
                    begin={`${i * 0.35}s`}
                    repeatCount="indefinite"
                    path={curvePath(n.x, n.y)}
                  />
                  <animate
                    attributeName="opacity"
                    values="0;1;0"
                    dur={`${2.6 + i * 0.4}s`}
                    begin={`${i * 0.35}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              ))}
              <circle
                cx={HUB.x}
                cy={HUB.y}
                r={16}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={1}
                opacity={0.3}
                style={{
                  animation: "fr-pulse 2.4s ease-in-out infinite",
                  transformOrigin: `${HUB.x}px ${HUB.y}px`,
                }}
              />
              <circle cx={HUB.x} cy={HUB.y} r={6} fill="#FFFFFF" />
            </svg>

            <div
              style={{
                fontFamily: MONO,
                fontSize: 10,
                letterSpacing: "0.14em",
               color: "#F5F8FF",
                textAlign: "center",
                marginTop: -4,
                marginBottom: 16,
                opacity: 0.8,
                fontWeight: 600,
              }}
            >
              SOURCE NODE — HQ
            </div>

            {/* Interactive nodes (stats cards) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                borderTop: `1px solid ${BORDER_COLOR}`,
              }}
            >
              {NODES.map((n, i) => {
                const isActive = activeNode === n.label;
                return (
                  <motion.div
                    key={n.label}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveNode(isActive ? null : n.label)}
                    style={{
                      padding: "16px 10px 18px",
                      textAlign: "center",
                      borderLeft: i > 0 ? `1px solid ${BORDER_COLOR}` : "none",
                      cursor: "pointer",
                      position: "relative",
                      background: isActive ? hexToRgba(accent, 0.08) : "transparent",
                      transition: "background 0.2s ease",
                    }}
                  >
                    {isActive && (
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: 0,
                          boxShadow: `inset 0 0 30px ${hexToRgba(accent, 0.19)}`,
                          pointerEvents: "none",
                        }}
                      />
                    )}
                    <div
                      style={{
                        fontFamily: MONO,
                        fontSize: 24,
                        fontWeight: 700,
                        color: isActive ? accentText : TEXT_PRIMARY,
                        marginBottom: 4,
                        transition: "color 0.2s ease",
                      }}
                    >
                      {n.value}
                    </div>
                    <div
                      style={{
                        fontFamily: MONO,
                        fontSize: 9.5,
                        letterSpacing: "0.1em",
                        color: isActive ? accentText : TEXT_SECONDARY,
                        fontWeight: 500,
                        transition: "color 0.2s ease",
                      }}
                    >
                      {n.label}
                    </div>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{
                          fontSize: 8,
                          color: accentText,
                          letterSpacing: "0.1em",
                          marginTop: 4,
                          fontWeight: 600,
                        }}
                      >
                        ◉ ACTIVE
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* ── Connection Sequence ── */}
          <div
            style={{
              fontFamily: MONO,
              fontSize: 11,
              letterSpacing: "0.14em",
              color: TEXT_SECONDARY,
              marginBottom: 14,
              fontWeight: 600,
            }}
          >
            CONNECTION SEQUENCE
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
              marginBottom: 44,
            }}
          >
            {SIGNALS.map((s) => (
              <motion.div
                key={s.tag}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                style={{
                  position: "relative",
                  padding: "22px 24px",
                  borderRadius: 22,
                  border: `1px solid rgba(255,255,255,0.1)`,
                  background: `radial-gradient(120% 90% at 0% 0%, color-mix(in srgb, ${accent} 18%, transparent), transparent 62%), var(--glass-skin), rgba(10,14,24,0.65)`,
                  backdropFilter: "var(--glass-blur)",
                  WebkitBackdropFilter: "var(--glass-blur)",
                  boxShadow: "var(--clay-lift), var(--clay-mould)",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO,
                    fontSize: 11,
                    color: accentText,
                    marginBottom: 12,
                    letterSpacing: "0.1em",
                    fontWeight: 600,
                  }}
                >
                  {s.tag}
                </div>
                <div style={{ fontSize: 16, fontWeight: 600, color: TEXT_PRIMARY, marginBottom: 8 }}>
                  {s.title}
                </div>
                <div style={{ fontSize: 13.5, lineHeight: 1.6, color: TEXT_SECONDARY }}>
                  {s.desc}
                </div>
              </motion.div>
            ))}
          </div>

          {/* ── What Transfers ── */}
          <div
            style={{
              position: "relative",
              border: `1px solid rgba(255,255,255,0.1)`,
              borderRadius: 24,
              background: "var(--glass-skin), rgba(10,14,24,0.65)",
              backdropFilter: "var(--glass-blur)",
              WebkitBackdropFilter: "var(--glass-blur)",
              boxShadow: "var(--clay-lift), var(--clay-mould)",
              padding: "22px 22px 4px",
              marginBottom: 44,
            }}
          >
            <div
              style={{
                fontFamily: MONO,
                fontSize: 11,
                letterSpacing: "0.14em",
                color: TEXT_SECONDARY,
                marginBottom: 6,
                fontWeight: 600,
              }}
            >
              WHAT TRANSFERS
            </div>
            <div style={{ borderTop: `1px solid ${BORDER_COLOR}`, marginTop: 10 }}>
              {INCLUDED.map((item, i) => (
                <div
                  key={item.title}
                  className="fr-row"
                  style={{
                    display: "flex",
                    gap: 18,
                    alignItems: "baseline",
                    padding: "16px 4px",
                    borderBottom: i < INCLUDED.length - 1 ? `1px solid ${BORDER_COLOR}` : "none",
                  }}
                >
                  <div
                    style={{
                      fontFamily: MONO,
                      fontSize: 11,
                      color: accentText,
                      fontWeight: 600,
                      width: 34,
                      flexShrink: 0,
                    }}
                  >
                    //{String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: TEXT_PRIMARY, marginBottom: 4 }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 13.5, lineHeight: 1.55, color: TEXT_SECONDARY }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Testimonial ── */}
          <div
            style={{
              position: "relative",
              padding: "22px 26px",
              borderRadius: 24,
              border: `1px solid rgba(255,255,255,0.12)`,
              background: `var(--glass-skin), rgba(12,18,36,0.4)`,
              backdropFilter: "var(--glass-blur)",
              WebkitBackdropFilter: "var(--glass-blur)",
              boxShadow: "var(--clay-lift), var(--clay-mould)",
              marginBottom: 40,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: MONO,
                fontSize: 10,
                letterSpacing: "0.12em",
                color: accentText,
                marginBottom: 14,
                fontWeight: 600,
              }}
            >
              <span
                className="blink-dot"
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: accent,
                  display: "inline-block",
                  animation: "fr-blink 1.6s ease-in-out infinite",
                }}
              />
              TRANSMISSION_RECEIVED — AUSTIN NODE
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "#F1F5F9", marginBottom: 14, fontStyle: "italic" }}>
              "The playbook was complete enough that we went from signed agreement
              to open doors in under ten weeks. HQ still checks the line monthly."
            </p>
            <div style={{ fontFamily: MONO, fontSize: 11, color: TEXT_SECONDARY, letterSpacing: "0.04em" }}>
              SOURCE: M. RODRIGUEZ // LAB OWNER, AUSTIN // NODE ACTIVE 14 MOS
            </div>
          </div>

          {/* ── Action Buttons ── */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", marginBottom: 36 }}>
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(255,255,255,0.4)" }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: "15px 30px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.85)",
                background: "linear-gradient(160deg, #FFFFFF 0%, #D8DEEE 100%)",
                boxShadow: "inset 0 2px 2px rgba(255,255,255,0.6), inset 0 -4px 8px rgba(0,0,0,0.08), 0 14px 30px -10px rgba(255,255,255,0.4)",
                color: "#020B24",
                fontFamily: MONO,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "transform 0.24s ease, box-shadow 0.24s ease",
              }}
            >
              Initiate franchise inquiry
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: "15px 26px",
                borderRadius: 999,
                border: `1px solid color-mix(in srgb, ${accent} 70%, transparent)`,
                background: `linear-gradient(160deg, color-mix(in srgb, ${accent} 34%, transparent) 0%, color-mix(in srgb, ${accent} 10%, transparent) 100%)`,
                boxShadow: `inset 0 2px 2px rgba(255,255,255,0.26), inset 0 -4px 8px rgba(0,0,0,0.3), 0 14px 30px -10px color-mix(in srgb, ${accent} 60%, transparent)`,
                color: "#F8FAFC",
                fontFamily: MONO,
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "transform 0.24s ease, box-shadow 0.24s ease",
              }}
            >
              Download network brief
            </motion.button>
          </div>

          <LabPicker onEnterLab={onEnterLab} title="Enter a lab" />
        </SectionShell>
      </div>
    </motion.div>
  );
}