import React from 'react';
import { ArrowUpRight, Brain, Zap, Heart, Activity, Eye, Ear, MessageSquare, Compass } from 'lucide-react';
import { BrainStructure } from '../../types/brain';
import { BRAIN_STRUCTURES } from '../../data/brainData';

interface BrainFunctionsProps {
  onSelectStructure: (structure: BrainStructure) => void;
}

interface FunctionItem {
  id: string;
  targetStructureId: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  mechanisms: string[];
  anatomicalBasis: string;
  icon: React.ElementType;
}

const BRAIN_FUNCTIONS: FunctionItem[] = [
  {
    id: 'memory',
    targetStructureId: 'Brain-limbic_system-hippocampus-hippocampus',
    category: 'Cognitive Architecture',
    title: 'Memory Consolidation',
    subtitle: 'From Transient Working State to Synaptic Permanence',
    description: 'Memory is not stored in a single repository; rather, sensory perceptions are gathered in the neocortex and funneled via the entorhinal cortex into the hippocampus. Here, long-term potentiation (LTP) strengthens synaptic connections before slow-wave sleep replays memories back to cortical networks for permanent archival.',
    mechanisms: ['Long-Term Potentiation (LTP)', 'Sleep-Dependent Replay', 'Pattern Separation', 'Dentate Gyrus Neurogenesis'],
    anatomicalBasis: 'Hippocampus, Entorhinal Cortex, Prefrontal Neocortex',
    icon: Brain,
  },
  {
    id: 'decision',
    targetStructureId: 'frontal-lobe',
    category: 'Executive Volition',
    title: 'Decision-Making & Volition',
    subtitle: 'Executive Gating, Value Assessment & Forethought',
    description: 'Executive choice requires reconciling sensory predictions, historical emotional associations, and prospective outcome simulations. The prefrontal and orbitofrontal cortices compute probabilistic reward-cost trade-offs while suppressing instinctual reflexes from the amygdala.',
    mechanisms: ['Risk-Reward Optimization', 'Response Inhibition', 'Prospective Mental Simulation', 'Working Memory Buffering'],
    anatomicalBasis: 'Prefrontal Cortex, Orbitofrontal Cortex, Ventral Striatum',
    icon: Compass,
  },
  {
    id: 'emotions',
    targetStructureId: 'Brain-limbic_system-amygdala',
    category: 'Affective Circuitry',
    title: 'Affect & Emotional Valence',
    subtitle: 'Threat Appraisal, Social Salience & Autonomic Arousal',
    description: 'The amygdala acts as a rapid sentinel, scanning incoming sensory signals before conscious perception fully forms. It triggers sympathetic fight-or-flight cascades via hypothalamic projections, while the anterior cingulate cortex evaluates emotional conflict.',
    mechanisms: ['Immediate Threat Salience', 'Autonomic Sympathetic Priming', 'Emotional Conditioning', 'Facial Expression Appraisal'],
    anatomicalBasis: 'Amygdala, Hypothalamus, Anterior Cingulate Gyrus',
    icon: Heart,
  },
  {
    id: 'movement',
    targetStructureId: 'Brain-cerebellum',
    category: 'Motor Execution',
    title: 'Motor Coordination & Grace',
    subtitle: 'Millisecond Error-Correction & Procedural Fluency',
    description: 'While the primary motor cortex generates the initial plan for muscle contraction, intentional movement requires real-time calibration. The basal ganglia release the brake on desired movement sequences while the cerebellum calculates sensory discrepancies to adjust muscle tone on the fly.',
    mechanisms: ['Sensorimotor Error Correction', 'Inhibitory Gating via Globus Pallidus', 'Vestibulospinal Reflex Calibration', 'Procedural Muscle Memory'],
    anatomicalBasis: 'Primary Motor Cortex, Cerebellum, Basal Ganglia',
    icon: Activity,
  },
  {
    id: 'language',
    targetStructureId: 'frontal-lobe',
    category: 'Linguistic Network',
    title: 'Language & Semantic Syntax',
    subtitle: 'Decoding Meaning and Articulating Complex Thought',
    description: 'Human language relies on an arc of white matter (the arcuate fasciculus) linking auditory and visual decoding in Wernicke\'s area with motor speech programming in Broca\'s area. This distributed circuitry allows words to be recognized, parsed for syntactic grammar, and spoken seamlessly.',
    mechanisms: ['Syntactic Parsing', 'Phonological Decoding', 'Speech Motor Articulation', 'Semantic Lexicon Retrieval'],
    anatomicalBasis: 'Broca\'s Area, Wernicke\'s Area, Arcuate Fasciculus',
    icon: MessageSquare,
  },
  {
    id: 'vision',
    targetStructureId: 'occipital-lobe',
    category: 'Sensory Decoding',
    title: 'Vision & Retinotopic Reconstruction',
    subtitle: 'Decoding Spatial Reality from Photons to Perception',
    description: 'Over 30% of the cerebral cortex participates in visual analysis. Photons hitting the retina are channeled via the optic nerve and thalamic LGN to the primary visual cortex (V1), which decomposes the scene into spatial frequencies before bifurcating into dorsal ("where") and ventral ("what") processing streams.',
    mechanisms: ['Spatial Orientation Columns', 'Dorsal Action Stream (Where)', 'Ventral Object Stream (What)', 'Retinotopic Coordinate Synthesis'],
    anatomicalBasis: 'Striate Cortex (V1), Optic Nerve, Lateral Geniculate Nucleus',
    icon: Eye,
  },
];

