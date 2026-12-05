import React, { useEffect, useState } from 'react';
import {
  Check,
  Code2,
  Cpu,
  ExternalLink,
  FolderOpen,
  Layers,
  Mail,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { RESUME_PROFILE } from '../data/portfolio';

export const KALEIDOSCOPE_DRIVE_URL =
  'https://drive.google.com/drive/folders/1TSsMhyPzB7fHkN3xE45oBUNXeCAqAA2M?usp=drive_link';

export const KALEIDOSCOPE_CATEGORIES = [
  { id: '01', label: 'E-Commerce & Online Shopping' },
  { id: '02', label: 'SaaS Business Platforms' },
  { id: '03', label: 'AI & Machine Learning Applications' },
  { id: '04', label: 'Education & E-Learning' },
  { id: '05', label: 'Government & Civic Technology' },
  { id: '06', label: 'Healthcare Management' },
  { id: '07', label: 'Finance & FinTech' },
  { id: '08', label: 'Cybersecurity & Digital Forensics' },
  { id: '09', label: 'Productivity & Task Management' },
  { id: '10', label: 'Job Portals & Recruitment' },
  { id: '11', label: 'Social Networking & Community Platforms' },
  { id: '12', label: 'Real Estate & Property Management' },
  { id: '13', label: 'Logistics & Supply Chain' },
  { id: '14', label: 'Booking & Reservation Systems' },
  { id: '15', label: 'Analytics & Business Intelligence' },
  { id: '16', label: 'Portfolio & Creative Platforms' },
  { id: '17', label: 'Environment & Sustainability Technology' },
  { id: '18', label: '3D Interactive & Visualization Platforms' },
] as const;

export interface KaleidoscopeTier {
  id: 'basic' | 'ai' | 'custom';
  price: string;
  name: string;
  headline: string;
  summary: string;
  includes: string[];
  accent: string;
}

export const KALEIDOSCOPE_TIERS: KaleidoscopeTier[] = [
  {
    id: 'basic',
    price: '₹3,000',
    name: 'Basic Project',
    headline: 'Frontend + Backend + API',
    summary:
      'Complete production-ready full-stack build from our 15–20 ready-made Kaleidoscope Library modules using MERN and modern web stacks.',
    includes: [
      'Complete Frontend + Backend + REST API codebase',
      'GitHub repository access & live demo walkthrough',
      'Full screenshots verified before finalization',
    ],
    accent: '#4a638d',
  },
  {
    id: 'ai',
    price: '₹5,000',
    name: 'AI-Enhanced Project',
    headline: 'Integration with multiple AI models',
    summary:
      'Full-stack architecture upgraded with multi-model AI inference, intelligent classification/chat pipelines, and automated dashboards.',
    includes: [
      'Everything in Basic + multi-model AI integration',
      'Prompt, predictive ML, or NLP workflow wiring',
      'Live demonstration & API key setup guidance',
    ],
    accent: '#e29b3b',
  },
  {
    id: 'custom',
    price: '₹5,500',
    name: 'Custom Project',
    headline: 'Built around buyer requirements & problem statement',
    summary:
      'Bespoke system inspired by nature’s algorithms, geometry & scale—crafted specifically to solve your exact problem statement.',
    includes: [
      'Tailored architecture aligned to your problem statement',
      'Custom UI modules, database models & feature flows',
      'Direct iteration + Drive previews before handoff',
    ],
    accent: '#d96838',
  },
];

interface KaleidoscopeCatalogModalProps {
  open: boolean;
  onClose: () => void;
}

export const KaleidoscopeCatalogModal: React.FC<KaleidoscopeCatalogModalProps> = ({
  open,
  onClose,
}) => {
  const [selectedTierId, setSelectedTierId] = useState<KaleidoscopeTier['id']>('ai');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Domains (18 Categories)');
  const [showPoster, setShowPoster] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const activeTier =
    KALEIDOSCOPE_TIERS.find((t) => t.id === selectedTierId) || KALEIDOSCOPE_TIERS[1];

  const inquirySubject = encodeURIComponent(
    `[The Kaleidoscope Lab] ${activeTier.price} ${activeTier.name} Inquiry — ${selectedCategory}`
  );
  const inquiryBody = encodeURIComponent(
    `Hi Krishi,\n\nI explored The Kaleidoscope Lab and would like to proceed with:\n• Plan: ${activeTier.price} — ${activeTier.name} (${activeTier.headline})\n• Category: ${selectedCategory}\n\nPlease share the matching GitHub / Drive demos and screenshots.\n\nThanks!`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="kaleidoscope-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[95] bg-[#0b0d14]/82 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[92svh] overflow-y-auto rounded-[24px] sm:rounded-[30px] bg-[#faf6ee] text-[#161a24] border border-[#161a24]/18 shadow-[0_40px_110px_-30px_rgba(11,13,20,0.65)] p-5 sm:p-9 lg:p-10"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Kaleidoscope Lab catalog"
          className="sticky float-right top-0 z-20 w-10 h-10 rounded-full bg-[#161a24] text-[#faf6ee] grid place-items-center hover:bg-[#d96838] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="pr-12">
          <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#4a638d] mb-2">
            Digital Workspace · 15–20 Ready-Made &amp; Custom MERN Builds
          </p>
          <h2
            id="kaleidoscope-modal-title"
            className="font-serif-kumo text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#161a24] leading-[0.98]"
          >
            The Kaleidoscope Lab
          </h2>
          <p className="mt-2 font-serif-editorial italic text-xl sm:text-2xl text-[#d96838]">
            Nature’s Patterns, Engineered for Progress.
          </p>
          <p className="mt-3 max-w-3xl text-xs sm:text-sm text-[#33394a] leading-relaxed">
            Built to study algorithms of nature, shape, and size — translating them into clean,
            practical daily-use software systems so you overcome unnecessary complexity.
          </p>
        </div>

        {/* 1. Three Clear Pricing Categories (₹3,000 / ₹5,000 / ₹5,500) */}
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <h3 className="text-xs font-mono-tabular uppercase tracking-wider text-[#4a638d] font-semibold">
              Select Project Category &amp; Tier
            </h3>
            <span className="text-xs font-mono-tabular text-[#555c6e]">
              Screenshots &amp; live demo shared before finalization
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {KALEIDOSCOPE_TIERS.map((tier) => {
              const isSelected = selectedTierId === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`text-left rounded-2xl p-5 border-2 transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#161a24] text-[#faf6ee] border-[#e29b3b] shadow-xl'
                      : 'bg-[#f3ede2] text-[#161a24] border-[#161a24]/12 hover:border-[#4a638d]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className="text-2xl sm:text-3xl font-extrabold font-mono-tabular"
                        style={{ color: isSelected ? '#e29b3b' : tier.accent }}
                      >
                        {tier.price}
                      </span>
                      <span
                        className={`w-6 h-6 rounded-full grid place-items-center text-xs ${
                          isSelected
                            ? 'bg-[#e29b3b] text-[#161a24]'
                            : 'bg-[#161a24]/10 text-[#555c6e]'
                        }`}
                      >
                        {isSelected ? <Check className="w-3.5 h-3.5" /> : '+'}
                      </span>
                    </div>

                    <div className="font-serif-kumo text-lg font-semibold leading-snug">
                      {tier.name}
                    </div>
                    <div
                      className={`mt-1 text-xs font-mono-tabular ${
                        isSelected ? 'text-[#e29b3b]' : 'text-[#4a638d]'
                      }`}
                    >
                      {tier.headline}
                    </div>

                    <p
                      className={`mt-3 text-xs leading-relaxed ${
                        isSelected ? 'text-[#e8dfd1]/85' : 'text-[#33394a]'
                      }`}
                    >
                      {tier.summary}
                    </p>
                  </div>

                  <ul
                    className={`mt-4 pt-3 border-t space-y-1.5 text-[11px] ${
                      isSelected
                        ? 'border-[#faf6ee]/15 text-[#faf6ee]/90'
                        : 'border-[#161a24]/10 text-[#33394a]'
                    }`}
                  >
                    {tier.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-1.5">
                        <span className="text-[#e29b3b] font-bold">•</span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. 18 Project Domains Index (Click any to attach to inquiry) */}
        <div className="mt-8 pt-6 border-t border-[#161a24]/12">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-xs font-mono-tabular uppercase tracking-wider text-[#4a638d] font-semibold">
              18 Library Categories · Tap any domain to pre-fill request
            </h3>
            {selectedCategory !== 'All Domains (18 Categories)' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('All Domains (18 Categories)')}
                className="text-xs font-mono-tabular text-[#d96838] hover:underline cursor-pointer"
              >
                Reset selection
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {KALEIDOSCOPE_CATEGORIES.map((cat) => {
              const isPicked = selectedCategory === `${cat.id} · ${cat.label}`;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(
                      isPicked ? 'All Domains (18 Categories)' : `${cat.id} · ${cat.label}`
                    )
                  }
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-left text-xs transition-colors cursor-pointer ${
                    isPicked
                      ? 'bg-[#161a24] text-[#faf6ee] border-[#161a24] font-semibold'
                      : 'bg-[#f3ede2]/75 text-[#161a24] border-[#161a24]/10 hover:border-[#d96838]'
                  }`}
                >
                  <span
                    className={`font-mono-tabular text-[11px] font-bold shrink-0 ${
                      isPicked ? 'text-[#e29b3b]' : 'text-[#4a638d]'
                    }`}
                  >
                    {cat.id}
                  </span>
                  <span className="truncate">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Structured 4-Step Delivery & Optional Visual Sheet Preview */}
        <div className="mt-8 pt-6 border-t border-[#161a24]/12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-xs font-mono-tabular uppercase tracking-wider text-[#4a638d] font-semibold">
              How Purchase Works · Simple 4-Step Process
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="rounded-xl bg-[#f3ede2] p-3 border border-[#161a24]/10">
                <Code2 className="w-4 h-4 text-[#4a638d] mb-1.5" />
                <div className="font-semibold text-[#161a24]">1. Browse</div>
                <div className="text-[11px] text-[#555c6e]">Pick ₹3K / ₹5K / ₹5.5K</div>
              </div>
              <div className="rounded-xl bg-[#f3ede2] p-3 border border-[#161a24]/10">
                <Layers className="w-4 h-4 text-[#d96838] mb-1.5" />
                <div className="font-semibold text-[#161a24]">2. Drive &amp; GitHub</div>
                <div className="text-[11px] text-[#555c6e]">Inspect code &amp; stack</div>
              </div>
              <div className="rounded-xl bg-[#f3ede2] p-3 border border-[#161a24]/10">
                <Sparkles className="w-4 h-4 text-[#e29b3b] mb-1.5" />
                <div className="font-semibold text-[#161a24]">3. Live Preview</div>
                <div className="text-[11px] text-[#555c6e]">Demos before purchase</div>
              </div>
              <div className="rounded-xl bg-[#f3ede2] p-3 border border-[#161a24]/10">
                <Cpu className="w-4 h-4 text-[#161a24] mb-1.5" />
                <div className="font-semibold text-[#161a24]">4. Handoff</div>
                <div className="text-[11px] text-[#555c6e]">Complete codebase</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center gap-2">
            <button
              type="button"
              onClick={() => setShowPoster((prev) => !prev)}
              className="text-xs font-mono-tabular font-semibold text-[#4a638d] hover:text-[#d96838] underline underline-offset-4 cursor-pointer"
            >
              {showPoster
                ? 'Hide Kaleidoscope Lab Overview Sheet ↑'
                : 'View Official Kaleidoscope Lab Poster Sheet ↓'}
            </button>
            <p className="text-[11px] text-[#555c6e] lg:text-right">
              Selected: <strong className="text-[#161a24]">{activeTier.price}</strong> ·{' '}
              <span className="text-[#d96838] font-medium">{selectedCategory}</span>
            </p>
          </div>
        </div>

        {showPoster && (
          <div className="mt-5 rounded-2xl overflow-hidden border border-[#161a24]/15 bg-[#0e1118] flex justify-center p-3">
            <img
              src="/assets/aistudio/image_11c03e04.png"
              alt="The Kaleidoscope Lab complete pricing plans and 18 project categories brochure"
              referrerPolicy="no-referrer"
              className="max-h-[65svh] w-auto object-contain rounded-xl"
            />
          </div>
        )}

        {/* 4. Direct Reach & Google Drive Link Bar */}
        <div className="mt-7 pt-6 border-t border-[#161a24]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={KALEIDOSCOPE_DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#161a24] text-[#faf6ee] text-xs sm:text-sm font-semibold hover:bg-[#4a638d] transition-colors whitespace-nowrap shrink-0"
            >
              <FolderOpen className="w-4 h-4 text-[#e29b3b]" />
              <span>Open Google Drive Library</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={`mailto:${RESUME_PROFILE.email}?subject=${inquirySubject}&body=${inquiryBody}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#d96838] text-[#faf6ee] text-xs sm:text-sm font-semibold hover:brightness-110 transition-all whitespace-nowrap shrink-0"
            >
              <Mail className="w-4 h-4" />
              <span>Reach Krishi for {activeTier.price} Plan</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tabular text-[#33394a]">
            <a
              href={RESUME_PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#d96838] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{RESUME_PROFILE.phone}</span>
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={RESUME_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#d96838] transition-colors"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
