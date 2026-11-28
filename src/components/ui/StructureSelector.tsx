import React, { useState, useMemo } from 'react';
import { Search, ChevronRight, SlidersHorizontal, Check } from 'lucide-react';
import { BrainCategory, BrainStructure } from '../../types/brain';
import { BRAIN_STRUCTURES } from '../../data/brainData';

interface StructureSelectorProps {
  selectedStructure: BrainStructure | null;
  onSelectStructure: (structure: BrainStructure) => void;
}

const CATEGORIES: { id: BrainCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Structures' },
  { id: 'lobe', label: 'Cortical Lobes' },
  { id: 'cerebrum', label: 'Cerebrum' },
  { id: 'cerebellum', label: 'Cerebellum' },
  { id: 'brainstem', label: 'Brainstem' },
  { id: 'limbic', label: 'Limbic System' },
  { id: 'basal_ganglia', label: 'Basal Ganglia' },
  { id: 'ventricles', label: 'Ventricular' },
];

export const StructureSelector: React.FC<StructureSelectorProps> = ({
  selectedStructure,
  onSelectStructure,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<BrainCategory | 'all'>('all');

  const filteredStructures = useMemo(() => {
    return BRAIN_STRUCTURES.filter((struct) => {
      const matchesSearch =
        struct.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        struct.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (struct.subtitle && struct.subtitle.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory =
        activeCategory === 'all' || struct.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden select-none">
      {/* Header */}
      <div className="p-4 sm:p-5 border-b border-[#E5E5E5] space-y-3 shrink-0 bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#747C89]" />
            <h4 className="text-sm font-semibold text-[#171717] tracking-tight">
              Anatomical Structures
            </h4>
          </div>
          <span className="text-[11px] font-semibold text-[#747C89] bg-[#F5F5F3] px-2.5 py-0.5 rounded-full border border-[#E5E5E5]">
            {filteredStructures.length}
          </span>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#929292] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search brain regions, lobes, nerves..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#F5F5F3] border border-[#EBECE9] text-[#171717] placeholder-[#929292] focus:outline-none focus:border-[#171717] focus:bg-white transition-all"
          />
        </div>

        {/* Category Pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px]">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat.id
                  ? 'bg-[#171717] text-white'
                  : 'bg-[#F5F5F3] text-[#666666] hover:bg-[#EBECE9]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* List of Structures */}
      <div className="flex-1 overflow-y-auto p-2 divide-y divide-[#F5F5F3]">
        {filteredStructures.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#929292]">
            No brain structures matching "{searchQuery}"
          </div>
        ) : (
          filteredStructures.map((struct) => {
            const isSelected = selectedStructure?.id === struct.id;
            return (
              <button
                key={struct.id}
                onClick={() => {
                  onSelectStructure(struct);
                }}
                className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between group ${
                  isSelected
                    ? 'bg-[#171717] text-white shadow-sm'
                    : 'hover:bg-[#F5F5F3] text-[#171717]'
                }`}
              >
                <div className="space-y-0.5 pr-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold tracking-tight">
                      {struct.title}
                    </span>
                    {struct.isCortical && (
                      <span
                        className={`text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-[#EBECE9] text-[#747C89]'
                        }`}
                      >
                        Cortex
                      </span>
                    )}
                  </div>
                  {struct.subtitle && (
                    <p
                      className={`text-[11px] truncate max-w-[240px] ${
                        isSelected ? 'text-white/70' : 'text-[#747C89]'
                      }`}
                    >
                      {struct.subtitle}
                    </p>
                  )}
                </div>
                {isSelected ? (
                  <Check className="w-4 h-4 text-white shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#C5A880] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
