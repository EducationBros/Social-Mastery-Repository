import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  XCircle,
} from 'lucide-react';
import { ALL_MAP_ITEMS } from '../data/mapData';
import { PAST_10_YEAR_PAPERS, PastSubjectiveItem } from '../data/pastBoardPapers';
import { IndiaMapSvg } from './IndiaMapSvg';

type PastSectionFilter = 'all' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export const PastPapersPanel: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<string>(PAST_10_YEAR_PAPERS[0].year);
  const [sectionFilter, setSectionFilter] = useState<PastSectionFilter>('all');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [selectedMapItemId, setSelectedMapItemId] = useState<string | null>(null);
  const [revealMapNames, setRevealMapNames] = useState(false);

  const paper = useMemo(
    () => PAST_10_YEAR_PAPERS.find((p) => p.year === selectedYear) || PAST_10_YEAR_PAPERS[0],
    [selectedYear]
  );

  const mapItemsForYear = useMemo(() => {
    const ids = new Set(paper.sectionF.map((f) => f.mapItemId));
    return ALL_MAP_ITEMS.filter((item) => ids.has(item.id));
  }, [paper]);

  const pinLabelsForYear = useMemo(() => {
    const map: Record<string, string> = {};
    paper.sectionF.forEach((f) => {
      map[f.mapItemId] = f.code;
    });
    return map;
  }, [paper]);

  const activeMapId =
    selectedMapItemId && mapItemsForYear.some((i) => i.id === selectedMapItemId)
      ? selectedMapItemId
      : paper.sectionF[0]?.mapItemId ?? null;

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderSubjective = (items: PastSubjectiveItem[]) => (
    <div className="space-y-4">
      {items.map((q) => {
        const shown = Boolean(revealedIds[q.id]);
        return (
          <div
            key={q.id}
            className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-3.5 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400 border-b border-[#F0ECE3] dark:border-zinc-800 pb-2.5">
              <span>
                <strong className="font-mono tabular-nums text-[#171513] dark:text-zinc-100">Q{q.qCode}</strong>
                <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                <span>{q.subject}</span>
                <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                <span>{q.chapterRef}</span>
              </span>
              <span className="font-mono tabular-nums font-semibold text-[#1E3A8A] dark:text-sky-400">
                {paper.year} Board
              </span>
            </div>

            <p className="text-sm sm:text-[15px] font-medium text-[#171513] dark:text-zinc-100 leading-relaxed">
              {q.question}
            </p>

            {q.orQuestion && (
              <p className="text-xs sm:text-sm text-stone-700 dark:text-zinc-300 bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg px-3.5 py-2.5">
                <strong className="text-[#171513] dark:text-zinc-100">OR:</strong> {q.orQuestion}
              </p>
            )}

            <div>
              <button
                type="button"
                onClick={() => toggleReveal(q.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/70 hover:bg-blue-100 dark:hover:bg-sky-900/75 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {shown ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                {shown ? 'Hide Marking Scheme' : 'View CBSE Marking Scheme'}
              </button>
            </div>

            {shown && (
              <div className="bg-[#F7F4EE] dark:bg-zinc-800/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#171513] dark:text-zinc-100">
                  CBSE Value Points ({q.marks} Marks)
                </p>
                <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-stone-800 dark:text-zinc-300 leading-relaxed">
                  {q.markingPoints.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* 11-Year Selector Strip (2026 down to 2016) */}
      <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-4 space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#171513] dark:text-zinc-100">
              CBSE Previous 10+ Years Board Examination Archive (2016–2026)
            </p>
            <p className="text-xs text-stone-500 dark:text-zinc-400">
              Select a board year to inspect real paper sections, CBSE marking schemes, and map questions aligned to the 2026–27 rationalised syllabus.
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#1E3A8A] dark:text-sky-400 font-semibold shrink-0">
            11 Exam Years Covered
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFEAE0] dark:bg-zinc-800 rounded-lg">
          {PAST_10_YEAR_PAPERS.map((p) => {
            const active = p.year === paper.year;
            return (
              <button
                key={p.year}
                type="button"
                onClick={() => {
                  setSelectedYear(p.year);
                  setSelectedMapItemId(null);
                  setRevealMapNames(false);
                }}
                className={`px-3 py-1.5 text-xs font-mono tabular-nums font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1E3A8A] dark:bg-sky-600 text-white shadow-xs'
                    : 'text-stone-700 dark:text-zinc-300 hover:bg-white/70 dark:hover:bg-zinc-700/70 hover:text-[#171513] dark:hover:text-zinc-100'
                }`}
              >
                {p.year}
              </button>
            );
          })}
        </div>

        {/* Selected Year Meta + Section Filter */}
        <div className="pt-2 border-t border-[#EFEAE0] dark:border-zinc-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-[#171513] dark:text-zinc-100">
              {paper.examDateLabel} · <span className="font-mono text-stone-600 dark:text-zinc-400">{paper.seriesCode}</span>
            </p>
            <p className="text-xs text-stone-600 dark:text-zinc-300">{paper.trendNote}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F5F2EB] dark:bg-zinc-800 rounded-lg shrink-0">
            {(
              [
                ['all', 'All'],
                ['A', 'Sec A (1M)'],
                ['B', 'Sec B (2M)'],
                ['C', 'Sec C (3M)'],
                ['D', 'Sec D (5M)'],
                ['E', 'Sec E (Case)'],
                ['F', 'Sec F (Map)'],
              ] as [PastSectionFilter, string][]
            ).map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSectionFilter(tab)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sectionFilter === tab
                    ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                    : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION A: Representative 1M MCQs */}
      {(sectionFilter === 'all' || sectionFilter === 'A') && (
        <div className="space-y-3">
          <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3 flex items-baseline justify-between">
            <h2 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
              {paper.year} · Section A — Board MCQs (1 Mark Each)
            </h2>
            <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-400">
              {paper.sectionA.length} Questions
            </span>
          </div>

          <div className="space-y-3">
            {paper.sectionA.map(({ subject, chapterRef, mcq }, idx) => {
              const chosen = mcqAnswers[mcq.id];
              const answered = chosen !== undefined;

              return (
                <div
                  key={mcq.id}
                  className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-3 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400">
                    <span className="font-mono tabular-nums font-semibold text-[#171513] dark:text-zinc-100">
                      Q{idx + 1} · {subject} · {chapterRef}
                    </span>
                    <span>
                      {mcq.type} · {paper.year}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-[#171513] dark:text-zinc-100 leading-relaxed">
                    {mcq.question}
                  </p>

                  {mcq.assertion && mcq.reason && (
                    <div className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3 text-xs space-y-1 text-stone-800 dark:text-zinc-200">
                      <p>
                        <strong>Assertion (A):</strong> {mcq.assertion}
                      </p>
                      <p>
                        <strong>Reason (R):</strong> {mcq.reason}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {mcq.options.map((opt, oIdx) => {
                      const isPicked = chosen === oIdx;
                      const isCorrect = oIdx === mcq.correctIndex;
                      let style =
                        'border-[#E5E0D5] dark:border-zinc-700 bg-white dark:bg-zinc-800/70 text-stone-700 dark:text-zinc-200 hover:border-[#1E3A8A] dark:hover:border-sky-400 hover:bg-[#F5F7FF] dark:hover:bg-sky-950/50';
                      if (answered) {
                        if (isCorrect) {
                          style = 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-medium';
                        } else if (isPicked) {
                          style = 'border-red-500 bg-red-50 dark:bg-red-950/60 text-red-950 dark:text-red-200';
                        } else {
                          style = 'border-[#E5E0D5] dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900/40 text-stone-400 dark:text-zinc-500';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setMcqAnswers((prev) => ({ ...prev, [mcq.id]: oIdx }))
                          }
                          className={`text-left px-3 py-2 rounded-lg border text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${style}`}
                        >
                          <span>
                            <span className="font-mono text-xs mr-2 text-stone-400 dark:text-zinc-500">
                              ({String.fromCharCode(97 + oIdx)})
                            </span>
                            {opt}
                          </span>
                          {answered && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                          )}
                          {answered && isPicked && !isCorrect && (
                            <XCircle className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <p className="text-xs text-stone-700 dark:text-zinc-300 bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg px-3 py-2">
                      <strong className="text-[#171513] dark:text-zinc-100">Explanation:</strong> {mcq.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION B */}
      {(sectionFilter === 'all' || sectionFilter === 'B') && (
        <div className="space-y-3">
          <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3">
            <h2 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
              {paper.year} · Section B — Very Short Answer (2 Marks Each)
            </h2>
          </div>
          {renderSubjective(paper.sectionB)}
        </div>
      )}

      {/* SECTION C */}
      {(sectionFilter === 'all' || sectionFilter === 'C') && (
        <div className="space-y-3">
          <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3">
            <h2 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
              {paper.year} · Section C — Short Answer (3 Marks Each)
            </h2>
          </div>
          {renderSubjective(paper.sectionC)}
        </div>
      )}

      {/* SECTION D */}
      {(sectionFilter === 'all' || sectionFilter === 'D') && (
        <div className="space-y-3">
          <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3">
            <h2 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
              {paper.year} · Section D — Long Answer (5 Marks Each)
            </h2>
          </div>
          {renderSubjective(paper.sectionD)}
        </div>
      )}

      {/* SECTION E: Case Study */}
      {(sectionFilter === 'all' || sectionFilter === 'E') && (
        <div className="space-y-3">
          <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3">
            <h2 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
              {paper.year} · Section E — Case-Based Question (4 Marks)
            </h2>
          </div>

          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-4 shadow-xs">
            <p className="text-xs text-stone-500 dark:text-zinc-400">
              {paper.sectionE.subject} · {paper.sectionE.chapterRef} · {paper.year}
            </p>
            <h3 className="text-sm font-semibold text-[#171513] dark:text-zinc-100">{paper.sectionE.title}</h3>
            <blockquote className="bg-[#FBF9F5] dark:bg-zinc-800/70 border-y border-[#E5E0D5] dark:border-zinc-700/70 px-4 py-3 text-sm text-stone-800 dark:text-zinc-200 italic leading-relaxed">
              {paper.sectionE.passage}
            </blockquote>

            <div className="space-y-3">
              {paper.sectionE.subQuestions.map((sub) => (
                <div key={sub.label} className="space-y-1">
                  <p className="text-xs sm:text-sm font-medium text-[#171513] dark:text-zinc-100">
                    <span className="font-mono text-stone-500 dark:text-zinc-400 mr-2">{sub.label}</span>
                    {sub.question}{' '}
                    <span className="font-mono text-xs text-stone-400 dark:text-zinc-500">({sub.marks}M)</span>
                  </p>
                  {revealedIds[paper.sectionE.id] && (
                    <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700/60 rounded-lg px-3 py-2">
                      <strong>Answer:</strong> {sub.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => toggleReveal(paper.sectionE.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/70 hover:bg-blue-100 dark:hover:bg-sky-900/75 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {revealedIds[paper.sectionE.id] ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
              {revealedIds[paper.sectionE.id] ? 'Hide Case Solutions' : 'Reveal Case Solutions'}
            </button>
          </div>
        </div>
      )}

      {/* SECTION F: Map Skill Question */}
      {(sectionFilter === 'all' || sectionFilter === 'F') && (
        <div className="space-y-3">
          <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
              {paper.year} · Section F — Board Map Questions (5 Marks)
            </h2>
            <button
              type="button"
              onClick={() => setRevealMapNames((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-zinc-200 bg-[#F5F2EB] dark:bg-zinc-800 hover:bg-[#EAE4D7] dark:hover:bg-zinc-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {revealMapNames ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {revealMapNames ? 'Hide Map Answers' : 'Reveal Map Answers'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-6">
              <IndiaMapSvg
                items={mapItemsForYear}
                selectedItemId={activeMapId}
                quizPinLabels={pinLabelsForYear}
                revealLabels={revealMapNames}
                correctItemId={revealMapNames ? activeMapId : null}
                showRivers={true}
                onSelectItem={(item) => setSelectedMapItemId(item.id)}
              />
            </div>

            <div className="lg:col-span-6 space-y-3">
              {paper.sectionF.map((item) => {
                const isActive = activeMapId === item.mapItemId;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setSelectedMapItemId(item.mapItemId)}
                    className={`w-full text-left bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border rounded-xl p-4 space-y-1.5 transition-colors cursor-pointer ${
                      isActive ? 'border-[#1E3A8A] dark:border-sky-400' : 'border-[#E5E0D5] dark:border-zinc-700/70 hover:border-stone-400 dark:hover:border-zinc-500'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                      <span className="font-mono font-semibold text-[#1E3A8A] dark:text-sky-400">
                        Point {item.code} · {item.part}
                      </span>
                      {revealMapNames && (
                        <span className="font-semibold text-emerald-800 dark:text-emerald-400">{item.answer}</span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[#171513] dark:text-zinc-100 leading-relaxed">
                      {item.clue}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
