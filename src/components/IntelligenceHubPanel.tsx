import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Pause,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  CHAPTER_FREQUENCY_ANALYSIS,
  OFFICIAL_SOURCE_REGISTER,
  ORIGINAL_PREDICTED_QUESTION_BANK,
  PATTERN_EVOLUTION_TIMELINE,
  PRIORITY_CLASSIFICATION_2027,
  REPETITION_3_LEVELS,
  RESEARCH_METADATA,
} from '../data/intelligenceReport';
import { ALL_MAP_ITEMS } from '../data/mapData';
import {
  SAMPLE_PAPERS_3_SET,
  SampleCaseQuestion,
  SampleMcqQuestion,
  SampleSubjectiveQuestion,
} from '../data/samplePapers3Set';
import { SubjectName } from '../types/syllabus';
import { IndiaMapSvg } from './IndiaMapSvg';

type HubSubTab =
  | 'sample-papers'
  | 'report-charts'
  | 'predicted-bank'
  | 'source-register'
  | 'pdf-deliverables';

type DisciplineFilter = 'all' | SubjectName;

const PDF_DELIVERABLES = [
  {
    id: 'pdf-1',
    filename: 'CBSE_10Y_Social_Science_Analysis_Report.pdf',
    title: '10-Year Examination Analysis Report (2016–2026)',
    category: 'Research Report + Visual Charts',
    summary:
      'Complete 10-year trend synthesis, 2016–2027 pattern evolution, 3-level repetition matrix, 22-chapter audit, 4 subject analyses, 2027 priority ranking, and exam strategy.',
  },
  {
    id: 'pdf-2',
    filename: 'CBSE_Social_Science_Predicted_Question_Bank.pdf',
    category: 'Original Bank + Marking Appendix',
    title: `Original 2027 Predicted Question Bank (${ORIGINAL_PREDICTED_QUESTION_BANK.length} Questions)`,
    summary:
      'Original chapter-mapped predicted questions across all 4 subjects and CBSE formats (MCQ, Assertion-Reason, VSA, SA, LA, Case Study, Data, Map) with separate marking points.',
  },
  {
    id: 'pdf-3',
    filename: 'CBSE_Social_Science_Sample_Paper_1.pdf',
    category: '80 Marks · 38 Questions · Questions Only',
    title: 'Sample Paper 1 — Foundation Practice',
    summary:
      'Clean printable 3-hour examination booklet focused on foundational NCERT clarity across History, Geography, Political Science, and Economics (20M each).',
  },
  {
    id: 'pdf-4',
    filename: 'CBSE_Social_Science_Sample_Paper_2.pdf',
    category: '80 Marks · 38 Questions · Questions Only',
    title: 'Sample Paper 2 — Competency Practice',
    summary:
      'Application-heavy practice paper featuring scenarios, data tables, assertion-reasoning, and analytical case studies matching NEP 2020 assessment design.',
  },
  {
    id: 'pdf-5',
    filename: 'CBSE_Social_Science_Sample_Paper_3.pdf',
    category: '80 Marks · 38 Questions · Questions Only',
    title: 'Sample Paper 3 — Board Simulation',
    summary:
      'Balanced exam-day board simulation with internal OR choices and indirect map clues calibrated to official 2026–27 CBSE specimen rigor.',
  },
  {
    id: 'pdf-6',
    filename: 'CBSE_Social_Science_Answer_Keys.pdf',
    category: 'Separate Marking Schemes · Papers 1–3',
    title: 'Sample Papers 1, 2 & 3 Answer Keys & Value Points',
    summary:
      'Consolidated CBSE-style answer keys, MCQ explanations, step-wise 2M/3M/5M marking schemes, case study answers, and map locations for all three sample papers.',
  },
  {
    id: 'pdf-7',
    filename: 'CBSE_Official_Source_Register.pdf',
    category: 'Verified URLs · 2016–2026 Audit',
    title: 'Official CBSE & NCERT Source Register',
    summary:
      'Clickable audit register documenting official cbse.gov.in, cbseacademic.nic.in, and ncert.nic.in references, marking scheme status, and syllabus notes.',
  },
];

