import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STATEMENT_WORDS } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export const PinnedManifesto: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const irisRef = useRef<HTMLDivElement>(null);
  const ringOuterRef = useRef<HTMLDivElement>(null);
  const ringInnerRef = useRef<HTMLDivElement>(null);
  const portalWipeRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      wordsRef.current.forEach((w) => w?.classList.add('is-lit'));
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

          const wordProgress = Math.min(1, p / 0.72);
          const total = wordsRef.current.length;
          wordsRef.current.forEach((el, idx) => {
            if (!el) return;
            const threshold = (idx + 0.3) / (total * 1.02);
            el.classList.toggle('is-lit', wordProgress >= threshold);
          });

          if (ringOuterRef.current) {
            ringOuterRef.current.style.transform = `translate(-50%, -50%) rotate(${(
              p * 110
            ).toFixed(1)}deg) scale(${(0.86 + p * 0.32).toFixed(3)})`;
          }
          if (ringInnerRef.current) {
            ringInnerRef.current.style.transform = `translate(-50%, -50%) rotate(${(
              -p * 165
            ).toFixed(1)}deg) scale(${(0.92 + p * 0.24).toFixed(3)})`;
          }

          if (progressLineRef.current) {
            progressLineRef.current.style.transform = `scaleX(${Math.min(1, p / 0.85).toFixed(3)})`;
          }

          if (portalWipeRef.current) {
            const wipeP = p > 0.78 ? (p - 0.78) / 0.22 : 0;
            const radiusPct = wipeP * 145;
            portalWipeRef.current.style.clipPath = `circle(${radiusPct.toFixed(1)}% at 50% 50%)`;
          }

          if (irisRef.current) {
            const stageScale = 1 + Math.max(0, p - 0.65) * 0.1;
            irisRef.current.style.transform = `scale(${stageScale.toFixed(4)})`;
          }
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative surface-paper kumo-paper-texture h-[175vh] sm:h-[235vh]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden flex items-center pt-[72px] pb-6 px-5 sm:px-8 lg:px-16">
        <div className="kumo-ambient-aura opacity-95" aria-hidden="true" />

        {/* Architectural Rotating Compass Rings */}
        <div
          ref={ringOuterRef}
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 w-[min(80vw,640px)] aspect-square rounded-full border border-[#4a638d]/22 pointer-events-none will-change-transform"
        />
        <div
          ref={ringInnerRef}
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 w-[min(56vw,440px)] aspect-square rounded-full border border-[#d96838]/35 border-dashed pointer-events-none will-change-transform"
        />

        <div
          ref={irisRef}
          className="relative z-10 max-w-[1380px] w-full mx-auto will-change-transform [perspective:900px]"
        >
          <div className="flex items-center justify-between gap-4 mb-5 sm:mb-7 max-w-[68ch]">
            <p className="text-xs font-mono-tabular text-[#4a638d] tracking-wide">
              Act I · Engineering Thesis
            </p>
            <div className="w-24 sm:w-40 h-[2px] bg-[#161a24]/12 overflow-hidden rounded-full">
              <div
                ref={progressLineRef}
                className="h-full bg-gradient-to-r from-[#4a638d] via-[#e29b3b] to-[#d96838] origin-left scale-x-0"
              />
            </div>
          </div>

          <h2 className="font-serif-kumo text-[clamp(1.7rem,4.7vw,4.65rem)] font-medium tracking-[-0.025em] leading-[1.06] max-w-[22ch] text-[#161a24]">
            {STATEMENT_WORDS.map((word, idx) => {
              const isHot = /architecture|motion|fortified|unforgettable/.test(word.toLowerCase());
              return (
                <React.Fragment key={`${word}-${idx}`}>
                  <span
                    ref={(el) => {
                      wordsRef.current[idx] = el;
                    }}
                    className={`statement-word ${isHot ? 'is-hot' : ''}`}
                  >
                    {word}
                  </span>
                  {idx < STATEMENT_WORDS.length - 1 ? ' ' : ''}
                </React.Fragment>
              );
            })}
          </h2>

          <p className="mt-6 sm:mt-8 text-sm sm:text-base font-serif-editorial italic font-semibold text-[#555c6e]">
            — Krishi Navale · Solution Architect &amp; Creative Technologist
          </p>
        </div>

        {/* Expanding Deep Cel-Slate Iris Wipe into Act II: Architect Profile */}
        <div
          ref={portalWipeRef}
          aria-hidden="true"
          style={{ clipPath: 'circle(0% at 50% 50%)' }}
          className="absolute inset-0 z-20 bg-[#0e1118] pointer-events-none flex items-center justify-center"
        >
          <span className="font-serif-editorial italic text-lg sm:text-2xl tracking-wide text-[#e29b3b]">
            Act II · Introducing Krishi Navale
          </span>
        </div>
      </div>
    </section>
  );
};
