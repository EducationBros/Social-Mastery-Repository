import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  FileCheck2,
  Pause,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { ALL_CHAPTERS } from '../data/allChapters';
import { ALL_MAP_ITEMS } from '../data/mapData';
import {
  CaseStudyMockQuestion,
  MOCK_SECTION_A,
  MOCK_SECTION_B,
  MOCK_SECTION_C,
  MOCK_SECTION_D,
  MOCK_SECTION_E,
  MOCK_SECTION_F,
  SubjectiveMockQuestion,
} from '../data/mockExam2027';
import { IndiaMapItem, McqType, SubjectName } from '../types/syllabus';
import {
  CaseQuestionEvaluation,
  evaluateCaseQuestion,
  evaluateFullMockPaper,
  evaluateSubjectiveQuestion,
  FullMockEvaluationReport,
  SubjectiveQuestionEvaluation,
} from '../utils/cbseMockEvaluator';
import { IndiaMapSvg } from './IndiaMapSvg';
import { IntelligenceHubPanel } from './IntelligenceHubPanel';
import {
  MockCoInformationPanel,
  MockEvaluatedScorecardPanel,
} from './MockEvaluationPanels';
import { PastPapersPanel } from './PastPapersPanel';
import { RepeatedPyqsPanel } from './RepeatedPyqsPanel';

export type DrillMode =
  | 'mock-2027'
  | 'past-10y'
  | 'repeated-pyqs'
  | 'intelligence-hub'
  | 'mcq-bank';
type SectionTab = 'all' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'evaluation' | 'co-info';
type FilterMode = 'all' | SubjectName;
type QuestionTypeFilter = 'all' | McqType;

