import React, { useMemo, useState } from 'react';
import { BookOpen, Compass, Scale, Search, X } from 'lucide-react';
import { ALL_CHAPTERS } from '../data/allChapters';
import { ALL_MAP_ITEMS } from '../data/mapData';
import { SubjectName } from '../types/syllabus';

interface WorkspaceSearchBarProps {
  revisedIds: string[];
  onSelectChapter: (chapterId: string) => void;
  onSelectMapItem: (itemId: string) => void;
  onOpenDelimitation: () => void;
}

const SUBJECTS: { name: SubjectName; total: number; accent: string }[] = [
  { name: 'History', total: 5, accent: 'text-[#9A3412] dark:text-orange-400' },
  { name: 'Geography', total: 7, accent: 'text-[#14532D] dark:text-emerald-400' },
  { name: 'Political Science', total: 5, accent: 'text-[#312E81] dark:text-indigo-400' },
  { name: 'Economics', total: 5, accent: 'text-[#78350F] dark:text-amber-400' },
];

export const WorkspaceSearchBar: React.FC<WorkspaceSearchBarProps> = ({
  revisedIds,
  onSelectChapter,
  onSelectMapItem,
  onOpenDelimitation,
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return { chapters: [], mapItems: [], matchesDelimitation: false };

    const chapters = ALL_CHAPTERS.filter((ch) => {
      if (ch.title.toLowerCase().includes(q)) return true;
      if (ch.bigPicture.toLowerCase().includes(q)) return true;
      return ch.masterNotes.sections.some(
        (s) =>
          s.heading.toLowerCase().includes(q) ||
          s.points.some((p) => p.toLowerCase().includes(q))
      );
    }).slice(0, 6);

    const mapItems = ALL_MAP_ITEMS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.state.toLowerCase().includes(q) ||
        m.cbseClue.toLowerCase().includes(q)
    ).slice(0, 6);

    const delimitationCorpus =
      'delimitation commission of india article 81 82 170 327 329 42nd 84th 87th 106th 132nd amendment 2026 2051 850 650 seats nari shakti vandan women reservation census';
    const matchesDelimitation = delimitationCorpus.includes(q);

    return { chapters, mapItems, matchesDelimitation };
  }, [query]);

  const subjectCounts = useMemo(() => {
    const map: Record<SubjectName, number> = {
      History: 0,
      Geography: 0,
      'Political Science': 0,
      Economics: 0,
    };
    ALL_CHAPTERS.forEach((ch) => {
      if (revisedIds.includes(ch.id)) {
        map[ch.subject] += 1;
      }
    });
    return map;
  }, [revisedIds]);

  const hasResults =
    results.matchesDelimitation || results.chapters.length > 0 || results.mapItems.length > 0;

  return (
    <div className="mb-7 bg-[#FBF9F5]/92 dark:bg-zinc-900/76 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium tracking-wide text-stone-500 dark:text-zinc-400">
            CBSE Class 10 Social Science (Code 087) · 2026–27 Rationalised NCERT Edition
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#171513] dark:text-zinc-100 leading-tight">
            One-Page Master Notes &amp; Atlas Studio
          </h1>
        </div>

        {/* Global Search Across All 22 Chapters & 87 Map Sites */}
        <div className="relative w-full lg:w-96 shrink-0 no-print">
          <Search className="w-4 h-4 text-stone-400 dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            placeholder="Search treaties, dams, delimitation, acts..."
            aria-label="Search across all 22 NCERT chapters, 87 map locations, and Delimitation 2026"
            className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-white dark:bg-zinc-950/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg text-[#171513] dark:text-zinc-100 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] dark:focus:ring-sky-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setIsOpen(false);
              }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 dark:text-zinc-400 hover:text-stone-700 dark:hover:text-zinc-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {isOpen && query.trim().length >= 2 && (
            <div className="absolute left-0 right-0 top-full mt-1.5 bg-white dark:bg-zinc-900 border border-[#DDD6C8] dark:border-zinc-700 rounded-xl shadow-lg z-40 max-h-96 overflow-y-auto divide-y divide-stone-100 dark:divide-zinc-800">
              {!hasResults ? (
                <div className="p-4 text-xs text-stone-500 dark:text-zinc-400">
                  No matching NCERT concepts or map locations for "{query}".
                </div>
              ) : (
                <>
                  {results.matchesDelimitation && (
                    <div className="p-2">
                      <p className="px-2.5 py-1 text-[11px] font-semibold text-stone-500 dark:text-zinc-400">
                        Constitutional Deep-Dive
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onOpenDelimitation();
                          setIsOpen(false);
                          setQuery('');
                        }}
                        className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-[#F5F2EB] dark:hover:bg-zinc-800 flex items-center justify-between gap-2 text-xs cursor-pointer"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Scale className="w-3.5 h-3.5 text-[#1E3A8A] dark:text-sky-400 shrink-0" />
                          <span className="font-medium text-[#171513] dark:text-zinc-100 truncate">
                            Delimitation Commission of India (2026 Case Study &amp; Functioning)
                          </span>
                        </span>
                        <span className="text-stone-500 dark:text-zinc-400 shrink-0">
                          Art. 82 · 2026
                        </span>
                      </button>
                    </div>
                  )}

                  {results.chapters.length > 0 && (
                    <div className="p-2">
                      <p className="px-2.5 py-1 text-[11px] font-semibold text-stone-500 dark:text-zinc-400">
                        NCERT Chapters
                      </p>
                      {results.chapters.map((ch) => (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => {
                            onSelectChapter(ch.id);
                            setIsOpen(false);
                            setQuery('');
                          }}
                          className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-[#F5F2EB] dark:hover:bg-zinc-800 flex items-center justify-between gap-2 text-xs cursor-pointer"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <BookOpen className="w-3.5 h-3.5 text-[#1E3A8A] dark:text-sky-400 shrink-0" />
                            <span className="font-medium text-[#171513] dark:text-zinc-100 truncate">
                              Ch. {ch.number}: {ch.title}
                            </span>
                          </span>
                          <span className="text-stone-500 dark:text-zinc-400 shrink-0">
                            {ch.subject}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {results.mapItems.length > 0 && (
                    <div className="p-2">
                      <p className="px-2.5 py-1 text-[11px] font-semibold text-stone-500 dark:text-zinc-400">
                        CBSE Map Locations
                      </p>
                      {results.mapItems.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            onSelectMapItem(m.id);
                            setIsOpen(false);
                            setQuery('');
                          }}
                          className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-[#F5F2EB] dark:hover:bg-zinc-800 flex items-center justify-between gap-2 text-xs cursor-pointer"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <Compass className="w-3.5 h-3.5 text-[#14532D] dark:text-emerald-400 shrink-0" />
                            <span className="font-medium text-[#171513] dark:text-zinc-100 truncate">
                              {m.name}
                            </span>
                          </span>
                          <span className="text-stone-500 dark:text-zinc-400 shrink-0">
                            {m.state}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Subject Mastery Strip (Clean Unboxed Typographic Counters) */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#E5E0D5] dark:border-zinc-700/75">
        {SUBJECTS.map((s) => (
          <div key={s.name} className="flex items-baseline justify-between gap-2">
            <span className={`text-xs font-semibold ${s.accent}`}>{s.name}</span>
            <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-400">
              {subjectCounts[s.name]}/{s.total} revised
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
