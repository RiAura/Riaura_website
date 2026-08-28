import SectionShell from "./Sectionshell";
import { SECTIONS, type SectionComponentProps } from "./Sectionregistry";
import LabPicker from "./LabPicker";

const STATS = [
  { k: "7", v: "Neuroscience-based labs" },
  { k: "1:1", v: "Coaching, not cohorts" },
  { k: "90 days", v: "Average time to a measurable shift" },
];

export default function Home({ onClose, onEnterLab }: SectionComponentProps) {
  const meta = SECTIONS.home;

  return (
    <SectionShell
      eyebrow="Region: Left Temporal — Memory, language, emotional signal"
      title="Welcome"
      accentColor={meta.accent}
      onClose={onClose}
    >
      <p className="sec__lead">
        Seven labs, one brain. Each region you clicked maps to a discipline — clarity,
        decision-making, focus, deep listening, conflict, recovery, and voice —
        trained the way a neuroscience lab would train it, not the way a seminar
        would talk about it.
      </p>

      <div className="sec__grid">
        {STATS.map((stat) => (
          <div className="sec__tile" key={stat.v}>
            <span className="sec__tile-k">{stat.k}</span>
            <span className="sec__tile-v">{stat.v}</span>
          </div>
        ))}
      </div>

      <h2 className="sec__h2">Where to go from here</h2>
      <p className="sec__p">
        Head back to the brain and click any other region to explore Programs,
        Company, Franchise, Contact, or About Us — each one lives behind the part
        of the brain it's modeled on.
      </p>

      <div className="sec__divider" />
      <LabPicker onEnterLab={onEnterLab} />
    </SectionShell>
  );
}