export const BrainFunctions: React.FC<BrainFunctionsProps> = ({ onSelectStructure }) => {
  const handleInspect = (structureId: string) => {
    const struct = BRAIN_STRUCTURES.find(
      (s) => s.id === structureId || s.meshId === structureId
    );
    if (struct) {
      onSelectStructure(struct);
      const el = document.getElementById('explorer');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="functions" className="relative w-full py-24 sm:py-32 bg-[#F5F5F3] border-t border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-16 border-b border-[#E5E5E5]">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-[#747C89] font-semibold">
              Section 04 · Cognitive Neuroscience
            </span>
            <h2 className="text-section font-light text-[#171717] tracking-tight">
              Understand <span className="font-semibold">Brain Functions.</span>
            </h2>
          </div>
          <p className="text-sm text-[#666666] max-w-md leading-relaxed font-normal">
            Editorial examination of how interconnected neural networks produce memory, decision-making, emotion, coordination, and language.
          </p>
        </div>

        {/* Alternating Editorial Showcase */}
        <div className="divide-y divide-[#E5E5E5] pt-4">
          {BRAIN_FUNCTIONS.map((func, idx) => {
            const Icon = func.icon;
            const isEven = idx % 2 === 0;
            return (
              <div
                key={func.id}
                className={`py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Text Storytelling Column */}
                <div className={`space-y-6 ${isEven ? 'lg:col-span-7' : 'lg:col-span-7 lg:order-2'}`}>
                  <div className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#747C89]">
                      {func.category}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-light text-[#171717] tracking-tight">
                      {func.title}
                    </h3>
                    <p className="text-sm font-medium text-[#747C89]">
                      {func.subtitle}
                    </p>
                  </div>

                  <p className="text-base text-[#555555] leading-relaxed font-normal">
                    {func.description}
                  </p>

                  {/* Mechanisms Badges */}
                  <div className="space-y-2 pt-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]">
                      Neural Mechanisms
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {func.mechanisms.map((mech, mIdx) => (
                        <span
                          key={mIdx}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-white text-[#171717] border border-[#E5E5E5] shadow-xs"
                        >
                          {mech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => handleInspect(func.targetStructureId)}
                      className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#171717] text-white hover:bg-[#333333] transition-all duration-200"
                    >
                      <span>Inspect 3D Circuitry</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>

                {/* Editorial Visual Info Card */}
                <div className={`p-8 sm:p-10 rounded-3xl bg-white border border-[#E5E5E5] shadow-[0_20px_48px_rgba(0,0,0,0.04)] space-y-6 ${isEven ? 'lg:col-span-5' : 'lg:col-span-5 lg:order-1'}`}>
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#F5F5F3] border border-[#E5E5E5] flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#171717]" />
                    </div>
                    <span className="text-xs font-mono font-medium text-[#747C89] uppercase tracking-wider">
                      Module {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                  </div>

                  <div className="space-y-3 pt-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#929292]">
                      Key Anatomical Substrates
                    </p>
                    <p className="text-xl font-medium text-[#171717] leading-snug">
                      {func.anatomicalBasis}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#EBECE9] text-xs text-[#666666] leading-relaxed">
                    Continuous feedback loops between cortical processing hubs and deep subcortical nuclei preserve functional adaptability without sacrificing biological stability.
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
