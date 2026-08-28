"use client";

import { useEffect, useRef, useState, useCallback, type ComponentType } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Volume2, VolumeX,
  House, Package, Target, Phone, Network, Users, FileText, type LucideIcon,
  Brain, Mouse,
} from "lucide-react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { BRAIN_PARTS, type SectionId, type SectionComponentProps } from "./Sectionregistry";
import { LABS } from "./Labregistry";
import HomeSection from "./Home";
import ProgramsSection from "./Programs";
import CompanySection from "./Company";
import FranchiseSection from "./Franchise";
import ContactSection from "./Contact";
import AboutUsSection from "./AboutUs";
import LabSection from "./LabSection";
import EventsSection from "./Events";

const brainModelUrl = "/models/brain.glb";

// ─── Tuning constants ─────────────────────────────────────────────────────────
// The model faces away from the camera by default — this is the ONLY knob
// that controls which side of the model faces the camera. If it ever looks
// off again, nudge this in small increments (it's a full turn, not a slight
// offset, that was needed here).
const BRAIN_YAW = Math.PI;

// ─── Camera keyframes ─────────────────────────────────────────────────────────

const CAM_FRAMES = [
  { t: 0.00, pos: [0, 0.05,  5.6], look: [0, 0.05, 0] },
  { t: 0.20, pos: [0, 0.00,  3.5], look: [0, 0.05, 0] },
  { t: 0.38, pos: [0, -0.05, 1.8], look: [0, 0.05, 0] },
  { t: 0.52, pos: [0, -0.05, 0.3], look: [0, 0.05, 0] },
  { t: 0.65, pos: [0, -0.05, -0.8], look: [0, 0.05, 0] },
  // The lab page lives at this last frame. It sat at -2.6, which framed the
  // brain so tight it cropped off the top of the viewport. -4.4 fixed the crop
  // but shrank the brain until the callout leaders ended in empty space; -3.5
  // holds the whole model and its orbs while keeping it the clear subject.
  { t: 1.00, pos: [0, 0.05, -3.5], look: [0, 0.05, 0] },
];

// Catmull-Rom tangents (non-uniform), precomputed once per channel. Easing each
// segment individually would park the camera at every keyframe; a spline with
// continuous velocity glides through them instead.
function tangents(values: number[][], comp: number) {
  return CAM_FRAMES.map((_, i) => {
    const prev = Math.max(i - 1, 0);
    const next = Math.min(i + 1, CAM_FRAMES.length - 1);
    const dt = CAM_FRAMES[next].t - CAM_FRAMES[prev].t;
    return dt > 1e-9 ? (values[next][comp] - values[prev][comp]) / dt : 0;
  });
}

const CAM_POS = CAM_FRAMES.map(f => f.pos);
const CAM_LOOK = CAM_FRAMES.map(f => f.look);
const POS_TANGENTS = [0, 1, 2].map(c => tangents(CAM_POS, c));
const LOOK_TANGENTS = [0, 1, 2].map(c => tangents(CAM_LOOK, c));

function hermite(values: number[][], tans: number[][], comp: number, i: number, s: number, h: number) {
  const s2 = s * s, s3 = s2 * s;
  return (
    (2 * s3 - 3 * s2 + 1) * values[i][comp] +
    (s3 - 2 * s2 + s) * h * tans[comp][i] +
    (-2 * s3 + 3 * s2) * values[i + 1][comp] +
    (s3 - s2) * h * tans[comp][i + 1]
  );
}

function lerpCam(t: number) {
  let i = 0;
  for (let k = 0; k < CAM_FRAMES.length - 1; k++) {
    if (t >= CAM_FRAMES[k].t && t <= CAM_FRAMES[k + 1].t) { i = k; break; }
    if (t > CAM_FRAMES[k + 1].t) i = k + 1;
  }
  i = Math.min(i, CAM_FRAMES.length - 2);

  const h = CAM_FRAMES[i + 1].t - CAM_FRAMES[i].t;
  const s = Math.max(0, Math.min(1, (t - CAM_FRAMES[i].t) / (h + 1e-9)));

  return {
    pos: [0, 1, 2].map(c => hermite(CAM_POS, POS_TANGENTS, c, i, s, h)) as [number, number, number],
    look: [0, 1, 2].map(c => hermite(CAM_LOOK, LOOK_TANGENTS, c, i, s, h)) as [number, number, number],
  };
}

// Frame-rate independent equivalent of `lerp(a, b, rate)`: a fixed per-frame
// rate moves twice as far at 30fps as at 120fps, which is what made the scroll
// feel different on every machine.
function damp(rate: number, dt: number) {
  return 1 - Math.exp(-rate * dt);
}

// ─── Lab environment builders ─────────────────────────────────────────────────

function buildLabEnv(index: number): THREE.Group {
  const lab = LABS[index];
  const g = new THREE.Group();
  const c = new THREE.Color(lab.hex);

  const mat  = (hex: number, wire = false, op = 1) =>
    new THREE.MeshBasicMaterial({ color: hex, wireframe: wire, transparent: op < 1, opacity: op });

  switch (index) {
    case 0: { // Clarity — crystal lattice
      for (let i = 0; i < 20; i++) {
        const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.06 + Math.random() * 0.08), mat(lab.hex, true, 0.7));
        m.position.set((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 2);
        g.add(m);
      }
      break;
    }
    case 1: { // Decision — binary tree
      const addBranch = (from: THREE.Vector3, dir: THREE.Vector3, depth: number) => {
        if (depth === 0) return;
        const to = from.clone().addScaledVector(dir, 0.35);
        const pts = [from, to];
        g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),
          new THREE.LineBasicMaterial({ color: lab.hex, transparent: true, opacity: 0.8 })));
        const left  = new THREE.Vector3(dir.x - 0.3, dir.y - 0.2, dir.z).normalize();
        const right = new THREE.Vector3(dir.x + 0.3, dir.y - 0.2, dir.z).normalize();
        addBranch(to, left,  depth - 1);
        addBranch(to, right, depth - 1);
      };
      addBranch(new THREE.Vector3(0, 0.8, 0), new THREE.Vector3(0, -1, 0), 4);
      break;
    }
    case 2: { // Focus — concentric rings
      for (let i = 1; i <= 5; i++) {
        const m = new THREE.Mesh(new THREE.TorusGeometry(i * 0.22, 0.012, 8, 48), mat(lab.hex, false, 0.8));
        m.rotation.x = Math.PI / 2;
        g.add(m);
      }
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), mat(lab.hex));
      g.add(core);
      break;
    }
    case 3: { // Listening — wave rings
      const COUNT = 40;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= COUNT; i++) {
        const angle = (i / COUNT) * Math.PI * 2;
        const r = 0.8 + Math.sin(angle * 8) * 0.12;
        pts.push(new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle * 8) * 0.12, Math.sin(angle) * r));
      }
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: lab.hex })));
      break;
    }
    case 4: { // Conflict — two field spheres
      const s1 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 2), mat(lab.hex, true, 0.7));
      s1.position.x = -0.5;
      const s2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 2), mat(0xE05050, true, 0.7));
      s2.position.x =  0.5;
      const mid = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.02, 8, 32), mat(lab.hex));
      g.add(s1, s2, mid);
      break;
    }
    case 5: { // Recovery — golden spiral
      const N = 30;
      for (let i = 0; i < N; i++) {
        const angle = i * 2.4; // golden angle
        const r     = 0.08 * Math.sqrt(i);
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), mat(lab.hex));
        m.position.set(Math.cos(angle) * r, i * 0.04 - 0.6, Math.sin(angle) * r);
        g.add(m);
      }
      break;
    }
    case 6: { // Voice — emanating rings
      for (let i = 1; i <= 6; i++) {
        const m = new THREE.Mesh(
          new THREE.TorusGeometry(i * 0.18, 0.008, 6, 40),
          mat(lab.hex, false, 1 - i * 0.12));
        m.rotation.x = Math.PI / 2;
        g.add(m);
      }
      break;
    }
    case 7: { // Vulnerability — nested transparent spheres
      for (let i = 1; i <= 5; i++) {
        const m = new THREE.Mesh(new THREE.SphereGeometry(i * 0.15, 16, 16), mat(lab.hex, true, 0.35));
        g.add(m);
      }
      break;
    }
  }

  // Shared: glowing label plane + subtle particle cloud
  const pPos = new Float32Array(60);
  for (let i = 0; i < 20; i++) {
    pPos[i * 3]     = (Math.random() - 0.5) * 3;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 2;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 3;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  g.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: c, size: 0.025, transparent: true, opacity: 0.7 })));

  g.visible = false;
  return g;
}


// One icon per lab, in LABS order (Labregistry.ts). Rendered in DOM at each
// orb's projected screen position rather than baked into a texture, so they
// stay crisp at any distance and can carry the lab's name — which matters now
// that the legend card is gone and the orbs are the only navigation.
const LAB_ICONS: LucideIcon[] = [
  House,   // Clarity   — Home
  Package, // Decision  — Products
  Target,  // Focus     — Company
  Phone,   // Listening — Contact
  Network, // Conflict  — Franchise
  Users,   // Recovery  — About Us
  FileText,// Voice     — Blog
];

// Fixed two-column layout for the nav cards (order matches LABS). `top`/
// `left` position each card's icon corner; `path` is the SVG connector from
// icon to brain (viewBox 0 0 100 100, i.e. percent-of-viewport units);
// `dot` is the small waypoint marker along that path.
const NAV_LAYOUT: { top: string; left: string; path: string; dot: [number, number] }[] = [
  { top: "22%", left: "4%",  path: "M 10,27 C 22,27 28,28 38,34", dot: [22, 27] },   // Home
  { top: "16%", left: "67%", path: "M 68,20 C 58,20 55,22 50,28", dot: [58, 20] },   // Products
  { top: "44%", left: "4%",  path: "M 10,49 C 24,49 30,49 38,49", dot: [24, 49] },   // Company
  { top: "76%", left: "4%",  path: "M 10,80 C 24,77 30,68 40,58", dot: [24, 77] },   // Contact
  { top: "36%", left: "71%", path: "M 72,41 C 62,41 58,43 52,46", dot: [62, 41] },   // Franchise
  { top: "58%", left: "72%", path: "M 73,63 C 63,63 58,58 54,52", dot: [63, 63] },   // About Us
  { top: "78%", left: "66%", path: "M 67,82 C 58,79 54,70 48,58", dot: [58, 79] },   // Blog
];

