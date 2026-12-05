import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Download, ExternalLink } from 'lucide-react';
import { KUMO_SCENES } from '../data/kumoMedia';
import { RESUME_PROFILE } from '../data/portfolio';

export const FinaleFooter: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [archImageOk, setArchImageOk] = useState(true);

  const handleMagneticMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) * 0.2;
    const dy = (e.clientY - r.top - r.height / 2) * 0.32;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMagneticLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${RESUME_PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#161a24]/15 pt-24 sm:pt-32 pb-12"
    >
      {/* 00:09 Kumo Sunlit Cloud Horizon Backdrop + Warm Paper Contrast Veil */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={KUMO_SCENES.skyClouds}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f3ede2]/88 via-[#f3ede2]/55 to-[#faf6ee]/88" />
      </div>

      {/* Signature Continuous Kumo Closing Kinetic Marquee Headline */}
      <div className="relative z-10 overflow-hidden mb-14" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 4 }, (_, i) => (
            <span
              key={i}
              className="font-serif-kumo text-[clamp(3.2rem,9.5vw,8.8rem)] font-medium tracking-[-0.03em] leading-[0.9] text-[#161a24] whitespace-nowrap pr-10"
            >
              Write to me <span className="text-[#d96838]">·</span> Have a story{' '}
              <span className="text-[#4a638d]">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-mono-tabular text-[#4a638d] mb-4">
              End Credits · Direct Collaboration
            </p>

            {/* Oversized Direct Mailto Headline matching 00:09 Kumo reference */}
            <a
              href={`mailto:${RESUME_PROFILE.email}`}
              onPointerMove={handleMagneticMove}
              onPointerLeave={handleMagneticLeave}
              data-cursor="Email"
              className="group inline-flex flex-wrap items-center gap-3 font-serif-kumo text-[clamp(1.75rem,4.5vw,3.9rem)] font-medium tracking-[-0.025em] text-[#161a24] hover:text-[#d96838] transition-colors duration-200 border-b-2 border-[#161a24]/25 hover:border-[#d96838] pb-2"
            >
              <span>{RESUME_PROFILE.email}</span>
              <ArrowRight className="w-7 h-7 sm:w-9 sm:h-9 group-hover:translate-x-1.5 transition-transform" />
            </a>

            <p className="mt-6 max-w-[48ch] text-base sm:text-lg text-[#272c3a] leading-relaxed">
              Available for full-stack software engineering roles, security architecture audits, and
              cinematic WebGL product collaborations starting immediately.
            </p>

            {/* Magnetic Contact Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#161a24] text-[#faf6ee] text-sm font-semibold hover:bg-[#d96838] transition-[background-color,transform] duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-[#e29b3b]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copiedEmail ? 'Copied Email' : 'Copy Address'}</span>
              </button>

              <a
                href={RESUME_PROFILE.phoneHref}
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
                className="px-5 py-3 rounded-full bg-[#faf6ee]/90 border border-[#161a24]/20 text-sm font-semibold font-mono-tabular text-[#161a24] hover:border-[#d96838] hover:text-[#d96838] transition-[color,border-color,transform] duration-200 whitespace-nowrap shrink-0"
              >
                {RESUME_PROFILE.phone}
              </a>

              <a
                href={RESUME_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#faf6ee]/90 border border-[#161a24]/20 text-sm font-semibold text-[#161a24] hover:border-[#4a638d] hover:text-[#4a638d] transition-[color,border-color,transform] duration-200 whitespace-nowrap shrink-0"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={RESUME_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#faf6ee]/90 border border-[#161a24]/20 text-sm font-semibold text-[#161a24] hover:border-[#4a638d] hover:text-[#4a638d] transition-[color,border-color,transform] duration-200 whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={RESUME_PROFILE.resumePdfUrl}
                download="Krishi_Navale_Resume.pdf"
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#faf6ee]/90 border border-[#161a24]/20 text-sm font-semibold text-[#161a24] hover:bg-[#161a24] hover:text-[#faf6ee] transition-[background-color,color,transform] duration-200 whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Right (Above Email on Phone): Arched Studio Portrait */}
          <div className="lg:col-span-4 order-first lg:order-last max-w-[290px] lg:max-w-none w-full">
            {archImageOk ? (
              <div
                aria-label="Portrait of Krishi Navale"
                className="relative aspect-[3/4] rounded-t-[200px] rounded-b-[24px] overflow-hidden border border-[#161a24]/18 bg-[#0e1118] shadow-[0_28px_60px_-24px_rgba(22,26,36,0.35)]"
              >
                <img
                  src="/assets/aistudio/image_89ce7819.png"
                  alt="Portrait of Krishi Navale"
                  referrerPolicy="no-referrer"
                  onError={() => setArchImageOk(false)}
                  className="w-full h-full object-cover object-[50%_18%] brightness-110 contrast-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0e1118]/70 via-transparent to-transparent pointer-events-none"
                />
                <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-[11px] font-mono-tabular text-[#faf6ee] pointer-events-none">
                  <span>Krishi Navale</span>
                  <span className="text-[#e29b3b]">Hubli · India</span>
                </div>
              </div>
            ) : (
              <div className="aspect-[3/4] rounded-t-full rounded-b-3xl bg-[#faf6ee] border border-[#161a24]/15 flex items-center justify-center p-6 text-center">
                <span className="font-serif-editorial italic text-2xl text-[#4a638d]">
                  Krishi Navale
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-[#161a24]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono-tabular text-[#555c6e]">
          <span>© 2026 Krishi Navale · Hubli, Karnataka, India · Under this sky</span>
          <span>Solution Architect · Creative Technologist &amp; Growth Engineer</span>
        </div>
      </div>
    </footer>
  );
};
