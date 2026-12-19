export interface ExperienceRole {
  id: string;
  period: string;
  title: string;
  company: string;
  companyUrl?: string;
  location: string;
  summary: string;
  outcomes: string[];
  focusAreas: string[];
}

export interface SupportingRole {
  id: string;
  period: string;
  title: string;
  organization: string;
  organizationUrl?: string;
  summary: string;
}

export interface ProjectCaseStudy {
  id: string;
  name: string;
  role: string;
  license: string;
  url: string;
  stack: string[];
  tagline: string;
  problem: string;
  approach: string;
  highlights: string[];
  geometryType: 'cubes' | 'money' | 'ship' | 'profile';
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Ian Hardenburgh',
  headline: 'Business Leader in AI & Analytics',
  subtitle: 'Contributing app developer in my spare time',
  location: 'New York, NY',
  email: 'ian@hardenburgh.me',
  githubUrl: 'https://github.com/escher-lab',
  resumePdfUrl: 'https://hardenburgh.me/websume.pdf',
  intro:
    'I’m an analytics leader with an MBA and 25+ years of experience helping organizations get more from their data. Drawing on Agile and Lean, I modernize digital environments into well-governed, CI/CD-enabled platforms that put AI into action and drive measurable results—all while staying hands-on as an open-source app developer.',
  metrics: [
    {
      value: '25+ yrs',
      label: 'in analytics, business, and technology.',
    },
    {
      value: 'Enterprise',
      label: '-scale, AI-powered analytics products at United Rentals.',
    },
    {
      value: '3.941',
      label: 'cumulative MBA GPA (graduated with honors).',
    },
    {
      value: '3 repos',
      label: 'active under my Escher Labs GitHub organization.',
    },
  ],
};

export const PRIMARY_EXPERIENCE: ExperienceRole[] = [
  {
    id: 'united-rentals',
    period: '2020 — Present',
    title: 'Senior Manager of Data & Analytics',
    company: 'United Rentals',
    companyUrl: 'https://www.unitedrentals.com/',
    location: 'Stamford, CT',
    summary:
      'Lead analysts and deliver traditional and augmented BI, well-governed data applications, and CI/CD-enabled pipelines while championing data evangelization and AI-driven frameworks.',
    outcomes: [
      'Drive strategic decision-making across business units by embedding analytics into core operational workflows.',
      'Establish governed CI/CD pipelines across data and analytics products, improving release reliability.',
      'Scale AI-assisted analytics implementation methods throughout the enterprise.',
      'Coach a multidisciplinary team in Agile/Lean standards and evangelize data literacy standards with stakeholders.',
    ],
    focusAreas: ['Strategic Analytics', 'AI Enablement', 'Agile Leadership', 'Data Evangelization'],
  },
  {
    id: 'star-group',
    period: '2004 — 2020',
    title: 'Director of Analytics & Data Architecture',
    company: 'Star Group',
    companyUrl: 'https://www.stargrouplp.com/',
    location: 'Stamford, CT',
    summary:
      'Modernized data warehouses, BI, and statistical platforms into a scalable cloud architecture.',
    outcomes: [
      'Architected the end-to-end transition from legacy on-premise reporting silos to a cloud-native data warehouse built for enterprise-wide scale.',
      'Unified statistical modeling and enterprise reporting under a single governed architecture.',
      'Worked directly with executive leadership to embed analytics-driven decision-making across business units.',
    ],
    focusAreas: [
      'Data Architecture',
      'Data Warehousing',
      'Cloud Migration',
      'Enterprise Reporting',
    ],
  },
];

