import SectionShell from "./Sectionshell";
import { SECTIONS, type SectionComponentProps } from "./Sectionregistry";
import LabPicker from "./LabPicker";

const BELIEFS = [
  { h: "What we believe", p: "Clarity, focus, and calm under pressure are trainable skills, not fixed traits." },
  { h: "How we work", p: "One-to-one coaching, grounded in measurable neuroscience protocols, not generic frameworks." },
  { h: "Who it's for", p: "Leaders and teams who need to perform reliably in decisions that matter." },
];

export default function Company({ onClose, onEnterLab }: SectionComponentProps) {
  const meta = SECTIONS.company;

  return (
    <SectionShell
      eyebrow="Region: Right Frontal — Strategy, integration, calm control"
      title="Company"
      accentColor={meta.accent}
      onClose={onClose}
    >
      <p className="sec__lead">
        We build performance training on neuroscience, not motivation slogans. Every
        lab in the program started as a question about what's actually happening in
        the brain during high-stakes moments — then became a protocol.
      </p>

      <div className="sec__rows">
        {BELIEFS.map((row) => (
          <div className="sec__row" key={row.h}>
            <h3 className="sec__h3">{row.h}</h3>
            <p className="sec__tile-p">{row.p}</p>
          </div>
        ))}
      </div>

      <div className="sec__divider" />
      <LabPicker onEnterLab={onEnterLab} />
    </SectionShell>
  );
}
