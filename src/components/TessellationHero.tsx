import { useState } from 'react';
import { RefreshCw } from 'lucide-react';

type StudyMode = 'tessellation' | 'tribar' | 'wireframe';

interface TessellationHeroProps {
  onExploreProjects: () => void;
}

export function TessellationHero({ onExploreProjects }: TessellationHeroProps) {
  const [mode, setMode] = useState<StudyMode>('tessellation');
  const [inverted, setInverted] = useState<boolean>(false);
  const [hoveredCube, setHoveredCube] = useState<string | null>(null);
  const [activeBeam, setActiveBeam] = useState<number | null>(null);

  const rows = 4;
  const cols = 4;
  const size = 42;
  const dx = size * Math.sqrt(3);
  const dy = size * 1.5;

  const cubes: { id: string; cx: number; cy: number; row: number; col: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const offsetX = r % 2 === 1 ? dx / 2 : 0;
      const cx = 64 + c * dx + offsetX;
      const cy = 62 + r * dy;
      cubes.push({ id: `${r}-${c}`, cx, cy, row: r, col: c });
    }
  }

  return (
    <aside
      aria-label="M.C. Escher inspired geometric optical illusion study"
      className="flex h-full flex-col justify-between rounded-xl border border-[#DFD8CE] bg-[#F1ECE4] p-6 dark:border-[#2C2825] dark:bg-[#1C1917]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFD8CE] pb-4 dark:border-[#2C2825]">
        <div>
          <p className="text-xs font-medium text-[#5E5650] dark:text-[#A89E95]">
            Escher Labs · Optical Study
          </p>
          <p className="mt-0.5 text-sm font-semibold text-[#181615] dark:text-[#F5F1EB]">
            {mode === 'tessellation' && (inverted ? 'Convex Tessellation' : 'Concave Inversion')}
            {mode === 'tribar' && 'Impossible Tribar'}
            {mode === 'wireframe' && (inverted ? 'Inverted Lattice' : 'Isometric Lattice')}
          </p>
        </div>

        <div
          className="inline-flex items-center rounded-md border border-[#D8D0C5] bg-[#FAF8F5] p-0.5 dark:border-[#342F2B] dark:bg-[#141211]"
          role="group"
          aria-label="Geometric study mode"
        >
          <button
            type="button"
            onClick={() => setMode('tessellation')}
            className={`whitespace-nowrap shrink-0 rounded px-2.5 py-1 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              mode === 'tessellation'
                ? 'bg-[#181615] text-[#FAF8F5] dark:bg-[#F5F1EB] dark:text-[#181615]'
                : 'text-[#5E5650] hover:text-[#181615] dark:text-[#A89E95] dark:hover:text-[#F5F1EB]'
            }`}
          >
            Cubes
          </button>
          <button
            type="button"
            onClick={() => setMode('wireframe')}
            className={`whitespace-nowrap shrink-0 rounded px-2.5 py-1 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              mode === 'wireframe'
                ? 'bg-[#181615] text-[#FAF8F5] dark:bg-[#F5F1EB] dark:text-[#181615]'
                : 'text-[#5E5650] hover:text-[#181615] dark:text-[#A89E95] dark:hover:text-[#F5F1EB]'
            }`}
          >
            Grid
          </button>
          <button
            type="button"
            onClick={() => setMode('tribar')}
            className={`whitespace-nowrap shrink-0 rounded px-2.5 py-1 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              mode === 'tribar'
                ? 'bg-[#181615] text-[#FAF8F5] dark:bg-[#F5F1EB] dark:text-[#181615]'
                : 'text-[#5E5650] hover:text-[#181615] dark:text-[#A89E95] dark:hover:text-[#F5F1EB]'
            }`}
          >
            Tribar
          </button>
        </div>
      </div>

      <div className="my-4 flex items-center justify-center">
        {mode === 'tribar' ? (
          <svg
            viewBox="0 0 380 315"
            className="w-full max-w-[380px] select-none"
            role="img"
            aria-label="Interactive Penrose impossible triangle lithograph"
          >
            <defs>
              <pattern
                id="litho-hatch-tribar"
                width="6"
                height="6"
                patternTransform="rotate(35 0 0)"
                patternUnits="userSpaceOnUse"
              >
                <line x1="0" y1="0" x2="0" y2="6" stroke="#181615" strokeWidth="1.4" strokeOpacity="0.32" />
              </pattern>
            </defs>

            {/* Subtle background isometric horizon frame */}
            <polygon
              points="190,18 345,286 35,286"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeDasharray="4 4"
              className="text-[#BDB3A6] dark:text-[#3A3531]"
            />

            {/* Beam 1: Left ascending bar */}
            <g
              onMouseEnter={() => setActiveBeam(1)}
              onMouseLeave={() => setActiveBeam(null)}
              onClick={() => setInverted((v) => !v)}
              className="cursor-pointer transition-opacity duration-150"
            >
              <polygon
                points="190,34 222,88 124,258 62,258"
                fill={activeBeam === 1 ? '#2563EB' : inverted ? '#272321' : '#FAF8F5'}
                stroke="#181615"
                strokeWidth="1.5"
                strokeLinejoin="round"
                className="transition-colors duration-150"
              />
              {!inverted && activeBeam !== 1 && (
                <polygon points="190,34 222,88 124,258 62,258" fill="url(#litho-hatch-tribar)" />
              )}
            </g>

            {/* Beam 2: Right descending bar */}
            <g
              onMouseEnter={() => setActiveBeam(2)}
              onMouseLeave={() => setActiveBeam(null)}
              onClick={() => setInverted((v) => !v)}
              className="cursor-pointer transition-opacity duration-150"
            >
              <polygon
                points="190,34 318,258 286,288 158,64"
                fill={activeBeam === 2 ? '#1D4ED8' : inverted ? '#FAF8F5' : '#D7CEC2'}
                stroke="#181615"
                strokeWidth="1.5"
                strokeLinejoin="round"
                className="transition-colors duration-150"
              />
            </g>

            {/* Beam 3: Base horizontal bar */}
            <g
              onMouseEnter={() => setActiveBeam(3)}
              onMouseLeave={() => setActiveBeam(null)}
              onClick={() => setInverted((v) => !v)}
              className="cursor-pointer transition-opacity duration-150"
            >
              <polygon
                points="62,258 256,258 286,288 92,288"
                fill={activeBeam === 3 ? '#1E40AF' : inverted ? '#D7CEC2' : '#272321'}
                stroke="#181615"
                strokeWidth="1.5"
                strokeLinejoin="round"
                className="transition-colors duration-150"
              />
            </g>

            {/* Inner triangular void lines for crisp impossible junction */}
            <polygon
              points="190,118 238,202 142,202"
              fill="none"
              stroke="#2563EB"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg
            viewBox="0 0 380 315"
            className="w-full max-w-[380px] select-none"
            role="img"
            aria-label="Interactive isometric cube tessellation with convex-concave inversion"
          >
            <defs>
              <pattern
                id="litho-hatch-cubes"
                width="5"
                height="5"
                patternTransform="rotate(45 0 0)"
                patternUnits="userSpaceOnUse"
              >
                <line x1="0" y1="0" x2="0" y2="5" stroke="#181615" strokeWidth="1.35" strokeOpacity="0.4" />
              </pattern>
            </defs>

            {cubes.map(({ id, cx, cy, row, col }) => {
              const h = size;
              const w = (size * Math.sqrt(3)) / 2;
              const isHovered = hoveredCube === id;
              const isAccentNode = (row === 1 && col === 2) || (row === 2 && col === 1);

              const topPts = `${cx},${cy - h} ${cx + w},${cy - h / 2} ${cx},${cy} ${cx - w},${cy - h / 2}`;
              const leftPts = `${cx - w},${cy - h / 2} ${cx},${cy} ${cx},${cy + h} ${cx - w},${cy + h / 2}`;
              const rightPts = `${cx},${cy} ${cx + w},${cy - h / 2} ${cx + w},${cy + h / 2} ${cx},${cy + h}`;

              // Inverted Necker-cube faces (opposite internal corner inside the same hexagon)
              const hexPts = `${cx},${cy - h} ${cx + w},${cy - h / 2} ${cx + w},${cy + h / 2} ${cx},${cy + h} ${cx - w},${cy + h / 2} ${cx - w},${cy - h / 2}`;
              const invBottomFillPts = `${cx},${cy} ${cx + w},${cy + h / 2} ${cx},${cy + h} ${cx - w},${cy + h / 2}`;

              // Convex vs Concave optical depth inversion
              const lightFace = '#FAF8F5';
              const midFace = '#D5CBC0';
              const darkFace = '#272321';

              const cubesInverted = !inverted;

              const topFill =
                mode === 'wireframe'
                  ? 'transparent'
                  : isHovered || isAccentNode
                    ? '#2563EB'
                    : cubesInverted
                      ? darkFace
                      : lightFace;

              const leftFill =
                mode === 'wireframe'
                  ? 'transparent'
                  : isHovered || isAccentNode
                    ? '#1D4ED8'
                    : cubesInverted
                      ? lightFace
                      : midFace;

              const rightFill =
                mode === 'wireframe'
                  ? 'transparent'
                  : isHovered || isAccentNode
                    ? '#1E3A8A'
                    : cubesInverted
                      ? midFace
                      : darkFace;

              const strokeColor =
                mode === 'wireframe'
                  ? isHovered || isAccentNode
                    ? '#2563EB'
                    : 'currentColor'
                  : '#181615';

              return (
                <g
                  key={id}
                  onMouseEnter={() => setHoveredCube(id)}
                  onMouseLeave={() => setHoveredCube(null)}
                  onClick={() => setInverted((prev) => !prev)}
                  className="cursor-pointer text-[#6F665E] transition-transform duration-150 dark:text-[#8E847B]"
                  style={{
                    transform: isHovered ? 'translateY(-3px)' : 'translateY(0px)',
                  }}
                >
                  {mode === 'wireframe' ? (
                    <>
                      {/* Subtle fill on the active front/recessed plane to reinforce depth */}
                      <polygon
                        points={inverted ? invBottomFillPts : topPts}
                        fill={isHovered || isAccentNode ? '#2563EB' : 'currentColor'}
                        fillOpacity={isHovered ? 0.16 : isAccentNode ? 0.12 : inverted ? 0.08 : 0}
                        className="transition-all duration-200"
                      />
                      {/* Dashed hidden back-ribs showing the opposite Necker corner */}
                      <g
                        stroke={isHovered || isAccentNode ? '#2563EB' : 'currentColor'}
                        strokeWidth={0.85}
                        strokeOpacity={0.32}
                        strokeDasharray="2.5 2.5"
                        strokeLinecap="round"
                      >
                        {inverted ? (
                          <>
                            <line x1={cx} y1={cy} x2={cx - w} y2={cy - h / 2} />
                            <line x1={cx} y1={cy} x2={cx + w} y2={cy - h / 2} />
                            <line x1={cx} y1={cy} x2={cx} y2={cy + h} />
                          </>
                        ) : (
                          <>
                            <line x1={cx} y1={cy} x2={cx} y2={cy - h} />
                            <line x1={cx} y1={cy} x2={cx - w} y2={cy + h / 2} />
                            <line x1={cx} y1={cy} x2={cx + w} y2={cy + h / 2} />
                          </>
                        )}
                      </g>
                      {/* Outer hexagon shell */}
                      <polygon
                        points={hexPts}
                        fill="transparent"
                        stroke={strokeColor}
                        strokeWidth={isHovered || isAccentNode ? 1.35 : 1.15}
                        strokeLinejoin="round"
                        className="transition-colors duration-200"
                      />
                      {/* Solid foreground Y-junction (flips 180° when inverted) */}
                      <g
                        stroke={strokeColor}
                        strokeWidth={isHovered || isAccentNode ? 1.35 : 1.15}
                        strokeLinecap="round"
                        className="transition-colors duration-200"
                      >
                        {inverted ? (
                          <>
                            <line x1={cx} y1={cy} x2={cx} y2={cy - h} />
                            <line x1={cx} y1={cy} x2={cx - w} y2={cy + h / 2} />
                            <line x1={cx} y1={cy} x2={cx + w} y2={cy + h / 2} />
                          </>
                        ) : (
                          <>
                            <line x1={cx} y1={cy} x2={cx - w} y2={cy - h / 2} />
                            <line x1={cx} y1={cy} x2={cx + w} y2={cy - h / 2} />
                            <line x1={cx} y1={cy} x2={cx} y2={cy + h} />
                          </>
                        )}
                      </g>
                    </>
                  ) : (
                    <>
                      <polygon
                        points={topPts}
                        fill={topFill}
                        stroke={strokeColor}
                        strokeWidth={1.1}
                        strokeLinejoin="round"
                        className="transition-colors duration-200"
                      />
                      <polygon
                        points={leftPts}
                        fill={leftFill}
                        stroke={strokeColor}
                        strokeWidth={1.1}
                        strokeLinejoin="round"
                        className="transition-colors duration-200"
                      />
                      {!isHovered && !isAccentNode && (
                        <polygon
                          points={cubesInverted ? rightPts : leftPts}
                          fill="url(#litho-hatch-cubes)"
                          className="pointer-events-none"
                        />
                      )}
                      <polygon
                        points={rightPts}
                        fill={rightFill}
                        stroke={strokeColor}
                        strokeWidth={1.1}
                        strokeLinejoin="round"
                        className="transition-colors duration-200"
                      />
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DFD8CE] pt-4 dark:border-[#2C2825]">
        <button
          type="button"
          onClick={() => setInverted((prev) => !prev)}
          className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded border border-[#D8D0C5] bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium text-[#181615] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-[#342F2B] dark:bg-[#141211] dark:text-[#F5F1EB] dark:hover:bg-[#24201E]"
        >
          <RefreshCw className="h-3 w-3" aria-hidden="true" />
          Invert
        </button>

        <button
          type="button"
          onClick={onExploreProjects}
          className="whitespace-nowrap shrink-0 text-xs font-semibold text-[#2563EB] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:text-[#60A5FA]"
        >
          Projects →
        </button>
      </div>
    </aside>
  );
}