const SECTION_COMPONENTS: Record<SectionId, ComponentType<SectionComponentProps>> = {
  home: HomeSection,
  programs: ProgramsSection,
  company: CompanySection,
  franchise: FranchiseSection,
  contact: ContactSection,
  about: AboutUsSection,
  events: EventsSection,   // ← add this line
};

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const canvasRef      = useRef<HTMLCanvasElement>(null);
  const scrollRef      = useRef(0);        // current smooth scroll (0-1)
  const targetScrollRef = useRef(0);       // wheel target
  const activeLabRef   = useRef<number | null>(null);
  const inLabRef       = useRef(false);
  const mouseRef       = useRef({ x: 0, y: 0 });
  const phaseRef       = useRef(0);
  const autoScrollRef  = useRef(false);
  const lastTickRef    = useRef(0);
  const labEnvsRef     = useRef<THREE.Group[]>([]);
  // Audio → visuals bridge. The render loop reads these every frame to make
  // the brain react to the sound; they stay null while sound is muted.
  const analyserRef    = useRef<AnalyserNode | null>(null);
  const audioBinsRef   = useRef<Uint8Array<ArrayBuffer> | null>(null);
  // Lets the render loop drive the audio mix from the live scroll value.
  const audioEngineRef = useRef<{ setScroll: (s: number) => void } | null>(null);
  const brainSpinRef   = useRef(0);        // accumulated yaw, so beats can speed it up
  const welcomeSpokenRef = useRef(false);  // one welcome per auto-scroll run
  const welcomeCtxRef    = useRef<AudioContext | null>(null);
  const welcomeTimersRef = useRef<number[]>([]);
  // Which nav button is under the pointer, read by the render loop to light
  // up that button's neural fiber back to the brain. Also written straight
  // through — a hover shouldn't trigger a React re-render.
  const hoveredLabRef = useRef<number | null>(null);

  const [activeLab,  setActiveLab]  = useState<number | null>(null);
  const [openSection, setOpenSection] = useState<SectionId | null>(null);
  const [scrollPhase, setScrollPhase] = useState(0);
  const [loadState,  setLoadState]  = useState<"loading" | "ready" | "error">("loading");
  const [autoScroll, setAutoScroll] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const brainParts = BRAIN_PARTS;

  const ActiveSectionComponent = openSection ? SECTION_COMPONENTS[openSection] : null;

  useEffect(() => {
    autoScrollRef.current = autoScroll;
  }, [autoScroll]);

  // ── Ambient audio engine ───────────────────────────────────────────────────
  // One graph for the whole journey, synthesised in Web Audio (no asset files),
  // built once when the user opts in. Layers:
  //   • drone   — a quiet consonant bed, strongest at the intro
  //   • blood   — filtered noise swished by an LFO on the heartbeat's cycle
  //   • whoosh  — a mild rising sweep while the camera flies into the brain
  //   • heart   — a soft lub-dub, rising as the labs come into view
  // The render loop calls setScroll() every frame (see audioEngineRef), so the
  // mix follows the camera instead of cutting between phases. Browsers block
  // audio that starts on its own, hence the opt-in toggle.
  useEffect(() => {
    if (!soundOn) return;

    let ctx: AudioContext;
    try { ctx = new AudioContext(); } catch { return; }
    void ctx.resume().catch(() => { /* blocked until a gesture */ });

    const master = ctx.createGain();
    master.gain.value = 0;

    // Peaks can sum past full scale; the compressor catches them rather than
    // letting the mix clip into crackle.
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -8;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.25;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.75;

    master.connect(analyser);
    analyser.connect(limiter);
    limiter.connect(ctx.destination);
    master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 1.5);

    analyserRef.current = analyser;
    audioBinsRef.current = new Uint8Array(analyser.frequencyBinCount);

    // ── Drone. Deliberately quiet: this used to carry the mix and boomed.
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0;
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = "lowpass";
    droneFilter.frequency.value = 480;
    droneFilter.connect(droneGain);
    droneGain.connect(master);

    const drones = [55, 82.7, 110.3].map((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? "sawtooth" : "sine";
      osc.frequency.value = freq;
      const gain = ctx.createGain();
      gain.gain.value = 0.14 / (i + 1);
      osc.connect(gain);
      gain.connect(droneFilter);
      osc.start();
      return osc;
    });

    // ── Shared white-noise source buffer for the blood and whoosh layers.
    const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const noiseData = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseData.length; i++) noiseData[i] = Math.random() * 2 - 1;

    // ── Blood flow. Bandpassed noise whose centre frequency and level are both
    // swept by LFOs at 0.71Hz — the same ~43bpm as the heartbeat — which is what
    // turns flat hiss into a circulatory swish.
    const bloodSrc = ctx.createBufferSource();
    bloodSrc.buffer = noiseBuf;
    bloodSrc.loop = true;
    const bloodFilter = ctx.createBiquadFilter();
    bloodFilter.type = "bandpass";
    bloodFilter.frequency.value = 340;
    bloodFilter.Q.value = 1.1;
    const bloodGain = ctx.createGain();
    bloodGain.gain.value = 0;
    bloodSrc.connect(bloodFilter);
    bloodFilter.connect(bloodGain);
    bloodGain.connect(master);
    bloodSrc.start();

    const HEART_HZ = 1 / 1.4;
    const bloodSweep = ctx.createOscillator();
    bloodSweep.frequency.value = HEART_HZ;
    const bloodSweepDepth = ctx.createGain();
    bloodSweepDepth.gain.value = 170;           // ±170Hz around the band centre
    bloodSweep.connect(bloodSweepDepth);
    bloodSweepDepth.connect(bloodFilter.frequency);
    bloodSweep.start();

    // ── Whoosh. Only audible mid fly-in; setScroll drives level and brightness.
    const whooshSrc = ctx.createBufferSource();
    whooshSrc.buffer = noiseBuf;
    whooshSrc.loop = true;
    const whooshFilter = ctx.createBiquadFilter();
    whooshFilter.type = "bandpass";
    whooshFilter.frequency.value = 280;
    whooshFilter.Q.value = 0.75;
    const whooshGain = ctx.createGain();
    whooshGain.gain.value = 0;
    whooshSrc.connect(whooshFilter);
    whooshFilter.connect(whooshGain);
    whooshGain.connect(master);
    whooshSrc.start();

    // ── Heartbeat. Pitch-dropping thumps, low-passed so it's felt not heard.
    const heartGain = ctx.createGain();
    heartGain.gain.value = 0;
    const heartTone = ctx.createBiquadFilter();
    heartTone.type = "lowpass";
    heartTone.frequency.value = 150;
    heartTone.connect(heartGain);
    heartGain.connect(master);

    const thump = (at: number, level: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(78, at);
      osc.frequency.exponentialRampToValueAtTime(32, at + 0.16);
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(level, at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.4);
      osc.connect(gain);
      gain.connect(heartTone);
      osc.start(at);
      osc.stop(at + 0.45);
    };
    const beat = () => {
      const now = ctx.currentTime;
      thump(now, 0.5);          // lub
      thump(now + 0.28, 0.32);  // dub
    };
    beat();
    const heartTimer = setInterval(beat, 1400);

    // ── Scroll → mix. setTargetAtTime ramps rather than jumps, so moving the
    // wheel quickly can't click or zip the audio.
    const smooth = THREE.MathUtils.smoothstep;
    audioEngineRef.current = {
      setScroll(s: number) {
        const now = ctx.currentTime;
        const T = 0.25; // ramp constant

        // Drone owns the intro and is gone once we're inside.
        droneGain.gain.setTargetAtTime(1 - smooth(s, 0.15, 0.5), now, T);
        // Blood rises as the camera closes on the brain and stays inside it.
        bloodGain.gain.setTargetAtTime(0.075 * smooth(s, 0.05, 0.45), now, T);
        // Whoosh is a bell over the fly-in, brightening as it goes.
        const zoom = Math.sin(THREE.MathUtils.clamp((s - 0.15) / 0.5, 0, 1) * Math.PI);
        whooshGain.gain.setTargetAtTime(0.05 * zoom, now, 0.18);
        whooshFilter.frequency.setTargetAtTime(260 + s * 1500, now, 0.18);
        // Heart is faint early, full once the labs are on screen.
        heartGain.gain.setTargetAtTime(0.25 + 0.75 * smooth(s, 0.5, 0.85), now, T);
      },
    };

    return () => {
      clearInterval(heartTimer);
      audioEngineRef.current = null;
      analyserRef.current = null;
      audioBinsRef.current = null;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.35);
      setTimeout(() => {
        drones.forEach(osc => { try { osc.stop(); } catch { /* already stopped */ } });
        [bloodSrc, whooshSrc, bloodSweep].forEach(n => { try { n.stop(); } catch { /* already stopped */ } });
        ctx.close().catch(() => { /* already closed */ });
      }, 450);
    };
  }, [soundOn]);

  // ── Spoken welcome ─────────────────────────────────────────────────────────
  // A synthesised sci-fi sting (rising sweep → sub boom → shimmer tail) with
  // the voice landing on the boom. speechSynthesis output can't be routed
  // through Web Audio, so the voice itself can't be filtered or vocoded — the
  // futuristic character comes from the bed underneath it plus a lowered
  // pitch and slower delivery.
  const playWelcomeSting = useCallback((ctx: AudioContext) => {
    const master = ctx.createGain();
    master.gain.value = 0.5;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -8;
    limiter.ratio.value = 12;
    master.connect(limiter);
    limiter.connect(ctx.destination);

    const t0 = ctx.currentTime;
    const VOICE_AT = 0.9; // the sweep peaks here and the voice comes in

    // Rising sweep — the "powering up" gesture.
    const sweep = ctx.createOscillator();
    const sweepGain = ctx.createGain();
    const sweepFilter = ctx.createBiquadFilter();
    sweep.type = "sawtooth";
    sweep.frequency.setValueAtTime(70, t0);
    sweep.frequency.exponentialRampToValueAtTime(880, t0 + VOICE_AT);
    sweepFilter.type = "lowpass";
    sweepFilter.frequency.setValueAtTime(400, t0);
    sweepFilter.frequency.exponentialRampToValueAtTime(4200, t0 + VOICE_AT);
    sweepGain.gain.setValueAtTime(0.0001, t0);
    sweepGain.gain.exponentialRampToValueAtTime(0.22, t0 + VOICE_AT * 0.8);
    sweepGain.gain.exponentialRampToValueAtTime(0.0001, t0 + VOICE_AT + 0.4);
    sweep.connect(sweepFilter);
    sweepFilter.connect(sweepGain);
    sweepGain.connect(master);
    sweep.start(t0);
    sweep.stop(t0 + VOICE_AT + 0.5);

    // Sub boom — the impact the voice rides in on.
    const boom = ctx.createOscillator();
    const boomGain = ctx.createGain();
    boom.type = "sine";
    boom.frequency.setValueAtTime(120, t0 + VOICE_AT);
    boom.frequency.exponentialRampToValueAtTime(38, t0 + VOICE_AT + 0.6);
    boomGain.gain.setValueAtTime(0.0001, t0 + VOICE_AT);
    boomGain.gain.linearRampToValueAtTime(0.5, t0 + VOICE_AT + 0.05);
    boomGain.gain.exponentialRampToValueAtTime(0.0001, t0 + VOICE_AT + 1.4);
    boom.connect(boomGain);
    boomGain.connect(master);
    boom.start(t0 + VOICE_AT);
    boom.stop(t0 + VOICE_AT + 1.5);

    // Shimmer tail — a bright cluster ringing out under the voice.
    [1568, 2093, 2637].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t0 + VOICE_AT - 0.1);
      gain.gain.exponentialRampToValueAtTime(0.05 / (i + 1), t0 + VOICE_AT + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + VOICE_AT + 1.9);
      osc.connect(gain);
      gain.connect(master);
      osc.start(t0 + VOICE_AT - 0.1);
      osc.stop(t0 + VOICE_AT + 2);
    });

    return VOICE_AT;
  }, []);

  const speakWelcome = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    // "ree-ow-raw" = RIAURA (ree · ahw · raww). Spelled out because engines
    // mispronounce the brand as written, and lowercase + hyphens because an
    // all-caps spelling made the engine read letter pairs out individually
    // ("OW" → "oh double-you"). Never displayed — only ever heard.
    const utterance = new SpeechSynthesisUtterance("Welcome to ree-ow-raw");
    utterance.rate = 0.8;    // deliberate, cinematic delivery
    utterance.pitch = 0.6;   // lower = more synthetic
    utterance.volume = 1;

    let voiceDelayMs = 0;
    try {
      const ctx = new AudioContext();
      welcomeCtxRef.current = ctx;
      voiceDelayMs = playWelcomeSting(ctx) * 1000;
      welcomeTimersRef.current.push(
        window.setTimeout(() => { ctx.close(); welcomeCtxRef.current = null; }, 3400)
      );
    } catch {
      // No Web Audio — still say the line, just without the sting.
    }

    window.speechSynthesis.cancel(); // drop anything queued from a prior run
    welcomeTimersRef.current.push(
      window.setTimeout(() => window.speechSynthesis.speak(utterance), voiceDelayMs)
    );
  }, [playWelcomeSting]);

  // Never leave speech, timers or an audio context running after unmount.
  useEffect(() => () => {
    welcomeTimersRef.current.forEach(clearTimeout);
    welcomeTimersRef.current = [];
    welcomeCtxRef.current?.close().catch(() => { /* already closed */ });
    welcomeCtxRef.current = null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const openSectionRef = useRef<SectionId | null>(null);
  useEffect(() => {
    openSectionRef.current = openSection;
  }, [openSection]);

  const exitLab = useCallback(() => {
    inLabRef.current = false;
    activeLabRef.current = null;
    setActiveLab(null);
    labEnvsRef.current.forEach((env) => {
      env.visible = false;
    });
  }, []);

  const enterLab = useCallback((labIndex: number) => {
    if (labIndex < 0 || labIndex >= LABS.length) return;

    setOpenSection(null);
    targetScrollRef.current = 1;
    scrollRef.current = 0.82;

    inLabRef.current = true;
    activeLabRef.current = labIndex;
    setActiveLab(labIndex);

    labEnvsRef.current.forEach((env, index) => {
      env.visible = index === labIndex;
    });
  }, []);

  // Clicking a brain region opens its section straight away — no
  // intermediate "which section?" dialog step.
 const openSectionOverlay = useCallback((sectionId: SectionId) => {
  console.log("openSectionOverlay called with:", sectionId); // <-- ADD THIS
  setOpenSection(sectionId);
}, []);

  const closeSectionOverlay = useCallback(() => {
    setOpenSection(null);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // ── Renderer ────────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance",
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping      = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled   = true;
    renderer.shadowMap.type      = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    // ── Scene & camera ───────────────────────────────────────────────────────
    const scene  = new THREE.Scene();
    scene.fog    = new THREE.FogExp2(0x030A18, 0.015);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.01, 100);
    camera.position.set(0, 0.05, 5.6);
    camera.lookAt(0, 0.05, 0);

    // ── Cinematic post-processing (lab page only) ───────────────────────────
    // Bloom + a combined vignette/grain/chromatic-aberration pass. Strength is
    // driven by scroll position every frame (see `postAmount` in the render
    // loop) and reaches zero at the intro, so the composer is built once but
    // the intro's rendered pixels are unaffected — at amount 0 every one of
    // these passes is a no-op.
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.55,  // strength (ramped via bloomPass.strength each frame)
      0.6,   // radius
      0.72,  // threshold
    );
    bloomPass.strength = 0;
    composer.addPass(bloomPass);

    const cinematicShader = {
      uniforms: {
        tDiffuse:  { value: null },
        uAmount:   { value: 0 },
        uTime:     { value: 0 },
        uAspect:   { value: window.innerWidth / window.innerHeight },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D tDiffuse;
        uniform float uAmount;
        uniform float uTime;
        uniform float uAspect;
        varying vec2 vUv;

        float grain(vec2 uv, float t) {
          return fract(sin(dot(uv * t, vec2(12.9898, 78.233))) * 43758.5453);
        }

        void main() {
          vec2 uv = vUv;

          // Very subtle chromatic aberration, stronger toward the edges.
          vec2 centered = (uv - 0.5) * vec2(uAspect, 1.0);
          float dist = length(centered);
          vec2 dir = uv - 0.5;
          float aberration = 0.0016 * uAmount * dist;
          float r = texture2D(tDiffuse, uv - dir * aberration).r;
          float g = texture2D(tDiffuse, uv).g;
          float b = texture2D(tDiffuse, uv + dir * aberration).b;
          vec3 color = vec3(r, g, b);

          // Soft vignette — 1 (untouched) at center, fading toward the edges.
          // GLSL's smoothstep is only defined for edge0 < edge1, so this must
          // stay ascending; invert the result instead of swapping the edges.
          float vignette = 1.0 - smoothstep(0.35, 1.05, dist);
          color *= mix(1.0, vignette, uAmount * 0.55);

          // Faint, slowly-shifting film grain.
          float g2 = grain(uv, mod(uTime * 60.0, 1000.0)) - 0.5;
          color += g2 * 0.025 * uAmount;

          gl_FragColor = vec4(color, 1.0);
        }
      `,
    };
    const cinematicPass = new ShaderPass(cinematicShader);
    composer.addPass(cinematicPass);
    // No OutputPass: renderer.toneMapping stays on (matching the plain
    // render path used for the intro), and every material already bakes
    // ACES tone mapping + sRGB into its own fragment output under that
    // setting — adding OutputPass on top re-applies the curve a second time
    // and washes the whole frame toward white.

    // ── Simple env map for sheen/clearcoat reflections ───────────────────────
    const ec = document.createElement("canvas");
    ec.width = 4; ec.height = 2;
    const ectx = ec.getContext("2d")!;
    ectx.fillStyle = "#C8E0F0"; ectx.fillRect(0, 0, 4, 1);
    ectx.fillStyle = "#0A0400"; ectx.fillRect(0, 1, 4, 1);
    const envTex = new THREE.CanvasTexture(ec);
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem   = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    scene.environment = pmrem.fromEquirectangular(envTex).texture;
    pmrem.dispose(); envTex.dispose();

    // ── Lights ───────────────────────────────────────────────────────────────
    const ambientLight = new THREE.AmbientLight(0x080D1A, 2.5);
    scene.add(ambientLight);
    const hemiLight = new THREE.HemisphereLight(0xC8E0F0, 0x1A0500, 0.7);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xFFFFFF, 0.85);
    keyLight.position.set(2.5, 3, 3.5); keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const warmFill = new THREE.PointLight(0xFF52D6, 1.1, 14);  // magenta fill
    warmFill.position.set(-1.7, 0.4, 3.8); scene.add(warmFill);

    const coolFill = new THREE.PointLight(0x44E9FF, 1.05, 14); // cyan fill
    coolFill.position.set(1.9, -0.2, 3.8); scene.add(coolFill);

    const rimLight = new THREE.DirectionalLight(0x3FE0D0, 0.4); // teal rim
    rimLight.position.set(0.2, 2.8, -3.4); scene.add(rimLight);

    const backBounce = new THREE.PointLight(0x7A56FF, 0.3, 8);  // violet bounce
    backBounce.position.set(0, -0.7, -2.5); scene.add(backBounce);

    // ── Neutral studio lights (redesign) ──────────────────────────────────
    // A second, independent rig for the light/premium theme: soft ambient,
    // a top-left key, and a gentle bottom fill — no colored accent lights.
    // Starts at zero intensity and crossfades in well past the intro (see
    // lightCrossfadeT in the render loop), while the rig above fades out —
    // so the intro renders under its original lights, completely unchanged,
    // and everything after it renders under this one instead.
    const ambientNeutral = new THREE.AmbientLight(0xF5F5F7, 0);
    scene.add(ambientNeutral);
    const hemiNeutral = new THREE.HemisphereLight(0xFFFFFF, 0xE8E4DC, 0);
    scene.add(hemiNeutral);
    const keyNeutral = new THREE.DirectionalLight(0xFFFFFF, 0);
    keyNeutral.position.set(-3, 4, 3.5);
    scene.add(keyNeutral);
    const bottomFillNeutral = new THREE.DirectionalLight(0xF0EEEA, 0);
    bottomFillNeutral.position.set(0.5, -3, 2);
    scene.add(bottomFillNeutral);
    const rimNeutral = new THREE.DirectionalLight(0xFFFFFF, 0);
    rimNeutral.position.set(0.2, 2.8, -3.4);
    scene.add(rimNeutral);

    // ── Brain material (spec) ────────────────────────────────────────────────
    const brainMat = new THREE.MeshPhysicalMaterial({
      color:              new THREE.Color("#D8D3F2"),
      roughness:          0.24,
      metalness:          0.08,
      transmission:       0.08,
      thickness:          0.7,
      sheen:              1,
      sheenColor:         new THREE.Color("#03267e"),
      clearcoat:          0.45,
      clearcoatRoughness: 0.08,
      ior:                1.48,
      envMapIntensity:    2,
      emissive:           new THREE.Color("#1a0a2e"),
      emissiveIntensity:  0.05,
      transparent:        true,
      opacity:            1,
      vertexColors:       true,
    });

    const brainWireMat = new THREE.MeshBasicMaterial({
      color: 0x53EEFF, wireframe: true, transparent: true, opacity: 0,
    });

    // Medical-model material for the lab page — the intro keeps the
    // stylized magenta/cyan brainMat above, untouched; this one only appears
    // once the camera has passed through and settled on the lab picker.
    // White matte, minimal transmission (no transparent-glass look), a soft
    // coat for a touch of realism — reads as a clinical model, not a
    // hologram. Emissive pulses very faintly in the render loop.
    const labBrainMat = new THREE.MeshPhysicalMaterial({
      color:              new THREE.Color("#8FC0E0"),
      roughness:          0.28,
      metalness:          0.5,
      transmission:       0,
      thickness:          1.4,
      ior:                1.4,
      attenuationColor:    new THREE.Color("#3EA8D8"),
      attenuationDistance: 1.2,
      sheen:              0.45,
      sheenColor:         new THREE.Color("#4FE0FF"),
      clearcoat:          0.65,
      clearcoatRoughness: 0.15,
      envMapIntensity:    1.8,
      emissive:           new THREE.Color("#0FA8D8"),
      emissiveIntensity:  0.16,
      transparent:        true,
      opacity:            0,
      vertexColors:       true,
    });

    // ── Brain group & hierarchy ──────────────────────────────────────────────
    const parallaxGroup = new THREE.Group();
    const brainGroup    = new THREE.Group();
    parallaxGroup.add(brainGroup);
    scene.add(parallaxGroup);

    let brainMesh:     THREE.Object3D | null = null;
    let brainWireMesh: THREE.Mesh   | null   = null;
    let brainGlowShell: THREE.Object3D | null = null;
    let brainCyanShell: THREE.Object3D | null = null;
    let labBrainMesh:  THREE.Object3D | null = null;

    let brainPartMeshes: THREE.Mesh[] = [];
    let brainPartMaterials: THREE.MeshBasicMaterial[] = [];


    // ── Load GLB (bundled asset) ─────────────────────────────────────────────
    const draco = new DRACOLoader();
    draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
    const loader = new GLTFLoader();
    loader.setDRACOLoader(draco);

    const applyBrainModel = (gltf: { scene: THREE.Group }) => {
      const model = gltf.scene;
      const box   = new THREE.Box3().setFromObject(model);
      model.position.sub(box.getCenter(new THREE.Vector3()));
      const size  = box.getSize(new THREE.Vector3());
      const modelScale = 1.5 / Math.max(size.y, 0.01);
      model.scale.setScalar(modelScale);
      const scaledSize = size.clone().multiplyScalar(modelScale);

      const safeX = Math.max(size.x * 0.5, 0.001);
      const safeY = Math.max(size.y * 0.5, 0.001);
      const safeZ = Math.max(size.z * 0.5, 0.001);
      const magentaSide  = new THREE.Color("#FF63D5");
      const centerViolet = new THREE.Color("#C598FF");
      const cyanSide     = new THREE.Color("#38E1FF");
      const underside    = new THREE.Color("#5A3FE0");
      const stemAccent   = new THREE.Color("#FFE4FA");
      const highlightCol = new THREE.Color("#FFFFFF");

      const partDefs = [
        { center: new THREE.Vector3(-scaledSize.x * 0.24, scaledSize.y * 0.15, scaledSize.z * 0.14), size: new THREE.Vector3(scaledSize.x * 0.32, scaledSize.y * 0.34, scaledSize.z * 0.34) },
        { center: new THREE.Vector3( scaledSize.x * 0.24, scaledSize.y * 0.15, scaledSize.z * 0.14), size: new THREE.Vector3(scaledSize.x * 0.32, scaledSize.y * 0.34, scaledSize.z * 0.34) },
        { center: new THREE.Vector3(-scaledSize.x * 0.28, -scaledSize.y * 0.08, scaledSize.z * 0.02), size: new THREE.Vector3(scaledSize.x * 0.26, scaledSize.y * 0.28, scaledSize.z * 0.28) },
        { center: new THREE.Vector3( scaledSize.x * 0.28, -scaledSize.y * 0.08, scaledSize.z * 0.02), size: new THREE.Vector3(scaledSize.x * 0.26, scaledSize.y * 0.28, scaledSize.z * 0.28) },
        { center: new THREE.Vector3(0, scaledSize.y * 0.22, -scaledSize.z * 0.06), size: new THREE.Vector3(scaledSize.x * 0.28, scaledSize.y * 0.28, scaledSize.z * 0.28) },
        { center: new THREE.Vector3(0, -scaledSize.y * 0.37, -scaledSize.z * 0.06), size: new THREE.Vector3(scaledSize.x * 0.24, scaledSize.y * 0.18, scaledSize.z * 0.22) },
      ];

      const partGroup = new THREE.Group();
      partGroup.renderOrder = 4;
      brainGroup.add(partGroup);

      partDefs.forEach((part, index) => {
        // These boxes exist purely as click/raycast targets for brain regions —
        // fully invisible (opacity 0) so they never render as a flat rectangle,
        // which at close camera range showed through as a sharp artifact.
        // Raycasting doesn't care about opacity, only geometry + visibility,
        // so hit-testing still works exactly the same.
        const material = new THREE.MeshBasicMaterial({
          color: new THREE.Color(brainParts[index].color),
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(part.size.x, part.size.y, part.size.z), material);
        mesh.position.copy(part.center);
        mesh.rotation.set(
          Math.sin(index * 0.9) * 0.2,
          Math.cos(index * 1.3) * 0.14,
          Math.sin(index * 0.7) * 0.1,
        );
        mesh.userData.partIndex = index;
        mesh.userData.partName = brainParts[index].name;
        mesh.userData.partDesc = brainParts[index].desc;
        partGroup.add(mesh);
        brainPartMeshes.push(mesh);
        brainPartMaterials.push(material);

        const halo = new THREE.Mesh(
          new THREE.BoxGeometry(part.size.x * 1.06, part.size.y * 1.06, part.size.z * 1.06),
          new THREE.MeshBasicMaterial({
            color: new THREE.Color(brainParts[index].color),
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        );
        halo.position.copy(part.center);
        halo.userData.partIndex = index;
        halo.userData.partName = brainParts[index].name;
        halo.userData.partDesc = brainParts[index].desc;
        partGroup.add(halo);
        brainPartMeshes.push(halo);
      });

      model.traverse(child => {
        if (child instanceof THREE.Mesh) {
          const geometry = child.geometry as THREE.BufferGeometry;
          const position = geometry.getAttribute("position");
          if (position && !geometry.getAttribute("color")) {
            const colors = new Float32Array(position.count * 3);
            const localPoint = new THREE.Vector3();
            for (let i = 0; i < position.count; i++) {
              localPoint.fromBufferAttribute(position, i);
              const side = localPoint.x / safeX;
              const ridge = localPoint.y / safeY;
              const depth = localPoint.z / safeZ;

              // One continuous blend, no hard branches — every transition zone
              // is deliberately wide so each term feathers into the next
              // rather than reading as a distinct, odd-looking patch.
              const color = magentaSide.clone().lerp(cyanSide, THREE.MathUtils.smoothstep(side, -0.85, 0.85));
              color.lerp(centerViolet, (1 - THREE.MathUtils.smoothstep(Math.abs(side), 0, 0.9)) * 0.25);
              color.lerp(underside, THREE.MathUtils.smoothstep(-ridge, 0.15, 1.1) * 0.5);
              color.lerp(stemAccent, THREE.MathUtils.smoothstep(-ridge, 0.55, 1.2) * 0.3);
              color.lerp(new THREE.Color("#0A0E1A"), THREE.MathUtils.smoothstep(-depth, 0.15, 1.15) * 0.08);

              const highlight = (1 - THREE.MathUtils.smoothstep(Math.abs(ridge - 0.3), 0.2, 0.9)) * 0.12;
              color.lerp(highlightCol, highlight);

              colors[i * 3] = color.r;
              colors[i * 3 + 1] = color.g;
              colors[i * 3 + 2] = color.b;
            }
            geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
            geometry.attributes.color.needsUpdate = true;
          }

          child.material = brainMat;
          child.castShadow = child.receiveShadow = child.frustumCulled = true;
        }
      });
      brainGroup.add(model);
      brainMesh = model;

      // Wire overlay (for "entering" effect)
      const wireClone = model.clone(true);
      wireClone.traverse(c => { if (c instanceof THREE.Mesh) c.material = brainWireMat; });
      brainGroup.add(wireClone);
      brainWireMesh = wireClone as unknown as THREE.Mesh;

      const glowClone = model.clone(true);
      glowClone.scale.multiplyScalar(1.03);
      glowClone.traverse(c => {
        if (c instanceof THREE.Mesh) {
          c.material = new THREE.MeshBasicMaterial({
            color: 0xFF59C8,
            transparent: true,
            opacity: 0.12,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.BackSide,
          });
        }
      });
      glowClone.position.x = -0.03;
      brainGroup.add(glowClone);
      brainGlowShell = glowClone;

      const cyanGlowClone = model.clone(true);
      cyanGlowClone.scale.multiplyScalar(1.045);
      cyanGlowClone.traverse(c => {
        if (c instanceof THREE.Mesh) {
          c.material = new THREE.MeshBasicMaterial({
            color: 0x34E6FF,
            transparent: true,
            opacity: 0.08,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.BackSide,
          });
        }
      });
      cyanGlowClone.position.x = 0.04;
      brainGroup.add(cyanGlowClone);
      // Tracked so it can be hidden with the rest of the brain. Left untracked
      // it stayed on permanently, and once the model itself was faded out it
      // was the only thing left — a hollow cyan husk where the brain should be.
      brainCyanShell = cyanGlowClone;

      // ── Premium glass-tissue clone for the lab page ─────────────────────
      // Same fold geometry, recolored with a translucent slate-blue cortex
      // that carries a soft blue neural glow through the ridges and two thin
      // veins catching the light. Geometry is deep-cloned per mesh so its
      // vertex colors are independent of the intro model's — clone(true)
      // alone would still share the same BufferGeometry (and therefore the
      // same "color" attribute).
      const labClone = model.clone(true);
      const glassBase  = new THREE.Color("#A8D4EC"); // pale cyan-blue highlight tone
      const glassDeep  = new THREE.Color("#1C4E70"); // deep AO in the folds — a real model
                                                       // reads as 3D from crevice shadow, not
                                                       // from scene lighting alone, so this
                                                       // needs to be genuinely dark, not just a
                                                       // slightly duller blue.
      const neuralGlow = new THREE.Color("#E8FBFF"); // bright cyan-white highlight
      const veinBlue   = new THREE.Color("#3FCFFF"); // bright cyan energy line
      const veinViolet = new THREE.Color("#7A5CFF"); // violet counter-accent

      labClone.traverse(child => {
        if (child instanceof THREE.Mesh) {
          const geometry = (child.geometry as THREE.BufferGeometry).clone();
          const position = geometry.getAttribute("position");
          if (position) {
            const colors = new Float32Array(position.count * 3);
            const localPoint = new THREE.Vector3();
            for (let i = 0; i < position.count; i++) {
              localPoint.fromBufferAttribute(position, i);
              const ridge = localPoint.y / safeY;
              const depth = localPoint.z / safeZ;
              const side  = localPoint.x / safeX;

              // Warm ivory-gray glass, darkening toward the underside and the
              // back of the skull so the form reads as volume rather than a
              // flat tone.
              const color = glassBase.clone();
              color.lerp(glassDeep, THREE.MathUtils.smoothstep(-ridge, 0.1, 1.1) * 0.85);
              color.lerp(glassDeep, THREE.MathUtils.smoothstep(-depth, 0.15, 1.15) * 0.3);

              // Bright cyan highlight washing the upper ridges — wide and
              // soft so it reads as light catching the surface.
              const glowBand = (1 - THREE.MathUtils.smoothstep(Math.abs(ridge - 0.4), 0.15, 0.9)) * 0.35;
              color.lerp(neuralGlow, glowBand);

              // Two thin glowing "energy" lines tracing the ridges — the
              // futuristic tell, more saturated than a natural vein would be.
              const veinA = (1 - THREE.MathUtils.smoothstep(Math.abs(ridge - 0.58), 0.015, 0.09)) * 0.55;
              color.lerp(veinBlue, veinA);
              const veinB = (1 - THREE.MathUtils.smoothstep(Math.abs(side - 0.3), 0.02, 0.1)) * 0.4;
              color.lerp(veinViolet, veinB);

              colors[i * 3] = color.r;
              colors[i * 3 + 1] = color.g;
              colors[i * 3 + 2] = color.b;
            }
            geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
            geometry.attributes.color.needsUpdate = true;
          }
          child.geometry = geometry;
          child.material = labBrainMat;
          child.castShadow = child.receiveShadow = child.frustumCulled = true;
        }
      });
      brainGroup.add(labClone);
      labClone.visible = false;
      labBrainMesh = labClone;

      setLoadState("ready");
    };

    loader.load(
      brainModelUrl,
      applyBrainModel,
      undefined,
      () => {
        const fallbackGeo = new THREE.SphereGeometry(0.75, 64, 48);
        const fallbackMesh = new THREE.Mesh(fallbackGeo, brainMat);
        fallbackMesh.castShadow = true;
        brainGroup.add(fallbackMesh);
        brainMesh = fallbackMesh;
        setLoadState("ready");
      },
    );

    // ── Neural pathways to each lab ───────────────────────────────────────────
    const pathwayGroup = new THREE.Group();
    pathwayGroup.visible = false;
    parallaxGroup.add(pathwayGroup);

    // Each pathway is a thin, quiet curve from brain to card — 20% opacity
    // at rest, brightening on hover (see `hoveredLabRef`, set from the DOM
    // label's pointer events). The connector ends right on that lab's
    // glowing node (labCores, below); no separate traveling pulse.
    const pathwayMats: THREE.LineBasicMaterial[] = [];
    LABS.forEach((lab) => {
      const mid = new THREE.Vector3(
        (Math.random() - 0.5) * 0.6,
        (Math.random() - 0.5) * 0.4,
        (Math.random() - 0.5) * 0.4
      );
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), mid, lab.pos);
      const mat   = new THREE.LineBasicMaterial({ color: new THREE.Color(lab.hex), transparent: true, opacity: 0 });
      pathwayMats.push(mat);
      pathwayGroup.add(new THREE.Line(
       new THREE.BufferGeometry().setFromPoints(curve.getPoints(28)),
        mat
      ));
    });

    // ── Lab portal nodes (icosahedra) ─────────────────────────────────────────
    const labGroup   = new THREE.Group();
    labGroup.visible = false;
    parallaxGroup.add(labGroup);

    const labCores:  THREE.Mesh[] = [];

    // One thin circular orbit around the brain (redesign) — replaces the old
    // per-lab spinning wireframe/ring "atom" decorations with a single quiet
    // ring, per the "extremely subtle connecting lines" brief.
    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.05, 0.0025, 8, 96),
      new THREE.MeshBasicMaterial({ color: 0xD5D8DC, transparent: true, opacity: 0 })
    );
    orbitRing.rotation.x = Math.PI / 2.35;
    labGroup.add(orbitRing);

    LABS.forEach((lab) => {
      const c = new THREE.Color(lab.hex);

      // A small glowing dot — the "tiny node" each connector ends on — not
      // an icosahedron/wireframe cluster.
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 16, 16),
        new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0 })
      );
      core.position.copy(lab.pos);
      core.userData.labPos = lab.pos;

      labCores.push(core);  labGroup.add(core);
    });

    // ── Background particles ──────────────────────────────────────────────────
    const BG_COUNT = 200;
    const bgPos    = new Float32Array(BG_COUNT * 3);
    for (let i = 0; i < BG_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.acos(2 * Math.random() - 1);
      const r     = 3.5 + Math.random() * 5;
      bgPos[i * 3]     = Math.sin(phi) * Math.cos(theta) * r;
      bgPos[i * 3 + 1] = Math.cos(phi) * r * 0.6;
      bgPos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
    }
    const bgGeo = new THREE.BufferGeometry();
    bgGeo.setAttribute("position", new THREE.BufferAttribute(bgPos, 3));
    const bgPts = new THREE.Points(bgGeo,
      new THREE.PointsMaterial({ color: "#845312", size: 0.018, transparent: true, opacity: 0.35, sizeAttenuation: true, depthWrite: false })
    );
    scene.add(bgPts);

    // ── Ambient neural-wave lines ──────────────────────────────────────────
    // Replaces the old starfield — "no stars, no galaxy" per the redesign
    // brief. A handful of large, slow, near-flat sine curves, "almost
    // invisible." Faded in via waveOp well past S=0 in the render loop, so
    // the opening "RIAURA" screen is untouched.
    const waveGroup = new THREE.Group();
    scene.add(waveGroup);
    const waveMats: THREE.LineBasicMaterial[] = [];
    for (let i = 0; i < 5; i++) {
      // Kept within the camera's actual frustum at this distance — the
      // original wide/far spread landed mostly outside it and never
      // rendered.
      const amp   = 0.6 + i * 0.25;
      const yBase = -1.3 + i * 0.65;
      const zBase = -1 - i * 0.4; // camera sits at z≈-3.5 — stay well in front of it
      const pts: THREE.Vector3[] = [];
      for (let j = 0; j <= 64; j++) {
        const x = (j / 64 - 0.5) * 5;
        const y = yBase + Math.sin(j * 0.35 + i) * amp * 0.25;
        pts.push(new THREE.Vector3(x, y, zBase));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color: 0xB8BCC2, transparent: true, opacity: 0 });
      waveMats.push(mat);
      waveGroup.add(new THREE.Line(geo, mat));
    }

    // ── Ambient neuron network ───────────────────────────────────────────────
    // Scattered nodes wired to their nearest neighbours, sitting well behind
    // the brain — a quiet "neural network" texture for the background rather
    // than glowing circuitry on the brain itself (that was the old, much
    // brighter neuralSparkGroup, removed earlier). Same fade-in as the wave
    // lines, so the intro is untouched.
    const neuronGroup = new THREE.Group();
    scene.add(neuronGroup);

    const NEURON_COUNT = 34;
    const neuronPts: THREE.Vector3[] = [];
    for (let i = 0; i < NEURON_COUNT; i++) {
      // Kept within the camera's actual frustum at this distance (the
      // original wide/far spread landed mostly outside it and never
      // rendered). Radially biased outward so most nodes clear the brain's
      // own silhouette (~1.2 units) instead of being hidden behind it.
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.3 + Math.random() * 1.3;
      neuronPts.push(new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius * 0.6,
        -0.3 - Math.random() * 1.5, // camera sits at z≈-3.5 — stay well in front of it
      ));
    }

    const neuronNodeMat = new THREE.PointsMaterial({
      color: 0x8890A0, size: 0.11, transparent: true, opacity: 0,
      sizeAttenuation: true, depthWrite: false,
    });
    const neuronNodeGeo = new THREE.BufferGeometry().setFromPoints(neuronPts);
    neuronGroup.add(new THREE.Points(neuronNodeGeo, neuronNodeMat));

    // Wire each node to its couple of nearest neighbours — reads as a loose
    // web rather than a dense mesh.
    const neuronLinkMats: THREE.LineBasicMaterial[] = [];
    for (let i = 0; i < neuronPts.length; i++) {
      const distances = neuronPts
        .map((p, j) => ({ j, d: i === j ? Infinity : p.distanceTo(neuronPts[i]) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      for (const { j, d } of distances) {
        if (j < i || d > 6) continue; // avoid drawing each link twice; skip far pairs
        const geo = new THREE.BufferGeometry().setFromPoints([neuronPts[i], neuronPts[j]]);
        const mat = new THREE.LineBasicMaterial({ color: 0xB8BCC2, transparent: true, opacity: 0 });
        neuronLinkMats.push(mat);
        neuronGroup.add(new THREE.Line(geo, mat));
      }
    }

    // ── Radial glow behind the brain (lab page only) ────────────────────────
    // The lab-page post-processing pass (cinematicPass, below) always writes
    // opaque alpha once active, so nothing behind the canvas — no CSS layer —
    // can show through it there. This sprite is what actually paints the
    // page's light background for the nav/lab screens: large enough to
    // fill the frame, near-solid color with only a soft fade at the very
    // edge, normal (not additive) blending so it replaces the render's black
    // clear color instead of glowing on top of it. Opacity is driven by
    // labBrainOp in the render loop, so it's fully off during the intro.
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 256; glowCanvas.height = 256;
    const glowCtx = glowCanvas.getContext("2d")!;
    const glowGrad = glowCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
    glowGrad.addColorStop(0,    "rgba(16, 24, 40, 1)");
    glowGrad.addColorStop(0.6,  "rgba(8, 12, 22, 1)");
    glowGrad.addColorStop(0.85, "rgba(5, 8, 16, 0.85)");
    glowGrad.addColorStop(1,    "rgba(3, 5, 9, 0)");
    glowCtx.fillStyle = glowGrad;
    glowCtx.fillRect(0, 0, 256, 256);
    const glowTex = new THREE.CanvasTexture(glowCanvas);

    const brainGlowBackdrop = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, color: 0xffffff, transparent: true, opacity: 0,
      depthWrite: false, depthTest: false,
    }));
    brainGlowBackdrop.scale.set(7, 7, 1);
    brainGlowBackdrop.position.set(0, 0.1, -2.2);
    brainGlowBackdrop.renderOrder = -1;
    scene.add(brainGlowBackdrop);

    // ── Lab environments ──────────────────────────────────────────────────────
    const labEnvs: THREE.Group[] = LABS.map((_, i) => {
      const env = buildLabEnv(i);
      scene.add(env);
      return env;
    });
    labEnvsRef.current = labEnvs;

    // ── Raycaster for brain-part / lab click ──────────────────────────────────
    const raycaster  = new THREE.Raycaster();
    const clickMouse = new THREE.Vector2();

    // ── Zoom + orbit transition (plays before a section overlay opens) ────────
    type SectionTransition = {
      active: boolean;
      start: number;
      duration: number;
      sectionId: SectionId;
      startPos: THREE.Vector3;
      target: THREE.Vector3;
    };
    let sectionTransition: SectionTransition | null = null;

    const beginSectionTransition = (sectionId: SectionId, worldTarget: THREE.Vector3) => {
      sectionTransition = {
        active: true,
        start: performance.now(),
        duration: 900,
        sectionId,
        startPos: camera.position.clone(),
        target: worldTarget.clone(),
      };
    };

    const onClick = (e: MouseEvent) => {
      if (inLabRef.current || sectionTransition?.active) return;
      clickMouse.set(
        (e.clientX / window.innerWidth)  * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
      raycaster.setFromCamera(clickMouse, camera);

      // Brain-region hitboxes only become clickable once the user has left
      // the intro screen — otherwise clicking anywhere on the brain during
      // the "RIAURA" title screen would jump straight into a section.
      const brainHits = scrollRef.current < 0.20 ? [] : raycaster.intersectObjects(brainPartMeshes);
      if (brainHits.length) {
        const hitObj = brainHits[0].object as THREE.Mesh;
        const idx = hitObj.userData.partIndex as number | undefined;
        if (typeof idx === "number" && brainParts[idx]) {
          const worldPos = new THREE.Vector3();
          hitObj.getWorldPosition(worldPos);
          beginSectionTransition(brainParts[idx].sectionId, worldPos);
          return;
        }
      }

      if (scrollRef.current < 0.75) return; // labs not visible yet
      const hits = raycaster.intersectObjects(labCores);
      if (hits.length) {
        const idx = labCores.indexOf(hits[0].object as THREE.Mesh);
        if (idx >= 0) {
          beginSectionTransition(LABS[idx].sectionId, LABS[idx].pos.clone());
        }
      }
    };
    canvas.addEventListener("click", onClick);

    // ── Mouse parallax ────────────────────────────────────────────────────────
    const onMouse = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    // ── Scroll (custom wheel, prevents page scroll) ───────────────────────────
    const onWheel = (e: WheelEvent) => {
      if (inLabRef.current || openSectionRef.current || sectionTransition?.active) return;
      e.preventDefault();
      if (autoScrollRef.current) {
        autoScrollRef.current = false;
        setAutoScroll(false);
      }
      targetScrollRef.current = Math.max(0, Math.min(1, targetScrollRef.current + e.deltaY * 0.00045));
    };
    window.addEventListener("wheel", onWheel, { passive: false });

    // Touch scroll
    let lastTouchY = 0;
    const onTouchStart = (e: TouchEvent) => { lastTouchY = e.touches[0].clientY; };
    const onTouchMove  = (e: TouchEvent) => {
      if (inLabRef.current || openSectionRef.current || sectionTransition?.active) return;
      e.preventDefault();
      if (autoScrollRef.current) {
        autoScrollRef.current = false;
        setAutoScroll(false);
      }
      const dy = lastTouchY - e.touches[0].clientY;
      targetScrollRef.current = Math.max(0, Math.min(1, targetScrollRef.current + dy * 0.003));
      lastTouchY = e.touches[0].clientY;
    };
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove",  onTouchMove,  { passive: false });

    // ── Resize ────────────────────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      composer.setSize(window.innerWidth, window.innerHeight);
      cinematicPass.uniforms.uAspect.value = window.innerWidth / window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    // ── Accessibility ─────────────────────────────────────────────────────────
    const isPaused  = { v: false };
    const noMotion  = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onVis     = () => { isPaused.v = document.hidden; };
    document.addEventListener("visibilitychange", onVis);

    // ── Lab zoom target ───────────────────────────────────────────────────────
    const labCamTarget = { pos: new THREE.Vector3(), look: new THREE.Vector3() };

    // ── Render loop ───────────────────────────────────────────────────────────
    let animId = 0;

    const tick = () => {
      animId = requestAnimationFrame(tick);
      if (isPaused.v) return;

      const now = performance.now();
      const dt = lastTickRef.current ? Math.min((now - lastTickRef.current) / 1000, 0.05) : 0.016;
      lastTickRef.current = now;

      const t    = performance.now() / 1000;
      const aLab = activeLabRef.current;

      if (autoScrollRef.current && aLab === null && !sectionTransition?.active) {
        // Ease the auto-scroll up to speed; the smoothing below already
        // decelerates the arrival, so no matching tail-off is needed.
        const p = targetScrollRef.current;
        const ramp = Math.min(1, p / 0.10);
        const eased = ramp * ramp * (3 - 2 * ramp);
        targetScrollRef.current = Math.min(1, p + dt * 0.115 * (0.25 + 0.75 * eased));
        if (targetScrollRef.current >= 0.9995) {
          targetScrollRef.current = 1;
          autoScrollRef.current = false;
          setAutoScroll(false);
        }
      }

      // ── Smooth scroll ──────────────────────────────────────────────────────
      scrollRef.current += (targetScrollRef.current - scrollRef.current) * damp(3.0, dt);
      const S = scrollRef.current;

      // Keep the audio mix tied to the camera (no-op while sound is muted).
      audioEngineRef.current?.setScroll(S);

      // ── Spoken welcome at the halfway point of an auto-scroll ─────────────
      // Latched so it fires once per run, not every frame past 0.5. The
      // Auto Scroll click resets the latch for the next run.
      if (autoScrollRef.current && S >= 0.5 && !welcomeSpokenRef.current) {
        welcomeSpokenRef.current = true;
        speakWelcome();
      }

      // ── Phase detection → React state update ─────────────────────────────
      const newPhase = S < 0.20 ? 0 : S < 0.45 ? 1 : S < 0.65 ? 2 : S < 0.82 ? 3 : 4;
      if (newPhase !== phaseRef.current) {
        phaseRef.current = newPhase;
        setScrollPhase(newPhase);
      }

      // ── Beat detection ───────────────────────────────────────────────────
      // Scoped to the intro, where the ambient audio plays. Drives the glow
      // only — never the brain's transform, so nothing ever jitters.
      const introAmount = noMotion ? 0 : 1 - THREE.MathUtils.smoothstep(S, 0.02, 0.20);

      let beat = 0;
      const analyser = analyserRef.current;
      const bins = audioBinsRef.current;
      if (analyser && bins) {
        analyser.getByteFrequencyData(bins);
        let sum = 0;
        const LOW_BINS = 8; // ~0-350Hz: the drone + heartbeat thumps
        for (let i = 0; i < LOW_BINS; i++) sum += bins[i];
        beat = sum / (LOW_BINS * 255);
      }
      // Gentle sine, not the heartbeat's sharp exponential attack — a snappy
      // envelope on a glow reads as a flicker.
      const softPulse = 0.5 + 0.5 * Math.sin(t * (2 * Math.PI / 4));
      beat = Math.max(beat, softPulse * 0.4);

      // ── Brain position + float ───────────────────────────────────────────
      // Keeps turning continuously, even on the nav screen — the old code
      // settled to a dead stop there so the DOM labels (once pinned to the
      // orbs' projected positions) wouldn't drift off their targets. The nav
      // cards are a fixed 2D layout now, not tied to the brain's rotation,
      // so nothing needs it to stop anymore.
      if (!noMotion && aLab === null) {
        brainSpinRef.current += dt * 0.06;
        brainGroup.rotation.y = BRAIN_YAW + brainSpinRef.current;
        brainGroup.position.y = Math.sin(t * (2 * Math.PI / 5)) * 0.025;
      }

      // ── Breathing (lab page only) ─────────────────────────────────────────
      // A slow, near-imperceptible scale pulse — ~6s per cycle — so the brain
      // never reads as a static prop on the lab page. Amplitude ramps in only
      // after 0.66, so at the intro (S ≈ 0) it is exactly zero: intro untouched.
      const breathPhase  = Math.sin(t * (2 * Math.PI / 6));
      const breathAmount = noMotion ? 0 : THREE.MathUtils.smoothstep(S, 0.66, 0.82);
      brainGroup.scale.setScalar(1 + breathPhase * 0.012 * breathAmount);

      // Soft glow swelling with the sound — light only, no movement.
      brainMat.emissiveIntensity = 0.05 + beat * introAmount * 0.08;

      // ── Lighting crossfade (redesign) ──────────────────────────────────────
      // Original rig owns the intro outright (0 at S=0, so nothing there
      // changes); the neutral studio rig takes over well before the lab page.
      const lightCrossfadeT = THREE.MathUtils.smoothstep(S, 0.2, 0.42);
      ambientLight.intensity   = 2.5  * (1 - lightCrossfadeT);
      hemiLight.intensity      = 0.7  * (1 - lightCrossfadeT);
      keyLight.intensity       = 0.85 * (1 - lightCrossfadeT);
      warmFill.intensity       = 1.1  * (1 - lightCrossfadeT);
      coolFill.intensity       = 1.05 * (1 - lightCrossfadeT);
      rimLight.intensity       = 0.4  * (1 - lightCrossfadeT);
      backBounce.intensity     = 0.3  * (1 - lightCrossfadeT);
      ambientNeutral.intensity     = 1.0  * lightCrossfadeT;
      hemiNeutral.intensity        = 0.4  * lightCrossfadeT;
      keyNeutral.intensity         = 1.7  * lightCrossfadeT;
      bottomFillNeutral.intensity  = 0.35 * lightCrossfadeT;
      rimNeutral.intensity         = 0.55 * lightCrossfadeT;

      // ── Brain material fade as the camera passes through ──────────────────
      // Solid → dissolves as the camera enters → invisible while inside.
      // The stylized intro brain (brainMat, magenta/cyan) does NOT re-form on
      // the far side any more — the lab page instead fades in a separate,
      // realistically-colored clone (labBrainMat) built in applyBrainModel.
      const introBrainOp =
        S < 0.40 ? 1 :
        S < 0.58 ? 1 - (S - 0.40) / 0.18 :
        0;

      // Reforms fully solid on the lab page — a real brain isn't translucent.
      const LAB_BRAIN_OP = 1;
      const labBrainFade = S < 0.66 ? 0 : Math.min(1, (S - 0.66) / 0.14);
      const labBrainOp   = labBrainFade * LAB_BRAIN_OP;

      const wireOp    = S > 0.40 && S < 0.65 ? Math.sin(((S - 0.40) / 0.25) * Math.PI) * 0.55 : 0;
      brainMat.opacity     = introBrainOp;
      brainWireMat.opacity = wireOp;
      labBrainMat.opacity  = labBrainOp;
      // Emissive breathes with the same 6s cycle, so the tissue glows softly
      // from within on the lab page.
      labBrainMat.emissiveIntensity = labBrainFade * (0.1 + (0.5 + 0.5 * breathPhase) * 0.12);
      if (brainMesh)     brainMesh.visible     = introBrainOp > 0.01;
      if (brainWireMesh) brainWireMesh.visible = wireOp > 0.01;
      if (brainGlowShell) brainGlowShell.visible = introBrainOp > 0.01;
      if (brainCyanShell) brainCyanShell.visible = introBrainOp > 0.01;
      if (labBrainMesh)   labBrainMesh.visible   = labBrainOp > 0.01;

      (brainGlowBackdrop.material as THREE.SpriteMaterial).opacity = labBrainFade;

      // ── Pathways fade in — thin, quiet connectors ──────────────────────────
      // 20% opacity at rest, brightening when the matching nav card is
      // hovered (hoveredLabRef, set from the DOM label's pointer events).
      const pathOp = S < 0.65 ? 0 : S < 0.82 ? (S - 0.65) / 0.17 : 1;
      pathwayGroup.visible = pathOp > 0.01;
      pathwayGroup.rotation.y = brainGroup.rotation.y;
      const hoveredLab = hoveredLabRef.current;
      pathwayMats.forEach((m, i) => {
        const active = i === hoveredLab;
        m.opacity = pathOp * (active ? 0.55 : 0.2);
      });

      // ── Lab portals (raycast targets only) ─────────────────────────────────
      // The nav cards are now a fixed 2D layout (see the "lab-labels" JSX),
      // not projected from these 3D orbs — so the orbs and the old 3D
      // pathway/ring stay invisible, kept only as click targets for
      // `onClick` raycasting against the brain.
      const labOp = S < 0.78 ? 0 : S < 1.0 ? (S - 0.78) / 0.22 : 1;
      labGroup.visible = labOp > 0.01;
      labGroup.rotation.y = brainGroup.rotation.y;
      labCores.forEach(m => { (m.material as THREE.MeshBasicMaterial).opacity = 0; });
      (orbitRing.material as THREE.MeshBasicMaterial).opacity = 0;

      // ── Background particles drift ────────────────────────────────────────
      // Untouched at S=0 (opacity stays exactly 0.35, matching the intro
      // exactly as before); fades out past the intro since the amber dust
      // doesn't fit the new light theme further into the journey.
      bgPts.rotation.y = t * 0.012;
      bgPts.rotation.x = Math.sin(t * 0.007) * 0.06;
      (bgPts.material as THREE.PointsMaterial).opacity = 0.35 * (1 - THREE.MathUtils.smoothstep(S, 0.1, 0.22));

      // Neural-wave lines fade in well past the intro.
      const waveOp = THREE.MathUtils.smoothstep(S, 0.15, 0.3) * 0.06;
      waveMats.forEach((m, i) => { m.opacity = waveOp * (0.7 + 0.3 * Math.sin(t * 0.05 + i)); });
      waveGroup.position.x = Math.sin(t * 0.01) * 0.4;

      // Ambient neuron network — same fade-in point as the wave lines.
      const neuronOp = THREE.MathUtils.smoothstep(S, 0.15, 0.3);
      neuronNodeMat.opacity = neuronOp * 0.45;
      neuronLinkMats.forEach((m, i) => { m.opacity = neuronOp * 0.14 * (0.6 + 0.4 * Math.sin(t * 0.08 + i)); });
      neuronGroup.rotation.y = t * 0.003;

      // ── Camera: section zoom-transition OR lab zoom OR scroll path ─────────
      if (sectionTransition && sectionTransition.active) {
        const elapsed = performance.now() - sectionTransition.start;
        const raw = Math.min(1, elapsed / sectionTransition.duration);
        const p   = raw * raw * (3 - 2 * raw); // smoothstep ease

        const target = sectionTransition.target;
        const fromTarget = sectionTransition.startPos.clone().sub(target);
        const startRadius = Math.max(fromTarget.length(), 0.4);
        const endRadius   = 0.55; // close, zoomed-in distance from target
        const radius = THREE.MathUtils.lerp(startRadius, endRadius, p);

        const orbitAngle  = p * Math.PI * 0.6; // ~108° sweep around the target
        const orbitedDir  = fromTarget.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), orbitAngle);
        const newPos = target.clone().add(orbitedDir.multiplyScalar(radius));
        newPos.y += 0.06;

        camera.position.copy(newPos);
        camera.lookAt(target);
        camera.rotateZ(Math.sin(p * Math.PI) * 0.045); // subtle cinematic roll

        if (raw >= 1) {
          sectionTransition.active = false;
          const finishedId = sectionTransition.sectionId;
          sectionTransition = null;
          openSectionOverlay(finishedId);
        }
      } else if (aLab !== null) {
        const labPos    = LABS[aLab].pos;
        const camOffset = new THREE.Vector3(0, 0.1, 1.4);
        labCamTarget.pos.copy(labPos).add(camOffset);
        labCamTarget.look.copy(labPos);

        const labRate = damp(4.0, dt);
        camera.position.lerp(labCamTarget.pos, labRate);
        const currentLook = new THREE.Vector3();
        camera.getWorldDirection(currentLook);
        const targetLook = labCamTarget.look.clone().sub(camera.position).normalize();
        const newDir = currentLook.lerp(targetLook, labRate);
        camera.lookAt(camera.position.clone().add(newDir));

        if (labEnvs[aLab]) {
          labEnvs[aLab].position.copy(labPos);
          labEnvs[aLab].visible = true;
          labEnvs[aLab].rotation.y = t * 0.4;
        }
      } else {
        labEnvs.forEach(e => { e.visible = false; });

        const { pos, look } = lerpCam(S);
        const tPos = new THREE.Vector3(pos[0], pos[1], pos[2]);
        const tLook = new THREE.Vector3(look[0], look[1], look[2]);

        const camRate = damp(5.5, dt);
        camera.position.lerp(tPos, camRate);

        const MAX = 6 * Math.PI / 180;
        const parallaxRate = damp(3.6, dt);
        parallaxGroup.rotation.y += (mouseRef.current.x * MAX        - parallaxGroup.rotation.y) * parallaxRate;
        parallaxGroup.rotation.x += (-mouseRef.current.y * MAX * 0.5 - parallaxGroup.rotation.x) * parallaxRate;

        const cl = new THREE.Vector3(); camera.getWorldDirection(cl);
        const tl = tLook.clone().sub(camera.position).normalize();
        camera.lookAt(camera.position.clone().add(cl.lerp(tl, camRate)));
      }

      // Cinematic post-processing ramps in with the lab page — to guarantee
      // the intro is pixel-identical to before, skip the composer entirely
      // until there's something to do. renderer.toneMapping is left exactly
      // as-is for both branches, so the RenderPass inside the composer bakes
      // the same ACES curve into its output that the plain render path does.
      const postAmount = labBrainFade;
      if (postAmount > 0.005) {
        bloomPass.strength = 0; // no bloom — premium/matte, not neon
        cinematicPass.uniforms.uAmount.value = postAmount;
        cinematicPass.uniforms.uTime.value = t;
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
    };

    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("wheel",    onWheel);
      window.removeEventListener("resize",   onResize);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove",  onTouchMove);
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("click", onClick);
      renderer.dispose();
      composer.dispose();
      brainMat.dispose();
      labBrainMat.dispose();
      brainPartMaterials.forEach(material => material.dispose());
      waveGroup.children.forEach(c => { if (c instanceof THREE.Line) c.geometry.dispose(); });
      waveMats.forEach(m => m.dispose());
      neuronNodeGeo.dispose();
      neuronNodeMat.dispose();
      neuronGroup.children.forEach(c => { if (c instanceof THREE.Line) c.geometry.dispose(); });
      neuronLinkMats.forEach(m => m.dispose());
      glowTex.dispose();
      (brainGlowBackdrop.material as THREE.SpriteMaterial).dispose();
    };
  }, [brainParts, openSectionOverlay, speakWelcome]);

  // ── UI ─────────────────────────────────────────────────────────────────────

  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden", background: "radial-gradient(130% 80% at 50% -10%, #101828 0%, #080C16 46%, #030509 100%)", cursor: scrollPhase >= 4 ? "pointer" : "default" }}>

      {/* Ambient backdrop — sits behind the canvas. Styles: styles/background.css */}
      <div className={`rb-bg${scrollPhase !== 0 ? " rb-bg--hidden" : ""}`} aria-hidden="true">
        <div className="rb-vignette" />
        <div className="rb-grain" />
      </div>

      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1 }} />

      {/* Wordmark — persistent brand mark for the journey. Hidden inside labs
          and section overlays, which carry their own compact wordmark via
          SectionShell (styles/section.css .sec__wordmark). */}
      <AnimatePresence>
        {loadState === "ready" && activeLab === null && !openSection && (
          <motion.div
            key="wordmark"
            className="absolute pointer-events-none"
            style={{ zIndex: 40, top: "5vh", left: "4vw", display: "flex", alignItems: "center", gap: 12 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <span style={{ position: "relative", width: 30, height: 30, flexShrink: 0 }}>
              <Brain size={30} strokeWidth={1.6} style={{ position: "absolute", inset: 0, color: "#B14CE0", clipPath: "inset(0 50% 0 0)" }} />
              <Brain size={30} strokeWidth={1.6} style={{ position: "absolute", inset: 0, color: "#3FE0D0", clipPath: "inset(0 0 0 50%)" }} />
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.02rem", fontWeight: 700, letterSpacing: "0.08em", color: "#F5F8FF", lineHeight: 1 }}>
                RIAURA
              </span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.5rem", fontWeight: 600, letterSpacing: "0.16em", color: "rgba(169,180,199,0.65)", textTransform: "uppercase", lineHeight: 1 }}>
                Human Intelligence Ecosystem
              </span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => {
          const next = !autoScroll;
          setAutoScroll(next);
          autoScrollRef.current = next;
          // Re-arm the halfway welcome for this run; stopping cuts it short,
          // including any sting/voice still queued behind a timer.
          welcomeSpokenRef.current = false;
          if (!next) {
            welcomeTimersRef.current.forEach(clearTimeout);
            welcomeTimersRef.current = [];
            welcomeCtxRef.current?.close().catch(() => { /* already closed */ });
            welcomeCtxRef.current = null;
            if (typeof window !== "undefined" && "speechSynthesis" in window) {
              window.speechSynthesis.cancel();
            }
          }
          if (next && !inLabRef.current) {
            targetScrollRef.current = 0;
          }
        }}
        className="absolute pointer-events-auto"
        style={{
          zIndex: 40,
          top: "6vh",
          right: "4vw",
          display: "flex",
          alignItems: "center",
          gap: 9,
          padding: "12px 20px",
          borderRadius: "999px",
          // Deliberately literal values here, not the shared --glass-skin/
          // --clay-lift tokens (those now serve the light redesign) — this
          // control is visible from the intro onward, and the intro must
          // render exactly as it always has. scrollPhase === 0 keeps its
          // original dark-glass look; everything past it gets the new
          // light-glass look.
          border: autoScroll
            ? "1px solid rgba(120,220,255,0.55)"
            : "1px solid rgba(255,255,255,0.14)",
          background: autoScroll
            ? "linear-gradient(160deg, rgba(255,91,213,0.34), rgba(52,230,255,0.26)), rgba(255,255,255,0.12)"
            : "linear-gradient(155deg, rgba(255,255,255,0.11), rgba(255,255,255,0.02)), rgba(12,12,14,0.64)",
          color: "white",
          backdropFilter: "blur(20px) saturate(150%)",
          WebkitBackdropFilter: "blur(20px) saturate(150%)",
          boxShadow: autoScroll
            ? "inset 0 2px 2px rgba(255,255,255,0.32), inset 0 -4px 8px rgba(0,0,0,0.28), 0 16px 34px -12px rgba(0,0,0,0.7), 0 0 30px -6px rgba(79,230,255,0.4)"
            : "0 16px 34px -14px rgba(0,0,0,0.85), inset 0 2px 2px rgba(255,255,255,0.26)",
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.65rem",
          fontWeight: 700,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          cursor: "pointer",
        }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        <span
          className={autoScroll ? "rb-heart-pulse" : undefined}
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: autoScroll ? "#5AEBFF" : "rgba(255,255,255,0.4)",
            boxShadow: autoScroll ? "0 0 8px #5AEBFF" : "none",
            flexShrink: 0,
          }}
        />
        {autoScroll ? "Stop Auto Scroll" : "Auto Scroll"}
      </motion.button>

      {/* Sound toggle — one control for the whole audio engine (drone, blood,
          whoosh, heartbeat). Visible for the length of the journey so it can
          always be switched off, and hidden once a lab or section takes over.
          Off by default: browsers block unprompted audio, and surprise sound on
          page load is hostile regardless. */}
      <AnimatePresence>
        {loadState === "ready" && activeLab === null && !openSection && (
          <motion.button
            key="sound-toggle"
            onClick={() => setSoundOn(v => !v)}
            aria-label={soundOn ? "Mute sound" : "Play sound"}
            className="absolute pointer-events-auto"
            style={{
              zIndex: 40,
              top: "13vh",
              left: "4vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 44,
              height: 44,
              borderRadius: "999px",
              // Same "don't touch the intro" reasoning as the Auto Scroll
              // button above — literal values, not the shared tokens.
              border: soundOn
                ? "1px solid rgba(120,220,255,0.55)"
                : "1px solid rgba(255,255,255,0.14)",
              background: soundOn
                ? "linear-gradient(160deg, rgba(255,91,213,0.34), rgba(52,230,255,0.26)), rgba(255,255,255,0.12)"
                : "linear-gradient(155deg, rgba(255,255,255,0.11), rgba(255,255,255,0.02)), rgba(12,12,14,0.64)",
              color: "white",
              backdropFilter: "blur(20px) saturate(150%)",
              WebkitBackdropFilter: "blur(20px) saturate(150%)",
              boxShadow: soundOn
                ? "inset 0 2px 2px rgba(255,255,255,0.32), inset 0 -4px 8px rgba(0,0,0,0.28), 0 16px 34px -12px rgba(0,0,0,0.7), 0 0 30px -6px rgba(79,230,255,0.4)"
                : "0 16px 34px -14px rgba(0,0,0,0.85), inset 0 2px 2px rgba(255,255,255,0.26)",
              cursor: "pointer",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
          >
            {soundOn
              ? <Volume2 size={17} strokeWidth={1.7} className="rb-heart-pulse" />
              : <VolumeX size={17} strokeWidth={1.7} />}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Loading overlay */}
      <AnimatePresence>
        {loadState === "loading" && (
          <motion.div key="loading" className="absolute inset-0 flex flex-col items-center justify-center"
            style={{ zIndex: 50, background: "#020617" }}
            exit={{ opacity: 0 }} transition={{ duration: 0.9 }}>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
              style={{ width: 56, height: 56, borderRadius: "50%", border: "2px solid transparent", borderTopColor: "#3FE0D0", borderRightColor: "rgba(63,224,208,0.2)", marginBottom: 20 }} />
            <p style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.7rem", letterSpacing: "0.28em", color: "rgba(169,180,199,0.55)", textTransform: "uppercase" }}>
              Initialising
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phase 0: Intro */}
      <AnimatePresence>
        {scrollPhase === 0 && loadState === "ready" && (
          <motion.div key="intro" className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
            style={{ zIndex: 20, mixBlendMode: "screen" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
            <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(2.8rem,6vw,5.5rem)", fontWeight: 900, letterSpacing: "0.35em", color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.86)", textShadow: "0 0 80px rgba(63,224,208,0.22), 0 0 24px rgba(255,91,213,0.18)", textAlign: "center", lineHeight: 1, margin: 0 }}>
              RIAURA
            </h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "clamp(0.65rem,1.4vw,0.88rem)", fontWeight: 600, letterSpacing: "0.32em", color: "rgba(169,180,199,0.82)", textTransform: "uppercase", marginTop: "16px", textAlign: "center" }}>
              Human Intelligence Mapping System
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phase 1: "Enter" cue */}
      <AnimatePresence>
        {scrollPhase === 1 && (
          <motion.div key="enter" className="absolute inset-0 flex items-end justify-center pointer-events-none"
            style={{ zIndex: 20, paddingBottom: "12vh" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.28em", color: "rgba(63,224,208,0.7)", textTransform: "uppercase", textAlign: "center" }}>
              Entering Neural Network
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lab labels — the navigation. A fixed two-column layout (left: Home/
          Company/Contact, right: Products/Franchise/About Us/Blog) rather
          than positions projected from the 3D orbs, so it reads as a stable
          diagram instead of drifting with the brain's rotation. Clicking one
          opens that lab's section subpage. */}
      {/* Faint concentric rings behind the brain, purely decorative. */}
      <div className={`brain-rings${scrollPhase === 4 ? " brain-rings--visible" : ""}`} style={{ width: "34vw", height: "34vw" }} aria-hidden="true" />
      <div className={`brain-rings${scrollPhase === 4 ? " brain-rings--visible" : ""}`} style={{ width: "46vw", height: "46vw" }} aria-hidden="true" />
      <div className={`brain-rings${scrollPhase === 4 ? " brain-rings--visible" : ""}`} style={{ width: "58vw", height: "58vw" }} aria-hidden="true" />

      <div className="lab-labels" aria-hidden={scrollPhase !== 4}>
        <svg className="lab-connectors" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
          {LABS.map((lab, i) => {
            const p = NAV_LAYOUT[i];
            return (
              <path
                key={lab.name}
                d={p.path}
                fill="none"
                stroke={lab.color}
                strokeWidth="0.12"
                opacity={scrollPhase === 4 ? 0.35 : 0}
              />
            );
          })}
          {LABS.map((lab, i) => {
            const p = NAV_LAYOUT[i];
            return (
              <circle
                key={`${lab.name}-dot`}
                cx={p.dot[0]}
                cy={p.dot[1]}
                r="0.5"
                fill={lab.color}
                opacity={scrollPhase === 4 ? 0.9 : 0}
              />
            );
          })}
        </svg>
        {LABS.map((lab, i) => {
          const Icon = LAB_ICONS[i];
          const p = NAV_LAYOUT[i];
          return (
            <button
              key={lab.name}
              className="lab-label"
              style={{
                "--c": lab.color,
                top: p.top,
                left: p.left,
                opacity: scrollPhase === 4 ? 1 : 0,
                pointerEvents: scrollPhase === 4 ? "auto" : "none",
              } as React.CSSProperties}
              onClick={() => openSectionOverlay(lab.sectionId)}
              onPointerEnter={() => { hoveredLabRef.current = i; }}
              onPointerLeave={() => { if (hoveredLabRef.current === i) hoveredLabRef.current = null; }}
              onFocus={() => { hoveredLabRef.current = i; }}
              onBlur={() => { if (hoveredLabRef.current === i) hoveredLabRef.current = null; }}
              tabIndex={scrollPhase === 4 ? 0 : -1}
            >
              <span className="lab-label__inner" style={{ animationDelay: `${i * -0.7}s` }}>
                <span className="lab-label__icon"><Icon size={20} strokeWidth={1.7} /></span>
                <span className="lab-label__text">
                  <span className="lab-label__name">{lab.navLabel}</span>
                  <span className="lab-label__desc">{lab.navDesc}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Phase 4: heading below the brain */}
      <AnimatePresence>
        {scrollPhase === 4 && activeLab === null && (
          <motion.div key="labs-hint" className="absolute pointer-events-none"
            style={{ zIndex: 20, top: "83vh", left: "50%", transform: "translate(-50%, -50%)", textAlign: "center" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
            <p style={{ margin: 0, fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.25em", color: "#8FA0C0", textTransform: "uppercase" }}>
              Click a pathway to
            </p>
            <h2
              style={{
                margin: "10px 0 0",
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)",
                fontWeight: 700,
                letterSpacing: "-0.01em",
                color: "#F5F8FF",
              }}
            >
              Explore a{" "}
              <span
                style={{
                  background: "linear-gradient(120deg, #3FE0D0 0%, #7A5CFF 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Lab
              </span>
            </h2>
            <div
              style={{
                width: 56,
                height: 3,
                margin: "18px auto 0",
                borderRadius: 3,
                background: "linear-gradient(90deg, #3FE0D0, #7A5CFF)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phase 4: scroll hint below the heading */}
      <AnimatePresence>
        {scrollPhase === 4 && activeLab === null && (
          <motion.div key="phase4-scroll-hint" className="absolute pointer-events-none flex flex-col items-center"
            style={{ zIndex: 20, bottom: "5vh", left: "50%", transform: "translateX(-50%)", gap: 8 }}
            initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.4, 1] }} exit={{ opacity: 0, transition: { duration: 0.4 } }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}>
            <Mouse size={18} strokeWidth={1.5} color="#9CA3AF" />
            <p style={{ margin: 0, fontFamily: "'Inter', sans-serif", fontSize: "0.58rem", fontWeight: 600, letterSpacing: "0.22em", color: "#9CA3AF", textTransform: "uppercase" }}>
              Scroll to explore
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lab section overlay */}
      <AnimatePresence>
        {activeLab !== null && (
          <LabSection
            key={`lab-${activeLab}`}
            lab={LABS[activeLab]}
            onClose={exitLab}
          />
        )}
      </AnimatePresence>

      {/* Section overlay — opens directly when a brain region is clicked */}
      <AnimatePresence>
        {ActiveSectionComponent && openSection && (
          <ActiveSectionComponent
            key={openSection}
            onClose={closeSectionOverlay}
            onEnterLab={enterLab}
            {...(openSection === "programs"
              ? { onSelect: (id: string) => { if (id === "events") openSectionOverlay("events"); } }
              : {})}
          />
        )}
      </AnimatePresence>

      {/* Scroll indicator (phase 0) */}
      <AnimatePresence>
        {scrollPhase === 0 && loadState === "ready" && (
          <motion.div key="scroll-hint" className="absolute pointer-events-none flex flex-col items-center"
            style={{ zIndex: 20, bottom: "7vh", left: "50%", transform: "translateX(-50%)" }}
            initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.4, 1] }} exit={{ opacity: 0, transition: { duration: 0.4 } }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}>
            <div style={{ width: 1.5, height: 32, background: "linear-gradient(to bottom, transparent, rgba(63,224,208,0.6))", marginBottom: 6 }} />
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.58rem", fontWeight: 600, letterSpacing: "0.22em", color: "rgba(169,180,199,0.45)", textTransform: "uppercase" }}>
              Scroll
            </p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}