interface BoardDrillViewProps {
  initialMode?: DrillMode;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function formatTimer(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(
    2,
    '0'
  )}`;
}

export const BoardDrillView: React.FC<BoardDrillViewProps> = ({
  initialMode = 'mock-2027',
}) => {
  const [mode, setMode] = useState<DrillMode>(initialMode);
  const [sectionTab, setSectionTab] = useState<SectionTab>('all');

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  // 3-Hour Exam Timer (10800s)
  const [secondsLeft, setSecondsLeft] = useState(10800);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Section A State
  const [secAAnswers, setSecAAnswers] = useState<Record<string, number>>({});

  // Sections B, C, D State
  const [orChoice, setOrChoice] = useState<Record<string, 'main' | 'or'>>({});
  const [draftAnswers, setDraftAnswers] = useState<Record<string, string>>({});
  const [revealedSchemes, setRevealedSchemes] = useState<Record<string, boolean>>({});
  const [selfScores, setSelfScores] = useState<Record<string, number>>({});

  // Section E Case Study State
  const [caseDrafts, setCaseDrafts] = useState<Record<string, string>>({});
  const [caseRevealed, setCaseRevealed] = useState<Record<string, boolean>>({});
  const [caseSelfScores, setCaseSelfScores] = useState<Record<string, number>>({});

  // Section F Map State
  const [secFAnswers, setSecFAnswers] = useState<Record<string, number>>({});
  const [activeMapPromptId, setActiveMapPromptId] = useState<string>(MOCK_SECTION_F[0].id);

  // CBSE Marking Scheme Evaluation State
  const [subjectiveEvals, setSubjectiveEvals] = useState<
    Record<string, SubjectiveQuestionEvaluation>
  >({});
  const [caseEvals, setCaseEvals] = useState<Record<string, CaseQuestionEvaluation>>({});
  const [evaluationReport, setEvaluationReport] = useState<FullMockEvaluationReport | null>(
    null
  );

  // 110-MCQ Bank State
  const [subjectFilter, setSubjectFilter] = useState<FilterMode>('all');
  const [typeFilter, setTypeFilter] = useState<QuestionTypeFilter>('all');
  const [boardOnly, setBoardOnly] = useState(true);
  const [bankAnswers, setBankAnswers] = useState<Record<string, number>>({});

  // Live 80-Mark Score Calculation
  const secAScore = MOCK_SECTION_A.filter(
    (item) => secAAnswers[item.mcq.id] === item.mcq.correctIndex
  ).length;
  const secBScore =
    Math.round(MOCK_SECTION_B.reduce((sum, q) => sum + (selfScores[q.id] ?? 0), 0) * 2) / 2;
  const secCScore =
    Math.round(MOCK_SECTION_C.reduce((sum, q) => sum + (selfScores[q.id] ?? 0), 0) * 2) / 2;
  const secDScore =
    Math.round(MOCK_SECTION_D.reduce((sum, q) => sum + (selfScores[q.id] ?? 0), 0) * 2) / 2;
  const secEScore =
    Math.round(MOCK_SECTION_E.reduce((sum, q) => sum + (caseSelfScores[q.id] ?? 0), 0) * 2) / 2;

  const secFHistoryScore = MOCK_SECTION_F.slice(0, 2).filter(
    (p) => secFAnswers[p.id] === p.correctIndex
  ).length;
  const secFGeoScore = Math.min(
    3,
    MOCK_SECTION_F.slice(2).filter((p) => secFAnswers[p.id] === p.correctIndex).length
  );
  const secFScore = secFHistoryScore + secFGeoScore;
  const totalMockScore =
    Math.round(
      (secAScore + secBScore + secCScore + secDScore + secEScore + secFScore) * 2
    ) / 2;

  const totalAttemptedInMock =
    Object.keys(secAAnswers).length +
    [...MOCK_SECTION_B, ...MOCK_SECTION_C, ...MOCK_SECTION_D].filter(
      (q) => (draftAnswers[q.id] || '').trim().length > 0
    ).length +
    MOCK_SECTION_E.filter((cs) =>
      cs.subQuestions.some((sub) => (caseDrafts[sub.label] || '').trim().length > 0)
    ).length +
    (Object.keys(secFAnswers).length > 0 ? 1 : 0);

  // Section F Map Pins & Labels
  const activePrompt =
    MOCK_SECTION_F.find((p) => p.id === activeMapPromptId) || MOCK_SECTION_F[0];

  const sectionFMapItems = useMemo(() => {
    const targetIds = new Set(MOCK_SECTION_F.map((p) => p.targetItemId));
    return ALL_MAP_ITEMS.filter((item) => targetIds.has(item.id));
  }, []);

  const sectionFPinLabels = useMemo(() => {
    const map: Record<string, string> = {};
    MOCK_SECTION_F.forEach((p) => {
      map[p.targetItemId] = p.code;
    });
    return map;
  }, []);

  const handleMapPinClick = (item: IndiaMapItem) => {
    const matchingPrompt = MOCK_SECTION_F.find((p) => p.targetItemId === item.id);
    if (!matchingPrompt) return;
    setActiveMapPromptId(matchingPrompt.id);
  };

  const handleEvaluateSingleSubjective = (q: SubjectiveMockQuestion) => {
    const ev = evaluateSubjectiveQuestion(
      q,
      draftAnswers[q.id] || '',
      orChoice[q.id] || 'main'
    );
    setSubjectiveEvals((prev) => ({ ...prev, [q.id]: ev }));
    setSelfScores((prev) => ({ ...prev, [q.id]: ev.awardedMarks }));
    setRevealedSchemes((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleEvaluateSingleCase = (cs: CaseStudyMockQuestion) => {
    const ev = evaluateCaseQuestion(cs, caseDrafts);
    setCaseEvals((prev) => ({ ...prev, [cs.id]: ev }));
    setCaseSelfScores((prev) => ({ ...prev, [cs.id]: ev.awardedMarks }));
    setCaseRevealed((prev) => ({ ...prev, [cs.id]: true }));
  };

  const handleEvaluateFullPaper = (targetTab?: 'evaluation' | 'co-info') => {
    const report = evaluateFullMockPaper({
      secAAnswers,
      draftAnswers,
      orChoice,
      caseDrafts,
      secFAnswers,
    });
    setEvaluationReport(report);
    setSubjectiveEvals(report.subjectiveEvaluations);
    setCaseEvals(report.caseEvaluations);

    const nextSubScores: Record<string, number> = {};
    const nextRevealed: Record<string, boolean> = {};
    Object.values(report.subjectiveEvaluations).forEach((ev) => {
      nextSubScores[ev.qId] = ev.awardedMarks;
      if (ev.attempted) nextRevealed[ev.qId] = true;
    });
    setSelfScores(nextSubScores);
    setRevealedSchemes((prev) => ({ ...prev, ...nextRevealed }));

    const nextCaseScores: Record<string, number> = {};
    const nextCaseRev: Record<string, boolean> = {};
    Object.values(report.caseEvaluations).forEach((ev) => {
      nextCaseScores[ev.qId] = ev.awardedMarks;
      if (ev.attempted) nextCaseRev[ev.qId] = true;
    });
    setCaseSelfScores(nextCaseScores);
    setCaseRevealed((prev) => ({ ...prev, ...nextCaseRev }));

    if (targetTab) {
      setSectionTab(targetTab);
    }
  };

  const resetMockPaper = () => {
    setSecAAnswers({});
    setOrChoice({});
    setDraftAnswers({});
    setRevealedSchemes({});
    setSelfScores({});
    setCaseDrafts({});
    setCaseRevealed({});
    setCaseSelfScores({});
    setSecFAnswers({});
    setSubjectiveEvals({});
    setCaseEvals({});
    setEvaluationReport(null);
    setSecondsLeft(10800);
    setTimerRunning(false);
  };

  // Filtered 110-MCQ Bank
  const filteredQuestions = useMemo(() => {
    const list: {
      chapterNumber: number;
      chapterTitle: string;
      subject: SubjectName;
      mcq: (typeof ALL_CHAPTERS)[number]['mcqs'][number];
    }[] = [];

    ALL_CHAPTERS.forEach((ch) => {
      if (boardOnly && !ch.isBoardEvaluated) return;
      if (subjectFilter !== 'all' && ch.subject !== subjectFilter) return;
      ch.mcqs.forEach((mcq) => {
        if (typeFilter !== 'all' && mcq.type !== typeFilter) return;
        list.push({
          chapterNumber: ch.number,
          chapterTitle: ch.title,
          subject: ch.subject,
          mcq,
        });
      });
    });

    return list;
  }, [subjectFilter, typeFilter, boardOnly]);

  const bankAttempted = filteredQuestions.filter(
    (item) => bankAnswers[item.mcq.id] !== undefined
  ).length;
  const bankCorrect = filteredQuestions.filter(
    (item) => bankAnswers[item.mcq.id] === item.mcq.correctIndex
  ).length;

  const renderSubjectiveBlock = (questions: SubjectiveMockQuestion[]) => {
    return (
      <div className="space-y-5">
        {questions.map((q) => {
          const choice = orChoice[q.id] || 'main';
          const isOr = choice === 'or' && Boolean(q.orQuestion);
          const displayedQuestion = isOr ? q.orQuestion! : q.question;
          const displayedPoints =
            isOr && q.orMarkingPoints ? q.orMarkingPoints : q.markingPoints;
          const draft = draftAnswers[q.id] || '';
          const words = countWords(draft);
          const isRevealed = Boolean(revealedSchemes[q.id]);
          const currentMark = selfScores[q.id];

          return (
            <div
              key={q.id}
              className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0ECE3] dark:border-zinc-800 pb-3">
                <div className="text-xs text-stone-500 dark:text-zinc-400">
                  <span className="font-mono tabular-nums font-semibold text-[#171513] dark:text-zinc-100">
                    Q{q.qNumber}
                  </span>
                  <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                  <span>{q.subject}</span>
                  <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                  <span>{q.chapterRef}</span>
                  <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                  <span className="font-mono tabular-nums text-[#1E3A8A] dark:text-sky-400 font-semibold">
                    {q.marks} Marks
                  </span>
                  <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                  <span>{q.wordLimit}</span>
                </div>

                {q.orQuestion && (
                  <div className="flex items-center gap-1 p-0.5 bg-[#EFEAE0] dark:bg-zinc-800 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setOrChoice((prev) => ({ ...prev, [q.id]: 'main' }))}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                        !isOr
                          ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                          : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
                      }`}
                    >
                      Option I
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrChoice((prev) => ({ ...prev, [q.id]: 'or' }))}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                        isOr
                          ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                          : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
                      }`}
                    >
                      OR Option II
                    </button>
                  </div>
                )}
              </div>

              <p className="text-sm sm:text-[15px] font-medium text-[#171513] dark:text-zinc-100 leading-relaxed">
                {displayedQuestion}
              </p>

              {/* Practice Scratchpad */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-zinc-400">
                  <label htmlFor={`draft-${q.id}`}>
                    Your Practice Answer ({q.marks} point-wise bullets recommended)
                  </label>
                  <span className="font-mono tabular-nums">{words} words</span>
                </div>
                <textarea
                  id={`draft-${q.id}`}
                  rows={q.marks === 5 ? 4 : 3}
                  value={draft}
                  onChange={(e) =>
                    setDraftAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  placeholder={`Draft your ${q.marks}-mark point-wise response here before checking the CBSE Marking Scheme...`}
                  className="w-full text-xs sm:text-sm bg-[#FBF9F5] dark:bg-zinc-950/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg p-3 text-[#171513] dark:text-zinc-100 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] dark:focus:ring-sky-400"
                />
              </div>

              {/* Evaluate Answer, Reveal Marking Scheme & Score */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEvaluateSingleSubjective(q)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1E3A8A] dark:bg-sky-600 hover:bg-[#172554] dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileCheck2 className="w-3.5 h-3.5" />
                    Evaluate Answer
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setRevealedSchemes((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/70 hover:bg-blue-100 dark:hover:bg-sky-900/75 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isRevealed ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                    {isRevealed ? 'Hide CBSE Marking Scheme' : 'Reveal CBSE Marking Scheme'}
                  </button>
                </div>

                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-stone-500 dark:text-zinc-400 mr-1">
                    {subjectiveEvals[q.id] ? 'Evaluated / Score:' : 'Self-score:'}
                  </span>
                  {Array.from({ length: q.marks + 1 }, (_, m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setSelfScores((prev) => ({ ...prev, [q.id]: m }))}
                      className={`w-7 h-7 rounded-md font-mono tabular-nums text-xs border transition-colors cursor-pointer ${
                        currentMark === m
                          ? 'bg-[#1E3A8A] dark:bg-sky-600 border-[#1E3A8A] dark:border-sky-500 text-white font-semibold'
                          : 'bg-white dark:bg-zinc-800 border-[#DDD6C8] dark:border-zinc-700 text-stone-700 dark:text-zinc-200 hover:bg-[#F7F4EE] dark:hover:bg-zinc-700'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                  {currentMark !== undefined && currentMark % 1 !== 0 && (
                    <span className="ml-1 px-2 py-0.5 rounded-md font-mono tabular-nums font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-700/60">
                      {currentMark}/{q.marks}
                    </span>
                  )}
                </div>
              </div>

              {subjectiveEvals[q.id] && (
                <div className="bg-[#EEF2FF]/70 dark:bg-sky-950/35 border border-blue-200 dark:border-sky-800/60 rounded-lg p-4 space-y-2.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#1E3A8A] dark:text-sky-300 flex items-center gap-1.5">
                      <Award className="w-4 h-4" />
                      CBSE Marking Scheme Evaluation: {subjectiveEvals[q.id].awardedMarks} / {q.marks} Marks
                    </span>
                    <span className="font-mono tabular-nums text-stone-600 dark:text-zinc-300">
                      {subjectiveEvals[q.id].wordCount} words written
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {subjectiveEvals[q.id].pointsEvaluated.map((pt, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        {pt.status === 'matched' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                        ) : pt.status === 'partial' ? (
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                        )}
                        <span className="text-stone-800 dark:text-zinc-200 leading-relaxed">
                          <strong className="font-mono uppercase mr-1">[{pt.status}]</strong>
                          {pt.pointText}
                        </span>
                      </div>
                    ))}
                  </div>
                  {subjectiveEvals[q.id].mistakesIdentified.length > 0 && (
                    <p className="text-red-800 dark:text-red-300">
                      <strong>Mistake Noted:</strong> {subjectiveEvals[q.id].mistakesIdentified[0]}
                    </p>
                  )}
                  <p className="text-stone-700 dark:text-zinc-300">
                    <strong>How to Improve:</strong> {subjectiveEvals[q.id].improvementTip}
                  </p>
                </div>
              )}

              {isRevealed && (
                <div className="bg-[#F7F4EE] dark:bg-zinc-800/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg p-4 space-y-2">
                  <p className="text-xs font-semibold text-[#171513] dark:text-zinc-100">
                    CBSE Examiner Value Points ({q.marks} × 1 = {q.marks} Marks)
                  </p>
                  <ol className="space-y-1.5 text-xs sm:text-sm text-stone-800 dark:text-zinc-300 list-decimal pl-5 leading-relaxed">
                    {displayedPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Header + Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 shadow-sm">
        <div>
          <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
            CBSE Class 10 Social Science (Code 087) · 2027 Examination Pattern
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#171513] dark:text-zinc-100 mt-1">
            {mode === 'mock-2027' && '2027 Full 80-Mark Board Mock Paper (Sections A–F)'}
            {mode === 'past-10y' && 'CBSE Previous 10+ Years Board Papers (2016–2026)'}
            {mode === 'repeated-pyqs' && 'Most Repeated CBSE Questions Vault (2016–2026)'}
            {mode === 'intelligence-hub' &&
              '10-Year Examination Intelligence, 3 Sample Papers & 7 PDFs'}
            {mode === 'mcq-bank' && 'Full 22-Chapter Board MCQ Bank (110 Questions)'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] dark:bg-zinc-800 rounded-lg self-start">
          {(
            [
              ['intelligence-hub', '2027 Report, 3 Sample Papers & PDFs'],
              ['past-10y', '10-Year Papers (2016–2026)'],
              ['repeated-pyqs', 'Most Repeated PYQs (32)'],
              ['mock-2027', '80M Mock (Sec A–F)'],
              ['mcq-bank', 'MCQ Bank (110)'],
            ] as [DrillMode, string][]
          ).map(([tabId, label]) => (
            <button
              key={tabId}
              type="button"
              onClick={() => setMode(tabId)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === tabId
                  ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                  : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ============================================================ */}
      {/* MODE 1: FULL 80-MARK 2027 MOCK PAPER (SECTIONS A TO F)       */}
      {/* ============================================================ */}
      {mode === 'mock-2027' && (
        <div className="space-y-6">
          {/* Exam Paper Control & Scoreboard Strip */}
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#171513] dark:text-zinc-100">
                Time Allowed: 3 Hours · Maximum Marks: 80 · 37 Compulsory Questions
              </p>
              <p className="text-xs text-stone-500 dark:text-zinc-400 font-mono tabular-nums">
                Score Breakdown — Sec A: {secAScore}/20 · Sec B: {secBScore}/8 · Sec C:{' '}
                {secCScore}/15 · Sec D: {secDScore}/20 · Sec E: {secEScore}/12 · Sec F:{' '}
                {secFScore}/5 · <strong className="text-[#1E3A8A] dark:text-sky-400">Total: {totalMockScore}/80</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FBF9F5] dark:bg-zinc-800 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg text-xs font-mono tabular-nums text-[#171513] dark:text-zinc-100">
                <Clock className="w-3.5 h-3.5 text-[#1E3A8A] dark:text-sky-400" />
                <span>{formatTimer(secondsLeft)}</span>
                <button
                  type="button"
                  onClick={() => setTimerRunning((prev) => !prev)}
                  aria-label={timerRunning ? 'Pause exam timer' : 'Start exam timer'}
                  className="text-[#1E3A8A] dark:text-sky-400 hover:text-[#172554] dark:hover:text-sky-300 cursor-pointer ml-1"
                >
                  {timerRunning ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleEvaluateFullPaper('evaluation')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1E3A8A] dark:bg-sky-600 hover:bg-[#172554] dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                Evaluate All Answers (80M)
              </button>

              <button
                type="button"
                onClick={() => handleEvaluateFullPaper('co-info')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/70 hover:bg-blue-100 dark:hover:bg-sky-900/75 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                Co-Info &amp; Mistakes
              </button>

              <button
                type="button"
                onClick={resetMockPaper}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-zinc-200 bg-[#F5F2EB] dark:bg-zinc-800 hover:bg-[#EAE4D7] dark:hover:bg-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Paper
              </button>
            </div>
          </div>

          {/* Section Selector Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] dark:bg-zinc-800 rounded-lg self-start">
            {(
              [
                ['all', 'Full Paper (37 Qs · 80M)'],
                ['A', 'Sec A: MCQs (20M)'],
                ['B', 'Sec B: 2-Mark (8M)'],
                ['C', 'Sec C: 3-Mark (15M)'],
                ['D', 'Sec D: 5-Mark (20M)'],
                ['E', 'Sec E: Case Study (12M)'],
                ['F', 'Sec F: Map Skill (5M)'],
                ['evaluation', 'Evaluated Scorecard (/80)'],
                ['co-info', 'Co-Information (Mistakes & Guide)'],
              ] as [SectionTab, string][]
            ).map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  if (tab === 'evaluation' || tab === 'co-info') {
                    handleEvaluateFullPaper(tab);
                  } else {
                    setSectionTab(tab);
                  }
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sectionTab === tab
                    ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                    : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* SECTION A: MCQs (Q1–Q20) */}
          {(sectionTab === 'all' || sectionTab === 'A') && (
            <section className="space-y-4">
              <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3 flex items-baseline justify-between">
                <h2 className="text-xl font-semibold text-[#171513] dark:text-zinc-100">
                  Section A — Multiple Choice Questions (Q1–Q20 · 20 × 1 = 20 Marks)
                </h2>
                <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-400">
                  Score: {secAScore}/20
                </span>
              </div>

              <div className="space-y-4">
                {MOCK_SECTION_A.map(({ qNumber, subject, chapterRef, mcq }) => {
                  const chosen = secAAnswers[mcq.id];
                  const answered = chosen !== undefined;

                  return (
                    <div
                      key={mcq.id}
                      className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-3 shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400">
                        <span className="font-mono tabular-nums font-semibold text-[#171513] dark:text-zinc-100">
                          Q{qNumber} · {subject} · {chapterRef}
                        </span>
                        <span>{mcq.type} · 1 Mark</span>
                      </div>

                      <p className="text-sm sm:text-[15px] font-medium text-[#171513] dark:text-zinc-100 leading-relaxed">
                        {mcq.question}
                      </p>

                      {mcq.assertion && mcq.reason && (
                        <div className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3 text-xs sm:text-sm space-y-1 text-stone-800 dark:text-zinc-200">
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
                              style =
                                'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-medium';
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
                                setSecAAnswers((prev) => ({ ...prev, [mcq.id]: oIdx }))
                              }
                              className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${style}`}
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
                        <p className="text-xs text-stone-700 dark:text-zinc-300 bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg px-3.5 py-2.5">
                          <strong className="text-[#171513] dark:text-zinc-100">Explanation:</strong>{' '}
                          {mcq.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* SECTION B: 2-MARK QUESTIONS (Q21–Q24) */}
          {(sectionTab === 'all' || sectionTab === 'B') && (
            <section className="space-y-4">
              <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3 flex items-baseline justify-between">
                <h2 className="text-xl font-semibold text-[#171513] dark:text-zinc-100">
                  Section B — Very Short Answer Questions (Q21–Q24 · 4 × 2 = 8 Marks)
                </h2>
                <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-400">
                  Self-Score: {secBScore}/8
                </span>
              </div>
              {renderSubjectiveBlock(MOCK_SECTION_B)}
            </section>
          )}

          {/* SECTION C: 3-MARK QUESTIONS (Q25–Q29) */}
          {(sectionTab === 'all' || sectionTab === 'C') && (
            <section className="space-y-4">
              <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3 flex items-baseline justify-between">
                <h2 className="text-xl font-semibold text-[#171513] dark:text-zinc-100">
                  Section C — Short Answer Questions (Q25–Q29 · 5 × 3 = 15 Marks)
                </h2>
                <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-400">
                  Self-Score: {secCScore}/15
                </span>
              </div>
              {renderSubjectiveBlock(MOCK_SECTION_C)}
            </section>
          )}

          {/* SECTION D: 5-MARK QUESTIONS (Q30–Q33) */}
          {(sectionTab === 'all' || sectionTab === 'D') && (
            <section className="space-y-4">
              <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3 flex items-baseline justify-between">
                <h2 className="text-xl font-semibold text-[#171513] dark:text-zinc-100">
                  Section D — Long Answer Questions (Q30–Q33 · 4 × 5 = 20 Marks)
                </h2>
                <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-400">
                  Self-Score: {secDScore}/20
                </span>
              </div>
              {renderSubjectiveBlock(MOCK_SECTION_D)}
            </section>
          )}

          {/* SECTION E: CASE STUDY QUESTIONS (Q34–Q36 · 3 × 4 = 12 Marks) */}
          {(sectionTab === 'all' || sectionTab === 'E') && (
            <section className="space-y-4">
              <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3 flex items-baseline justify-between">
                <h2 className="text-xl font-semibold text-[#171513] dark:text-zinc-100">
                  Section E — Case-Based Questions (Q34–Q36 · 3 × 4 = 12 Marks)
                </h2>
                <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-400">
                  Self-Score: {secEScore}/12
                </span>
              </div>

              <div className="space-y-5">
                {MOCK_SECTION_E.map((cs) => {
                  const isShown = Boolean(caseRevealed[cs.id]);
                  const currentCaseScore = caseSelfScores[cs.id];

                  return (
                    <div
                      key={cs.id}
                      className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 space-y-5 shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0ECE3] dark:border-zinc-800 pb-3">
                        <div className="text-xs text-stone-500 dark:text-zinc-400">
                          <span className="font-mono tabular-nums font-semibold text-[#171513] dark:text-zinc-100">
                            Q{cs.qNumber}
                          </span>
                          <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                          <span>{cs.subject}</span>
                          <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                          <span>{cs.chapterRef}</span>
                        </div>
                        <span className="text-xs font-mono tabular-nums font-semibold text-[#1E3A8A] dark:text-sky-400">
                          4 Marks (1 + 1 + 2)
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-sm font-semibold text-[#171513] dark:text-zinc-100">{cs.title}</h3>
                        <blockquote className="bg-[#FBF9F5] dark:bg-zinc-800/70 border-y border-[#E5E0D5] dark:border-zinc-700/70 px-4 py-3.5 text-sm text-stone-800 dark:text-zinc-200 leading-relaxed italic">
                          {cs.passage}
                        </blockquote>
                      </div>

                      <div className="space-y-4">
                        {cs.subQuestions.map((sub) => (
                          <div key={sub.label} className="space-y-1.5">
                            <p className="text-xs sm:text-sm font-medium text-[#171513] dark:text-zinc-100">
                              <span className="font-mono text-stone-500 dark:text-zinc-400 mr-2">
                                {sub.label}
                              </span>
                              {sub.question}{' '}
                              <span className="text-xs font-mono text-stone-400 dark:text-zinc-500">
                                ({sub.marks}M)
                              </span>
                            </p>
                            <input
                              type="text"
                              value={caseDrafts[sub.label] || ''}
                              onChange={(e) =>
                                setCaseDrafts((prev) => ({
                                  ...prev,
                                  [sub.label]: e.target.value,
                                }))
                              }
                              placeholder="Write your concise answer..."
                              className="w-full text-xs sm:text-sm bg-[#FBF9F5] dark:bg-zinc-950/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg px-3 py-2 text-[#171513] dark:text-zinc-100 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] dark:focus:ring-sky-400"
                            />
                            {isShown && (
                              <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700/60 rounded-lg px-3 py-2">
                                <strong>Marking Scheme:</strong> {sub.answer}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEvaluateSingleCase(cs)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1E3A8A] dark:bg-sky-600 hover:bg-[#172554] dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <FileCheck2 className="w-3.5 h-3.5" />
                            Evaluate Case Answers
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setCaseRevealed((prev) => ({ ...prev, [cs.id]: !prev[cs.id] }))
                            }
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/70 hover:bg-blue-100 dark:hover:bg-sky-900/75 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {isShown ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                            {isShown ? 'Hide Case Solutions' : 'Reveal Case Solutions'}
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs">
                          <span className="text-stone-500 dark:text-zinc-400 mr-1">
                            {caseEvals[cs.id] ? 'Evaluated / Score:' : 'Self-score:'}
                          </span>
                          {[0, 1, 2, 3, 4].map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() =>
                                setCaseSelfScores((prev) => ({ ...prev, [cs.id]: m }))
                              }
                              className={`w-7 h-7 rounded-md font-mono tabular-nums text-xs border transition-colors cursor-pointer ${
                                currentCaseScore === m
                                  ? 'bg-[#1E3A8A] dark:bg-sky-600 border-[#1E3A8A] dark:border-sky-500 text-white font-semibold'
                                  : 'bg-white dark:bg-zinc-800 border-[#DDD6C8] dark:border-zinc-700 text-stone-700 dark:text-zinc-200 hover:bg-[#F7F4EE] dark:hover:bg-zinc-700'
                              }`}
                            >
                              {m}
                            </button>
                          ))}
                          {currentCaseScore !== undefined && currentCaseScore % 1 !== 0 && (
                            <span className="ml-1 px-2 py-0.5 rounded-md font-mono tabular-nums font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-700/60">
                              {currentCaseScore}/4
                            </span>
                          )}
                        </div>
                      </div>

                      {caseEvals[cs.id] && (
                        <div className="bg-[#EEF2FF]/70 dark:bg-sky-950/35 border border-blue-200 dark:border-sky-800/60 rounded-lg p-3.5 space-y-2 text-xs">
                          <p className="font-semibold text-[#1E3A8A] dark:text-sky-300 flex items-center gap-1.5">
                            <Award className="w-4 h-4" />
                            Case Study Marking Evaluation: {caseEvals[cs.id].awardedMarks} / 4 Marks
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            {caseEvals[cs.id].subEvaluations.map((sub) => (
                              <div
                                key={sub.label}
                                className="bg-white dark:bg-zinc-900/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-md px-2.5 py-2"
                              >
                                <span className="font-mono font-semibold text-[#171513] dark:text-zinc-100">
                                  {sub.label}: {sub.awardedMarks}/{sub.marks}M
                                </span>
                                <p className="text-[11px] text-stone-600 dark:text-zinc-400">
                                  {sub.attempted
                                    ? sub.awardedMarks === sub.marks
                                      ? 'Full credit'
                                      : `Missing: ${sub.missingTerms.slice(0, 2).join(', ')}`
                                    : 'Blank'}
                                </p>
                              </div>
                            ))}
                          </div>
                          <p className="text-stone-700 dark:text-zinc-300">
                            <strong>Tip:</strong> {caseEvals[cs.id].improvementTip}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* SECTION F: MAP SKILL-BASED QUESTION (Q37 · 2 + 3 = 5 Marks) */}
          {(sectionTab === 'all' || sectionTab === 'F') && (
            <section className="space-y-4">
              <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3 flex items-baseline justify-between">
                <h2 className="text-xl font-semibold text-[#171513] dark:text-zinc-100">
                  Section F — Map Skill-Based Question (Q37 · 2 + 3 = 5 Marks)
                </h2>
                <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-400">
                  Score: {secFScore}/5 (History {secFHistoryScore}/2 + Geo {secFGeoScore}/3)
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left: Interactive Board Map */}
                <div className="lg:col-span-6 space-y-2">
                  {(() => {
                    const activeAnswered = secFAnswers[activePrompt.id] !== undefined;
                    const activeRight =
                      activeAnswered && secFAnswers[activePrompt.id] === activePrompt.correctIndex;
                    return (
                      <IndiaMapSvg
                        items={sectionFMapItems}
                        selectedItemId={activePrompt.targetItemId}
                        quizPinLabels={sectionFPinLabels}
                        revealLabels={activeAnswered}
                        correctItemId={activeRight ? activePrompt.targetItemId : null}
                        wrongItemId={
                          activeAnswered && !activeRight ? activePrompt.targetItemId : null
                        }
                        showRivers={true}
                        onSelectItem={handleMapPinClick}
                      />
                    );
                  })()}
                  <p className="text-xs text-stone-500 dark:text-zinc-400">
                    Points A &amp; B represent Q37(a) History (2 Marks); Points i–iv represent Q37(b) Geography (attempt any 3 of 4 for 3 Marks). Click any pin on the map to highlight its clue card and select your answer.
                  </p>
                </div>

                {/* Right: 37(a) & 37(b) Interactive Clues */}
                <div className="lg:col-span-6 space-y-4">
                  {MOCK_SECTION_F.map((prompt) => {
                    const chosen = secFAnswers[prompt.id];
                    const answered = chosen !== undefined;
                    const isActive = activePrompt.id === prompt.id;

                    return (
                      <div
                        key={prompt.id}
                        onClick={() => setActiveMapPromptId(prompt.id)}
                        className={`bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border rounded-xl p-4 space-y-3 transition-colors cursor-pointer shadow-xs ${
                          isActive ? 'border-[#1E3A8A] dark:border-sky-400' : 'border-[#E5E0D5] dark:border-zinc-700/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400">
                          <span className="font-mono font-semibold text-[#1E3A8A] dark:text-sky-400">
                            Point {prompt.code}
                          </span>
                          <span>{prompt.part}</span>
                        </div>

                        <p className="text-xs sm:text-sm font-medium text-[#171513] dark:text-zinc-100 leading-relaxed">
                          {prompt.clue}
                        </p>

                        <div className="grid grid-cols-2 gap-2">
                          {prompt.options.map((opt, idx) => {
                            const isRight = idx === prompt.correctIndex;
                            const isPicked = chosen === idx;

                            let style =
                              'border-[#E5E0D5] dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-800/70 text-stone-700 dark:text-zinc-200 hover:border-[#1E3A8A] dark:hover:border-sky-400';
                            if (answered) {
                              if (isRight) {
                                style =
                                  'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-semibold';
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
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveMapPromptId(prompt.id);
                                  setSecFAnswers((prev) => ({
                                    ...prev,
                                    [prompt.id]: idx,
                                  }));
                                }}
                                className={`text-left px-3 py-2 rounded-lg border text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${style}`}
                              >
                                <span>{opt}</span>
                                {answered && isRight && (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                                )}
                                {answered && isPicked && !isRight && (
                                  <XCircle className="w-3.5 h-3.5 text-red-700 dark:text-red-400 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {answered && (
                          <p className="text-xs text-stone-600 dark:text-zinc-300">{prompt.explanation}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* END-OF-PAPER FULL EVALUATION & TOTAL MARKS CTA */}
          {(sectionTab === 'all' || sectionTab === 'F') && (
            <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#1E3A8A] dark:text-sky-400">
                  End of Question Paper · Complete CBSE Marking Scheme Check
                </p>
                <h3 className="text-lg sm:text-xl font-semibold text-[#171513] dark:text-zinc-100">
                  {evaluationReport
                    ? `Evaluated Total Score: ${evaluationReport.totalAwarded} / 80 Marks (${evaluationReport.percentage}% · ${evaluationReport.cbseGrade.split('·')[0].trim()})`
                    : `Ready to Evaluate All Provided Answers (${totalAttemptedInMock}/37 Questions Attempted)`}
                </h3>
                <p className="text-xs text-stone-600 dark:text-zinc-300">
                  Evaluates every answered question across Sections A–F (including all written answers Q21–Q33 and Case Studies Q34–Q36) against the CBSE Marking Scheme and shows your overall marks.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleEvaluateFullPaper('evaluation')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#1E3A8A] dark:bg-sky-600 hover:bg-[#172554] dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileCheck2 className="w-4 h-4" />
                  Evaluate Full Paper &amp; View Total Marks
                </button>
                <button
                  type="button"
                  onClick={() => handleEvaluateFullPaper('co-info')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/70 hover:bg-blue-100 dark:hover:bg-sky-900/75 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  Open Co-Information Tab
                </button>
              </div>
            </div>
          )}

          {/* EVALUATED SCORECARD TAB */}
          {sectionTab === 'evaluation' && evaluationReport && (
            <MockEvaluatedScorecardPanel
              report={evaluationReport}
              onJumpToSection={(tab) => setSectionTab(tab)}
              onOpenCoInfo={() => handleEvaluateFullPaper('co-info')}
              onReEvaluate={() => handleEvaluateFullPaper('evaluation')}
            />
          )}

          {/* EXAMINER CO-INFORMATION TAB */}
          {sectionTab === 'co-info' && evaluationReport && (
            <MockCoInformationPanel
              report={evaluationReport}
              onJumpToSection={(tab) => setSectionTab(tab)}
              onOpenScorecard={() => handleEvaluateFullPaper('evaluation')}
            />
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* MODE 2: 22-CHAPTER MCQ BANK (110 QUESTIONS)                  */}
      {/* ============================================================ */}
      {mode === 'mcq-bank' && (
        <div className="space-y-6">
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-xs">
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

            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Filter by question format"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as QuestionTypeFilter)}
                className="text-xs bg-[#FBF9F5] dark:bg-zinc-950/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg px-3 py-1.5 text-[#171513] dark:text-zinc-100"
              >
                <option value="all">All Question Types</option>
                <option value="Direct NCERT">Direct NCERT</option>
                <option value="Assertion-Reason">Assertion-Reason Only</option>
                <option value="Statement / Match">Statement / Match Only</option>
                <option value="Map / Source Clue">Map / Source Clues Only</option>
              </select>

              <label className="inline-flex items-center gap-2 text-xs text-stone-700 dark:text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={boardOnly}
                  onChange={(e) => setBoardOnly(e.target.checked)}
                  className="rounded border-stone-300 dark:border-zinc-600 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                />
                <span>Board-Evaluated Chapters Only (2027)</span>
              </label>

              <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-300">
                Score: <strong className="text-[#171513] dark:text-zinc-100">{bankCorrect}</strong>/{bankAttempted}
              </span>

              {bankAttempted > 0 && (
                <button
                  type="button"
                  onClick={() => setBankAnswers({})}
                  className="inline-flex items-center gap-1 text-xs text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            {filteredQuestions.map(({ chapterNumber, chapterTitle, subject, mcq }, index) => {
              const chosen = bankAnswers[mcq.id];
              const answered = chosen !== undefined;

              return (
                <div
                  key={mcq.id}
                  className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-3.5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400">
                    <span className="font-mono tabular-nums font-semibold text-[#171513] dark:text-zinc-100">
                      #{index + 1} · Ch. {chapterNumber}: {chapterTitle}
                    </span>
                    <span>
                      {subject} · {mcq.type}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] font-medium text-[#171513] dark:text-zinc-100 leading-relaxed">
                    {mcq.question}
                  </p>

                  {mcq.assertion && mcq.reason && (
                    <div className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3 text-xs sm:text-sm space-y-1 text-stone-800 dark:text-zinc-200">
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
                          style =
                            'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-medium';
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
                            setBankAnswers((prev) => ({ ...prev, [mcq.id]: oIdx }))
                          }
                          className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${style}`}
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
                    <p className="text-xs text-stone-700 dark:text-zinc-300 bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg px-3.5 py-2.5">
                      <strong className="text-[#171513] dark:text-zinc-100">Explanation:</strong> {mcq.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {mode === 'past-10y' && <PastPapersPanel />}
      {mode === 'repeated-pyqs' && <RepeatedPyqsPanel />}
      {mode === 'intelligence-hub' && <IntelligenceHubPanel />}
    </section>
  );
};
