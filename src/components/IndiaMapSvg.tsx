import React, { useMemo, useState } from 'react';
import {
  indiaGeoPath,
  MAP_HEIGHT,
  MAP_WIDTH,
  projectLonLat,
  STATE_ABBR,
} from '../data/indiaProjection';
import { INDIA_STATES_GEO } from '../data/indiaStatesGeo';
import { IndiaMapItem } from '../types/syllabus';

export type MapRegionZoom = 'all' | 'north' | 'west' | 'east' | 'south';

const REGION_VIEWBOX: Record<MapRegionZoom, string> = {
  all: `0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`,
  north: '80 10 300 280',
  west: '20 185 270 300',
  east: '265 135 330 300',
  south: '100 350 285 305',
};

interface IndiaMapSvgProps {
  items: IndiaMapItem[];
  selectedItemId: string | null;
  selectedStateFilter?: string | null;
  highlightedIds?: string[];
  revealLabels?: boolean;
  quizPinLabels?: Record<string, string>;
  correctItemId?: string | null;
  wrongItemId?: string | null;
  showRivers?: boolean;
  showSoilZones?: boolean;
  onSelectItem: (item: IndiaMapItem) => void;
  onSelectState?: (stateName: string) => void;
}

function toProjectedPath(coords: [number, number][], close = true): string {
  const pts = coords.map(([lon, lat]) => {
    const { x, y } = projectLonLat(lon, lat);
    return `${x},${y}`;
  });
  return `M ${pts.join(' L ')}${close ? ' Z' : ''}`;
}

const RIVERS: { name: string; coords: [number, number][] }[] = [
  {
    name: 'Sutlej',
    coords: [
      [79.0, 31.8],
      [77.5, 31.4],
      [76.43, 31.41],
      [74.9, 31.0],
    ],
  },
  {
    name: 'Ganga',
    coords: [
      [78.48, 30.38],
      [78.38, 28.16],
      [80.33, 26.45],
      [83.0, 25.3],
      [86.5, 25.3],
      [88.36, 22.57],
    ],
  },
  {
    name: 'Narmada',
    coords: [
      [81.7, 22.7],
      [78.5, 22.7],
      [75.5, 22.2],
      [73.75, 21.83],
      [72.6, 21.65],
    ],
  },
  {
    name: 'Mahanadi',
    coords: [
      [81.9, 20.5],
      [83.87, 21.57],
      [85.8, 20.5],
      [86.67, 20.27],
    ],
  },
  {
    name: 'Krishna',
    coords: [
      [73.7, 17.9],
      [76.8, 16.3],
      [79.31, 16.57],
      [80.9, 15.8],
    ],
  },
  {
    name: 'Tungabhadra',
    coords: [
      [75.4, 13.8],
      [76.33, 15.26],
      [77.8, 16.0],
    ],
  },
];

const STATE_SHADE_BY_CODE: Record<string, string> = {
  '01': '#FAF8F3',
  '38': '#F3F0E8',
  '02': '#EFF4FB',
  '03': '#FAF8F3',
  '05': '#F3F0E8',
  '06': '#EFF4FB',
  '07': '#E5E0D5',
  '08': '#FFFFFF',
  '09': '#FAF8F3',
  '10': '#F3F0E8',
  '11': '#EFF4FB',
  '12': '#FAF8F3',
  '13': '#F3F0E8',
  '14': '#EFF4FB',
  '15': '#FAF8F3',
  '16': '#F3F0E8',
  '17': '#EFF4FB',
  '18': '#FFFFFF',
  '19': '#EFF4FB',
  '20': '#FFFFFF',
  '21': '#FAF8F3',
  '22': '#EFF4FB',
  '23': '#F3F0E8',
  '24': '#FAF8F3',
  '27': '#FFFFFF',
  '29': '#F3F0E8',
  '30': '#EFF4FB',
  '32': '#FAF8F3',
  '33': '#FFFFFF',
  '36': '#FAF8F3',
  '37': '#EFF4FB',
};

