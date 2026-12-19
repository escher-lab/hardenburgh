import type { ProjectCaseStudy } from '../data/profile';

interface EscherDividerProps {
  variant?: 'steps' | 'rhombus' | 'ribbon';
}

export function EscherDivider({ variant = 'rhombus' }: EscherDividerProps) {
  const patternId = `escher-divider-${variant}`;

  return (
    <div className="no-print py-2" aria-hidden="true">
      <svg className="h-5 w-full text-[#D2C9BC] dark:text-[#332E2A]" preserveAspectRatio="none">
        <defs>
          {variant === 'rhombus' && (
            <pattern id={patternId} width="48" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M0 10 L12 2 L24 10 L12 18 Z M24 10 L36 2 L48 10 L36 18 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <path
                d="M12 2 L12 18 M36 2 L36 18 M0 10 L48 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.65"
                strokeOpacity="0.65"
              />
            </pattern>
          )}
          {variant === 'steps' && (
            <pattern id={patternId} width="40" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M0 15 H10 V5 H20 V15 H30 V5 H40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.05"
              />
              <path
                d="M0 5 H10 V15 H20 V5 H30 V15 H40"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.7"
                strokeOpacity="0.55"
              />
            </pattern>
          )}
          {variant === 'ribbon' && (
            <pattern id={patternId} width="36" height="20" patternUnits="userSpaceOnUse">
              <polygon
                points="18,2 34,10 18,18 2,10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <polygon
                points="18,6 26,10 18,14 10,10"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeOpacity="0.65"
              />
            </pattern>
          )}
        </defs>
        <rect width="100%" height="20" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

interface ProjectGeometryMarkProps {
  type: ProjectCaseStudy['geometryType'];
}

export function ProjectGeometryMark({ type }: ProjectGeometryMarkProps) {
  return (
    <svg
      viewBox="0 0 44 44"
      className="h-10 w-10 shrink-0 text-[#181615] dark:text-[#F5F1EB]"
      aria-hidden="true"
    >
      {type === 'money' && (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* GnuCash-inspired ledger sheet + trend line */}
          <rect
            x="6.5"
            y="4"
            width="31"
            height="30"
            rx="2"
            className="fill-[#DED6CA] dark:fill-[#2B2623]"
          />
          <rect
            x="9"
            y="6.5"
            width="26"
            height="22"
            rx="1"
            strokeWidth="1"
            className="fill-[#FAF8F5] dark:fill-[#1C1917]"
          />

          {/* Ledger grid lines */}
          <g strokeWidth="0.75" strokeOpacity="0.25">
            <line x1="15.5" y1="6.5" x2="15.5" y2="28.5" />
            <line x1="22" y1="6.5" x2="22" y2="28.5" />
            <line x1="28.5" y1="6.5" x2="28.5" y2="28.5" />
            <line x1="9" y1="12" x2="35" y2="12" />
            <line x1="9" y1="17.5" x2="35" y2="17.5" />
            <line x1="9" y1="23" x2="35" y2="23" />
          </g>

          {/* Upward trend line */}
          <polyline
            points="10.5,24.5 16.5,16.5 23.5,20.5 29,11"
            strokeWidth="1.65"
            className="stroke-[#2563EB] dark:stroke-[#60A5FA]"
          />
          <circle
            cx="29"
            cy="11"
            r="1.2"
            className="fill-[#2563EB] stroke-[#2563EB] dark:fill-[#60A5FA] dark:stroke-[#60A5FA]"
          />

          {/* Bottom-left stacked currency bills */}
          <rect
            x="4"
            y="32"
            width="21.5"
            height="6.5"
            rx="1"
            className="fill-[#DED6CA] dark:fill-[#2B2623]"
          />
          <rect
            x="4"
            y="29.5"
            width="21.5"
            height="6.5"
            rx="1"
            className="fill-[#2563EB]/20 stroke-[#2563EB] dark:fill-[#60A5FA]/20 dark:stroke-[#60A5FA]"
          />
          <ellipse
            cx="14.75"
            cy="32.75"
            rx="2.6"
            ry="1.6"
            strokeWidth="1"
            className="fill-[#FAF8F5] stroke-[#2563EB] dark:fill-[#1C1917] dark:stroke-[#60A5FA]"
          />

          {/* Bottom-right tall coin stack */}
          <ellipse cx="35" cy="33.5" rx="5" ry="1.9" className="fill-[#DED6CA] dark:fill-[#2B2623]" />
          <ellipse cx="35" cy="30.2" rx="5" ry="1.9" className="fill-[#DED6CA] dark:fill-[#2B2623]" />
          <ellipse cx="35" cy="26.9" rx="5" ry="1.9" className="fill-[#DED6CA] dark:fill-[#2B2623]" />
          <ellipse cx="35" cy="23.6" rx="5" ry="1.9" className="fill-[#DED6CA] dark:fill-[#2B2623]" />
          <ellipse cx="35" cy="20.3" rx="5" ry="1.9" className="fill-[#FAF8F5] dark:fill-[#1C1917]" />

          {/* Companion foreground coin stack */}
          <ellipse cx="29.2" cy="36.8" rx="5" ry="1.9" className="fill-[#DED6CA] dark:fill-[#2B2623]" />
          <ellipse cx="29.2" cy="33.8" rx="5" ry="1.9" className="fill-[#DED6CA] dark:fill-[#2B2623]" />
          <ellipse cx="29.2" cy="30.8" rx="5" ry="1.9" className="fill-[#FAF8F5] dark:fill-[#1C1917]" />
        </g>
      )}

      {type === 'ship' && (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Old-world sailing ship (caravel / galleon silhouette) */}
          {/* Masts & bowsprit */}
          <line x1="18" y1="6" x2="18" y2="24" />
          <line x1="28.5" y1="9.5" x2="28.5" y2="23.5" />
          <line x1="33.5" y1="22.5" x2="39.5" y2="18" />

          {/* Masthead pennant */}
          <polygon
            points="18,6 22.8,7.6 18,9.2"
            className="fill-[#2563EB]/25 stroke-[#2563EB] dark:fill-[#60A5FA]/25 dark:stroke-[#60A5FA]"
          />

          {/* Billowing square sails */}
          <path
            d="M13.5 10.2 C16.5 11 19.5 11 22.5 10.2 C23.8 12.2 23.8 13.6 22.5 15.2 C19.5 15.8 16.5 15.8 13.5 15.2 C14.7 13.6 14.7 12.2 13.5 10.2 Z"
            className="fill-[#FAF8F5] dark:fill-[#1C1917]"
          />
          <path
            d="M12 16.8 C15.8 17.8 20.2 17.8 24 16.8 C25.5 19.3 25.5 21 24 23 C20.2 23.8 15.8 23.8 12 23 C13.4 21 13.4 19.3 12 16.8 Z"
            className="fill-[#FAF8F5] dark:fill-[#1C1917]"
          />
          <path
            d="M25 13.2 C27.2 14 29.8 14 32 13.2 C33.3 16.2 33.3 18.6 32 21.4 C29.6 22.1 27.2 22.1 25 21.4 C26.2 18.6 26.2 16.2 25 13.2 Z"
            className="fill-[#FAF8F5] dark:fill-[#1C1917]"
          />

          {/* Foresail / jib */}
          <polygon
            points="28.5,11 38,19 31.5,22"
            className="fill-[#2563EB]/20 stroke-[#2563EB] dark:fill-[#60A5FA]/20 dark:stroke-[#60A5FA]"
          />

          {/* High-stern hull */}
          <path
            d="M7 20 L12 21.2 L12.8 24 L29 24 L31 22 L35 21.5 L31.5 31.5 L10.5 31.5 Z"
            className="fill-[#DED6CA] dark:fill-[#2B2623]"
          />
          <line x1="9" y1="27.2" x2="32.2" y2="27.2" strokeWidth="1" strokeOpacity="0.65" />

          {/* Waterline waves */}
          <path
            d="M5.5 32.5 Q9.8 30.7 14 32.5 T22.5 32.5 T31 32.5 T38.5 32.5"
            className="stroke-[#2563EB] dark:stroke-[#60A5FA]"
          />
          <path
            d="M9.5 36.5 Q13.8 35 18 36.5 T26.5 36.5 T34.5 36.5"
            className="stroke-[#2563EB] dark:stroke-[#60A5FA]"
            strokeOpacity="0.7"
          />
        </g>
      )}

      {type === 'profile' && (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Editorial framed person profile dossier */}
          <rect
            x="10.5"
            y="7.5"
            width="26.5"
            height="31.5"
            rx="2.5"
            className="fill-[#DED6CA] dark:fill-[#2B2623]"
          />
          <rect
            x="7"
            y="5"
            width="26.5"
            height="31.5"
            rx="2.5"
            className="fill-[#FAF8F5] dark:fill-[#1C1917]"
          />

          {/* Portrait window */}
          <rect
            x="10.25"
            y="8.25"
            width="20"
            height="19.5"
            rx="1.5"
            strokeWidth="1.15"
            className="fill-[#2563EB]/12 stroke-[#2563EB] dark:fill-[#60A5FA]/15 dark:stroke-[#60A5FA]"
          />
          {/* Person bust */}
          <path
            d="M12.6 27.75 C13.1 23.9 15.8 22.1 18.7 21.8 L18.7 19.5 H21.8 L21.8 21.8 C24.7 22.1 27.4 23.9 27.9 27.75 Z"
            className="fill-[#FAF8F5] dark:fill-[#1C1917]"
          />
          <polyline
            points="17.7,22 20.25,25.4 22.8,22"
            strokeWidth="1.15"
            className="stroke-[#2563EB] dark:stroke-[#60A5FA]"
          />
          <circle
            cx="20.25"
            cy="15.8"
            r="3.9"
            className="fill-[#DED6CA] dark:fill-[#2B2623]"
          />
          <rect
            x="10.25"
            y="8.25"
            width="20"
            height="19.5"
            rx="1.5"
            strokeWidth="1.15"
            className="stroke-[#2563EB] dark:stroke-[#60A5FA]"
          />

          {/* Profile summary lines */}
          <line x1="10.5" y1="30.8" x2="29.5" y2="30.8" />
          <line
            x1="10.5"
            y1="33.6"
            x2="23.5"
            y2="33.6"
            className="stroke-[#2563EB] dark:stroke-[#60A5FA]"
          />
        </g>
      )}

      {type === 'cubes' && (
        <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
          {/* Impossible Penrose Tribar */}
          <polygon
            points="22,6 37,32 7,32"
            className="fill-none"
            strokeOpacity="0.25"
          />
          <polygon
            points="22,6 26.5,14 14.5,35 7,32"
            className="fill-[#FAF8F5] dark:fill-[#1C1917]"
          />
          <polygon
            points="22,6 37,32 29.5,35 19.5,17.5"
            className="fill-[#DED6CA] dark:fill-[#2B2623]"
          />
          <polygon
            points="7,32 37,32 33,37 11,37"
            className="fill-[#2563EB]/25 dark:fill-[#60A5FA]/25"
            stroke="#2563EB"
          />
        </g>
      )}
    </svg>
  );
}
