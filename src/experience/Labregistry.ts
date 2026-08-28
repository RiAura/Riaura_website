import * as THREE from "three";
import type { SectionId } from "./Sectionregistry";

export interface LabDef {
  name: string;      // the lab's own name (shown inside the lab environment)
  navLabel: string;  // what the orb reads as on the portal page — a site nav item
  navDesc: string;   // one-line blurb shown on the portal nav card
  color: string;
  hex: number;
  pos: THREE.Vector3;
  desc: string;
  sectionId: SectionId;  // subpage the orb opens; also drives the 3D raycast click
}

export const LABS: LabDef[] = [
  {
    name: "Clarity Lab",
    navLabel: "Home",
    navDesc: "Start your journey within.",
    color: "#3FE0D0",
    hex: 0x3fe0d0,
    pos: new THREE.Vector3(-0.7, 0.7, 0.45),
    desc: "Transform mental clarity into your natural operating state — not an exception you chase.",
    sectionId: "home",
  },
  {
    name: "Decision Lab",
    navLabel: "Products",
    navDesc: "Explore our intelligent solutions.",
    color: "#B14CE0",
    hex: 0xb14ce0,
    pos: new THREE.Vector3(0.0, 1.0, 0.5),
    desc: "Make high-stakes decisions without cognitive drag, cortisol, or second-guessing.",
    sectionId: "programs",
  },
  {
    name: "Focus Lab",
    navLabel: "Company",
    navDesc: "Building intelligence for a better future.",
    color: "#E0A93F",
    hex: 0xe0a93f,
    pos: new THREE.Vector3(-0.75, 0.2, 0.4),
    desc: "Rebuild the sustained attention capacity that distraction-culture has quietly eroded.",
    sectionId: "company",
  },
  {
    name: "Listening Lab",
    navLabel: "Contact",
    navDesc: "Let's connect and create impact.",
    color: "#3FE08A",
    hex: 0x3fe08a,
    pos: new THREE.Vector3(-0.65, -0.35, 0.45),
    desc: "Develop the rare, premium ability to hear what is never spoken aloud.",
    sectionId: "contact",
  },
  {
    name: "Conflict Lab",
    navLabel: "Franchise",
    navDesc: "Be a part of the RIAURA network.",
    color: "#5C6CF0",
    hex: 0x5c6cf0,
    pos: new THREE.Vector3(0.65, 0.85, 0.45),
    desc: "Convert friction into precision performance fuel through intelligent conflict protocols.",
    sectionId: "franchise",
  },
  {
    name: "Recovery Lab",
    navLabel: "About Us",
    navDesc: "Driven by purpose, powered by science.",
    color: "#E0479A",
    hex: 0xe0479a,
    pos: new THREE.Vector3(0.8, 0.35, 0.4),
    desc: "Engineer systematic renewal so peak states return on demand, not by accident.",
    sectionId: "about",
  },
  {
    name: "Voice Lab",
    navLabel: "Blog",
    navDesc: "Insights, research & latest updates.",
    color: "#48D8C8",
    hex: 0x48d8c8,
    pos: new THREE.Vector3(0.65, -0.35, 0.45),
    desc: "Lead with your true source voice — not a performance learned from comparison.",
    sectionId: "events",
  },
];

export function getLabIndex(name: string): number {
  return LABS.findIndex((lab) => lab.name === name);
}