export const SUPPORTING_EXPERIENCE: SupportingRole[] = [
  {
    id: 'newtonx',
    period: '2017 — Present',
    title: 'Expert',
    organization: 'NewtonX',
    organizationUrl: 'https://www.newtonx.com/',
    summary: 'Advisory on analytics and information technology.',
  },
  {
    id: 'glg',
    period: '2019 — 2020',
    title: 'Council Member',
    organization: 'GLG',
    organizationUrl: 'https://glginsights.com/',
    summary: 'B2B consultation spanning analytics, corporate finance, IT, and project management.',
  },
  {
    id: 'cbs',
    period: '2011 — 2012',
    title: 'Freelance Writer',
    organization: 'CBS Interactive',
    summary: 'Published articles on big data and cloud computing for TechRepublic and ZDNET.',
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'grev',
    name: 'Grev',
    role: 'Creator & Lead Maintainer',
    license: 'Open Source',
    url: 'https://github.com/escher-lab/grev',
    stack: ['Rust', 'SQLite', 'Tauri', 'React'],
    tagline: 'A local-first, clean-room successor to GnuCash for everyday money, investments, and small-business books.',
    problem:
      'Legacy desktop accounting tools load entire files into memory, lack undo and audit trails, and rely on dated toolkits glued across four languages.',
    approach:
      'Keeps each book in a queryable SQLite database powered by a Rust engine, recording every edit as a reversible, hash-chained change set with data-driven reports and local receipt OCR.',
    highlights: [
      'Exact integer arithmetic, dual value/quantity splits, and calendar posting dates prevent rounding and timezone bugs.',
      'Reversible change sets enable full undo/redo, audit history, strict locked periods, and future multi-device sync.',
      'Keyboard-first React and TypeScript interface in Tauri 2, styled with Nordic Light and powered by Typst PDF output.',
    ],
    geometryType: 'money',
  },
  {
    id: 'topside',
    name: 'TOpSide',
    role: 'Creator & Maintainer',
    license: 'MIT OR Apache-2.0',
    url: 'https://github.com/escher-lab/TOpSide',
    stack: ['Rust', 'Tauri', 'React', 'Windows 11'],
    tagline: 'A non-admin Windows 11 companion that explains the PC in plain English and records every change for undo.',
    problem:
      'Windows utility tools often demand admin rights, mutate undocumented registry keys silently, and bundle telemetry with no reliable way to undo changes.',
    approach:
      'Runs without admin elevation on a shared JSON catalog—previewing exact HKCU before-and-after diffs, rolling back writes if history fails to save, and keeping Startup and winget Updates read-only.',
    highlights: [
      'Least-privilege design writes only catalog-defined HKCU keys, with no telemetry, accounts, or arbitrary shell execution.',
      'Plain/Technical mode and a human-only confirmation gate keep every change inspectable and reversible.',
      'Built on Tauri 2, React, TypeScript, and Rust with local JSON history and automated Windows installer releases.',
    ],
    geometryType: 'ship',
  },
  {
    id: 'hardenburgh',
    name: 'hardenburgh',
    role: 'Author',
    license: 'MIT License',
    url: 'https://github.com/escher-lab/hardenburgh',
    stack: ['Semantic HTML', 'Modern CSS', 'Zero-Bloat Architecture'],
    tagline: 'The open-source websume architecture behind hardenburgh.me, engineered for accessibility and print.',
    problem:
      'Personal resume sites frequently ship megabytes of framework bloat, fail keyboard/screen-reader audits, and break completely when printed to PDF.',
    approach:
      'Crafted as a lightweight, semantic, dual-theme digital broadsheet with WCAG-conscious focus states, CSS light-dark tokens, and a Letter-sized print layout.',
    highlights: [
      'Dedicated print stylesheet transforms the web layout into a crisp, executive PDF resume.',
      'Accessible landmark structure, skip links, and pointer-aware touch targets.',
      'Freely available under the MIT License for anyone to study or adapt.',
    ],
    geometryType: 'profile',
  },
  {
    id: 'escher-lab',
    name: 'Escher Labs',
    role: 'Organization Founder',
    license: 'GitHub Organization',
    url: 'https://github.com/escher-lab',
    stack: ['TypeScript', 'Python', 'Rust', 'Go'],
    tagline: 'Independent GitHub lab exploring financial software, system governance tools, and tessellated UI.',
    problem:
      'Bridge executive analytics leadership with continuous hands-on software craftsmanship across modern systems and web stacks.',
    approach:
      'Maintains focused open-source repositories emphasizing clarity, reversibility, geometric craft, and clean engineering standards.',
    highlights: [
      'Houses Grev, TOpSide, and hardenburgh under a unified engineering philosophy.',
      'Inspired by M.C. Escher’s precision with symmetry, illusion, and structured tessellations.',
      'Active sandbox for AI-assisted development workflows (AI-DLC, Copilot, Claude, OpenCode).',
    ],
    geometryType: 'cubes',
  },
];

