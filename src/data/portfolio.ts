export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'Systems & Security' | '3D & Frontend' | 'Full-Stack Platforms';
  stack: string[];
  summary: string;
  kpi: string;
  kpiLabel: string;
  accent: string;
  year: string;
  architecture: string[];
  highlights: string[];
  href?: string;
  liveUrl?: string;
  liveBadge?: string;
}

export interface ExperienceRole {
  id: string;
  company: string;
  location: string;
  period: string;
  role: string;
  focus: string;
  stack: string[];
  outcomes: string[];
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

export interface StatMetric {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  label: string;
  context: string;
}

export interface ToolkitCategory {
  id: string;
  title: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  kind: string;
  title: string;
  issuer: string;
  year: string;
  detail: string;
}

export interface ExplorerEntry {
  id: string;
  tab: 'All' | 'Frontend & 3D' | 'Systems & Security' | 'AI & Growth';
  question: string;
  answer: string;
  referenceProjectId: string;
}

export interface ResumeSkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface EducationRecord {
  degree: string;
  period: string;
  institution: string;
  location: string;
  cgpa: string;
  coursework: string[];
  pillars: string[];
}

export interface RecommendationRecord {
  id: string;
  source: string;
  role: string;
  quote: string;
}

export interface ArchitectureBlueprint {
  id: string;
  projectTitle: string;
  tagline: string;
  nodes: Array<{
    id: string;
    label: string;
    layer: string;
    latency: string;
    detail: string;
  }>;
}

export interface SecurityDefenseItem {
  id: string;
  vector: string;
  owaspRef: string;
  defense: string;
  mechanism: string;
  proof: string;
}

export interface DeepDiveArticle {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  lead: string;
  takeaways: string[];
}

export interface ServiceScopeItem {
  id: string;
  title: string;
  cadence: string;
  summary: string;
  deliverables: string[];
}

export interface TeachingVentureRecord {
  id: string;
  index: string;
  kind: string;
  venue: string;
  title: string;
  subtitle: string;
  description: string;
  outcomes: string[];
  images: Array<{
    src: string;
    caption: string;
    objectPos?: string;
  }>;
}

export const RESUME_PROFILE = {
  name: 'Krishi Navale',
  title: 'Solution Architect & Software Engineer',
  creativeTitle: 'Creative Technologist & Growth Engineer',
  location: 'Hubli, Karnataka, India',
  phone: '+91 70194 63464',
  phoneHref: 'tel:+917019463464',
  email: 'navalekrishi@gmail.com',
  linkedin: 'https://linkedin.com/in/krishinavale',
  github: 'https://github.com/Krishi-Navale',
  resumePdfUrl: '/assets/aistudio/Krishi_Navale_-_updated_Resume_214835f5.pdf',
  summary:
    'Performance-driven Software Engineer and Solution Architect with hands-on production experience across full-stack MERN development, AI/ML inference integration, OWASP Top 10 cybersecurity auditing, and cloud infrastructure. Proven track record engineering sub-50ms RESTful APIs, tuning relational and non-relational database queries, enforcing SHA-256 cryptographic integrity, and automating containerized microservices via Docker and GitHub Actions CI/CD.',
};

export const STATEMENT_WORDS =
  '“Great software is architecture in motion — fortified at the core, effortless on the surface, and unforgettable in every frame.”'.split(
    ' '
  );

export const HERO_FACTS = [
  { value: '4', label: 'production internships completed in 2026' },
  { value: '10+', label: 'open-source builds & live deployments' },
  { value: '8.3', label: 'CGPA in B.E. Computer Science & Design' },
  { value: '2027', label: 'graduating cohort · A.G.M. RCET, Hubli' },
];

export const EXPLORER_ENTRIES: ExplorerEntry[] = [
  {
    id: 'creative-tech',
    tab: 'All',
    question: 'What is meant by a Creative Technologist & Growth Engineer?',
    answer:
      'A Creative Technologist & Growth Engineer unites expressive storytelling with measurable engineering scale—pairing cinema-grade WebGL & GSAP motion design on the surface with sub-50ms Redis/PostgreSQL APIs, OWASP zero-trust security, and high-retention AI/ML loops underneath.',
    referenceProjectId: 'aura',
  },
  {
    id: 'webgl-perf',
    tab: 'Frontend & 3D',
    question: 'How do you keep Three.js commerce fast on real hardware?',
    answer:
      'In AURA and COSMOS, asset meshes stream from AWS S3 behind Redis edge caching, shader materials minimize overdraw, and instanced geometry caps draw calls—cutting page load time by 35% while maintaining steady 60 FPS interaction.',
    referenceProjectId: 'cosmos',
  },
  {
    id: 'security-arch',
    tab: 'Systems & Security',
    question: 'How do you engineer tamper-proof backend pipelines?',
    answer:
      'In the Forensic Investigation Platform (F.I.P.), every digital artifact is hashed client-and-server side via SHA-256 chain verification inside MongoDB RBAC collections, automated through Dockerized CI/CD and OWASP Top 10 checks in GitHub Actions.',
    referenceProjectId: 'fip',
  },
  {
    id: 'ai-growth',
    tab: 'AI & Growth',
    question: 'How do ML models connect cleanly to live product UIs?',
    answer:
      'At EWB Edu Tech, streamlined feature-preprocessing pipelines sped up dataset prep by 30% while raising prediction accuracy past 88%. Inference endpoints sit behind typed REST contracts so model outputs animate seamlessly in the browser.',
    referenceProjectId: 'velocity',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fip',
    index: '01',
    title: 'F.I.P. Forensic Investigation Platform',
    subtitle: 'Final Year Flagship · Cryptographic Chain-of-Custody & Case Detection',
    category: 'Systems & Security',
    stack: ['MERN', 'SHA-256 Cryptography', 'Hash Keys', 'Multi-Level Security', 'Docker'],
    summary:
      'Flagship final-year forensic investigation suite engineered to detect active case anomalies using deterministic SHA-256 cryptographic hash keys, multi-tier clearance levels, and immutable MongoDB RBAC custody trails.',
    kpi: 'SHA-256',
    kpiLabel: 'cryptographic integrity & case detection',
    accent: '#d96838',
    year: '2026',
    liveUrl: 'https://final-ka-final-project-part-1.vercel.app/',
    liveBadge: 'Live Flagship · Vercel',
    architecture: [
      'Deterministic SHA-256 hash-key sealing at ingest and across every forensic custody transfer',
      'Multi-level RBAC clearance tiers isolating investigator, forensic analyst, and administrator privileges',
      'Automated anomaly & case-tamper detection engine verifying digital artifact authenticity in real time',
    ],
    highlights: [
      'Eliminates undetected evidence alteration with append-only hash-linked audit verification',
      'Deployed live production workspace accessible for interactive cryptographic case workflows',
      'Backed by OWASP Top 10 dependency auditing and containerized microservice packaging',
    ],
  },
  {
    id: 'vedachakshu',
    index: '02',
    title: 'VedaChakshu · Vedic Astrology & Mythology',
    subtitle: 'Interactive Hindu Cosmology, Deity Lore & Nakshatra Atlas',
    category: '3D & Frontend',
    stack: ['React', 'Interactive Storytelling', 'Vedic Ephemeris', 'Mythological Lore'],
    summary:
      'Rich interactive platform uniting ancient Vedic astrology (Jyotisha), Nakshatra planetary alignments, and deep storytelling across Hindu mythology and revered deities in an accessible modern visual experience.',
    kpi: 'LIVE',
    kpiLabel: 'Vedic cosmology & deity exploration',
    accent: '#e29b3b',
    year: '2026',
    liveUrl: 'https://vedachakshu.ai.studio/',
    liveBadge: 'Live App · AI Studio',
    architecture: [
      'Structured mythological knowledge graph connecting Hindu deities, celestial avatars, and planetary rulerships',
      'Interactive Vedic chart & Nakshatra interpretation layer translating ancient concepts for modern readers',
      'Editorial typography and celestial visual hierarchy crafted for reflective storytelling',
    ],
    highlights: [
      'Synthesizes complex Sanskrit & Puranic deity narratives with intuitive digital exploration',
      'Live deployed web experience exploring astrological houses, grahas, and sacred archetypes',
      'Zero-clutter atmospheric interface balancing cultural reverence with modern responsiveness',
    ],
  },
  {
    id: 'qubrix',
    index: '03',
    title: 'Qubrix Turing Club 2K26 Hackathon',
    subtitle: 'Official College Technical Hackathon Platform & Track Portal',
    category: 'Full-Stack Platforms',
    stack: ['React', 'Tailwind CSS', 'Event Architecture', 'Responsive UI'],
    summary:
      'Designed and shipped the official hackathon portal for the college Turing Club 2K26 competition—delivering problem statement tracks, event timelines, team onboarding clarity, and high-energy visual direction.',
    kpi: '2K26',
    kpiLabel: 'official college hackathon portal',
    accent: '#4a638d',
    year: '2026',
    liveUrl: 'https://qubrix-turing-club-2k26-hackathon.ai.studio/',
    liveBadge: 'Live Portal · Turing Club',
    architecture: [
      'High-contrast technical landing experience built for student builders, mentors, and judges',
      'Modular challenge tracks, round schedules, and rules breakdown for zero-friction onboarding',
      'Mobile-first viewport optimization tested under campus network conditions',
    ],
    highlights: [
      'Centralized digital hub for 2K26 college hackathon tracks and participant communication',
      'Live production deployment welcoming multi-team technical registrations',
      'Rapid iteration from concept to live event launch alongside academic studies',
    ],
  },
  {
    id: 'public-assembly',
    index: '04',
    title: 'Public Assembly Civic Governance',
    subtitle: 'Real-Time Municipal Issue Resolution Mesh',
    category: 'Systems & Security',
    stack: ['MERN', 'Next.js', 'WebSockets', 'PostgreSQL', 'Nginx'],
    summary:
      'Integrated multiplexed WebSocket messaging and tuned PostgreSQL pipelines for real-time community issue tracking, cutting end-to-end latency by 40% behind sub-100ms Nginx reverse proxy configuration.',
    kpi: '−40%',
    kpiLabel: 'end-to-end latency reduction',
    accent: '#4a638d',
    year: '2026',
    architecture: [
      'Event-driven WebSocket channels synchronizing live civic issue reports and status resolutions',
      'Indexed PostgreSQL relational schema eliminating N+1 community feed bottlenecks',
      'Sub-100ms Nginx reverse proxy tuning with keep-alive pooling and compression',
    ],
    highlights: [
      'Reduced real-time state propagation latency by 40% under concurrent municipal traffic',
      'Server-rendered Next.js pages ensure rapid initial paint on constrained mobile networks',
      'Structured civic triage routing citizen reports directly to accountable local teams',
    ],
  },
  {
    id: 'aura',
    index: '05',
    title: 'AURA 3D E-Commerce',
    subtitle: 'Interactive Spatial Retail & Microservice Storefront',
    category: '3D & Frontend',
    stack: ['React', 'Three.js', 'AWS S3', 'AWS EC2', 'Redis', 'Node.js'],
    summary:
      'Engineered real-time 3D product renderers via Three.js paired with progressive AWS S3 asset delivery, Redis query caching to cut storefront page loads by 35%, and decoupled AWS EC2 microservices.',
    kpi: '−35%',
    kpiLabel: 'page load time improvement',
    accent: '#e29b3b',
    year: '2026',
    architecture: [
      'Custom Three.js PBR material viewer with smooth damped orbital camera controls',
      'AWS S3 media delivery pipeline backed by Redis caching for catalog and metadata reads',
      'Containerized AWS EC2 Node.js microservices isolating storefront, media, and cart traffic',
    ],
    highlights: [
      'Cut storefront page load times by 35% through Redis cache hits and progressive mesh streaming',
      'Interactive 360-degree lighting and material inspection built for buyer conversion clarity',
      'Adaptive device-pixel scaling preserving smooth interaction across laptop and mobile GPUs',
    ],
  },
  {
    id: 'cosmos',
    index: '06',
    title: 'COSMOS Astronomy Platform',
    subtitle: 'Live Celestial Telemetry & Orbital WebGL Canvas',
    category: '3D & Frontend',
    stack: ['React', 'Three.js', 'REST APIs', 'JavaScript ES6+'],
    summary:
      'Constructed an interactive celestial web platform integrating live astronomical REST APIs and optimized GPU canvas rendering routines to sustain locked 60 FPS frame pacing.',
    kpi: '60 FPS',
    kpiLabel: 'sustained WebGL frame pacing',
    accent: '#758fb8',
    year: '2026',
    architecture: [
      'InstancedBufferGeometry starfield and orbital trails capping GPU draw calls under load',
      'Normalized REST telemetry adapter hydrating live planetary positions and orbital metadata',
      'Smooth camera flight interpolation between celestial targets without frame hitches',
    ],
    highlights: [
      'Maintained uninterrupted 60 FPS GPU rendering across desktop and laptop hardware',
      'Mapped live astronomical REST telemetry coordinates cleanly into interactive 3D world space',
      'Minimalist cinema HUD keeping full viewport focus on orbital geometry',
    ],
  },
  {
    id: 'velocity',
    index: '07',
    title: 'VELOCITY Mentorship Ecosystem',
    subtitle: 'Synchronized Cohort & Growth Matching Platform',
    category: 'Full-Stack Platforms',
    stack: ['MERN Stack', 'Redux Toolkit', 'Node.js', 'MongoDB'],
    summary:
      'Built a collaborative matching platform streamlining mentor-mentee discovery and review workflows by 50%, backed by normalized Redux Toolkit stores for real-time dashboard synchronization.',
    kpi: '50%',
    kpiLabel: 'faster mentor-mentee workflows',
    accent: '#c94c2e',
    year: '2026',
    architecture: [
      'Normalized Redux Toolkit state slices eliminating redundant dashboard API round-trips',
      'Node.js & Express API powering availability matching, cohort pairing, and session scheduling',
      'Indexed MongoDB collections engineered for instant mentor filtering and progress queries',
    ],
    highlights: [
      'Accelerated end-to-end mentor-mentee coordination and milestone tracking workflows by 50%',
      'Predictable optimistic UI updates keeping multi-panel dashboards instantaneously responsive',
      'Structured session goals turning unstructured check-ins into measurable cohort growth',
    ],
  },
  {
    id: 'github-archive',
    index: '08',
    title: '10+ Systems & Experiments on GitHub',
    subtitle: 'Open-Source Builds, Security Tooling & Prototypes',
    category: 'Full-Stack Platforms',
    stack: ['TypeScript', 'Python', 'Docker', 'AWS'],
    summary:
      'Complete engineering archive spanning security scanners, ML inference wrappers, WebGL experiments, and high-throughput backend architectures.',
    kpi: '10+',
    kpiLabel: 'public repositories shipped',
    accent: '#4a638d',
    year: '2024–2026',
    href: 'https://github.com/Krishi-Navale',
    liveUrl: 'https://github.com/Krishi-Navale',
    liveBadge: 'GitHub Profile',
    architecture: [
      'Modular TypeScript and Python codebases documented for rapid developer onboarding',
      'Containerized Docker Compose configurations paired with automated GitHub Actions workflows',
    ],
    highlights: [
      'Continuous shipping cadence uniting Computer Science & Design fundamentals with production craft',
      'Full commit histories, architecture notes, and source code available on GitHub',
    ],
  },
];

export const ARCHITECTURE_BLUEPRINTS: ArchitectureBlueprint[] = [
  {
    id: 'fip',
    projectTitle: 'F.I.P. Forensic Platform',
    tagline: 'Cryptographic custody ingest & multi-level verification pipeline',
    nodes: [
      {
        id: 'client',
        label: 'Investigator UI',
        layer: 'React + WebCrypto',
        latency: '12 ms hash',
        detail: 'Computes initial SHA-256 fingerprint inside browser before upload leaves the terminal.',
      },
      {
        id: 'gateway',
        label: 'Nginx + Auth Gate',
        layer: 'TLS + JWT / MFA',
        latency: '9 ms verify',
        detail: 'Enforces bearer token validation and role-clearance inspection prior to API dispatch.',
      },
      {
        id: 'api',
        label: 'Forensic Service',
        layer: 'Node.js / Express',
        latency: '18 ms chain',
        detail: 'Re-hashes payload, validates previous block link, and runs anomaly detection heuristics.',
      },
      {
        id: 'db',
        label: 'Immutable Custody Store',
        layer: 'MongoDB RBAC',
        latency: '11 ms write',
        detail: 'Role-isolated collections persist append-only custody logs with tamper alerts.',
      },
    ],
  },
  {
    id: 'public-assembly',
    projectTitle: 'Public Assembly Mesh',
    tagline: 'Real-time WebSocket municipal triage (−40% end-to-end latency)',
    nodes: [
      {
        id: 'client',
        label: 'Citizen Client',
        layer: 'Next.js SSR',
        latency: '45 ms FCP',
        detail: 'Server-rendered mobile-first feed hydrates live municipal WebSocket rooms.',
      },
      {
        id: 'nginx',
        label: 'Nginx Proxy',
        layer: 'Sub-100ms Tuning',
        latency: '8 ms hop',
        detail: 'Keep-alive pooling & upgrade headers route multiplexed WebSocket upgrades cleanly.',
      },
      {
        id: 'ws',
        label: 'Realtime Hub',
        layer: 'Node + Redis Pub/Sub',
        latency: '14 ms fanout',
        detail: 'Broadcasts regional ticket updates while invalidating cached district counters.',
      },
      {
        id: 'pg',
        label: 'Relational Core',
        layer: 'Indexed PostgreSQL',
        latency: '19 ms query',
        detail: 'Composite indexing eliminates N+1 lookups across high-traffic community threads.',
      },
    ],
  },
  {
    id: 'aura',
    projectTitle: 'AURA 3D E-Commerce',
    tagline: 'Spatial WebGL commerce backed by S3 streaming & Redis cache (−35% load)',
    nodes: [
      {
        id: 'webgl',
        label: 'Three.js Viewport',
        layer: 'PBR + Instancing',
        latency: '60 FPS lock',
        detail: 'Progressive mesh hydration and damped camera controls for instant 360° inspection.',
      },
      {
        id: 's3',
        label: 'Asset Origin',
        layer: 'AWS S3 Edge',
        latency: '22 ms stream',
        detail: 'Compressed textures and environment maps stream on demand without blocking first paint.',
      },
      {
        id: 'redis',
        label: 'Redis Layer',
        layer: 'In-Memory HIT',
        latency: '4 ms read',
        detail: 'Serves catalog specs, inventory counts, and pricing variations directly from RAM.',
      },
      {
        id: 'ec2',
        label: 'EC2 Microservices',
        layer: 'Dockerized Node.js',
        latency: '24 ms commit',
        detail: 'Isolated storefront and checkout containers behind automated CI/CD releases.',
      },
    ],
  },
];

export const SECURITY_DEFENSES: SecurityDefenseItem[] = [
  {
    id: 'access',
    vector: 'Privilege Escalation',
    owaspRef: 'OWASP A01 · Broken Access Control',
    defense: 'Strict RBAC + Route Middleware',
    mechanism: 'Granular role claims verified at every Express & MongoDB boundary before data access.',
    proof: 'Deployed in F.I.P. Forensic Platform & EWB Cybersecurity audits',
  },
  {
    id: 'tamper',
    vector: 'Evidence & Record Tampering',
    owaspRef: 'OWASP A08 · Integrity Failures',
    defense: 'Deterministic SHA-256 Chain',
    mechanism: 'Paired client-server SHA-256 digests flag any bit flip across custody transfers.',
    proof: 'Zero unverified mutations permitted in F.I.P. case ledger',
  },
  {
    id: 'auth',
    vector: 'Session Hijacking & Brute Force',
    owaspRef: 'OWASP A07 · Auth Failures',
    defense: 'OAuth2 + Short-Lived JWT + MFA',
    mechanism: 'Multi-factor checks and rotating signed JWT middleware protect privileged endpoints.',
    proof: 'Engineered across KODbud & EWB Edu Tech production APIs',
  },
  {
    id: 'cicd',
    vector: 'Vulnerable Packages & Leaks',
    owaspRef: 'OWASP A06 · Outdated Components',
    defense: 'GitHub Actions Automated Scans',
    mechanism: 'Pre-merge CI/CD gates block unpatched dependencies before Docker AWS/GCP deploys.',
    proof: 'Automated into EWB Cybersecurity & Maincraft pipelines',
  },
];

export const DEEP_DIVE_ARTICLES: DeepDiveArticle[] = [
  {
    id: 'redis-latency',
    tag: 'Distributed Systems',
    readTime: '3 min brief',
    title: 'Cutting API Latency Below 50ms with Redis + PostgreSQL',
    lead: 'Replacing hot relational traversals with deterministic write-through invalidation across Node.js services.',
    takeaways: [
      'Indexed read-heavy PostgreSQL joins first so cold misses stayed under 45ms before introducing Redis.',
      'Scoped Redis TTLs + event-driven key busting eliminated stale community and catalog reads.',
      'Keep-alive tuning in Nginx shaved TLS handshake overhead under burst load.',
    ],
  },
  {
    id: 'sha256-custody',
    tag: 'Applied Cryptography',
    readTime: '4 min brief',
    title: 'Deterministic SHA-256 Custody Chains for Digital Forensics',
    lead: 'How F.I.P. guarantees tamper-evident evidence handoffs without blockchain gas latency.',
    takeaways: [
      'Hashes raw artifact bytes + actor ID + monotonic timestamp on both client and Express ingest.',
      'Links each transfer digest to its parent hash inside role-restricted MongoDB audit collections.',
      'Detects anomalous sequence gaps automatically in real-time investigator dashboards.',
    ],
  },
  {
    id: 'threejs-60fps',
    tag: 'Graphics & WebGL',
    readTime: '3 min brief',
    title: 'Keeping Three.js Locked at 60 FPS Across Real Hardware',
    lead: 'Practical draw-call budgets, pixel-ratio caps, and progressive S3 streaming from AURA & COSMOS.',
    takeaways: [
      'Batched celestial particles via InstancedBufferGeometry, collapsing 1,000+ meshes to 12 draw calls.',
      'Capped devicePixelRatio at 2x to prevent retina fragment-shader stalls on ultraportables.',
      'Streamed 3D product textures asynchronously after main-thread hydration.',
    ],
  },
];

export const PERFORMANCE_BENCHMARKS = [
  {
    id: 'public-assembly',
    system: 'Public Assembly',
    metric: 'Real-Time State Latency',
    beforeLabel: '148 ms cold DB',
    afterLabel: '88 ms → −40% faster',
    improvementPct: 40,
    stack: 'WebSockets · Nginx · PostgreSQL',
  },
  {
    id: 'aura-3d',
    system: 'AURA 3D Storefront',
    metric: 'Interactive Load Time',
    beforeLabel: '2.1 s uncached',
    afterLabel: '1.36 s → −35% faster',
    improvementPct: 35,
    stack: 'Redis · AWS S3 · Three.js',
  },
  {
    id: 'kodbud-mern',
    system: 'KODbud MERN Suite',
    metric: 'Module Response Speed',
    beforeLabel: '320 ms origin',
    afterLabel: '240 ms → −25% faster',
    improvementPct: 25,
    stack: 'Mongoose · EC2 · Nginx',
  },
  {
    id: 'maincraft-api',
    system: 'Maincraft Services',
    metric: 'Cached API p95',
    beforeLabel: '124 ms unindexed',
    afterLabel: '<50 ms p95 HIT',
    improvementPct: 60,
    stack: 'Redis + PostgreSQL + Docker',
  },
];

export const SERVICE_SCOPES: ServiceScopeItem[] = [
  {
    id: 'arch',
    title: 'Full-Stack Solution Architecture',
    cadence: 'MERN · Next.js · PostgreSQL · Redis',
    summary:
      'End-to-end production platforms engineered for sub-50ms responsiveness, clean state machines, and scalable cloud deployment.',
    deliverables: [
      'System topology & database indexing',
      'Dockerized AWS / GCP microservices',
      'Automated GitHub Actions CI/CD',
    ],
  },
  {
    id: 'security',
    title: 'Security Audits & Hardening',
    cadence: 'OWASP Top 10 · RBAC/MFA · SHA-256',
    summary:
      'Zero-trust backend fortification identifying injection, access-control, and cryptographic custody gaps before shipping.',
    deliverables: [
      'OWASP Top 10 remediation audit',
      'JWT / OAuth2 + RBAC middleware',
      'CI/CD automated security scanners',
    ],
  },
  {
    id: 'webgl',
    title: 'Interactive 3D & Creative Frontend',
    cadence: 'Three.js · GSAP · 60 FPS React',
    summary:
      'Awwwards-grade interactive interfaces blending bespoke motion choreography with real-time 3D product & data experiences.',
    deliverables: [
      'Scroll-choreographed storytelling',
      '60 FPS instanced Three.js canvases',
      'Accessible, responsive design systems',
    ],
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'kodbud',
    company: 'KODbud Company',
    location: 'Remote',
    period: '09/2026 – 10/2026',
    role: 'Web Developer & Solution Engineer Intern',
    focus: 'Production MERN modules, JWT REST APIs & AWS EC2 architecture',
    stack: ['MongoDB', 'Mongoose', 'Node.js', 'Express.js', 'JWT', 'Nginx', 'Docker', 'AWS EC2'],
    outcomes: [
      'Engineered production-grade MERN modules backed by MongoDB & Mongoose schemas, reducing load times by 25%.',
      'Architected secure RESTful APIs with Node.js, Express, and JWT middleware, managing database query workflows across Git pipelines.',
      'Deployed containerized microservices behind Nginx reverse proxies on AWS EC2 instances for low-latency client access.',
    ],
  },
  {
    id: 'ewb-aiml',
    company: 'EWB Edu Tech Pvt. Ltd.',
    location: 'Remote',
    period: '08/2026 – 10/2026',
    role: 'AI & Machine Learning Engineering Intern',
    focus: 'Python/NumPy/Pandas predictive models wired to real-time interfaces',
    stack: ['Python', 'NumPy', 'Pandas', 'REST APIs', 'Feature Engineering'],
    outcomes: [
      'Developed machine learning data models using Python, NumPy, and Pandas, achieving an 88%+ accuracy rate on predictions.',
      'Integrated trained AI/ML inference endpoints into full-stack application frontends for real-time automated data rendering.',
      'Optimized feature engineering pipelines and data normalization scripts, accelerating dataset preprocessing times by 30%.',
    ],
  },
  {
    id: 'ewb-sec',
    company: 'EWB Edu Tech Pvt. Ltd.',
    location: 'Remote',
    period: '06/2026 – 08/2026',
    role: 'Cybersecurity Engineering Intern',
    focus: 'OWASP Top 10 audits, RBAC/MFA fortification & CI/CD security gates',
    stack: ['OWASP Top 10', 'RBAC', 'MFA', 'OAuth2/JWT', 'GitHub Actions'],
    outcomes: [
      'Executed vulnerability assessments and secure code audits across web applications, mitigating OWASP Top 10 security risks.',
      'Implemented role-based access control (RBAC), multi-factor authentication (MFA), and dynamic token verification to fortify endpoints.',
      'Automated security scanning tools in GitHub Actions CI/CD workflows to prevent unauthorized access prior to production releases.',
    ],
  },
  {
    id: 'maincraft',
    company: 'Maincraft Company',
    location: 'Remote',
    period: '02/2026 – 03/2026',
    role: 'MERN Stack Developer Intern',
    focus: 'High-concurrency Node.js services, Redis + PostgreSQL & Cloud CI/CD',
    stack: ['Node.js', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'GCP', 'GitHub Actions'],
    outcomes: [
      'Built high-concurrency Node.js backend services and optimized MongoDB aggregation pipelines, improving retrieval speed by 30%.',
      'Configured Redis caching strategies alongside PostgreSQL relational databases, handling API responses with <50ms latency.',
      'Automated containerized deployment workflows utilizing Docker and GitHub Actions CI/CD to AWS and GCP infrastructure.',
    ],
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    date: 'Aug 2023',
    title: 'Began B.E. in Computer Science & Design',
    description:
      'A.G.M. Rural College of Engineering & Technology, Varur, Hubli — uniting human-centered design with systems engineering (CGPA 8.3/10).',
  },
  {
    date: 'Feb – Mar 2026',
    title: 'MERN Stack Developer Intern · Maincraft Company',
    description:
      'High-concurrency Node.js services, MongoDB aggregation optimization (+30% retrieval speed), Redis + PostgreSQL sub-50ms caching, Docker on AWS & GCP.',
  },
  {
    date: 'Jun – Aug 2026',
    title: 'Cybersecurity Engineering Intern · EWB Edu Tech Pvt. Ltd.',
    description:
      'OWASP Top 10 vulnerability assessments, RBAC + MFA endpoint fortification, and automated security gates in GitHub Actions CI/CD.',
  },
  {
    date: 'Aug – Oct 2026',
    title: 'AI & Machine Learning Engineering Intern · EWB Edu Tech Pvt. Ltd.',
    description:
      'Python, NumPy & Pandas models reaching 88%+ accuracy and 30% faster preprocessing wired directly into full-stack interfaces.',
  },
  {
    date: 'Sep – Oct 2026',
    title: 'Web Developer & Solution Engineer Intern · KODbud Company',
    description:
      'Production MERN shipping (−25% load times), JWT REST APIs, and Nginx-fronted containerized microservices on AWS EC2.',
  },
  {
    date: '2026',
    title: 'Selected at Deshpande Startups · Next Chat AI',
    description:
      'Built and pitched Next Chat AI with the team, earning official selection at the Deshpande Foundation startup incubation roundtable in Hubli.',
  },
  {
    date: '2025 – 2026',
    title: 'UI/UX Seminar & Machine Learning Class Instructor',
    description:
      'Taught Confusion Matrix & predictive AI evaluation metrics on the chalkboard and mentored junior engineering cohorts on Figma UI/UX portfolio architecture.',
  },
  {
    date: 'Jun 2027',
    title: 'B.E. Graduation Cohort',
    description:
      'Bachelor of Engineering in Computer Science & Design · A.G.M. Rural College of Engineering & Technology, Hubli.',
  },
];

export const VENTURES_AND_TEACHING: TeachingVentureRecord[] = [
  {
    id: 'deshpande-next-chat-ai',
    index: '01',
    kind: 'Startup Incubation · Project Selection',
    venue: 'Deshpande Startups · Deshpande Foundation, Hubli',
    title: 'Next Chat AI — Selected Venture Roundtable',
    subtitle: 'Built & pitched conversational AI product selected by Deshpande Foundation mentors',
    description:
      'Co-built and presented Next Chat AI alongside our engineering team at Deshpande Startups. Selected by the Deshpande Foundation cohort, where we led live roundtable product architecture and go-to-market validation sessions.',
    outcomes: [
      'Selected project at Deshpande Foundation Hubli incubation roundtable',
      'End-to-end conversational AI architecture & team product defense',
      'Validated latency, user retention loops & deployment economics with mentors',
    ],
    images: [
      {
        src: '/assets/aistudio/image_c3d045fc.png',
        caption: 'Team roundtable discussion at Deshpande Startups after Next Chat AI selection',
        objectPos: 'object-center',
      },
    ],
  },
  {
    id: 'matrix-classroom',
    index: '02',
    kind: 'Technical Classroom Lecture · 3-Frame Sequence',
    venue: 'Computer Science & Design Department',
    title: 'Teaching Confusion Matrix & Classification Logic',
    subtitle: 'Breaking down TP, FP, FN, TN evaluation intuition live at the chalkboard',
    description:
      'Took classroom sessions teaching students how predictive machine learning models are audited in production—walking step-by-step from intuition to the 2×2 Confusion Matrix grid (True Positive, False Negative, False Positive, True Negative) using real-world classification examples.',
    outcomes: [
      'Taught full-class breakdown of Precision, Recall & Accuracy trade-offs',
      'Mapped real fruit/model classification datasets directly onto 2×2 matrix quadrants',
      'Connected foundational ML theory to real Python, NumPy & Pandas pipelines',
    ],
    images: [
      {
        src: '/assets/aistudio/image_fbcd24dd.png',
        caption: 'Frame 01 · Introducing the predictive classification problem to the class',
        objectPos: 'object-[55%_15%]',
      },
      {
        src: '/assets/aistudio/image_f5a846e3.png',
        caption: 'Frame 02 · Drawing the 2×2 Confusion Matrix (TP / FN / FP / TN) on the chalkboard',
        objectPos: 'object-[42%_18%]',
      },
      {
        src: '/assets/aistudio/image_113c741e.png',
        caption: 'Frame 03 · Interactive Q&A tracing False Positives & real evaluation edge cases',
        objectPos: 'object-[46%_18%]',
      },
    ],
  },
  {
    id: 'uiux-junior-seminar',
    index: '03',
    kind: 'UI/UX Design Seminar · Junior Mentorship',
    venue: 'Campus Design Workshop & Figma Lab',
    title: 'UI/UX Systems & Portfolio Architecture for Juniors',
    subtitle: 'Mentoring junior students on layout hierarchy, case study framing & Figma discipline',
    description:
      'Led a hands-on UI/UX seminar guiding junior students through building structured product design portfolios in Figma—covering narrative flow (Cover, Expertise, About, Case Studies, Process Synthesis), grid geometry, and turning static wireframes into interactive code.',
    outcomes: [
      'Live Figma walkthrough structuring Expertise, Process & Case Study frames',
      'Taught visual hierarchy, typography scale, spacing systems & scannable storytelling',
      'Coached juniors on bridging UI/UX design tokens into production React & CSS',
    ],
    images: [
      {
        src: '/assets/aistudio/image_fade3b41.png',
        caption: 'Live Figma artboard structure used during the junior UI/UX portfolio seminar',
        objectPos: 'object-top',
      },
    ],
  },
];

export const STATS_METRICS: StatMetric[] = [
  { value: 88, suffix: '%+', label: 'ML prediction accuracy', context: 'Python · NumPy · Pandas' },
  { value: 50, prefix: '<', suffix: 'ms', label: 'API response latency', context: 'Redis + PostgreSQL cache' },
  { value: 40, suffix: '%', label: 'latency reduction', context: 'Public Assembly WebSockets' },
  { value: 35, suffix: '%', label: 'faster storefront loads', context: 'AURA 3D S3 & Redis' },
  { value: 30, suffix: '%', label: 'faster data pipelines', context: 'MongoDB & ML preprocessing' },
  { value: 25, suffix: '%', label: 'load time reduction', context: 'KODbud MERN production' },
  { value: 60, suffix: ' fps', label: 'sustained 3D rendering', context: 'COSMOS WebGL viewport' },
  { value: 8.3, decimals: 1, suffix: '/10', label: 'academic CGPA', context: 'Computer Science & Design' },
];

export const TOOLKIT_CATEGORIES: ToolkitCategory[] = [
  {
    id: 'core',
    title: 'Languages & Core',
    items: [
      'JavaScript (ES6+)',
      'TypeScript',
      'Python',
      'HTML5 & CSS3',
      'SQL',
      'C++',
      'Data Structures & Algorithms',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & Frameworks',
    items: [
      'React.js',
      'Next.js',
      'Redux Toolkit',
      'Tailwind CSS',
      'Three.js',
      'RESTful APIs',
      'WebSockets',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    items: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'PostgreSQL',
      'Redis Caching',
      'Microservices Architecture',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud, DevOps & Security',
    items: [
      'Docker',
      'Git / GitHub',
      'GitHub Actions (CI/CD)',
      'AWS (EC2, S3)',
      'Nginx',
      'OAuth2 / JWT',
      'SHA-256 Cryptography',
      'OWASP Audit',
    ],
  },
];

export const RESUME_SKILL_GROUPS: ResumeSkillGroup[] = [
  {
    id: 'languages',
    category: 'Languages & Core',
    items: [
      'JavaScript (ES6+)',
      'TypeScript',
      'Python',
      'HTML5',
      'CSS3',
      'SQL',
      'C++',
      'Data Structures & Algorithms',
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend & Frameworks',
    items: ['React.js', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'Three.js', 'RESTful APIs', 'WebSockets'],
  },
  {
    id: 'backend',
    category: 'Backend & Databases',
    items: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'PostgreSQL', 'Redis Caching', 'Microservices Architecture'],
  },
  {
    id: 'cloud-security',
    category: 'Cloud, DevOps & Security',
    items: [
      'Docker',
      'Git/GitHub',
      'GitHub Actions (CI/CD)',
      'AWS (EC2, S3)',
      'Nginx',
      'OAuth2/JWT',
      'Cryptography (SHA-256)',
      'OWASP Audit',
    ],
  },
];

export const EDUCATION_RECORD: EducationRecord = {
  degree: 'Bachelor of Engineering (B.E.) in Computer Science & Design',
  period: '08/2023 – 06/2027',
  institution: 'A.G.M. Rural College of Engineering & Technology',
  location: 'Varur, Hubli, Karnataka, India',
  cgpa: '8.3 / 10',
  coursework: [
    'Data Structures & Algorithms',
    'Database Management Systems (SQL & NoSQL)',
    'Computer Networks & Distributed Systems',
    'Human-Centered Interaction & Visual Design',
    'Cryptography, Web Security & Cloud Computing',
    'Applied Machine Learning & Statistical Modeling',
  ],
  pillars: [
    'Bridges visual interface architecture with low-latency distributed backend design',
    'Four consecutive remote engineering internships completed alongside full-time B.E. studies',
    '10+ open-source full-stack, security, AI, and WebGL builds maintained on GitHub',
  ],
};

export const RECOMMENDATIONS: RecommendationRecord[] = [
  {
    id: 'rec-kodbud',
    source: 'KODbud Engineering Leadership',
    role: 'Web Developer & Solution Engineer Internship',
    quote:
      'Formal letter of recommendation awarded for technical excellence across full-stack MERN delivery, JWT API security, and containerized AWS EC2 architecture.',
  },
  {
    id: 'rec-maincraft',
    source: 'Maincraft Engineering Leadership',
    role: 'MERN Stack Developer Internship',
    quote:
      'Formal letter of recommendation recognizing solution architecture leadership, MongoDB pipeline optimization, and sub-50ms Redis + PostgreSQL backend engineering.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-aiml',
    kind: 'Internship Certificate',
    title: 'AI & Machine Learning',
    issuer: 'EWB Edu Tech Pvt. Ltd.',
    year: '2026',
    detail: '88%+ prediction accuracy Python/Pandas models & 30% faster preprocessing pipelines.',
  },
  {
    id: 'cert-sec',
    kind: 'Internship Certificate',
    title: 'Cybersecurity Engineering',
    issuer: 'EWB Edu Tech Pvt. Ltd.',
    year: '2026',
    detail: 'OWASP Top 10 vulnerability audits, RBAC/MFA controls & GitHub Actions security scanning.',
  },
  {
    id: 'cert-mern',
    kind: 'Engineering Certification',
    title: 'MERN Stack Engineering',
    issuer: 'Maincraft Company',
    year: '2026',
    detail: 'Sub-50ms Redis + PostgreSQL services & automated Docker AWS/GCP deploys.',
  },
  {
    id: 'cert-web',
    kind: 'Solution Certification',
    title: 'Web Development',
    issuer: 'KODbud Company',
    year: '2026',
    detail: '25% faster production MERN modules behind Nginx reverse proxies on AWS EC2.',
  },
  {
    id: 'cert-deloitte',
    kind: 'Job Simulation Certification',
    title: 'Data Analytics',
    issuer: 'Deloitte × Forage',
    year: '2026',
    detail: 'Applied forensic telemetry classification & executive metric synthesis.',
  },
];

export const MARQUEE_ROW_1 = [
  'React',
  'Next.js',
  'TypeScript',
  'Three.js',
  'GLSL Shaders',
  'Node.js',
  'MongoDB',
  'PostgreSQL',
  'Redis',
  'Docker',
  'AWS',
  'Python',
  'OWASP',
];

export const MARQUEE_ROW_2 = [
  'WebSockets',
  'GSAP ScrollTrigger',
  'Redux Toolkit',
  'Tailwind CSS',
  'Nginx',
  'GitHub Actions',
  'OAuth2 / JWT',
  'SHA-256',
  'Microservices',
  'C++',
];
