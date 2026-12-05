import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CERTIFICATIONS,
  EXPERIENCE_ROLES,
  MARQUEE_ROW_1,
  MARQUEE_ROW_2,
  PROJECTS,
  STATS_METRICS,
  TIMELINE_EVENTS,
  TOOLKIT_CATEGORIES,
} from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceAndCredentials: React.FC = () => {
  const rolesRef = useRef<Array<HTMLElement | null>>([]);
  const spineContainerRef = useRef<HTMLDivElement>(null);
  const timelineNodesRef = useRef<Array<HTMLDivElement | null>>([]);
  const countersRef = useRef<Array<HTMLElement | null>>([]);
  const tiltCardsRef = useRef<Array<HTMLDivElement | null>>([]);

  const [flippedCerts, setFlippedCerts] = useState<Record<string, boolean>>({});
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const toolProof = useMemo(() => {
    if (!selectedTool) return null;
    const token = selectedTool.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const matchedRoles = EXPERIENCE_ROLES.filter((r) =>
      `${r.stack.join(' ')} ${r.outcomes.join(' ')}`.toLowerCase().includes(token.split(' ')[0] || token)
    ).map((r) => r.company);
    const matchedProjects = PROJECTS.filter((p) =>
      `${p.stack.join(' ')} ${p.summary}`.toLowerCase().includes(token.split(' ')[0] || token)
    ).map((p) => p.title);
    return {
      roles: matchedRoles,
      projects: matchedProjects,
    };
  }, [selectedTool]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        rolesRef.current.forEach((role, i) => {
          const next = rolesRef.current[i + 1];
          if (!role || !next) return;
          ScrollTrigger.create({
            trigger: next,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
            onUpdate: () => {
              const t = Math.max(
                0,
                Math.min(1, 1 - next.getBoundingClientRect().top / window.innerHeight)
              );
              role.style.transform = `scale(${(1 - 0.06 * t).toFixed(4)})`;
              role.style.filter = `brightness(${(1 - 0.08 * t).toFixed(3)})`;
            },
          });
        });

        const spine = spineContainerRef.current;
        if (spine) {
          ScrollTrigger.create({
            trigger: spine,
            start: 'top 65%',
            end: 'bottom 55%',
            scrub: true,
            onUpdate: () => {
              const lr = spine.getBoundingClientRect();
              const p = Math.max(
                0,
                Math.min(1, (window.innerHeight * 0.6 - lr.top) / Math.max(1, lr.height))
              );
              spine.style.setProperty('--p', p.toFixed(4));
            },
          });
        }
      } else if (spineContainerRef.current) {
        spineContainerRef.current.style.setProperty('--p', '1');
      }
    });

    const nodeObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            nodeObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    timelineNodesRef.current.forEach((el) => el && nodeObs.observe(el));

    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          counterObs.unobserve(entry.target);
          const el = entry.target as HTMLElement;
          const target = Number(el.dataset.target || 0);
          const decimals = Number(el.dataset.decimals || 0);
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
          const startTime = performance.now();

          const step = (now: number) => {
            const k = reducedMotion ? 1 : Math.min(1, (now - startTime) / 1450);
            const eased = 1 - Math.pow(1 - k, 4);
            const value = target * eased;
            el.textContent = `${prefix}${value.toFixed(decimals)}${suffix}`;
            if (k < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.25 }
    );
    countersRef.current.forEach((el) => el && counterObs.observe(el));

    return () => {
      ctx.revert();
      nodeObs.disconnect();
      counterObs.disconnect();
    };
  }, []);

  const handleCardPointerMove = (idx: number, e: React.PointerEvent<HTMLDivElement>) => {
    const card = tiltCardsRef.current[idx];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(
      -y * 8
    ).toFixed(2)}deg)`;
  };

  const handleCardPointerLeave = (idx: number) => {
    const card = tiltCardsRef.current[idx];
    if (card) card.style.transform = '';
  };

  const toggleCertFlip = (id: string) => {
    setFlippedCerts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* ACT V: Sticky Stacking Internships */}
      <section
        id="experience"
        className="relative surface-paper kumo-paper-texture exp-overflow-clip py-24 sm:py-36 pb-40 px-5 sm:px-8 lg:px-16 border-t border-[#161a24]/10"
      >
        <div className="kumo-ambient-aura opacity-75" aria-hidden="true" />
        <div className="relative z-10 max-w-[1120px] mx-auto">
          <p className="text-xs font-mono-tabular text-[#4a638d] mb-4">
            Act V · Production Experience
          </p>
          <h2 className="font-serif-kumo text-[clamp(2.2rem,5.4vw,5rem)] font-medium tracking-[-0.025em] leading-[0.96] max-w-[13ch] text-[#161a24] mb-16">
            Four internships, one growth loop.
          </h2>

          <div className="max-w-[960px] mx-auto">
            {EXPERIENCE_ROLES.map((item, idx) => (
              <article
                key={item.id}
                ref={(el) => {
                  rolesRef.current[idx] = el;
                }}
                style={{ '--i': idx } as React.CSSProperties}
                className="role-sticky-card bg-[#faf6ee] rounded-[24px] p-6 sm:p-11 mb-28 sm:mb-36 border border-[#161a24]/12 shadow-[0_28px_70px_-28px_rgba(22,26,36,0.22)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-mono-tabular text-[#555c6e] mb-4">
                  <span>
                    {item.company} · {item.location}
                  </span>
                  <span>{item.period}</span>
                </div>

                <h3 className="font-serif-kumo text-[clamp(1.6rem,3.3vw,2.65rem)] font-medium tracking-[-0.02em] text-[#161a24] mb-2">
                  {item.role}
                </h3>
                <p className="text-base sm:text-lg font-semibold bg-gradient-to-r from-[#4a638d] via-[#d96838] to-[#e29b3b] bg-clip-text text-transparent mb-4">
                  {item.focus}
                </p>
                <p className="text-xs font-mono-tabular text-[#555c6e] mb-6">
                  {item.stack.join(' · ')}
                </p>

                <ul className="space-y-3 text-sm sm:text-base text-[#272c3a]">
                  {item.outcomes.map((line) => (
                    <li key={line} className="flex items-start gap-3 max-w-[68ch]">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#d96838] shrink-0"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ACT VI: Animated Career Timeline */}
      <section className="surface-cel-dark overflow-x-clip py-24 sm:py-36 px-5 sm:px-8 lg:px-16">
        <div className="max-w-[1040px] mx-auto">
          <p className="text-xs font-mono-tabular text-[#e29b3b] mb-4">Act VI · Chronology</p>
          <h2
            data-reveal=""
            className="font-serif-kumo text-[clamp(2.2rem,5.2vw,4.8rem)] font-medium tracking-[-0.025em] leading-[0.96] text-[#faf6ee] mb-16"
          >
            The road so far.
          </h2>

          <div
            ref={spineContainerRef}
            className="timeline-spine-wrap pl-8 sm:pl-16 max-w-[880px]"
          >
            <div className="timeline-spine-track" aria-hidden="true" />
            <div className="timeline-spine-fill" aria-hidden="true" />

            <div className="space-y-12 sm:space-y-16">
              {TIMELINE_EVENTS.map((ev, idx) => (
                <div
                  key={ev.date + ev.title}
                  ref={(el) => {
                    timelineNodesRef.current[idx] = el;
                  }}
                  className="timeline-node relative pl-2"
                >
                  <span className="timeline-node-dot -left-8 sm:-left-16" aria-hidden="true" />
                  <time className="text-xs sm:text-sm font-mono-tabular font-semibold text-[#e29b3b]">
                    {ev.date}
                  </time>
                  <h3 className="mt-1.5 font-serif-kumo text-[clamp(1.4rem,2.9vw,2.3rem)] font-medium tracking-[-0.02em] text-[#faf6ee]">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#e8dfd1]/85 max-w-[58ch] leading-relaxed">
                    {ev.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACT VII: Quantitative Impact Ledger */}
      <section className="surface-cel-dark overflow-x-clip py-24 sm:py-32 px-5 sm:px-8 lg:px-16 border-t border-[#faf6ee]/10">
        <div className="max-w-[1280px] mx-auto">
          <p className="text-xs font-mono-tabular text-[#e29b3b] mb-4">Act VII · Verified Impact</p>
          <h2 className="font-serif-kumo text-[clamp(2.2rem,5.2vw,4.8rem)] font-medium tracking-[-0.025em] leading-[0.96] max-w-[13ch] text-[#faf6ee] mb-14">
            Numbers I’m proud of.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#faf6ee]/14 border border-[#faf6ee]/14 rounded-3xl overflow-hidden">
            {STATS_METRICS.map((stat, idx) => (
              <div key={stat.label} className="bg-[#0e1118] p-7 sm:p-9 flex flex-col justify-between">
                <div
                  ref={(el) => {
                    countersRef.current[idx] = el;
                  }}
                  data-target={stat.value}
                  data-decimals={stat.decimals ?? 0}
                  data-prefix={stat.prefix ?? ''}
                  data-suffix={stat.suffix}
                  className="text-[clamp(2.5rem,4.6vw,4.4rem)] font-extrabold font-mono-tabular tracking-[-0.04em] leading-none bg-gradient-to-br from-[#faf6ee] via-[#e29b3b] to-[#d96838] bg-clip-text text-transparent"
                >
                  {stat.prefix ?? ''}0{stat.suffix}
                </div>
                <div className="mt-4">
                  <div className="text-sm sm:text-base font-semibold text-[#faf6ee]">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-xs font-mono-tabular text-[#e8dfd1]/70">
                    {stat.context}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT VIII: 3D Tilt Interactive Toolkit */}
      <section className="surface-cel-dark overflow-x-clip py-24 sm:py-32 px-5 sm:px-8 lg:px-16">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-mono-tabular text-[#e29b3b] mb-4">
                Act VIII · Engineering Toolkit
              </p>
              <h2
                data-reveal=""
                className="font-serif-kumo text-[clamp(2.2rem,5.2vw,4.8rem)] font-medium tracking-[-0.025em] leading-[0.96] text-[#faf6ee]"
              >
                The toolkit.
              </h2>
            </div>
            {selectedTool && (
              <button
                type="button"
                onClick={() => setSelectedTool(null)}
                className="text-xs font-mono-tabular text-[#e29b3b] border-b border-[#e29b3b]/50 pb-0.5 self-start md:self-auto cursor-pointer"
              >
                Focused: {selectedTool} · Clear focus
              </button>
            )}
          </div>

          {selectedTool && toolProof && (
            <div className="mb-8 rounded-2xl bg-[#161a24] border border-[#e29b3b]/35 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs sm:text-sm text-[#e8dfd1]">
                <span className="font-mono-tabular font-semibold text-[#e29b3b]">
                  {selectedTool}
                </span>{' '}
                shipped across{' '}
                <span className="font-semibold text-[#faf6ee]">
                  {toolProof.roles.length > 0 ? toolProof.roles.join(' · ') : 'Production Systems'}
                </span>
                {toolProof.projects.length > 0 && (
                  <span> · {toolProof.projects.slice(0, 3).join(' · ')}</span>
                )}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TOOLKIT_CATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                ref={(el) => {
                  tiltCardsRef.current[idx] = el;
                }}
                onPointerMove={(e) => handleCardPointerMove(idx, e)}
                onPointerLeave={() => handleCardPointerLeave(idx)}
                data-reveal=""
                style={{ '--d': `${idx * 0.08}s` } as React.CSSProperties}
                className="rounded-[24px] p-7 sm:p-9 bg-gradient-to-br from-[#161a24] to-[#0e1118] border border-[#faf6ee]/14 hover:border-[#e29b3b]/70 transition-[border-color,transform] duration-200 ease-out"
              >
                <h3 className="font-serif-kumo text-xl sm:text-2xl font-medium text-[#faf6ee] mb-5">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5 text-sm sm:text-base">
                  {cat.items.map((tool, toolIdx) => {
                    const isFocused = selectedTool === tool;
                    return (
                      <React.Fragment key={tool}>
                        <button
                          type="button"
                          onClick={() => setSelectedTool(isFocused ? null : tool)}
                          className={`font-medium transition-colors cursor-pointer text-left ${
                            isFocused
                              ? 'text-[#e29b3b] underline underline-offset-4'
                              : selectedTool
                                ? 'text-[#758fb8]/70 hover:text-[#faf6ee]'
                                : 'text-[#e8dfd1] hover:text-[#d96838]'
                          }`}
                        >
                          {tool}
                        </button>
                        {toolIdx < cat.items.length - 1 && (
                          <span aria-hidden="true" className="text-[#faf6ee]/25">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT IX: Proof of Work, Certifications & Marquee */}
      <section
        id="credentials"
        className="surface-paper kumo-paper-texture overflow-x-clip py-24 sm:py-32 px-5 sm:px-8 lg:px-16"
      >
        <div className="max-w-[1280px] mx-auto">
          <p className="text-xs font-mono-tabular text-[#4a638d] mb-4">
            Act IX · Credentials &amp; Endorsements
          </p>
          <h2
            data-reveal=""
            className="font-serif-kumo text-[clamp(2.2rem,5.2vw,4.8rem)] font-medium tracking-[-0.025em] leading-[0.96] text-[#161a24] mb-14"
          >
            Proof of work.
          </h2>

          {/* 3D Flip Certification Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 flip-perspective">
            {CERTIFICATIONS.map((cert) => {
              const isFlipped = !!flippedCerts[cert.id];
              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => toggleCertFlip(cert.id)}
                  aria-pressed={isFlipped}
                  className={`flip-card text-left w-full ${isFlipped ? 'is-flipped' : ''}`}
                >
                  <div className="flip-face bg-[#faf6ee] border border-[#161a24]/12 shadow-[0_16px_40px_-22px_rgba(22,26,36,0.2)]">
                    <span className="text-xs font-mono-tabular text-[#4a638d]">{cert.kind}</span>
                    <span className="font-serif-kumo text-xl font-semibold tracking-tight text-[#161a24] leading-tight">
                      {cert.title}
                    </span>
                    <span className="text-xs font-semibold text-[#d96838]">
                      Tap or hover to flip →
                    </span>
                  </div>

                  <div className="flip-face flip-face-back">
                    <span className="text-xs font-mono-tabular font-semibold opacity-80 text-[#e29b3b]">
                      Issued by
                    </span>
                    <span className="font-serif-kumo text-xl font-semibold tracking-tight leading-tight">
                      {cert.issuer}
                    </span>
                    <span className="text-xs font-medium leading-snug opacity-95">
                      {cert.detail}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Attributable Endorsements */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <blockquote
              data-reveal=""
              className="bg-[#faf6ee] rounded-[22px] p-7 sm:p-9 border border-[#161a24]/12"
            >
              <p className="font-serif-editorial italic text-2xl sm:text-3xl font-semibold text-[#161a24] leading-snug">
                “Formal letter of recommendation awarded for technical excellence across full-stack
                MERN delivery and AWS EC2 deployment.”
              </p>
              <footer className="mt-5 text-xs font-mono-tabular text-[#555c6e]">
                Lead Supervisor · KODbud Engineering Team
              </footer>
            </blockquote>

            <blockquote
              data-reveal=""
              style={{ '--d': '0.12s' } as React.CSSProperties}
              className="bg-[#faf6ee] rounded-[22px] p-7 sm:p-9 border border-[#161a24]/12"
            >
              <p className="font-serif-editorial italic text-2xl sm:text-3xl font-semibold text-[#161a24] leading-snug">
                “Formal letter of recommendation recognizing solution architecture leadership and
                sub-50ms backend optimization.”
              </p>
              <footer className="mt-5 text-xs font-mono-tabular text-[#555c6e]">
                Lead Supervisor · Maincraft Engineering Team
              </footer>
            </blockquote>
          </div>
        </div>

        {/* Kinetic Typography Marquee Ribbon */}
        <div className="mt-20 overflow-hidden py-6 space-y-4 -mx-5 sm:-mx-8 lg:-mx-16" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
              <span
                key={`r1-${idx}`}
                className="font-serif-kumo text-[clamp(1.5rem,3.5vw,3.2rem)] font-medium tracking-tight px-6 py-2 text-[#161a24]/85 whitespace-nowrap"
              >
                {item} <span className="text-[#d96838]">·</span>
              </span>
            ))}
          </div>
          <div className="marquee-track marquee-track-reverse">
            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
              <span
                key={`r2-${idx}`}
                className="text-[clamp(1.5rem,3.5vw,3.2rem)] font-serif-editorial italic font-semibold tracking-tight px-6 py-2 text-[#555c6e] whitespace-nowrap"
              >
                {item} <span className="text-[#4a638d]/75">/</span>
              </span>
            ))}
          </div>
        </div>

        {/* Clean 3-Column Academic & Recognition Summary */}
        <div className="max-w-[1280px] mx-auto mt-16 pt-12 border-t border-[#161a24]/12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif-kumo text-xl font-semibold text-[#161a24] mb-2">Education</h3>
            <p className="text-sm sm:text-base text-[#33394a] leading-relaxed">
              B.E. in Computer Science &amp; Design, 2023–2027 · A.G.M. Rural College of Engineering
              &amp; Technology, Hubli · CGPA 8.3/10.
            </p>
          </div>
          <div>
            <h3 className="font-serif-kumo text-xl font-semibold text-[#161a24] mb-2">Certifications</h3>
            <p className="text-sm sm:text-base text-[#33394a] leading-relaxed">
              AI &amp; ML and Cybersecurity internships (EWB Edu Tech), MERN Stack (Maincraft), Web
              Development (KODbud), Data Analytics (Deloitte × Forage).
            </p>
          </div>
          <div>
            <h3 className="font-serif-kumo text-xl font-semibold text-[#161a24] mb-2">Recommendations</h3>
            <p className="text-sm sm:text-base text-[#33394a] leading-relaxed">
              Formal letters from lead supervisors at KODbud and Maincraft citing technical
              excellence and solution architecture leadership.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
