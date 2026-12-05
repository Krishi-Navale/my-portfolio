import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  MonitorPlay,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { CYLINDER_ARTWORKS } from '../data/kumoMedia';
import { PROJECTS } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export const TVLiveBroadcast: React.FC = () => {
  const liveChannels = useMemo(() => PROJECTS.filter((p) => Boolean(p.liveUrl)), []);

  const [channelIdx, setChannelIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [channelTuning, setChannelTuning] = useState(false);
  const [viewMode, setViewMode] = useState<'live' | 'brief'>('live');
  const [reloadNonce, setReloadNonce] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const consoleRef = useRef<HTMLDivElement>(null);

  const currentChannel = liveChannels[channelIdx] || liveChannels[0];

  useEffect(() => {
    const el = consoleRef.current;
    if (!el) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 28, opacity: 0.45, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const switchChannel = (nextIdx: number) => {
    const wrapped = (nextIdx + liveChannels.length) % liveChannels.length;
    setChannelTuning(true);
    setIframeLoaded(false);
    setChannelIdx(wrapped);
    setViewMode('live');
    window.setTimeout(() => {
      setChannelTuning(false);
    }, 340);
  };

  const togglePlayPause = () => {
    setViewMode('live');
    setIsPlaying((prev) => {
      if (!prev) {
        setIframeLoaded(false);
      }
      return !prev;
    });
  };

  if (!currentChannel) return null;

  return (
    <section
      id="live-tv"
      ref={sectionRef}
      className="surface-paper kumo-paper-texture py-20 sm:py-28 px-4 sm:px-8 lg:px-16 border-t border-[#161a24]/10 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Masthead */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <p className="text-xs font-mono-tabular text-[#4a638d] mb-2.5">
              Live Studio Broadcast · Interactive Production Channels
            </p>
            <h2 className="font-serif-kumo text-[clamp(2rem,4.6vw,4.1rem)] font-medium tracking-[-0.025em] leading-[0.98] text-[#161a24] max-w-[18ch]">
              Play the live deployments.
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm text-[#33394a] leading-relaxed">
            Press Play to interact with deployed platforms live inside the monitor, or Pause anytime
            so scrolling down the page glides smoothly without screen capture.
          </p>
        </div>

        {/* Machined Kumo Studio TV Frame */}
        <div
          ref={consoleRef}
          className="rounded-[26px] sm:rounded-[34px] bg-[#161a24] text-[#faf6ee] p-3.5 sm:p-6 border border-[#161a24]/20 shadow-[0_38px_90px_-32px_rgba(14,17,24,0.55)]"
        >
          {/* Top Monitor Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3.5 sm:pb-4 border-b border-[#faf6ee]/10">
            <div className="flex items-center gap-2.5 min-w-0">
              <MonitorPlay className="w-4 h-4 text-[#e29b3b] shrink-0" />
              <span className="text-xs font-mono-tabular text-[#e29b3b] font-semibold shrink-0">
                CH 0{channelIdx + 1}
              </span>
              <span className="text-xs text-[#faf6ee]/40" aria-hidden="true">
                /
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#faf6ee] truncate">
                {currentChannel.title}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={togglePlayPause}
                aria-pressed={isPlaying}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[34px] ${
                  isPlaying
                    ? 'bg-[#e29b3b] text-[#0e1118] hover:brightness-110'
                    : 'bg-[#faf6ee] text-[#161a24] hover:bg-[#e29b3b]'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause Screen</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Play Live</span>
                  </>
                )}
              </button>

              <div
                role="tablist"
                aria-label="Screen display mode"
                className="inline-flex items-center rounded-lg bg-[#0e1118] p-0.5 border border-[#faf6ee]/12"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'live'}
                  onClick={() => setViewMode('live')}
                  className={`px-2.5 py-1 text-[11px] font-mono-tabular rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'live'
                      ? 'bg-[#e29b3b] text-[#0e1118] font-bold'
                      : 'text-[#e8dfd1]/80 hover:text-[#faf6ee]'
                  }`}
                >
                  Live Screen
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'brief'}
                  onClick={() => setViewMode('brief')}
                  className={`px-2.5 py-1 text-[11px] font-mono-tabular rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'brief'
                      ? 'bg-[#faf6ee] text-[#161a24] font-bold'
                      : 'text-[#e8dfd1]/80 hover:text-[#faf6ee]'
                  }`}
                >
                  Channel Brief
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(true);
                  setIframeLoaded(false);
                  setReloadNonce((n) => n + 1);
                  setViewMode('live');
                }}
                aria-label="Reload live channel screen"
                className="w-8 h-8 rounded-lg border border-[#faf6ee]/18 text-[#e8dfd1] grid place-items-center hover:border-[#e29b3b] hover:text-[#e29b3b] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <a
                href={currentChannel.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#d96838] text-[#faf6ee] text-[11px] sm:text-xs font-semibold hover:brightness-110 transition-all whitespace-nowrap shrink-0"
              >
                <span>Open Full Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Inner Glass TV Screen Viewport (4:5 on phones, 16:9 on laptops) */}
          <div className="relative mt-3.5 sm:mt-4 rounded-[18px] sm:rounded-[22px] overflow-hidden bg-[#0b0d14] border-2 border-[#0b0d14] shadow-inner aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/9]">
            {viewMode === 'live' ? (
              isPlaying ? (
                <>
                  <iframe
                    key={`${currentChannel.id}-${reloadNonce}`}
                    src={currentChannel.liveUrl}
                    title={`${currentChannel.title} live preview`}
                    onLoad={() => setIframeLoaded(true)}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full border-0 bg-[#faf6ee] transition-opacity duration-500 ${
                      iframeLoaded ? 'opacity-100' : 'opacity-25'
                    }`}
                    allow="fullscreen; clipboard-write"
                  />

                  {/* Smooth Tuning / Loading Backdrop behind slow frames */}
                  {!iframeLoaded && (
                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#0e1118]/78 backdrop-blur-sm">
                      <p className="text-xs font-mono-tabular text-[#e29b3b] mb-2">
                        Tuning Channel 0{channelIdx + 1} · Connecting Live Origin
                      </p>
                      <h3 className="font-serif-kumo text-xl sm:text-3xl text-[#faf6ee]">
                        {currentChannel.title}
                      </h3>
                      <p className="mt-2 max-w-md text-xs sm:text-sm text-[#e8dfd1]/85">
                        {currentChannel.subtitle}
                      </p>
                    </div>
                  )}
                </>
              ) : (
                /* Scroll-Safe Paused TV Screen State */
                <div className="relative w-full h-full flex flex-col items-center justify-center p-6 sm:p-10 text-center bg-[#0e1118]">
                  <img
                    src={CYLINDER_ARTWORKS[channelIdx % CYLINDER_ARTWORKS.length]}
                    alt={currentChannel.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0b0d14]/92 via-[#0b0d14]/65 to-[#0b0d14]/75 pointer-events-none"
                  />

                  <div className="relative z-10 max-w-lg flex flex-col items-center">
                    <p className="text-[11px] sm:text-xs font-mono-tabular text-[#e29b3b] mb-2">
                      CH 0{channelIdx + 1} · Paused for Smooth Page Scrolling
                    </p>
                    <h3 className="font-serif-kumo text-2xl sm:text-4xl font-medium text-[#faf6ee] leading-tight">
                      {currentChannel.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#e8dfd1]/88 leading-relaxed">
                      {currentChannel.subtitle}
                    </p>

                    <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={togglePlayPause}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#faf6ee] text-[#161a24] text-xs sm:text-sm font-bold hover:bg-[#e29b3b] transition-colors cursor-pointer whitespace-nowrap min-h-[44px] shadow-xl"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>Play Live Deployment</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('brief')}
                        className="px-4 py-2.5 rounded-full border border-[#faf6ee]/30 bg-[#0e1118]/75 text-xs sm:text-sm font-semibold text-[#faf6ee] hover:border-[#e29b3b] hover:text-[#e29b3b] transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
                      >
                        Read Architecture
                      </button>
                    </div>
                  </div>
                </div>
              )
            ) : (
              /* Structured Channel Architecture Brief Mode */
              <div className="relative w-full h-full flex flex-col justify-between p-6 sm:p-10 bg-[#0e1118] overflow-y-auto">
                <img
                  src={CYLINDER_ARTWORKS[channelIdx % CYLINDER_ARTWORKS.length]}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-22 pointer-events-none"
                />
                <div className="relative z-10 max-w-2xl">
                  <p className="text-xs font-mono-tabular text-[#e29b3b] mb-2">
                    CH 0{channelIdx + 1} · {currentChannel.liveBadge || currentChannel.year}
                  </p>
                  <h3 className="font-serif-kumo text-2xl sm:text-4xl font-medium text-[#faf6ee]">
                    {currentChannel.title}
                  </h3>
                  <p className="mt-2 font-serif-editorial italic text-lg sm:text-xl text-[#e8dfd1]">
                    {currentChannel.subtitle}
                  </p>
                  <p className="mt-4 text-xs sm:text-sm text-[#e8dfd1]/90 leading-relaxed">
                    {currentChannel.summary}
                  </p>

                  <ul className="mt-5 space-y-2 text-xs sm:text-sm text-[#faf6ee]/90">
                    {currentChannel.architecture.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#e29b3b] shrink-0" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(true);
                      setViewMode('live');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#faf6ee] text-[#161a24] text-xs font-semibold hover:bg-[#e29b3b] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Play Live Screen</span>
                  </button>
                  <a
                    href={currentChannel.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#d96838] text-[#faf6ee] text-xs font-semibold hover:brightness-110 transition-all whitespace-nowrap"
                  >
                    <span>Launch Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}

            {/* Channel Switch Static Scanline Burst Overlay */}
            {channelTuning && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-[#faf6ee]/22 backdrop-blur-[2px]"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(to bottom, rgba(250,246,238,0.22) 0px, rgba(14,17,24,0.35) 2px, transparent 4px)',
                }}
              />
            )}

            {/* Subtle Edge Glass Reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 shadow-[inset_0_0_48px_rgba(0,0,0,0.42)]"
            />
          </div>

          {/* Bottom Physical TV Console Channel Selector Strip */}
          <div className="mt-4 pt-3.5 border-t border-[#faf6ee]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
            <div className="flex flex-wrap items-center gap-2">
              {liveChannels.map((ch, idx) => {
                const isSelected = idx === channelIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => switchChannel(idx)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-mono-tabular transition-all cursor-pointer whitespace-nowrap min-h-[40px] ${
                      isSelected
                        ? 'bg-[#faf6ee] text-[#161a24] font-bold shadow-md'
                        : 'bg-[#0e1118] text-[#e8dfd1]/80 border border-[#faf6ee]/14 hover:border-[#e29b3b] hover:text-[#faf6ee]'
                    }`}
                  >
                    CH 0{idx + 1} · {ch.title.split('·')[0].trim().split(' ').slice(0, 2).join(' ')}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="text-[11px] font-mono-tabular text-[#e8dfd1]/70 truncate">
                {currentChannel.kpi} · {currentChannel.kpiLabel}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => switchChannel(channelIdx - 1)}
                  aria-label="Previous TV channel"
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#faf6ee]/22 bg-[#0e1118] text-[#faf6ee] grid place-items-center hover:border-[#e29b3b] hover:text-[#e29b3b] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => switchChannel(channelIdx + 1)}
                  aria-label="Next TV channel"
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#faf6ee]/22 bg-[#0e1118] text-[#faf6ee] grid place-items-center hover:border-[#e29b3b] hover:text-[#e29b3b] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
