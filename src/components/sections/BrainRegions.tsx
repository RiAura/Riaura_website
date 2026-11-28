import React from 'react';
import { ArrowUpRight, Layers, Eye, Cpu, Radio, Shield, Zap } from 'lucide-react';
import { BrainStructure } from '../../types/brain';
import { BRAIN_STRUCTURES } from '../../data/brainData';

interface BrainRegionsProps {
  onSelectRegion: (structure: BrainStructure) => void;
}

interface RegionCard {
  id: string;
  structureId: string;
  title: string;
  subtitle: string;
  category: string;
  neurons: string;
  description: string;
  keyFunctions: string[];
  icon: React.ElementType;
}

const MAJOR_REGIONS: RegionCard[] = [
  {
    id: 'cerebrum',
    structureId: 'Brain-cerebral_hemisphere-left',
    title: 'Cerebrum & Cortex',
    subtitle: 'The Seat of Human Consciousness',
    category: 'Telencephalon',
    neurons: '16 Billion',
    description: 'The outermost and largest brain division, featuring intricate sulci and gyri that orchestrate conscious perception, language, volition, abstract thought, and emotional intellect.',
    keyFunctions: ['Conscious Volition', 'Higher Cognition', 'Sensory Perception', 'Language Processing'],
    icon: Layers,
  },
  {
    id: 'frontal',
    structureId: 'frontal-lobe',
    title: 'Frontal Lobe',
    subtitle: 'Executive Command & Motor Action',
    category: 'Cortical Lobe',
    neurons: 'Largest Lobe',
    description: 'Governs executive functions, working memory, impulse control, problem solving, expressive speech (Broca\'s area), and directs all intentional muscular contractions via the motor cortex.',
    keyFunctions: ['Executive Planning', 'Motor Control', 'Working Memory', 'Social Conduct'],
    icon: Cpu,
  },
  {
    id: 'parietal',
    structureId: 'parietal-lobe',
    title: 'Parietal Lobe',
    subtitle: 'Somatosensory & Spatial Calculation',
    category: 'Cortical Lobe',
    neurons: 'Multimodal Hub',
    description: 'Synthesizes somatic sensations—touch, temperature, pressure, and proprioception—with visual coordinates to maintain an accurate internal map of external space and physical posture.',
    keyFunctions: ['Somatosensation', 'Proprioception', 'Visuospatial Integration', 'Calculation'],
    icon: Radio,
  },
  {
    id: 'temporal',
    structureId: 'temporal-lobe',
    title: 'Temporal Lobe',
    subtitle: 'Acoustic Processing & Memory Encoding',
    category: 'Cortical Lobe',
    neurons: 'Bilateral Hub',
    description: 'Processes auditory signals, interprets semantic language comprehension (Wernicke\'s area), recognizes faces (fusiform face area), and interfaces with the hippocampus for episodic memory consolidation.',
    keyFunctions: ['Auditory Processing', 'Language Semantics', 'Facial Recognition', 'Memory Formation'],
    icon: Zap,
  },
  {
    id: 'occipital',
    structureId: 'occipital-lobe',
    title: 'Occipital Lobe',
    subtitle: 'Retinotopic Visual Interpretation',
    category: 'Cortical Lobe',
    neurons: 'Visual Cortex',
    description: 'Dedicated entirely to vision, transforming retinotopic signals from the eyes into perceived edges, contours, motion, spatial depth, and vivid chromatic color spectrums.',
    keyFunctions: ['Visual Decoding', 'Retinotopic Mapping', 'Motion Tracking', 'Color Discrimination'],
    icon: Eye,
  },
  {
    id: 'cerebellum',
    structureId: 'Brain-cerebellum',
    title: 'Cerebellum',
    subtitle: 'Motor Coordination & Procedural Mastery',
    category: 'Metencephalon',
    neurons: '70 Billion',
    description: 'Resembling a dense cauliflower, the "little brain" harbors over half of all neurons in the human brain. It executes real-time sensory error correction, ensuring fluid physical grace and balance.',
    keyFunctions: ['Motor Coordination', 'Procedural Mastery', 'Postural Equilibrium', 'Micro-Timing'],
    icon: Shield,
  },
  {
    id: 'brainstem',
    structureId: 'Brain-brain_stem-medulla_oblongata',
    title: 'Brainstem',
    subtitle: 'Autonomic Life Support & Neural Conduit',
    category: 'Vital Center',
    neurons: 'Core Vital Hub',
    description: 'Comprising the midbrain, pons, and medulla oblongata, the brainstem bridges the cerebrum with the spinal cord while autoregulating cardiovascular rhythm, breathing, and the sleep-wake cycle.',
    keyFunctions: ['Cardiovascular Pace', 'Respiratory Rhythm', 'Ascending Reticular Arousal', 'Cranial Nerves III–XII'],
    icon: Zap,
  },
];

export const BrainRegions: React.FC<BrainRegionsProps> = ({ onSelectRegion }) => {
  const handleClick = (structureId: string) => {
    const struct = BRAIN_STRUCTURES.find(
      (s) => s.id === structureId || s.meshId === structureId
    );
    if (struct) {
      onSelectRegion(struct);
      // Smooth scroll to 3D explorer
      const el = document.getElementById('explorer');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="anatomy" className="relative w-full py-24 sm:py-32 bg-white border-t border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E5E5E5]">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-[#747C89] font-semibold">
              Section 03 · Structural Anatomy
            </span>
            <h2 className="text-section font-light text-[#171717] tracking-tight">
              Major Regions of the <span className="font-semibold">Human Brain.</span>
            </h2>
          </div>
          <p className="text-sm text-[#666666] max-w-md leading-relaxed font-normal">
            Select any region below to inspect its geometry, zoom the 3D camera, and explore its localized functional circuitry in real time.
          </p>
        </div>

        {/* Region Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-12">
          {MAJOR_REGIONS.map((region, idx) => {
            const Icon = region.icon;
            return (
              <div
                key={region.id}
                onClick={() => handleClick(region.structureId)}
                className="group relative p-8 rounded-2xl bg-[#F8F9FA] hover:bg-white border border-[#EBECE9] hover:border-[#171717] transition-all duration-300 shadow-sm hover:shadow-[0_16px_40px_rgba(0,0,0,0.06)] cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#747C89]">
                      {region.category}
                    </span>
                    <span className="text-xs font-mono font-medium text-[#171717] px-2 py-0.5 rounded bg-white border border-[#E5E5E5]">
                      {region.neurons}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#171717] tracking-tight group-hover:text-[#171717] flex items-center justify-between">
                      <span>{region.title}</span>
                      <ArrowUpRight className="w-5 h-5 text-[#929292] group-hover:text-[#171717] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </h3>
                    <p className="text-xs font-medium text-[#747C89]">
                      {region.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[#666666] leading-relaxed font-normal pt-1">
                    {region.description}
                  </p>
                </div>

                {/* Key Functions Tags */}
                <div className="pt-6 border-t border-[#EBECE9] mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {region.keyFunctions.map((fn, fIdx) => (
                      <span
                        key={fIdx}
                        className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-white group-hover:bg-[#F5F5F3] text-[#444444] border border-[#E5E5E5] transition-colors"
                      >
                        {fn}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
