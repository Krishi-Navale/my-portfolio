import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CYLINDER_ARTWORKS } from '../data/kumoMedia';
import { PROJECTS, ProjectItem } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'Systems & Security',
  '3D & Frontend',
  'Full-Stack Platforms',
];

const ProjectSchematic: React.FC<{ id: string; accent: string }> = ({ id, accent }) => {
  switch (id) {
    case 'fip':
      return (
        <svg viewBox="0 0 180 64" className="w-36 h-12 opacity-90" aria-hidden="true">
          <rect x="6" y="16" width="38" height="32" rx="4" fill="none" stroke={accent} strokeWidth="1.5" />
          <line x1="44" y1="32" x2="70" y2="32" stroke="rgba(22,26,36,0.35)" strokeDasharray="3 3" />
          <rect x="70" y="16" width="38" height="32" rx="4" fill="none" stroke={accent} strokeWidth="1.5" />
          <line x1="108" y1="32" x2="134" y2="32" stroke="rgba(22,26,36,0.35)" strokeDasharray="3 3" />
          <rect x="134" y="16" width="38" height="32" rx="4" fill="none" stroke="#4a638d" strokeWidth="1.5" />
          <circle cx="25" cy="32" r="4" fill={accent} />
          <circle cx="89" cy="32" r="4" fill={accent} />
          <circle cx="153" cy="32" r="4" fill="#161a24" />
        </svg>
      );
    case 'public-assembly':
      return (
        <svg viewBox="0 0 180 64" className="w-36 h-12 opacity-90" aria-hidden="true">
          <circle cx="90" cy="32" r="9" fill="none" stroke={accent} strokeWidth="1.6" />
          <circle cx="30" cy="14" r="4" fill="#4a638d" />
          <circle cx="30" cy="50" r="4" fill="#4a638d" />
          <circle cx="150" cy="14" r="4" fill={accent} />
          <circle cx="150" cy="50" r="4" fill={accent} />
          <line x1="34" y1="16" x2="82" y2="29" stroke="rgba(22,26,36,0.28)" />
          <line x1="34" y1="48" x2="82" y2="35" stroke="rgba(22,26,36,0.28)" />
          <line x1="98" y1="29" x2="146" y2="16" stroke={accent} />
          <line x1="98" y1="35" x2="146" y2="48" stroke={accent} />
        </svg>
      );
    case 'aura':
      return (
        <svg viewBox="0 0 180 64" className="w-36 h-12 opacity-90" aria-hidden="true">
          <polygon points="90,8 128,22 128,46 90,58 52,46 52,22" fill="none" stroke={accent} strokeWidth="1.5" />
          <polyline points="52,22 90,34 128,22" fill="none" stroke="rgba(22,26,36,0.35)" />
          <line x1="90" y1="34" x2="90" y2="58" stroke="rgba(22,26,36,0.35)" />
        </svg>
      );
    case 'cosmos':
      return (
        <svg viewBox="0 0 180 64" className="w-36 h-12 opacity-90" aria-hidden="true">
          <ellipse cx="90" cy="32" rx="68" ry="18" fill="none" stroke={accent} strokeWidth="1.3" transform="rotate(-10 90 32)" />
          <ellipse cx="90" cy="32" rx="44" ry="11" fill="none" stroke="rgba(22,26,36,0.32)" strokeWidth="1" transform="rotate(14 90 32)" />
          <circle cx="90" cy="32" r="5" fill={accent} />
          <circle cx="146" cy="22" r="3" fill="#161a24" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 64" className="w-36 h-12 opacity-90" aria-hidden="true">
          <path d="M16 48 L56 20 L102 38 L156 12" fill="none" stroke={accent} strokeWidth="1.8" />
          <circle cx="56" cy="20" r="3.5" fill="#161a24" />
          <circle cx="102" cy="38" r="3.5" fill={accent} />
          <circle cx="156" cy="12" r="4" fill={accent} />
        </svg>
      );
  }
};

