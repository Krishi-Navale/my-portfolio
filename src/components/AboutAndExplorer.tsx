import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Download, FileText, Search, Sparkles } from 'lucide-react';
import { EXPLORER_ENTRIES, HERO_FACTS, RESUME_PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface AboutAndExplorerProps {
  onSelectProjectById: (id: string) => void;
  onNavigate?: (targetId: string) => void;
}

export const AboutAndExplorer: React.FC<AboutAndExplorerProps> = ({
  onSelectProjectById,
  onNavigate,
}) => {
  // Architect Profile Portrait & Choreography refs
  const aboutRef = useRef<HTMLElement>(null);
  const portraitFrameRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const portraitSheenRef = useRef<HTMLDivElement>(null);
  const factRulesRef = useRef<Array<HTMLDivElement | null>>([]);
  const factNumbersRef = useRef<Array<HTMLDivElement | null>>([]);
  const [portraitLoaded, setPortraitLoaded] = useState(true);

  // Scroll-Scrubbed System Brief state
  const explorerSectionRef = useRef<HTMLElement>(null);
  const explorerProgressBarRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<(typeof EXPLORER_ENTRIES)[number]['tab']>('All');
  const [scrubProgress, setScrubProgress] = useState(0);
  const [tabOverrideProgress, setTabOverrideProgress] = useState<number | null>(null);
  const tabAnimRef = useRef<number>(0);

  // Creative Technologist & Growth Engineer Morph + 3D Spectral Echo refs
  const morphSectionRef = useRef<HTMLElement>(null);
  const morphStageRef = useRef<HTMLDivElement>(null);
  const wordLeftRef = useRef<HTMLDivElement>(null);
  const wordRightRef = useRef<HTMLDivElement>(null);
  const spectrumRuleRef = useRef<HTMLDivElement>(null);
  const growthMaskRef = useRef<HTMLDivElement>(null);
  const growthPillarsRef = useRef<HTMLDivElement>(null);
  const morphLockupRef = useRef<HTMLDivElement>(null);
  const morphAuraRef = useRef<HTMLDivElement>(null);

  const echoSectionRef = useRef<HTMLElement>(null);
  const echoLayersRef = useRef<Array<HTMLDivElement | null>>([]);

  const currentEntry =
    EXPLORER_ENTRIES.find((item) => item.tab === activeTab) || EXPLORER_ENTRIES[0];

  const effectiveProgress = tabOverrideProgress !== null ? tabOverrideProgress : scrubProgress;
  const qRatio = Math.min(1, effectiveProgress / 0.28);
  const aRatio = effectiveProgress <= 0.28 ? 0 : Math.min(1, (effectiveProgress - 0.28) / 0.56);

  const qCount = Math.floor(qRatio * currentEntry.question.length);
  const answerWords = currentEntry.answer.split(' ');
  const aWordCount = Math.floor(aRatio * answerWords.length);

  const displayedQuestion = currentEntry.question.slice(0, qCount);
  const displayedAnswer = answerWords.slice(0, aWordCount).join(' ');
  const showToolbar = effectiveProgress >= 0.84;

  // 1. Choreographed Architect Profile Reveal
  useEffect(() => {
    const aboutEl = aboutRef.current;
    const frame = portraitFrameRef.current;
    const img = portraitImgRef.current;
    if (!aboutEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (frame && img) {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(18% 0% 18% 0% round 24px)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            opacity: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 85%',
              end: 'top 25%',
              scrub: 0.6,
            },
          }
        );

        gsap.fromTo(
          img,
          { scale: 1.14, yPercent: 4 },
          {
            scale: 1.0,
            yPercent: -3,
            ease: 'none',
            scrollTrigger: {
              trigger: aboutEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        '.architect-title-reveal',
        { yPercent: 45, opacity: 0.25 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: aboutEl,
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.architect-bio-line',
        { y: 18, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: aboutEl,
            start: 'top 86%',
            once: true,
          },
        }
      );

      factRulesRef.current.forEach((ruleEl, i) => {
        if (!ruleEl) return;
        gsap.fromTo(
          ruleEl,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.75,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ruleEl,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      const factTargets = [
        { target: 4, decimals: 0, suffix: '' },
        { target: 10, decimals: 0, suffix: '+' },
        { target: 8.3, decimals: 1, suffix: '' },
        { target: 2027, decimals: 0, suffix: '', startAt: 2023 },
      ];

      factNumbersRef.current.forEach((numEl, idx) => {
        if (!numEl) return;
        const spec = factTargets[idx];
        const obj = { val: spec.startAt ?? 0 };
        gsap.to(obj, {
          val: spec.target,
          duration: 1.25,
          delay: idx * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: numEl,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            numEl.textContent = `${obj.val.toFixed(spec.decimals)}${spec.suffix}`;
          },
        });
      });
    }, aboutEl);

    return () => ctx.revert();
  }, []);

  const handlePortraitPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const frame = portraitFrameRef.current;
    const sheen = portraitSheenRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    frame.style.transform = `perspective(1100px) rotateY(${(nx * 7).toFixed(2)}deg) rotateX(${(
      -ny * 7
    ).toFixed(2)}deg)`;
    if (sheen) {
      sheen.style.opacity = '1';
      sheen.style.background = `radial-gradient(circle at ${((nx + 0.5) * 100).toFixed(1)}% ${(
        (ny + 0.5) *
        100
      ).toFixed(1)}%, rgba(226,155,59,0.24), rgba(217,104,56,0.16) 34%, transparent 62%)`;
    }
  };

  const handlePortraitPointerLeave = () => {
    if (portraitFrameRef.current) {
      portraitFrameRef.current.style.transform = '';
    }
    if (portraitSheenRef.current) {
      portraitSheenRef.current.style.opacity = '0';
    }
  };

  // 2. Scroll-Scrubbed Pinned Sequence for Act III: Interactive System Brief
  useEffect(() => {
    const section = explorerSectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setScrubProgress(1);
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (explorerProgressBarRef.current) {
            explorerProgressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
          }
          const quantized = Math.round(p * 120) / 120;
          setScrubProgress((prev) => (prev === quantized ? prev : quantized));
          setTabOverrideProgress((prev) => (prev === null ? prev : null));
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSelectTab = (tab: (typeof EXPLORER_ENTRIES)[number]['tab']) => {
    setActiveTab(tab);
    cancelAnimationFrame(tabAnimRef.current);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setTabOverrideProgress(1);
      return;
    }

    const start = performance.now();
    const duration = 1200;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setTabOverrideProgress(eased);
      if (explorerProgressBarRef.current) {
        explorerProgressBarRef.current.style.transform = `scaleX(${eased.toFixed(4)})`;
      }
      if (t < 1) {
        tabAnimRef.current = requestAnimationFrame(step);
      }
    };
    tabAnimRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => cancelAnimationFrame(tabAnimRef.current);
  }, []);

  // 3. Creative Technologist & Growth Engineer Morph + Kumo Echo Chamber
  useEffect(() => {
    const morphEl = morphSectionRef.current;
    const stageEl = morphStageRef.current;
    const wordL = wordLeftRef.current;
    const wordR = wordRightRef.current;
    const rule = spectrumRuleRef.current;
    const growthMask = growthMaskRef.current;
    const pillars = growthPillarsRef.current;
    const lockup = morphLockupRef.current;
    const aura = morphAuraRef.current;
    const echoEl = echoSectionRef.current;

    if (
      !morphEl ||
      !stageEl ||
      !wordL ||
      !wordR ||
      !rule ||
      !growthMask ||
      !pillars ||
      !lockup ||
      !echoEl
    ) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      stageEl.style.backgroundColor = '#0e1118';
      stageEl.style.color = '#faf6ee';
      return;
    }

    const mix = (a: number[], b: number[], t: number) =>
      a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',');

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: morphEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;

          const p1 = Math.min(1, p / 0.38);
          const ease1 = 1 - Math.pow(1 - p1, 3);

          // Seamless interpolation: Warm Kumo Paper (#f3ede2) <-> Deep Cel-Slate (#0e1118)
          const bgMix = Math.min(1, p / 0.42);
          stageEl.style.backgroundColor = `rgb(${mix([243, 237, 226], [14, 17, 24], bgMix)})`;
          stageEl.style.color = `rgb(${mix([22, 26, 36], [250, 246, 238], bgMix)})`;

          const isPhone = window.innerWidth < 640;
          const shiftX = (1 - ease1) * (isPhone ? 8 : 22);
          const skew = (1 - ease1) * (isPhone ? 4 : 7);
          wordL.style.transform = `translate3d(${(-shiftX).toFixed(2)}vw, 0, 0) skewX(${(-skew).toFixed(2)}deg)`;
          wordR.style.transform = `translate3d(${shiftX.toFixed(2)}vw, 0, 0) skewX(${skew.toFixed(2)}deg)`;

          rule.style.transform = `scaleX(${ease1.toFixed(4)})`;

          const p2 = p < 0.32 ? 0 : Math.min(1, (p - 0.32) / 0.36);
          const ease2 = 1 - Math.pow(1 - p2, 3);
          const clipBottom = (1 - ease2) * 100;
          growthMask.style.clipPath = `inset(0% 0% ${clipBottom.toFixed(1)}% 0%)`;
          growthMask.style.transform = `translate3d(0, ${((1 - ease2) * 24).toFixed(1)}px, 0)`;

          pillars.style.opacity = ease2.toFixed(3);
          pillars.style.transform = `translate3d(0, ${((1 - ease2) * 16).toFixed(1)}px, 0)`;

          if (aura) {
            aura.style.opacity = String(0.18 + ease2 * 0.58);
            aura.style.transform = `scale(${(0.75 + p * 0.65).toFixed(3)})`;
          }

          const p3 = p < 0.72 ? 0 : Math.min(1, (p - 0.72) / 0.28);
          const scaleBoost = isPhone ? 0.08 : 0.14;
          const exitScale = isPhone ? 0.1 : 0.2;
          const scaleLockup = 0.92 + Math.min(1, p / 0.72) * scaleBoost + p3 * exitScale;
          const rotX = p3 * 20;
          const opLockup = 1 - p3 * 0.95;
          lockup.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) scale(${scaleLockup.toFixed(4)})`;
          lockup.style.opacity = Math.max(0, opLockup).toFixed(3);
        },
      });

      const echoPalette = [
        'rgba(217, 104, 56, 0.88)',
        'rgba(226, 155, 59, 0.80)',
        'rgba(117, 143, 184, 0.72)',
        'rgba(74, 99, 141, 0.58)',
        'rgba(232, 223, 209, 0.42)',
        'rgba(217, 104, 56, 0.28)',
      ];

      ScrollTrigger.create({
        trigger: echoEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const q = self.progress;
          const isPhone = window.innerWidth < 640;
          echoLayersRef.current.forEach((layer, i) => {
            if (!layer) return;
            const ty = i * q * (isPhone ? -16 : -34);
            const tz = -i * (1 - q) * (isPhone ? 36 : 75);
            const sc = 1 + i * q * (isPhone ? 0.025 : 0.05);
            const op = i === 0 ? 1 : Math.max(0, 1 - i * 0.12) * Math.min(1, q * 3.1);
            layer.style.transform = `perspective(1000px) translate3d(0, ${ty.toFixed(
              1
            )}px, ${tz.toFixed(1)}px) scale(${sc.toFixed(4)})`;
            layer.style.opacity = String(op);
            if (i > 0) {
              layer.style.webkitTextStroke = `1.5px ${echoPalette[(i - 1) % echoPalette.length]}`;
            }
          });
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ACT II: Editorial Architect Profile with Unbroken Studio Portrait */}
      <section
        id="about"
        ref={aboutRef}
        className="surface-cel-dark py-24 sm:py-36 px-5 sm:px-8 lg:px-16 overflow-hidden"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Clean Unbroken Studio Portrait */}
          <div className="lg:col-span-5">
            {portraitLoaded ? (
              <div
                ref={portraitFrameRef}
                onPointerMove={handlePortraitPointerMove}
                onPointerLeave={handlePortraitPointerLeave}
                data-cursor="Krishi"
                className="architect-portrait-frame"
              >
                <img
                  ref={portraitImgRef}
                  src="/assets/aistudio/image_4102543e.png"
                  alt="Krishi Navale — Creative Technologist and Growth Engineer"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitLoaded(false)}
                  className="architect-portrait-img"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0e1118]/85 via-transparent to-transparent pointer-events-none"
                />
                <div
                  ref={portraitSheenRef}
                  aria-hidden="true"
                  style={{ opacity: 0 }}
                  className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                />
                <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs font-mono-tabular text-[#faf6ee] pointer-events-none">
                  <span>Krishi Navale</span>
                  <span>Hubli · CSD ’27</span>
                </div>
              </div>
            ) : (
              <div className="architect-portrait-frame flex items-center justify-center p-8 text-center">
                <span className="font-serif-editorial italic text-2xl text-[#e29b3b]">
                  Krishi Navale · Engineer &amp; Architect
                </span>
              </div>
            )}
          </div>

          {/* Right: Masked Headline, Bio Prose & Animated Facts Ledger */}
          <div className="lg:col-span-7">
            <p className="text-xs font-mono-tabular text-[#e29b3b] mb-4">Act II · The Architect</p>
            <div className="overflow-hidden mb-7">
              <h2 className="architect-title-reveal font-serif-kumo text-[clamp(2.5rem,5.4vw,5.2rem)] font-medium tracking-[-0.025em] leading-[0.96] text-[#faf6ee]">
                Hi, I’m Krishi.
              </h2>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-[#e8dfd1]/90 max-w-[54ch] leading-relaxed">
              <p className="architect-bio-line">
                I’m a performance-driven Software Engineer and Solution Architect working where
                expressive motion design, low-latency systems, and cybersecurity meet. I ship
                full-stack <span className="text-[#faf6ee] font-semibold">MERN</span> and{' '}
                <span className="text-[#faf6ee] font-semibold">Next.js</span> platforms, integrate{' '}
                <span className="text-[#e29b3b] font-semibold">88%+ accuracy AI/ML models</span>,
                audit codebases against{' '}
                <span className="text-[#faf6ee] font-semibold">OWASP Top 10</span>, and deploy
                containerized microservices behind{' '}
                <span className="text-[#faf6ee] font-semibold">Nginx on AWS &amp; GCP</span>.
              </p>
              <p className="architect-bio-line">
                My standard is sub-50ms Redis &amp; PostgreSQL APIs, deterministic SHA-256
                cryptographic integrity, automated GitHub Actions CI/CD, and 60 FPS WebGL
                craftsmanship — so interfaces that feel cinematic in the browser also stand firm in
                production.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {HERO_FACTS.map((fact, idx) => (
                <div key={fact.label} className="relative pt-4">
                  <div
                    ref={(el) => {
                      factRulesRef.current[idx] = el;
                    }}
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#e29b3b]/65 via-[#faf6ee]/20 to-transparent origin-left"
                  />
                  <div
                    ref={(el) => {
                      factNumbersRef.current[idx] = el;
                    }}
                    className="text-[clamp(1.85rem,3vw,2.7rem)] font-extrabold font-mono-tabular bg-gradient-to-r from-[#faf6ee] via-[#e29b3b] to-[#d96838] bg-clip-text text-transparent leading-none"
                  >
                    {fact.value}
                  </div>
                  <div className="mt-2 text-sm text-[#e8dfd1]/75">{fact.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('resume')}
                  data-cursor="Resume"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#faf6ee] text-[#161a24] text-xs sm:text-sm font-bold hover:bg-[#d96838] hover:text-[#faf6ee] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Open Full Resume Dossier</span>
                </button>
              )}

              <a
                href={RESUME_PROFILE.resumePdfUrl}
                download="Krishi_Navale_Resume.pdf"
                data-cursor="PDF"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[#faf6ee]/25 text-xs sm:text-sm font-semibold text-[#faf6ee] hover:border-[#e29b3b] hover:text-[#e29b3b] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ACT III: Pinned Scroll-Scrubbed Interactive System Brief */}
      <section
        ref={explorerSectionRef}
        id="systems"
        className="relative surface-paper kumo-paper-texture h-[180vh] sm:h-[240vh]"
      >
        <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-center pt-[70px] sm:pt-[78px] pb-4 px-5 sm:px-8 lg:px-16">
          <div className="kumo-ambient-aura opacity-75" aria-hidden="true" />
          <div className="relative z-10 max-w-[1040px] w-full mx-auto">
            <div className="flex items-center justify-between gap-4 mb-3 sm:mb-6 max-w-[780px]">
              <p className="text-[11px] sm:text-xs font-mono-tabular text-[#4a638d]">
                Act III · Interactive System Brief · Scroll to type
              </p>
              <div className="w-20 sm:w-40 h-[2px] bg-[#161a24]/12 rounded-full overflow-hidden shrink-0">
                <div
                  ref={explorerProgressBarRef}
                  className="h-full bg-gradient-to-r from-[#4a638d] via-[#e29b3b] to-[#d96838] origin-left scale-x-0"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 max-w-[780px] w-full bg-[#faf6ee] rounded-full px-4 sm:px-6 py-2.5 sm:py-4.5 shadow-[0_0_0_1px_rgba(22,26,36,0.10),0_20px_50px_-20px_rgba(74,99,141,0.22)] text-xs sm:text-xl font-semibold text-[#161a24]">
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#4a638d] shrink-0" />
              <span className="truncate min-h-[1.3em]">
                {displayedQuestion || (
                  <span className="text-[#555c6e] font-normal">
                    {currentEntry.question}
                  </span>
                )}
              </span>
              <span className="caret-blink shrink-0" aria-hidden="true" />
            </div>

            <div
              role="tablist"
              aria-label="Engineering discipline topics"
              className="mt-3.5 sm:mt-6 mb-3.5 sm:mb-6 flex flex-wrap items-center gap-1.5 sm:gap-2"
            >
              {EXPLORER_ENTRIES.map((entry) => {
                const isSelected = activeTab === entry.tab;
                return (
                  <button
                    key={entry.id}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onClick={() => handleSelectTab(entry.tab)}
                    className={`px-2.5 sm:px-4 py-1 sm:py-2 text-[11px] sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#161a24] text-[#faf6ee] shadow-md'
                        : 'bg-[#faf6ee] text-[#555c6e] hover:text-[#161a24] border border-[#161a24]/12'
                    }`}
                  >
                    {entry.tab === 'All' ? 'Creative Technologist & Growth Engineer' : entry.tab}
                  </button>
                );
              })}
            </div>

            <p className="max-w-[60ch] text-sm sm:text-2xl lg:text-[1.7rem] font-normal leading-[1.42] sm:leading-[1.38] text-[#161a24] min-h-[3.4em] sm:min-h-[4.4em]">
              {displayedAnswer || (
                <span className="text-[#555c6e]/70 italic font-serif-editorial">
                  Keep scrolling to type the live engineering definition...
                </span>
              )}
              {effectiveProgress > 0.28 && effectiveProgress < 0.85 && (
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-[0.95em] ml-1 align-middle bg-[#d96838]"
                />
              )}
            </p>

            <div
              className={`mt-4 sm:mt-6 inline-flex flex-wrap items-center gap-2.5 sm:gap-3 bg-[#faf6ee] border border-[#161a24]/12 rounded-xl px-3.5 sm:px-4 py-2 sm:py-2.5 shadow-lg transition-all duration-500 ${
                showToolbar
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
            >
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#4a638d] via-[#e29b3b] to-[#d96838] text-[#faf6ee] grid place-items-center shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#161a24]">
                Inspect matching architecture
              </span>
              <button
                type="button"
                onClick={() => onSelectProjectById(currentEntry.referenceProjectId)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#161a24] text-[#faf6ee] text-xs font-semibold hover:bg-[#d96838] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Morph: Creative Technologist & Growth Engineer */}
      <section ref={morphSectionRef} className="relative h-[185vh] sm:h-[260vh] surface-paper">
        <div
          ref={morphStageRef}
          className="sticky top-0 h-[100svh] overflow-hidden flex flex-col items-center justify-center text-center pt-[62px] px-4 sm:px-6"
        >
          <div
            ref={morphAuraRef}
            aria-hidden="true"
            className="absolute w-[min(85vw,760px)] aspect-square rounded-full blur-3xl pointer-events-none opacity-30 will-change-transform"
            style={{
              background:
                'radial-gradient(circle, rgba(217,104,56,0.34) 0%, rgba(226,155,59,0.24) 38%, rgba(74,99,141,0.22) 64%, transparent 78%)',
            }}
          />

          <div
            ref={morphLockupRef}
            className="relative z-10 w-full max-w-[1240px] mx-auto will-change-transform"
          >
            <div
              ref={wordLeftRef}
              className="font-serif-kumo text-[clamp(1.85rem,8.4vw,9rem)] font-medium tracking-[-0.03em] leading-[0.88] will-change-transform"
            >
              Creative
            </div>

            <div
              ref={wordRightRef}
              className="font-serif-kumo text-[clamp(1.85rem,8.4vw,9rem)] font-medium tracking-[-0.03em] leading-[0.88] will-change-transform"
            >
              Technologist
            </div>

            <div
              ref={spectrumRuleRef}
              aria-hidden="true"
              className="mx-auto my-4 sm:my-7 h-[2px] w-full max-w-[680px] origin-center scale-x-0"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, #4a638d 25%, #e29b3b 50%, #d96838 75%, transparent 100%)',
              }}
            />

            <div
              ref={growthMaskRef}
              style={{ clipPath: 'inset(0% 0% 100% 0%)' }}
              className="will-change-transform"
            >
              <p className="text-[clamp(1.45rem,4.2vw,3.7rem)] font-serif-editorial italic font-semibold tracking-tight bg-gradient-to-r from-[#758fb8] via-[#e29b3b] to-[#d96838] bg-clip-text text-transparent">
                &amp; Growth Engineer
              </p>
            </div>

            <div
              ref={growthPillarsRef}
              style={{ opacity: 0 }}
              className="mt-4 sm:mt-6 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1 text-[11px] sm:text-sm font-mono-tabular text-[#e8dfd1]/75"
            >
              <span>WebGL Shaders</span>
              <span aria-hidden="true">·</span>
              <span>Sub-50ms Systems</span>
              <span aria-hidden="true">·</span>
              <span>Production Scale</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Spectral Echo Chamber */}
      <section ref={echoSectionRef} className="relative h-[160vh] sm:h-[210vh] surface-cel-dark">
        <div className="sticky top-0 h-[100svh] overflow-hidden flex items-center justify-center text-center pt-[62px] px-5">
          {Array.from({ length: 7 }, (_, i) => (
            <div
              key={i}
              ref={(el) => {
                echoLayersRef.current[i] = el;
              }}
              aria-hidden={i > 0}
              className="font-serif-kumo absolute text-[clamp(1.65rem,6.6vw,6.2rem)] font-medium tracking-[-0.025em] leading-[0.95] max-w-[14ch] will-change-transform"
              style={{
                color: i === 0 ? '#faf6ee' : 'transparent',
                WebkitTextStroke:
                  i === 0 ? undefined : `1.5px rgba(226, 155, 59, ${0.78 - i * 0.1})`,
              }}
            >
              Code that feels designed. Design that ships.
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
