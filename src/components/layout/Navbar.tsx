import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Compass, Layers, Activity, BookOpen, Info } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isLightSection, setIsLightSection] = useState(false);
  const [isScrolledDark, setIsScrolledDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolledDark(scrollY > 20);

      const explorerEl = document.getElementById('explorer');
      if (explorerEl) {
        const rect = explorerEl.getBoundingClientRect();
        setIsLightSection(rect.top <= 75);
      } else {
        const heroEl = document.getElementById('hero');
        if (heroEl) {
          setIsLightSection(scrollY >= heroEl.offsetHeight - 80);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Explore 3D', id: 'explorer', icon: Compass },
    { label: 'Brain Anatomy', id: 'anatomy', icon: Layers },
    { label: 'Functions', id: 'functions', icon: Activity },
    { label: 'Science', id: 'science', icon: BookOpen },
    { label: 'About', id: 'about', icon: Info },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isLightSection
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E5E5E5] py-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]'
            : isScrolledDark
            ? 'bg-black/60 backdrop-blur-md border-b border-white/10 py-3.5 shadow-[0_4px_24px_rgba(0,0,0,0.5)]'
            : 'bg-transparent py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Logo - Official RiAura Logo */}
          <div
            onClick={() => handleLinkClick('hero')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img
              src="/images/riaura-logo.png"
              alt="RiAura - Beyond Awakening"
              className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="hidden sm:flex flex-col">
              <span
                className={`text-[10px] uppercase tracking-[0.25em] font-medium leading-tight transition-colors ${
                  isLightSection ? 'text-[#747C89]' : 'text-[#9A95A8]'
                }`}
              >
                Neuroscience Atlas
              </span>
              <span
                className={`text-xs font-semibold tracking-tight transition-colors ${
                  isLightSection ? 'text-[#171717]' : 'text-[#F5F3F8]'
                }`}
              >
                3D Brain Explorer
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-[13px] font-medium transition-colors duration-200 uppercase tracking-widest relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] hover:after:w-full after:transition-all after:duration-300 ${
                  isLightSection
                    ? 'text-[#666666] hover:text-[#171717] after:bg-[#171717]'
                    : 'text-[#D4D0DC] hover:text-white after:bg-[#FFB000]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Action CTA */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={() => handleLinkClick('explorer')}
              className={`group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium uppercase tracking-wider transition-all duration-300 shadow-sm ${
                isLightSection
                  ? 'bg-[#171717] text-white hover:bg-[#2B2B2B]'
                  : 'bg-white/10 text-[#F5F3F8] border border-white/20 hover:bg-white/20 hover:border-white/40'
              }`}
            >
              <span>Launch 3D Explorer</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isLightSection
                ? 'text-[#171717] hover:bg-[#F5F5F3]'
                : 'text-[#F5F3F8] hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white/98 backdrop-blur-xl pt-24 px-8 flex flex-col justify-between pb-12 md:hidden">
          <div className="flex flex-col gap-6">
            <p className="text-xs uppercase tracking-widest text-[#929292] font-medium">Navigation</p>
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="flex items-center justify-between text-2xl font-light text-[#171717] hover:text-[#747C89] transition-colors py-2 border-b border-[#E5E5E5]"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-[#747C89]" />
                    {link.label}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-[#929292]" />
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={() => handleLinkClick('explorer')}
              className="w-full py-4 rounded-full text-sm font-medium uppercase tracking-wider bg-[#171717] text-white flex items-center justify-center gap-2"
            >
              Launch 3D Explorer
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <p className="text-center text-xs text-[#929292]">
              RiAura · Beyond Awakening · 3D Neuroanatomy Atlas
            </p>
          </div>
        </div>
      )}
    </>
  );
};
