import React from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { ALL_CHAPTERS } from '../data/allChapters';
import { BOARD_BLUEPRINT_SUMMARY, NCERT_BOOKS } from '../data/ncertBooks';

interface NcertGuideViewProps {
  onJumpToChapter: (id: string) => void;
}

export const NcertGuideView: React.FC<NcertGuideViewProps> = ({ onJumpToChapter }) => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 shadow-sm">
        <p className="text-xs font-medium text-stone-600 dark:text-zinc-400">
          Official NCERT Publications · Rationalised 2026–27 Syllabus · Code 087
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold text-[#171513] dark:text-zinc-100 mt-1">
          NCERT Textbooks, Procurement &amp; 2027 Board Blueprint
        </h1>
        <p className="text-sm text-stone-700 dark:text-zinc-300 mt-2 max-w-3xl leading-relaxed">
          All study sheets, definitions, dates, and map items on this platform are anchored strictly in the four official NCERT Class 10 Social Science publications so schools, teachers, and students can procure or download the exact matching textbooks directly from NCERT.
        </p>
      </div>

      {/* 4 Official NCERT Books */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {NCERT_BOOKS.map((book) => (
          <div
            key={book.id}
            className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm"
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                    {book.subject} · {book.publicationCode} · ISBN {book.isbn}
                  </p>
                  <h2 className="text-lg font-semibold text-[#171513] dark:text-zinc-100 mt-0.5">
                    {book.title}
                  </h2>
                </div>
                <BookOpen className="w-5 h-5 text-[#1E3A8A] dark:text-sky-400 shrink-0 mt-1" />
              </div>

              <p className="text-xs font-semibold text-[#1E3A8A] dark:text-sky-400">
                {book.boardWeightage}
              </p>
              <p className="text-xs text-stone-500 dark:text-zinc-400">{book.editionNote}</p>
              <p className="text-sm text-stone-700 dark:text-zinc-300 leading-relaxed">
                {book.procurementNote}
              </p>
            </div>

            <div className="pt-3 border-t border-[#F0ECE3] dark:border-zinc-700/70 flex items-center justify-between gap-3">
              <span className="text-xs font-mono tabular-nums text-stone-500 dark:text-zinc-400">
                Chapters {book.chapterNumbers[0]}–
                {book.chapterNumbers[book.chapterNumbers.length - 1]}
              </span>
              <a
                href={book.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A8A] dark:text-sky-400 hover:underline"
              >
                Official NCERT Portal
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* 80-Mark Blueprint Table */}
      <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl overflow-hidden shadow-sm">
        <div className="px-5 py-3.5 bg-[#F7F4EE] dark:bg-zinc-800/80 border-b border-[#E5E0D5] dark:border-zinc-700/75">
          <h2 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
            2027 CBSE Board Exam Blueprint (80 Marks Theory/Map + 20 Marks Internal)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#E5E0D5] dark:border-zinc-700/75 text-stone-500 dark:text-zinc-400 bg-white dark:bg-zinc-900/75">
                <th className="py-3 px-4 font-semibold">Subject / NCERT Textbook</th>
                <th className="py-3 px-4 font-semibold">Theory</th>
                <th className="py-3 px-4 font-semibold">Map</th>
                <th className="py-3 px-4 font-semibold">Total</th>
                <th className="py-3 px-4 font-semibold">2026–27 Rationalised Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE3] dark:divide-zinc-800">
              {BOARD_BLUEPRINT_SUMMARY.map((row) => (
                <tr key={row.book} className="hover:bg-[#FBF9F5] dark:hover:bg-zinc-800/50">
                  <td className="py-3 px-4 font-medium text-[#171513] dark:text-zinc-100">
                    {row.unit}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-stone-700 dark:text-zinc-300">
                    {row.theoryMarks}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-stone-700 dark:text-zinc-300">
                    {row.mapMarks}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums font-semibold text-[#171513] dark:text-zinc-100">
                    {row.totalMarks}
                  </td>
                  <td className="py-3 px-4 text-stone-700 dark:text-zinc-300">
                    {row.evaluationScope}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Complete 22-Chapter Index */}
      <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl overflow-hidden shadow-sm">
        <div className="px-5 py-3.5 bg-[#F7F4EE] dark:bg-zinc-800/80 border-b border-[#E5E0D5] dark:border-zinc-700/75">
          <h2 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
            All 22 Chapters — Evaluation Status &amp; Direct Sheet Access
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#E5E0D5] dark:border-zinc-700/75 text-stone-500 dark:text-zinc-400 bg-white dark:bg-zinc-900/75">
                <th className="py-2.5 px-4 font-semibold">#</th>
                <th className="py-2.5 px-4 font-semibold">Chapter Title</th>
                <th className="py-2.5 px-4 font-semibold">Subject &amp; NCERT Ref</th>
                <th className="py-2.5 px-4 font-semibold">2027 CBSE Status</th>
                <th className="py-2.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE3] dark:divide-zinc-800">
              {ALL_CHAPTERS.map((ch) => (
                <tr key={ch.id} className="hover:bg-[#FBF9F5] dark:hover:bg-zinc-800/50">
                  <td className="py-2.5 px-4 font-mono tabular-nums text-stone-500 dark:text-zinc-400">
                    {String(ch.number).padStart(2, '0')}
                  </td>
                  <td className="py-2.5 px-4 font-medium text-[#171513] dark:text-zinc-100">
                    {ch.title}
                  </td>
                  <td className="py-2.5 px-4 text-stone-600 dark:text-zinc-300">
                    {ch.subject} · {ch.ncertChapterRef}
                  </td>
                  <td className="py-2.5 px-4 text-stone-700 dark:text-zinc-300">
                    {ch.examStatus}
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onJumpToChapter(ch.id)}
                      className="text-xs font-semibold text-[#1E3A8A] dark:text-sky-400 hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Open Notes →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
