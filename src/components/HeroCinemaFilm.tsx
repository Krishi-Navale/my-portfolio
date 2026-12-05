import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Download } from 'lucide-react';
import { KUMO_SCENES } from '../data/kumoMedia';
import { RESUME_PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface HeroCinemaFilmProps {
  onExploreWork: () => void;
  onNavigate?: (targetId: string) => void;
}

interface LeafParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  angle: number;
  spin: number;
  swayPhase: number;
  tone: string;
}

const LEAF_TONES = [
  'rgba(217, 104, 56, 0.92)',
  'rgba(226, 155, 59, 0.90)',
  'rgba(201, 76, 46, 0.84)',
  'rgba(250, 224, 172, 0.78)',
];

const SCENE_TIMECODES = [
  { threshold: 0.0, code: '00:00:01', label: 'ABOVE THE CLOUDS' },
  { threshold: 0.17, code: '00:00:02', label: 'SUNLIT AVENUE · ROOTS' },
  { threshold: 0.34, code: '00:00:03', label: 'ABOVE THE CITY' },
  { threshold: 0.51, code: '00:00:04', label: 'OUTSIDE THE WINDOW' },
  { threshold: 0.68, code: '00:00:05', label: 'INSIDE WRITING CODE' },
  { threshold: 0.85, code: '00:00:06', label: 'ROOFTOP HORIZON' },
];