const ProjectArchitectureLab: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [payload, setPayload] = useState('evidence_frame_042 :: actor=node-7 :: ts=1774829104');
  const [digestHex, setDigestHex] = useState('Computing SHA-256...');
  const [tampered, setTampered] = useState(false);

  const [cacheMode, setCacheMode] = useState<'cold' | 'redis'>('redis');
  const [gpuMode, setGpuMode] = useState<'naive' | 'instanced'>('instanced');

  useEffect(() => {
    setTampered(false);
    setCacheMode('redis');
    setGpuMode('instanced');
  }, [project.id]);

  useEffect(() => {
    if (project.id !== 'fip') return;
    let active = true;

    const computeDigest = async () => {
      try {
        if (typeof window !== 'undefined' && window.crypto?.subtle) {
          const encoded = new TextEncoder().encode(payload);
          const buf = await window.crypto.subtle.digest('SHA-256', encoded);
          const hex = Array.from(new Uint8Array(buf))
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('');
          if (active) setDigestHex(hex);
        }
      } catch {
        if (active) setDigestHex('WebCrypto unavailable in this context');
      }
    };
    computeDigest();

    return () => {
      active = false;
    };
  }, [payload, project.id]);

  if (project.id === 'fip') {
    const displayedHash = tampered ? `ff${digestHex.slice(2, 62)}00` : digestHex;

    return (
      <div className="mt-7 rounded-2xl bg-[#161a24] border border-[#161a24]/15 p-4 sm:p-5 text-[#faf6ee]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono-tabular uppercase tracking-wider text-[#e29b3b]">
            Interactive Hash-Chain Verifier (WebCrypto SHA-256)
          </span>
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-mono-tabular font-semibold ${
              tampered ? 'text-[#d96838]' : 'text-[#758fb8]'
            }`}
          >
            {tampered ? (
              <>
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>CHAIN MISMATCH</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SEAL VERIFIED</span>
              </>
            )}
          </span>
        </div>

        <label
          className="block text-[11px] font-mono-tabular text-[#e8dfd1]/75 mb-1.5"
          htmlFor="fip-payload-input"
        >
          Live evidence frame payload
        </label>
        <input
          id="fip-payload-input"
          type="text"
          value={payload}
          onChange={(e) => setPayload(e.target.value)}
          className="w-full rounded-lg bg-[#0e1118] border border-[#faf6ee]/15 px-3 py-2 text-xs font-mono-tabular text-[#faf6ee] focus:outline-none focus:border-[#e29b3b]"
        />

        <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <code className="text-[11px] font-mono-tabular text-[#e8dfd1] break-all bg-[#0e1118] px-3 py-2 rounded-lg border border-[#faf6ee]/10 flex-1">
            {displayedHash}
          </code>
          <button
            type="button"
            onClick={() => setTampered((prev) => !prev)}
            className="px-3 py-2 rounded-lg border border-[#faf6ee]/25 text-xs font-semibold text-[#faf6ee] hover:border-[#d96838] hover:text-[#d96838] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {tampered ? 'Restore Seal' : 'Simulate Bit Flip'}
          </button>
        </div>
      </div>
    );
  }

  if (project.id === 'public-assembly' || project.id === 'aura' || project.id === 'velocity') {
    const isOptimized = cacheMode === 'redis';
    const coldMs = project.id === 'public-assembly' ? 148 : project.id === 'aura' ? 210 : 124;
    const warmMs = project.id === 'public-assembly' ? 38 : project.id === 'aura' ? 46 : 34;
    const activeMs = isOptimized ? warmMs : coldMs;
    const barPct = Math.round((activeMs / coldMs) * 100);

    return (
      <div className="mt-7 rounded-2xl bg-[#161a24] border border-[#161a24]/15 p-4 sm:p-5 text-[#faf6ee]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="text-xs font-mono-tabular uppercase tracking-wider text-[#e29b3b]">
            Interactive Edge &amp; Cache Comparison
          </span>
          <div className="inline-flex rounded-lg bg-[#0e1118] p-0.5 border border-[#faf6ee]/12">
            <button
              type="button"
              onClick={() => setCacheMode('cold')}
              className={`px-2.5 py-1 text-[11px] font-mono-tabular rounded-md transition-colors cursor-pointer ${
                !isOptimized ? 'bg-[#d96838] text-[#faf6ee]' : 'text-[#e8dfd1]/75 hover:text-white'
              }`}
            >
              Cold Origin
            </button>
            <button
              type="button"
              onClick={() => setCacheMode('redis')}
              className={`px-2.5 py-1 text-[11px] font-mono-tabular rounded-md transition-colors cursor-pointer ${
                isOptimized ? 'bg-[#e29b3b] text-[#0e1118] font-semibold' : 'text-[#e8dfd1]/75 hover:text-white'
              }`}
            >
              Redis + Edge HIT
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono-tabular">
            <span className="text-[#e8dfd1]">
              {isOptimized ? 'Cached Redis / Edge Response' : 'Uncached Database Traversal'}
            </span>
            <span className={isOptimized ? 'text-[#e29b3b] font-semibold' : 'text-[#d96838] font-semibold'}>
              {activeMs} ms p95
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#faf6ee]/15 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isOptimized ? 'bg-gradient-to-r from-[#4a638d] to-[#e29b3b]' : 'bg-[#d96838]'
              }`}
              style={{ width: `${barPct}%` }}
            />
          </div>
          <p className="text-[11px] font-mono-tabular text-[#e8dfd1]/75">
            {isOptimized
              ? `${Math.round(((coldMs - warmMs) / coldMs) * 100)}% faster response with deterministic cache invalidation.`
              : 'Origin query bound by full index scan and cold TLS handshakes.'}
          </p>
        </div>
      </div>
    );
  }

  const isInstanced = gpuMode === 'instanced';
  return (
    <div className="mt-7 rounded-2xl bg-[#161a24] border border-[#161a24]/15 p-4 sm:p-5 text-[#faf6ee]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <span className="text-xs font-mono-tabular uppercase tracking-wider text-[#e29b3b]">
          Interactive Render Pipeline Mode
        </span>
        <div className="inline-flex rounded-lg bg-[#0e1118] p-0.5 border border-[#faf6ee]/12">
          <button
            type="button"
            onClick={() => setGpuMode('naive')}
            className={`px-2.5 py-1 text-[11px] font-mono-tabular rounded-md transition-colors cursor-pointer ${
              !isInstanced ? 'bg-[#d96838] text-[#faf6ee]' : 'text-[#e8dfd1]/75 hover:text-white'
            }`}
          >
            Naive Meshes
          </button>
          <button
            type="button"
            onClick={() => setGpuMode('instanced')}
            className={`px-2.5 py-1 text-[11px] font-mono-tabular rounded-md transition-colors cursor-pointer ${
              isInstanced ? 'bg-[#e29b3b] text-[#0e1118] font-semibold' : 'text-[#e8dfd1]/75 hover:text-white'
            }`}
          >
            Instanced + Culled
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl bg-[#0e1118] border border-[#faf6ee]/10 p-3">
          <div className="text-sm sm:text-base font-extrabold font-mono-tabular text-[#faf6ee]">
            {isInstanced ? '60 FPS' : '35 FPS'}
          </div>
          <div className="text-[11px] font-mono-tabular text-[#e8dfd1]/70">Frame Rate</div>
        </div>
        <div className="rounded-xl bg-[#0e1118] border border-[#faf6ee]/10 p-3">
          <div className="text-sm sm:text-base font-extrabold font-mono-tabular text-[#faf6ee]">
            {isInstanced ? '12' : '1,024'}
          </div>
          <div className="text-[11px] font-mono-tabular text-[#e8dfd1]/70">Draw Calls</div>
        </div>
        <div className="rounded-xl bg-[#0e1118] border border-[#faf6ee]/10 p-3">
          <div
            className={`text-sm sm:text-base font-extrabold font-mono-tabular ${
              isInstanced ? 'text-[#e29b3b]' : 'text-[#d96838]'
            }`}
          >
            {isInstanced ? '4.2 ms' : '28.4 ms'}
          </div>
          <div className="text-[11px] font-mono-tabular text-[#e8dfd1]/70">GPU Frame</div>
        </div>
      </div>
    </div>
  );
};

interface CylinderShowcaseProps {
  activeProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

export const CylinderShowcase: React.FC<CylinderShowcaseProps> = ({
  activeProject,
  onSelectProject,
}) => {
  const [filter, setFilter] = useState<'All' | ProjectItem['category']>('All');
  const [scrollSlideProgress, setScrollSlideProgress] = useState(0);
  const [manualSlideIndex, setManualSlideIndex] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  const stageSectionRef = useRef<HTMLElement>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const progressRailRef = useRef<HTMLDivElement>(null);

  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const visibleProjects = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  // ScrollTrigger driving smooth sequential one-after-another 3D slide deck on BOTH Desktop & Phone!
  useEffect(() => {
    if (filter !== 'All') return;
    const section = stageSectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          if (progressRailRef.current) {
            progressRailRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
          }
          setManualSlideIndex((prev) => (prev === null ? prev : null));
          setScrollSlideProgress(p * (PROJECTS.length - 1));
        },
      });
    }, section);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [filter]);

  useEffect(() => {
    if (filter === 'All') return;
    const container = gridContainerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        container.children,
        { x: -48, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.65, stagger: 0.09, ease: 'power3.out' }
      );
    }, container);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [filter]);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject, onSelectProject]);

  const activeFloatIndex =
    manualSlideIndex !== null ? manualSlideIndex : scrollSlideProgress;
  const focusedIdx = Math.min(
    PROJECTS.length - 1,
    Math.max(0, Math.round(activeFloatIndex))
  );

  const stepSlide = (dir: -1 | 1) => {
    const next = (focusedIdx + dir + PROJECTS.length) % PROJECTS.length;
    setManualSlideIndex(next);
  };

  return (
    <>
      <section
        id="work"
        ref={stageSectionRef}
        className={`relative surface-paper kumo-paper-texture ${
          filter === 'All' ? 'h-[400vh] lg:h-[510vh]' : 'pt-24 pb-20 sm:py-28'
        }`}
      >
        <div
          className={`${
            filter === 'All'
              ? 'sticky top-0 h-[100svh] flex flex-col justify-between pt-[68px] pb-3 sm:pt-[76px] sm:pb-5 lg:pt-[78px] lg:pb-6 overflow-hidden'
              : 'max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12'
          }`}
        >
          {/* Top Masthead: "Selected works" + Discipline Filter */}
          <div className="relative z-20 max-w-[1380px] w-full mx-auto px-4 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <p className="text-[11px] sm:text-xs font-mono-tabular text-[#4a638d] tracking-wide">
                  Act IV · Selected Productions · Slide {String(focusedIdx + 1).padStart(2, '0')} /{' '}
                  {String(PROJECTS.length).padStart(2, '0')}
                </p>
                {filter === 'All' && (
                  <div className="w-16 sm:w-28 h-[2px] bg-[#161a24]/15 rounded-full overflow-hidden">
                    <div
                      ref={progressRailRef}
                      className="h-full bg-gradient-to-r from-[#4a638d] via-[#e29b3b] to-[#d96838] origin-left scale-x-0"
                    />
                  </div>
                )}
              </div>
              <h2 className="font-serif-kumo text-[clamp(1.6rem,4vw,3.6rem)] font-medium tracking-[-0.025em] leading-[0.96] text-[#161a24]">
                Selected works
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#faf6ee]/90 border border-[#161a24]/12 rounded-xl shadow-sm"
            >
              {CATEGORIES.map((cat) => {
                const isSelected = filter === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onClick={() => {
                      setFilter(cat);
                      setManualSlideIndex(null);
                    }}
                    className={`px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#161a24] text-[#faf6ee]'
                        : 'text-[#555c6e] hover:text-[#161a24]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {filter === 'All' ? (
            <>
              {/* Desktop & Phone Responsive Sequential Left-to-Right 3D Curved Slide Deck */}
              <div
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0].clientX;
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null) return;
                  const dx = e.changedTouches[0].clientX - touchStartX.current;
                  touchStartX.current = null;
                  if (Math.abs(dx) > 42) {
                    stepSlide(dx < 0 ? 1 : -1);
                  }
                }}
                className="relative flex-1 min-h-0 w-full flex items-center justify-center [perspective:1500px] overflow-visible my-1.5 sm:my-3 touch-pan-y"
              >
                {PROJECTS.map((project, idx) => {
                  const delta = idx - activeFloatIndex;
                  const absDelta = Math.abs(delta);
                  const isActive = absDelta < 0.45;
                  const spreadVw = isDesktop ? 56 : 86;
                  const translateX = delta * spreadVw;
                  const translateZ = -Math.min(280, absDelta * (isDesktop ? 190 : 120));
                  const rotateY = -Math.max(-30, Math.min(30, delta * (isDesktop ? 18 : 14)));
                  const scale = Math.max(0.76, 1 - absDelta * 0.14);
                  const opacity = absDelta > 2.2 ? 0 : Math.max(0.18, 1 - absDelta * 0.45);
                  const zIndex = Math.round(30 - absDelta * 10);

                  return (
                    <article
                      key={project.id}
                      onClick={() => {
                        if (isActive) {
                          onSelectProject(project);
                        } else {
                          setManualSlideIndex(idx);
                        }
                      }}
                      data-cursor={isActive ? 'Inspect' : 'Slide'}
                      style={{
                        transform: `translate3d(${translateX.toFixed(2)}vw, 0px, ${translateZ.toFixed(
                          1
                        )}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                        opacity,
                        zIndex,
                        pointerEvents: absDelta > 1.8 ? 'none' : 'auto',
                      }}
                      className={`absolute w-[89vw] max-w-[420px] lg:max-w-none lg:w-[min(78vw,940px)] rounded-[20px] lg:rounded-[28px] bg-[#faf6ee] border transition-[border-color,box-shadow] duration-300 cursor-pointer overflow-hidden shadow-[0_32px_80px_-28px_rgba(22,26,36,0.28)] ${
                        isActive
                          ? 'border-[#161a24]/25 ring-1 ring-[#d96838]/30'
                          : 'border-[#161a24]/12'
                      }`}
                    >
                      <div className="flex flex-col lg:grid lg:grid-cols-12 items-stretch lg:min-h-[360px]">
                        {/* Left / Top Visual Frame */}
                        <div className="h-28 sm:h-36 lg:h-auto lg:col-span-5 relative overflow-hidden bg-[#161a24]">
                          <img
                            src={CYLINDER_ARTWORKS[idx % CYLINDER_ARTWORKS.length]}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0e1118]/90 via-[#0e1118]/25 to-transparent" />
                          <div className="absolute top-2.5 left-3.5 right-3.5 lg:top-5 lg:left-5 lg:right-5 flex items-center justify-between text-[11px] lg:text-xs font-mono-tabular text-[#faf6ee]">
                            <span className="px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-md bg-[#0e1118]/65 backdrop-blur-sm">
                              Slide {project.index}
                            </span>
                            <span className="px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-md bg-[#0e1118]/65 backdrop-blur-sm text-[#e29b3b]">
                              {project.liveBadge || project.year}
                            </span>
                          </div>
                          <div className="absolute bottom-2.5 left-3.5 right-3.5 lg:bottom-6 lg:left-6 lg:right-6">
                            <div className="text-xl sm:text-3xl lg:text-4xl font-extrabold font-mono-tabular text-[#faf6ee] leading-none">
                              {project.kpi}
                            </div>
                            <div className="mt-0.5 text-[11px] lg:text-xs text-[#e8dfd1]/85 line-clamp-1">
                              {project.kpiLabel}
                            </div>
                          </div>
                        </div>

                        {/* Right / Bottom Engineering Specifications */}
                        <div className="lg:col-span-7 p-3.5 sm:p-5 lg:p-7 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between gap-4 mb-1.5 lg:mb-2.5">
                              <span className="text-[11px] lg:text-xs font-mono-tabular text-[#4a638d] line-clamp-1">
                                {project.category} · {project.stack.slice(0, 3).join(' · ')}
                              </span>
                              <div className="hidden lg:block">
                                <ProjectSchematic id={project.id} accent={project.accent} />
                              </div>
                            </div>

                            <h3 className="font-serif-kumo text-lg sm:text-2xl lg:text-[clamp(1.55rem,2.4vw,2.25rem)] font-medium tracking-[-0.025em] leading-[1.08] text-[#161a24]">
                              {project.title}
                            </h3>
                            <p className="mt-0.5 font-serif-editorial italic text-xs sm:text-base lg:text-lg text-[#555c6e] line-clamp-1">
                              {project.subtitle}
                            </p>

                            <p className="mt-2 lg:mt-3.5 text-xs sm:text-sm text-[#272c3a] leading-relaxed line-clamp-2 sm:line-clamp-3 lg:line-clamp-none">
                              {project.summary}
                            </p>

                            <ul className="hidden sm:block mt-2.5 lg:mt-3.5 space-y-1 text-xs text-[#33394a]">
                              {project.architecture.slice(0, 2).map((line) => (
                                <li key={line} className="flex items-start gap-2">
                                  <span
                                    aria-hidden="true"
                                    className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                                    style={{ backgroundColor: project.accent }}
                                  />
                                  <span className="line-clamp-1 lg:line-clamp-none">{line}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-3 lg:mt-5 pt-2.5 lg:pt-3.5 border-t border-[#161a24]/10 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onSelectProject(project);
                                }}
                                className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#161a24] text-[#faf6ee] text-[11px] sm:text-xs font-semibold hover:bg-[#d96838] transition-colors cursor-pointer whitespace-nowrap"
                              >
                                <span>Inspect Lab</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </button>

                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#d96838] text-[#d96838] text-[11px] sm:text-xs font-semibold hover:bg-[#d96838] hover:text-[#faf6ee] transition-colors whitespace-nowrap"
                                >
                                  <span>Visit Live Site</span>
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>

                            <span className="hidden sm:inline text-xs font-mono-tabular text-[#555c6e]">
                              Slide {project.index}
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Bottom Slide Sequence Controls & Project Jumper */}
              <div className="relative z-20 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
                <div className="hidden sm:flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
                  {PROJECTS.map((proj, idx) => {
                    const isCurrent = idx === focusedIdx;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => setManualSlideIndex(idx)}
                        className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#161a24] text-[#faf6ee] font-semibold'
                            : 'text-[#555c6e] hover:text-[#161a24]'
                        }`}
                      >
                        {proj.index} · {proj.title.split(' ')[0]}
                      </button>
                    );
                  })}
                </div>

                <span className="sm:hidden text-[11px] font-mono-tabular text-[#555c6e] truncate">
                  Swipe or scroll · {PROJECTS[focusedIdx]?.title}
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepSlide(-1)}
                    aria-label="Previous project slide"
                    className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#161a24]/20 bg-[#faf6ee] text-[#161a24] grid place-items-center hover:border-[#d96838] hover:text-[#d96838] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSlide(1)}
                    aria-label="Next project slide"
                    className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#161a24]/20 bg-[#faf6ee] text-[#161a24] grid place-items-center hover:border-[#d96838] hover:text-[#d96838] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* Mobile Stack or Category-Filtered Grid (Sequential Slides Stacked Cleanly) */
            <div
              ref={gridContainerRef}
              className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visibleProjects.map((project, idx) => (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  data-cursor="Inspect"
                  className="group relative rounded-[22px] p-6 sm:p-7 flex flex-col justify-between overflow-hidden bg-[#faf6ee] border border-[#161a24]/12 hover:border-[#d96838] transition-colors duration-300 cursor-pointer min-h-[390px] text-left shadow-[0_18px_45px_-28px_rgba(22,26,36,0.2)]"
                >
                  <div className="relative z-10">
                    <div className="h-32 w-full rounded-xl overflow-hidden mb-5 border border-[#161a24]/10 relative">
                      <img
                        src={CYLINDER_ARTWORKS[idx % CYLINDER_ARTWORKS.length]}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {project.liveBadge && (
                        <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-md bg-[#161a24]/85 text-[#e29b3b] text-[10px] font-mono-tabular">
                          {project.liveBadge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-mono-tabular text-[#4a638d]">
                        Slide {project.index} · {project.stack.slice(0, 3).join(' · ')}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#555c6e] group-hover:text-[#d96838] shrink-0" />
                    </div>
                    <ProjectSchematic id={project.id} accent={project.accent} />
                    <h3 className="mt-3 font-serif-kumo text-2xl font-medium text-[#161a24] leading-tight">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#33394a] leading-relaxed">{project.summary}</p>
                  </div>

                  <div className="relative z-10 mt-5 pt-4 border-t border-[#161a24]/10 flex items-end justify-between gap-3">
                    <div>
                      <div className="text-3xl font-extrabold font-mono-tabular text-[#161a24] leading-none">
                        {project.kpi}
                      </div>
                      <div className="mt-1 text-xs text-[#555c6e]">{project.kpiLabel}</div>
                    </div>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs font-semibold text-[#d96838] hover:underline whitespace-nowrap"
                      >
                        Live Site ↗
                      </a>
                    ) : (
                      <span className="text-xs font-semibold text-[#d96838]">Inspect Lab →</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Case Study Detail Modal with Interactive Architecture Mini-Lab */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#0e1118]/75 backdrop-blur-sm"
          onClick={() => onSelectProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full max-h-[90svh] overflow-y-auto rounded-[24px] bg-[#faf6ee] border border-[#161a24]/15 p-6 sm:p-10 text-[#161a24] shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close case study"
              onClick={() => onSelectProject(null)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#161a24]/18 flex items-center justify-center text-[#555c6e] hover:text-[#161a24] hover:border-[#d96838] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-xs font-mono-tabular text-[#4a638d] mb-3">
              {activeProject.index} · {activeProject.category} · {activeProject.year}
            </div>

            <h3
              id="case-study-title"
              className="font-serif-kumo text-2xl sm:text-4xl font-medium tracking-tight text-[#161a24] pr-10"
            >
              {activeProject.title}
            </h3>
            <p className="mt-2 font-serif-editorial italic text-xl text-[#555c6e]">
              {activeProject.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono-tabular text-[#555c6e] pb-6 border-b border-[#161a24]/12">
              <span>Stack:</span>
              <span>{activeProject.stack.join(' · ')}</span>
            </div>

            <p className="mt-6 text-base text-[#33394a] leading-relaxed">{activeProject.summary}</p>

            {/* Bespoke Interactive Architecture Mini-Lab */}
            <ProjectArchitectureLab project={activeProject} />

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-mono-tabular text-[#4a638d] mb-3 uppercase tracking-wider">
                  System Architecture
                </h4>
                <ul className="space-y-2.5 text-sm text-[#161a24]">
                  {activeProject.architecture.map((item) => (
                    <li key={item} className="leading-relaxed">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-mono-tabular text-[#4a638d] mb-3 uppercase tracking-wider">
                  Measured Outcomes
                </h4>
                <ul className="space-y-2.5 text-sm text-[#161a24]">
                  {activeProject.highlights.map((item) => (
                    <li key={item} className="leading-relaxed">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#161a24]/12 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-3xl font-extrabold font-mono-tabular text-[#161a24]">
                  {activeProject.kpi}
                </div>
                <div className="text-xs text-[#555c6e]">{activeProject.kpiLabel}</div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#d96838] text-[#faf6ee] font-semibold text-sm hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                  >
                    <span>Visit Live Deployment</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                <a
                  href={activeProject.href || 'https://github.com/Krishi-Navale'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#161a24] text-[#faf6ee] font-semibold text-sm hover:bg-[#4a638d] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View on GitHub</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
