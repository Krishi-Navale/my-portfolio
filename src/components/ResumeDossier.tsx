import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Bot, Check, Copy, Download, Pause, Play, Printer } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_RECORD,
  EXPERIENCE_ROLES,
  PROJECTS,
  RECOMMENDATIONS,
  RESUME_PROFILE,
  RESUME_SKILL_GROUPS,
} from '../data/portfolio';
import { RobotGuide } from './RobotGuide';

gsap.registerPlugin(ScrollTrigger);

type DossierTab = 'all' | 'experience' | 'projects' | 'skills' | 'education';

const DOSSIER_TABS: Array<{ id: DossierTab; label: string }> = [
  { id: 'all', label: 'Complete Resume' },
  { id: 'experience', label: 'Experience (4)' },
  { id: 'projects', label: 'Projects (5)' },
  { id: 'skills', label: 'Skills Matrix' },
  { id: 'education', label: 'Education & Honors' },
];

interface RobotTourStop {
  targetKey: string;
  label: string;
  message: string;
  skillToken?: string;
}

const ROBOT_STOPS: RobotTourStop[] = [
  {
    targetKey: 'summary',
    label: 'Mission Control',
    message:
      'Hi! I’m Bit. Krishi blends full-stack MERN, sub-50ms APIs, OWASP security & 60 FPS WebGL!',
  },
  {
    targetKey: 'skills',
    label: 'Target · Frontend & 3D',
    message:
      'Scanning frontend stack: React, Next.js, Redux Toolkit & Three.js delivering locked 60 FPS visuals!',
    skillToken: 'Three.js',
  },
  {
    targetKey: 'skills',
    label: 'Target · Security & Cloud',
    message:
      'Security scan! Docker, AWS EC2/S3, Nginx, OAuth2/JWT, SHA-256 cryptography & OWASP audits!',
    skillToken: 'OWASP Audit',
  },
  {
    targetKey: 'role-kodbud',
    label: 'KODbud · Web & Solution',
    message:
      'At KODbud, Krishi cut MERN module load times by 25% & deployed Nginx + Docker microservices on AWS EC2!',
  },
  {
    targetKey: 'role-ewb-aiml',
    label: 'EWB · AI & ML',
    message:
      'Built Python, NumPy & Pandas models to 88%+ prediction accuracy and sped up preprocessing by 30%!',
  },
  {
    targetKey: 'role-ewb-sec',
    label: 'EWB · Cybersecurity',
    message:
      'Audited codebases against OWASP Top 10 and enforced RBAC, MFA & automated GitHub Actions security gates!',
  },
  {
    targetKey: 'role-maincraft',
    label: 'Maincraft · MERN & Redis',
    message:
      'Tuned Redis + PostgreSQL caching to hit <50ms API latency & shipped Docker CI/CD to AWS & GCP!',
  },
  {
    targetKey: 'project-fip',
    label: 'Project · F.I.P. Forensics',
    message:
      'Architected tamper-proof evidence custody with deterministic SHA-256 chains & MongoDB RBAC!',
  },
  {
    targetKey: 'project-aura',
    label: 'Project · AURA 3D Store',
    message:
      'Combined Three.js product viewers with S3 + Redis edge caching to cut storefront loads by 35%!',
  },
  {
    targetKey: 'education',
    label: 'Deshpande & Teaching',
    message:
      'Next Chat AI was selected at Deshpande Startups — plus Krishi teaches Confusion Matrix ML & UI/UX Figma classes!',
  },
  {
    targetKey: 'education',
    label: 'Education · 8.3 CGPA',
    message:
      'Maintaining 8.3/10 CGPA in B.E. Computer Science & Design while completing 4 remote internships!',
  },
];

