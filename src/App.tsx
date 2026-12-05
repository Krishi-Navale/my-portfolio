import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { PROJECTS, ProjectItem } from './data/portfolio';
import { PreloaderASCII } from './components/PreloaderASCII';
import { Navbar } from './components/Navbar';
import { HeroCinemaFilm } from './components/HeroCinemaFilm';
import { PinnedManifesto } from './components/PinnedManifesto';
import { AboutAndExplorer } from './components/AboutAndExplorer';
import { CylinderShowcase } from './components/CylinderShowcase';
import { TVLiveBroadcast } from './components/TVLiveBroadcast';
import { MentorshipAndVentures } from './components/MentorshipAndVentures';
import { ExperienceAndCredentials } from './components/ExperienceAndCredentials';
import { ResumeDossier } from './components/ResumeDossier';
import { FinaleFooter } from './components/FinaleFooter';
import { KaleidoscopeCatalogModal } from './components/KaleidoscopeCatalogModal';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const glassCardRef = useRef<HTMLDivElement>(null);
  const glassPrimarySpanRef = useRef<HTMLSpanElement>(null);
  const glassAccentSpanRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [kaleidoscopeOpen, setKaleidoscopeOpen] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let lenis: Lenis | null = null;
    let rafHandle: ((time: number) => void) | null = null;

    if (!reducedMotion && isFinePointer) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      rafHandle = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafHandle);
      gsap.ticker.lagSmoothing(0);
    }

    const updateProgress = () => {
      if (!progressBarRef.current) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });

    const ring = cursorRingRef.current;
    const glassCard = glassCardRef.current;
    const glassPrimary = glassPrimarySpanRef.current;
    const glassAccent = glassAccentSpanRef.current;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cardX = mouseX;
    let cardY = mouseY;
    let isFirstMove = true;
    let scale = 0;
    let targetScale = 0;
    let isHoveringInteractive = false;
    let isInHero = true;
    let customDataCursor: string | null = null;
    let curRaf = 0;

    const syncTargetScale = () => {
      if (isHoveringInteractive) {
        if (customDataCursor && glassPrimary && glassAccent) {
          glassPrimary.textContent = customDataCursor;
          glassAccent.textContent = '';
          targetScale = 1;
        } else {
          targetScale = 0;
        }
      } else if (isInHero && glassPrimary && glassAccent) {
        glassPrimary.textContent = 'Play';
        glassAccent.textContent = ' Film';
        targetScale = 1;
      } else {
        targetScale = 0;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const heroEl = document.getElementById('top');
      isInHero = heroEl ? heroEl.contains(e.target as Node) : false;

      if (isFirstMove) {
        cardX = mouseX;
        cardY = mouseY;
        isFirstMove = false;
        glassCard?.classList.add('active');
        ring?.classList.add('active');
      }
      syncTargetScale();
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest('[data-cursor], a, button');
      if (target) {
        isHoveringInteractive = true;
        customDataCursor = target.getAttribute('data-cursor');
        ring?.classList.add('expanded');
      } else {
        isHoveringInteractive = false;
        customDataCursor = null;
        ring?.classList.remove('expanded');
      }
      syncTargetScale();
    };

    const handleMouseLeave = () => {
      targetScale = 0;
      ring?.classList.remove('active');
    };

    const handleMouseEnter = () => {
      ring?.classList.add('active');
      syncTargetScale();
    };

    const updatePhysics = () => {
      cardX += (mouseX - cardX) * 0.09;
      cardY += (mouseY - cardY) * 0.09;
      scale += (targetScale - scale) * 0.16;

      const ringBaseScale = ring?.classList.contains('active') ? 1 : 0;
      const currentRingScale = ring?.classList.contains('expanded')
        ? 1.55 * ringBaseScale
        : ringBaseScale;

      if (glassCard) {
        glassCard.style.transform = `translate3d(${cardX.toFixed(1)}px, ${cardY.toFixed(
          1
        )}px, 0) translate(-50%, -50%) scale(${scale.toFixed(4)})`;
      }
      if (ring) {
        ring.style.transform = `translate3d(${mouseX.toFixed(1)}px, ${mouseY.toFixed(
          1
        )}px, 0) translate(-50%, -50%) scale(${currentRingScale.toFixed(3)})`;
      }

      curRaf = requestAnimationFrame(updatePhysics);
    };

    if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('pointerover', handlePointerOver);
      document.addEventListener('mouseleave', handleMouseLeave);
      document.addEventListener('mouseenter', handleMouseEnter);
      curRaf = requestAnimationFrame(updatePhysics);
    }

    const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 90px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    let resizeTimer = 0;
    const handleResizeRefresh = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };
    const handleLoadRefresh = () => ScrollTrigger.refresh();

    window.addEventListener('resize', handleResizeRefresh, { passive: true });
    window.addEventListener('load', handleLoadRefresh);

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      revealObs.disconnect();
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResizeRefresh);
      window.removeEventListener('load', handleLoadRefresh);
      window.removeEventListener('scroll', updateProgress);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(curRaf);
      if (rafHandle) gsap.ticker.remove(rafHandle);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (activeProject || kaleidoscopeOpen || !preloaderDone) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [activeProject, kaleidoscopeOpen, preloaderDone]);

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectProjectById = useCallback(
    (id: string) => {
      const found = PROJECTS.find((p) => p.id === id);
      if (found) {
        handleNavigate('work');
        window.setTimeout(() => setActiveProject(found), 450);
      }
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen surface-paper selection:bg-[#d96838] selection:text-[#faf6ee]">
      {!preloaderDone && <PreloaderASCII onComplete={handlePreloaderComplete} />}

      {/* Subtle 35mm Film Grain Overlay */}
      <div className="cinema-film-grain" aria-hidden="true" />

      {/* Top Scroll Progress Hairline */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#4a638d] via-[#e29b3b] to-[#d96838] origin-left scale-x-0 z-[70] pointer-events-none"
      />

      {/* Kumo Dual Glass Cursor */}
      <div ref={cursorRingRef} id="cursor-ring" className="cursor-ring-outline" aria-hidden="true" />
      <div ref={glassCardRef} id="glass-card" className="glass-cursor-card" aria-hidden="true">
        <span className="cursor-card-text">
          <span ref={glassPrimarySpanRef} className="text-primary-ink">
            Play
          </span>
          <span ref={glassAccentSpanRef}> Film</span>
        </span>
      </div>

      {/* 3-Zone Navigation Header */}
      <Navbar
        onNavigate={handleNavigate}
        onOpenKaleidoscope={() => setKaleidoscopeOpen(true)}
      />

      <main>
        {/* 6-Scene Sunlit Cel-Film Story Featuring Male Web & Security Architect */}
        <HeroCinemaFilm onExploreWork={() => handleNavigate('work')} onNavigate={handleNavigate} />

        {/* Act I. Pinned Word-Reveal Thesis */}
        <PinnedManifesto />

        {/* Act II-III. Studio Portrait, Interactive System Explorer, Morph & Echo */}
        <AboutAndExplorer
          onSelectProjectById={handleSelectProjectById}
          onNavigate={handleNavigate}
        />

        {/* Act IV. Kumo Dual-Ring 3D Slide Deck "Selected works" */}
        <CylinderShowcase
          activeProject={activeProject}
          onSelectProject={setActiveProject}
        />

        {/* Live Studio TV Console: Play F.I.P., VedaChakshu & Qubrix 2K26 Live */}
        <TVLiveBroadcast />

        {/* Deshpande Startups (Next Chat AI), Confusion Matrix Class & UI/UX Junior Seminar */}
        <MentorshipAndVentures />

        {/* Act V-IX. Sticky Roles, Chronology, Tabular Metrics, Toolkit & Credentials */}
        <ExperienceAndCredentials />

        {/* Act X. Complete Interactive Resume Manuscript */}
        <ResumeDossier onSelectProjectById={handleSelectProjectById} />
      </main>

      {/* End Credits: Cloud Horizon Finale, Magnetic Links & Arched Portrait */}
      <FinaleFooter />

      {/* The Kaleidoscope Lab Storefront & Purchase Catalog (Separated from Resume) */}
      <KaleidoscopeCatalogModal
        open={kaleidoscopeOpen}
        onClose={() => setKaleidoscopeOpen(false)}
      />
    </div>
  );
}