const SOIL_STATE_COLORS: Record<string, string> = {
  '38': 'rgba(16, 185, 129, 0.22)',
  '01': 'rgba(16, 185, 129, 0.22)',
  '02': 'rgba(16, 185, 129, 0.22)',
  '05': 'rgba(16, 185, 129, 0.22)',
  '11': 'rgba(16, 185, 129, 0.22)',
  '12': 'rgba(16, 185, 129, 0.22)',
  '03': 'rgba(234, 179, 8, 0.24)',
  '06': 'rgba(234, 179, 8, 0.24)',
  '09': 'rgba(234, 179, 8, 0.24)',
  '10': 'rgba(234, 179, 8, 0.24)',
  '19': 'rgba(234, 179, 8, 0.24)',
  '18': 'rgba(234, 179, 8, 0.24)',
  '08': 'rgba(245, 158, 11, 0.26)',
  '24': 'rgba(71, 85, 105, 0.20)',
  '23': 'rgba(71, 85, 105, 0.22)',
  '27': 'rgba(71, 85, 105, 0.24)',
  '22': 'rgba(239, 68, 68, 0.18)',
  '21': 'rgba(239, 68, 68, 0.18)',
  '20': 'rgba(239, 68, 68, 0.18)',
  '36': 'rgba(239, 68, 68, 0.18)',
  '37': 'rgba(239, 68, 68, 0.18)',
  '29': 'rgba(239, 68, 68, 0.16)',
  '33': 'rgba(239, 68, 68, 0.18)',
  '32': 'rgba(180, 83, 9, 0.25)',
  '17': 'rgba(180, 83, 9, 0.25)',
};

const LABEL_ADJUST: Record<string, [number, number]> = {
  'Dadra and Nagar Haveli and Daman and Diu': [-12, 6],
  Delhi: [14, -4],
  Chandigarh: [-10, -6],
  Haryana: [-6, 4],
  Punjab: [-4, 2],
  Goa: [-14, 4],
  Sikkim: [0, -10],
  Tripura: [-4, 12],
  Mizoram: [12, 6],
  Manipur: [16, 0],
  Nagaland: [18, -4],
  Meghalaya: [0, 8],
  'West Bengal': [-4, 12],
  Kerala: [-10, 4],
  Puducherry: [14, 4],
  'Andaman and Nicobar Islands': [-16, 0],
  Lakshadweep: [-16, 0],
};

const HIDE_DEFAULT_ABBR = new Set([
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Puducherry',
  'Delhi',
]);

const CATEGORY_COLORS: Record<string, string> = {
  'history-inc': '#9A3412',
  'history-satyagraha': '#DC2626',
  dams: '#0284C7',
  soils: '#B45309',
  crops: '#15803D',
  'minerals-iron-coal': '#475569',
  'energy-oil-power': '#6D28D9',
  'industries-textile-steel': '#1E3A8A',
  'software-parks': '#0F766E',
  'ports-airports': '#0369A1',
};

