import React from 'react';
import {
  RotateCcw,
  Play,
  Pause,
  Eye,
  EyeOff,
  Layers,
  ZoomIn,
  ZoomOut,
  Maximize2,
} from 'lucide-react';
import { CameraPreset, HemisphereMode } from '../../types/brain';
import { VIEW_PRESETS } from '../../data/brainData';

interface ExplorerControlsProps {
  currentPreset: CameraPreset;
  hemisphereMode: HemisphereMode;
  transparencyMode: boolean;
  autoRotate: boolean;
  onSelectPreset: (preset: CameraPreset) => void;
  onSetHemisphere: (mode: HemisphereMode) => void;
  onToggleTransparency: () => void;
  onToggleAutoRotate: () => void;
  onResetView: () => void;
}

export const ExplorerControls: React.FC<ExplorerControlsProps> = ({
  currentPreset,
  hemisphereMode,
  transparencyMode,
  autoRotate,
  onSelectPreset,
  onSetHemisphere,
  onToggleTransparency,
  onToggleAutoRotate,
  onResetView,
}) => {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 w-[calc(100%-2rem)] max-w-4xl pointer-events-none">
      {/* Onboarding hint */}
      <div className="px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#E5E5E5] text-[11px] font-medium text-[#747C89] shadow-sm tracking-wide pointer-events-auto select-none hidden sm:block">
        Drag to rotate · Scroll to zoom · Select a region to explore
      </div>

      {/* Main floating control deck */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 p-2 sm:p-2.5 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#E5E5E5] shadow-[0_12px_32px_rgba(0,0,0,0.06)]">
        {/* Hemisphere Selector */}
        <div className="flex items-center p-1 bg-[#F5F5F3] rounded-xl border border-[#EBECE9]">
          {(['both', 'left', 'right'] as HemisphereMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => onSetHemisphere(mode)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                hemisphereMode === mode
                  ? 'bg-white text-[#171717] shadow-sm'
                  : 'text-[#747C89] hover:text-[#171717]'
              }`}
            >
              {mode === 'both' ? 'Both' : mode === 'left' ? 'Left' : 'Right'}
            </button>
          ))}
        </div>

        <div className="h-5 w-[1px] bg-[#E5E5E5] hidden sm:block" />

        {/* View Presets */}
        <div className="flex items-center gap-1 overflow-x-auto max-w-[280px] sm:max-w-none">
          {VIEW_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset.id as CameraPreset)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                currentPreset === preset.id
                  ? 'bg-[#171717] text-white shadow-sm'
                  : 'text-[#666666] hover:bg-[#F5F5F3] hover:text-[#171717]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="h-5 w-[1px] bg-[#E5E5E5] hidden sm:block" />

        {/* Interaction Action Buttons */}
        <div className="flex items-center gap-1">
          {/* X-Ray / Transparency Mode */}
          <button
            onClick={onToggleTransparency}
            title={transparencyMode ? 'Disable Deep Structure Isolation' : 'Isolate Deep Internal Structures'}
            className={`p-2 rounded-xl border transition-colors ${
              transparencyMode
                ? 'bg-[#171717] text-white border-[#171717]'
                : 'bg-white text-[#666666] border-[#E5E5E5] hover:bg-[#F5F5F3] hover:text-[#171717]'
            }`}
          >
            <Layers className="w-4 h-4" />
          </button>

          {/* Auto Rotate Toggle */}
          <button
            onClick={onToggleAutoRotate}
            title={autoRotate ? 'Pause Rotation' : 'Auto Rotate'}
            className={`p-2 rounded-xl border transition-colors ${
              autoRotate
                ? 'bg-[#171717] text-white border-[#171717]'
                : 'bg-white text-[#666666] border-[#E5E5E5] hover:bg-[#F5F5F3] hover:text-[#171717]'
            }`}
          >
            {autoRotate ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          {/* Reset View */}
          <button
            onClick={onResetView}
            title="Reset Default View"
            className="p-2 rounded-xl bg-white text-[#666666] border border-[#E5E5E5] hover:bg-[#F5F5F3] hover:text-[#171717] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