function formatTimer(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(
    2,
    '0'
  )}`;
}

export const IntelligenceHubPanel: React.FC = () => {
  const [subTab, setSubTab] = useState<HubSubTab>('sample-papers');

  // Sample Paper Simulator State
  const [activePaperId, setActivePaperId] = useState<'paper-1' | 'paper-2' | 'paper-3'>('paper-1');
  const [disciplineView, setDisciplineView] = useState<DisciplineFilter>('all');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [orChoice, setOrChoice] = useState<Record<string, 'main' | 'or'>>({});
  const [draftAnswers, setDraftAnswers] = useState<Record<string, string>>({});
  const [revealedSchemes, setRevealedSchemes] = useState<Record<string, boolean>>({});
  const [selfScores, setSelfScores] = useState<Record<string, number>>({});
  const [mapAnswers, setMapAnswers] = useState<Record<string, number>>({});
  const [activeMapTargetId, setActiveMapTargetId] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(10800);
  const [timerRunning, setTimerRunning] = useState(false);

  // Predicted Bank & Repetition Filters
  const [predSubject, setPredSubject] = useState<DisciplineFilter>('all');
  const [predRevealed, setPredRevealed] = useState<Record<string, boolean>>({});
  const [repSubject, setRepSubject] = useState<DisciplineFilter>('all');
  const [chapterSubject, setChapterSubject] = useState<DisciplineFilter>('all');

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const activePaper = useMemo(
    () => SAMPLE_PAPERS_3_SET.find((p) => p.id === activePaperId) || SAMPLE_PAPERS_3_SET[0],
    [activePaperId]
  );

  // Compute discipline-wise scores for active paper
  const scores = useMemo(() => {
    const calcMcq = (list: SampleMcqQuestion[]) =>
      list.filter((q) => mcqAnswers[q.id] === q.correctIndex).length;
    const calcSubj = (list: SampleSubjectiveQuestion[]) =>
      list.reduce((sum, q) => sum + (selfScores[q.id] ?? 0), 0);
    const calcCase = (cs: SampleCaseQuestion) => selfScores[cs.id] ?? 0;

    const histMapScore = activePaper.sectionAMapHistory.filter(
      (m) => mapAnswers[`${activePaper.id}-${m.code}`] === m.correctIndex
    ).length;

    const geoMapRaw = activePaper.sectionBMapGeography.filter(
      (m) => mapAnswers[`${activePaper.id}-${m.code}`] === m.correctIndex
    ).length;
    const geoMapScore = Math.min(3, geoMapRaw);

    const history =
      calcMcq(activePaper.sectionAMcqsHistory) +
      calcSubj(activePaper.sectionASubjectiveHistory) +
      calcCase(activePaper.sectionACaseHistory) +
      histMapScore;
    const geography =
      calcMcq(activePaper.sectionBMcqsGeography) +
      calcSubj(activePaper.sectionBSubjectiveGeography) +
      calcCase(activePaper.sectionBCaseGeography) +
      geoMapScore;
    const polSci =
      calcMcq(activePaper.sectionCMcqsPolSci) +
      calcSubj(activePaper.sectionCSubjectivePolSci) +
      calcCase(activePaper.sectionCCasePolSci);
    const economics =
      calcMcq(activePaper.sectionDMcqsEconomics) +
      calcSubj(activePaper.sectionDSubjectiveEconomics);

    return {
      history,
      geography,
      polSci,
      economics,
      total: history + geography + polSci + economics,
    };
  }, [activePaper, mcqAnswers, selfScores, mapAnswers]);

  const mapItemsForPaper = useMemo(() => {
    const ids = new Set([
      ...activePaper.sectionAMapHistory.map((m) => m.targetItemId),
      ...activePaper.sectionBMapGeography.map((m) => m.targetItemId),
    ]);
    return ALL_MAP_ITEMS.filter((item) => ids.has(item.id));
  }, [activePaper]);

  const mapPinLabelsForPaper = useMemo(() => {
    const labels: Record<string, string> = {};
    activePaper.sectionAMapHistory.forEach((m) => {
      labels[m.targetItemId] = `Q9(${m.code})`;
    });
    activePaper.sectionBMapGeography.forEach((m) => {
      labels[m.targetItemId] = `Q19(${m.code})`;
    });
    return labels;
  }, [activePaper]);

  const allPaperMapPrompts = useMemo(
    () => [...activePaper.sectionAMapHistory, ...activePaper.sectionBMapGeography],
    [activePaper]
  );

  const selectedMapPrompt =
    allPaperMapPrompts.find((m) => m.targetItemId === activeMapTargetId) ||
    allPaperMapPrompts[0];

  const resetActivePaper = () => {
    setMcqAnswers({});
    setOrChoice({});
    setDraftAnswers({});
    setRevealedSchemes({});
    setSelfScores({});
    setMapAnswers({});
    setSecondsLeft(10800);
    setTimerRunning(false);
  };

  const renderMcqCards = (mcqs: SampleMcqQuestion[]) => (
    <div className="space-y-4">
      {mcqs.map((mcq) => {
        const chosen = mcqAnswers[mcq.id];
        const answered = chosen !== undefined;
        return (
          <div
            key={mcq.id}
            className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-3 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400">
              <span className="font-mono tabular-nums font-semibold text-[#171513] dark:text-zinc-100">
                Q{mcq.qNumber} · {mcq.subject} · {mcq.chapterRef}
              </span>
              <span>{mcq.questionType} · 1 Mark</span>
            </div>
            <p className="text-sm font-medium text-[#171513] dark:text-zinc-100 leading-relaxed">{mcq.question}</p>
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
              {mcq.options.map((opt, idx) => {
                const isRight = idx === mcq.correctIndex;
                const isPicked = chosen === idx;
                let style =
                  'border-[#E5E0D5] dark:border-zinc-700 bg-white dark:bg-zinc-800/70 text-stone-700 dark:text-zinc-200 hover:border-[#1E3A8A] dark:hover:border-sky-400 hover:bg-[#F5F7FF] dark:hover:bg-sky-950/50';
                if (answered) {
                  if (isRight) {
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
                    onClick={() => setMcqAnswers((prev) => ({ ...prev, [mcq.id]: idx }))}
                    className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${style}`}
                  >
                    <span>
                      <span className="font-mono text-xs mr-2 text-stone-400 dark:text-zinc-500">
                        ({String.fromCharCode(97 + idx)})
                      </span>
                      {opt}
                    </span>
                    {answered && isRight && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                    )}
                    {answered && isPicked && !isRight && (
                      <XCircle className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
            {answered && (
              <p className="text-xs text-stone-700 dark:text-zinc-300 bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg px-3.5 py-2">
                <strong className="text-[#171513] dark:text-zinc-100">Explanation:</strong> {mcq.explanation}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );

  const renderSubjectiveCards = (questions: SampleSubjectiveQuestion[]) => (
    <div className="space-y-4">
      {questions.map((q) => {
        const choice = orChoice[q.id] || 'main';
        const isOr = choice === 'or' && Boolean(q.orQuestion);
        const prompt = isOr ? q.orQuestion! : q.question;
        const points = isOr && q.orMarkingPoints ? q.orMarkingPoints : q.markingPoints;
        const shown = Boolean(revealedSchemes[q.id]);
        const currentMark = selfScores[q.id];

        return (
          <div
            key={q.id}
            className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-3.5 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0ECE3] dark:border-zinc-800 pb-2.5 text-xs text-stone-500 dark:text-zinc-400">
              <span>
                <strong className="font-mono tabular-nums text-[#171513] dark:text-zinc-100">Q{q.qNumber}</strong>
                <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                <span>{q.chapterRef}</span>
                <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                <strong className="font-mono tabular-nums text-[#1E3A8A] dark:text-sky-400">{q.marks} Marks</strong>
                <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                <span>{q.wordLimit}</span>
              </span>

              {q.orQuestion && (
                <div className="flex items-center gap-1 p-0.5 bg-[#EFEAE0] dark:bg-zinc-800 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setOrChoice((prev) => ({ ...prev, [q.id]: 'main' }))}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                      !isOr
                        ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                        : 'text-stone-600 dark:text-zinc-300'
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
                        : 'text-stone-600 dark:text-zinc-300'
                    }`}
                  >
                    OR Option II
                  </button>
                </div>
              )}
            </div>

            <p className="text-sm sm:text-[15px] font-medium text-[#171513] dark:text-zinc-100 leading-relaxed">
              {prompt}
            </p>

            <textarea
              rows={q.marks === 5 ? 4 : 2}
              value={draftAnswers[q.id] || ''}
              onChange={(e) => setDraftAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
              placeholder={`Draft ${q.marks} crisp NCERT points here...`}
              className="w-full text-xs sm:text-sm bg-[#FBF9F5] dark:bg-zinc-950/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg p-3 text-[#171513] dark:text-zinc-100 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] dark:focus:ring-sky-400"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setRevealedSchemes((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/70 hover:bg-blue-100 dark:hover:bg-sky-900/75 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {shown ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                {shown ? 'Hide Value Points' : 'Reveal Marking Scheme'}
              </button>

              <div className="flex items-center gap-1 text-xs">
                <span className="text-stone-500 dark:text-zinc-400 mr-1">Self-score:</span>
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
              </div>
            </div>

            {shown && (
              <div className="bg-[#F7F4EE] dark:bg-zinc-800/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#171513] dark:text-zinc-100">
                  Expected Value Points ({q.marks} Marks)
                </p>
                <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-stone-800 dark:text-zinc-300 leading-relaxed">
                  {points.map((pt, i) => (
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

  const renderCaseCard = (cs: SampleCaseQuestion) => {
    const shown = Boolean(revealedSchemes[cs.id]);
    const currentMark = selfScores[cs.id];
    return (
      <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0ECE3] dark:border-zinc-800 pb-2.5 text-xs text-stone-500 dark:text-zinc-400">
          <span>
            <strong className="font-mono tabular-nums text-[#171513] dark:text-zinc-100">Q{cs.qNumber} Case Study</strong>
            <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
            <span>{cs.chapterRef}</span>
          </span>
          <span className="font-mono tabular-nums font-semibold text-[#1E3A8A] dark:text-sky-400">
            4 Marks (1 + 1 + 2)
          </span>
        </div>

        <h3 className="text-sm font-semibold text-[#171513] dark:text-zinc-100">{cs.title}</h3>
        <blockquote className="bg-[#FBF9F5] dark:bg-zinc-800/70 border-y border-[#E5E0D5] dark:border-zinc-700/70 px-4 py-3 text-sm text-stone-800 dark:text-zinc-200 italic leading-relaxed">
          {cs.passage}
        </blockquote>

        <div className="space-y-3">
          {cs.subQuestions.map((sub) => (
            <div key={sub.label} className="space-y-1">
              <p className="text-xs sm:text-sm font-medium text-[#171513] dark:text-zinc-100">
                <span className="font-mono text-stone-500 dark:text-zinc-400 mr-2">{sub.label}</span>
                {sub.question}{' '}
                <span className="font-mono text-xs text-stone-400 dark:text-zinc-500">({sub.marks}M)</span>
              </p>
              {shown && (
                <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700/60 rounded-lg px-3 py-2">
                  <strong>Answer:</strong> {sub.answer}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => setRevealedSchemes((prev) => ({ ...prev, [cs.id]: !prev[cs.id] }))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/70 hover:bg-blue-100 dark:hover:bg-sky-900/75 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {shown ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            {shown ? 'Hide Case Solutions' : 'Reveal Case Solutions'}
          </button>

          <div className="flex items-center gap-1 text-xs">
            <span className="text-stone-500 dark:text-zinc-400 mr-1">Self-score:</span>
            {[0, 1, 2, 3, 4].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setSelfScores((prev) => ({ ...prev, [cs.id]: m }))}
                className={`w-7 h-7 rounded-md font-mono tabular-nums text-xs border transition-colors cursor-pointer ${
                  currentMark === m
                    ? 'bg-[#1E3A8A] dark:bg-sky-600 border-[#1E3A8A] dark:border-sky-500 text-white font-semibold'
                    : 'bg-white dark:bg-zinc-800 border-[#DDD6C8] dark:border-zinc-700 text-stone-700 dark:text-zinc-200 hover:bg-[#F7F4EE] dark:hover:bg-zinc-700'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Research Cutoff Banner & Navigation Tabs */}
      <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#1E3A8A] dark:text-sky-400">
              CBSE Class 10 Social Science (087) · 10-Year Examination Intelligence &amp; 2027 Practice Suite
            </p>
            <p className="text-xs text-stone-600 dark:text-zinc-300 mt-0.5">
              Research Cutoff: <strong className="text-[#171513] dark:text-zinc-100">{RESEARCH_METADATA.researchCutoffDate}</strong> · Aligned strictly to 2026–27 CBSE Redesign (38 Questions · 20M × 4 Disciplines = 80 Marks).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSubTab('pdf-deliverables')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Download All 7 Official PDFs
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFEAE0] dark:bg-zinc-800 rounded-lg">
          {(
            [
              ['sample-papers', '3 Original Sample Papers (80M)'],
              ['report-charts', '10-Year Analysis & Charts'],
              ['predicted-bank', `Predicted Bank (${ORIGINAL_PREDICTED_QUESTION_BANK.length})`],
              ['source-register', 'Official Source Register'],
              ['pdf-deliverables', '7 PDF Deliverables'],
            ] as [HubSubTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === id
                  ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                  : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ================================================================== */}
      {/* TAB 1: THREE ORIGINAL 80-MARK SAMPLE PAPERS (38 Qs, 4 DISCIPLINES) */}
      {/* ================================================================== */}
      {subTab === 'sample-papers' && (
        <div className="space-y-6">
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-4 sm:p-5 space-y-4 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFEAE0] dark:bg-zinc-800 rounded-lg self-start">
                {SAMPLE_PAPERS_3_SET.map((paper) => (
                  <button
                    key={paper.id}
                    type="button"
                    onClick={() => {
                      setActivePaperId(paper.id);
                      setActiveMapTargetId(null);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activePaper.id === paper.id
                        ? 'bg-[#1E3A8A] dark:bg-sky-600 text-white shadow-xs'
                        : 'text-stone-700 dark:text-zinc-300 hover:bg-white/70 dark:hover:bg-zinc-700/70'
                    }`}
                  >
                    Paper {paper.paperNumber}: {paper.focusTag}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={`/deliverables/CBSE_Social_Science_Sample_Paper_${activePaper.paperNumber}.pdf`}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/70 hover:bg-blue-100 dark:hover:bg-sky-900/75 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  Paper {activePaper.paperNumber} PDF
                </a>
                <a
                  href="/deliverables/CBSE_Social_Science_Answer_Keys.pdf"
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-zinc-200 bg-[#F5F2EB] dark:bg-zinc-800 hover:bg-[#EAE4D7] dark:hover:bg-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Answer Key PDF
                </a>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FBF9F5] dark:bg-zinc-800 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg text-xs font-mono tabular-nums text-[#171513] dark:text-zinc-100">
                  <Clock className="w-3.5 h-3.5 text-[#1E3A8A] dark:text-sky-400" />
                  <span>{formatTimer(secondsLeft)}</span>
                  <button
                    type="button"
                    onClick={() => setTimerRunning((v) => !v)}
                    aria-label="Toggle timer"
                    className="text-[#1E3A8A] dark:text-sky-400 cursor-pointer ml-1"
                  >
                    {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={resetActivePaper}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-stone-700 dark:text-zinc-200 bg-[#F5F2EB] dark:bg-zinc-800 hover:bg-[#EAE4D7] dark:hover:bg-zinc-700 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-[#EFEAE0] dark:border-zinc-800">
              <div>
                <h2 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">{activePaper.title}</h2>
                <p className="text-xs text-stone-600 dark:text-zinc-300">{activePaper.subtitle}</p>
              </div>
              <p className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-400">
                Sec A Hist: {scores.history}/20 · Sec B Geo: {scores.geography}/20 · Sec C Pol Sci:{' '}
                {scores.polSci}/20 · Sec D Eco: {scores.economics}/20 ·{' '}
                <strong className="text-[#1E3A8A] dark:text-sky-400">Total: {scores.total}/80</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F5F2EB] dark:bg-zinc-800 rounded-lg self-start">
              {(
                [
                  ['all', 'Full 38-Q Paper (80M)'],
                  ['History', 'Sec A: History (20M · Q1–9)'],
                  ['Geography', 'Sec B: Geography (20M · Q10–19)'],
                  ['Political Science', 'Sec C: Pol Sci (20M · Q20–28)'],
                  ['Economics', 'Sec D: Economics (20M · Q29–38)'],
                ] as [DisciplineFilter, string][]
              ).map(([tab, label]) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setDisciplineView(tab)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    disciplineView === tab
                      ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                      : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* SECTION A: HISTORY (20M, Q1–Q9) */}
          {(disciplineView === 'all' || disciplineView === 'History') && (
            <section className="space-y-4">
              <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3 flex items-baseline justify-between">
                <h3 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
                  Section A — History (Q1–Q9 · 20 Marks)
                </h3>
                <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-400">
                  {scores.history}/20
                </span>
              </div>
              {renderMcqCards(activePaper.sectionAMcqsHistory)}
              {renderSubjectiveCards(activePaper.sectionASubjectiveHistory)}
              {renderCaseCard(activePaper.sectionACaseHistory)}
            </section>
          )}

          {/* SECTION B: GEOGRAPHY (20M, Q10–Q19) */}
          {(disciplineView === 'all' || disciplineView === 'Geography') && (
            <section className="space-y-4">
              <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3 flex items-baseline justify-between">
                <h3 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
                  Section B — Geography (Q10–Q19 · 20 Marks)
                </h3>
                <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-400">
                  {scores.geography}/20
                </span>
              </div>
              {renderMcqCards(activePaper.sectionBMcqsGeography)}
              {renderSubjectiveCards(activePaper.sectionBSubjectiveGeography)}
              {renderCaseCard(activePaper.sectionBCaseGeography)}
            </section>
          )}

          {/* INTERACTIVE COMBINED MAP FOR Q9 (HISTORY 2M) & Q19 (GEOGRAPHY 3M) */}
          {(disciplineView === 'all' ||
            disciplineView === 'History' ||
            disciplineView === 'Geography') && (
            <section className="space-y-4">
              <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3">
                <h3 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
                  Map Skill Questions — Q9 (History 2M) &amp; Q19 (Geography 3M, Attempt Any 3 of 4)
                </h3>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-6">
                  {(() => {
                    const key = `${activePaper.id}-${selectedMapPrompt.code}`;
                    const answered = mapAnswers[key] !== undefined;
                    const right = answered && mapAnswers[key] === selectedMapPrompt.correctIndex;
                    return (
                      <IndiaMapSvg
                        items={mapItemsForPaper}
                        selectedItemId={selectedMapPrompt.targetItemId}
                        quizPinLabels={mapPinLabelsForPaper}
                        revealLabels={answered}
                        correctItemId={right ? selectedMapPrompt.targetItemId : null}
                        wrongItemId={answered && !right ? selectedMapPrompt.targetItemId : null}
                        showRivers={true}
                        onSelectItem={(item) => setActiveMapTargetId(item.id)}
                      />
                    );
                  })()}
                </div>
                <div className="lg:col-span-6 space-y-3">
                  {allPaperMapPrompts.map((mp) => {
                    const key = `${activePaper.id}-${mp.code}`;
                    const chosen = mapAnswers[key];
                    const answered = chosen !== undefined;
                    const isFocused = selectedMapPrompt.targetItemId === mp.targetItemId;
                    return (
                      <div
                        key={key}
                        onClick={() => setActiveMapTargetId(mp.targetItemId)}
                        className={`bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border rounded-xl p-4 space-y-2.5 cursor-pointer shadow-xs ${
                          isFocused ? 'border-[#1E3A8A] dark:border-sky-400' : 'border-[#E5E0D5] dark:border-zinc-700/70'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                          <span className="font-mono font-semibold text-[#1E3A8A] dark:text-sky-400">
                            Pin {mp.code} · {mp.part}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-[#171513] dark:text-zinc-100">{mp.clue}</p>
                        <div className="grid grid-cols-2 gap-2">
                          {mp.options.map((opt, oIdx) => {
                            const isRight = oIdx === mp.correctIndex;
                            const isPicked = chosen === oIdx;
                            let style =
                              'border-[#E5E0D5] dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-800/70 text-stone-700 dark:text-zinc-200 hover:border-[#1E3A8A] dark:hover:border-sky-400';
                            if (answered) {
                              if (isRight) {
                                style = 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-semibold';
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
                                  setActiveMapTargetId(mp.targetItemId);
                                  setMapAnswers((prev) => ({ ...prev, [key]: oIdx }));
                                }}
                                className={`text-left px-3 py-1.5 rounded-lg border text-xs cursor-pointer ${style}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {answered && (
                          <p className="text-xs text-stone-600 dark:text-zinc-300">
                            <strong className="text-[#171513] dark:text-zinc-100">{mp.answerName}:</strong> {mp.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* SECTION C: POLITICAL SCIENCE (20M, Q20–Q28) */}
          {(disciplineView === 'all' || disciplineView === 'Political Science') && (
            <section className="space-y-4">
              <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3 flex items-baseline justify-between">
                <h3 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
                  Section C — Political Science (Q20–Q28 · 20 Marks)
                </h3>
                <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-400">
                  {scores.polSci}/20
                </span>
              </div>
              {renderMcqCards(activePaper.sectionCMcqsPolSci)}
              {renderSubjectiveCards(activePaper.sectionCSubjectivePolSci)}
              {renderCaseCard(activePaper.sectionCCasePolSci)}
            </section>
          )}

          {/* SECTION D: ECONOMICS (20M, Q29–Q38) */}
          {(disciplineView === 'all' || disciplineView === 'Economics') && (
            <section className="space-y-4">
              <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-4 py-3 flex items-baseline justify-between">
                <h3 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
                  Section D — Economics (Q29–Q38 · 20 Marks)
                </h3>
                <span className="text-xs font-mono tabular-nums text-stone-600 dark:text-zinc-400">
                  {scores.economics}/20
                </span>
              </div>
              {renderMcqCards(activePaper.sectionDMcqsEconomics)}
              {renderSubjectiveCards(activePaper.sectionDSubjectiveEconomics)}
            </section>
          )}
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 2: 10-YEAR INTELLIGENCE ANALYSIS REPORT & VISUAL CHARTS        */}
      {/* ================================================================== */}
      {subTab === 'report-charts' && (
        <div className="space-y-6">
          {/* Methodology & Strict Limitations Disclosure */}
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 space-y-3 shadow-xs">
            <h2 className="text-xl font-semibold text-[#171513] dark:text-zinc-100">
              Research Scope, Methodology &amp; Evidence Transparency
            </h2>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-zinc-300 leading-relaxed">
              {RESEARCH_METADATA.methodologyDisclosure}
            </p>
            <p className="text-xs text-stone-500 dark:text-zinc-400">
              <strong className="text-[#171513] dark:text-zinc-200">Research Cutoff:</strong> {RESEARCH_METADATA.researchCutoffDate} ·{' '}
              <strong className="text-[#171513] dark:text-zinc-200">Period Covered:</strong> {RESEARCH_METADATA.researchPeriod} ·{' '}
              <strong className="text-[#171513] dark:text-zinc-200">Disclaimer:</strong> Evidence tiers estimate revision priority from historical syllabus relevance—never guarantees of future board questions.
            </p>
          </div>

          {/* Visual Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart 1: 2027 Question Format Marks Breakdown */}
            <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-4 shadow-xs">
              <div>
                <h3 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
                  2027 CBSE Blueprint: Format Distribution (80 Marks)
                </h3>
                <p className="text-xs text-stone-500 dark:text-zinc-400">
                  38 compulsory questions split equally across 4 books (20M each)
                </p>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'MCQs / Objective (20 × 1M)', marks: 20, color: 'bg-[#1E3A8A] dark:bg-sky-500' },
                  { label: 'Long Answer (4 × 5M)', marks: 20, color: 'bg-[#0F766E] dark:bg-teal-500' },
                  { label: 'Short Answer (5 × 3M)', marks: 15, color: 'bg-[#C2410C] dark:bg-orange-500' },
                  { label: 'Case / Source-Based (3 × 4M)', marks: 12, color: 'bg-[#6D28D9] dark:bg-violet-500' },
                  { label: 'Very Short Answer (4 × 2M)', marks: 8, color: 'bg-[#B45309] dark:bg-amber-500' },
                  { label: 'Map Skill (2M Hist + 3M Geo)', marks: 5, color: 'bg-[#047857] dark:bg-emerald-500' },
                ].map((row) => (
                  <div key={row.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-stone-700 dark:text-zinc-300 font-medium">{row.label}</span>
                      <span className="font-mono tabular-nums font-semibold text-[#171513] dark:text-zinc-100">
                        {row.marks}M ({Math.round((row.marks / 80) * 100)}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full bg-[#EFEAE0] dark:bg-zinc-800 rounded-sm overflow-hidden">
                      <div
                        className={`h-full ${row.color}`}
                        style={{ width: `${(row.marks / 20) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart 2: 2027 Discipline-by-Discipline Question Composition */}
            <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-4 shadow-xs">
              <div>
                <h3 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
                  2027 Subject Section Blueprint (20 Marks Per Discipline)
                </h3>
                <p className="text-xs text-stone-500 dark:text-zinc-400">
                  Verified CBSE 2025–26 / 2026–27 Discipline-Grouped Architecture
                </p>
              </div>
              <div className="space-y-3">
                {[
                  {
                    sub: 'Section A · History (Q1–Q9)',
                    detail: '4×1M + 2M + 3M + 5M + 4M Case + 2M Map',
                    total: '20M',
                    color: 'bg-[#C2410C] dark:bg-orange-500',
                  },
                  {
                    sub: 'Section B · Geography (Q10–Q19)',
                    detail: '6×1M + 2M + 5M + 4M Case + 3M Map',
                    total: '20M',
                    color: 'bg-[#0F766E] dark:bg-teal-500',
                  },
                  {
                    sub: 'Section C · Political Science (Q20–Q28)',
                    detail: '4×1M + 2×2M + 3M + 5M + 4M Case',
                    total: '20M',
                    color: 'bg-[#1E3A8A] dark:bg-sky-500',
                  },
                  {
                    sub: 'Section D · Economics (Q29–Q38)',
                    detail: '6×1M + 3×3M + 5M LA',
                    total: '20M',
                    color: 'bg-[#B45309] dark:bg-amber-500',
                  },
                ].map((item) => (
                  <div
                    key={item.sub}
                    className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#171513] dark:text-zinc-100">{item.sub}</span>
                      <span className="font-mono tabular-nums font-semibold text-[#1E3A8A] dark:text-sky-400">
                        {item.total}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 dark:text-zinc-300">{item.detail}</p>
                    <div className="h-1.5 w-full bg-[#EFEAE0] dark:bg-zinc-900 rounded-sm overflow-hidden">
                      <div className={`h-full w-full ${item.color}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 10-Year Pattern Evolution Table */}
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-4 shadow-xs">
            <h3 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
              Examination Pattern Evolution (2016–2027)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E5E0D5] dark:border-zinc-700 text-stone-500 dark:text-zinc-400">
                    <th className="py-2 pr-4 font-semibold">Period</th>
                    <th className="py-2 pr-4 font-semibold">Marks</th>
                    <th className="py-2 pr-4 font-semibold">Structure</th>
                    <th className="py-2 pr-4 font-semibold">Competency</th>
                    <th className="py-2 font-semibold">Key Structural Shift</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE3] dark:divide-zinc-800 text-stone-700 dark:text-zinc-300">
                  {PATTERN_EVOLUTION_TIMELINE.map((row) => (
                    <tr key={row.period}>
                      <td className="py-2.5 pr-4 font-semibold text-[#171513] dark:text-zinc-100 align-top">
                        {row.period}
                      </td>
                      <td className="py-2.5 pr-4 font-mono tabular-nums align-top">
                        {row.totalMarks}
                      </td>
                      <td className="py-2.5 pr-4 align-top">{row.sectionStructure}</td>
                      <td className="py-2.5 pr-4 align-top">{row.competencyShare}</td>
                      <td className="py-2.5 align-top">{row.keyStructuralChange}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Three-Level Repetition Analysis Table */}
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
                  3-Level Question Repetition Matrix (Level A · Level B · Level C)
                </h3>
                <p className="text-xs text-stone-500 dark:text-zinc-400">
                  Distinguishes near-exact repeats from conceptual echoes and recurring CBSE phrasing patterns
                </p>
              </div>
              <select
                aria-label="Filter repetition by subject"
                value={repSubject}
                onChange={(e) => setRepSubject(e.target.value as DisciplineFilter)}
                className="text-xs bg-[#FBF9F5] dark:bg-zinc-950/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg px-3 py-1.5 text-[#171513] dark:text-zinc-100"
              >
                <option value="all">All 4 Subjects</option>
                <option value="History">History</option>
                <option value="Geography">Geography</option>
                <option value="Political Science">Political Science</option>
                <option value="Economics">Economics</option>
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E5E0D5] dark:border-zinc-700 text-stone-500 dark:text-zinc-400">
                    <th className="py-2 pr-3 font-semibold">Concept / Pattern</th>
                    <th className="py-2 pr-3 font-semibold">Subject &amp; Ch.</th>
                    <th className="py-2 pr-3 font-semibold">Years Observed</th>
                    <th className="py-2 pr-3 font-semibold">Type</th>
                    <th className="py-2 font-semibold">Variations to Practise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE3] dark:divide-zinc-800 text-stone-700 dark:text-zinc-300">
                  {REPETITION_3_LEVELS.filter(
                    (r) => repSubject === 'all' || r.subject === repSubject
                  ).map((r) => (
                    <tr key={r.id}>
                      <td className="py-2.5 pr-3 font-medium text-[#171513] dark:text-zinc-100 align-top">
                        {r.conceptOrPattern}
                      </td>
                      <td className="py-2.5 pr-3 align-top">
                        {r.subject} ({r.chapter})
                      </td>
                      <td className="py-2.5 pr-3 font-mono tabular-nums align-top">
                        {r.yearsObserved} · {r.marks}
                      </td>
                      <td className="py-2.5 pr-3 font-medium text-[#1E3A8A] dark:text-sky-400 align-top">
                        {r.repetitionType}
                      </td>
                      <td className="py-2.5 align-top">{r.variationsToPractise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* All 22 Chapters Syllabus & Evidence Matrix */}
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
                  22-Chapter Historical Evidence &amp; 2027 Syllabus Status Audit
                </h3>
                <p className="text-xs text-stone-500 dark:text-zinc-400">
                  Accounts explicitly for post-2022 NCERT rationalisation and non-board chapters
                </p>
              </div>
              <select
                aria-label="Filter chapters by subject"
                value={chapterSubject}
                onChange={(e) => setChapterSubject(e.target.value as DisciplineFilter)}
                className="text-xs bg-[#FBF9F5] dark:bg-zinc-950/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg px-3 py-1.5 text-[#171513] dark:text-zinc-100"
              >
                <option value="all">All 22 Chapters</option>
                <option value="History">History (Ch. 1–5)</option>
                <option value="Geography">Geography (Ch. 6–12)</option>
                <option value="Political Science">Political Science (Ch. 13–17)</option>
                <option value="Economics">Economics (Ch. 18–22)</option>
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E5E0D5] dark:border-zinc-700 text-stone-500 dark:text-zinc-400">
                    <th className="py-2 pr-3 font-semibold">Ch.</th>
                    <th className="py-2 pr-3 font-semibold">Title</th>
                    <th className="py-2 pr-3 font-semibold">2027 Status</th>
                    <th className="py-2 pr-3 font-semibold">Evidence Tier</th>
                    <th className="py-2 pr-3 font-semibold">Marks</th>
                    <th className="py-2 font-semibold">Recurring Core Concepts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE3] dark:divide-zinc-800 text-stone-700 dark:text-zinc-300">
                  {CHAPTER_FREQUENCY_ANALYSIS.filter(
                    (c) => chapterSubject === 'all' || c.subject === chapterSubject
                  ).map((c) => (
                    <tr key={c.chapterNumber}>
                      <td className="py-2.5 pr-3 font-mono tabular-nums font-semibold text-[#171513] dark:text-zinc-100 align-top">
                        {c.chapterNumber}
                      </td>
                      <td className="py-2.5 pr-3 font-medium text-[#171513] dark:text-zinc-100 align-top">
                        {c.title} <span className="text-stone-400 dark:text-zinc-500">({c.subject})</span>
                      </td>
                      <td className="py-2.5 pr-3 align-top">{c.syllabusStatus2027}</td>
                      <td className="py-2.5 pr-3 font-medium text-[#1E3A8A] dark:text-sky-400 align-top">
                        {c.evidenceTier}
                      </td>
                      <td className="py-2.5 pr-3 font-mono tabular-nums align-top">
                        {c.typicalMarks}
                      </td>
                      <td className="py-2.5 align-top">{c.recurringCoreConcepts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 2027 Revision Priority Tiers */}
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-4 shadow-xs">
            <h3 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
              Evidence-Based 2027 Revision Priority Classification
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {PRIORITY_CLASSIFICATION_2027.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#1E3A8A] dark:text-sky-400">{item.priority}</span>
                    <span className="font-mono text-stone-500 dark:text-zinc-400">{item.confidenceLabel}</span>
                  </div>
                  <p className="text-xs font-semibold text-[#171513] dark:text-zinc-100">
                    {item.subject} · {item.chapter}
                  </p>
                  <p className="text-xs text-stone-700 dark:text-zinc-300">{item.concept}</p>
                  <p className="text-[11px] text-stone-500 dark:text-zinc-400">
                    <strong className="text-[#171513] dark:text-zinc-200">2027 Format Focus:</strong> {item.potential2027Formats}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 3: ORIGINAL PREDICTED QUESTION BANK                            */}
      {/* ================================================================== */}
      {subTab === 'predicted-bank' && (
        <div className="space-y-4">
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div>
              <h2 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
                Original 2027 Predicted Practice Question Bank ({ORIGINAL_PREDICTED_QUESTION_BANK.length} Items)
              </h2>
              <p className="text-xs text-stone-500 dark:text-zinc-400">
                100% original questions mapped to recurring concepts &amp; NEP competency patterns. Attempt before checking marking points.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Filter predicted bank by subject"
                value={predSubject}
                onChange={(e) => setPredSubject(e.target.value as DisciplineFilter)}
                className="text-xs bg-[#FBF9F5] dark:bg-zinc-950/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg px-3 py-1.5 text-[#171513] dark:text-zinc-100"
              >
                <option value="all">
                  All Subjects ({ORIGINAL_PREDICTED_QUESTION_BANK.length})
                </option>
                {(['History', 'Geography', 'Political Science', 'Economics'] as SubjectName[]).map(
                  (sub) => (
                    <option key={sub} value={sub}>
                      {sub} ({ORIGINAL_PREDICTED_QUESTION_BANK.filter((q) => q.subject === sub).length})
                    </option>
                  )
                )}
              </select>
              <a
                href="/deliverables/CBSE_Social_Science_Predicted_Question_Bank.pdf"
                download
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/70 hover:bg-blue-100 dark:hover:bg-sky-900/75 rounded-lg whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                Download Bank PDF
              </a>
            </div>
          </div>

          <div className="space-y-4">
            {ORIGINAL_PREDICTED_QUESTION_BANK.filter(
              (item) => predSubject === 'all' || item.subject === predSubject
            ).map((item, idx) => {
              const shown = Boolean(predRevealed[item.id]);
              return (
                <div
                  key={item.id}
                  className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-3 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400 border-b border-[#F0ECE3] dark:border-zinc-800 pb-2.5">
                    <span>
                      <strong className="font-mono text-[#171513] dark:text-zinc-100">PQ{idx + 1}</strong>
                      <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                      <span className="font-semibold text-[#1E3A8A] dark:text-sky-400">{item.subject}</span>
                      <span className="mx-1.5 text-stone-300 dark:text-zinc-600">·</span>
                      <span>{item.chapter}</span>
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#171513] dark:text-zinc-100">
                      {item.marks} Marks · {item.questionType} · {item.difficulty}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#171513] dark:text-zinc-100 leading-relaxed">
                    {item.question}
                  </p>
                  {item.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-stone-700 dark:text-zinc-200">
                      {item.options.map((opt, oIdx) => (
                        <div
                          key={opt}
                          className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-md px-3 py-1.5"
                        >
                          ({String.fromCharCode(97 + oIdx)}) {opt}
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="text-xs text-stone-500 dark:text-zinc-400 italic">
                    Basis ({item.basis}): {item.rationale}
                  </p>
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setPredRevealed((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/70 hover:bg-blue-100 dark:hover:bg-sky-900/75 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {shown ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                      {shown ? 'Hide Marking Points' : 'View Expected Marking Points'}
                    </button>
                  </div>
                  {shown && (
                    <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-stone-800 dark:text-zinc-300 bg-[#F7F4EE] dark:bg-zinc-800/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg p-3.5">
                      {item.markingPoints.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ol>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 4: OFFICIAL CBSE & NCERT SOURCE REGISTER                       */}
      {/* ================================================================== */}
      {subTab === 'source-register' && (
        <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
                Official CBSE &amp; NCERT Source Register (2016–2026)
              </h2>
              <p className="text-xs text-stone-500 dark:text-zinc-400">
                Primary authoritative portals verified as of {RESEARCH_METADATA.researchCutoffDate}. No coaching site or blog is used as primary evidence.
              </p>
            </div>
            <a
              href="/deliverables/CBSE_Official_Source_Register.pdf"
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/70 hover:bg-blue-100 dark:hover:bg-sky-900/75 rounded-lg whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Source Register PDF
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E5E0D5] dark:border-zinc-700 text-stone-500 dark:text-zinc-400">
                  <th className="py-2 pr-3 font-semibold">Year</th>
                  <th className="py-2 pr-3 font-semibold">Paper / Syllabus Scope</th>
                  <th className="py-2 pr-3 font-semibold">Official Source</th>
                  <th className="py-2 pr-3 font-semibold">Marking Scheme</th>
                  <th className="py-2 font-semibold">Verification Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0ECE3] dark:divide-zinc-800 text-stone-700 dark:text-zinc-300">
                {OFFICIAL_SOURCE_REGISTER.map((row) => (
                  <tr key={row.year}>
                    <td className="py-2.5 pr-3 font-mono tabular-nums font-semibold text-[#171513] dark:text-zinc-100 align-top">
                      {row.year}
                    </td>
                    <td className="py-2.5 pr-3 align-top">
                      <p className="font-medium text-[#171513] dark:text-zinc-100">{row.paperOrSet}</p>
                      <p className="text-stone-500 dark:text-zinc-400 text-[11px] mt-0.5">{row.syllabusNote}</p>
                    </td>
                    <td className="py-2.5 pr-3 align-top">
                      <a
                        href={row.officialPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#1E3A8A] dark:text-sky-400 hover:underline font-medium"
                      >
                        {row.portalLabel}
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </td>
                    <td className="py-2.5 pr-3 align-top">{row.markingSchemeStatus}</td>
                    <td className="py-2.5 font-medium text-stone-800 dark:text-zinc-200 align-top">
                      {row.verificationStatus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TAB 5: ALL 7 OFFICIAL DOWNLOADABLE PDF DELIVERABLES                */}
      {/* ================================================================== */}
      {subTab === 'pdf-deliverables' && (
        <div className="space-y-4">
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-1 shadow-xs">
            <h2 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
              7 Printable &amp; Offline PDF Deliverables (CBSE Code 087 · 2027 Edition)
            </h2>
            <p className="text-xs text-stone-600 dark:text-zinc-300">
              Download any document directly for offline study, printing, or classroom mock testing. Question papers keep answers strictly separated into the Answer Keys PDF.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PDF_DELIVERABLES.map((pdf) => (
              <div
                key={pdf.id}
                className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="space-y-1.5">
                  <p className="text-[11px] font-mono text-[#1E3A8A] dark:text-sky-400 font-semibold">
                    {pdf.category}
                  </p>
                  <h3 className="text-base font-semibold text-[#171513] dark:text-zinc-100">{pdf.title}</h3>
                  <p className="text-xs text-stone-600 dark:text-zinc-300 leading-relaxed">{pdf.summary}</p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#F0ECE3] dark:border-zinc-800">
                  <span className="text-[11px] font-mono text-stone-400 dark:text-zinc-500 truncate">
                    {pdf.filename}
                  </span>
                  <a
                    href={`/deliverables/${pdf.filename}`}
                    download={pdf.filename}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
