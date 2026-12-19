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
    stack: ['Rust / Modern Stack', 'Redesigned GUI', 'Double-Entry Ledger'],
    tagline: 'A modernized fork of GnuCash pairing double-entry accounting rigor with a redesigned GUI.',
    problem:
      'Legacy open-source personal and small-business finance tools preserve rock-solid accounting engines, but suffer from dated UI ergonomics and high friction for everyday workflows.',
    approach:
      'Re-architecting the GnuCash experience on a modern stack with clean visual hierarchy, responsive keyboard-first navigation, and clear tabular financial clarity.',
    highlights: [
      'Preserves full double-entry bookkeeping precision without sacrificing modern usability.',
      'Focuses on fast transaction entry, clean reconciliation views, and high-contrast typography.',
      'Bridges domain expertise in Corporate Finance & Accounting with hands-on systems engineering.',
    ],
    geometryType: 'money',
  },
  {
    id: 'topside',
    name: 'TOpSide',
    role: 'Creator & Maintainer',
    license: 'Open Source',
    url: 'https://github.com/escher-lab/TOpSide',
    stack: ['Windows 11', 'Risk Preview Engine', 'Reversible State'],
    tagline: 'A reversible Windows 11 control panel that previews proposed changes and their operational risks.',
    problem:
      'System tweaking utilities often mutate registry keys and OS settings silently, making it hard to understand side effects or roll back cleanly.',
    approach:
      'Designed around dry-run transparency: every proposed configuration change surfaces a clear risk assessment and snapshot path before execution.',
    highlights: [
      'Pre-flight diff and risk labeling prior to applying any Windows system modification.',
      'Built-in reversibility so power users can experiment safely without brittle scripts.',
      'Applies enterprise governance and change-management thinking to desktop tooling.',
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
