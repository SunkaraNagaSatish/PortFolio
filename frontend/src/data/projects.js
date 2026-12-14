export const deployLog = [
  {
    active: true,
    tag: 'active',
    tagLabel: 'ACTIVE',
    meta: 'Oct 2025 — Present · iQode Digital Solutions',
    title: 'AI Email Automation & Ticket Management',
    items: [
      'Full-stack: email-processing workflow via Microsoft Graph API classifying incidents & cases',
      'Built notification and SLA monitoring agents, orchestrated with Snowflake DB',
      'Semantic layer + Natural Language-to-SQL on Snowflake Cortex AI for LLM-driven retrieval',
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
    caseStudy: {
      problem:
        'Manual resume screening and first-round interviews were slow and inconsistent across a large, multi-lingual candidate pool.',
      approach: [
        'Built a real-time AI voice interview engine (ElevenLabs + Azure Speech SDK) with barge-in, so candidates can interrupt mid-sentence like a real conversation',
        'Built a CV Ranker: bulk resume upload, AI skill extraction, automated shortlisting, Excel export',
        'Added an HR dashboard for scheduling, automated invites, and AI-generated interview feedback',
        'Secured access with role-based permissions and a live per-company AI cost dashboard',
      ],
      impact: [
        'Reduced candidate screening time by over 60%',
        'Supported seamless multi-lingual interviews (English, Hindi, Japanese) across global candidate pools',
      ],
    },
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
    caseStudy: {
      problem:
        "Motherson's IP team needed fast, secure access to patent search and admin tooling, without building the frontend from scratch.",
      approach: [
        'Owned the full frontend architecture — responsive sidebar layout, routing, animated page transitions',
        'Integrated Okta SSO for secure authentication and route protection',
        'Used RTK Query for all API interactions, with caching and real-time updates',
        'Built an admin panel for training-data management (CRUD) and patent database operations',
        'Set up a CI/CD pipeline for automated deployment on Azure Static Web Apps',
      ],
      impact: ['Accelerated patent document retrieval and IP team efficiency'],
    },
  },
  {
    id: 'dc3',
    title: 'AI Email Automation & Ticket Platform',
    status: 'In Progress',
    statusVariant: 'progress',
    cyan: false,
    description:
      'Full-stack agentic platform that triages customer emails into Snowflake-backed incidents and cases.',
    tags: ['FastAPI', 'Microsoft Graph API', 'Snowflake Cortex AI', 'Agentic AI'],
    details: [
      'Email-processing workflow via Microsoft Graph API — retrieves and classifies incoming customer emails',
      'Specialized notification and SLA monitoring agents integrated with Snowflake DB',
      'Case assignment, acknowledgement emails, and notification workflows',
      'Semantic layer in Snowflake supporting LLM-driven retrieval and Natural Language-to-SQL via Snowflake Cortex AI',
      'Categorized case dashboard for internal managers and analysts',
    ],
    caseStudy: {
      problem:
        'Support emails were triaged manually across inboxes, with no structured incident/case pipeline or SLA visibility.',
      approach: [
        'Built an email-processing workflow via Microsoft Graph API that retrieves and classifies incoming customer emails',
        'Built notification and SLA monitoring agents integrated with Snowflake DB',
        'Added case assignment, acknowledgement emails, and notification workflows',
        'Built a Snowflake semantic layer supporting LLM-driven retrieval and Natural Language-to-SQL via Snowflake Cortex AI',
      ],
      impact: [
        'In progress — automating incident/case triage end-to-end, from inbox to dashboard, for internal managers and analysts',
      ],
    },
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
    caseStudy: {
      problem:
        'Needed an SEO-friendly, fast-loading blogging platform with an easy content-authoring experience.',
      approach: [
        'Built the platform with Next.js SSR for optimal SEO and fast initial page load',
        'Built a custom blog editor, boosting content publishing speed 40%',
        'Used Redux Saga for predictable, reliable data retrieval',
        'Optimized asset delivery, cutting bandwidth usage 20%',
        'Automated deployments and test execution with CI/CD pipelines',
      ],
      impact: ['40% SEO lift', '30% more user engagement', '25% faster data retrieval'],
    },
  },
];
