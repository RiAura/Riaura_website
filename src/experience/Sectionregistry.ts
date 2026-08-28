export type SectionId =
  | "home"
  | "contact"
  | "programs"
  | "company"
  | "franchise"
  | "about"
  | "events";

export interface SectionComponentProps {
  onClose: () => void;
  onEnterLab: (labIndex: number) => void;
  onSelect?: (id: string) => void;   // <-- added once, optional
}

export interface SectionMeta {
  id: SectionId;
  label: string;    // shown on buttons: "Open Home Section"
  accent: string;   // accent color used inside that section's page
}

export interface BrainPartSection {
  name: string;
  color: string;
  desc: string;
  sectionId: SectionId;
  ctaLabel: string;
}

export const BRAIN_PARTS: readonly BrainPartSection[] = [
  { name: "Left Frontal", color: "#bd0202", desc: "Planning, focus, and executive drive.", sectionId: "programs", ctaLabel: "Explore Programs" },
  { name: "Right Frontal", color: "#960303", desc: "Strategy, integration, and calm control.", sectionId: "company", ctaLabel: "Meet the Company" },
  { name: "Left Temporal", color: "#d62828", desc: "Memory, language, and emotional signal.", sectionId: "home", ctaLabel: "Open Home" },
  { name: "Right Temporal", color: "#2f0d97", desc: "Pattern recognition and sensory interpretation.", sectionId: "franchise", ctaLabel: "View Franchise" },
  { name: "Parietal", color: "#0f6fb8", desc: "Spatial mapping and sensory integration.", sectionId: "contact", ctaLabel: "Start a Conversation" },
  { name: "Cerebellum", color: "#18085c", desc: "Precision, timing, and motor refinement.", sectionId: "about", ctaLabel: "Read About Us" },
];

/**
 * Each section's accent mirrors the lab orb that opens it (Labregistry.ts), so
 * the colour carries through from orb to page.
 */
export const SECTIONS: Record<SectionId, SectionMeta> = {
  home:      { id: "home",      label: "Home",      accent: "#3FE0D0" },
  programs:  { id: "programs",  label: "Programs",  accent: "#3FE0D0" }, // ← Clarity orb
  company:   { id: "company",   label: "Company",   accent: "#E0A93F" }, 
  franchise: { id: "franchise", label: "Franchise", accent: "#E0479A" },
  contact:   { id: "contact",   label: "Contact",   accent: "#5C6CF0" },
  about:     { id: "about",     label: "About Us",  accent: "#B14CE0" },
  events:    { id: "events",    label: "Events",    accent: "#3FE08A" }, 
};

/**
 * Brain region -> section mapping.
 * Left Temporal -> Home was specified explicitly; the rest are a reasonable
 * best-fit pairing (planning/strategy regions -> Programs/Company, pattern
 * recognition -> Franchise, spatial/sensory integration -> Contact, and the
 * "foundational" cerebellum -> About Us). Adjust freely in this one file if a
 * different pairing is wanted — nothing else needs to change.
 */
export const BRAIN_PART_SECTION: Record<string, SectionId> = {
  "Left Frontal": "programs",
  "Right Frontal": "company",
  "Left Temporal": "home",
  "Right Temporal": "franchise",
  "Parietal": "contact",
  "Cerebellum": "about",
};