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
    tags: ['FastAPI', 'Python', 'REST APIs', 'WebSockets', 'API Gateway', 'Microsoft Graph API'],
  },
  {
    name: 'Generative AI & LLM',
    tags: [
      'RAG',
      'LLM Orchestration',
      'LLM Fine-Tuning',
      'Prompt Engineering',
      'Gemini Live API',
      'OpenAI API',
      'ElevenLabs API',
      'Azure Speech SDK',
    ],
  },
  {
    name: 'AI Agents & Automation',
    tags: [
      'Agentic AI',
      'Multi-Agent Workflows',
      'Incident Categorization',
      'Notification Agents',
      'SLA Monitoring Agents',
      'Natural Language-to-SQL',
    ],
  },
  {
    name: 'Databases & Data',
    tags: ['PostgreSQL', 'Snowflake DB', 'Snowflake Cortex AI', 'ChromaDB', 'Vector Databases', 'Semantic Layer'],
  },
  {
    name: 'Cloud & DevOps',
    tags: ['Azure App Service', 'Azure Static Web Apps', 'Azure DevOps', 'Docker', 'Nginx', 'Load Balancing'],
  },
  {
    name: 'Auth, Networking & Tools',
    tags: [
      'Okta SSO (PKCE)',
      'OAuth 2.0',
      'HTTP/HTTPS · DNS · TCP/IP · TLS',
      'Git / GitHub',
      'Jira',
      'Jest',
      'React Testing Library',
    ],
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
    icon: '🤖',
    title: 'Agentic AI & Automation',
    items: [
      'Specialized agents for incident categorization, notifications, and SLA monitoring',
      'Email-processing workflow via Microsoft Graph API — classifies incoming mail into incidents & cases',
      'Multi-agent orchestration integrated with Snowflake DB for data access and workflow automation',
    ],
  },
  {
    icon: '🧩',
    title: 'Semantic Layer & NL-to-SQL',
    items: [
      'Semantic layer built in Snowflake for LLM-driven structured data retrieval',
      'Natural Language-to-SQL workflows powered by Snowflake Cortex AI',
      'Prompt engineering and multi-step LLM orchestration across OpenAI & Gemini Live API',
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
