import React, { useEffect, useRef, useState } from 'react';

interface PreloaderASCIIProps {
  onComplete: () => void;
}

const ASCII_CHARS = ' .:-=+*#%@';

export const PreloaderASCII: React.FC<PreloaderASCIIProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      onComplete();
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const duration = 1550;
    const startTime = performance.now();
    let rafId = 0;

    // 2D procedural billowing cumulus cloud silhouette evaluated across ASCII grid
    const cloudDensity = (nx: number, ny: number, t: number) => {
      const puffs = [
        { cx: 0.5, cy: 0.52, rx: 0.24, ry: 0.22 },
        { cx: 0.34, cy: 0.6, rx: 0.19, ry: 0.17 },
        { cx: 0.66, cy: 0.59, rx: 0.2, ry: 0.18 },
        { cx: 0.44, cy: 0.37, rx: 0.16, ry: 0.16 },
        { cx: 0.58, cy: 0.4, rx: 0.15, ry: 0.15 },
        { cx: 0.22, cy: 0.69, rx: 0.15, ry: 0.12 },
        { cx: 0.78, cy: 0.68, rx: 0.16, ry: 0.12 },
      ];

      let sum = 0;
      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        const driftX = Math.sin(t * 0.002 + i * 1.4) * 0.012;
        const driftY = Math.cos(t * 0.0018 + i * 1.1) * 0.01;
        const dx = (nx - (p.cx + driftX)) / p.rx;
        const dy = (ny - (p.cy + driftY)) / p.ry;
        const d2 = dx * dx + dy * dy;
        if (d2 < 1.2) {
          sum += Math.max(0, 1 - d2);
        }
      }
      return Math.min(1, sum);
    };

    const drawAscii = (now: number, pct: number) => {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.max(1, Math.round(width * dpr));
        canvas.height = Math.max(1, Math.round(height * dpr));
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cols = width < 640 ? 44 : 74;
      const rows = width < 640 ? 22 : 28;
      const cellW = width / cols;
      const cellH = height / rows;

      ctx.font = `600 ${Math.max(10, Math.round(cellH * 0.74))}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const sweepLimit = pct / 100;

      for (let r = 0; r < rows; r++) {
        const ny = (r + 0.5) / rows;
        for (let c = 0; c < cols; c++) {
          const nx = (c + 0.5) / cols;
          // Progressive left-to-right wipe + wave settle matching 00:15 ASCII fill
          const waveOffset = Math.sin(r * 0.5 + now * 0.008) * 0.06;
          if (nx + waveOffset > sweepLimit * 1.15) continue;

          const d = cloudDensity(nx, ny, now);
          if (d <= 0.08) continue;

          const shimmer = Math.sin(c * 0.35 + r * 0.5 + now * 0.005) * 0.15;
          const level = Math.max(0, Math.min(0.99, d + shimmer * 0.25));
          const charIdx = Math.floor(level * (ASCII_CHARS.length - 1));
          const ch = ASCII_CHARS[charIdx];
          if (ch === ' ') continue;

          ctx.fillStyle =
            level > 0.65
              ? 'rgba(74, 99, 141, 0.92)'
              : 'rgba(117, 143, 184, 0.78)';
          ctx.fillText(ch, c * cellW + cellW * 0.5, r * cellH + cellH * 0.5);
        }
      }
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 2.2);
      const pct = Math.round(eased * 100);
      setProgress(pct);
      drawAscii(now, pct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        window.setTimeout(() => {
          onComplete();
        }, 520);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <div
      role="presentation"
      className={`fixed inset-0 z-[100] surface-paper kumo-paper-texture flex flex-col justify-between p-5 sm:p-10 transition-all duration-500 ease-out ${
        exiting ? 'opacity-0 -translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Top Row: Monogram Crest & Descriptor */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-8 h-8 border border-[#161a24]/30 font-serif-kumo font-bold text-sm text-[#161a24]">
            KN
          </span>
          <span className="text-xs font-mono-tabular tracking-widest uppercase text-[#555c6e]">
            Krishi Navale
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setExiting(true);
            window.setTimeout(onComplete, 200);
          }}
          className="text-xs font-mono-tabular uppercase tracking-wider text-[#555c6e] hover:text-[#161a24] transition-colors cursor-pointer"
        >
          Hand-Crafted Engineering Studio · Skip
        </button>
      </div>

      {/* Center: Live Procedural ASCII Cumulus Cloud Matrix */}
      <div className="relative flex-1 w-full max-w-[1120px] mx-auto my-6">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Bottom Row: Minimalist Caption & Tabular Percentage Counter */}
      <div className="flex items-end justify-between gap-4">
        <span className="text-xs font-mono-tabular text-[#555c6e]">
          Hubli, India · Full-Stack · Security · WebGL
        </span>
        <span className="text-[clamp(2.25rem,5vw,4rem)] font-mono-tabular font-medium tracking-tight text-[#161a24] leading-none">
          {String(progress).padStart(3, '0')}%
        </span>
      </div>
    </div>
  );
};
