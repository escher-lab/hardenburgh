import { useEffect } from 'react';
import { ArrowUpRight, Download, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/profile';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl border border-[#DFD8CE] bg-[#FAF8F5] p-6 text-[#181615] shadow-2xl sm:p-8 dark:border-[#2C2825] dark:bg-[#181615] dark:text-[#F5F1EB]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#DFD8CE] pb-5 dark:border-[#2C2825]">
          <div>
            <p className="text-xs font-medium text-[#5E5650] dark:text-[#A89E95]">
              <span>{project.role}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{project.license}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span className="font-mono">{project.stack.join(' / ')}</span>
            </p>
            <h3 id="project-modal-title" className="mt-2 font-display text-2xl font-bold tracking-tight">
              {project.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DFD8CE] text-[#5E5650] transition-colors hover:bg-[#EFEAE2] hover:text-[#181615] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-[#2C2825] dark:text-[#A89E95] dark:hover:bg-[#24201E] dark:hover:text-[#F5F1EB]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <p className="text-base font-medium text-[#181615] dark:text-[#F5F1EB]">{project.tagline}</p>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold text-[#5E5650] dark:text-[#A89E95]">
                Problem Context
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#433D39] dark:text-[#C9C0B7]">
                {project.problem}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#5E5650] dark:text-[#A89E95]">
                Engineering Approach
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#433D39] dark:text-[#C9C0B7]">
                {project.approach}
              </p>
            </div>
          </div>

          <div className="border-t border-[#DFD8CE] pt-5 dark:border-[#2C2825]">
            <h4 className="text-xs font-semibold text-[#5E5650] dark:text-[#A89E95]">
              Key Highlights
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#433D39] dark:text-[#C9C0B7]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFD8CE] pt-5 dark:border-[#2C2825]">
          <span className="font-mono text-xs text-[#5E5650] dark:text-[#A89E95]">
            Press ESC to close
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            {project.id === 'escher-lab' && (
              <a
                href="/escher-labs-avatar.png"
                download="escher-labs-github-avatar.png"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#DFD8CE] bg-[#F1ECE4] px-3.5 py-2 text-sm font-semibold text-[#181615] transition-colors hover:bg-[#E7E0D5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-[#2C2825] dark:bg-[#1C1917] dark:text-[#F5F1EB] dark:hover:bg-[#24201E]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Avatar PNG
              </a>
            )}
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
            >
              Open on GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
