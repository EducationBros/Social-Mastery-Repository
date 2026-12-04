import React, { useMemo, useState } from 'react';
import { Check, Search } from 'lucide-react';
import { ALL_CHAPTERS } from '../data/allChapters';
import { SubjectName } from '../types/syllabus';
import { PWAInstallButton } from './PWAInstallButton';

interface ChapterSidebarProps {
  selectedChapterId: string;
  revisedIds: string[];
  onSelectChapter: (id: string) => void;
}

const SUBJECT_META: { subject: SubjectName; book: string; accent: string }[] = [
  {
    subject: 'History',
    book: 'India and the Contemporary World – II',
    accent: 'text-[#9A3412] dark:text-orange-400',
  },
  {
    subject: 'Geography',
    book: 'Contemporary India – II',
    accent: 'text-[#14532D] dark:text-emerald-400',
  },
  {
    subject: 'Political Science',
    book: 'Democratic Politics – II',
    accent: 'text-[#312E81] dark:text-indigo-400',
  },
  {
    subject: 'Economics',
    book: 'Understanding Economic Development',
    accent: 'text-[#78350F] dark:text-amber-400',
  },
];

export const ChapterSidebar: React.FC<ChapterSidebarProps> = ({
  selectedChapterId,
  revisedIds,
  onSelectChapter,
}) => {
  const [query, setQuery] = useState('');

  const filteredBySubject = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SUBJECT_META.map((group) => ({
      ...group,
      chapters: ALL_CHAPTERS.filter(
        (ch) =>
          ch.subject === group.subject &&
          (q === '' ||
            ch.title.toLowerCase().includes(q) ||
            `ch ${ch.number}`.includes(q) ||
            String(ch.number) === q)
      ),
    })).filter((g) => g.chapters.length > 0);
  }, [query]);

  return (
    <aside className="bg-white/94 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-4 space-y-4 shadow-sm">
      <div className="flex items-center justify-between border-b border-[#EFEBE2] dark:border-zinc-700/75 pb-3">
        <div>
          <h2 className="text-sm font-semibold text-[#171513] dark:text-zinc-100 font-editorial">
            Curriculum Folio
          </h2>
          <p className="text-xs text-stone-500 dark:text-zinc-400 font-mono tabular-nums mt-0.5">
            {revisedIds.length} / 22 chapters revised
          </p>
        </div>
      </div>

      <div className="relative">
        <Search className="w-3.5 h-3.5 text-stone-400 dark:text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter chapters..."
          aria-label="Filter 22 NCERT chapters"
          className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#FBF9F5] dark:bg-zinc-950/75 border border-[#E5E0D5] dark:border-zinc-700 rounded-lg text-[#171513] dark:text-zinc-100 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] dark:focus:ring-sky-500"
        />
      </div>

      <div className="space-y-5 max-h-[68vh] overflow-y-auto pr-1">
        {filteredBySubject.map((group) => (
          <div key={group.subject} className="space-y-1">
            <div className="px-2 pb-1 border-b border-[#F3EFE6] dark:border-zinc-800">
              <p className={`text-xs font-semibold ${group.accent}`}>{group.subject}</p>
              <p className="text-[11px] text-stone-500 dark:text-zinc-400 truncate">
                {group.book}
              </p>
            </div>
            {group.chapters.map((ch) => {
              const isActive = ch.id === selectedChapterId;
              const isDone = revisedIds.includes(ch.id);

              return (
                <button
                  key={ch.id}
                  onClick={() => onSelectChapter(ch.id)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-[#EEF2FF] dark:bg-sky-950/70 text-[#1E3A8A] dark:text-sky-300 font-semibold'
                      : 'text-stone-700 dark:text-zinc-300 hover:bg-[#F7F4EE] dark:hover:bg-zinc-800/65'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="font-mono tabular-nums text-[11px] text-stone-400 dark:text-zinc-500 mr-1.5">
                      {String(ch.number).padStart(2, '0')}
                    </span>
                    <span className="leading-snug">{ch.title}</span>
                    {!ch.isBoardEvaluated && (
                      <span className="block text-[10px] font-normal text-stone-400 dark:text-zinc-500 ml-5">
                        Internal / Project
                      </span>
                    )}
                  </div>
                  {isDone && (
                    <Check
                      className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-label="Revised"
                    />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="pt-3 border-t border-[#EFEBE2] dark:border-zinc-700/75">
        <PWAInstallButton variant="sidebar" />
      </div>
    </aside>
  );
};
