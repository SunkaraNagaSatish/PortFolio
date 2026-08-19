export const contact = {
  email: 'nagsatish7893@gmail.com',
  phone: '+917893605524',
  phoneDisplay: '+91 78936 05524',
  linkedin: 'https://www.linkedin.com/in/naga-satish-sunkara-226073247',
  github: 'https://github.com/naga-satish-sunkara',
};

export const heroWords = [
  'I',
  'build',
  'the',
  'layer',
  'between',
  'an',
  '@LLM@',
  'and',
  'a',
  'person.',
];

export const highlights = [
  '🎙️ Real-time voice AI with barge-in interrupts',
  '🧠 End-to-end RAG pipelines — ChromaDB + Postgres',
  '📈 40% SEO · 50% faster builds · 35% more engagement',
  '🏢 Shipped for enterprise clients — Motherson Group',
];

export const tickerStack = [
  'React.js',
  'Next.js',
  'TypeScript',
  'FastAPI',
  'RAG',
  'ElevenLabs API',
  'Azure Speech SDK',
  'ChromaDB',
  'Docker',
  'Okta SSO',
  'WebSockets',
  'Gemini Live API',
];

export const components = [
  {
    name: 'Frontend',
    tags: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Ant Design', 'Material UI'],
  },
  {
    name: 'State & Data',
    tags: ['Redux', 'Redux Saga', 'RTK Query', 'TanStack Query', 'Context API'],
  },
  {
    name: 'Backend & APIs',
    tags: ['FastAPI', 'Python', 'REST APIs', 'WebSockets', 'API Gateway'],
  },
  {
    name: 'AI & Voice',
    tags: [
      'ElevenLabs API',
      'Azure Speech SDK',
      'Gemini Live API',
      'OpenAI API',
      'RAG',
      'Prompt Engineering',
    ],
  },
  {
    name: 'Data & Cloud',
    tags: ['PostgreSQL', 'ChromaDB', 'Azure Static Web Apps', 'Azure DevOps', 'Docker', 'Nginx'],
  },
  {
    name: 'Auth, Test & Tools',
    tags: ['Okta SSO (PKCE)', 'Git / GitHub', 'Jira', 'Jest', 'React Testing Library', 'Figma'],
  },
  {
    name: 'Performance & Optimization',
    tags: [
      'Next.js SSR',
      'Lazy Loading',
      'Code Splitting',
      'Image Compression',
      'Virtual DOM Tuning',
      'Debouncing',
      'Bundle Caching',
      'CI/CD Pipelines',
    ],
  },
];

export const genaiCards = [
  {
    icon: '🔎',
    title: 'RAG & Retrieval',
    items: [
      'Permission-aware retrieval pipelines on ChromaDB (vector store) + PostgreSQL',
      'Context building and chunking for grounded, low-hallucination answers',
      'Intelligent document retrieval for an internal patent-search assistant',
    ],
  },
  {
    icon: '🎙️',
    title: 'Voice & Real-Time AI',
    items: [
      'Real-time voice interviews over ElevenLabs WebSocket API + Azure Speech SDK',
      'Barge-in / interrupt handling so users can speak over the AI mid-sentence',
      'Real-time AI avatar with lip-sync and gestures streamed over WebSockets',
    ],
  },
  {
    icon: '🧩',
    title: 'LLM Orchestration & Fine-Tuning',
    items: [
      'Prompt engineering and multi-step LLM orchestration across OpenAI & Gemini Live API',
      'Fine-tuned LLMs for domain-specific tutoring and educational content',
      'Adaptive engine: lesson planning, quiz generation, difficulty scaling',
    ],
  },
  {
    icon: '📊',
    title: 'AI Cost & Infra',
    items: [
      'Live dashboards tracking per-company AI token consumption and spend',
      'Dockerized multi-container stacks behind Nginx with load balancing',
      'CI/CD pipelines for automated testing, building, and deployment',
    ],
  },
];

