import React, { useState, useCallback } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { BrainExplorer } from './components/sections/BrainExplorer';
import { BrainRegions } from './components/sections/BrainRegions';
import { BrainFunctions } from './components/sections/BrainFunctions';
import { ScientificExploration } from './components/sections/ScientificExploration';
import { Footer } from './components/layout/Footer';
import { BrainStructure } from './types/brain';
import { BRAIN_STRUCTURES } from './data/brainData';

export const App: React.FC = () => {
  const [selectedStructure, setSelectedStructure] = useState<BrainStructure | null>(null);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectStructureId = useCallback((meshIdOrId: string) => {
    const found = BRAIN_STRUCTURES.find(
      (s) => s.meshId === meshIdOrId || s.id === meshIdOrId
    );
    if (found) {
      setSelectedStructure(found);
      handleNavigate('explorer');
    }
  }, [handleNavigate]);

  const handleSelectStructure = useCallback((structure: BrainStructure | null) => {
    setSelectedStructure(structure);
    if (structure) {
      handleNavigate('explorer');
    }
  }, [handleNavigate]);

  return (
    <div className="relative min-h-screen bg-white text-[#171717] font-sans selection:bg-[#171717] selection:text-white">
      {/* Premium Minimal Navigation */}
      <Navbar onNavigate={handleNavigate} />

      {/* Main Content Sections */}
      <main>
        {/* SECTION 01 — HERO EXPERIENCE */}
        <Hero
          onExploreClick={() => handleNavigate('explorer')}
          onAnatomyClick={() => handleNavigate('anatomy')}
          selectedStructure={selectedStructure}
          onSelectStructureId={handleSelectStructureId}
        />

        {/* SECTION 02 — INTERACTIVE 3D BRAIN EXPLORER */}
        <BrainExplorer
          selectedStructure={selectedStructure}
          onSelectStructure={handleSelectStructure}
        />

        {/* SECTION 03 — EXPLORE BRAIN REGIONS (Temporarily commented upon user request)
        <BrainRegions onSelectRegion={handleSelectStructure} />
        */}

        {/* SECTION 04 — UNDERSTAND BRAIN FUNCTIONS (Temporarily commented upon user request)
        <BrainFunctions onSelectStructure={handleSelectStructure} />
        */}

        {/* SECTION 05 — SCIENTIFIC EXPLORATION (Temporarily commented upon user request)
        <ScientificExploration />
        */}
      </main>

      {/* SECTION 06 — MINIMAL PREMIUM FOOTER */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
