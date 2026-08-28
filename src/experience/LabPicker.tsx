import type { CSSProperties } from "react";
import { LABS } from "./Labregistry";

interface LabPickerProps {
  onEnterLab: (labIndex: number) => void;
  title?: string;
}

/**
 * The lab shortcut grid shared by every section page. Each chip carries its
 * lab's own colour via --accent, matching that lab's orb in the 3D scene and
 * the page it opens.
 */
export default function LabPicker({ onEnterLab, title = "Explore Labs" }: LabPickerProps) {
  return (
    <div>
      <h2 className="sec__h2" style={{ marginTop: 0 }}>{title}</h2>
      <div className="sec__grid">
        {LABS.map((lab, index) => (
          <button
            key={lab.name}
            type="button"
            className="lab-chip"
            style={{ "--accent": lab.color } as CSSProperties}
            onClick={() => onEnterLab(index)}
          >
            <span className="lab-chip__dot" />
            {lab.name}
          </button>
        ))}
      </div>
    </div>
  );
}
