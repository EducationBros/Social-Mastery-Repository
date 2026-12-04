import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Scale,
  XCircle,
} from 'lucide-react';
import {
  COMMISSION_COMPOSITION,
  CONSTITUTIONAL_PROVISIONS,
  DELIMITATION_2026_KEY_PILLARS,
  DELIMITATION_MCQS,
  DELIMITATION_OVERVIEW,
  EXAMPLE_2026_TIMELINE,
  FUNCTIONING_STAGES,
  HISTORICAL_CYCLES,
} from '../data/delimitationData';

type DelimitationSubTab = 'structure' | 'functioning' | 'example-2026' | 'quiz';

interface DelimitationCommissionViewProps {
  onJumpToChapter: (chapterId: string) => void;
}

export const DelimitationCommissionView: React.FC<DelimitationCommissionViewProps> = ({
  onJumpToChapter,
}) => {
  const [subTab, setSubTab] = useState<DelimitationSubTab>('example-2026');
  const [compareMode, setCompareMode] = useState<'pre-2026' | 'dec-2026'>('dec-2026');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isSpeaking, setIsSpeaking] = useState(false);

  const isSpeechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      if (isSpeechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSpeechSupported]);

  const toggleBriefingAudio = () => {
    if (!isSpeechSupported) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const spokenScript = [
      'Delimitation Commission of India: Constitutional Overview and 2026 Functioning.',
      DELIMITATION_OVERVIEW.definition,
      'Under Articles 82 and 170, the Delimitation Commission is a non-permanent statutory body appointed under an Act of Parliament, chaired by a retired Supreme Court judge alongside the Chief Election Commissioner and the concerned State Election Commissioner.',
      'In December 2026, following an earlier April 2026 hurdle under Article 368 two-thirds majority rules, Parliament passed the Constitution 132nd Amendment Bill and companion Delimitation Second Bill—clearing the Lok Sabha on December 1 with 363 to 166 votes and the Rajya Sabha on December 3 with 177 to 65 votes.',
      'This 2026 framework expands the Lok Sabha ceiling from 550 to 850 seats and State Assemblies from 500 to 650 seats uniformly, extends the inter-state proportional freeze until post-2051, and enables 33 percent Women’s Reservation under the Nari Shakti Vandan Adhiniyam.',
    ].join(' ');

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(spokenScript);
    utterance.lang = 'en-IN';
    utterance.rate = 1;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const attemptedCount = DELIMITATION_MCQS.filter((q) => selectedAnswers[q.id] !== undefined).length;
  const correctCount = DELIMITATION_MCQS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Hero Masthead */}
      <header className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-7 space-y-4 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
              {DELIMITATION_OVERVIEW.kicker}
            </p>
            <h1 className="text-2xl sm:text-4xl font-semibold text-[#171513] dark:text-zinc-100 leading-tight">
              {DELIMITATION_OVERVIEW.title}
            </h1>
            <p className="text-sm text-stone-700 dark:text-zinc-300 leading-relaxed">
              {DELIMITATION_OVERVIEW.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
            {isSpeechSupported && (
              <button
                type="button"
                onClick={toggleBriefingAudio}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isSpeaking ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isSpeaking ? 'Stop Audio Summary' : 'Listen Briefing Audio'}
              </button>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-[#E5E0D5] dark:border-zinc-700/75 grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs sm:text-sm">
          <p className="lg:col-span-7 text-stone-700 dark:text-zinc-300 leading-relaxed">
            <strong className="text-[#171513] dark:text-zinc-100">Core Principle:</strong>{' '}
            {DELIMITATION_OVERVIEW.definition}
          </p>
          <p className="lg:col-span-5 text-stone-600 dark:text-zinc-400 leading-relaxed flex items-start gap-2">
            <Scale className="w-4 h-4 text-[#1E3A8A] dark:text-sky-400 shrink-0 mt-0.5" />
            <span>{DELIMITATION_OVERVIEW.ncertLinkage}</span>
          </p>
        </div>

        {/* Sub-view Switcher */}
        <div className="pt-3 border-t border-[#E5E0D5] dark:border-zinc-700/75 flex flex-wrap items-center gap-1.5 no-print">
          {(
            [
              { id: 'example-2026', label: '2026 Case Study & Passage' },
              { id: 'structure', label: 'Articles & Composition' },
              { id: 'functioning', label: '6-Step Functioning & History' },
              { id: 'quiz', label: `Concept Check (${DELIMITATION_MCQS.length} MCQs)` },
            ] as { id: DelimitationSubTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === tab.id
                  ? 'bg-[#1E3A8A] dark:bg-sky-600 text-white border-[#1E3A8A] dark:border-sky-600'
                  : 'bg-white dark:bg-zinc-800/80 text-stone-700 dark:text-zinc-300 border-[#DDD6C8] dark:border-zinc-700 hover:bg-[#F5F2EB] dark:hover:bg-zinc-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* TAB 1: 2026 LANDMARK EXAMPLE & PARLIAMENTARY FUNCTIONING */}
      {subTab === 'example-2026' && (
        <div className="space-y-6">
          {/* 4 Headline Metrics of 2026 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DELIMITATION_2026_KEY_PILLARS.map((item) => (
              <div
                key={item.label}
                className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-2 shadow-xs"
              >
                <p className="text-xl sm:text-2xl font-mono tabular-nums font-semibold text-[#1E3A8A] dark:text-sky-400">
                  {item.metric}
                </p>
                <h2 className="text-sm font-semibold text-[#171513] dark:text-zinc-100">
                  {item.label}
                </h2>
                <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Pre-2026 vs Dec 2026 Regime Switcher */}
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 space-y-5 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EFEBE2] dark:border-zinc-700/75">
              <div>
                <h2 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
                  2026 Constitutional Comparison: What Changed?
                </h2>
                <p className="text-xs text-stone-500 dark:text-zinc-400">
                  Compare the old 84th Amendment framework with the Constitution (132nd Amendment) &amp; Delimitation (Second) Bills passed in December 2026.
                </p>
              </div>
              <div className="inline-flex items-center p-1 bg-[#F5F2EB] dark:bg-zinc-800 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg shrink-0">
                <button
                  type="button"
                  onClick={() => setCompareMode('pre-2026')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    compareMode === 'pre-2026'
                      ? 'bg-white dark:bg-zinc-900 text-[#171513] dark:text-zinc-100 shadow-xs'
                      : 'text-stone-600 dark:text-zinc-400 hover:text-[#171513] dark:hover:text-zinc-200'
                  }`}
                >
                  Pre-2026 Status Quo
                </button>
                <button
                  type="button"
                  onClick={() => setCompareMode('dec-2026')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    compareMode === 'dec-2026'
                      ? 'bg-[#1E3A8A] dark:bg-sky-600 text-white shadow-xs'
                      : 'text-stone-600 dark:text-zinc-400 hover:text-[#171513] dark:hover:text-zinc-200'
                  }`}
                >
                  December 2026 Framework
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E5E0D5] dark:border-zinc-700/75 text-stone-500 dark:text-zinc-400 bg-[#FBF9F5] dark:bg-zinc-800/70">
                    <th className="py-2.5 px-4 font-semibold">Dimension</th>
                    <th className="py-2.5 px-4 font-semibold">
                      {compareMode === 'pre-2026'
                        ? 'Pre-2026 Architecture (84th Amendment)'
                        : 'December 2026 Enacted Framework (132nd Amendment)'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE3] dark:divide-zinc-800">
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#171513] dark:text-zinc-100 w-56">
                      Lok Sabha Max Strength
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums text-stone-700 dark:text-zinc-300">
                      {compareMode === 'pre-2026'
                        ? 'Capped at 550 seats (543 elected since 1971 Census).'
                        : 'Expanded ~54.5% to 850 seats (up to 815 for States + 35 for Union Territories).'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#171513] dark:text-zinc-100">
                      State Assembly Ceiling
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums text-stone-700 dark:text-zinc-300">
                      {compareMode === 'pre-2026'
                        ? 'Article 170 capped maximum Assembly size at 500 seats.'
                        : 'Article 170 ceiling raised from 500 to 650 seats (~50% uniform state capacity growth).'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#171513] dark:text-zinc-100">
                      Inter-State Share Freeze
                    </td>
                    <td className="py-3 px-4 text-stone-700 dark:text-zinc-300">
                      {compareMode === 'pre-2026'
                        ? 'Frozen at 1971 Census proportions only until the first Census after 2026—creating anxiety in Southern states with low fertility.'
                        : 'Inter-state percentage ratio frozen at 1971 levels until the first Census published after 2051; every state gains uniformly instead of losing seats.'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#171513] dark:text-zinc-100">
                      33% Women’s Reservation
                    </td>
                    <td className="py-3 px-4 text-stone-700 dark:text-zinc-300">
                      {compareMode === 'pre-2026'
                        ? 'Stalled indefinitely because Section 5 of the 106th Amendment (2023) required a future post-2026 Census first.'
                        : 'Operationalised through the newly enabled Delimitation Commission using available Census data (including 1/3rd sub-quota for SC/ST women).'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-[#171513] dark:text-zinc-100">
                      Active Federal Debate
                    </td>
                    <td className="py-3 px-4 text-stone-700 dark:text-zinc-300">
                      {compareMode === 'pre-2026'
                        ? 'Fear of uneven North vs South seat shifts stalled parliamentary consensus in April 2026.'
                        : 'Opposition & jurists note two live issues: (a) Rajya Sabha strength stays fixed while Lok Sabha expands to 850; (b) Article 368 structural changes face potential Basic Structure scrutiny.'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 2026 Step-by-Step Real-World Parliamentary & Delimitation Walkthrough */}
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 space-y-4 shadow-sm">
            <div>
              <h2 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
                2026 Operational Example: How Parliament &amp; the Delimitation Mandate Functioned
              </h2>
              <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">
                Chronological trace of April–December 2026 legislative mechanics (Article 368 Special Majority, Federal Redesign &amp; Division Voting).
              </p>
            </div>

            <div className="divide-y divide-[#EFEBE2] dark:divide-zinc-800">
              {EXAMPLE_2026_TIMELINE.map((ev) => (
                <div key={ev.dateLabel} className="py-4 first:pt-1 last:pb-1 grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-3 space-y-1">
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#1E3A8A] dark:text-sky-400">
                      {ev.dateLabel}
                    </span>
                    <h3 className="text-sm font-semibold text-[#171513] dark:text-zinc-100">
                      {ev.milestone}
                    </h3>
                  </div>
                  <div className="md:col-span-9 space-y-1.5 text-xs sm:text-sm text-stone-700 dark:text-zinc-300 leading-relaxed">
                    <p>{ev.parliamentaryMechanics}</p>
                    <p className="text-xs text-stone-500 dark:text-zinc-400">
                      <strong className="text-stone-700 dark:text-zinc-200">Why it matters:</strong>{' '}
                      {ev.significance}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CONSTITUTIONAL ARTICLES & COMMISSION COMPOSITION */}
      {subTab === 'structure' && (
        <div className="space-y-6">
          {/* Constitutional Matrix */}
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl overflow-hidden shadow-sm">
            <div className="px-5 py-3.5 bg-[#F7F4EE] dark:bg-zinc-800/80 border-b border-[#E5E0D5] dark:border-zinc-700/75">
              <h2 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
                1. Constitutional Provisions &amp; Key Amendments Governing Delimitation
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E5E0D5] dark:border-zinc-700/75 text-stone-500 dark:text-zinc-400 bg-white dark:bg-zinc-900/75">
                    <th className="py-3 px-4 font-semibold w-48">Article / Amendment</th>
                    <th className="py-3 px-4 font-semibold">Core Constitutional Rule</th>
                    <th className="py-3 px-4 font-semibold">2026 Relevance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE3] dark:divide-zinc-800">
                  {CONSTITUTIONAL_PROVISIONS.map((row) => (
                    <tr key={row.articleOrAct} className="hover:bg-[#FBF9F5] dark:hover:bg-zinc-800/50 align-top">
                      <td className="py-3.5 px-4">
                        <p className="font-mono font-semibold text-[#1E3A8A] dark:text-sky-400 text-xs">
                          {row.articleOrAct}
                        </p>
                        <p className="text-xs font-medium text-[#171513] dark:text-zinc-200 mt-0.5">
                          {row.title}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-stone-700 dark:text-zinc-300 leading-relaxed">
                        {row.coreRule}
                      </td>
                      <td className="py-3.5 px-4 text-stone-600 dark:text-zinc-400 leading-relaxed">
                        {row.impact2026}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Composition of the Commission */}
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl overflow-hidden shadow-sm">
            <div className="px-5 py-3.5 bg-[#F7F4EE] dark:bg-zinc-800/80 border-b border-[#E5E0D5] dark:border-zinc-700/75">
              <h2 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
                2. Composition of the Delimitation Commission (Statutory, Non-Permanent Body)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E5E0D5] dark:border-zinc-700/75 text-stone-500 dark:text-zinc-400 bg-white dark:bg-zinc-900/75">
                    <th className="py-3 px-4 font-semibold">Statutory Position</th>
                    <th className="py-3 px-4 font-semibold">Who Holds It</th>
                    <th className="py-3 px-4 font-semibold">Voting Rights</th>
                    <th className="py-3 px-4 font-semibold">Key Responsibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE3] dark:divide-zinc-800">
                  {COMMISSION_COMPOSITION.map((m) => (
                    <tr key={m.role} className="hover:bg-[#FBF9F5] dark:hover:bg-zinc-800/50 align-top">
                      <td className="py-3 px-4 font-semibold text-[#171513] dark:text-zinc-100">
                        {m.role}
                      </td>
                      <td className="py-3 px-4 text-stone-700 dark:text-zinc-300">
                        {m.appointedMember}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs font-semibold text-[#1E3A8A] dark:text-sky-400">
                        {m.votingStatus}
                      </td>
                      <td className="py-3 px-4 text-stone-600 dark:text-zinc-400 leading-relaxed">
                        {m.responsibility}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: HOW IT HAS FUNCTIONED (6-STAGE PIPELINE + HISTORICAL CYCLES) */}
      {subTab === 'functioning' && (
        <div className="space-y-6">
          {/* 6-Stage Operational Workflow */}
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 space-y-4 shadow-sm">
            <div>
              <h2 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
                How the Delimitation Commission Functions: 6-Stage Workflow
              </h2>
              <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">
                From enabling statute by Parliament to Gazette publication with full constitutional immunity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FUNCTIONING_STAGES.map((st) => (
                <div
                  key={st.stepNumber}
                  className="bg-[#FBF9F5] dark:bg-zinc-800/65 border border-[#E5E0D5] dark:border-zinc-700/75 rounded-xl p-4 space-y-2"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-mono tabular-nums font-semibold text-[#1E3A8A] dark:text-sky-400">
                      STAGE {String(st.stepNumber).padStart(2, '0')}
                    </span>
                    <span className="text-[11px] text-stone-500 dark:text-zinc-400">
                      {st.actor}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#171513] dark:text-zinc-100">
                    {st.stageTitle}
                  </h3>
                  <p className="text-xs text-stone-700 dark:text-zinc-300 leading-relaxed">
                    {st.processDetail}
                  </p>
                  <p className="text-[11px] text-stone-600 dark:text-zinc-400 pt-1 border-t border-[#EAE4D7] dark:border-zinc-700/70">
                    <strong>Legal Effect:</strong> {st.legalEffect}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Historical Evolution Table (1952 - 2026) */}
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl overflow-hidden shadow-sm">
            <div className="px-5 py-3.5 bg-[#F7F4EE] dark:bg-zinc-800/80 border-b border-[#E5E0D5] dark:border-zinc-700/75">
              <h2 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
                Historical Track Record: Every Delimitation Commission Since Independence (1952–2026)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E5E0D5] dark:border-zinc-700/75 text-stone-500 dark:text-zinc-400 bg-white dark:bg-zinc-900/75">
                    <th className="py-3 px-4 font-semibold">Cycle &amp; Statute</th>
                    <th className="py-3 px-4 font-semibold">Census Baseline</th>
                    <th className="py-3 px-4 font-semibold">Chairperson / Milestone</th>
                    <th className="py-3 px-4 font-semibold">Seat &amp; Boundary Outcome</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE3] dark:divide-zinc-800">
                  {HISTORICAL_CYCLES.map((cycle) => (
                    <tr key={cycle.yearAndAct} className="hover:bg-[#FBF9F5] dark:hover:bg-zinc-800/50 align-top">
                      <td className="py-3 px-4 font-semibold text-[#171513] dark:text-zinc-100">
                        {cycle.yearAndAct}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-stone-700 dark:text-zinc-300">
                        {cycle.censusUsed}
                      </td>
                      <td className="py-3 px-4 text-stone-700 dark:text-zinc-300">
                        {cycle.chairpersonOrKeyMilestone}
                      </td>
                      <td className="py-3 px-4 text-stone-600 dark:text-zinc-400 leading-relaxed">
                        {cycle.seatOutcome}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 5-QUESTION CONCEPT CHECK */}
      {subTab === 'quiz' && (
        <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EFEBE2] dark:border-zinc-700/75">
            <div>
              <h2 className="text-lg font-semibold text-[#171513] dark:text-zinc-100">
                Delimitation &amp; 2026 Amendments Concept Check
              </h2>
              <p className="text-xs text-stone-500 dark:text-zinc-400 font-mono tabular-nums mt-0.5">
                Answered {attemptedCount}/{DELIMITATION_MCQS.length} · Score {correctCount}/
                {DELIMITATION_MCQS.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedAnswers({})}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FBF9F5] dark:bg-zinc-800 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-700 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Check
            </button>
          </div>

          <div className="space-y-4">
            {DELIMITATION_MCQS.map((q, qIdx) => {
              const chosen = selectedAnswers[q.id];
              const isAnswered = chosen !== undefined;
              return (
                <div
                  key={q.id}
                  className="bg-[#FBF9F5] dark:bg-zinc-800/65 border border-[#E5E0D5] dark:border-zinc-700/75 rounded-xl p-4 space-y-3"
                >
                  <p className="text-sm font-medium text-[#171513] dark:text-zinc-100 leading-relaxed">
                    <span className="font-mono tabular-nums text-[#1E3A8A] dark:text-sky-400 mr-2">
                      Q{qIdx + 1}.
                    </span>
                    {q.question}
                  </p>

                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, idx) => {
                      const selected = chosen === idx;
                      const isCorrectOpt = idx === q.correctIndex;
                      let optionStyle =
                        'bg-white dark:bg-zinc-900 border-[#DDD6C8] dark:border-zinc-700 text-stone-800 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-800';
                      if (isAnswered) {
                        if (isCorrectOpt) {
                          optionStyle =
                            'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 dark:border-emerald-700 text-emerald-950 dark:text-emerald-200';
                        } else if (selected) {
                          optionStyle =
                            'bg-rose-50 dark:bg-rose-950/60 border-rose-400 dark:border-rose-700 text-rose-950 dark:text-rose-200';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                          className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer ${optionStyle}`}
                        >
                          <span>
                            <strong className="font-mono mr-2">
                              ({String.fromCharCode(97 + idx)})
                            </strong>
                            {opt}
                          </span>
                          {isAnswered && isCorrectOpt && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          )}
                          {isAnswered && selected && !isCorrectOpt && (
                            <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <p className="text-xs text-stone-600 dark:text-zinc-300 pt-2 border-t border-[#E5E0D5] dark:border-zinc-700/75 leading-relaxed">
                      <strong className="text-[#171513] dark:text-zinc-100">Explanation:</strong>{' '}
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Related NCERT Chapter Cross-Links */}
      <div className="bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700 dark:text-zinc-300">
          <BookOpen className="w-4 h-4 text-[#1E3A8A] dark:text-sky-400 shrink-0 mt-0.5" />
          <span>
            Connect these constitutional provisions directly with your Class 10 NCERT syllabus:
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onJumpToChapter('ch-14')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white dark:bg-zinc-800 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg text-[#1E3A8A] dark:text-sky-400 hover:bg-stone-50 dark:hover:bg-zinc-700 whitespace-nowrap cursor-pointer"
          >
            Ch. 14 Federalism
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onJumpToChapter('ch-15')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white dark:bg-zinc-800 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg text-[#1E3A8A] dark:text-sky-400 hover:bg-stone-50 dark:hover:bg-zinc-700 whitespace-nowrap cursor-pointer"
          >
            Ch. 15 Women’s Reservation
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