export const HeroCinemaFilm: React.FC<HeroCinemaFilmProps> = ({
  onExploreWork,
  onNavigate,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const leavesCanvasRef = useRef<HTMLCanvasElement>(null);

  // Kumo 6-Scene Clean Stage Refs (Ratio-preserved, non-overlapping)
  const stageParallaxRef = useRef<HTMLDivElement>(null);
  const layerCloudsOpenRef = useRef<HTMLImageElement>(null);
  const layerAvenueRef = useRef<HTMLImageElement>(null);
  const cloudWipeCurtainRef = useRef<HTMLDivElement>(null);
  const layerArchitectRef = useRef<HTMLImageElement>(null);
  const layerFacadeRef = useRef<HTMLImageElement>(null);
  const windowPortalGlowRef = useRef<HTMLDivElement>(null);
  const windowWarpFlashRef = useRef<HTMLDivElement>(null);
  const layerStudioRef = useRef<HTMLImageElement>(null);
  const studioScreenGlowRef = useRef<HTMLDivElement>(null);
  const layerHorizonRef = useRef<HTMLImageElement>(null);

  const meterRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const [activeBeat, setActiveBeat] = useState<number>(0);

  useEffect(() => {
    const section = sectionRef.current;
    const leavesCanvas = leavesCanvasRef.current;
    if (!section || !leavesCanvas) return;

    const lCtx = leavesCanvas.getContext('2d');
    if (!lCtx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollVelocity = 0;
    let lastScrollP = 0;
    const leaves: LeafParticle[] = [];

    const seedLeaves = (w: number, h: number) => {
      leaves.length = 0;
      const count = w < 640 ? 16 : 30;
      for (let i = 0; i < count; i++) {
        const depth = 0.45 + Math.random() * 1.15;
        leaves.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (-0.45 - Math.random() * 0.55) * depth,
          vy: (0.55 + Math.random() * 0.75) * depth,
          size: (3.5 + Math.random() * 5.5) * depth,
          depth,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.05,
          swayPhase: Math.random() * Math.PI * 2,
          tone: LEAF_TONES[i % LEAF_TONES.length],
        });
      }
    };

    const resizeLeaves = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = leavesCanvas.getBoundingClientRect();
      leavesCanvas.width = Math.max(1, Math.round(rect.width * dpr));
      leavesCanvas.height = Math.max(1, Math.round(rect.height * dpr));
      lCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedLeaves(rect.width, rect.height);
    };

    resizeLeaves();
    window.addEventListener('resize', resizeLeaves);

    const isTouchOnly = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const onPointerMove = (e: PointerEvent) => {
      if (isTouchOnly) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const animateAtmosphere = (now: number) => {
      if (!reducedMotion && !document.hidden) {
        if (isTouchOnly) {
          targetX = Math.sin(now * 0.00055) * 0.25;
          targetY = Math.cos(now * 0.00042) * 0.18;
        }
        pointerX += (targetX - pointerX) * 0.055;
        pointerY += (targetY - pointerY) * 0.055;
        scrollVelocity *= 0.9;

        if (stageParallaxRef.current) {
          const rx = (-pointerY * 0.85).toFixed(2);
          const ry = (pointerX * 1.1).toFixed(2);
          const tx = (-pointerX * 3.5).toFixed(1);
          const ty = (-pointerY * 2.5).toFixed(1);
          stageParallaxRef.current.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(${tx}px, ${ty}px, 0)`;
        }

        const w = leavesCanvas.clientWidth;
        const h = leavesCanvas.clientHeight;
        lCtx.clearRect(0, 0, w, h);

        const timeSec = now * 0.001;
        const dustCount = w < 640 ? 9 : 16;
        for (let d = 0; d < dustCount; d++) {
          const dx = ((d * 137.5 + timeSec * (12 + (d % 5) * 3)) % (w + 40)) - 20;
          const dy = h - (((d * 89 + timeSec * (16 + (d % 4) * 5)) % (h + 40)) - 20);
          const radius = 1.2 + (d % 3) * 0.8;
          const alpha = 0.22 + 0.2 * Math.sin(timeSec * 2 + d);
          lCtx.fillStyle = `rgba(255, 232, 178, ${alpha.toFixed(2)})`;
          lCtx.beginPath();
          lCtx.arc(dx, dy, radius, 0, Math.PI * 2);
          lCtx.fill();
        }

        const boost = Math.min(7, Math.abs(scrollVelocity) * 360);

        for (let i = 0; i < leaves.length; i++) {
          const lf = leaves[i];
          lf.x +=
            lf.vx -
            boost * 0.45 * lf.depth +
            pointerX * 0.65 * lf.depth +
            Math.sin(now * 0.0015 + lf.swayPhase) * 0.45;
          lf.y += lf.vy + boost * 0.7 * lf.depth + pointerY * 0.25;
          lf.angle += lf.spin + boost * 0.007;

          if (lf.y > h + 28) {
            lf.y = -24;
            lf.x = Math.random() * (w + 90);
          }
          if (lf.x < -28) lf.x = w + 24;
          if (lf.x > w + 32) lf.x = -20;

          lCtx.save();
          lCtx.translate(lf.x, lf.y);
          lCtx.rotate(lf.angle);
          const flipScale = 0.45 + Math.abs(Math.cos(now * 0.002 + lf.swayPhase)) * 0.55;
          lCtx.scale(1, flipScale);
          lCtx.fillStyle = lf.tone;
          lCtx.beginPath();
          lCtx.moveTo(0, -lf.size);
          lCtx.quadraticCurveTo(lf.size * 0.78, 0, 0, lf.size);
          lCtx.quadraticCurveTo(-lf.size * 0.78, 0, 0, -lf.size);
          lCtx.fill();
          lCtx.restore();
        }
      }
      rafId = requestAnimationFrame(animateAtmosphere);
    };

    if (!reducedMotion) {
      rafId = requestAnimationFrame(animateAtmosphere);
    }

    const cleanWindowOp = (p: number, start: number, fadeIn: number, fadeOut: number, end: number) => {
      if (p < start || p > end) return 0;
      if (p < fadeIn) return (p - start) / Math.max(0.001, fadeIn - start);
      if (p > fadeOut) return (end - p) / Math.max(0.001, end - fadeOut);
      return 1;
    };

    const setLayer = (el: HTMLElement | null, op: number, transformStr: string) => {
      if (!el) return;
      const clamped = Math.max(0, Math.min(1, op));
      el.style.opacity = clamped.toFixed(3);
      el.style.transform = transformStr;
      el.style.visibility = clamped <= 0.01 ? 'hidden' : 'visible';
    };

    if (reducedMotion) {
      return () => {
        window.removeEventListener('resize', resizeLeaves);
        window.removeEventListener('pointermove', onPointerMove);
      };
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          scrollVelocity = Math.max(-0.08, Math.min(0.08, p - lastScrollP));
          lastScrollP = p;

          if (meterRef.current) {
            meterRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
          }
          if (scrollHintRef.current) {
            scrollHintRef.current.style.opacity = String(Math.max(0, 1 - p * 12));
          }

          let nextIdx = 0;
          for (let i = SCENE_TIMECODES.length - 1; i >= 0; i--) {
            if (p >= SCENE_TIMECODES[i].threshold) {
              nextIdx = i;
              break;
            }
          }
          setActiveBeat((prev) => (prev === nextIdx ? prev : nextIdx));

          // Controlled gentle cinema zooms (1.00 -> 1.12) so full 16:9 composition stays visible across ratios!
          // SCENE 1 (0.00 -> 0.185): Above White Cumulus Clouds
          const p1 = Math.min(1, p / 0.175);
          const opCloudOpen = p < 0.185 ? (p < 0.155 ? 1 : (0.185 - p) / 0.03) : 0;
          setLayer(
            layerCloudsOpenRef.current,
            opCloudOpen,
            `scale(${(1.0 + p1 * 0.12).toFixed(4)}) translate3d(0, ${(-p1 * 1.8).toFixed(2)}%, 0)`
          );

          // SCENE 2 (0.155 -> 0.355): Golden Sunlit Avenue -> Rising Gently From Roots to Skyline
          const p2 = Math.max(0, Math.min(1, (p - 0.155) / 0.2));
          const opAvenue = cleanWindowOp(p, 0.155, 0.18, 0.33, 0.355);
          const scAvenue = 1.12 - p2 * 0.12;
          const yAvenue = 1.8 - p2 * 3.6;
          setLayer(
            layerAvenueRef.current,
            opAvenue,
            `perspective(1200px) rotateX(${(2 - p2 * 3.5).toFixed(2)}deg) scale(${scAvenue.toFixed(
              4
            )}) translate3d(0, ${yAvenue.toFixed(2)}%, 0)`
          );

          // Soft Luminous Mist Wipe right across cut boundaries
          const wipe1 = cleanWindowOp(p, 0.145, 0.165, 0.17, 0.19);
          const wipe2 = cleanWindowOp(p, 0.32, 0.34, 0.345, 0.365);
          const wipe3 = cleanWindowOp(p, 0.49, 0.508, 0.514, 0.53);
          const wipeOp = Math.max(wipe1, wipe2, wipe3) * 0.5;
          setLayer(
            cloudWipeCurtainRef.current,
            wipeOp,
            `translate3d(${(Math.sin(p * 32) * 5).toFixed(1)}%, 0, 0) scale(1.04)`
          );

          // SCENE 3 (0.33 -> 0.525): Male Architect Looking Up Along Sunlit Skyscrapers
          const p3 = Math.max(0, Math.min(1, (p - 0.33) / 0.195));
          const opArch = cleanWindowOp(p, 0.33, 0.355, 0.5, 0.525);
          setLayer(
            layerArchitectRef.current,
            opArch,
            `perspective(1200px) rotateY(${(-1.2 + p3 * 2.4).toFixed(2)}deg) scale(${(
              1.0 +
              p3 * 0.1
            ).toFixed(4)}) translate3d(${(1 - p3 * 2).toFixed(2)}%, ${(1.5 - p3 * 3).toFixed(2)}%, 0)`
          );

          // SCENE 4 (0.50 -> 0.695): Sandstone Building Facade -> Smooth Dive Into 50% 51% Open Window
          const opFacade = cleanWindowOp(p, 0.5, 0.525, 0.665, 0.695);
          const preApproach = Math.max(0, Math.min(1, (p - 0.5) / 0.08));
          const windowDive = p < 0.58 ? 0 : Math.min(1, (p - 0.58) / 0.115);
          const scFacade = 1.0 + preApproach * 0.05 + Math.pow(windowDive, 1.85) * 3.1;
          setLayer(
            layerFacadeRef.current,
            opFacade,
            `scale(${scFacade.toFixed(4)})`
          );

          if (windowPortalGlowRef.current) {
            const portalOp =
              p >= 0.52 && p < 0.69 ? Math.min(1, 0.22 + windowDive * 0.9) * opFacade : 0;
            windowPortalGlowRef.current.style.opacity = portalOp.toFixed(3);
            windowPortalGlowRef.current.style.transform = `translate(-50%, -50%) scale(${(
              0.65 +
              windowDive * 3.0
            ).toFixed(3)})`;
          }
          if (windowWarpFlashRef.current) {
            const flashOp = cleanWindowOp(p, 0.64, 0.67, 0.68, 0.705) * 0.62;
            windowWarpFlashRef.current.style.opacity = flashOp.toFixed(3);
          }

          // SCENE 5 (0.665 -> 0.865): Inside Studio Writing Code
          const opStudio = cleanWindowOp(p, 0.665, 0.69, 0.84, 0.865);
          const p5 = Math.max(0, Math.min(1, (p - 0.665) / 0.2));
          const scStudio = 1.08 - p5 * 0.08 + Math.max(0, p5 - 0.4) * 0.14;
          setLayer(
            layerStudioRef.current,
            opStudio,
            `scale(${scStudio.toFixed(4)}) translate3d(${(1 - p5 * 2.5).toFixed(2)}%, 0, 0)`
          );
          if (studioScreenGlowRef.current) {
            studioScreenGlowRef.current.style.opacity = (opStudio * 0.45).toFixed(3);
          }

          // SCENE 6 (0.84 -> 1.00): Panoramic Rooftop Sunset Horizon Aerial Glide
          const opHorizon = p < 0.84 ? 0 : Math.min(1, (p - 0.84) / 0.025);
          const p6 = Math.max(0, Math.min(1, (p - 0.84) / 0.16));
          setLayer(
            layerHorizonRef.current,
            opHorizon,
            `scale(${(1.08 - p6 * 0.08).toFixed(4)}) translate3d(${(1.2 - p6 * 2.8).toFixed(
              2
            )}%, 0, 0)`
          );
        },
      });
    }, section);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
      window.removeEventListener('resize', resizeLeaves);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  const currentTC = SCENE_TIMECODES[activeBeat] || SCENE_TIMECODES[0];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[430vh] sm:h-[510vh] lg:h-[580vh] w-full bg-[#0e1118]"
    >
      {/* Fixed Header-Safe Sticky Cinema Stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col pt-[58px] sm:pt-[62px]">
        {/* Cinema Stage: Full-screen on Laptop/Landscape (>= md), Balanced Theater Framing on Portrait Phone (< md) */}
        <div className="relative flex-1 min-h-[210px] md:flex-none md:absolute md:inset-0 md:top-[61px] md:h-[calc(100svh-61px)] flex items-center justify-center overflow-hidden bg-[#10141f]">
          {/* Soft Warm Ambient Sky Behind 16:9 Letterbox on Tall Phone Ratios */}
          <div
            aria-hidden="true"
            className="md:hidden absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(226, 155, 59, 0.16) 0%, rgba(74, 99, 141, 0.14) 48%, rgba(14, 17, 24, 0.96) 100%)',
            }}
          />

          {/* Aspect-Locked 16:9 Stage on Phone (< md), Full Bleed on Laptop (>= md) */}
          <div className="relative w-full aspect-[16/9] max-h-full md:aspect-auto md:h-full overflow-hidden">
            {/* Perpetual 3D Parallax Camera Rig */}
            <div
              ref={stageParallaxRef}
              className="absolute inset-0 md:inset-[-1.5%] w-full md:w-[103%] h-full md:h-[103%] will-change-transform"
            >
              <div className="relative w-full h-full">
                {/* Layer 1: Above the Clouds */}
                <img
                  ref={layerCloudsOpenRef}
                  src={KUMO_SCENES.skyClouds}
                  alt="Sunlit cumulus clouds parting over the city"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-contain md:object-cover object-center will-change-transform"
                />

                {/* Layer 2: Sunlit City Avenue & Roots */}
                <img
                  ref={layerAvenueRef}
                  src={KUMO_SCENES.cityAvenue}
                  alt="Golden hour city boulevard rising from tree roots to skyline"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-contain md:object-cover object-center will-change-transform"
                  style={{ opacity: 0, visibility: 'hidden' }}
                />

                {/* Layer 3: Male Architect Looking Up at Sunlit Towers */}
                <img
                  ref={layerArchitectRef}
                  src={KUMO_SCENES.maleArchitectCity}
                  alt="Male engineer standing in sunlit city plaza holding laptop looking skyward"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-contain md:object-cover object-center will-change-transform"
                  style={{ opacity: 0, visibility: 'hidden' }}
                />

                {/* Layer 4: Painted Sandstone Studio Facade Zooming Into Window at 50% 51% */}
                <img
                  ref={layerFacadeRef}
                  src={KUMO_SCENES.facadeWindow}
                  alt="Hand-painted sandstone building facade with glowing open studio window"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-contain md:object-cover object-center will-change-transform"
                  style={{ opacity: 0, visibility: 'hidden', transformOrigin: '50% 51%' }}
                />

                {/* Layer 5: Inside Studio Writing Code */}
                <img
                  ref={layerStudioRef}
                  src={KUMO_SCENES.engineerStudio}
                  alt="Male developer at studio desk writing code and monitoring security graphs"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-contain md:object-cover object-center will-change-transform"
                  style={{ opacity: 0, visibility: 'hidden', transformOrigin: '42% 52%' }}
                />

                {/* Layer 6: Panoramic Rooftop Sunset Horizon */}
                <img
                  ref={layerHorizonRef}
                  src={KUMO_SCENES.rooftopHorizon}
                  alt="Wide rooftop horizon overlooking golden autumn foliage and skyline"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-contain md:object-cover object-center will-change-transform"
                  style={{ opacity: 0, visibility: 'hidden' }}
                />
              </div>
            </div>

            {/* Soft Sunlit Volumetric Beam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-1/3 left-[-15%] w-[85%] h-[160%] z-[1] mix-blend-screen hero-sunbeam-sweep"
              style={{
                background:
                  'linear-gradient(112deg, transparent 22%, rgba(255, 224, 155, 0.16) 44%, rgba(255, 244, 214, 0.22) 50%, rgba(226, 155, 59, 0.1) 58%, transparent 76%)',
              }}
            />

            {/* Workstation Monitor Glow (Scene 5 accent) */}
            <div
              ref={studioScreenGlowRef}
              aria-hidden="true"
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 z-[1] mix-blend-screen"
            >
              <div
                className="hero-monitor-pulse absolute left-[24%] sm:left-[28%] top-[44%] w-40 sm:w-80 h-32 sm:h-64 rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(117, 143, 184, 0.36) 0%, rgba(226, 155, 59, 0.22) 45%, transparent 74%)',
                }}
              />
            </div>

            {/* Soft Atmospheric Mist Wipe strictly at Cut Boundaries */}
            <div
              ref={cloudWipeCurtainRef}
              style={{ opacity: 0, visibility: 'hidden' }}
              className="pointer-events-none absolute inset-0 z-[2] will-change-transform"
              aria-hidden="true"
            >
              <div
                className="w-full h-full"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(250, 246, 238, 0.88) 0%, rgba(243, 237, 226, 0.62) 55%, rgba(232, 223, 209, 0.2) 100%)',
                }}
              />
            </div>

            {/* Glowing Studio Window Portal Beacon (50% 51%) */}
            <div
              ref={windowPortalGlowRef}
              aria-hidden="true"
              style={{ opacity: 0, left: '50%', top: '51%' }}
              className="pointer-events-none absolute z-[3] w-28 h-28 sm:w-56 sm:h-56 rounded-full blur-2xl mix-blend-screen will-change-transform"
            >
              <div
                className="w-full h-full rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255, 240, 200, 0.9) 0%, rgba(226, 155, 59, 0.54) 45%, transparent 74%)',
                }}
              />
            </div>

            {/* Lens Bloom When Flying Through Center Window */}
            <div
              ref={windowWarpFlashRef}
              aria-hidden="true"
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 z-[4] bg-radial from-[#fff5dc] via-[#e29b3b]/40 to-transparent"
            />
          </div>

          {/* Live Tumbling Autumn Leaves & Golden Sunlight Motes */}
          <canvas
            ref={leavesCanvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full z-[3] pointer-events-none"
          />

          {/* Desktop-only Scrims (Guaranteed high-contrast veil over bright sunlit frames) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-x-0 top-0 h-28 z-[5] pointer-events-none"
            style={{
              background:
                'linear-gradient(to bottom, rgba(9, 11, 16, 0.56) 0%, rgba(9, 11, 16, 0) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-x-0 bottom-0 h-[62%] z-[5] pointer-events-none"
            style={{
              background:
                'linear-gradient(to top, rgba(9, 11, 16, 0.96) 0%, rgba(9, 11, 16, 0.85) 44%, rgba(9, 11, 16, 0.44) 76%, rgba(9, 11, 16, 0) 100%)',
            }}
          />
        </div>

        {/* STORY & ACTION LAYER: Clean Compact Lower Bay on Mobile (< md), High-Contrast Cinema Overlay on Laptop (>= md) */}
        <div className="relative z-[10] shrink-0 md:absolute md:inset-x-0 md:bottom-0 flex flex-col justify-between bg-[#0e1118] md:bg-transparent px-5 sm:px-10 lg:px-14 pt-3.5 pb-3 sm:pt-4 sm:pb-5 border-t border-[#faf6ee]/10 md:border-t-0">
          <div className="my-auto md:my-0 md:mb-5">
            {activeBeat === 0 && (
              <div
                key="beat-0"
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-5"
              >
                <div className="max-w-3xl">
                  <p className="text-[11px] sm:text-xs font-mono-tabular text-[#f0b354] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] tracking-wide mb-1.5 sm:mb-2.5 font-semibold">
                    Krishi Navale · Hubli, India · B.E. CSD ’27
                  </p>
                  <h1 className="font-serif-kumo text-[clamp(1.75rem,5.4vw,4.35rem)] text-[#faf6ee] leading-[1.03] tracking-[-0.025em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.98)]">
                    <span className="kumo-word-wrap">
                      <span className="kumo-word-inner">We engineer the web</span>
                    </span>
                    <br />
                    <span className="kumo-word-wrap">
                      <span className="kumo-word-inner" style={{ animationDelay: '0.06s' }}>
                        one frame at a time.
                      </span>
                    </span>
                  </h1>

                  <div className="mt-3.5 sm:mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
                    <button
                      type="button"
                      onClick={onExploreWork}
                      data-cursor="Explore"
                      className="group inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#faf6ee] text-[#161a24] text-xs sm:text-sm font-semibold hover:bg-[#d96838] hover:text-[#faf6ee] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 min-h-[38px] sm:min-h-[42px] shadow-lg"
                    >
                      <span>Explore Works</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                    </button>

                    {onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate('resume')}
                        data-cursor="Resume"
                        className="px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full border border-[#faf6ee]/65 bg-[#0b0d14]/88 text-xs sm:text-sm font-medium text-[#faf6ee] hover:border-[#faf6ee] hover:bg-[#161a24] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[38px] sm:min-h-[42px] shadow-lg"
                      >
                        Read Resume
                      </button>
                    )}

                    <a
                      href={RESUME_PROFILE.resumePdfUrl}
                      download="Krishi_Navale_Resume.pdf"
                      data-cursor="PDF"
                      className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full border border-[#e29b3b]/80 bg-[#0b0d14]/88 text-xs sm:text-sm font-medium text-[#f0b354] hover:bg-[#e29b3b] hover:text-[#0e1118] transition-colors whitespace-nowrap shrink-0 min-h-[38px] sm:min-h-[42px] shadow-lg"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download CV</span>
                    </a>
                  </div>
                </div>

                <p className="hidden lg:block max-w-xs text-sm text-[#faf6ee] leading-relaxed text-right md:bg-[#090b10]/60 md:backdrop-blur-md md:px-4 md:py-3 md:rounded-xl md:border md:border-[#faf6ee]/15 shadow-lg">
                  We build resilient full-stack systems, cryptography &amp; 60 FPS WebGL — cloud
                  first, architecture second, craft always.
                </p>
              </div>
            )}

            {activeBeat === 1 && (
              <div
                key="beat-1"
                className="pointer-events-none flex flex-col lg:flex-row lg:items-end justify-between gap-2.5 sm:gap-4"
              >
                <h2 className="font-serif-kumo text-[clamp(1.75rem,5.4vw,4.2rem)] text-[#faf6ee] leading-[1.03] max-w-[14ch] drop-shadow-[0_4px_24px_rgba(0,0,0,0.98)]">
                  <span className="kumo-word-wrap">
                    <span className="kumo-word-inner">From city roots</span>
                  </span>
                  <br />
                  <span className="kumo-word-wrap">
                    <span className="kumo-word-inner" style={{ animationDelay: '0.05s' }}>
                      above the skyline.
                    </span>
                  </span>
                </h2>
                <p className="max-w-sm text-xs sm:text-sm text-[#faf6ee] leading-relaxed lg:text-right md:bg-[#090b10]/60 md:backdrop-blur-md md:px-4 md:py-3 md:rounded-xl md:border md:border-[#faf6ee]/15 shadow-lg">
                  Sub-50ms Redis &amp; PostgreSQL APIs paired with Nginx reverse proxies and AWS
                  deployments.
                </p>
              </div>
            )}

            {activeBeat === 2 && (
              <div
                key="beat-2"
                className="pointer-events-none flex flex-col lg:flex-row lg:items-end justify-between gap-2.5 sm:gap-4"
              >
                <h2 className="font-serif-kumo text-[clamp(1.75rem,5.4vw,4.2rem)] text-[#faf6ee] leading-[1.03] max-w-[14ch] drop-shadow-[0_4px_24px_rgba(0,0,0,0.98)]">
                  <span className="kumo-word-wrap">
                    <span className="kumo-word-inner">Systems, security</span>
                  </span>
                  <br />
                  <span className="kumo-word-wrap">
                    <span className="kumo-word-inner" style={{ animationDelay: '0.05s' }}>
                      and live craft.
                    </span>
                  </span>
                </h2>
                <p className="max-w-sm text-xs sm:text-sm text-[#faf6ee] leading-relaxed lg:text-right md:bg-[#090b10]/60 md:backdrop-blur-md md:px-4 md:py-3 md:rounded-xl md:border md:border-[#faf6ee]/15 shadow-lg">
                  Powering F.I.P. Forensics, VedaChakshu, Qubrix 2K26 Hackathon &amp; Next Chat AI.
                </p>
              </div>
            )}

            {activeBeat === 3 && (
              <div
                key="beat-3"
                className="pointer-events-none flex flex-col lg:flex-row lg:items-end justify-between gap-2.5 sm:gap-4"
              >
                <h2 className="font-serif-kumo text-[clamp(1.75rem,5.4vw,4.2rem)] text-[#faf6ee] leading-[1.03] max-w-[18ch] drop-shadow-[0_4px_24px_rgba(0,0,0,0.98)]">
                  <span className="kumo-word-wrap">
                    <span className="kumo-word-inner">What powers every click?</span>
                  </span>
                </h2>
                <p className="max-w-xs text-xs sm:text-sm font-mono-tabular text-[#f0b354] tracking-wide lg:text-right md:bg-[#090b10]/65 md:backdrop-blur-md md:px-4 md:py-2.5 md:rounded-xl md:border md:border-[#faf6ee]/15 shadow-lg">
                  Security · Low Latency · Expressive Motion
                </p>
              </div>
            )}

            {activeBeat === 4 && (
              <div
                key="beat-4"
                className="pointer-events-none flex flex-col lg:flex-row lg:items-end justify-between gap-2.5 sm:gap-4"
              >
                <h2 className="font-serif-kumo text-[clamp(1.75rem,5.3vw,4.05rem)] text-[#faf6ee] leading-[1.03] max-w-[15ch] drop-shadow-[0_4px_24px_rgba(0,0,0,0.98)]">
                  <span className="kumo-word-wrap">
                    <span className="kumo-word-inner">Inside the studio,</span>
                  </span>
                  <br />
                  <span className="kumo-word-wrap">
                    <span className="kumo-word-inner" style={{ animationDelay: '0.05s' }}>
                      code on the glass.
                    </span>
                  </span>
                </h2>
                <p className="max-w-xs text-xs sm:text-sm text-[#faf6ee] leading-relaxed lg:text-right md:bg-[#090b10]/60 md:backdrop-blur-md md:px-4 md:py-3 md:rounded-xl md:border md:border-[#faf6ee]/15 shadow-lg">
                  Writing MERN logic, deterministic SHA-256 hash keys, and 88%+ accuracy AI
                  inference.
                </p>
              </div>
            )}

            {activeBeat === 5 && (
              <div
                key="beat-5"
                className="pointer-events-none flex flex-col lg:flex-row lg:items-end justify-between gap-2.5 sm:gap-4"
              >
                <h2 className="font-serif-kumo text-[clamp(1.75rem,5.4vw,4.1rem)] text-[#faf6ee] leading-[1.03] max-w-[14ch] drop-shadow-[0_4px_24px_rgba(0,0,0,0.98)]">
                  <span className="kumo-word-wrap">
                    <span className="kumo-word-inner">Sketch, secure,</span>
                  </span>
                  <br />
                  <span className="kumo-word-wrap">
                    <span className="kumo-word-inner" style={{ animationDelay: '0.05s' }}>
                      build in motion.
                    </span>
                  </span>
                </h2>
                <p className="max-w-xs text-xs sm:text-sm text-[#faf6ee] leading-relaxed lg:text-right md:bg-[#090b10]/60 md:backdrop-blur-md md:px-4 md:py-3 md:rounded-xl md:border md:border-[#faf6ee]/15 shadow-lg">
                  Every system begins in architecture and lands smoothly across laptop and mobile.
                </p>
              </div>
            )}
          </div>

          {/* Bottom Film Scrub Bar & Live Timecode Ledger */}
          <div className="flex items-center justify-between gap-3 pointer-events-none pt-2 border-t border-[#faf6ee]/15 md:border-t-0">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <div className="w-16 sm:w-36 h-[2.5px] bg-[#faf6ee]/35 rounded-full overflow-hidden shrink-0">
                <div ref={meterRef} className="h-full bg-[#f0b354] origin-left scale-x-0" />
              </div>
              <span className="text-[11px] font-mono-tabular text-[#faf6ee] truncate drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                {currentTC.code} · {currentTC.label}
              </span>
            </div>

            <div
              ref={scrollHintRef}
              className="text-[11px] sm:text-xs font-mono-tabular text-[#faf6ee] shrink-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]"
            >
              Scroll to play film ↓
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