export const deployLog = [
  {
    active: true,
    tag: 'active',
    tagLabel: 'ACTIVE',
    meta: '2025 — Present · Personal R&D',
    title: 'AI Learning Platform',
    items: [
      'Real-time AI avatar with lip-sync and gestures over WebSocket streaming',
      'Permission-aware RAG pipeline on ChromaDB + PostgreSQL',
      'Fine-tuned LLMs for domain tutoring, containerized behind Docker + Nginx with CI/CD',
    ],
  },
  {
    tag: 'deploy',
    tagLabel: 'DEPLOY',
    meta: 'Oct 2025 — Present · iQode, Client: Motherson Group',
    title: 'TalentAI & KIP Bot',
    items: [
      'Built barge-in voice interviews (ElevenLabs + Azure Speech SDK) in English, Hindi & Japanese',
      'Shipped CV Ranker, RBAC, and a live per-company AI cost dashboard',
      "Owned KIP Bot's frontend end to end — Okta SSO, RTK Query, patent admin panel",
    ],
  },
  {
    tag: 'deploy',
    tagLabel: 'DEPLOY',
    meta: 'Sep — Oct 2025 · Syntec Solutions',
    title: 'Sureforce',
    items: [
      'Resolved UI bugs and revamped screens on a live production dashboard',
      'Tested APIs to keep frontend/backend integration reliable',
    ],
  },
  {
    tag: 'deploy',
    tagLabel: 'DEPLOY',
    meta: 'Jul 2022 — Jul 2025 · Captelex Software Technologies',
    title: 'Portfolio & Blog Platform, AI Form Builder',
    items: [
      'Built a Next.js SSR platform — 40% SEO lift, 30% more engagement, 25% faster retrieval',
      'Shipped an OpenAI-powered form builder — 50% faster form creation, 45% faster interactions',
    ],
  },
  {
    tag: 'milestone',
    tagLabel: 'MILESTONE',
    meta: 'Jan — Jun 2022 · Captelex, Frontend Intern',
    title: 'First shipped code',
    items: [
      'Scalable e-commerce UI — 40% better search efficiency, 15% more mobile conversions',
      'Cut UI bugs 90% through focused debugging and testing. Where it started.',
    ],
  },
];

export const deployments = [
  {
    id: 'dc1',
    title: 'TalentAI',
    status: 'Live',
    statusVariant: 'live',
    cyan: false,
    description:
      'AI voice interviews with real-time barge-in, automated CV ranking, RBAC, and per-company cost tracking.',
    tags: ['React.js', 'ElevenLabs', 'Azure Speech SDK', 'Okta SSO'],
    details: [
      'Real-time AI voice interviews with multi-language support (English, Hindi, Japanese)',
      'Barge-in system letting candidates interrupt the AI mid-sentence',
      'CV Ranker: bulk resume upload, AI skill extraction, automated shortlisting, Excel export',
      'HR dashboard for scheduling, automated invites, and AI-generated interview feedback',
      'Role-based access control across admins, HR managers, and recruiters',
      'Live cost dashboard tracking per-company AI token consumption',
    ],
  },
  {
    id: 'dc2',
    title: 'KIP Bot',
    status: 'Live',
    statusVariant: 'live',
    cyan: true,
    description:
      "Enterprise patent-search assistant for Motherson's IP team — full frontend, admin tooling, secure auth.",
    tags: ['TypeScript', 'RTK Query', 'Framer Motion'],
    details: [
      'Full frontend architecture — responsive sidebar layout, routing, animated page transitions',
      'Okta SSO integration for secure authentication and route protection',
      'RTK Query for all API interactions, with caching and real-time updates',
      'Admin panel for training-data management (CRUD) and patent database operations',
      'CI/CD pipeline for automated deployment on Azure Static Web Apps',
    ],
  },
  {
    id: 'dc3',
    title: 'AI Learning Platform',
    status: 'In Progress',
    statusVariant: 'progress',
    cyan: false,
    description:
      'Real-time avatar, permission-aware RAG on ChromaDB + Postgres, containerized and load-balanced.',
    tags: ['Next.js', 'FastAPI', 'Gemini Live API', 'Docker'],
    details: [
      'Real-time AI avatar with lip-sync and gestures via WebSocket streaming',
      'Permission-aware RAG pipeline on ChromaDB + PostgreSQL',
      'Fine-tuned LLMs for domain-specific educational content and personalized tutoring',
      'Adaptive learning engine — lesson planner, quiz generator, difficulty scaling',
      'Recommendation system for skill-gap analysis and certifications',
      'Dockerized multi-container stack behind Nginx, load balancing + CI/CD',
    ],
  },
  {
    id: 'dc4',
    title: 'Portfolio & Blog',
    status: 'Live',
    statusVariant: 'live',
    cyan: true,
    description:
      'Next.js SSR platform with a custom editor — 40% SEO lift, 30% more engagement, 25% faster retrieval.',
    tags: ['Next.js', 'Redux Saga', 'Material UI'],
    details: [
      'Built with Next.js SSR — 40% SEO lift, 30% more engagement',
      'Custom blog editor, boosting content publishing speed 40%',
      'Redux Saga state management for faster, more reliable data retrieval',
      'Optimized asset delivery, cutting bandwidth usage 20%',
      'CI/CD pipelines automating deployments and test execution',
    ],
  },
];

