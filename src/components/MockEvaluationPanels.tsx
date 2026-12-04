import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  FileCheck2,
  HelpCircle,
  Lightbulb,
  Target,
  TrendingDown,
  XCircle,
} from 'lucide-react';
import {
  MOCK_SECTION_B,
  MOCK_SECTION_C,
  MOCK_SECTION_D,
  MOCK_SECTION_E,
} from '../data/mockExam2027';
import { SubjectName } from '../types/syllabus';
import {
  FullMockEvaluationReport,
  QUESTION_DECODING_GUIDE,
} from '../utils/cbseMockEvaluator';

type AuditFilter = 'all' | 'attempted' | 'needs-attention';
type DecoderFilter = 'all' | 'weak' | SubjectName;

interface ScorecardProps {
  report: FullMockEvaluationReport;
  onJumpToSection: (tab: 'A' | 'B' | 'C' | 'D' | 'E' | 'F') => void;
  onOpenCoInfo: () => void;
  onReEvaluate: () => void;
}

export const MockEvaluatedScorecardPanel: React.FC<ScorecardProps> = ({
  report,
  onJumpToSection,
  onOpenCoInfo,
  onReEvaluate,
}) => {
  const [auditFilter, setAuditFilter] = useState<AuditFilter>('all');

  const subjectiveList = useMemo(
    () =>
      Object.values(report.subjectiveEvaluations).sort(
        (a, b) => a.qNumber - b.qNumber
      ),
    [report.subjectiveEvaluations]
  );

  const caseList = useMemo(
    () =>
      Object.values(report.caseEvaluations).sort((a, b) => a.qNumber - b.qNumber),
    [report.caseEvaluations]
  );

  const filteredSubjective = useMemo(() => {
    return subjectiveList.filter((ev) => {
      if (auditFilter === 'attempted') return ev.attempted;
      if (auditFilter === 'needs-attention') return ev.awardedMarks < ev.maxMarks;
      return true;
    });
  }, [subjectiveList, auditFilter]);

  const filteredCases = useMemo(() => {
    return caseList.filter((ev) => {
      if (auditFilter === 'attempted') return ev.attempted;
      if (auditFilter === 'needs-attention') return ev.awardedMarks < ev.maxMarks;
      return true;
    });
  }, [caseList, auditFilter]);

  const secASummary = report.sectionSummaries.find((s) => s.section === 'A');
  const secFSummary = report.sectionSummaries.find((s) => s.section === 'F');

  return (
    <div className="space-y-6">
      {/* Overall Total Marks Hero Banner */}
      <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#F0ECE3] dark:border-zinc-800 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E3A8A] dark:text-sky-400">
              <Award className="w-4 h-4" />
              <span>CBSE Official Marking Scheme Evaluation · Evaluated at {report.evaluatedAt}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#171513] dark:text-zinc-100">
              Overall Mock Score:{' '}
              <span className="font-mono tabular-nums text-[#1E3A8A] dark:text-sky-400">
                {report.totalAwarded} / {report.totalMax}
              </span>{' '}
              <span className="text-lg sm:text-xl text-stone-500 dark:text-zinc-400 font-mono tabular-nums">
                ({report.percentage}%)
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-zinc-300">
              Projected Grade: <strong className="text-[#171513] dark:text-zinc-100">{report.cbseGrade}</strong> · Attempted{' '}
              <span className="font-mono tabular-nums font-semibold">
                {report.attemptedQuestionsCount}/{report.totalQuestionsCount}
              </span>{' '}
              compulsory questions across Sections A–F.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onReEvaluate}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#171513] dark:text-zinc-100 bg-[#F5F2EB] dark:bg-zinc-800 hover:bg-[#EAE4D7] dark:hover:bg-zinc-700 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              Re-Evaluate Latest Answers
            </button>
            <button
              type="button"
              onClick={onOpenCoInfo}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1E3A8A] dark:bg-sky-600 hover:bg-[#172554] dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              Open Co-Information &amp; Mistakes
            </button>
          </div>
        </div>

        {/* Section-by-Section Summary Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {report.sectionSummaries.map((sec) => {
            const pct = sec.max > 0 ? Math.round((sec.awarded / sec.max) * 100) : 0;
            return (
              <div
                key={sec.section}
                className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#171513] dark:text-zinc-100">
                    Sec {sec.section} · {sec.label}
                  </span>
                  <span className="text-xs font-mono tabular-nums font-bold text-[#1E3A8A] dark:text-sky-400">
                    {sec.awarded}/{sec.max}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[#E7E2D8] dark:bg-zinc-700 rounded-sm overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      pct >= 75
                        ? 'bg-emerald-600 dark:bg-emerald-500'
                        : pct >= 45
                        ? 'bg-amber-600 dark:bg-amber-500'
                        : 'bg-red-600 dark:bg-red-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-zinc-400">
                  <span className="font-mono tabular-nums">
                    Attempted {sec.attemptedQuestions}/{sec.totalQuestions}
                  </span>
                  <button
                    type="button"
                    onClick={() => onJumpToSection(sec.section)}
                    className="inline-flex items-center gap-1 text-[#1E3A8A] dark:text-sky-400 hover:underline font-medium cursor-pointer"
                  >
                    Review <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4-Discipline Weightage Breakdown (20M Each) */}
        <div className="space-y-2.5 pt-1">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
            Discipline-Wise Marks Breakdown (CBSE 20 Marks Per Book)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {report.disciplineBreakdown.map((d) => (
              <div
                key={d.subject}
                className="bg-white dark:bg-zinc-950/60 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#171513] dark:text-zinc-100">
                    {d.subject}
                  </span>
                  <span className="font-mono tabular-nums font-bold text-[#171513] dark:text-zinc-100">
                    {d.awarded}/{d.max}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[#EFEAE0] dark:bg-zinc-800 rounded-sm overflow-hidden">
                  <div
                    className="h-full bg-[#1E3A8A] dark:bg-sky-500"
                    style={{ width: `${d.percentage}%` }}
                  />
                </div>
                <p className="text-[11px] font-mono tabular-nums text-stone-500 dark:text-zinc-400">
                  {d.percentage}% accuracy
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Strip for Question-by-Question Audit */}
      <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div>
          <h3 className="text-sm font-semibold text-[#171513] dark:text-zinc-100">
            Question-by-Question CBSE Marking Scheme Audit (All 37 Questions)
          </h3>
          <p className="text-xs text-stone-500 dark:text-zinc-400">
            Shows exact CBSE Value Points matched, partial credit, missing keywords, and Section A/F mistakes.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] dark:bg-zinc-800 rounded-lg">
          {(
            [
              ['all', 'All Questions'],
              ['attempted', 'Attempted Only'],
              ['needs-attention', 'Missed / Lost Marks'],
            ] as [AuditFilter, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setAuditFilter(id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                auditFilter === id
                  ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                  : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Section A Audit Summary */}
      <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-3 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0ECE3] dark:border-zinc-800 pb-2.5">
          <h4 className="text-sm font-semibold text-[#171513] dark:text-zinc-100">
            Section A Audit — Objective MCQs (Q1–Q20)
          </h4>
          <span className="text-xs font-mono tabular-nums font-semibold text-[#1E3A8A] dark:text-sky-400">
            {secASummary?.awarded ?? 0}/20 Marks · {report.mcqWrongList.length} Wrong · {report.mcqUnattemptedCount} Skipped
          </span>
        </div>

        {report.mcqWrongList.length === 0 && report.mcqUnattemptedCount === 0 ? (
          <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Full 20/20 on Section A MCQs! Zero objective errors.
          </p>
        ) : (
          <div className="space-y-2.5">
            {report.mcqWrongList.map((m) => (
              <div
                key={m.qNumber}
                className="bg-red-50/75 dark:bg-red-950/35 border border-red-200 dark:border-red-800/60 rounded-lg p-3 space-y-1 text-xs"
              >
                <div className="flex items-center justify-between gap-2 font-semibold text-red-950 dark:text-red-200">
                  <span>
                    Q{m.qNumber} ({m.subject}) — 0/1 Mark
                  </span>
                  <button
                    type="button"
                    onClick={() => onJumpToSection('A')}
                    className="text-[#1E3A8A] dark:text-sky-400 hover:underline font-medium cursor-pointer"
                  >
                    Fix in Sec A
                  </button>
                </div>
                <p className="text-stone-800 dark:text-zinc-200">{m.question}</p>
                <p className="text-red-800 dark:text-red-300">
                  <strong>Your Answer:</strong> {m.chosenText} ·{' '}
                  <strong className="text-emerald-800 dark:text-emerald-300">
                    Correct: {m.correctText}
                  </strong>
                </p>
                <p className="text-stone-600 dark:text-zinc-400">{m.explanation}</p>
              </div>
            ))}
            {report.mcqUnattemptedCount > 0 && (
              <p className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-lg px-3 py-2">
                {report.mcqUnattemptedCount} MCQ(s) in Section A are currently unattempted.{' '}
                <button
                  type="button"
                  onClick={() => onJumpToSection('A')}
                  className="font-semibold underline cursor-pointer"
                >
                  Complete Section A
                </button>
              </p>
            )}
          </div>
        )}
      </div>

      {/* Sections B, C, D Written Subjective Evaluation Cards */}
      <div className="space-y-4">
        <h4 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
          Sections B, C &amp; D — Written Answer Evaluations (Q21–Q33)
        </h4>
        {filteredSubjective.length === 0 ? (
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 text-xs text-stone-600 dark:text-zinc-300">
            No written questions match the selected filter.
          </div>
        ) : (
          filteredSubjective.map((ev) => (
            <div
              key={ev.qId}
              className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-3.5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0ECE3] dark:border-zinc-800 pb-2.5">
                <div className="text-xs text-stone-500 dark:text-zinc-400">
                  <span className="font-mono font-semibold text-[#171513] dark:text-zinc-100">
                    Q{ev.qNumber}
                  </span>
                  <span className="mx-1.5">·</span>
                  <span>Section {ev.section}</span>
                  <span className="mx-1.5">·</span>
                  <span>{ev.subject} ({ev.chapterRef})</span>
                  {ev.usedOrOption && (
                    <>
                      <span className="mx-1.5">·</span>
                      <span className="text-[#1E3A8A] dark:text-sky-400 font-medium">OR Option II</span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <span className="font-mono tabular-nums text-stone-500 dark:text-zinc-400">
                    {ev.attempted ? `${ev.wordCount} words` : 'Blank'}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-md font-mono tabular-nums font-bold ${
                      ev.awardedMarks === ev.maxMarks
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/60'
                        : ev.awardedMarks > 0
                        ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-700/60'
                        : 'bg-red-50 dark:bg-red-950/60 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-700/60'
                    }`}
                  >
                    {ev.awardedMarks} / {ev.maxMarks} Marks
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm font-medium text-[#171513] dark:text-zinc-100">
                {ev.questionText}
              </p>

              {/* CBSE Value Points Checklist */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                  CBSE Marking Scheme Value-Point Check
                </p>
                <div className="space-y-1.5">
                  {ev.pointsEvaluated.map((pt, idx) => (
                    <div
                      key={idx}
                      className={`flex items-start gap-2.5 rounded-lg p-2.5 text-xs border ${
                        pt.status === 'matched'
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/50 text-emerald-950 dark:text-emerald-200'
                          : pt.status === 'partial'
                          ? 'bg-amber-50/70 dark:bg-amber-950/35 border-amber-200 dark:border-amber-800/50 text-amber-950 dark:text-amber-200'
                          : 'bg-[#FBF9F5] dark:bg-zinc-800/65 border-[#E5E0D5] dark:border-zinc-700/70 text-stone-700 dark:text-zinc-300'
                      }`}
                    >
                      {pt.status === 'matched' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : pt.status === 'partial' ? (
                        <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-1 flex-1">
                        <p className="leading-relaxed">
                          <span className="font-mono font-semibold mr-1.5">
                            [{pt.status.toUpperCase()}]
                          </span>
                          {pt.pointText}
                        </p>
                        {pt.matchedTerms.length > 0 && (
                          <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
                            Matched terms: {pt.matchedTerms.join(', ')}
                          </p>
                        )}
                        {pt.status !== 'matched' && pt.missingTerms.length > 0 && (
                          <p className="text-[11px] text-red-700 dark:text-red-300">
                            Missing NCERT cues: {pt.missingTerms.join(', ')}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Examiner Diagnosis & Action */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F7F4EE] dark:bg-zinc-800/75 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg px-3.5 py-2.5 text-xs">
                <div className="space-y-0.5 text-stone-700 dark:text-zinc-300">
                  {ev.mistakesIdentified.map((m, i) => (
                    <p key={i}>
                      <strong className="text-[#171513] dark:text-zinc-100">Mistake:</strong> {m}
                    </p>
                  ))}
                  {ev.feedbackNotes.map((f, i) => (
                    <p key={i}>
                      <strong className="text-[#171513] dark:text-zinc-100">Note:</strong> {f}
                    </p>
                  ))}
                  <p>
                    <strong className="text-[#1E3A8A] dark:text-sky-400">How to Improve:</strong>{' '}
                    {ev.improvementTip}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onJumpToSection(ev.section)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Edit Q{ev.qNumber} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Section E Case Studies Evaluation */}
      <div className="space-y-4">
        <h4 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
          Section E — Case-Based Evaluations (Q34–Q36 · 12 Marks)
        </h4>
        {filteredCases.map((ev) => (
          <div
            key={ev.qId}
            className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-3.5 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0ECE3] dark:border-zinc-800 pb-2.5">
              <div className="text-xs text-stone-500 dark:text-zinc-400">
                <span className="font-mono font-semibold text-[#171513] dark:text-zinc-100">
                  Q{ev.qNumber}
                </span>
                <span className="mx-1.5">·</span>
                <span>{ev.title}</span>
                <span className="mx-1.5">·</span>
                <span>{ev.subject}</span>
              </div>
              <span className="px-2.5 py-1 rounded-md font-mono tabular-nums text-xs font-bold bg-[#EEF2FF] dark:bg-sky-950/70 text-[#1E3A8A] dark:text-sky-300 border border-blue-200 dark:border-sky-800/60">
                {ev.awardedMarks} / 4 Marks
              </span>
            </div>

            <div className="space-y-2">
              {ev.subEvaluations.map((sub) => (
                <div
                  key={sub.label}
                  className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#171513] dark:text-zinc-100">
                      {sub.label}: {sub.question}
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#1E3A8A] dark:text-sky-400 shrink-0">
                      {sub.awardedMarks}/{sub.marks}M
                    </span>
                  </div>
                  <p className="text-stone-700 dark:text-zinc-300">
                    <strong>CBSE Marking Key:</strong> {sub.expectedAnswer}
                  </p>
                  {sub.awardedMarks < sub.marks && sub.missingTerms.length > 0 && (
                    <p className="text-red-700 dark:text-red-300">
                      {sub.attempted
                        ? `Missing key terms: ${sub.missingTerms.join(', ')}`
                        : 'Left blank — enter concise answer in Section E.'}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 text-xs text-stone-600 dark:text-zinc-300">
              <span>{ev.improvementTip}</span>
              <button
                type="button"
                onClick={() => onJumpToSection('E')}
                className="inline-flex items-center gap-1 font-medium text-[#1E3A8A] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Edit Case Q{ev.qNumber} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Section F Map Skills Audit */}
      <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-3 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0ECE3] dark:border-zinc-800 pb-2.5">
          <h4 className="text-sm font-semibold text-[#171513] dark:text-zinc-100">
            Section F Audit — Map Skill Q37 (History 2M + Geography Any 3 of 4 = 3M)
          </h4>
          <span className="text-xs font-mono tabular-nums font-semibold text-[#1E3A8A] dark:text-sky-400">
            {secFSummary?.awarded ?? 0}/5 Marks
          </span>
        </div>

        {report.mapWrongOrSkipped.length === 0 ? (
          <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            All map clues verified accurately!
          </p>
        ) : (
          <div className="space-y-2">
            {report.mapWrongOrSkipped.map((item) => (
              <div
                key={item.code}
                className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="space-y-0.5">
                  <p className="font-semibold text-[#171513] dark:text-zinc-100">
                    Point {item.code} ({item.status === 'wrong' ? 'Incorrect' : 'Unattempted'}) ·{' '}
                    <span className="text-emerald-700 dark:text-emerald-400">
                      Key: {item.correctAnswer}
                    </span>
                  </p>
                  <p className="text-stone-600 dark:text-zinc-300">{item.clue}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onJumpToSection('F')}
                  className="text-xs font-medium text-[#1E3A8A] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Map
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface CoInfoProps {
  report: FullMockEvaluationReport;
  onJumpToSection: (tab: 'A' | 'B' | 'C' | 'D' | 'E' | 'F') => void;
  onOpenScorecard: () => void;
}

const ALL_DECODABLE_QUESTIONS = [
  ...MOCK_SECTION_B.map((q) => ({
    id: q.id,
    qNumber: q.qNumber,
    section: q.section,
    marks: q.marks,
    subject: q.subject,
    chapterRef: q.chapterRef,
    stem: q.question,
    orStem: q.orQuestion,
  })),
  ...MOCK_SECTION_C.map((q) => ({
    id: q.id,
    qNumber: q.qNumber,
    section: q.section,
    marks: q.marks,
    subject: q.subject,
    chapterRef: q.chapterRef,
    stem: q.question,
    orStem: q.orQuestion,
  })),
  ...MOCK_SECTION_D.map((q) => ({
    id: q.id,
    qNumber: q.qNumber,
    section: q.section,
    marks: q.marks,
    subject: q.subject,
    chapterRef: q.chapterRef,
    stem: q.question,
    orStem: q.orQuestion,
  })),
  ...MOCK_SECTION_E.map((cs) => ({
    id: cs.id,
    qNumber: cs.qNumber,
    section: 'E' as const,
    marks: cs.marks,
    subject: cs.subject,
    chapterRef: cs.chapterRef,
    stem: `${cs.title} — ${cs.subQuestions.map((s) => `${s.label} (${s.marks}M)`).join(' · ')}`,
    orStem: undefined,
  })),
];

export const MockCoInformationPanel: React.FC<CoInfoProps> = ({
  report,
  onJumpToSection,
  onOpenScorecard,
}) => {
  const [decoderFilter, setDecoderFilter] = useState<DecoderFilter>('all');

  const secESummary = report.sectionSummaries.find((s) => s.section === 'E');
  const secFSummary = report.sectionSummaries.find((s) => s.section === 'F');

  const extendedLaggingAreas = useMemo(() => {
    const base = [...report.laggingAreas];
    if (secESummary) {
      const pct = Math.round((secESummary.awarded / secESummary.max) * 100);
      base.push({
        area: `Case Study Source + Outside Recall — Sec E (${secESummary.awarded}/12)`,
        scoreLabel: `${pct}%`,
        diagnosis:
          pct < 50
            ? 'Students frequently miss the 2-mark .3 sub-question requiring NCERT memory outside the printed extract.'
            : pct < 80
            ? 'Passage questions (.1/.2) are solid; verify exact dual clauses in .3 (states, laws, and dates).'
            : 'Strong balance of passage comprehension and external NCERT facts.',
        status: pct < 50 ? 'critical' : pct < 80 ? 'needs-work' : 'strong',
      });
    }
    if (secFSummary) {
      const pct = Math.round((secFSummary.awarded / secFSummary.max) * 100);
      base.push({
        area: `Map Identification Precision — Sec F (${secFSummary.awarded}/5)`,
        scoreLabel: `${pct}%`,
        diagnosis:
          pct < 60
            ? 'Confusion between nearby historical Congress sessions (Calcutta Sept vs Nagpur Dec 1920) or dams/steel plants—practise in Map Mastery.'
            : pct < 100
            ? 'Minor map clue slip; review the skipped/wrong pin so all 5 marks are guaranteed.'
            : 'Full 5/5 map accuracy achieved.',
        status: pct < 60 ? 'critical' : pct < 100 ? 'needs-work' : 'strong',
      });
    }
    return base;
  }, [report.laggingAreas, secESummary, secFSummary]);

  const perQuestionImprovements = useMemo(() => {
    const items: { qNumber: number; section: 'B' | 'C' | 'D' | 'E'; subject: SubjectName; score: string; tip: string }[] = [];
    Object.values(report.subjectiveEvaluations).forEach((ev) => {
      if (ev.awardedMarks < ev.maxMarks) {
        items.push({
          qNumber: ev.qNumber,
          section: ev.section,
          subject: ev.subject,
          score: `${ev.awardedMarks}/${ev.maxMarks}`,
          tip: ev.improvementTip,
        });
      }
    });
    Object.values(report.caseEvaluations).forEach((ev) => {
      if (ev.awardedMarks < ev.maxMarks) {
        items.push({
          qNumber: ev.qNumber,
          section: 'E',
          subject: ev.subject,
          score: `${ev.awardedMarks}/4`,
          tip: ev.improvementTip,
        });
      }
    });
    return items.sort((a, b) => a.qNumber - b.qNumber);
  }, [report.subjectiveEvaluations, report.caseEvaluations]);

  const filteredDecodable = useMemo(() => {
    return ALL_DECODABLE_QUESTIONS.filter((item) => {
      if (decoderFilter === 'all') return true;
      if (decoderFilter === 'weak') {
        const subEv = report.subjectiveEvaluations[item.id];
        if (subEv) return subEv.awardedMarks < subEv.maxMarks;
        const caseEv = report.caseEvaluations[item.id];
        if (caseEv) return caseEv.awardedMarks < caseEv.maxMarks;
        return true;
      }
      return item.subject === decoderFilter;
    });
  }, [decoderFilter, report.subjectiveEvaluations, report.caseEvaluations]);

  return (
    <div className="space-y-6">
      {/* Co-Info Header */}
      <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E3A8A] dark:text-sky-400">
            <Compass className="w-4 h-4" />
            <span>CBSE Class 10 Social Science · Examiner Co-Information &amp; Diagnostic Brief</span>
          </div>
          <h2 className="text-2xl font-semibold text-[#171513] dark:text-zinc-100">
            Mistakes, Lag Diagnosis, Improvements &amp; Question-Decoding Guide
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-zinc-300">
            Live evaluation snapshot:{' '}
            <strong className="font-mono tabular-nums text-[#171513] dark:text-zinc-100">
              {report.totalAwarded}/80 Marks ({report.percentage}%)
            </strong>{' '}
            · Synthesises examiner error patterns alongside the key concepts hidden inside Q21–Q36.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenScorecard}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1E3A8A] dark:bg-sky-600 hover:bg-[#172554] dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
        >
          <Award className="w-3.5 h-3.5" />
          Back to Total Marks Scorecard
        </button>
      </div>

      {/* PILLAR 1: WHAT MISTAKES STUDENTS ARE MAKING */}
      <section className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex items-center gap-2 border-b border-[#F0ECE3] dark:border-zinc-800 pb-3">
          <AlertTriangle className="w-5 h-5 text-red-700 dark:text-red-400 shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
              1. What Mistakes Students Are Making
            </h3>
            <p className="text-xs text-stone-500 dark:text-zinc-400">
              Errors caught in your current responses plus recurring CBSE board-hall examiner traps.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Live Mistakes Detected */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
              Detected in Your Evaluated Mock Responses ({report.mistakesSummary.length})
            </h4>
            {report.mistakesSummary.length === 0 ? (
              <div className="bg-emerald-50/75 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-lg p-3.5 text-xs text-emerald-900 dark:text-emerald-200">
                No scoring mistakes detected in your evaluated answers! Keep validating against the high-risk board traps on the right.
              </div>
            ) : (
              <div className="space-y-2">
                {report.mistakesSummary.map((m, idx) => (
                  <div
                    key={idx}
                    className={`rounded-lg p-3 border text-xs space-y-1 ${
                      m.severity === 'high'
                        ? 'bg-red-50/75 dark:bg-red-950/35 border-red-200 dark:border-red-800/60'
                        : 'bg-amber-50/75 dark:bg-amber-950/35 border-amber-200 dark:border-amber-800/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#171513] dark:text-zinc-100">
                        {m.title}
                      </span>
                      <span className="font-mono text-[11px] text-stone-500 dark:text-zinc-400 shrink-0">
                        {m.sourceRef}
                      </span>
                    </div>
                    <p className="text-stone-700 dark:text-zinc-300 leading-relaxed">{m.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recurring CBSE Board Examiner Traps */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
              Common CBSE Board Exam Traps Students Repeatedly Fall Into
            </h4>
            <div className="space-y-2 text-xs">
              {[
                {
                  trap: 'Dropping Half of a Two-Part Prompt',
                  detail:
                    'Students write good causes on Q22 (mining) or Q32 (party challenges) or Q33 (formal credit), then forget the mandatory second clause ("name affected state", "suggest reforms", or "why rural expansion is needed"), automatically losing 1–2 full marks.',
                },
                {
                  trap: 'Writing General Essays Without NCERT Terms',
                  detail:
                    'Writing "transport improved trade" instead of "standardised containers lowered port handling costs" (Q24) or skipping "sucrose content & cooperatives" (Q26) loses CBSE Value-Point credit.',
                },
                {
                  trap: 'Answering Outside the Scope Constraint',
                  detail:
                    'Writing rural peasant stories for "in Indian cities" (Q25), or writing about Italian unification heroes (Mazzini/Garibaldi) for Prussian/German unification (Q30), or writing IT/emails instead of transportation technology (Q24).',
                },
                {
                  trap: 'Treating Case Study .3 as Pure Passage Copy-Paste',
                  detail:
                    'Sub-questions 34.3 (1917–18 Satyagrahas), 35.3 (Tamil Nadu mandatory rooftop rainwater law), and 36.3 (MGNREGA unemployment allowance) test external NCERT recall—copying lines from the extract earns 0/2.',
                },
              ].map((item) => (
                <div
                  key={item.trap}
                  className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3 space-y-1"
                >
                  <p className="font-semibold text-[#171513] dark:text-zinc-100">{item.trap}</p>
                  <p className="text-stone-600 dark:text-zinc-300 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PILLAR 2: WHERE STUDENTS ARE LAGGING */}
      <section className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex items-center gap-2 border-b border-[#F0ECE3] dark:border-zinc-800 pb-3">
          <TrendingDown className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
              2. Where Students Are Lagging
            </h3>
            <p className="text-xs text-stone-500 dark:text-zinc-400">
              Component-by-component accuracy diagnosis across the four NCERT books and exam formats.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {extendedLaggingAreas.map((lag) => {
            const pctNum = parseInt(lag.scoreLabel, 10) || 0;
            const badgeText =
              lag.status === 'critical'
                ? 'Critical Lag'
                : lag.status === 'needs-work'
                ? 'Needs Strengthening'
                : 'Strong Command';
            const badgeStyle =
              lag.status === 'critical'
                ? 'bg-red-50 dark:bg-red-950/60 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800/60'
                : lag.status === 'needs-work'
                ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/60'
                : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60';

            return (
              <div
                key={lag.area}
                className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold text-[#171513] dark:text-zinc-100 leading-snug">
                    {lag.area}
                  </p>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-semibold rounded-md border whitespace-nowrap shrink-0 ${badgeStyle}`}
                  >
                    {badgeText} · {lag.scoreLabel}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[#E7E2D8] dark:bg-zinc-700 rounded-sm overflow-hidden">
                  <div
                    className={`h-full ${
                      lag.status === 'critical'
                        ? 'bg-red-600 dark:bg-red-500'
                        : lag.status === 'needs-work'
                        ? 'bg-amber-600 dark:bg-amber-500'
                        : 'bg-emerald-600 dark:bg-emerald-500'
                    }`}
                    style={{ width: `${Math.max(4, pctNum)}%` }}
                  />
                </div>
                <p className="text-xs text-stone-600 dark:text-zinc-300 leading-relaxed">
                  {lag.diagnosis}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* PILLAR 3: WHAT STUDENTS CAN IMPROVE */}
      <section className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex items-center gap-2 border-b border-[#F0ECE3] dark:border-zinc-800 pb-3">
          <Target className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
              3. What They Can Improve (Prioritised Mark Recovery Plan)
            </h3>
            <p className="text-xs text-stone-500 dark:text-zinc-400">
              Ordered by maximum recoverable board marks and specific question-level upgrades.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {report.improvementActions.map((act, idx) => (
            <div
              key={idx}
              className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3.5 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#171513] dark:text-zinc-100">
                  {act.priority}
                </span>
                <span className="px-2 py-0.5 text-[11px] font-mono tabular-nums font-semibold rounded-md bg-[#EEF2FF] dark:bg-sky-950/70 text-[#1E3A8A] dark:text-sky-300 border border-blue-200 dark:border-sky-800/60 whitespace-nowrap shrink-0">
                  {act.potentialGain}
                </span>
              </div>
              <p className="text-xs text-stone-700 dark:text-zinc-300 leading-relaxed">
                {act.action}
              </p>
            </div>
          ))}
        </div>

        {perQuestionImprovements.length > 0 && (
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
              Question-Specific Upgrades Needed ({perQuestionImprovements.length} Questions Below Full Marks)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {perQuestionImprovements.map((item) => (
                <div
                  key={item.qNumber}
                  className="bg-white dark:bg-zinc-950/60 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3 text-xs flex items-start justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <p className="font-semibold text-[#171513] dark:text-zinc-100">
                      Q{item.qNumber} ({item.subject} · {item.score}M)
                    </p>
                    <p className="text-stone-600 dark:text-zinc-300 leading-relaxed">
                      {item.tip}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToSection(item.section)}
                    className="text-[#1E3A8A] dark:text-sky-400 hover:underline font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Revise
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* PILLAR 4: WHAT STUDENTS SHOULD UNDERSTAND — KEY ASPECTS & HOW TO DECODE QUESTIONS */}
      <section className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 space-y-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#F0ECE3] dark:border-zinc-800 pb-3">
          <div className="flex items-start gap-2">
            <BookOpen className="w-5 h-5 text-[#1E3A8A] dark:text-sky-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
                4. What They Should Understand: Key Question Aspects &amp; How to Decode Every Question
              </h3>
              <p className="text-xs text-stone-500 dark:text-zinc-400">
                Learn how to spot CBSE command verbs, split marks across clauses, and unlock what the examiner is actually asking.
              </p>
            </div>
          </div>
        </div>

        {/* Universal CBSE Question-Decoding Framework */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              rule: 'Count Marks = Bullet Points',
              desc: '2M = 2 crisp points (40w); 3M = 3 points (60w); 5M = 5 titled points (120w). Never write a single unbroken wall of text.',
            },
            {
              rule: 'Split Every "AND" Clause',
              desc: 'Whenever a prompt contains "and" (e.g., activities AND states, challenges AND reforms, formal vs informal AND rural expansion), divide marks 3+2 or 1+1.',
            },
            {
              rule: 'Lock Scope & Era Anchors',
              desc: 'Circle words like "pre-modern", "in Indian cities", "1866–1871", "16th-century", or "hilly slopes"—writing facts from the wrong era or region earns zero.',
            },
            {
              rule: 'Decode Case Study .3 Rule',
              desc: 'In Section E, .1 and .2 come from the printed text; the 2M .3 sub-part tests outside NCERT memory (1917–18 Satyagrahas, Tamil Nadu, MGNREGA).',
            },
          ].map((card) => (
            <div
              key={card.rule}
              className="bg-[#EEF2FF]/75 dark:bg-sky-950/35 border border-blue-200 dark:border-sky-800/60 rounded-lg p-3.5 space-y-1"
            >
              <p className="text-xs font-semibold text-[#1E3A8A] dark:text-sky-300 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                {card.rule}
              </p>
              <p className="text-xs text-stone-700 dark:text-zinc-300 leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Filter Controls for Q21-Q36 Decoder */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold text-[#171513] dark:text-zinc-100">
            Detailed Question-by-Question Decoding Blueprint (Q21–Q36)
          </p>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] dark:bg-zinc-800 rounded-lg">
            {(
              [
                ['all', 'All 16 Qs'],
                ['weak', 'Weak / Missed Only'],
                ['History', 'History'],
                ['Geography', 'Geography'],
                ['Political Science', 'Pol. Science'],
                ['Economics', 'Economics'],
              ] as [DecoderFilter, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setDecoderFilter(id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  decoderFilter === id
                    ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                    : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredDecodable.map((q) => {
            const guide = QUESTION_DECODING_GUIDE[q.id];
            if (!guide) return null;

            return (
              <div
                key={q.id}
                className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE4D7] dark:border-zinc-700 pb-2.5">
                  <div className="text-xs text-stone-600 dark:text-zinc-300">
                    <span className="font-mono font-bold text-[#171513] dark:text-zinc-100">
                      Q{q.qNumber}
                    </span>
                    <span className="mx-1.5">·</span>
                    <span>Section {q.section}</span>
                    <span className="mx-1.5">·</span>
                    <span>{q.subject} ({q.chapterRef})</span>
                    <span className="mx-1.5">·</span>
                    <span className="font-mono font-semibold text-[#1E3A8A] dark:text-sky-400">
                      {q.marks} Marks
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 text-[11px] font-medium rounded-md bg-white dark:bg-zinc-900 border border-[#DDD6C8] dark:border-zinc-700 text-[#171513] dark:text-zinc-200">
                    {guide.commandFocus}
                  </span>
                </div>

                <div className="space-y-1 text-xs sm:text-sm text-[#171513] dark:text-zinc-100">
                  <p className="font-medium leading-relaxed">{q.stem}</p>
                  {q.orStem && (
                    <p className="text-xs text-stone-600 dark:text-zinc-400">
                      <strong>OR:</strong> {q.orStem}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs">
                  <div className="bg-white dark:bg-zinc-900/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3 space-y-1">
                    <p className="font-semibold text-[#1E3A8A] dark:text-sky-400">
                      Key Aspects Given in Question
                    </p>
                    <p className="text-stone-700 dark:text-zinc-300 leading-relaxed">
                      {guide.keyAspectsToUnderstand}
                    </p>
                    <p className="pt-1 font-mono text-[11px] text-stone-500 dark:text-zinc-400">
                      {guide.markSplitFormula}
                    </p>
                  </div>

                  <div className="bg-white dark:bg-zinc-900/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3 space-y-1">
                    <p className="font-semibold text-emerald-800 dark:text-emerald-400">
                      How to Understand &amp; Decode It
                    </p>
                    <p className="text-stone-700 dark:text-zinc-300 leading-relaxed">
                      {guide.howToDecodeQuestion}
                    </p>
                  </div>

                  <div className="bg-white dark:bg-zinc-900/70 border border-[#E5E0D5] dark:border-zinc-700/70 rounded-lg p-3 space-y-1">
                    <p className="font-semibold text-red-800 dark:text-red-400">
                      Avoid These Common Mistakes
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-stone-700 dark:text-zinc-300 leading-relaxed">
                      {guide.commonMistakes.map((err, i) => (
                        <li key={i}>{err}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
