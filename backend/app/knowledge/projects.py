PROJECTS = [
    {
        "name": "AI Email Automation & Ticket Management Platform",
        "status": "In Progress",
        "description": "Full-stack agentic platform that retrieves customer emails via Microsoft Graph API, classifies them into incidents/cases via LLM, and stores them in Snowflake DB.",
        "technologies": ["Python", "FastAPI", "Microsoft Graph API", "REST APIs", "LLM Orchestration", "Agentic AI", "Snowflake DB", "Snowflake Cortex AI", "Semantic Layer", "Natural Language-to-SQL"],
        "features": [
            "Email-processing workflow retrieving and classifying incoming customer emails into incidents and cases",
            "Specialized notification and SLA monitoring agents",
            "AI agents integrated with Snowflake DB for data access and workflow automation",
            "Case assignment, acknowledgement emails, and notification workflows",
            "Semantic layer in Snowflake supporting LLM-driven data retrieval and Natural Language-to-SQL via Snowflake Cortex AI",
            "Categorized case information displayed through a dashboard for managers and analysts",
        ],
        "responsibilities": [
            "Developed the email-processing workflow and incident/case classification logic",
            "Built the notification and SLA monitoring agents",
            "Created the Snowflake semantic layer and Natural Language-to-SQL workflows via Snowflake Cortex AI",
        ],
        "results": [
            "Automates incident/case triage end-to-end, from inbox to dashboard, for internal managers and analysts",
        ],
    },
    {
        "name": "TalentAI",
        "status": "Live",
        "description": "AI voice interviews with real-time barge-in, automated CV ranking, RBAC, and per-company cost tracking.",
        "technologies": ["React.js", "ElevenLabs API", "Azure Speech SDK", "Okta SSO", "FastAPI", "Python"],
        "features": [
            "Real-time AI voice interviews with multi-language support (English, Hindi, Japanese)",
            "Barge-in system letting candidates interrupt the AI mid-sentence",
            "CV Ranker: bulk resume upload, AI skill extraction, automated shortlisting, Excel export",
            "HR dashboard for scheduling, automated invites, and AI-generated interview feedback",
            "Role-based access control across admins, HR managers, and recruiters",
            "Live cost dashboard tracking per-company AI token consumption",
        ],
        "responsibilities": [
            "Built voice interview engine with real-time barge-in and audio streaming",
            "Developed CV Ranker backend and parsing engine",
            "Integrated Okta SSO security and per-company AI token tracking",
        ],
        "results": [
            "Reduced candidate screening time by over 60%",
            "Supported seamless multi-lingual interviews across global candidate pools",
        ],
    },
    {
        "name": "KIP Bot",
        "status": "Live",
        "description": "Enterprise patent-search assistant for Motherson Group's IP team — full frontend, admin tooling, secure auth.",
        "technologies": ["TypeScript", "RTK Query", "Framer Motion", "Okta SSO", "Azure Static Web Apps"],
        "features": [
            "Full frontend architecture — responsive sidebar layout, routing, animated page transitions",
            "Okta SSO integration for secure authentication and route protection",
            "RTK Query for all API interactions with caching and real-time updates",
            "Admin panel for training-data management (CRUD) and patent database operations",
            "CI/CD pipeline for automated deployment on Azure Static Web Apps",
        ],
        "responsibilities": [
            "Owned KIP Bot frontend end-to-end",
            "Built patent administration dashboard and search interfaces",
        ],
        "results": [
            "Accelerated patent document retrieval and IP team efficiency",
        ],
    },
    {
        "name": "Portfolio & Blog Platform",
        "status": "Live",
        "description": "Next.js SSR platform with a custom editor — 40% SEO lift, 30% more engagement, 25% faster retrieval.",
        "technologies": ["Next.js", "Redux Saga", "Material UI", "Node.js"],
        "features": [
            "Built with Next.js SSR for optimal SEO and fast initial page load",
            "Custom blog editor boosting content publishing speed by 40%",
            "Redux Saga state management for predictable data flow",
            "Optimized asset delivery cutting bandwidth usage by 20%",
            "Automated CI/CD deployment pipeline",
        ],
        "responsibilities": [
            "Engineered SSR infrastructure and custom Markdown editor",
        ],
        "results": [
            "40% SEO lift, 30% increase in user engagement, 25% faster data retrieval",
        ],
    },
    {
        "name": "Sureforce",
        "status": "Live",
        "description": "Enterprise production dashboard for operations management.",
        "technologies": ["React.js", "REST APIs", "JavaScript"],
        "features": [
            "Interactive analytics dashboard screens",
            "Real-time status updates and operational logs",
        ],
        "responsibilities": [
            "Revamped screens and resolved complex UI bugs",
            "Ensured robust API contracts and frontend-backend reliability",
        ],
        "results": [
            "Improved dashboard stability and user experience",
        ],
    },
    {
        "name": "AI Form Builder",
        "status": "Live",
        "description": "OpenAI-powered form generation engine for dynamic form creation.",
        "technologies": ["React.js", "OpenAI API", "Node.js"],
        "features": [
            "Natural language prompt to fully functional multi-step form generation",
            "Dynamic field validation rules and layout auto-tuning",
        ],
        "responsibilities": [
            "Implemented prompt-to-form schema parsing engine",
        ],
        "results": [
            "50% faster form creation and 45% faster user interaction speed",
        ],
    },
]
