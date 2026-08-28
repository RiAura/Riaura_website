import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import SectionShell from "./Sectionshell";
import { SECTIONS, type SectionComponentProps } from "./Sectionregistry";
import LabPicker from "./LabPicker";

export default function Contact({ onClose, onEnterLab }: SectionComponentProps) {
  const meta = SECTIONS.contact;
  const [sent, setSent] = useState(false);

  return (
    <SectionShell
      eyebrow="Region: Parietal — Spatial mapping, sensory integration"
      title="Contact"
      accentColor={meta.accent}
      onClose={onClose}
    >
      <p className="sec__lead">
        Questions about a lab, coaching, or franchising? Send a note and we'll get
        back to you.
      </p>

      {sent ? (
        <div className="sec__notice">
          <CheckCircle2 size={18} strokeWidth={1.8} />
          Thanks — your message has been sent.
        </div>
      ) : (
        <form
          className="sec__form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <input className="sec__input" placeholder="Your name" required />
          <input className="sec__input" type="email" placeholder="Email address" required />
          <textarea
            className="sec__input"
            style={{ minHeight: 130, resize: "vertical" }}
            placeholder="Message"
            required
          />
          <button className="sec__btn" type="submit">Send message</button>
        </form>
      )}

      <div className="sec__divider" />
      <LabPicker onEnterLab={onEnterLab} title="Or jump into a lab" />
    </SectionShell>
  );
}
