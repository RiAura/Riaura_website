import SectionShell from "./Sectionshell";
import { SECTIONS, type SectionComponentProps } from "./Sectionregistry";
import LabPicker from "./LabPicker";

// --- Inline SVG icons (self-contained) ---
const BrainIcon = () => (
  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4a4 4 0 0 1 3.5 6.5A4 4 0 0 1 12 18a4 4 0 0 1-3.5-6.5A4 4 0 0 1 12 4z" />
    <path d="M12 12v4" />
    <path d="M12 8v2" />
    <path d="M9 12h6" />
    <circle cx="12" cy="12" r="8" />
  </svg>
);

const TargetIcon = () => (
  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
    <line x1="12" y1="2" x2="12" y2="4" />
    <line x1="12" y1="20" x2="12" y2="22" />
    <line x1="2" y1="12" x2="4" y2="12" />
    <line x1="20" y1="12" x2="22" y2="12" />
  </svg>
);

const BookIcon = () => (
  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    <line x1="9" y1="6" x2="16" y2="6" />
    <line x1="9" y1="10" x2="16" y2="10" />
    <line x1="9" y1="14" x2="14" y2="14" />
  </svg>
);

// --- Dummy data ---
const teamMembers = [
  {
    name: "Dr. Elena Voss",
    role: "Chief Neuroscientist",
    bio: "Former lead researcher at the Max Planck Institute, Elena translates brain plasticity into daily leadership practices.",
    icon: BrainIcon,
  },
  {
    name: "Marcus Reed",
    role: "Head of Coaching",
    bio: "Executive coach with 20+ years of practice, Marcus specialises in conflict resolution and high‑stakes decision‑making.",
    icon: TargetIcon,
  },
  {
    name: "Priya Sharma",
    role: "Director of Learning Design",
    bio: "Priya architects the lab curriculum, ensuring every exercise is backed by peer‑reviewed neuroscience.",
    icon: BookIcon,
  },
];

const values = [
  {
    title: "Precision over platitude",
    desc: "We train specific neural circuits, not generic soft skills.",
  },
  {
    title: "Curiosity over certainty",
    desc: "Every lab starts with a question, not a prescription.",
  },
  {
    title: "Integration over isolation",
    desc: "Learning happens in connection—with yourself and others.",
  },
];

const stats = [
  { k: "12+", v: "Years of applied neuroscience research" },
  { k: "800+", v: "Leaders trained across 6 continents" },
  { k: "94%", v: "Report lasting change after 90 days" },
];

// --- Styles (shared) ---
const bodyText: React.CSSProperties = {
  fontSize: 17,
  lineHeight: 1.7,
  color: "var(--muted-foreground, #C7D2E8)",
};

export default function AboutUsSection({ onClose, onEnterLab }: SectionComponentProps) {
  const meta = SECTIONS.about;

  return (
    <SectionShell
      eyebrow="Region: Cerebellum — Precision, timing, motor refinement"
      title="About Us"
      accentColor={meta.accent}
      onClose={onClose}
    >
      {/* --- Global keyframes for fade-in-up --- */}
      <style>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeUp 0.6s ease-out forwards;
        }
        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.2s; }
        .delay-3 { animation-delay: 0.3s; }
        .delay-4 { animation-delay: 0.4s; }
      `}</style>

      {/* --- Mission / Intro --- */}
      <div className="animate-fade-up" style={{ marginBottom: 44 }}>
        <p
          style={{
            ...bodyText,
            maxWidth: 680,
            fontSize: 18,
            letterSpacing: "-0.01em",
            background: "linear-gradient(135deg, #E8EDFF 0%, #A8B8D8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: 16,
          }}
        >
          Riaura was built to help leaders return to their own source voice with more clarity,
          steadiness, and precision.
        </p>
        <p
          style={{
            ...bodyText,
            maxWidth: 600,
            fontSize: 16,
            color: "var(--muted-foreground, #A8B8D8)",
          }}
        >
          We don't believe in one‑size‑fits‑all programs. Each lab is a neural pathway,
          designed to rewire the way you think, decide, and connect. Our approach is
          rooted in cognitive science, behavioural economics, and decades of coaching
          practice.
        </p>
      </div>

      {/* --- Stats (metrics) — same as Home page styling --- */}
      <div
        className="animate-fade-up delay-1"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 18,
          marginBottom: 48,
        }}
      >
        {stats.map((stat) => (
          <div key={stat.v} className="sec__tile">
            <div
              style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontSize: 30,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                background: `linear-gradient(135deg, #FFFFFF 60%, ${meta.accent}cc)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                lineHeight: 1.2,
              }}
            >
              {stat.k}
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 450,
                color: "var(--muted-foreground, #8FA1C4)",
                marginTop: 6,
                letterSpacing: "-0.01em",
              }}
            >
              {stat.v}
            </div>
          </div>
        ))}
      </div>

      {/* --- Values --- */}
      <h3
        className="animate-fade-up delay-2"
        style={{
          fontFamily: "'Fraunces', Georgia, serif",
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          color: "var(--foreground, #F5F8FF)",
          marginBottom: 18,
        }}
      >
        Our core principles
      </h3>
      <div
        className="animate-fade-up delay-2"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 18,
          marginBottom: 48,
        }}
      >
        {values.map((value) => (
          <div key={value.title} className="sec__tile">
            <div
              style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontSize: 18,
                fontWeight: 500,
                letterSpacing: "-0.01em",
                color: "var(--foreground, #F5F8FF)",
                marginBottom: 6,
                borderLeft: `3px solid ${meta.accent}`,
                paddingLeft: 12,
              }}
            >
              {value.title}
            </div>
            <div
              style={{
                fontSize: 14,
                color: "var(--muted-foreground, #A8B8D8)",
                lineHeight: 1.6,
                paddingLeft: 15,
              }}
            >
              {value.desc}
            </div>
          </div>
        ))}
      </div>

      {/* --- Team --- */}
      <h3
        className="animate-fade-up delay-3"
        style={{
          fontFamily: "'Fraunces', Georgia, serif",
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          color: "var(--foreground, #F5F8FF)",
          marginBottom: 18,
        }}
      >
        Meet the team
      </h3>
      <div
        className="animate-fade-up delay-3"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20,
          marginBottom: 44,
        }}
      >
        {teamMembers.map((member) => {
          const Icon = member.icon;
          return (
            <div key={member.name} className="sec__tile">
              <div
                style={{
                  marginBottom: 12,
                  display: "block",
                  color: meta.accent,
                  opacity: 0.8,
                }}
              >
                <Icon />
              </div>
              <div
                style={{
                  fontFamily: "'Fraunces', Georgia, serif",
                  fontSize: 18,
                  fontWeight: 500,
                  letterSpacing: "-0.01em",
                  color: "var(--foreground, #F5F8FF)",
                }}
              >
                {member.name}
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: meta.accent,
                  marginTop: 2,
                  marginBottom: 10,
                  letterSpacing: "0.02em",
                  textTransform: "uppercase",
                }}
              >
                {member.role}
              </div>
              <div
                style={{
                  fontSize: 14,
                  lineHeight: 1.6,
                  color: "var(--muted-foreground, #A8B8D8)",
                }}
              >
                {member.bio}
              </div>
            </div>
          );
        })}
      </div>

      {/* --- LabPicker (consistent with Home) --- */}
      <div
        className="animate-fade-up delay-4"
        style={{
          paddingTop: 8,
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <LabPicker onEnterLab={onEnterLab} />
      </div>
    </SectionShell>
  );
}