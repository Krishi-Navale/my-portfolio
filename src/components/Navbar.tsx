import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Download, Layers, Mail, Menu, X } from 'lucide-react';
import { RESUME_PROFILE } from '../data/portfolio';

interface NavbarProps {
  onNavigate: (targetId: string) => void;
  onOpenKaleidoscope: () => void;
}

const NAV_LINKS = [
  { id: 'work', label: 'Selected Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'systems', label: 'Systems' },
  { id: 'resume', label: 'Resume' },
  { id: 'credentials', label: 'Credentials' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenKaleidoscope }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectMenuOpen, setProjectMenuOpen] = useState(false);
  const [mobileProjectMenuOpen, setMobileProjectMenuOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!projectMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProjectMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProjectMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [projectMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setProjectMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#faf6ee]/82 backdrop-blur-md border-b border-[#161a24]/10 px-5 sm:px-8 lg:px-12 py-3">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-8 text-[#161a24]">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          className="font-serif-kumo text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity"
        >
          Krishi Navale
        </a>

        {/* Zone 2: Clean Typography Links (4-5 items, single-line) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-xs sm:text-sm font-medium tracking-tight"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className="relative py-1 whitespace-nowrap shrink-0 text-[#33394a] hover:text-[#161a24] transition-colors group"
            >
              <span>{link.label}</span>
              <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#d96838] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Start a project dropdown (Reach Krishi / Buy a Project) + Mobile Trigger */}
        <div ref={dropdownRef} className="relative flex items-center gap-3 shrink-0">
          <button
            type="button"
            aria-expanded={projectMenuOpen}
            aria-haspopup="menu"
            onClick={() => setProjectMenuOpen((prev) => !prev)}
            data-cursor="Catalog"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-tight rounded-full bg-[#161a24] text-[#faf6ee] hover:bg-[#d96838] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Start a project</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                projectMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Compact Structured Dropdown Catalog */}
          {projectMenuOpen && (
            <div
              role="menu"
              aria-label="Project options"
              className="hidden sm:block absolute right-0 top-[calc(100%+10px)] w-72 rounded-2xl bg-[#faf6ee] border border-[#161a24]/16 shadow-[0_24px_60px_-18px_rgba(22,26,36,0.35)] p-2 text-[#161a24] z-50"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setProjectMenuOpen(false);
                  onNavigate('contact');
                }}
                className="w-full flex items-start gap-3 p-3 rounded-xl hover:bg-[#f3ede2] transition-colors text-left cursor-pointer"
              >
                <span className="w-8 h-8 rounded-lg bg-[#161a24] text-[#faf6ee] grid place-items-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-bold text-[#161a24]">Reach Krishi</div>
                  <div className="text-[11px] text-[#555c6e] leading-snug mt-0.5">
                    Hire, collaborate, or request custom architecture directly.
                  </div>
                </div>
              </button>

              <div className="my-1 h-px bg-[#161a24]/10" />

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setProjectMenuOpen(false);
                  onOpenKaleidoscope();
                }}
                className="w-full flex items-start gap-3 p-3 rounded-xl hover:bg-[#f3ede2] transition-colors text-left cursor-pointer"
              >
                <span className="w-8 h-8 rounded-lg bg-[#d96838] text-[#faf6ee] grid place-items-center shrink-0">
                  <Layers className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-bold text-[#161a24]">Buy a Project</div>
                  <div className="text-[11px] text-[#d96838] font-mono-tabular font-semibold mt-0.5">
                    Kaleidoscope Lab · ₹3K / ₹5K / ₹5.5K
                  </div>
                  <div className="text-[11px] text-[#555c6e] leading-snug mt-0.5">
                    18 domains · Nature algorithms &amp; ready builds.
                  </div>
                </div>
              </button>
            </div>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#161a24]/25 text-[#161a24] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-3 rounded-2xl bg-[#faf6ee] border border-[#161a24]/12 p-5 shadow-2xl max-h-[80svh] overflow-y-auto">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className="py-2 text-base font-medium text-[#161a24] border-b border-[#161a24]/10"
              >
                {link.label}
              </a>
            ))}
            <a
              href={RESUME_PROFILE.resumePdfUrl}
              download="Krishi_Navale_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 w-full py-3 rounded-full border border-[#161a24]/25 text-[#161a24] font-semibold text-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume PDF</span>
            </a>

            <button
              type="button"
              aria-expanded={mobileProjectMenuOpen}
              onClick={() => setMobileProjectMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#161a24] text-[#faf6ee] font-semibold text-sm cursor-pointer"
            >
              <span>Start a project</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileProjectMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {mobileProjectMenuOpen && (
              <div className="grid grid-cols-1 gap-2 rounded-xl bg-[#f3ede2] p-2.5 border border-[#161a24]/10">
                <button
                  type="button"
                  onClick={(e) => {
                    setMobileProjectMenuOpen(false);
                    handleLinkClick(e, 'contact');
                  }}
                  className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#faf6ee] text-left cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-[#161a24] shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-[#161a24]">Reach Krishi</div>
                    <div className="text-[11px] text-[#555c6e]">Direct inquiry &amp; contact</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileProjectMenuOpen(false);
                    setMobileOpen(false);
                    onOpenKaleidoscope();
                  }}
                  className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#faf6ee] text-left cursor-pointer border border-[#d96838]/30"
                >
                  <Layers className="w-4 h-4 text-[#d96838] shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-[#161a24]">Buy a Project</div>
                    <div className="text-[11px] font-mono-tabular text-[#d96838] font-semibold">
                      Kaleidoscope Lab · ₹3K / ₹5K / ₹5.5K
                    </div>
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