export const FULL_SKILL_INDEX: SkillGroup[] = [
  {
    category: 'Analytics',
    items: [
      'Analytics Engineering',
      'Artificial Intelligence (AI)',
      'Augmented Analytics',
      'Business Intelligence (BI)',
      'Data Architecture',
      'Data Engineering',
      'Data Evangelization',
      'Data Governance',
      'Data Modeling',
      'Data Product Management (DPM)',
      'Data Science',
      'Data Storytelling',
      'Data Strategy',
      'Data Warehousing',
      'Machine Learning',
      'Master Data Management (MDM)',
      'Statistics',
      'Web Analytics',
    ],
  },
  {
    category: 'Business',
    items: [
      'Accounting',
      'Business Analytics',
      'Business Ethics',
      'Business Law',
      'Corporate Finance',
      'Economics',
      'Entrepreneurship',
      'Financial Planning & Analysis (FP&A)',
      'Industrial Engineering',
      'Information Technology (IT)',
      'Leadership',
      'Management Science',
      'Marketing',
      'Operations',
      'Product Management',
      'Project Management',
      'Strategic Management',
      'Supply Chain Management',
      'Venture Capital (VC)',
    ],
  },
  {
    category: 'Coding',
    items: ['CSS', 'Git', 'Go', 'HTML', 'JavaScript', 'Markdown', 'Next.js', 'Node.js', 'Python', 'React', 'Rust', 'SQL', 'TypeScript'],
  },
  {
    category: 'Design',
    items: ['Brutalism', 'Illusion', 'Minimalism', 'Swiss Style', 'Tessellation'],
  },
  {
    category: 'Process',
    items: ['Agile', 'AI-DLC', 'CI/CD', 'DevOps', 'Kanban', 'Lean', 'Scrum'],
  },
  {
    category: 'Software',
    items: [
      'Amazon Redshift',
      'Amazon Web Services (AWS)',
      'Apache Airflow',
      'BigQuery',
      'Claude',
      'dbt',
      'DuckDB',
      'GitHub',
      'GitHub Copilot',
      'Google AI Studio',
      'Google Analytics',
      'Google Antigravity',
      'Google Cloud Platform (GCP)',
      'Jira',
      'Looker',
      'Microsoft Excel',
      'Microsoft SQL Server',
      'Obsidian',
      'OpenCode',
      'PostgreSQL',
      'Sigma',
      'Snowflake',
      'Supabase',
      'Tableau',
      'Vercel',
      'VS Code',
    ],
  },
];

export const EDUCATION = [
  {
    title: 'MBA · Whitman School of Management, Syracuse University',
    year: '2019',
    detail: 'Graduated with honors and a 3.941 cumulative GPA, specializing in analytics and finance.',
  },
  {
    title: 'Beta Gamma Sigma',
    year: '2019',
    detail: 'Inducted into the international business honor society that recognizes the top 20% of MBA graduates at AACSB-accredited schools.',
  },
];

export const CERTIFICATES = [
  {
    title: 'DataCamp Data Literacy Professional',
    year: '2025',
    detail: 'Communicating data insights, building data culture, and data storytelling to stakeholders.',
  },
  {
    title: 'Google Cloud Digital Leader',
    year: '2024',
    detail: 'Demonstrates command of cloud architecture concepts, AI/data products, and enterprise use cases.',
  },
  {
    title: 'Microsoft Office Specialist: Excel',
    year: '2017',
    detail: 'Advanced Excel modeling, analysis, and workflow automation.',
  },
];
