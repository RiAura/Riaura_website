import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import NeuralPlexus from "./components/NeuralPlexus";

// ─── Data ──────────────────────────────────────────────────────────────────────
interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  format: "In-person" | "Virtual" | "Hybrid";
  description: string;
  featured?: boolean;
}

const EVENTS: EventItem[] = [
  {
    id: "ev-1",
    title: "Neural Foundations Showcase",
    date: "Aug 14, 2026",
    time: "6:00 PM",
    location: "Main Campus, Hall A",
    format: "In-person",
    description: "A live walkthrough of the latest lab breakthroughs, open to the public with Q&A afterward.",
    featured: true,
  },
  {
    id: "ev-2",
    title: "Focus Lab Open House",
    date: "Aug 22, 2026",
    time: "10:00 AM",
    location: "Online",
    format: "Virtual",
    description: "Drop into a live session and see how the Focus Lab's attention-training protocol actually works.",
  },
  {
    id: "ev-3",
    title: "Leadership & Vulnerability Panel",
    date: "Sep 3, 2026",
    time: "5:30 PM",
    location: "Innovation Center + Stream",
    format: "Hybrid",
    description: "A panel discussion on calibrated openness as a leadership tool, with audience Q&A both on-site and online.",
  },
  {
    id: "ev-4",
    title: "Community Recovery Workshop",
    date: "Sep 18, 2026",
    time: "9:00 AM",
    location: "Wellness Pavilion",
    format: "In-person",
    description: "A hands-on session on systematic renewal practices — come ready to participate, not just watch.",
  },
];

const FORMAT_COLORS: Record<EventItem["format"], string> = {
  "In-person": "#E0475C",
  Virtual: "#3FA8E0",
  Hybrid: "#E0A93F",
};

const FILTERS: Array<EventItem["format"] | "All"> = ["All", "In-person", "Virtual", "Hybrid"];

