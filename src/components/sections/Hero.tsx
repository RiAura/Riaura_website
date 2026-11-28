import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles, Activity, Layers, Triangle, Zap } from 'lucide-react';
import { HeroBrain3D, BrainVisualMode } from '../canvas/HeroBrain3D';
import { BrainStructure } from '../../types/brain';

interface HeroProps {
  onExploreClick?: () => void;
  onAnatomyClick?: () => void;
  selectedStructure?: BrainStructure | null;
  onSelectStructureId?: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onAnatomyClick,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [brainMode, setBrainMode] = useState<BrainVisualMode>('neural');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isBrainHovered, setIsBrainHovered] = useState(false);
  const userModeOverride = useRef(false);

  // Track scroll through the pinned 260vh hero container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollProgress(latest);

    // Evolve variations based on scroll storytelling unless user manually locked a mode
    if (!userModeOverride.current) {
      if (latest < 0.50) {
        setBrainMode('neural');
      } else if (latest >= 0.50 && latest < 0.85) {
        setBrainMode('particle');
      } else {
        setBrainMode('anatomical');
      }
    }
  });

  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  // Smooth scroll-driven layout transforms (Desktop: Left 45% <-> Right 55%)
  // Brain moves from right column (+27.5% center offset) to left column (-27.5% center offset)
  const brainTranslateX = useTransform(scrollYProgress, [0.30, 0.70], ['27.5%', '-27.5%']);
  const brainScale = useTransform(scrollYProgress, [0.30, 0.50, 0.70], [1.0, 1.14, 1.05]);
  
  // Phase 1 Text (Left side) fades out and moves up
  const text1Opacity = useTransform(scrollYProgress, [0.20, 0.45], [1, 0]);
  const text1Y = useTransform(scrollYProgress, [0.20, 0.45], [0, -35]);

  // Phase 2 Text (Right side) fades in and settles
  const text2Opacity = useTransform(scrollYProgress, [0.55, 0.75], [0, 1]);
  const text2Y = useTransform(scrollYProgress, [0.55, 0.75], [35, 0]);

  const handleManualModeChange = (mode: BrainVisualMode) => {
    userModeOverride.current = true;
    setBrainMode(mode);
  };

  const handleScrollToNext = () => {
    const explorerEl = document.getElementById('explorer');
    if (explorerEl) {
      explorerEl.scrollIntoView({ behavior: 'smooth' });
    } else if (onExploreClick) {
      onExploreClick();
    }
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full h-[260vh] bg-black text-[#F5F3F8] select-none"
    >
      {/* Sticky Fullscreen 3D Stage Viewport */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        {/* Subtle Ambient Radial Glows */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#8057FF]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-[450px] h-[450px] bg-[#FFB000]/8 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 w-[400px] h-[400px] bg-[#00D6D6]/8 rounded-full blur-[120px] pointer-events-none" />

        {/* Desktop Two-Column Layout Container */}
        <div className="relative w-full h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col justify-between py-10 lg:py-14">
          {/* Main Interactive Stage Grid */}
          <div className="relative w-full flex-1 flex flex-col lg:flex-row items-center justify-between">
            
            {/* ------------------------------------------------------------- */}
            {/* LEFT COLUMN (45% Desktop): INITIAL STATE EDITORIAL TEXT       */}
            {/* ------------------------------------------------------------- */}
            <motion.div
              style={{
                opacity: text1Opacity,
                y: text1Y,
              }}
              className="w-full lg:w-[45%] z-20 space-y-6 pt-12 sm:pt-16 lg:pt-0 pointer-events-auto"
            >
              {/* Oversized Lightweight Editorial Heading */}
              <h1 className="text-5xl sm:text-6xl lg:text-[76px] font-light leading-[1.04] tracking-tight text-[#F5F3F8]">
                Researcher.<br />
                Engineer.<br />
                Evaluator.
              </h1>

              {/* Orange Accent Uppercase Label */}
              <div className="pt-2">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#FFB000]">
                  I BUILD MACHINE LEARNING SYSTEMS, THEN TEST THEM HARD.
                </span>
              </div>

              {/* Introductory Description */}
              <p className="text-base sm:text-lg font-light text-[#9A95A8] max-w-lg leading-relaxed">
                I take models from first experiment to production, and I build the evaluations that tell us whether they work.
              </p>

              {/* Action CTA Button */}
              <div className="pt-4 flex items-center gap-4">
                <button
                  onClick={onExploreClick || handleScrollToNext}
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider bg-[#8057FF] text-white hover:bg-[#6C3EFF] transition-all duration-300 shadow-[0_0_24px_rgba(128,87,255,0.4)] hover:shadow-[0_0_36px_rgba(128,87,255,0.6)] cursor-pointer"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>

            {/* ------------------------------------------------------------- */}
            {/* RIGHT COLUMN (After Scroll): SECONDARY CONTENT STATE         */}
            {/* ------------------------------------------------------------- */}
            <motion.div
              style={{
                opacity: text2Opacity,
                y: text2Y,
              }}
              className="absolute right-0 w-full lg:w-[46%] z-20 space-y-6 pointer-events-auto hidden lg:block"
            >
              {/* Card Container inspired by Reference Screenshot 2 */}
              <div className="p-8 sm:p-10 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-sm space-y-6">
                {/* Orange Accent Label */}
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#FFB000]">
                    NEURAL AUDITING & SAFETY
                  </span>
                </div>

                {/* Second Content Heading */}
                <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-light leading-[1.08] tracking-tight text-[#F5F3F8]">
                  I look for where<br />
                  <span className="font-semibold text-white">models break</span>
                </h2>

                {/* Second Content Description */}
                <p className="text-base sm:text-lg font-light text-[#9A95A8] leading-relaxed">
                  Leaked test data, and scores that rise while answers get worse. I log each failure and write a check for it.
                </p>

                {/* Secondary Action CTA */}
                <div className="pt-2 flex items-center gap-4">
                  <button
                    onClick={handleScrollToNext}
                    className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider bg-transparent border border-[#00D6D6]/40 text-[#00D6D6] hover:border-[#00D6D6] hover:bg-[#00D6D6]/10 transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(0,214,214,0.15)]"
                  >
                    <span>Explore 3D Neuroanatomy Atlas</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* ------------------------------------------------------------- */}
            {/* 3D BRAIN VISUALIZATION (Desktop 55% -> Left 45% on scroll)     */}
            {/* ------------------------------------------------------------- */}
            <motion.div
              style={{
                x: isDesktop ? brainTranslateX : 0,
                scale: brainScale,
              }}
              className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
            >
              <div
                className="w-full max-w-[760px] h-[500px] sm:h-[600px] lg:h-[700px] pointer-events-auto"
                onMouseEnter={() => setIsBrainHovered(true)}
                onMouseLeave={() => setIsBrainHovered(false)}
              >
                <HeroBrain3D
                  mode={brainMode}
                  scrollProgress={scrollProgress}
                  isHovered={isBrainHovered}
                  onHoverChange={setIsBrainHovered}
                />
              </div>
            </motion.div>
          </div>

          {/* --------------------------------------------------------------- */}
          {/* BOTTOM-LEFT FLOATING MODE SWITCHER                              */}
          {/* --------------------------------------------------------------- */}
          <div className="absolute bottom-8 left-6 sm:left-10 lg:left-16 z-30 flex flex-col gap-2.5">
            {/* State C: Neural Tractography Mode */}
            <button
              onClick={() => handleManualModeChange('neural')}
              title="State C: Neural Tractography Specimen"
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                brainMode === 'neural'
                  ? 'bg-black/80 border-2 border-[#00D6D6] text-[#00D6D6] shadow-[0_0_18px_rgba(0,214,214,0.55)] scale-110'
                  : 'bg-white/5 border border-white/20 text-[#9A95A8] hover:text-white hover:border-white/40'
              }`}
            >
              <Zap className="w-4 h-4 fill-current" />
            </button>

            {/* State B: Particle Mode */}
            <button
              onClick={() => handleManualModeChange('particle')}
              title="State B: Crystalline Particle Brain"
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                brainMode === 'particle'
                  ? 'bg-black/80 border-2 border-[#FFB000] text-[#FFB000] shadow-[0_0_18px_rgba(255,176,0,0.55)] scale-110'
                  : 'bg-white/5 border border-white/20 text-[#9A95A8] hover:text-white hover:border-white/40'
              }`}
            >
              <Triangle className="w-4 h-4 fill-current rotate-180" />
            </button>

            {/* State A: Anatomical Mode */}
            <button
              onClick={() => handleManualModeChange('anatomical')}
              title="State A: Anatomical Sandalwood Brain"
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                brainMode === 'anatomical'
                  ? 'bg-black/80 border-2 border-white text-white shadow-[0_0_18px_rgba(255,255,255,0.45)] scale-110'
                  : 'bg-white/5 border border-white/20 text-[#9A95A8] hover:text-white hover:border-white/40'
              }`}
            >
              <Layers className="w-4 h-4" />
            </button>
          </div>

          {/* --------------------------------------------------------------- */}
          {/* BOTTOM BAR (Mode Badges & Scroll Indicator)                     */}
          {/* --------------------------------------------------------------- */}
          <div className="relative z-30 w-full flex items-center justify-end sm:justify-between pt-6 border-t border-white/10">
            {/* Mode Name Badges (Visible on tablet/desktop) */}
            <div className="hidden sm:flex items-center gap-2 pl-16">
              <span className="text-[11px] uppercase tracking-wider text-[#9A95A8]">Specimen:</span>
              <span className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                brainMode === 'neural'
                  ? 'bg-[#00D6D6]/15 text-[#00D6D6] border border-[#00D6D6]/30'
                  : brainMode === 'particle'
                  ? 'bg-[#FFB000]/15 text-[#FFB000] border border-[#FFB000]/30'
                  : 'bg-white/15 text-white border border-white/30'
              }`}>
                {brainMode === 'neural' ? 'Neural Tractography (Bioluminescent)' : brainMode === 'particle' ? 'Crystalline Particle Brain' : 'Anatomical Brain'}
              </span>
            </div>

            {/* Subtle Scroll Indicator */}
            <div
              onClick={handleScrollToNext}
              className="flex items-center gap-2 cursor-pointer group text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A95A8] hover:text-white transition-colors"
            >
              <span>Scroll to Explore</span>
              <ChevronDown className="w-4 h-4 animate-bounce text-[#FFB000]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
