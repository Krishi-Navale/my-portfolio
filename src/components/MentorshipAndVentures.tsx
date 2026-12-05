import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Expand, Pause, Play, X } from 'lucide-react';
import { VENTURES_AND_TEACHING } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface LightboxPhoto {
  src: string;
  caption: string;
  title: string;
}

const CONFUSION_QUADRANTS = [
  {
    code: 'TP',
    title: 'True Positive',
    val: 88,
    detail: 'Correctly detected signal · Powers high Recall',
  },
  {
    code: 'FN',
    title: 'False Negative',
    val: 4,
    detail: 'Missed positive instance · Type II risk',
  },
  {
    code: 'FP',
    title: 'False Positive',
    val: 6,
    detail: 'False alert trigger · Type I noise',
  },
  {
    code: 'TN',
    title: 'True Negative',
    val: 94,
    detail: 'Correctly rejected noise · Clean specificity',
  },
];

export const MentorshipAndVentures: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<Array<HTMLElement | null>>([]);
  const activeStageImgRef = useRef<HTMLDivElement>(null);

  // Frame index for the 3-photo Confusion Matrix classroom sequence
  const [classFrameIdx, setClassFrameIdx] = useState(0);
  const [autoPlayFrames, setAutoPlayFrames] = useState(true);
  // Active Confusion Matrix quadrant explorer
  const [activeQuad, setActiveQuad] = useState(CONFUSION_QUADRANTS[0].code);
  // Fullscreen photo lightbox
  const [lightbox, setLightbox] = useState<LightboxPhoto | null>(null);

  // Horizontal smooth slide-in animations for each chapter card
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, idx) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0.5, x: idx % 2 === 0 ? -24 : 24, y: 16 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Auto-cycle the 3 classroom photos gently so visitors see all 3 frames animate in motion
  useEffect(() => {
    if (!autoPlayFrames) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const id = window.setInterval(() => {
      setClassFrameIdx((prev) => (prev + 1) % 3);
    }, 3600);
    return () => window.clearInterval(id);
  }, [autoPlayFrames]);

  // Animate each active classroom frame entrance from right-to-left cleanly
  useEffect(() => {
    const el = activeStageImgRef.current;
    if (!el) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    gsap.fromTo(
      el,
      { x: 26, opacity: 0.35, scale: 0.97 },
      { x: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out' }
    );
  }, [classFrameIdx]);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const activeQuadObj =
    CONFUSION_QUADRANTS.find((q) => q.code === activeQuad) || CONFUSION_QUADRANTS[0];

  return (
    <>
      <section
        id="mentorship"
        ref={sectionRef}
        className="surface-paper kumo-paper-texture py-20 sm:py-28 px-4 sm:px-8 lg:px-16 border-t border-[#161a24]/10 overflow-x-clip"
      >
        <div className="max-w-[1280px] mx-auto">
          {/* Editorial Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div>
              <p className="text-xs font-mono-tabular text-[#4a638d] mb-2.5">
                Leadership, Teaching &amp; Startup Incubation
              </p>
              <h2 className="font-serif-kumo text-[clamp(2rem,4.8vw,4.3rem)] font-medium tracking-[-0.025em] leading-[0.98] text-[#161a24] max-w-[16ch]">
                Teaching, mentoring &amp; ventures.
              </h2>
            </div>

            <p className="max-w-md text-xs sm:text-base text-[#33394a] leading-relaxed">
              From pitching selected AI products at Deshpande Startups to teaching machine learning
              evaluation matrices and coaching juniors in Figma UI/UX workshops.
            </p>
          </div>

          <div className="space-y-10 sm:space-y-12">
            {VENTURES_AND_TEACHING.map((entry, entryIdx) => {
              const isMultiFrame = entry.images.length > 1;
              const currentImg = isMultiFrame
                ? entry.images[classFrameIdx % entry.images.length]
                : entry.images[0];
              const isFigmaScreenshot = entry.id === 'uiux-junior-seminar';

              return (
                <article
                  key={entry.id}
                  ref={(el) => {
                    cardsRef.current[entryIdx] = el;
                  }}
                  className="rounded-[24px] sm:rounded-[28px] bg-[#faf6ee] border border-[#161a24]/12 overflow-hidden shadow-[0_24px_65px_-28px_rgba(22,26,36,0.22)]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Media Column: Calibrated aspect ratios so FULL photos show with zero clipping */}
                    <div
                      className={`lg:col-span-6 bg-[#161a24] flex flex-col justify-between ${
                        entryIdx % 2 === 1 ? 'lg:order-2' : ''
                      }`}
                    >
                      {isMultiFrame ? (
                        /* Dedicated Portrait Gallery + All-3 Uncropped Thumbnail Reel for Matrix Classroom Photos */
                        <div className="flex flex-col h-full">
                          <div className="relative flex-1 bg-[#0e1118] flex items-center justify-center p-4 sm:p-6">
                            <div
                              role="button"
                              tabIndex={0}
                              onClick={() =>
                                setLightbox({
                                  src: currentImg.src,
                                  caption: currentImg.caption,
                                  title: entry.title,
                                })
                              }
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setLightbox({
                                    src: currentImg.src,
                                    caption: currentImg.caption,
                                    title: entry.title,
                                  });
                                }
                              }}
                              aria-label={`Expand full classroom photo: ${currentImg.caption}`}
                              className="group relative w-full max-w-[290px] sm:max-w-[330px] aspect-[9/16] rounded-2xl overflow-hidden bg-[#161a24] border border-[#faf6ee]/18 shadow-2xl cursor-pointer"
                            >
                              <div ref={activeStageImgRef} className="w-full h-full">
                                <img
                                  src={currentImg.src}
                                  alt={currentImg.caption}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-contain bg-[#0e1118] group-hover:scale-[1.02] transition-transform duration-500"
                                />
                              </div>

                              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono-tabular text-[#faf6ee] pointer-events-none">
                                <span className="px-2.5 py-1 rounded-md bg-[#0e1118]/80 backdrop-blur-sm text-[#e29b3b]">
                                  Frame 0{classFrameIdx + 1} / 03
                                </span>
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0e1118]/80 backdrop-blur-sm">
                                  <Expand className="w-3 h-3" />
                                  <span>Full View</span>
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Caption + All 3 Full-Portrait Classroom Photos Visible Side-by-Side */}
                          <div className="bg-[#161a24] px-4 sm:px-6 py-4 border-t border-[#faf6ee]/10 space-y-3">
                            <p className="text-xs text-[#e8dfd1] leading-snug">
                              {currentImg.caption}
                            </p>

                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div className="flex items-center gap-2.5">
                                {entry.images.map((frame, fIdx) => {
                                  const isSelected = classFrameIdx === fIdx;
                                  return (
                                    <button
                                      key={frame.src}
                                      type="button"
                                      onClick={() => {
                                        setAutoPlayFrames(false);
                                        setClassFrameIdx(fIdx);
                                      }}
                                      aria-label={`Select classroom photo ${fIdx + 1}`}
                                      className={`relative w-14 aspect-[9/16] rounded-lg overflow-hidden border-2 bg-[#0e1118] transition-all cursor-pointer shrink-0 ${
                                        isSelected
                                          ? 'border-[#e29b3b] scale-105 shadow-lg'
                                          : 'border-[#faf6ee]/20 opacity-75 hover:opacity-100'
                                      }`}
                                    >
                                      <img
                                        src={frame.src}
                                        alt={`Classroom frame ${fIdx + 1}`}
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-contain bg-[#0e1118]"
                                      />
                                      <span className="absolute bottom-0.5 inset-x-0.5 rounded bg-[#0e1118]/85 text-[9px] font-mono-tabular text-[#faf6ee] text-center">
                                        0{fIdx + 1}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setAutoPlayFrames((p) => !p)}
                                  aria-label={autoPlayFrames ? 'Pause photo reel' : 'Play photo reel'}
                                  className="w-9 h-9 rounded-full border border-[#faf6ee]/25 text-[#faf6ee] grid place-items-center hover:border-[#e29b3b] hover:text-[#e29b3b] transition-colors cursor-pointer"
                                >
                                  {autoPlayFrames ? (
                                    <Pause className="w-3.5 h-3.5" />
                                  ) : (
                                    <Play className="w-3.5 h-3.5" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  aria-label="Previous classroom frame"
                                  onClick={() => {
                                    setAutoPlayFrames(false);
                                    setClassFrameIdx(
                                      (prev) => (prev - 1 + entry.images.length) % entry.images.length
                                    );
                                  }}
                                  className="w-9 h-9 rounded-full border border-[#faf6ee]/25 text-[#faf6ee] grid place-items-center hover:border-[#e29b3b] hover:text-[#e29b3b] transition-colors cursor-pointer"
                                >
                                  <ArrowLeft className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  aria-label="Next classroom frame"
                                  onClick={() => {
                                    setAutoPlayFrames(false);
                                    setClassFrameIdx((prev) => (prev + 1) % entry.images.length);
                                  }}
                                  className="w-9 h-9 rounded-full border border-[#faf6ee]/25 text-[#faf6ee] grid place-items-center hover:border-[#e29b3b] hover:text-[#e29b3b] transition-colors cursor-pointer"
                                >
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* Explicit Aspect Frame for Deshpande Startups (4:3) & Figma Seminar (16:10) */
                        <div className="flex flex-col h-full bg-[#0e1118]">
                          <div
                            role="button"
                            tabIndex={0}
                            onClick={() =>
                              setLightbox({
                                src: currentImg.src,
                                caption: currentImg.caption,
                                title: entry.title,
                              })
                            }
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setLightbox({
                                  src: currentImg.src,
                                  caption: currentImg.caption,
                                  title: entry.title,
                                });
                              }
                            }}
                            aria-label={`Expand photo: ${currentImg.caption}`}
                            className={`group relative w-full flex-1 flex items-center justify-center overflow-hidden cursor-pointer ${
                              isFigmaScreenshot
                                ? 'aspect-[16/10] bg-[#faf6ee]'
                                : 'aspect-[4/3] bg-[#0e1118]'
                            }`}
                          >
                            <img
                              src={currentImg.src}
                              alt={currentImg.caption}
                              referrerPolicy="no-referrer"
                              className={`w-full h-full ${
                                isFigmaScreenshot
                                  ? 'object-contain p-2'
                                  : 'object-contain sm:object-cover object-center'
                              } group-hover:scale-[1.02] transition-transform duration-500`}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0e1118]/78 via-transparent to-transparent pointer-events-none" />

                            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono-tabular text-[#faf6ee] pointer-events-none">
                              <span className="px-2.5 py-1 rounded-md bg-[#0e1118]/78 backdrop-blur-sm text-[#e29b3b]">
                                {entry.index} · Archive Frame
                              </span>
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0e1118]/78 backdrop-blur-sm">
                                <Expand className="w-3.5 h-3.5" />
                                <span>View Full Photo</span>
                              </span>
                            </div>

                            <p className="absolute bottom-4 left-4 right-4 text-xs sm:text-sm text-[#faf6ee] leading-snug drop-shadow pointer-events-none">
                              {currentImg.caption}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Content Column */}
                    <div
                      className={`lg:col-span-6 p-6 sm:p-9 lg:p-10 flex flex-col justify-between ${
                        entryIdx % 2 === 1 ? 'lg:order-1' : ''
                      }`}
                    >
                      <div>
                        <div className="text-xs font-mono-tabular text-[#4a638d] mb-2">
                          {entry.kind} · {entry.venue}
                        </div>

                        <h3 className="font-serif-kumo text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#161a24] leading-tight">
                          {entry.title}
                        </h3>
                        <p className="mt-1.5 font-serif-editorial italic text-lg text-[#555c6e]">
                          {entry.subtitle}
                        </p>

                        <p className="mt-4 text-sm sm:text-base text-[#272c3a] leading-relaxed">
                          {entry.description}
                        </p>

                        <ul className="mt-5 space-y-2 text-xs sm:text-sm text-[#33394a]">
                          {entry.outcomes.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-[#d96838] shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Interactive Chalkboard Confusion Matrix Mini-Grid for Entry 02 */}
                      {entry.id === 'matrix-classroom' && (
                        <div className="mt-6 pt-5 border-t border-[#161a24]/10">
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#4a638d]">
                              Interactive Chalkboard 2×2 Matrix
                            </span>
                            <span className="text-[11px] font-mono-tabular text-[#d96838] font-semibold">
                              Tap quadrant to inspect
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {CONFUSION_QUADRANTS.map((q) => {
                              const selected = activeQuad === q.code;
                              return (
                                <button
                                  key={q.code}
                                  type="button"
                                  onClick={() => setActiveQuad(q.code)}
                                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                                    selected
                                      ? 'bg-[#161a24] text-[#faf6ee] border-[#161a24]'
                                      : 'bg-[#f3ede2] text-[#161a24] border-[#161a24]/12 hover:border-[#d96838]'
                                  }`}
                                >
                                  <div className="text-xs font-mono-tabular font-bold">
                                    {q.code} · {q.val}
                                  </div>
                                  <div
                                    className={`text-[11px] truncate ${
                                      selected ? 'text-[#e29b3b]' : 'text-[#555c6e]'
                                    }`}
                                  >
                                    {q.title}
                                  </div>
                                </button>
                              );
                            })}
                          </div>

                          <p className="mt-2.5 text-xs font-mono-tabular text-[#555c6e]">
                            {activeQuadObj.code}: {activeQuadObj.detail}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fullscreen Photo Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[90] bg-[#0b0d14]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#faf6ee] rounded-3xl overflow-hidden shadow-2xl border border-[#161a24]/15"
          >
            <button
              type="button"
              aria-label="Close photo preview"
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#0e1118]/80 text-[#faf6ee] grid place-items-center hover:bg-[#d96838] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[#0e1118] max-h-[75svh] flex items-center justify-center overflow-hidden">
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                referrerPolicy="no-referrer"
                className="max-h-[75svh] w-auto max-w-full object-contain"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[#161a24]">
              <h4 className="font-serif-kumo text-lg sm:text-xl font-medium">{lightbox.title}</h4>
              <p className="text-xs sm:text-sm text-[#555c6e]">{lightbox.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
