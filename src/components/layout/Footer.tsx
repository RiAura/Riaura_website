import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="about" className="relative w-full bg-white text-[#171717] border-t border-[#E5E5E5] pt-16 sm:pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top Brand & Links Tier */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#E5E5E5]">
          {/* Logo & Manifesto */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/riaura-logo.png"
                alt="RiAura - Beyond Awakening"
                className="h-12 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#747C89] font-medium leading-tight">
                  Neuroscience Platform
                </span>
                <span className="text-sm font-semibold text-[#171717] tracking-tight">
                  Beyond Awakening
                </span>
              </div>
            </div>
            <p className="text-xs text-[#666666] max-w-sm leading-relaxed font-normal pt-2">
              A premium, interactive digital neuroscience atlas bridging cellular neurobiology and cognitive architecture through interactive 3D visualization.
            </p>
          </div>

          {/* Quick Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-widest text-[#171717] font-semibold">
                Atlas Explorer
              </p>
              <ul className="space-y-2 text-xs text-[#666666]">
                <li>
                  <button onClick={() => onNavigate('explorer')} className="hover:text-[#171717] transition-colors">
                    3D Brain Canvas
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('anatomy')} className="hover:text-[#171717] transition-colors">
                    Cortical Lobes
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('anatomy')} className="hover:text-[#171717] transition-colors">
                    Cerebellum & Brainstem
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('explorer')} className="hover:text-[#171717] transition-colors">
                    Deep Limbic System
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-widest text-[#171717] font-semibold">
                Neuroscience
              </p>
              <ul className="space-y-2 text-xs text-[#666666]">
                <li>
                  <button onClick={() => onNavigate('functions')} className="hover:text-[#171717] transition-colors">
                    Memory & Recall
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('functions')} className="hover:text-[#171717] transition-colors">
                    Decision & Volition
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('functions')} className="hover:text-[#171717] transition-colors">
                    Language & Syntax
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('science')} className="hover:text-[#171717] transition-colors">
                    Axonal Connectomics
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <p className="text-xs uppercase tracking-widest text-[#171717] font-semibold">
                Scientific Citations
              </p>
              <ul className="space-y-2 text-xs text-[#666666]">
                <li>
                  <a
                    href="https://www.brainfacts.org/3d-brain"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#171717] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>BrainFacts.org</span>
                    <ExternalLink className="w-3 h-3 text-[#929292]" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.sfn.org"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#171717] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Society for Neuroscience</span>
                    <ExternalLink className="w-3 h-3 text-[#929292]" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.humanconnectome.org"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#171717] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>NIH Connectome</span>
                    <ExternalLink className="w-3 h-3 text-[#929292]" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Tier */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#929292]">
          <p>© {new Date().getFullYear()} RiAura · Beyond Awakening. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span className="hover:text-[#171717] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#171717] cursor-pointer">Terms of Scientific Use</span>
            <span className="hover:text-[#171717] cursor-pointer">Accessibility (WCAG 2.1 AA)</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full border border-[#E5E5E5] hover:border-[#171717] hover:text-[#171717] transition-colors ml-2"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
