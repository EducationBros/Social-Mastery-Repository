import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Eye,
  EyeOff,
  Printer,
  XCircle,
} from 'lucide-react';
import { ChapterData, SubjectName } from '../types/syllabus';

interface ChapterSheetProps {
  chapter: ChapterData;
  isRevised: boolean;
  onToggleRevised: (id: string) => void;
  onNavigateChapter: (direction: 'prev' | 'next') => void;
  onOpenMapChallenge: (chapterNumber: number) => void;
  hasPrev: boolean;
  hasNext: boolean;
}

const SUBJECT_COLOR: Record<SubjectName, string> = {
  History: 'text-[#9A3412]',
  Geography: 'text-[#14532D]',
  'Political Science': 'text-[#312E81]',
  Economics: 'text-[#78350F]',
};

export const ChapterSheet: React.FC<ChapterSheetProps> = ({
  chapter,
  isRevised,
  onToggleRevised,
  onNavigateChapter,
  onOpenMapChallenge,
  hasPrev,
  hasNext,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [activeRecallMode, setActiveRecallMode] = useState(false);
  const [revealedKeywords, setRevealedKeywords] = useState<Record<string, boolean>>({});
  const [recapView, setRecapView] = useState<'list' | 'cards'>('list');
  const [cardIdx, setCardIdx] = useState(0);

  const handleToggleKeyword = (key: string) => {
    if (!activeRecallMode) return;
    setRevealedKeywords((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderRichText = (text: string, prefixKey: string): React.ReactNode => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const kwKey = `${prefixKey}-${idx}`;
        const isRevealed = revealedKeywords[kwKey];
        if (activeRecallMode) {
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleToggleKeyword(kwKey)}
              title="Hover or click to reveal keyword"
              className={`font-semibold inline recall-masked ${
                isRevealed ? 'recall-revealed' : ''
              }`}
            >
              {part.slice(2, -2)}
            </button>
          );
        }
        return (
          <strong key={idx} className="font-semibold text-[#171513]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const handleSelectOption = (mcqId: string, idx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [mcqId]: idx }));
  };

  const handleResetDrill = () => {
    setSelectedAnswers({});
    setShowAnswerKey(false);
  };

  const attemptedCount = chapter.mcqs.filter((q) => selectedAnswers[q.id] !== undefined).length;
  const correctCount = chapter.mcqs.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <article className="bg-white/95 backdrop-blur-md border border-[#E5E0D5] rounded-xl p-6 sm:p-9 space-y-8 shadow-sm">
      {/* Chapter Editorial Masthead */}
      <header className="space-y-4 pb-6 border-b border-[#E5E0D5]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-stone-500">
            <span className={`font-semibold ${SUBJECT_COLOR[chapter.subject]}`}>
              {chapter.subject}
            </span>
            <span className="mx-1.5 text-stone-300" aria-hidden="true">
              ·
            </span>
            <span>{chapter.bookName}</span>
            <span className="mx-1.5 text-stone-300" aria-hidden="true">
              ·
            </span>
            <span>{chapter.ncertChapterRef}</span>
            <span className="mx-1.5 text-stone-300" aria-hidden="true">
              ·
            </span>
            <span className="text-stone-700 font-medium">{chapter.examStatus}</span>
          </p>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => {
                setActiveRecallMode((prev) => !prev);
                setRevealedKeywords({});
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeRecallMode
                  ? 'bg-[#EEF2FF] border-[#C7D2FE] text-[#1E3A8A]'
                  : 'bg-[#FBF9F5] border-[#DDD6C8] text-stone-700 hover:bg-[#F5F2EB]'
              }`}
              title="Blur bold NCERT keywords to test your memory"
            >
              {activeRecallMode ? (
                <EyeOff className="w-3.5 h-3.5" />
              ) : (
                <Eye className="w-3.5 h-3.5" />
              )}
              {activeRecallMode ? 'Active Recall On' : 'Active Recall Blur'}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 bg-[#FBF9F5] border border-[#DDD6C8] hover:bg-[#F5F2EB] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>

            <button
              type="button"
              onClick={() => onToggleRevised(chapter.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isRevised
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-white border-[#DDD6C8] text-stone-700 hover:bg-[#F7F4EE]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isRevised ? 'Revised' : 'Mark Revised'}
            </button>
          </div>
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-xs font-mono tabular-nums text-stone-400 shrink-0">
            {String(chapter.number).padStart(2, '0')} / 22
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#171513] leading-tight">
            Chapter {chapter.number}: {chapter.title}
          </h2>
        </div>

        {/* In-Sheet Section Jump Strip */}
        <nav
          aria-label="Chapter Sections"
          className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-2 text-xs text-stone-500 no-print"
        >
          <a href="#sec-big-picture" className="hover:text-[#1E3A8A] transition-colors">
            Big Picture
          </a>
          <a href="#sec-master-notes" className="hover:text-[#1E3A8A] transition-colors">
            Master Notes
          </a>
          <a href="#sec-map-work" className="hover:text-[#1E3A8A] transition-colors">
            Map Work &amp; Clues
          </a>
          <a href="#sec-recap" className="hover:text-[#1E3A8A] transition-colors">
            30-Sec Recap
          </a>
          <a href="#sec-mcq" className="hover:text-[#1E3A8A] transition-colors">
            5-MCQ Drill
          </a>
        </nav>
      </header>

      {/* 1. 60-Second Big Picture (Editorial Exhibition Lead with Drop Cap) */}
      <section id="sec-big-picture" className="space-y-2.5">
        <h3 className="text-base font-semibold text-[#171513]">
          ⚡ 60-Second Big Picture
        </h3>
        <div className="bg-[#FBF9F5] border-y border-[#E5E0D5] px-5 py-4">
          <p className="text-[15px] text-stone-800 leading-[1.75] max-w-3xl first-letter:text-4xl first-letter:font-editorial first-letter:font-semibold first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:leading-none first-letter:text-[#1E3A8A]">
            {chapter.bigPicture}
          </p>
        </div>
      </section>

      {/* 2. Asymmetric Two-Column One-Page Master Notes + Sticky Margin Rail */}
      <section id="sec-master-notes" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-base font-semibold text-[#171513]">
            📌 One-Page Master Notes
          </h3>
          {activeRecallMode && (
            <span className="text-xs text-[#1E3A8A] font-medium">
              Active Recall Active — Hover or click any blurred keyword to test yourself
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
          {/* Main Prose & Tables Column */}
          <div className="xl:col-span-8 space-y-6">
            {chapter.masterNotes.sections.map((sec, sIdx) => (
              <div key={sec.heading} className="space-y-2.5">
                <h4 className="text-sm font-semibold text-[#1E3A8A] pb-1 border-b border-[#EFEBE2]">
                  {sec.heading}
                </h4>
                <ul className="space-y-2.5 text-[14.5px] text-stone-700 leading-[1.7] list-disc pl-5">
                  {sec.points.map((pt, i) => (
                    <li key={i}>{renderRichText(pt, `${chapter.id}-${sIdx}-${i}`)}</li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Comparison Tables */}
            {chapter.masterNotes.tables.map((tbl) => (
              <div
                key={tbl.caption}
                className="border border-[#E5E0D5] rounded-xl overflow-hidden"
              >
                <div className="px-4 py-2.5 bg-[#F7F4EE] border-b border-[#E5E0D5] text-xs font-semibold text-[#171513]">
                  {tbl.caption}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[#E5E0D5] bg-white text-stone-600">
                        {tbl.headers.map((h) => (
                          <th key={h} className="py-2.5 px-4 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0ECE3]">
                      {tbl.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[#FBF9F5]">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2.5 px-4 text-stone-700 ${
                                cIdx === 0 ? 'font-semibold text-[#171513]' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          {/* Right Margin Rail: Memory Hooks + Interactive 30-Sec Recap */}
          <aside className="xl:col-span-4 space-y-4 xl:sticky xl:top-20">
            {chapter.masterNotes.memoryHooks.map((hook) => (
              <blockquote
                key={hook.label}
                className="bg-[#FBF9F5] border border-[#DDD6C8] rounded-xl p-4 space-y-1.5"
              >
                <p className="text-xs font-semibold text-[#1E3A8A]">{hook.label}</p>
                <p className="text-xs sm:text-[13px] text-stone-700 leading-relaxed">
                  {hook.text}
                </p>
              </blockquote>
            ))}

            {/* 4. 30-Second Easy Recap (Inside Margin Rail on Wide Screens!) */}
            <div
              id="sec-recap"
              className="bg-[#F7F4EE] border border-[#DDD6C8] rounded-xl p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#171513]">
                  🧠 30-Second Easy Recap
                </h3>
                <div className="flex items-center gap-0.5 p-0.5 bg-white border border-[#E5E0D5] rounded-md no-print">
                  <button
                    type="button"
                    onClick={() => setRecapView('list')}
                    className={`px-2 py-0.5 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                      recapView === 'list'
                        ? 'bg-[#1E3A8A] text-white'
                        : 'text-stone-600 hover:text-[#171513]'
                    }`}
                  >
                    List
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRecapView('cards');
                      setCardIdx(0);
                    }}
                    className={`px-2 py-0.5 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                      recapView === 'cards'
                        ? 'bg-[#1E3A8A] text-white'
                        : 'text-stone-600 hover:text-[#171513]'
                    }`}
                  >
                    Cards
                  </button>
                </div>
              </div>

              {recapView === 'list' ? (
                <ul className="space-y-2 text-xs sm:text-[13px] text-stone-700 leading-relaxed list-disc pl-4">
                  {chapter.recap30Sec.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-3">
                  <div className="bg-white border border-[#E5E0D5] rounded-lg p-4 min-h-[108px] flex flex-col justify-between">
                    <span className="text-[11px] font-mono tabular-nums text-stone-400">
                      Key Point {cardIdx + 1} of {chapter.recap30Sec.length}
                    </span>
                    <p className="text-sm font-medium text-[#171513] leading-relaxed mt-1">
                      {chapter.recap30Sec[cardIdx]}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setCardIdx(
                          (prev) =>
                            (prev - 1 + chapter.recap30Sec.length) %
                            chapter.recap30Sec.length
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-white border border-[#DDD6C8] rounded-md text-stone-700 hover:bg-stone-50 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCardIdx((prev) => (prev + 1) % chapter.recap30Sec.length)
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-white border border-[#DDD6C8] rounded-md text-stone-700 hover:bg-stone-50 cursor-pointer"
                    >
                      Next
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      <hr className="border-[#E5E0D5]" />

      {/* 3. Map Work & Last 10-Year CBSE Clue Patterns */}
      <section id="sec-map-work" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-[#171513]">
            🗺️ Map Work &amp; Last 10-Year CBSE Clue Patterns
          </h3>
          {chapter.mapWork.applicable && (
            <button
              type="button"
              onClick={() => onOpenMapChallenge(chapter.number)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-lg transition-colors whitespace-nowrap shrink-0 no-print cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" />
              Practice Ch. {chapter.number} Map Mastery
            </button>
          )}
        </div>

        <p className="text-xs font-medium text-stone-500">{chapter.mapWork.marksNote}</p>
        <p className="text-sm text-stone-700 leading-relaxed">{chapter.mapWork.summary}</p>

        {chapter.mapWork.stateGroups.length > 0 && (
          <div className="space-y-4">
            {chapter.mapWork.stateGroups.map((group) => (
              <div
                key={group.stateOrRegion}
                className="border border-[#E5E0D5] rounded-xl overflow-hidden"
              >
                <div className="px-4 py-2.5 bg-[#F7F4EE] border-b border-[#E5E0D5] text-xs font-semibold text-[#171513]">
                  {group.stateOrRegion}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[#E5E0D5] text-stone-500 bg-white">
                        <th className="py-2.5 px-4 font-semibold">Item &amp; State</th>
                        <th className="py-2.5 px-4 font-semibold">Memory Trick</th>
                        <th className="py-2.5 px-4 font-semibold">How CBSE Phrases the Clue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0ECE3]">
                      {group.items.map((item) => (
                        <tr key={item.name} className="hover:bg-[#FBF9F5]">
                          <td className="py-2.5 px-4 font-semibold text-[#171513]">
                            {item.name}
                          </td>
                          <td className="py-2.5 px-4 text-stone-600">{item.memoryTrick}</td>
                          <td className="py-2.5 px-4 text-stone-700">{item.cbseClue}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}

        {chapter.mapWork.competitiveClues && chapter.mapWork.competitiveClues.length > 0 && (
          <div className="bg-[#FBF9F5] border border-[#DDD6C8] rounded-xl p-4 space-y-2.5">
            <p className="text-xs font-semibold text-[#1E3A8A]">
              Competitive Indirect Map Clues
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-700">
              {chapter.mapWork.competitiveClues.map((c, idx) => (
                <li key={idx} className="leading-relaxed">
                  <span className="font-medium text-[#171513]">{c.clue}</span>{' '}
                  <span className="text-[#1E3A8A] font-semibold">→ {c.answer}</span>{' '}
                  <span className="text-stone-500">({c.explanation})</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <hr className="border-[#E5E0D5]" />

      {/* 5. 5-MCQ Board Drill */}
      <section id="sec-mcq" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-[#171513]">
              📝 5-MCQ Board Drill
            </h3>
            <p className="text-xs text-stone-500 mt-0.5 font-mono tabular-nums">
              Attempt all 5 first · Attempted {attemptedCount}/5 · Score {correctCount}/5
            </p>
          </div>
          {attemptedCount > 0 && (
            <button
              type="button"
              onClick={handleResetDrill}
              className="text-xs font-medium text-stone-600 hover:text-[#171513] underline cursor-pointer no-print"
            >
              Reset Drill
            </button>
          )}
        </div>

        <div className="space-y-4">
          {chapter.mcqs.map((q) => {
            const chosen = selectedAnswers[q.id];
            const answered = chosen !== undefined;

            return (
              <div
                key={q.id}
                className="border border-[#E5E0D5] rounded-xl p-4 sm:p-5 space-y-3 bg-[#FBF9F5]/60"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                  <span className="font-mono tabular-nums font-semibold text-[#171513]">
                    Q{q.number}
                  </span>
                  <span>{q.type}</span>
                </div>

                <p className="text-sm sm:text-[15px] font-medium text-[#171513] leading-relaxed">
                  {q.question}
                </p>

                {q.assertion && q.reason && (
                  <div className="bg-white border border-[#E5E0D5] rounded-lg p-3.5 text-xs sm:text-sm space-y-1.5 text-stone-800">
                    <p>
                      <span className="font-semibold">Assertion (A):</span> {q.assertion}
                    </p>
                    <p>
                      <span className="font-semibold">Reason (R):</span> {q.reason}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-2">
                  {q.options.map((opt, idx) => {
                    const isPicked = chosen === idx;
                    const isCorrect = idx === q.correctIndex;

                    let style =
                      'border-[#E5E0D5] bg-white text-stone-700 hover:border-[#1E3A8A] hover:bg-[#F5F7FF]';
                    if (answered) {
                      if (isCorrect) {
                        style = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-medium';
                      } else if (isPicked) {
                        style = 'border-red-500 bg-red-50 text-red-950';
                      } else {
                        style = 'border-[#E5E0D5] bg-stone-50 text-stone-400';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectOption(q.id, idx)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer ${style}`}
                      >
                        <span>
                          <span className="font-mono text-xs mr-2 text-stone-400">
                            ({String.fromCharCode(97 + idx)})
                          </span>
                          {opt}
                        </span>
                        {answered && isCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                          </span>
                        )}
                        {answered && isPicked && !isCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                            <XCircle className="w-3.5 h-3.5" /> Wrong
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Collapsible Answer Key & 1-Line Explanations */}
        <div className="border border-[#E5E0D5] rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => setShowAnswerKey((prev) => !prev)}
            className="w-full px-4 py-3 bg-[#F7F4EE] hover:bg-[#EFEAE0] flex items-center justify-between text-xs sm:text-sm font-semibold text-[#171513] transition-colors cursor-pointer"
          >
            <span>Answer Key &amp; 1-Line NCERT Explanations</span>
            {showAnswerKey ? (
              <ChevronUp className="w-4 h-4 text-stone-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-stone-500" />
            )}
          </button>

          {showAnswerKey && (
            <div className="p-4 divide-y divide-[#F0ECE3] text-xs sm:text-sm bg-white">
              {chapter.mcqs.map((q) => (
                <div key={`key-${q.id}`} className="py-2.5 first:pt-0 last:pb-0 space-y-0.5">
                  <p className="font-semibold text-[#171513]">
                    Q{q.number}: ({String.fromCharCode(97 + q.correctIndex)}){' '}
                    {q.options[q.correctIndex]}
                  </p>
                  <p className="text-stone-600">{q.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Prev / Next Chapter Bar */}
      <footer className="pt-6 border-t border-[#E5E0D5] flex items-center justify-between gap-4 no-print">
        <button
          type="button"
          onClick={() => onNavigateChapter('prev')}
          disabled={!hasPrev}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-stone-700 bg-[#F7F4EE] hover:bg-[#ECE6DA] disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Previous Chapter
        </button>

        <button
          type="button"
          onClick={() => onNavigateChapter('next')}
          disabled={!hasNext}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors cursor-pointer"
        >
          Next Chapter
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </footer>
    </article>
  );
};