const normalizeToken = (value: string) =>
  value
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const matchesSkillToken = (targetList: string[], textBody: string, skill: string | null) => {
  if (!skill) return false;
  const normalized = normalizeToken(skill);
  const parts = normalized.split(' ').filter((p) => p.length >= 2);
  const combined = `${targetList.join(' ')} ${textBody}`.toLowerCase();

  if (combined.includes(skill.toLowerCase())) return true;
  if (normalized.includes('aws') && combined.includes('aws')) return true;
  if (normalized.includes('sha 256') && combined.includes('sha-256')) return true;
  if (normalized.includes('github actions') && combined.includes('github actions')) return true;
  if (normalized.includes('redis') && combined.includes('redis')) return true;
  if (normalized.includes('owasp') && combined.includes('owasp')) return true;
  if (normalized.includes('oauth2') && (combined.includes('jwt') || combined.includes('oauth'))) {
    return true;
  }

  return parts.some((part) => part.length >= 3 && combined.includes(part));
};

interface ResumeDossierProps {
  onSelectProjectById: (id: string) => void;
}

export const ResumeDossier: React.FC<ResumeDossierProps> = ({ onSelectProjectById }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const targetElsRef = useRef<Record<string, HTMLElement | null>>({});
  const rulesRef = useRef<Array<HTMLDivElement | null>>([]);

  const [activeTab, setActiveTab] = useState<DossierTab>('all');
  const [highlightedSkill, setHighlightedSkill] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Kid-like Robot Patrol state
  const [robotIndex, setRobotIndex] = useState(0);
  const [robotAutoPlay, setRobotAutoPlay] = useState(true);
  const [robotCoords, setRobotCoords] = useState({ x: 24, y: 24 });
  const [customRobotNote, setCustomRobotNote] = useState<{ label: string; message: string } | null>(
    null
  );

  const keyProjects = useMemo(() => PROJECTS.filter((p) => p.id !== 'github-archive'), []);

  const currentStop = ROBOT_STOPS[robotIndex] || ROBOT_STOPS[0];

  const moveRobotToTargetKey = useCallback((targetKey: string) => {
    const sheet = sheetRef.current;
    const target = targetElsRef.current[targetKey];
    if (!sheet || !target) return;

    const sheetRect = sheet.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();

    // Position the tiny robot near the top-right / inset edge of the targeted block inside the sheet
    const maxBubbleWidth = sheet.clientWidth < 480 ? 256 : 290;
    const relX = Math.max(
      12,
      Math.min(
        Math.max(12, sheet.clientWidth - maxBubbleWidth),
        targetRect.right - sheetRect.left - (maxBubbleWidth - 15)
      )
    );
    const relY = Math.max(16, targetRect.top - sheetRect.top - 34);
    setRobotCoords({ x: relX, y: relY });
  }, []);

  useEffect(() => {
    moveRobotToTargetKey(currentStop.targetKey);
  }, [currentStop.targetKey, activeTab, moveRobotToTargetKey]);

  useEffect(() => {
    const handleResize = () => moveRobotToTargetKey(currentStop.targetKey);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentStop.targetKey, moveRobotToTargetKey]);

  // Auto-advance the kid robot when #resume is in view
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !robotAutoPlay) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let timer = 0;
    const obs = new IntersectionObserver(
      (entries) => {
        window.clearInterval(timer);
        if (entries[0].isIntersecting) {
          timer = window.setInterval(() => {
            setCustomRobotNote(null);
            setRobotIndex((prev) => (prev + 1) % ROBOT_STOPS.length);
          }, 4200);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(section);

    return () => {
      obs.disconnect();
      window.clearInterval(timer);
    };
  }, [robotAutoPlay]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      rulesRef.current.forEach((rule) => {
        if (!rule) return;
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: rule,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [activeTab]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${RESUME_PROFILE.email}`;
    }
  };

  const handleSkillInspect = (item: string) => {
    const nextSkill = highlightedSkill === item ? null : item;
    setHighlightedSkill(nextSkill);
    moveRobotToTargetKey('skills');
    if (nextSkill) {
      setCustomRobotNote({
        label: `Targeting · ${nextSkill}`,
        message: `Highlighting all production internships & builds powered by ${nextSkill} right below!`,
      });
    } else {
      setCustomRobotNote(null);
    }
  };

  const handleRobotNext = () => {
    setCustomRobotNote(null);
    setActiveTab('all');
    setRobotIndex((prev) => (prev + 1) % ROBOT_STOPS.length);
  };

  const showSection = (tab: Exclude<DossierTab, 'all'>) =>
    activeTab === 'all' || activeTab === tab;

  const activeTargetKey = customRobotNote ? 'skills' : currentStop.targetKey;
  const activeRobotLabel = customRobotNote ? customRobotNote.label : currentStop.label;
  const activeRobotMsg = customRobotNote ? customRobotNote.message : currentStop.message;

  return (
    <section
      id="resume"
      ref={sectionRef}
      className="surface-paper kumo-paper-texture overflow-x-clip py-24 sm:py-36 px-5 sm:px-8 lg:px-16 border-t border-[#161a24]/15"
    >
      <div className="max-w-[1180px] mx-auto">
        {/* Chapter Header + Action Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 no-print">
          <div>
            <p className="text-xs font-mono-tabular text-[#4a638d] mb-4">
              Act X · Certified Curriculum Vitae &amp; Engineering Dossier
            </p>
            <h2 className="font-serif-kumo text-[clamp(2.2rem,5.2vw,4.6rem)] font-medium tracking-[-0.025em] leading-[0.96] text-[#161a24] max-w-[15ch]">
              The complete resume.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={RESUME_PROFILE.resumePdfUrl}
              download="Krishi_Navale_Resume.pdf"
              data-cursor="Download"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#161a24] text-[#faf6ee] text-xs sm:text-sm font-bold hover:bg-[#d96838] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#161a24]/25 bg-[#faf6ee] text-xs sm:text-sm font-semibold text-[#161a24] hover:border-[#d96838] hover:text-[#d96838] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4" />
              <span>Print Sheet</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#161a24]/25 bg-[#faf6ee] text-xs sm:text-sm font-semibold text-[#161a24] hover:border-[#4a638d] hover:text-[#4a638d] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedEmail ? (
                <Check className="w-4 h-4 text-[#4a638d]" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Resume Chapter Tabs & Bit Robot Tour Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 no-print">
          <div
            role="tablist"
            aria-label="Resume dossier sections"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#faf6ee] border border-[#161a24]/15 rounded-xl shadow-sm"
          >
            {DOSSIER_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#161a24] text-[#faf6ee]'
                      : 'text-[#555c6e] hover:text-[#161a24]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {highlightedSkill && (
              <button
                type="button"
                onClick={() => {
                  setHighlightedSkill(null);
                  setCustomRobotNote(null);
                }}
                className="text-xs font-mono-tabular text-[#d96838] border-b border-[#d96838]/50 pb-0.5 cursor-pointer"
              >
                Filtering: {highlightedSkill} · Clear
              </button>
            )}

            <button
              type="button"
              onClick={() => setRobotAutoPlay((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#faf6ee] border border-[#161a24]/15 text-xs font-mono-tabular text-[#161a24] hover:border-[#4a638d] cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5 text-[#d96838]" />
              {robotAutoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{robotAutoPlay ? 'Pause Bit Guide' : 'Play Bit Guide'}</span>
            </button>
          </div>
        </div>

        {/* Executive Double-Framed Architectural Manuscript Container */}
        <div className="relative p-2 sm:p-3 rounded-[30px] bg-gradient-to-br from-[#e29b3b]/22 via-[#faf6ee] to-[#4a638d]/20 border-2 border-[#161a24]/28 shadow-[0_38px_100px_-30px_rgba(22,26,36,0.3)]">
          {/* Architectural Corner Registration Brackets */}
          <span
            aria-hidden="true"
            className="hidden sm:block absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-[#d96838]"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[#d96838]"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-[#4a638d]"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-[#4a638d]"
          />

          <div
            id="resume-sheet"
            ref={sheetRef}
            className="relative overflow-x-clip rounded-[22px] bg-[#faf6ee] border border-[#161a24]/18 p-6 sm:p-10 lg:p-14 space-y-12"
          >
            {/* Tiny Kid-Like Animated Robot Moving Across Resume & Explaining Skills */}
            <RobotGuide
              x={robotCoords.x}
              y={robotCoords.y}
              label={activeRobotLabel}
              message={activeRobotMsg}
              onNext={handleRobotNext}
            />

            {/* Top Executive Verification Banner */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-dashed border-[#161a24]/20 text-[11px] font-mono-tabular uppercase tracking-widest text-[#4a638d]">
              <span>VERIFIED ENGINEERING DOSSIER · KRISHI NAVALE</span>
              <span>B.E. CSD 8.3/10 · 4 INTERNSHIPS · 10+ BUILDS</span>
            </div>

            {/* Resume Masthead */}
            <div className="pb-8 border-b-2 border-[#161a24]/18 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h3 className="font-serif-kumo text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#161a24]">
                  {RESUME_PROFILE.name}
                </h3>
                <p className="mt-2 font-serif-editorial italic text-xl sm:text-2xl text-[#4a638d] font-semibold">
                  {RESUME_PROFILE.title} · {RESUME_PROFILE.creativeTitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-mono-tabular text-[#555c6e]">
                <span>{RESUME_PROFILE.location}</span>
                <span aria-hidden="true">·</span>
                <a href={RESUME_PROFILE.phoneHref} className="hover:text-[#d96838] transition-colors">
                  {RESUME_PROFILE.phone}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={`mailto:${RESUME_PROFILE.email}`}
                  className="hover:text-[#d96838] transition-colors"
                >
                  {RESUME_PROFILE.email}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={RESUME_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#d96838] transition-colors"
                >
                  LinkedIn ↗
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={RESUME_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#d96838] transition-colors"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div
              ref={(el) => {
                targetElsRef.current['summary'] = el;
              }}
              className={`rounded-xl p-4 -mx-4 transition-all duration-500 ${
                activeTargetKey === 'summary' ? 'resume-target-active' : ''
              }`}
            >
              <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-[#4a638d] mb-3 font-semibold">
                Professional Summary
              </h4>
              <p className="text-sm sm:text-base text-[#161a24] leading-relaxed max-w-[78ch]">
                {RESUME_PROFILE.summary}
              </p>
            </div>

            {/* Technical Skills Interactive Matrix */}
            {showSection('skills') && (
              <div
                ref={(el) => {
                  targetElsRef.current['skills'] = el;
                }}
                className={`rounded-xl p-4 -mx-4 transition-all duration-500 ${
                  activeTargetKey === 'skills' ? 'resume-target-active' : ''
                }`}
              >
                <div
                  ref={(el) => {
                    rulesRef.current[0] = el;
                  }}
                  aria-hidden="true"
                  className="h-px bg-gradient-to-r from-[#4a638d]/55 via-[#161a24]/15 to-transparent origin-left mb-6"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                  <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-[#4a638d] font-semibold">
                    Technical Skills
                  </h4>
                  <span className="text-xs font-mono-tabular text-[#555c6e] no-print">
                    Click any skill — Bit targets matching production evidence
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {RESUME_SKILL_GROUPS.map((group) => (
                    <div key={group.id} className="space-y-2">
                      <div className="text-sm font-bold text-[#161a24]">{group.category}</div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs sm:text-sm text-[#33394a]">
                        {group.items.map((item, idx) => {
                          const isActive =
                            highlightedSkill === item ||
                            (!highlightedSkill && currentStop.skillToken === item);
                          return (
                            <React.Fragment key={item}>
                              <button
                                type="button"
                                onClick={() => handleSkillInspect(item)}
                                className={`text-left transition-colors cursor-pointer ${
                                  isActive
                                    ? 'text-[#d96838] font-bold underline underline-offset-4'
                                    : 'hover:text-[#4a638d]'
                                }`}
                              >
                                {item}
                              </button>
                              {idx < group.items.length - 1 && (
                                <span aria-hidden="true" className="text-[#161a24]/25">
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
            )}

            {/* Professional Experience (4 Full Internships) */}
            {showSection('experience') && (
              <div>
                <div
                  ref={(el) => {
                    rulesRef.current[1] = el;
                  }}
                  aria-hidden="true"
                  className="h-px bg-gradient-to-r from-[#4a638d]/55 via-[#161a24]/15 to-transparent origin-left mb-8"
                />
                <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-[#4a638d] mb-6 font-semibold">
                  Professional Experience (4 Production Internships)
                </h4>

                <div className="space-y-6">
                  {EXPERIENCE_ROLES.map((role) => {
                    const roleKey = `role-${role.id}`;
                    const isTargeted = activeTargetKey === roleKey;
                    const isMatch = matchesSkillToken(
                      role.stack,
                      `${role.focus} ${role.outcomes.join(' ')}`,
                      highlightedSkill
                    );

                    return (
                      <article
                        key={role.id}
                        ref={(el) => {
                          targetElsRef.current[roleKey] = el;
                        }}
                        onClick={() => {
                          const idx = ROBOT_STOPS.findIndex((s) => s.targetKey === roleKey);
                          if (idx !== -1) {
                            setCustomRobotNote(null);
                            setRobotIndex(idx);
                          }
                        }}
                        className={`rounded-xl p-4 -mx-4 transition-all duration-300 border-b border-[#161a24]/10 last:border-b-0 cursor-pointer ${
                          isTargeted ? 'resume-target-active' : 'hover:bg-[#f3ede2]/65'
                        } ${highlightedSkill && !isMatch ? 'opacity-35' : 'opacity-100'}`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1.5">
                          <h5 className="font-serif-kumo text-lg sm:text-xl font-semibold text-[#161a24]">
                            {role.company} —{' '}
                            <span className="font-sans font-medium text-[#4a638d] text-base">
                              {role.role}
                            </span>
                          </h5>
                          <span className="text-xs font-mono-tabular text-[#555c6e] shrink-0">
                            {role.period} · {role.location}
                          </span>
                        </div>

                        <p className="text-xs font-mono-tabular text-[#555c6e] mb-3">
                          {role.stack.join(' · ')}
                          {isMatch && highlightedSkill && (
                            <span className="text-[#d96838] font-semibold">
                              {' '}
                              · Proven with {highlightedSkill}
                            </span>
                          )}
                        </p>

                        <ul className="space-y-2 text-sm text-[#272c3a] leading-relaxed">
                          {role.outcomes.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-[#d96838] shrink-0"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Key Engineering Projects */}
            {showSection('projects') && (
              <div>
                <div
                  ref={(el) => {
                    rulesRef.current[2] = el;
                  }}
                  aria-hidden="true"
                  className="h-px bg-gradient-to-r from-[#4a638d]/55 via-[#161a24]/15 to-transparent origin-left mb-8"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                  <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-[#4a638d] font-semibold">
                    Key Engineering Projects
                  </h4>
                  <a
                    href={RESUME_PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono-tabular text-[#555c6e] hover:text-[#161a24] transition-colors"
                  >
                    Check all 10+ projects at github.com/Krishi-Navale ↗
                  </a>
                </div>

                <div className="space-y-5">
                  {keyProjects.map((project) => {
                    const projKey = `project-${project.id}`;
                    const isTargeted = activeTargetKey === projKey;
                    const isMatch = matchesSkillToken(
                      project.stack,
                      `${project.summary} ${project.architecture.join(' ')} ${project.highlights.join(' ')}`,
                      highlightedSkill
                    );

                    return (
                      <article
                        key={project.id}
                        ref={(el) => {
                          targetElsRef.current[projKey] = el;
                        }}
                        className={`rounded-xl p-4 -mx-4 transition-all duration-300 border-b border-[#161a24]/10 last:border-b-0 ${
                          isTargeted ? 'resume-target-active' : 'hover:bg-[#f3ede2]/65'
                        } ${highlightedSkill && !isMatch ? 'opacity-35' : 'opacity-100'}`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                          <h5 className="font-serif-kumo text-base sm:text-lg font-semibold text-[#161a24]">
                            {project.title}{' '}
                            <span className="font-mono-tabular text-xs font-semibold text-[#d96838] ml-1.5">
                              {project.kpi}
                            </span>
                          </h5>

                          <button
                            type="button"
                            onClick={() => onSelectProjectById(project.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#4a638d] hover:text-[#d96838] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap shrink-0 no-print"
                          >
                            <span>Inspect Lab</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="text-sm text-[#272c3a] leading-relaxed mb-2">
                          {project.summary}
                        </p>

                        <p className="text-xs font-mono-tabular text-[#555c6e]">
                          {project.stack.join(' · ')}
                          {isMatch && highlightedSkill && (
                            <span className="text-[#d96838] font-semibold">
                              {' '}
                              · Uses {highlightedSkill}
                            </span>
                          )}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Education, Certifications & Recommendations */}
            {showSection('education') && (
              <div
                ref={(el) => {
                  targetElsRef.current['education'] = el;
                }}
                className={`space-y-10 rounded-xl p-4 -mx-4 transition-all duration-500 ${
                  activeTargetKey === 'education' ? 'resume-target-active' : ''
                }`}
              >
                <div
                  ref={(el) => {
                    rulesRef.current[3] = el;
                  }}
                  aria-hidden="true"
                  className="h-px bg-gradient-to-r from-[#4a638d]/55 via-[#161a24]/15 to-transparent origin-left"
                />

                <div>
                  <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-[#4a638d] mb-4 font-semibold">
                    Education
                  </h4>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                    <h5 className="font-serif-kumo text-lg sm:text-xl font-semibold text-[#161a24]">
                      {EDUCATION_RECORD.degree}
                    </h5>
                    <span className="text-xs font-mono-tabular text-[#555c6e] shrink-0">
                      {EDUCATION_RECORD.period}
                    </span>
                  </div>
                  <p className="text-sm text-[#272c3a] mb-4">
                    {EDUCATION_RECORD.institution}, {EDUCATION_RECORD.location} ·{' '}
                    <span className="font-mono-tabular font-semibold text-[#161a24]">
                      CGPA: {EDUCATION_RECORD.cgpa}
                    </span>
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div>
                      <div className="text-xs font-mono-tabular text-[#555c6e] mb-2">
                        Core Engineering Coursework
                      </div>
                      <p className="text-xs sm:text-sm text-[#33394a] leading-relaxed">
                        {EDUCATION_RECORD.coursework.join(' · ')}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-mono-tabular text-[#555c6e] mb-2">
                        Academic &amp; Applied Trajectory
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-[#33394a]">
                        {EDUCATION_RECORD.pillars.map((pillar) => (
                          <li key={pillar}>• {pillar}</li>
                        ))}
                        <li>• Selected at Deshpande Startups (Next Chat AI) &amp; UI/UX + ML Class Instructor</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-[#161a24]/12 grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-[#4a638d] mb-4 font-semibold">
                      Verified Certifications
                    </h4>
                    <ul className="space-y-3 text-sm text-[#272c3a]">
                      {CERTIFICATIONS.map((cert) => (
                        <li key={cert.id} className="leading-snug">
                          <span className="font-semibold text-[#161a24]">{cert.title}</span>{' '}
                          <span className="text-xs font-mono-tabular text-[#555c6e]">
                            · {cert.issuer} ({cert.kind})
                          </span>
                          <p className="text-xs text-[#555c6e] mt-0.5">{cert.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono-tabular uppercase tracking-wider text-[#4a638d] mb-4 font-semibold">
                      Formal Supervisor Recommendations
                    </h4>
                    <div className="space-y-4">
                      {RECOMMENDATIONS.map((rec) => (
                        <blockquote
                          key={rec.id}
                          className="pb-4 border-b border-[#161a24]/10 last:border-b-0 last:pb-0"
                        >
                          <p className="font-serif-editorial italic text-lg text-[#161a24] leading-snug">
                            “{rec.quote}”
                          </p>
                          <footer className="mt-1.5 text-xs font-mono-tabular text-[#555c6e]">
                            {rec.source} · {rec.role}
                          </footer>
                        </blockquote>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
