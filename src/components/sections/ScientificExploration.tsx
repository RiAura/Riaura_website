import React from 'react';
import { Network, GitBranch, Cpu, Waves, Sparkles, Binary } from 'lucide-react';

export const ScientificExploration: React.FC = () => {
  const topics = [
    {
      icon: Network,
      title: 'Axonal Connectomics',
      tag: 'White Matter Architecture',
      description: 'Over 150,000 kilometers of myelinated axonal highways form the human connectome. Bundles such as the corpus callosum and superior longitudinal fasciculus transmit high-velocity action potentials at speeds exceeding 100 meters per second.',
      stat: '150,000+ km',
      statLabel: 'Axonal Wiring Length',
    },
    {
      icon: Waves,
      title: 'Neural Oscillations & Coherence',
      tag: 'Electrophysiological Synchrony',
      description: 'Cognitive operations emerge through synchronized oscillatory rhythms: Gamma oscillations (30–80 Hz) bind localized perceptions into unified conscious moments, while Theta and Alpha rhythms orchestrate memory retrieval and sensory gating.',
      stat: '0.5 – 100 Hz',
      statLabel: 'Spectral Rhythmic Band',
    },
    {
      icon: GitBranch,
      title: 'Hebbian Neuroplasticity',
      tag: 'Synaptic Adaptation',
      description: '"Neurons that fire together, wire together." Long-term potentiation and structural dendritic spine remodeling allow the brain to constantly reorganize synaptic weights in response to learning, experiential enrichment, and injury recovery.',
      stat: '10^15',
      statLabel: 'Synaptic Computations/Sec',
    },
    {
      icon: Cpu,
      title: 'Triple Network Model',
      tag: 'Macroscale Brain States',
      description: 'Conscious cognition toggles between three core large-scale networks: the Default Mode Network (self-reflection, daydreaming), the Executive Control Network (focused problem-solving), and the Salience Network (switching attention based on homeostatic cues).',
      stat: '3 Core',
      statLabel: 'Dynamic Global Networks',
    },
  ];

  return (
    <section id="science" className="relative w-full py-24 sm:py-32 bg-[#151515] text-white overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#C5A880]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#747C89]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-16 border-b border-[#2A2A2A]">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A880]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Section 05 · Theoretical Neuroscience</span>
            </div>
            <h2 className="text-section font-light text-white tracking-tight">
              Principles of <span className="font-semibold">Neural Architecture.</span>
            </h2>
          </div>
          <p className="text-sm text-[#929292] max-w-md leading-relaxed font-normal">
            How 86 billion isolated neurons form synchronized macroscale networks capable of abstract thought, emotional resonance, and self-awareness.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-16">
          {topics.map((t, idx) => {
            const Icon = t.icon;
            return (
              <div
                key={idx}
                className="p-8 sm:p-10 rounded-3xl bg-[#1C1C1E] border border-[#2A2A2A] hover:border-[#444444] transition-all duration-300 flex flex-col justify-between space-y-8 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#C5A880]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#747C89]">
                      {t.tag}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-medium text-white tracking-tight group-hover:text-[#C5A880] transition-colors">
                      {t.title}
                    </h3>
                    <p className="text-sm text-[#929292] leading-relaxed font-normal">
                      {t.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Metric */}
                <div className="pt-6 border-t border-[#2A2A2A] flex items-center justify-between">
                  <div>
                    <p className="text-2xl sm:text-3xl font-mono font-light text-white">
                      {t.stat}
                    </p>
                    <p className="text-xs text-[#747C89] uppercase tracking-wider">
                      {t.statLabel}
                    </p>
                  </div>
                  <div className="text-xs font-mono text-[#555555]">
                    [REF: HCP-{idx + 1}]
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
