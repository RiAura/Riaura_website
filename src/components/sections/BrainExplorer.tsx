import React, { useCallback } from 'react';
import { BrainCanvas } from '../canvas/BrainCanvas';
import { StructureSelector } from '../ui/StructureSelector';
import { BrainStructure } from '../../types/brain';
import { BRAIN_STRUCTURES } from '../../data/brainData';

interface BrainExplorerProps {
  selectedStructure: BrainStructure | null;
  onSelectStructure: (structure: BrainStructure | null) => void;
}

export const BrainExplorer: React.FC<BrainExplorerProps> = ({
  selectedStructure,
  onSelectStructure,
}) => {
  const handleSelectStructureId = useCallback((meshIdOrId: string) => {
    const found = BRAIN_STRUCTURES.find(
      (s) => s.meshId === meshIdOrId || s.id === meshIdOrId
    );
    if (found) {
      onSelectStructure(found);
    }
  }, [onSelectStructure]);

  return (
    <section id="explorer" className="relative w-full py-12 sm:py-16 bg-[#F5F5F3] border-t border-[#E5E5E5]">
      {/* Editorial Section Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5E5E5]">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-[0.25em] text-[#747C89] font-semibold">
              Section 02 · 3D Scientific Explorer
            </span>
            <h2 className="text-section font-light text-[#171717] tracking-tight">
              Interactive <span className="font-semibold">Neuroanatomy Atlas.</span>
            </h2>
          </div>
          <p className="text-sm text-[#666666] max-w-md leading-relaxed font-normal">
            Rotate, zoom, and interrogate 36 anatomical structures with precise biological coordinates, deep layer isolation, and functional circuitry.
          </p>
        </div>
      </div>

      {/* 3D Exploration Stage */}
      <div className="relative w-full h-[680px] sm:h-[740px] lg:h-[800px] max-w-[1560px] mx-auto px-4 sm:px-8">
        <div className="relative w-full h-full rounded-3xl overflow-hidden border border-[#E5E5E5] shadow-[0_24px_64px_rgba(0,0,0,0.06)] bg-white flex flex-col md:flex-row">
          {/* Left Side: Anatomical Structures Sidebar */}
          <aside className="w-full md:w-[350px] lg:w-[380px] h-[320px] md:h-full shrink-0 border-b md:border-b-0 md:border-r border-[#E5E5E5] bg-white flex flex-col z-10">
            <StructureSelector
              selectedStructure={selectedStructure}
              onSelectStructure={(struct) => onSelectStructure(struct)}
            />
          </aside>

          {/* Main Area: Large, Centered 3D Brain Visualization */}
          <div className="relative flex-1 w-full h-full min-h-[460px] overflow-hidden bg-white">
            <BrainCanvas
              selectedStructure={selectedStructure}
              hemisphereMode="both"
              cameraPreset="default"
              transparencyMode={false}
              autoRotate={false}
              onSelectStructureId={handleSelectStructureId}
              onHoverStructure={() => {}}
              onUserInteracted={() => {}}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
