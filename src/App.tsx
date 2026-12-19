import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Printer,
  X,
} from 'lucide-react';
import {
  CERTIFICATES,
  EDUCATION,
  FULL_SKILL_INDEX,
  PRIMARY_EXPERIENCE,
  PROFILE,
  PROJECTS,
  SUPPORTING_EXPERIENCE,
  type ProjectCaseStudy,
  type SkillGroup,
} from './data/profile';
import { TessellationHero } from './components/TessellationHero';
import { ProjectModal } from './components/ProjectModal';
import { EscherDivider, ProjectGeometryMark } from './components/EscherMotifs';
import { downloadResumePdf } from './utils/generateResumePdf';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [experienceMode, setExperienceMode] = useState<'outcomes' | 'compact'>('compact');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [printPreviewOpen, setPrintPreviewOpen] = useState<boolean>(false);
  const [assetPreviewOpen, setAssetPreviewOpen] = useState<boolean>(true);
  const [assetPreviewTab, setAssetPreviewTab] = useState<'avatar' | 'favicon'>('avatar');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  // Automatically follow OS light/dark preference
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const syncTheme = () => {
      document.documentElement.classList.toggle('dark', media.matches);
    };
    syncTheme();
    media.addEventListener('change', syncTheme);
    return () => media.removeEventListener('change', syncTheme);
  }, []);

  // Reliable scroll-spy including short bottom sections
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    ) as HTMLElement[];

    const updateActive = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 48) {
        setActiveSection('projects');
        return;
      }

      const offset = 130;
      let current = 'about';
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  // ESC key handler for Contact & Print Preview Modals
  useEffect(() => {
    if (!contactOpen && !printPreviewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setContactOpen(false);
        setPrintPreviewOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [contactOpen, printPreviewOpen]);

  // Auto-trigger print when opened in a standalone tab with ?print=1
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('print') === '1') {
      params.delete('print');
      const cleaned = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', cleaned);
      const timer = window.setTimeout(() => {
        window.print();
      }, 300);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const handlePrintWebsume = () => {
    let printTriggered = false;
    const onBeforePrint = () => {
      printTriggered = true;
    };
    window.addEventListener('beforeprint', onBeforePrint, { once: true });

    try {
      window.print();
    } catch {
      // Blocked by iframe sandbox
    }

    window.setTimeout(() => {
      window.removeEventListener('beforeprint', onBeforePrint);
      if (!printTriggered) {
        setPrintPreviewOpen(true);
      }
    }, 150);
  };

  const getStandalonePrintUrl = () => {
    if (typeof window === 'undefined') return 'https://hardenburgh.me';
    const url = new URL(window.location.href);
    url.searchParams.set('print', '1');
    return url.toString();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#181615] transition-colors duration-200 dark:bg-[#141211] dark:text-[#F5F1EB]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-30 border-b border-[#E5DFD7] bg-[#FAF8F5]/90 backdrop-blur-md dark:border-[#2C2825] dark:bg-[#141211]/90">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
          {/* Zone 1: Single-element Brand wordmark */}
          <a
            href="#about"
            className="whitespace-nowrap shrink-0 font-display text-base font-bold tracking-tight text-[#181615] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:text-[#F5F1EB]"
          >
            {PROFILE.name}
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'border-[#2563EB] text-[#181615] dark:border-[#60A5FA] dark:text-[#F5F1EB]'
                      : 'border-transparent text-[#5E5650] hover:text-[#181615] dark:text-[#A89E95] dark:hover:text-[#F5F1EB]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="whitespace-nowrap shrink-0 rounded-lg bg-[#181615] px-4 py-2 text-sm font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#302B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#F5F1EB] dark:text-[#181615] dark:hover:bg-[#E2DBD1]"
          >
            Contact
          </button>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Hero Section */}
        <section id="about" className="pt-8 pb-14 sm:pt-12 sm:pb-16">
          {/* Print-only top masthead including site URL */}
          <div className="print-only mb-6 items-baseline justify-between gap-4 border-b border-[#D8D0C5] pb-3">
            <div>
              <p className="font-display text-lg font-bold tracking-tight">{PROFILE.name}</p>
              <p className="mt-0.5 text-xs">
                {PROFILE.location} · {PROFILE.email} · +1 (646) 854-9335
              </p>
            </div>
            <p className="font-mono text-xs font-medium">https://hardenburgh.me</p>
          </div>

          {/* Utility bar inside Hero (not in header) */}
          <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DFD7] pb-4 dark:border-[#2C2825]">
            <p className="text-xs font-medium text-[#5E5650] dark:text-[#A89E95]">
              <span>{PROFILE.location}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>Sr. Manager of Data &amp; Analytics</span>
              <span className="mx-2 hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline">App Developer</span>
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrintWebsume}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-[#DFD8CE] bg-[#F1ECE4] px-3 py-1.5 text-xs font-medium text-[#181615] transition-colors hover:bg-[#E7E0D5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-[#2C2825] dark:bg-[#1C1917] dark:text-[#F5F1EB] dark:hover:bg-[#26221F]"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                Print Websume
              </button>
            </div>
          </div>

          {/* 2-Column Split Hero */}
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <h1 className="font-display text-4xl font-bold tracking-tight text-[#181615] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-[#F5F1EB]">
                {PROFILE.headline}
              </h1>
              <p className="mt-4 text-lg font-medium text-[#2563EB] sm:text-xl dark:text-[#60A5FA]">
                {PROFILE.subtitle}
              </p>
              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#433D39] sm:text-[1.0625rem] dark:text-[#C9C0B7]">
                {PROFILE.intro}
              </p>

              <div className="no-print mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={downloadResumePdf}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Resume
                </button>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-2 py-2 text-sm font-medium text-[#181615] underline decoration-[#DFD8CE] underline-offset-4 transition-colors hover:text-[#2563EB] hover:decoration-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:text-[#F5F1EB] dark:decoration-[#342F2B] dark:hover:text-[#60A5FA]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${PROFILE.email}?subject=Websume`}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-2 py-2 text-sm font-medium text-[#181615] underline decoration-[#DFD8CE] underline-offset-4 transition-colors hover:text-[#2563EB] hover:decoration-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:text-[#F5F1EB] dark:decoration-[#342F2B] dark:hover:text-[#60A5FA]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {PROFILE.email}
                </a>
              </div>
            </div>

            <div className="no-print lg:col-span-5">
              <TessellationHero onExploreProjects={scrollToProjects} />
            </div>
          </div>

          {/* Full-width 4-Column Proof Strip */}
          <div className="mt-12 grid grid-cols-1 border-y border-[#E5DFD7] sm:grid-cols-2 lg:grid-cols-4 dark:border-[#2C2825]">
            {PROFILE.metrics.map((metric, idx) => (
              <div
                key={metric.value}
                className={`py-5 sm:px-5 ${
                  idx > 0
                    ? 'border-t border-[#E5DFD7] sm:border-t-0 lg:border-l dark:border-[#2C2825]'
                    : 'lg:pl-0'
                } ${idx >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${
                  idx % 2 === 1 ? 'sm:border-l dark:sm:border-[#2C2825]' : 'sm:pl-0 lg:pl-5'
                }`}
              >
                <p className="font-mono text-2xl font-medium tracking-tight text-[#181615] tabular-nums dark:text-[#F5F1EB]">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm text-[#5E5650] dark:text-[#A89E95]">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <EscherDivider variant="rhombus" />
        <section
          id="experience"
          className="py-12 sm:py-16"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#181615] sm:text-4xl dark:text-[#F5F1EB]">
                Experience
              </h2>
              <p className="mt-3 max-w-[58ch] text-base text-[#433D39] dark:text-[#C9C0B7]">
                Modernizing data infrastructure, shipping governed AI-powered analytics products, and connecting strategic and technical execution to measurable business outcomes.
              </p>
            </div>

            <div
              className="no-print inline-flex w-fit items-center rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] p-1 dark:border-[#2C2825] dark:bg-[#1C1917]"
              role="group"
              aria-label="Experience detail density"
            >
              <button
                type="button"
                onClick={() => setExperienceMode('compact')}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  experienceMode === 'compact'
                    ? 'bg-[#FAF8F5] text-[#181615] shadow-xs dark:bg-[#2A2522] dark:text-[#F5F1EB]'
                    : 'text-[#5E5650] hover:text-[#181615] dark:text-[#A89E95] dark:hover:text-[#F5F1EB]'
                }`}
              >
                Summary
              </button>
              <button
                type="button"
                onClick={() => setExperienceMode('outcomes')}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  experienceMode === 'outcomes'
                    ? 'bg-[#FAF8F5] text-[#181615] shadow-xs dark:bg-[#2A2522] dark:text-[#F5F1EB]'
                    : 'text-[#5E5650] hover:text-[#181615] dark:text-[#A89E95] dark:hover:text-[#F5F1EB]'
                }`}
              >
                Detail
              </button>
            </div>
          </div>

          <div className="mt-10 divide-y divide-[#E5DFD7] border-y border-[#E5DFD7] dark:divide-[#2C2825] dark:border-[#2C2825]">
            {PRIMARY_EXPERIENCE.map((role) => (
              <article
                key={role.id}
                className="print-break-inside-avoid grid gap-4 py-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4">
                  <time className="block font-mono text-xs font-medium tracking-wide text-[#5E5650] dark:text-[#A89E95]">
                    {role.period}
                  </time>
                  <p className="mt-1.5 text-sm text-[#5E5650] dark:text-[#A89E95]">{role.location}</p>
                </div>

                <div className="md:col-span-8">
                  <h3 className="font-display text-xl font-semibold text-[#181615] dark:text-[#F5F1EB]">
                    {role.title}
                    <span className="mx-2 text-[#8A8077]" aria-hidden="true">
                      ·
                    </span>
                    {role.companyUrl ? (
                      <a
                        href={role.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[#2563EB] underline decoration-[#2563EB]/30 underline-offset-4 hover:decoration-[#2563EB] dark:text-[#60A5FA]"
                      >
                        {role.company}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      role.company
                    )}
                  </h3>

                  <p className="mt-3 max-w-[68ch] text-[0.96875rem] leading-relaxed text-[#433D39] dark:text-[#C9C0B7]">
                    {role.summary}
                  </p>

                  {experienceMode === 'outcomes' && (
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#433D39] dark:text-[#C9C0B7]">
                      {role.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5">
                          <span
                            className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]"
                            aria-hidden="true"
                          >
                            —
                          </span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mt-4 font-mono text-xs text-[#5E5650] dark:text-[#A89E95]">
                    {role.focusAreas.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Supporting Advisory & Writing Experience */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SUPPORTING_EXPERIENCE.map((item) => (
              <article
                key={item.id}
                className="print-break-inside-avoid rounded-xl border border-[#DFD8CE] bg-[#F1ECE4]/60 p-5 dark:border-[#2C2825] dark:bg-[#1C1917]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <time className="font-mono text-xs text-[#5E5650] dark:text-[#A89E95]">
                    {item.period}
                  </time>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-[#181615] dark:text-[#F5F1EB]">
                  {item.title}
                  <span className="mx-1.5 text-[#8A8077]" aria-hidden="true">
                    ·
                  </span>
                  {item.organizationUrl ? (
                    <a
                      href={item.organizationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-[#2563EB] hover:underline dark:text-[#60A5FA]"
                    >
                      {item.organization}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    item.organization
                  )}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#433D39] dark:text-[#C9C0B7]">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Expertise Section */}
        <EscherDivider variant="steps" />
        <section
          id="expertise"
          className="py-12 sm:py-16"
        >
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#181615] sm:text-4xl dark:text-[#F5F1EB]">
              Expertise
            </h2>
            <p className="mt-3 max-w-[58ch] text-base text-[#433D39] dark:text-[#C9C0B7]">
              Core capabilities across analytics, business, project management, and software engineering.
            </p>
          </div>

          {(() => {
            const sortedGroups = [...FULL_SKILL_INDEX]
              .sort((a, b) => a.category.localeCompare(b.category, 'en', { sensitivity: 'base' }))
              .map((g) => ({
                ...g,
                items: [...g.items].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' })),
              }));
            const groupMap = Object.fromEntries(
              sortedGroups.map((g) => [g.category, g]),
            ) as Record<string, SkillGroup | undefined>;
            const analytics = groupMap['Analytics'];
            const business = groupMap['Business'];
            const coding = groupMap['Coding'];
            const design = groupMap['Design'];
            const process = groupMap['Process'];
            const software = groupMap['Software & Cloud'];

            const renderSkillCard = (group: SkillGroup, className = '') => (
              <article
                key={group.category}
                className={`group print-break-inside-avoid flex flex-col rounded-xl border border-[#DFD8CE] bg-[#FAF8F5] p-5 transition-colors duration-150 dark:border-[#2C2825] dark:bg-[#181615] ${className}`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#DFD8CE] pb-3 dark:border-[#2C2825]">
                  <h3 className="font-display text-base font-bold tracking-tight text-[#181615] dark:text-[#F5F1EB]">
                    {group.category}
                  </h3>
                  <span className="font-mono text-[11px] font-medium text-[#5E5650] transition-colors group-hover:text-[#2563EB] dark:text-[#A89E95] dark:group-hover:text-[#60A5FA]">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>

                <ul
                  className="mt-4 flex flex-wrap gap-1.5"
                  aria-label={`${group.category} skills`}
                >
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-[#DFD8CE] bg-transparent px-2.5 py-1 text-xs font-medium leading-snug text-[#433D39] shadow-[0_1px_0_rgba(24,22,21,0.04)] transition-all duration-150 hover:-translate-y-px hover:border-[#2563EB]/45 hover:text-[#181615] dark:border-[#342F2B] dark:text-[#E5DED6] dark:shadow-none dark:hover:border-[#60A5FA]/45 dark:hover:text-[#F5F1EB]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );

            return (
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
                {analytics && renderSkillCard(analytics, 'h-full')}
                {business && renderSkillCard(business, 'h-full')}
                <div className="grid gap-5 sm:col-span-2 sm:grid-cols-3 lg:col-span-1 lg:flex lg:flex-col">
                  {coding && renderSkillCard(coding, 'flex-1')}
                  {design && renderSkillCard(design, 'flex-1')}
                  {process && renderSkillCard(process, 'flex-1')}
                </div>
                {software && renderSkillCard(software, 'h-full sm:col-span-2 lg:col-span-1')}
              </div>
            );
          })()}
        </section>

        {/* Education & Certificates Section */}
        <EscherDivider variant="ribbon" />
        <section
          id="education"
          className="py-12 sm:py-16"
        >
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#181615] sm:text-4xl dark:text-[#F5F1EB]">
              Education
            </h2>
            <p className="mt-3 max-w-[58ch] text-base text-[#433D39] dark:text-[#C9C0B7]">
              Graduate study in business with specializations in analytics and corporate finance, complemented by cloud and data literacy certifications.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <article
                key={edu.title}
                className="print-break-inside-avoid rounded-xl border border-[#DFD8CE] bg-[#F1ECE4]/60 p-6 dark:border-[#2C2825] dark:bg-[#1C1917]"
              >
                <time className="font-mono text-xs font-medium text-[#5E5650] dark:text-[#A89E95]">
                  {edu.year}
                </time>
                <h3 className="mt-2 font-display text-lg font-bold text-[#181615] dark:text-[#F5F1EB]">
                  {edu.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#433D39] dark:text-[#C9C0B7]">
                  {edu.detail}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {CERTIFICATES.map((cert) => (
              <article
                key={cert.title}
                className="print-break-inside-avoid rounded-xl border border-[#DFD8CE] bg-[#FAF8F5] p-5 dark:border-[#2C2825] dark:bg-[#181615]"
              >
                <time className="font-mono text-xs text-[#5E5650] dark:text-[#A89E95]">
                  {cert.year}
                </time>
                <h3 className="mt-1.5 text-sm font-semibold text-[#181615] dark:text-[#F5F1EB]">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5E5650] dark:text-[#A89E95]">
                  {cert.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Projects Section (Case Studies + Interactive Lightbox Modal) */}
        <EscherDivider variant="rhombus" />
        <section
          id="projects"
          className="py-12 sm:py-16"
        >
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#181615] sm:text-4xl dark:text-[#F5F1EB]">
              Projects
            </h2>
            <p className="mt-3 max-w-[58ch] text-base text-[#433D39] dark:text-[#C9C0B7]">
              Open-source software and developer tooling built under Escher Labs—combining financial rigor, reversible system design, and minimal editorial interfaces.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="print-break-inside-avoid flex flex-col justify-between rounded-xl border border-[#DFD8CE] bg-[#F1ECE4]/60 p-6 transition-colors duration-150 hover:border-[#BEB5A9] dark:border-[#2C2825] dark:bg-[#1C1917] dark:hover:border-[#443E39]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-[#5E5650] dark:text-[#A89E95]">
                        <span>{project.role}</span>
                        <span className="mx-2" aria-hidden="true">
                          ·
                        </span>
                        <span>{project.stack.join(' / ')}</span>
                      </p>

                      <h3 className="mt-2.5 font-display text-xl font-bold text-[#181615] dark:text-[#F5F1EB]">
                        {project.name}
                      </h3>
                    </div>
                    <ProjectGeometryMark type={project.geometryType} />
                  </div>

                  <p className="mt-2.5 text-[0.95rem] font-medium leading-relaxed text-[#181615] dark:text-[#EFEAE2]">
                    {project.tagline}
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#433D39] dark:text-[#C9C0B7]">
                    {project.approach}
                  </p>
                </div>

                <div className="no-print mt-6 flex items-center justify-between gap-4 border-t border-[#DFD8CE] pt-4 dark:border-[#2C2825]">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="whitespace-nowrap shrink-0 text-sm font-semibold text-[#2563EB] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:text-[#60A5FA]"
                  >
                    Read case study →
                  </button>

                  <div className="flex items-center gap-4">
                    {project.id === 'escher-lab' && (
                      <a
                        href="/escher-labs-avatar.png"
                        download="escher-labs-github-avatar.png"
                        className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-xs font-medium text-[#5E5650] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:text-[#A89E95] dark:hover:text-[#60A5FA]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Avatar PNG
                      </a>
                    )}

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-xs font-medium text-[#5E5650] hover:text-[#181615] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:text-[#A89E95] dark:hover:text-[#F5F1EB]"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-[#E5DFD7] py-8 text-sm text-[#5E5650] dark:border-[#2C2825] dark:text-[#A89E95]">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8">
          <p>
            <span>{PROFILE.name}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{PROFILE.location}</span>
          </p>
          <div className="no-print flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#181615] dark:hover:text-[#F5F1EB]"
            >
              GitHub
            </a>
            <a
              href={`mailto:${PROFILE.email}?subject=Websume`}
              className="hover:text-[#181615] dark:hover:text-[#F5F1EB]"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Project Case Study Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Contact & Resume Action Modal */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-xl border border-[#DFD8CE] bg-[#FAF8F5] p-6 text-[#181615] shadow-2xl dark:border-[#2C2825] dark:bg-[#181615] dark:text-[#F5F1EB]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#DFD8CE] pb-4 dark:border-[#2C2825]">
              <h3 id="contact-modal-title" className="font-display text-xl font-bold">
                Contact
              </h3>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                aria-label="Close contact dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DFD8CE] text-[#5E5650] hover:bg-[#EFEAE2] hover:text-[#181615] dark:border-[#2C2825] dark:text-[#A89E95] dark:hover:bg-[#24201E] dark:hover:text-[#F5F1EB]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <p className="text-sm leading-relaxed text-[#433D39] dark:text-[#C9C0B7]">
                Call <span className="font-mono font-medium text-[#181615] dark:text-[#F5F1EB]">+1 (646) 854-9335</span> or send me an email.
              </p>

              <div className="flex items-center justify-between gap-3 rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] px-3.5 py-2.5 dark:border-[#2C2825] dark:bg-[#1C1917]">
                <span className="font-mono text-sm text-[#181615] dark:text-[#F5F1EB]">
                  {PROFILE.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md bg-[#FAF8F5] px-2.5 py-1 text-xs font-semibold text-[#181615] shadow-xs transition-colors hover:bg-white dark:bg-[#2A2522] dark:text-[#F5F1EB]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="pt-1">
                <a
                  href={`mailto:${PROFILE.email}?subject=Websume`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send Email
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Print Websume Fallback Modal (when preview iframe blocks window.print) */}
      {printPreviewOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="print-modal-title"
          onClick={() => setPrintPreviewOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-[#DFD8CE] bg-[#FAF8F5] p-6 text-[#181615] shadow-2xl dark:border-[#2C2825] dark:bg-[#181615] dark:text-[#F5F1EB]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#DFD8CE] pb-4 dark:border-[#2C2825]">
              <h3 id="print-modal-title" className="font-display text-lg font-bold">
                Print Websume
              </h3>
              <button
                type="button"
                onClick={() => setPrintPreviewOpen(false)}
                aria-label="Close print dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DFD8CE] text-[#5E5650] hover:bg-[#EFEAE2] hover:text-[#181615] dark:border-[#2C2825] dark:text-[#A89E95] dark:hover:bg-[#24201E] dark:hover:text-[#F5F1EB]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <p className="text-sm leading-relaxed text-[#433D39] dark:text-[#C9C0B7]">
                Embedded preview panes block browser print dialogs. Open this page in a standalone tab to print directly with your print header:
              </p>

              {/* Print masthead preview */}
              <div className="rounded-lg border border-[#DFD8CE] bg-white p-3.5 text-[#181615] dark:border-[#2C2825]">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <p className="font-display text-sm font-bold">{PROFILE.name}</p>
                    <p className="mt-0.5 text-[11px] text-[#5E5650]">
                      {PROFILE.location} · {PROFILE.email} · +1 (646) 854-9335
                    </p>
                  </div>
                  <p className="font-mono text-[11px] font-medium text-[#181615]">
                    https://hardenburgh.me
                  </p>
                </div>
              </div>

              <a
                href={getStandalonePrintUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setPrintPreviewOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                Open New Tab to Print
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
      {/* Dismissible Asset Preview Card (GitHub Avatar & Favicon) */}
      {assetPreviewOpen && (
        <aside
          aria-label="Brand asset preview"
          className="no-print fixed bottom-4 right-4 z-40 w-80 rounded-xl border border-[#DFD8CE] bg-[#FAF8F5] p-4 text-[#181615] shadow-xl dark:border-[#2C2825] dark:bg-[#181615] dark:text-[#F5F1EB]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#DFD8CE] pb-2.5 dark:border-[#2C2825]">
            <div
              className="inline-flex items-center rounded-md border border-[#DFD8CE] bg-[#F1ECE4] p-0.5 dark:border-[#2C2825] dark:bg-[#1C1917]"
              role="tablist"
              aria-label="Asset preview selector"
            >
              <button
                type="button"
                role="tab"
                aria-selected={assetPreviewTab === 'avatar'}
                onClick={() => setAssetPreviewTab('avatar')}
                className={`whitespace-nowrap shrink-0 rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                  assetPreviewTab === 'avatar'
                    ? 'bg-[#FAF8F5] text-[#181615] shadow-xs dark:bg-[#2A2522] dark:text-[#F5F1EB]'
                    : 'text-[#5E5650] hover:text-[#181615] dark:text-[#A89E95] dark:hover:text-[#F5F1EB]'
                }`}
              >
                GitHub Avatar
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={assetPreviewTab === 'favicon'}
                onClick={() => setAssetPreviewTab('favicon')}
                className={`whitespace-nowrap shrink-0 rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                  assetPreviewTab === 'favicon'
                    ? 'bg-[#FAF8F5] text-[#181615] shadow-xs dark:bg-[#2A2522] dark:text-[#F5F1EB]'
                    : 'text-[#5E5650] hover:text-[#181615] dark:text-[#A89E95] dark:hover:text-[#F5F1EB]'
                }`}
              >
                Favicon
              </button>
            </div>
            <button
              type="button"
              onClick={() => setAssetPreviewOpen(false)}
              aria-label="Dismiss asset preview"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#5E5650] hover:bg-[#EFEAE2] hover:text-[#181615] dark:text-[#A89E95] dark:hover:bg-[#24201E] dark:hover:text-[#F5F1EB]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {assetPreviewTab === 'avatar' ? (
            <div className="mt-3 space-y-3">
              <div className="flex items-center gap-3.5">
                <img
                  src="/escher-labs-avatar.png"
                  alt="Escher Labs transparent PNG avatar"
                  className="h-16 w-16 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex items-center gap-2 rounded-md border border-[#E5DFD7] bg-white px-2.5 py-1.5 text-[11px] text-[#181615]">
                    <img
                      src="/escher-labs-avatar.png"
                      alt=""
                      className="h-6 w-6 shrink-0 rounded-full border border-[#D0D7DE]"
                      referrerPolicy="no-referrer"
                    />
                    <span className="truncate font-medium">escher-lab (Light)</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-md border border-[#30363D] bg-[#0D1117] px-2.5 py-1.5 text-[11px] text-[#F0F6FC]">
                    <img
                      src="/escher-labs-avatar.png"
                      alt=""
                      className="h-6 w-6 shrink-0 rounded-full border border-[#30363D]"
                      referrerPolicy="no-referrer"
                    />
                    <span className="truncate font-medium">escher-lab (Dark)</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-0.5">
                <a
                  href="/escher-labs-avatar.png"
                  download="escher-labs-github-avatar.png"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2563EB] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download PNG (1024×1024)
                </a>
                <a
                  href="/escher-labs-avatar.svg"
                  download="escher-labs-github-avatar.svg"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#FAF8F5] px-2.5 py-2 font-mono text-xs font-medium text-[#181615] transition-colors hover:bg-[#EFEAE2] dark:border-[#2C2825] dark:bg-[#1C1917] dark:text-[#F5F1EB] dark:hover:bg-[#24201E]"
                >
                  SVG
                </a>
              </div>
            </div>
          ) : (
            <div className="mt-3 flex items-center gap-4">
              <img
                src="/favicon.svg"
                alt="Escher isometric cube favicon at 64px"
                className="h-16 w-16 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex items-center gap-2 rounded-md border border-[#E5DFD7] bg-white px-2.5 py-1.5 text-[11px] text-[#181615]">
                  <img
                    src="/favicon.svg"
                    alt=""
                    className="h-4 w-4 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <span className="truncate font-medium">Ian Hardenburgh</span>
                </div>
                <div className="flex items-center gap-2 rounded-md border border-[#2C2825] bg-[#141211] px-2.5 py-1.5 text-[11px] text-[#F5F1EB]">
                  <img
                    src="/favicon.svg"
                    alt=""
                    className="h-4 w-4 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <span className="truncate font-medium">Ian Hardenburgh</span>
                </div>
              </div>
            </div>
          )}
        </aside>
      )}
    </div>
  );
}
