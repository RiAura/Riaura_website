import React from 'react';
import { X, ExternalLink, Activity, MapPin, Network, Sparkles, AlertCircle } from 'lucide-react';
import { BrainStructure } from '../../types/brain';

interface AnatomicalInfoPanelProps {
  structure: BrainStructure | null;
  onClose: () => void;
  onSelectRelated: (name: string) => void;
}

export const AnatomicalInfoPanel: React.FC<AnatomicalInfoPanelProps> = ({
  structure,
  onClose,
  onSelectRelated,
}) => {
  if (!structure) return null;

  return (
    <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[calc(100%-3rem)] overflow-y-auto bg-white/95 backdrop-blur-xl border border-[#E5E5E5] rounded-2xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300 animate-in fade-in slide-in-from-right-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E5E5]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#F5F5F3] text-[#747C89] border border-[#E5E5E5]">
              {structure.category.replace('_', ' ')}
            </span>
            {structure.isCortical && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#C5A880]/15 text-[#9E7D4C]">
                Cerebral Cortex
              </span>
            )}
          </div>
          <h3 className="text-2xl font-semibold text-[#171717] tracking-tight">
            {structure.title}
          </h3>
          {structure.subtitle && (
            <p className="text-xs font-medium text-[#747C89]">
              {structure.subtitle}
            </p>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-full text-[#929292] hover:text-[#171717] hover:bg-[#F5F5F3] transition-colors"
          aria-label="Close panel"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Body Content */}
      <div className="py-4 space-y-5 text-sm text-[#444444] leading-relaxed">
        {/* Description */}
        <div>
          <p className="text-[#171717] text-[13.5px] leading-relaxed font-normal">
            {structure.description}
          </p>
        </div>

        {/* Anatomical Location */}
        {structure.location && (
          <div className="p-3.5 rounded-xl bg-[#F8F9FA] border border-[#EBECE9] space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#171717] uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-[#747C89]" />
              <span>Anatomical Position</span>
            </div>
            <p className="text-xs text-[#666666] leading-normal">
              {structure.location}
            </p>
          </div>
        )}

        {/* Primary Functions */}
        {structure.primaryFunctions && structure.primaryFunctions.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#171717] uppercase tracking-wider">
              <Activity className="w-3.5 h-3.5 text-[#747C89]" />
              <span>Primary Functions</span>
            </div>
            <ul className="space-y-1.5">
              {structure.primaryFunctions.map((fn, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-[#555555]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#171717] mt-1.5 shrink-0" />
                  <span>{fn}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Cognitive Processes */}
        {structure.cognitiveProcesses && structure.cognitiveProcesses.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#171717] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#747C89]" />
              <span>Cognitive Faculties</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {structure.cognitiveProcesses.map((proc, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-[#F5F5F3] text-[#171717] border border-[#E5E5E5]"
                >
                  {proc}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Related Anatomical Structures */}
        {structure.relatedStructures && structure.relatedStructures.length > 0 && (
          <div className="space-y-2 pt-1 border-t border-[#E5E5E5]">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#171717] uppercase tracking-wider">
              <Network className="w-3.5 h-3.5 text-[#747C89]" />
              <span>Interconnected Circuitry</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {structure.relatedStructures.map((rel, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelectRelated(rel)}
                  className="group inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-white hover:bg-[#171717] text-[#666666] hover:text-white border border-[#E5E5E5] hover:border-[#171717] transition-all duration-200"
                >
                  <span>{rel}</span>
                  <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Clinical Relevance */}
        {structure.clinicalRelevance && (
          <div className="p-3 rounded-xl bg-[#FFF9F2] border border-[#F0E2D0] space-y-1 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-[#9E651E]">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Clinical Significance</span>
            </div>
            <p className="text-[#845318] leading-normal font-normal">
              {structure.clinicalRelevance}
            </p>
          </div>
        )}
      </div>

      {/* Footer action */}
      <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between text-xs text-[#929292]">
        <span>RiAura Neuroanatomy Reference</span>
        <button
          onClick={onClose}
          className="font-medium text-[#171717] hover:underline"
        >
          Reset Camera
        </button>
      </div>
    </div>
  );
};