export const metrics = [
  { target: 4, suffix: ' yrs', label: 'Full stack experience', spark: 'M0,40 Q30,35 50,30 T100,20 T150,12 T200,6' },
  { target: 40, suffix: '%', label: 'SEO ranking lift', spark: 'M0,38 Q25,30 50,32 T100,18 T150,20 T200,8' },
  { target: 50, suffix: '%', label: 'Faster form creation', spark: 'M0,42 Q35,28 60,26 T110,14 T160,16 T200,5' },
  { target: 35, suffix: '%', label: 'More user engagement', spark: 'M0,36 Q28,32 55,24 T105,22 T150,10 T200,7' },
];

export const badges = [
  '🎓 UI Developer Certification — Motherson Group',
  '🏆 Employee of the Month — Captelex',
  '🌐 English · Hindi · Telugu',
];

export const navLinks = [
  { href: '#components', label: 'Components' },
  { href: '#genai', label: 'GenAI' },
  { href: '#log', label: 'Deploy Log' },
  { href: '#deployments', label: 'Deployments' },
  { href: '#metrics', label: 'Metrics' },
  { href: '#contact', label: 'Contact' },
];

export const confidenceQuotes = [
  "My belief in myself isn't negotiable. It's the foundation of everything I touch.",
  "I don't wait for permission. I step in, take charge, and own the outcome.",
  "I don't compete with anyone. I am my only rival, and I raise the bar daily.",
  "Built with relentless ambition. I don't follow standards — I set them.",
  "Doubt is a luxury I don't give myself. When I set my mind to something, it gets done.",
  "Standing out isn't something I try to do — it's the natural result of who I am.",
  "Confidence isn't hoping for success — it's knowing I can command any situation.",
  "Fear of failure doesn't exist here. Every challenge is just proof of what I can master.",
  "Relentless by choice. Unstoppable by habit.",
  "I don't look for validation. My results carry all the authority I need.",
  "Architect of my own destiny. Unstoppable by design, proven by execution.",
  "I move with clarity, act with purpose, and refuse to settle for ordinary.",
  "My potential isn't up for debate. I back up every word with conviction and action.",
  "Obstacles don't stop me. They just show me how far ahead I really am.",
  "Built from discipline, driven by passion, defined by unshakeable belief.",
  "I don't follow footprints. I carve paths.",
  "Unapologetically ambitious. Unmatched in commitment.",
  "Greatness isn't luck. It's my daily standard.",
  "I don't look for easy routes. I make tough roads look effortless.",
  "Driven by an inner fire that standard expectations can't contain.",
  "I know my worth, I know my power, and I never compromise on either.",
  "Belief without action is a dream. I turn conviction into reality every single day.",
  "Obsessed with growth. Defined by results that speak louder than words.",
  "They look for blueprints. I create the benchmarks.",
];



export const bootLines = [
  'initializing session...',
  'loading components... <span class="ok">[OK]</span>',
  'connecting to AI services... <span class="ok">[OK]</span>',
  'rendering interface...',
];