// ─── Icons ────────────────────────────────────────────────────────────────────
const CalendarIcon = ({ color }: { color: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6">
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
  </svg>
);

const PinIcon = ({ color }: { color: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6">
    <path d="M12 21s-7-6.1-7-11.5A7 7 0 0119 9.5C19 14.9 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.3" />
  </svg>
);

const SparkIcon = ({ color }: { color: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={color}>
    <path d="M12 2l1.8 5.6L19 9l-5.2 1.4L12 16l-1.8-5.6L5 9l5.2-1.4L12 2z" />
  </svg>
);

// ─── Ambient glow blobs (pure CSS, echoes the app's neuron palette) ──────────
function AmbientGlow() {
  return (
    <>
      <style>{`
        @keyframes glowDrift1 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-30px) scale(1.12); } }
        @keyframes glowDrift2 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-50px,25px) scale(1.08); } }
        @keyframes glowDrift3 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(25px,40px) scale(1.15); } }
      `}</style>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
        <div style={{
          position: "absolute", top: "-10%", left: "8%", width: 420, height: 420, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(224,71,92,0.28) 0%, transparent 70%)",
          filter: "blur(10px)", animation: "glowDrift1 14s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", top: "40%", right: "5%", width: 380, height: 380, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(63,168,224,0.22) 0%, transparent 70%)",
          filter: "blur(10px)", animation: "glowDrift2 18s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", bottom: "-5%", left: "35%", width: 340, height: 340, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(224,169,63,0.2) 0%, transparent 70%)",
          filter: "blur(10px)", animation: "glowDrift3 16s ease-in-out infinite",
        }} />
      </div>
    </>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
interface EventsSectionProps {
  onClose: () => void;
}

export default function EventsSection({ onClose }: EventsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const featured = EVENTS.find((e) => e.featured) ?? EVENTS[0];
  const rest = useMemo(
    () => EVENTS.filter((e) => e.id !== featured.id && (filter === "All" || e.format === filter)),
    [filter, featured.id],
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 60,
        background: "radial-gradient(circle, #101828 0%, #030509 70%)",
        color: "#F5F8FF",
        fontFamily: "Inter, system-ui, Avenir, Helvetica, Arial, sans-serif",
        overflowY: "auto",
      }}
    >
      {/* Shared neural-web backdrop — same on every subpage */}
      <NeuralPlexus />
      <AmbientGlow />

      <button onClick={onClose} className="rb-back-btn">
        ← Back
      </button>

      <div style={{ position: "relative", zIndex: 1, padding: "13vh 6vw 6vh", maxWidth: 1000, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
              fontWeight: 900,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              background: "linear-gradient(90deg, #ffffff 0%, #E0475C 55%, #ffb3bd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 26px rgba(224,71,92,0.35))",
            }}
          >
            HI Events
          </h1>
          <p style={{ marginTop: 10, fontSize: "1.02rem", opacity: 0.75, letterSpacing: "0.02em", maxWidth: 560 }}>
            Where the network connects in person — talks, showcases, and hands-on sessions across every lab.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          style={{
            marginTop: 36,
            borderRadius: 26,
            padding: "30px 34px",
            position: "relative",
            overflow: "hidden",
            background: `radial-gradient(130% 90% at 0% 0%, ${FORMAT_COLORS[featured.format]}2e 0%, transparent 62%), var(--glass-skin), rgba(12,18,36,0.5)`,
            border: `1px solid ${FORMAT_COLORS[featured.format]}66`,
            backdropFilter: "var(--glass-blur)",
            WebkitBackdropFilter: "var(--glass-blur)",
            boxShadow: `var(--clay-lift), var(--clay-mould), 0 0 50px -16px ${FORMAT_COLORS[featured.format]}55`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <SparkIcon color={FORMAT_COLORS[featured.format]} />
            <span
              style={{
                fontSize: "0.72rem",
                fontWeight: 800,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: FORMAT_COLORS[featured.format],
              }}
            >
              Featured Event
            </span>
          </div>

          <h2 style={{ margin: 0, fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800 }}>{featured.title}</h2>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 14, fontSize: "0.92rem", opacity: 0.9 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <CalendarIcon color={FORMAT_COLORS[featured.format]} />
              <span>{featured.date} · {featured.time}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <PinIcon color={FORMAT_COLORS[featured.format]} />
              <span>{featured.location}</span>
            </div>
          </div>

          <p style={{ marginTop: 16, marginBottom: 22, fontSize: "0.98rem", lineHeight: 1.6, opacity: 0.88, maxWidth: 620 }}>
            {featured.description}
          </p>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: "12px 28px",
              borderRadius: 999,
              border: `1px solid ${FORMAT_COLORS[featured.format]}`,
              background: `linear-gradient(160deg, ${FORMAT_COLORS[featured.format]} 0%, ${FORMAT_COLORS[featured.format]}cc 100%)`,
              color: "#0A0E18",
              fontSize: "0.85rem",
              /* kept dark: sits on solid accent-colored button background */
              fontWeight: 800,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
              boxShadow: `inset 0 2px 2px rgba(255,255,255,0.4), inset 0 -4px 8px rgba(0,0,0,0.15), 0 14px 30px -10px ${FORMAT_COLORS[featured.format]}77`,
            }}
          >
            Reserve Your Spot
          </motion.button>
        </motion.div>

        <div style={{ display: "flex", gap: 10, marginTop: 40, marginBottom: 20, flexWrap: "wrap" }}>
          {FILTERS.map((f) => {
            const active = filter === f;
            const chipColor = f === "All" ? "#5aebff" : FORMAT_COLORS[f];
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "9px 19px",
                  borderRadius: 999,
                  border: `1px solid ${active ? chipColor : "rgba(255,255,255,0.1)"}`,
                  background: active
                    ? `linear-gradient(160deg, ${chipColor}33 0%, ${chipColor}12 100%)`
                    : "rgba(255,255,255,0.05)",
                  color: active ? "#F5F8FF" : "#8FA0C0",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  boxShadow: active
                    ? `0 8px 20px -8px ${chipColor}55`
                    : "0 4px 12px rgba(0,0,0,0.2)",
                }}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <AnimatePresence mode="popLayout">
            {rest.map((ev, idx) => {
              const color = FORMAT_COLORS[ev.format];
              const isOpen = expandedId === ev.id;

              return (
                <motion.div
                  key={ev.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  onClick={() => setExpandedId(isOpen ? null : ev.id)}
                  whileHover={{ scale: 1.015, borderColor: color }}
                  style={{
                    cursor: "pointer",
                    borderRadius: 20,
                    padding: "20px 24px",
                    background: isOpen
                      ? `radial-gradient(130% 90% at 0% 0%, ${color}18 0%, transparent 62%), var(--glass-skin), rgba(10,14,24,0.65)`
                      : "var(--glass-skin), rgba(255,255,255,0.04)",
                    border: `1px solid ${isOpen ? color : "rgba(255,255,255,0.1)"}`,
                    backdropFilter: "blur(16px) saturate(150%)",
                    WebkitBackdropFilter: "blur(16px) saturate(150%)",
                    boxShadow: isOpen
                      ? `var(--clay-lift), 0 0 28px -10px ${color}44`
                      : "0 14px 34px rgba(0,0,0,0.25)",
                    transition: "background 0.25s ease, box-shadow 0.25s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
                    <div style={{ flex: "1 1 260px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                        <span style={{ width: 8, height: 8, borderRadius: "50%", background: color, boxShadow: `0 0 8px ${color}` }} />
                        <span
                          style={{
                            fontSize: "0.68rem",
                            fontWeight: 700,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            color,
                          }}
                        >
                          {ev.format}
                        </span>
                      </div>
                      <h3 style={{ margin: 0, fontSize: "1.18rem", fontWeight: 700 }}>{ev.title}</h3>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: "0.85rem", opacity: 0.85, flex: "0 0 auto" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <CalendarIcon color={color} />
                        <span>{ev.date} · {ev.time}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <PinIcon color={color} />
                        <span>{ev.location}</span>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: "hidden" }}
                      >
                        <p style={{ marginTop: 14, marginBottom: 10, fontSize: "0.92rem", lineHeight: 1.55, opacity: 0.85 }}>
                          {ev.description}
                        </p>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            padding: "9px 20px",
                            borderRadius: 999,
                            border: `1px solid color-mix(in srgb, ${color} 70%, transparent)`,
                            background: `linear-gradient(160deg, color-mix(in srgb, ${color} 34%, transparent) 0%, color-mix(in srgb, ${color} 10%, transparent) 100%)`,
                            boxShadow: `inset 0 2px 2px rgba(255,255,255,0.26), inset 0 -3px 6px rgba(0,0,0,0.28), 0 10px 22px -10px color-mix(in srgb, ${color} 60%, transparent)`,
                            color: "#fff",
                            fontSize: "0.8rem",
                            fontWeight: 700,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            cursor: "pointer",
                          }}
                        >
                          RSVP
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {rest.length === 0 && (
            <p style={{ opacity: 0.5, fontSize: "0.9rem", padding: "20px 0" }}>
              No {filter.toLowerCase()} events scheduled right now — check back soon.
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}