export const IndiaMapSvg: React.FC<IndiaMapSvgProps> = ({
  items,
  selectedItemId,
  selectedStateFilter = null,
  highlightedIds,
  revealLabels = true,
  quizPinLabels,
  correctItemId,
  wrongItemId,
  showRivers = true,
  showSoilZones = false,
  onSelectItem,
  onSelectState,
}) => {
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [showStateAbbrs, setShowStateAbbrs] = useState<boolean>(true);
  const [regionZoom, setRegionZoom] = useState<MapRegionZoom>('all');

  const renderedStates = useMemo(() => {
    return INDIA_STATES_GEO.features.map((feature) => {
      const pathD = indiaGeoPath(feature) || '';
      const centroid = indiaGeoPath.centroid(feature);
      const name = feature.properties.name;
      const code = feature.properties.code;
      const abbr = STATE_ABBR[name] || '';
      const adj = LABEL_ADJUST[name] || [0, 0];

      return {
        name,
        code,
        abbr,
        pathD,
        cx: Number.isFinite(centroid[0]) ? centroid[0] + adj[0] : 0,
        cy: Number.isFinite(centroid[1]) ? centroid[1] + adj[1] : 0,
      };
    });
  }, []);

  const tropicY1 = projectLonLat(68.2, 23.43).y;
  const tropicY2 = projectLonLat(97.0, 23.43).y;
  const pinScale = regionZoom === 'all' ? 1 : 0.62;

  return (
    <div className="relative w-full bg-[#EFF5F9] dark:bg-zinc-900/90 border border-[#DDD6C8] dark:border-zinc-700/80 rounded-xl overflow-hidden shadow-xs">
      {/* Top Cartographic Control Strip */}
      <div className="px-3.5 py-2.5 bg-white/95 dark:bg-zinc-900/90 border-b border-[#E5E0D5] dark:border-zinc-700/80 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="text-stone-700 dark:text-zinc-200 font-medium min-w-0 truncate">
          {hoveredState ? (
            <span>
              State / UT:{' '}
              <strong className="text-[#1E3A8A] dark:text-sky-400">
                {hoveredState} ({STATE_ABBR[hoveredState] || ''})
              </strong>
            </span>
          ) : selectedStateFilter ? (
            <span>
              Filtered State:{' '}
              <strong className="text-[#1E3A8A] dark:text-sky-400">{selectedStateFilter}</strong>
            </span>
          ) : (
            <span className="text-stone-500 dark:text-zinc-400">
              {onSelectState
                ? 'Click any state to filter sites · Use region zoom for dense clusters'
                : 'Hover any state to inspect its border & name'}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <div className="flex items-center gap-0.5 p-0.5 bg-[#F5F2EB] dark:bg-zinc-800 rounded-md">
            {(
              [
                ['all', 'All'],
                ['north', 'N'],
                ['west', 'W'],
                ['east', 'E'],
                ['south', 'S'],
              ] as [MapRegionZoom, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setRegionZoom(key)}
                title={`Zoom: ${key.toUpperCase()}`}
                className={`px-2 py-0.5 text-[11px] font-mono font-medium rounded transition-colors cursor-pointer ${
                  regionZoom === key
                    ? 'bg-white dark:bg-zinc-700 text-[#1E3A8A] dark:text-sky-300 shadow-xs'
                    : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowStateAbbrs((prev) => !prev)}
            className="px-2.5 py-1 text-[11px] font-medium text-stone-700 dark:text-zinc-200 bg-[#F5F2EB] dark:bg-zinc-800 hover:bg-[#EAE4D7] dark:hover:bg-zinc-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showStateAbbrs ? 'Hide Codes' : 'State Codes'}
          </button>
        </div>
      </div>

      <svg
        viewBox={REGION_VIEWBOX[regionZoom]}
        className="w-full h-auto max-h-[650px] select-none transition-all duration-200"
        role="img"
        aria-label="Official Political Map of India showing all 28 States and 8 Union Territories"
      >
        {/* Subtle Ocean & Graticule */}
        <g stroke="#CBD5E1" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.55">
          {[120, 240, 360, 480].map((y) => (
            <line key={`lat-${y}`} x1="16" y1={y} x2={MAP_WIDTH - 16} y2={y} />
          ))}
          {[120, 240, 360, 480].map((x) => (
            <line key={`lon-${x}`} x1={x} y1="16" x2={x} y2={MAP_HEIGHT - 16} />
          ))}
        </g>

        {/* All 36 Indian States & Union Territories */}
        <g>
          {renderedStates.map((st) => {
            const isHovered = hoveredState === st.name;
            const isSelectedState = selectedStateFilter === st.name;
            const defaultFill = STATE_SHADE_BY_CODE[st.code] || '#FAF8F3';
            const soilFill = showSoilZones ? SOIL_STATE_COLORS[st.code] : undefined;

            return (
              <path
                key={st.code + st.name}
                d={st.pathD}
                fill={
                  isSelectedState
                    ? '#DBEAFE'
                    : isHovered
                    ? '#E0E7FF'
                    : soilFill || defaultFill
                }
                stroke={isSelectedState || isHovered ? '#1E3A8A' : '#64748B'}
                strokeWidth={isSelectedState || isHovered ? 1.25 : 0.7}
                strokeLinejoin="round"
                onMouseEnter={() => setHoveredState(st.name)}
                onMouseLeave={() => setHoveredState(null)}
                onClick={() => onSelectState?.(st.name)}
                className={`transition-colors duration-100 ${
                  onSelectState ? 'cursor-pointer' : ''
                }`}
              >
                <title>{st.name}</title>
              </path>
            );
          })}
        </g>

        {/* Tropic of Cancer */}
        <line
          x1="28"
          y1={tropicY1}
          x2={MAP_WIDTH - 24}
          y2={tropicY2}
          stroke="#94A3B8"
          strokeWidth="0.8"
          strokeDasharray="6 4"
          pointerEvents="none"
        />
        <text
          x="32"
          y={tropicY1 - 5}
          fontSize="8.5"
          fill="#64748B"
          fontFamily="IBM Plex Mono, monospace"
          pointerEvents="none"
        >
          Tropic of Cancer (23°30′N)
        </text>

        {/* Major CBSE Syllabus Rivers */}
        {showRivers && (
          <g
            fill="none"
            stroke="#0284C7"
            strokeWidth={1.4 * pinScale}
            strokeLinecap="round"
            opacity="0.72"
            pointerEvents="none"
          >
            {RIVERS.map((r) => (
              <path key={r.name} d={toProjectedPath(r.coords, false)} />
            ))}
          </g>
        )}

        {/* State Abbreviations */}
        {showStateAbbrs && (
          <g pointerEvents="none">
            {renderedStates.map((st) => {
              if (!st.abbr || HIDE_DEFAULT_ABBR.has(st.name) || st.cx === 0) return null;
              return (
                <text
                  key={`lbl-${st.code}`}
                  x={st.cx}
                  y={st.cy}
                  textAnchor="middle"
                  fontSize={8 * (regionZoom === 'all' ? 1 : 0.85)}
                  fontWeight="600"
                  fill="#475569"
                  opacity="0.82"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {st.abbr}
                </text>
              );
            })}
          </g>
        )}

        {/* Marine Labels & Compass Rose (Visible on Full India View) */}
        {regionZoom === 'all' && (
          <g pointerEvents="none">
            <text x="52" y="475" fontSize="10" fill="#64748B" fontStyle="italic">
              Arabian Sea
            </text>
            <text x="365" y="475" fontSize="10" fill="#64748B" fontStyle="italic">
              Bay of Bengal
            </text>
            <text x="210" y="642" fontSize="10" fill="#64748B" fontStyle="italic">
              Indian Ocean
            </text>

            {/* Minimal Cartographic Compass Rose */}
            <g transform="translate(546, 56)" opacity="0.72">
              <circle cx="0" cy="0" r="14" fill="none" stroke="#64748B" strokeWidth="0.8" />
              <path d="M 0 -18 L 3 -3 L 0 -6 L -3 -3 Z" fill="#1E3A8A" />
              <path d="M 0 18 L 3 3 L 0 6 L -3 3 Z" fill="#94A3B8" />
              <line x1="-12" y1="0" x2="12" y2="0" stroke="#94A3B8" strokeWidth="0.7" />
              <text
                x="0"
                y="-21"
                textAnchor="middle"
                fontSize="8"
                fontWeight="700"
                fill="#1E3A8A"
                fontFamily="IBM Plex Mono, monospace"
              >
                N
              </text>
            </g>
          </g>
        )}

        {/* Interactive CBSE Map Pins */}
        {items.map((item) => {
          const isSelected = selectedItemId === item.id;
          const isCorrect = correctItemId === item.id;
          const isWrong = wrongItemId === item.id;
          const isDimmed =
            highlightedIds && highlightedIds.length > 0 && !highlightedIds.includes(item.id);
          const quizCode = quizPinLabels?.[item.id];
          const baseColor = CATEGORY_COLORS[item.category] || '#1E3A8A';

          const fill = isCorrect
            ? '#059669'
            : isWrong
            ? '#DC2626'
            : isSelected
            ? '#1E3A8A'
            : baseColor;

          const baseRadius = isSelected || isCorrect || isWrong || quizCode ? 7.5 : 5;
          const radius = baseRadius * pinScale;

          return (
            <g
              key={item.id}
              transform={`translate(${item.x}, ${item.y})`}
              onClick={(e) => {
                e.stopPropagation();
                onSelectItem(item);
              }}
              className="cursor-pointer group"
              style={{ opacity: isDimmed ? 0.25 : 1 }}
              role="button"
              tabIndex={0}
              aria-label={quizCode ? `Map Point ${quizCode}` : `${item.name}, ${item.state}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectItem(item);
                }
              }}
            >
              <circle cx="0" cy="0" r={14 * pinScale} fill="transparent" />

              {(isSelected || isCorrect) && (
                <circle
                  cx="0"
                  cy="0"
                  r={12 * pinScale}
                  fill="none"
                  stroke={isCorrect ? '#059669' : '#1E3A8A'}
                  strokeWidth={1.6 * pinScale}
                  opacity="0.55"
                />
              )}

              <circle
                cx="0"
                cy="0"
                r={radius}
                fill={fill}
                stroke="#FFFFFF"
                strokeWidth={1.6 * pinScale}
              />

              {quizCode && (
                <text
                  x="0"
                  y={3.3 * pinScale}
                  textAnchor="middle"
                  fontSize={9 * pinScale}
                  fontWeight="700"
                  fill="#FFFFFF"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {quizCode}
                </text>
              )}

              {((isSelected && (!quizCode || revealLabels)) || (revealLabels && !quizCode)) && (
                <g transform={`translate(${10 * pinScale}, ${3 * pinScale}) scale(${pinScale})`}>
                  <rect
                    x="-2"
                    y="-10"
                    width={Math.min(item.name.length * 5.6 + 8, 172)}
                    height="14"
                    rx="3"
                    fill="#171513"
                    opacity={isSelected ? '0.94' : '0.82'}
                  />
                  <text
                    x="2"
                    y="0"
                    fontSize="9"
                    fontWeight="600"
                    fill="#FFFFFF"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {item.name.length > 26 ? `${item.name.slice(0, 24)}…` : item.name}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
