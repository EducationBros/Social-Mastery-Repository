import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Search,
  X,
} from 'lucide-react';
import { MOST_REPEATED_PYQS } from '../data/repeatedPyqs';
import { SubjectName } from '../types/syllabus';

const PREPARED_STORAGE_KEY = 'cbse-087-prepared-repeated-pyqs';

type MarksFilter = 'all' | 2 | 3 | 5;
type SubjectFilter = 'all' | SubjectName;

export const RepeatedPyqsPanel: React.FC = () => {
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('all');
  const [marksFilter, setMarksFilter] = useState<MarksFilter>('all');
  const [query, setQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [preparedIds, setPreparedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(PREPARED_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PREPARED_STORAGE_KEY, JSON.stringify(preparedIds));
    } catch {
      // Ignore quota issues
    }
  }, [preparedIds]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOST_REPEATED_PYQS.filter((item) => {
      if (subjectFilter !== 'all' && item.subject !== subjectFilter) return false;
      if (marksFilter !== 'all' && item.marks !== marksFilter) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.chapterRef.toLowerCase().includes(q) ||
        item.markingPoints.some((pt) => pt.toLowerCase().includes(q)) ||
        item.alternatePhrasings.some((alt) => alt.toLowerCase().includes(q))
      );
    }).sort((a, b) => b.timesAsked - a.timesAsked);
  }, [subjectFilter, marksFilter, query]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const togglePrepared = (id: string) => {
    setPreparedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const preparedCount = preparedIds.length;

  return (
    <div className="space-y-6">
      {/* Filter & Mastery Controls */}
      <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#171513] dark:text-zinc-100">
              High-Probability Vault · {MOST_REPEATED_PYQS.length} Most Repeated CBSE Questions (2016–2026)
            </p>
            <p className="text-xs text-stone-500 dark:text-zinc-400">
              High-priority NCERT concepts documented repeatedly across historical board archives (2016–2026), strictly filtered to the 2026–27 rationalised syllabus.
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#1E3A8A] dark:text-sky-400 font-semibold shrink-0">
            {preparedCount}/{MOST_REPEATED_PYQS.length} Prepared
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EFEAE0] dark:border-zinc-700/75">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] dark:bg-zinc-800 rounded-lg">
            {(['all', 'History', 'Geography', 'Political Science', 'Economics'] as const).map(
              (sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSubjectFilter(sub)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    subjectFilter === sub
                      ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                      : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
                  }`}
                >
                  {sub === 'all' ? 'All Subjects' : sub}
                </button>
              )
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 bg-[#F5F2EB] dark:bg-zinc-800 rounded-lg">
              {(['all', 5, 3] as MarksFilter[]).map((m) => (
                <button
                  key={String(m)}
                  type="button"
                  onClick={() => setMarksFilter(m)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    marksFilter === m
                      ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                      : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
                  }`}
                >
                  {m === 'all' ? 'All Marks' : `${m}-Mark`}
                </button>
              ))}
            </div>

            <div className="relative w-56 sm:w-64">
              <Search className="w-3.5 h-3.5 text-stone-400 dark:text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search repeated topics..."
                aria-label="Search repeated board questions"
                className="w-full pl-8 pr-7 py-1.5 text-xs bg-[#FBF9F5] dark:bg-zinc-950/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg text-[#171513] dark:text-zinc-100 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] dark:focus:ring-sky-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 dark:text-zinc-400 hover:text-stone-700 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PYQ List */}
      {filtered.length === 0 ? (
        <div className="bg-white/95 dark:bg-zinc-900/78 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-8 text-center text-sm text-stone-500 dark:text-zinc-400">
          No repeated board questions match your current filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item, idx) => {
            const isExpanded = Boolean(expandedIds[item.id]);
            const isPrepared = preparedIds.includes(item.id);

            return (
              <div
                key={item.id}
                className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs"
              >
                {/* Unboxed Metadata Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0ECE3] dark:border-zinc-700/75 pb-3">
                  <p className="text-xs text-stone-500 dark:text-zinc-400">
                    <span className="font-mono tabular-nums font-semibold text-[#171513] dark:text-zinc-100">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                    <span className="font-semibold text-[#1E3A8A] dark:text-sky-400">
                      {item.subject}
                    </span>
                    <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                    <span>{item.chapterRef}</span>
                    <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                    <span className="font-mono tabular-nums font-semibold text-[#171513] dark:text-zinc-100">
                      {item.marks} Marks
                    </span>
                    <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                    <span className="font-medium text-amber-800 dark:text-amber-400">
                      Documented in {item.timesAsked} exam cycles ({item.yearsAsked.join(', ')})
                    </span>
                  </p>

                  <button
                    type="button"
                    onClick={() => togglePrepared(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isPrepared
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-300'
                        : 'bg-[#FBF9F5] dark:bg-zinc-800 border-[#DDD6C8] dark:border-zinc-700 text-stone-700 dark:text-zinc-200 hover:bg-[#EFEAE0] dark:hover:bg-zinc-700'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {isPrepared ? 'Prepared' : 'Mark Prepared'}
                  </button>
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-[#171513] dark:text-zinc-100 leading-relaxed">
                  {item.question}
                </h3>

                {item.alternatePhrasings.length > 0 && (
                  <div className="text-xs text-stone-600 dark:text-zinc-300 space-y-1">
                    <p className="font-medium text-stone-500 dark:text-zinc-400">
                      Also asked by CBSE examiners as:
                    </p>
                    <ul className="list-disc pl-5 space-y-0.5">
                      {item.alternatePhrasings.map((alt) => (
                        <li key={alt}>{alt}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <button
                    type="button"
                    onClick={() => toggleExpanded(item.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/70 hover:bg-blue-100 dark:hover:bg-sky-900/75 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                    {isExpanded
                      ? 'Hide Examiner Answer & Tip'
                      : 'View CBSE Marking Scheme & Topper Tip'}
                  </button>
                </div>

                {isExpanded && (
                  <div className="bg-[#F7F4EE] dark:bg-zinc-800/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg p-4 space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-[#171513] dark:text-zinc-100 mb-1.5">
                        CBSE Examiner Marking Scheme ({item.marks} Marks)
                      </p>
                      <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-stone-800 dark:text-zinc-200 leading-relaxed">
                        {item.markingPoints.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ol>
                    </div>
                    <p className="pt-2 border-t border-[#E5E0D5] dark:border-zinc-700 text-xs text-stone-700 dark:text-zinc-300">
                      <strong className="text-[#1E3A8A] dark:text-sky-400">Board Topper Tip:</strong>{' '}
                      {item.topperTip}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
