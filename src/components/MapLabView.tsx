import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  HelpCircle,
  MapPin,
  RotateCcw,
  Target,
  X,
  XCircle,
} from 'lucide-react';
import {
  ALL_MAP_ITEMS,
  INDIRECT_MAP_QUESTIONS,
  MAP_CATEGORY_LABELS,
} from '../data/mapData';
import { IndiaMapItem, IndirectMapQuestion, MapCategory } from '../types/syllabus';
import { generateEndlessIndirectQuestion } from '../utils/mapQuestionGenerator';
import { IndiaMapSvg } from './IndiaMapSvg';

interface MapLabViewProps {
  initialChapterFilter?: number | null;
  initialItemId?: string | null;
}

type LabMode = 'atlas' | 'challenge' | 'cheatsheet';

const CATEGORY_ORDER: MapCategory[] = [
  'history-inc',
  'history-satyagraha',
  'dams',
  'soils',
  'crops',
  'minerals-iron-coal',
  'energy-oil-power',
  'industries-textile-steel',
  'software-parks',
  'ports-airports',
];

export const MapLabView: React.FC<MapLabViewProps> = ({
  initialChapterFilter = null,
  initialItemId = null,
}) => {
  const initialSelected =
    (initialItemId && ALL_MAP_ITEMS.find((i) => i.id === initialItemId)) || ALL_MAP_ITEMS[0];

  const [mode, setMode] = useState<LabMode>(
    initialItemId ? 'atlas' : initialChapterFilter ? 'challenge' : 'atlas'
  );
  const [activeCategory, setActiveCategory] = useState<MapCategory | 'all'>('all');
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>(
    initialChapterFilter ?? 'all'
  );
  const [stateFilter, setStateFilter] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<IndiaMapItem>(initialSelected);
  const [revealLabels, setRevealLabels] = useState(false);

  // Map Mastery Challenge State
  const [challengeEngine, setChallengeEngine] = useState<'bank' | 'infinite'>('bank');
  const [challengeSubject, setChallengeSubject] = useState<'all' | 'Geography' | 'History'>(
    initialChapterFilter === 2 ? 'History' : initialChapterFilter ? 'Geography' : 'all'
  );
  const [challengeChapter, setChallengeChapter] = useState<number | 'all'>(
    initialChapterFilter ?? 'all'
  );
  const [qIndex, setQIndex] = useState(0);
  const [endlessSeq, setEndlessSeq] = useState(1);
  const [recentEndlessTargets, setRecentEndlessTargets] = useState<string[]>([]);
  const [endlessQuestion, setEndlessQuestion] = useState<IndirectMapQuestion | null>(() =>
    generateEndlessIndirectQuestion(
      ALL_MAP_ITEMS,
      initialChapterFilter === 2 ? 'History' : initialChapterFilter ? 'Geography' : 'all',
      initialChapterFilter ?? 'all',
      [],
      1
    )
  );
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [clickedPinId, setClickedPinId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [scoreMap, setScoreMap] = useState<Record<string, boolean>>({});
  const [streak, setStreak] = useState(0);
  const [cheatChapterFilter, setCheatChapterFilter] = useState<number | 'all'>('all');

  const visibleAtlasItems = useMemo(() => {
    return ALL_MAP_ITEMS.filter((item) => {
      if (chapterFilter !== 'all' && item.chapterNumber !== chapterFilter) return false;
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (stateFilter) {
        // Match state substring cleanly (e.g. "Maharashtra" matches "Maharashtra Offshore" or "Gujarat & Maharashtra")
        const stLower = stateFilter.toLowerCase();
        if (
          !item.state.toLowerCase().includes(stLower) &&
          !(stLower === 'tamil nadu' && item.state.includes('TN')) &&
          !(stLower === 'west bengal' && item.state.includes('WB'))
        ) {
          return false;
        }
      }
      return true;
    });
  }, [activeCategory, chapterFilter, stateFilter]);

  const challengeQuestions = useMemo(() => {
    return INDIRECT_MAP_QUESTIONS.filter((q) => {
      if (challengeSubject !== 'all' && q.subject !== challengeSubject) return false;
      if (challengeChapter !== 'all' && q.chapterNumber !== challengeChapter) return false;
      return true;
    });
  }, [challengeSubject, challengeChapter]);

  const activeQuestion =
    challengeEngine === 'infinite'
      ? endlessQuestion
      : challengeQuestions[qIndex % challengeQuestions.length];

  const spawnFreshEndlessQuestion = (
    nextSubject: 'all' | 'Geography' | 'History',
    nextChapter: number | 'all',
    prevTargetId?: string,
    seqOverride?: number
  ) => {
    const nextSeq = seqOverride ?? endlessSeq + 1;
    const updatedRecent = prevTargetId
      ? [...recentEndlessTargets.slice(-15), prevTargetId]
      : recentEndlessTargets;
    const nextQ = generateEndlessIndirectQuestion(
      ALL_MAP_ITEMS,
      nextSubject,
      nextChapter,
      updatedRecent,
      nextSeq
    );
    setRecentEndlessTargets(updatedRecent);
    setEndlessSeq(nextSeq);
    setEndlessQuestion(nextQ);
  };

  const quizMapItems = useMemo(() => {
    if (!activeQuestion) return [];
    const ids = [activeQuestion.targetItemId, ...activeQuestion.distractorIds];
    return ALL_MAP_ITEMS.filter((item) => ids.includes(item.id));
  }, [activeQuestion]);

  const quizPinLabels = useMemo(() => {
    const labels: Record<string, string> = {};
    const letters = ['A', 'B', 'C', 'D'];
    quizMapItems.forEach((item, idx) => {
      labels[item.id] = letters[idx] || '?';
    });
    return labels;
  }, [quizMapItems]);

  const handleOptionAnswer = (idx: number) => {
    if (selectedOptionIdx !== null || !activeQuestion) return;
    setSelectedOptionIdx(idx);
    const isCorrect = idx === activeQuestion.correctOptionIndex;
    setScoreMap((prev) => ({ ...prev, [activeQuestion.id]: isCorrect }));
    setStreak((prev) => (isCorrect ? prev + 1 : 0));
  };

  const handleMapPinAttempt = (item: IndiaMapItem) => {
    if (mode !== 'challenge' || !activeQuestion || selectedOptionIdx !== null) return;
    setClickedPinId(item.id);
    const isCorrect = item.id === activeQuestion.targetItemId;
    if (isCorrect) {
      setSelectedOptionIdx(activeQuestion.correctOptionIndex);
      setScoreMap((prev) => ({ ...prev, [activeQuestion.id]: true }));
      setStreak((prev) => prev + 1);
    } else {
      const wrongIdx = activeQuestion.options.findIndex(
        (_, i) => i !== activeQuestion.correctOptionIndex
      );
      setSelectedOptionIdx(wrongIdx >= 0 ? wrongIdx : 0);
      setScoreMap((prev) => ({ ...prev, [activeQuestion.id]: false }));
      setStreak(0);
    }
  };

  const handleStateClick = (stateName: string) => {
    if (stateFilter === stateName) {
      setStateFilter(null);
      return;
    }
    setStateFilter(stateName);
    const stLower = stateName.toLowerCase();
    const firstMatch = ALL_MAP_ITEMS.find((item) =>
      item.state.toLowerCase().includes(stLower)
    );
    if (firstMatch) setSelectedItem(firstMatch);
  };

  const goToNextQuestion = () => {
    setSelectedOptionIdx(null);
    setClickedPinId(null);
    setShowHint(false);
    if (challengeEngine === 'infinite') {
      spawnFreshEndlessQuestion(challengeSubject, challengeChapter, activeQuestion?.targetItemId);
    } else {
      setQIndex((prev) => (prev + 1) % challengeQuestions.length);
    }
  };

  const resetChallenge = () => {
    setQIndex(0);
    setSelectedOptionIdx(null);
    setClickedPinId(null);
    setShowHint(false);
    setScoreMap({});
    setStreak(0);
    if (challengeEngine === 'infinite') {
      setRecentEndlessTargets([]);
      spawnFreshEndlessQuestion(challengeSubject, challengeChapter, undefined, 1);
    }
  };

  const totalAttempted = Object.keys(scoreMap).length;
  const totalCorrect = Object.values(scoreMap).filter(Boolean).length;

  const filteredCheatQuestions = useMemo(() => {
    if (cheatChapterFilter === 'all') return INDIRECT_MAP_QUESTIONS;
    return INDIRECT_MAP_QUESTIONS.filter((q) => q.chapterNumber === cheatChapterFilter);
  }, [cheatChapterFilter]);

  const chapterMapGroups = useMemo(() => {
    const chapters = [2, 6, 8, 9, 10, 11, 12];
    const titles: Record<number, string> = {
      2: 'Chapter 2: Nationalism in India (History · 2 Marks Identification)',
      6: 'Chapter 6: Resources and Development (Geography · Major Soil Types)',
      8: 'Chapter 8: Water Resources (Geography · 8 Dams & River Projects)',
      9: 'Chapter 9: Agriculture (Geography · Crop Regions & Leading Producers)',
      10: 'Chapter 10: Minerals and Energy Resources (Geography · Mines, Oil, Thermal & Nuclear)',
      11: 'Chapter 11: Manufacturing Industries (Geography · Textiles, Steel & Software Parks)',
      12: 'Chapter 12: Lifelines of National Economy (Geography · 10 Sea Ports & 6 Airports)',
    };
    return chapters.map((ch) => ({
      chapterNumber: ch,
      heading: titles[ch],
      items: ALL_MAP_ITEMS.filter((i) => i.chapterNumber === ch),
    }));
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 sm:p-6 shadow-sm">
        <div>
          <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
            2027 CBSE Board Map Work · History (2 Marks) + Geography (3 Marks) = 5 Marks
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#171513] dark:text-zinc-100 mt-1">
            Interactive India Map Lab &amp; Map Mastery Arena
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] dark:bg-zinc-800/90 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setMode('atlas')}
            className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'atlas'
                ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
            }`}
          >
            Interactive Atlas ({ALL_MAP_ITEMS.length} Sites)
          </button>
          <button
            type="button"
            onClick={() => setMode('challenge')}
            className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'challenge'
                ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
            }`}
          >
            Map Mastery Challenge ({INDIRECT_MAP_QUESTIONS.length} + ∞)
          </button>
          <button
            type="button"
            onClick={() => setMode('cheatsheet')}
            className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'cheatsheet'
                ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
            }`}
          >
            10-Year CBSE Clue Cheat Sheet
          </button>
        </div>
      </div>

      {/* MODE 1: INTERACTIVE ATLAS */}
      {mode === 'atlas' && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Stage: Interactive SVG Map */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-3 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <label
                  htmlFor="cat-select"
                  className="text-xs font-medium text-stone-600 dark:text-zinc-300"
                >
                  Category:
                </label>
                <select
                  id="cat-select"
                  value={activeCategory}
                  onChange={(e) => {
                    const val = e.target.value as MapCategory | 'all';
                    setActiveCategory(val);
                    setChapterFilter('all');
                    setStateFilter(null);
                    const first = ALL_MAP_ITEMS.find((i) => val === 'all' || i.category === val);
                    if (first) setSelectedItem(first);
                  }}
                  className="text-xs bg-[#FBF9F5] dark:bg-zinc-800 border border-[#DDD6C8] dark:border-zinc-700 rounded-md px-2.5 py-1.5 text-[#171513] dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] dark:focus:ring-sky-500"
                >
                  <option value="all">All {ALL_MAP_ITEMS.length} CBSE Syllabus Locations</option>
                  {CATEGORY_ORDER.map((cat) => (
                    <option key={cat} value={cat}>
                      {MAP_CATEGORY_LABELS[cat]}
                    </option>
                  ))}
                </select>

                {stateFilter && (
                  <button
                    type="button"
                    onClick={() => setStateFilter(null)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-[#EEF2FF] dark:bg-sky-950/75 text-[#1E3A8A] dark:text-sky-300 rounded-md hover:bg-blue-100 dark:hover:bg-sky-900/75 cursor-pointer"
                  >
                    <span>State: {stateFilter}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setRevealLabels((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-zinc-200 bg-[#F5F2EB] dark:bg-zinc-800 hover:bg-[#EAE4D7] dark:hover:bg-zinc-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {revealLabels ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {revealLabels ? 'Hide Pin Names' : 'Show All Pin Names'}
              </button>
            </div>

            <IndiaMapSvg
              items={visibleAtlasItems}
              selectedItemId={selectedItem?.id ?? null}
              selectedStateFilter={stateFilter}
              revealLabels={revealLabels}
              showRivers={true}
              showSoilZones={activeCategory === 'soils'}
              onSelectItem={(item) => setSelectedItem(item)}
              onSelectState={handleStateClick}
            />
          </div>

          {/* Right Deck: Selected Location Inspector & Quick List */}
          <div className="lg:col-span-5 space-y-5">
            {selectedItem && (
              <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 space-y-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                      {selectedItem.subject} · Chapter {selectedItem.chapterNumber} · {selectedItem.state}
                    </p>
                    <h2 className="text-xl font-semibold text-[#171513] dark:text-zinc-100 mt-0.5">
                      {selectedItem.name}
                    </h2>
                  </div>
                  <MapPin className="w-5 h-5 text-[#1E3A8A] dark:text-sky-400 shrink-0 mt-1" />
                </div>

                <div className="space-y-3 text-sm">
                  <div className="bg-[#FBF9F5] dark:bg-zinc-800/70 border border-[#E5E0D5] dark:border-zinc-700 rounded-lg p-3.5">
                    <p className="text-xs font-semibold text-stone-700 dark:text-zinc-200">
                      CBSE Examiner Clue Phrasing
                    </p>
                    <p className="text-stone-700 dark:text-zinc-300 mt-1 leading-relaxed">
                      {selectedItem.cbseClue}
                    </p>
                  </div>

                  <div className="bg-[#F5F7FF] dark:bg-sky-950/45 border border-[#CBD5E1] dark:border-sky-800/70 rounded-lg p-3.5">
                    <p className="text-xs font-semibold text-[#1E3A8A] dark:text-sky-300">
                      Competitive Indirect Clue Pattern
                    </p>
                    <p className="text-stone-800 dark:text-zinc-200 mt-1 leading-relaxed">
                      {selectedItem.indirectClue}
                    </p>
                  </div>

                  <div className="border border-[#E5E0D5] dark:border-zinc-700 rounded-lg p-3.5">
                    <p className="text-xs font-semibold text-stone-700 dark:text-zinc-200">
                      Memory Trick
                    </p>
                    <p className="text-stone-700 dark:text-zinc-300 mt-1">
                      {selectedItem.memoryTrick}
                    </p>
                  </div>

                  <p className="text-xs text-stone-500 dark:text-zinc-400 font-mono">
                    Source: {selectedItem.ncertSource}
                  </p>
                </div>
              </div>
            )}

            {/* Filtered Quick Picker */}
            <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-[#171513] dark:text-zinc-100">
                  Locations in View ({visibleAtlasItems.length})
                </h3>
                <span className="text-xs text-stone-500 dark:text-zinc-400">
                  {stateFilter ? `Filtered by ${stateFilter}` : 'Click any item or state'}
                </span>
              </div>
              {visibleAtlasItems.length === 0 ? (
                <div className="py-6 text-center text-xs text-stone-500 dark:text-zinc-400 space-y-2">
                  <p>No CBSE Board syllabus sites in {stateFilter} under this category filter.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setStateFilter(null);
                      setActiveCategory('all');
                    }}
                    className="text-[#1E3A8A] dark:text-sky-400 font-medium hover:underline cursor-pointer"
                  >
                    Show all locations
                  </button>
                </div>
              ) : (
                <div className="max-h-64 overflow-y-auto divide-y divide-[#F3EFE6] dark:divide-zinc-800 pr-1">
                  {visibleAtlasItems.map((item) => {
                    const active = selectedItem?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className={`w-full text-left py-2 px-2.5 rounded-md flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#EEF2FF] dark:bg-sky-950/70 text-[#1E3A8A] dark:text-sky-300 font-semibold'
                            : 'text-stone-700 dark:text-zinc-300 hover:bg-[#F7F4EE] dark:hover:bg-zinc-800/60'
                        }`}
                      >
                        <span className="truncate">{item.name}</span>
                        <span className="text-stone-400 dark:text-zinc-500 shrink-0 font-mono tabular-nums">
                          Ch.{item.chapterNumber} · {item.state}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: MAP MASTERY CHALLENGE (INDIRECT CLUES) */}
      {mode === 'challenge' && activeQuestion && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Interactive Target Map */}
          <div className="lg:col-span-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-3">
              <div className="flex flex-wrap items-center gap-2">
                {/* Bank vs Endless Toggle */}
                <div className="flex items-center gap-1 p-1 bg-[#EFEAE0] dark:bg-zinc-800 rounded-lg">
                  <button
                    type="button"
                    onClick={() => {
                      setChallengeEngine('bank');
                      setSelectedOptionIdx(null);
                      setClickedPinId(null);
                      setShowHint(false);
                    }}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      challengeEngine === 'bank'
                        ? 'bg-[#1E3A8A] dark:bg-sky-600 text-white shadow-xs'
                        : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
                    }`}
                  >
                    {INDIRECT_MAP_QUESTIONS.length}-Question Bank
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setChallengeEngine('infinite');
                      setSelectedOptionIdx(null);
                      setClickedPinId(null);
                      setShowHint(false);
                      spawnFreshEndlessQuestion(challengeSubject, challengeChapter);
                    }}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      challengeEngine === 'infinite'
                        ? 'bg-[#1E3A8A] dark:bg-sky-600 text-white shadow-xs'
                        : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
                    }`}
                  >
                    Infinite Practice (∞)
                  </button>
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#EFEAE0] dark:bg-zinc-800 rounded-lg">
                  {(['all', 'Geography', 'History'] as const).map((subj) => (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => {
                        setChallengeSubject(subj);
                        setChallengeChapter('all');
                        setQIndex(0);
                        setSelectedOptionIdx(null);
                        setClickedPinId(null);
                        setShowHint(false);
                        if (challengeEngine === 'infinite') {
                          spawnFreshEndlessQuestion(subj, 'all');
                        }
                      }}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        challengeSubject === subj
                          ? 'bg-white dark:bg-zinc-700 text-[#171513] dark:text-zinc-100 shadow-xs'
                          : 'text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100'
                      }`}
                    >
                      {subj === 'all' ? `All (${INDIRECT_MAP_QUESTIONS.length})` : subj}
                    </button>
                  ))}
                </div>

                <select
                  aria-label="Filter Map Mastery by Chapter"
                  value={challengeChapter}
                  onChange={(e) => {
                    const val = e.target.value === 'all' ? 'all' : Number(e.target.value);
                    const nextSubj =
                      val === 2 ? 'History' : typeof val === 'number' ? 'Geography' : challengeSubject;
                    setChallengeChapter(val);
                    setChallengeSubject(nextSubj);
                    setQIndex(0);
                    setSelectedOptionIdx(null);
                    setClickedPinId(null);
                    setShowHint(false);
                    if (challengeEngine === 'infinite') {
                      spawnFreshEndlessQuestion(nextSubj, val);
                    }
                  }}
                  className="text-xs bg-[#FBF9F5] dark:bg-zinc-800 border border-[#DDD6C8] dark:border-zinc-700 rounded-md px-2 py-1 text-[#171513] dark:text-zinc-100"
                >
                  <option value="all">All Map Chapters</option>
                  <option value={2}>Ch. 2: Nationalism in India</option>
                  <option value={6}>Ch. 6: Soils</option>
                  <option value={8}>Ch. 8: Water &amp; Dams</option>
                  <option value={9}>Ch. 9: Agriculture &amp; Crops</option>
                  <option value={10}>Ch. 10: Minerals &amp; Energy</option>
                  <option value={11}>Ch. 11: Manufacturing</option>
                  <option value={12}>Ch. 12: Ports &amp; Airports</option>
                </select>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-stone-700 dark:text-zinc-300">
                <span>
                  Score: {totalCorrect}/{totalAttempted} · Streak: {streak}
                </span>
                <button
                  type="button"
                  onClick={resetChallenge}
                  className="inline-flex items-center gap-1 text-stone-600 dark:text-zinc-300 hover:text-[#171513] dark:hover:text-zinc-100 cursor-pointer"
                  title="Reset Challenge"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>
            </div>

            <IndiaMapSvg
              items={quizMapItems}
              selectedItemId={clickedPinId}
              quizPinLabels={quizPinLabels}
              revealLabels={selectedOptionIdx !== null}
              correctItemId={
                selectedOptionIdx !== null ? activeQuestion.targetItemId : null
              }
              wrongItemId={
                selectedOptionIdx !== null &&
                clickedPinId &&
                clickedPinId !== activeQuestion.targetItemId
                  ? clickedPinId
                  : null
              }
              showRivers={true}
              showSoilZones={activeQuestion.chapterNumber === 6}
              onSelectItem={handleMapPinAttempt}
            />
            <p className="text-xs text-stone-500 dark:text-zinc-300">
              Tip: Click the lettered pin (A, B, C, D) directly on the map OR choose from the four options on the right.
            </p>
          </div>

          {/* Right: Indirect Clue Card & Competitive Options */}
          <div className="lg:col-span-6 bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-6 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400 border-b border-[#EFEBE2] dark:border-zinc-700/75 pb-3">
              <span className="font-mono tabular-nums">
                {challengeEngine === 'infinite'
                  ? `Infinite Clue #${endlessSeq} (∞ Endless Practice)`
                  : `Question ${(qIndex % challengeQuestions.length) + 1} of ${challengeQuestions.length}`}
              </span>
              <span>
                {activeQuestion.subject} · Ch. {activeQuestion.chapterNumber} · {activeQuestion.difficulty} · {activeQuestion.boardFormat}
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1E3A8A] dark:text-sky-400 mb-2">
                <Target className="w-4 h-4" />
                <span>Indirect Board Identification Clue</span>
              </div>
              <p className="text-base sm:text-lg font-medium text-[#171513] dark:text-zinc-100 leading-relaxed">
                {activeQuestion.prompt}
              </p>
            </div>

            {/* Hint Toggle */}
            <div>
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-zinc-300 hover:text-[#1E3A8A] dark:hover:text-sky-400 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showHint ? 'Hide Memory Hint' : 'Need a Conceptual Hint?'}
              </button>
              {showHint && (
                <p className="mt-2 text-xs text-stone-700 dark:text-zinc-300 bg-[#FBF9F5] dark:bg-zinc-800/75 border border-[#E5E0D5] dark:border-zinc-700 rounded-lg p-3">
                  {activeQuestion.hint}
                </p>
              )}
            </div>

            {/* 4 Options */}
            <div className="space-y-2.5">
              {activeQuestion.options.map((opt, idx) => {
                const answered = selectedOptionIdx !== null;
                const isRight = idx === activeQuestion.correctOptionIndex;
                const isChosen = idx === selectedOptionIdx;

                let btnStyle =
                  'border-[#E5E0D5] dark:border-zinc-700 bg-white dark:bg-zinc-900/80 text-stone-800 dark:text-zinc-200 hover:border-[#1E3A8A] dark:hover:border-sky-500 hover:bg-[#F5F7FF] dark:hover:bg-zinc-800';
                if (answered) {
                  if (isRight) {
                    btnStyle =
                      'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-medium';
                  } else if (isChosen) {
                    btnStyle =
                      'border-red-500 dark:border-red-500 bg-red-50 dark:bg-red-950/60 text-red-950 dark:text-red-200';
                  } else {
                    btnStyle =
                      'border-[#E5E0D5] dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900/40 text-stone-400 dark:text-zinc-500';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleOptionAnswer(idx)}
                    disabled={answered}
                    className={`w-full text-left px-4 py-3 rounded-lg border text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                  >
                    <span>
                      <span className="font-mono text-xs mr-2.5 text-stone-400 dark:text-zinc-500">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </span>
                    {answered && isRight && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                        <CheckCircle2 className="w-4 h-4" /> Correct
                      </span>
                    )}
                    {answered && isChosen && !isRight && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 dark:text-red-400 shrink-0">
                        <XCircle className="w-4 h-4" /> Incorrect
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOptionIdx !== null ? (
              <div className="bg-[#FBF9F5] dark:bg-zinc-800/75 border border-[#E5E0D5] dark:border-zinc-700 rounded-lg p-4 space-y-3">
                <p className="text-xs font-semibold text-[#171513] dark:text-zinc-100">
                  NCERT Examiner Explanation
                </p>
                <p className="text-sm text-stone-700 dark:text-zinc-300 leading-relaxed">
                  {activeQuestion.explanation}
                </p>
                <button
                  type="button"
                  onClick={goToNextQuestion}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors cursor-pointer"
                >
                  {challengeEngine === 'infinite' ? 'Next Endless Clue →' : 'Next Indirect Clue →'}
                </button>
              </div>
            ) : (
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={goToNextQuestion}
                  className="text-xs font-medium text-stone-500 dark:text-zinc-400 hover:text-[#1E3A8A] dark:hover:text-sky-400 cursor-pointer"
                >
                  Skip to Another Clue →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE 3: EXHAUSTIVE 10-YEAR CHEAT SHEET BY CHAPTER */}
      {mode === 'cheatsheet' && (
        <div className="mt-6 space-y-8">
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#171513] dark:text-zinc-100">
                <Compass className="w-4 h-4 text-[#1E3A8A] dark:text-sky-400" />
                <span>2027 CBSE Board Map Work Blueprint (5 Marks Total)</span>
              </div>
              <p className="text-sm text-stone-600 dark:text-zinc-300">
                History (2 Marks): Identification only of Points A &amp; B from Chapter 2. Geography (3 Marks): Locate &amp; label / identify any 3 out of 4 given items across Chapters 6, 8, 9, 10, 11, and 12.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMode('challenge')}
              className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Launch Indirect Clue Drill
            </button>
          </div>

          {chapterMapGroups.map((group) => (
            <div
              key={group.chapterNumber}
              className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl overflow-hidden shadow-sm"
            >
              <div className="px-5 py-3.5 bg-[#F7F4EE] dark:bg-zinc-800/80 border-b border-[#E5E0D5] dark:border-zinc-700/75 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
                  {group.heading}
                </h2>
                <span className="text-xs font-mono tabular-nums text-stone-500 dark:text-zinc-400">
                  {group.items.length} items
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E0D5] dark:border-zinc-700/75 text-xs text-stone-500 dark:text-zinc-400 bg-white dark:bg-zinc-900/75">
                      <th className="py-2.5 px-4 font-semibold">Syllabus Location</th>
                      <th className="py-2.5 px-4 font-semibold">State / Belt</th>
                      <th className="py-2.5 px-4 font-semibold">CBSE Examiner Clue Phrasing</th>
                      <th className="py-2.5 px-4 font-semibold">Memory Trick</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0ECE3] dark:divide-zinc-800">
                    {group.items.map((item) => (
                      <tr key={item.id} className="hover:bg-[#FBF9F5] dark:hover:bg-zinc-800/50">
                        <td className="py-2.5 px-4 font-medium text-[#171513] dark:text-zinc-100 whitespace-nowrap">
                          {item.name}
                        </td>
                        <td className="py-2.5 px-4 text-stone-600 dark:text-zinc-300 whitespace-nowrap">
                          {item.state}
                        </td>
                        <td className="py-2.5 px-4 text-stone-700 dark:text-zinc-300">
                          {item.cbseClue}
                        </td>
                        <td className="py-2.5 px-4 text-stone-600 dark:text-zinc-300">
                          {item.memoryTrick}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          {/* Competitive Indirect Identification List */}
          <div className="bg-white/95 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl overflow-hidden shadow-sm">
            <div className="px-5 py-3.5 bg-[#F7F4EE] dark:bg-zinc-800/80 border-b border-[#E5E0D5] dark:border-zinc-700/75 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-[#171513] dark:text-zinc-100">
                {filteredCheatQuestions.length} Indirect-Style Identification Questions (Board &amp; Topper Bank)
              </h2>
              <select
                aria-label="Filter Cheat Sheet Indirect Questions by Chapter"
                value={cheatChapterFilter}
                onChange={(e) =>
                  setCheatChapterFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
                }
                className="text-xs bg-white dark:bg-zinc-900 border border-[#DDD6C8] dark:border-zinc-700 rounded-md px-2.5 py-1.5 text-[#171513] dark:text-zinc-100"
              >
                <option value="all">All Chapters ({INDIRECT_MAP_QUESTIONS.length})</option>
                <option value={2}>Ch. 2 · Nationalism in India</option>
                <option value={6}>Ch. 6 · Major Soil Types</option>
                <option value={8}>Ch. 8 · Dams &amp; Water Resources</option>
                <option value={9}>Ch. 9 · Agriculture &amp; Crops</option>
                <option value={10}>Ch. 10 · Minerals &amp; Energy</option>
                <option value={11}>Ch. 11 · Manufacturing</option>
                <option value={12}>Ch. 12 · Ports &amp; Airports</option>
              </select>
            </div>
            <div className="divide-y divide-[#F0ECE3] dark:divide-zinc-800 max-h-[640px] overflow-y-auto">
              {filteredCheatQuestions.map((q, i) => (
                <div key={q.id} className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs text-stone-500 dark:text-zinc-400 font-mono tabular-nums">
                      Q{i + 1} · Ch. {q.chapterNumber} · {q.difficulty}
                    </p>
                    <p className="text-sm text-[#171513] dark:text-zinc-100 font-medium">
                      {q.prompt}
                    </p>
                    <p className="text-xs text-stone-600 dark:text-zinc-300">{q.explanation}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#1E3A8A] dark:text-sky-300 bg-[#EEF2FF] dark:bg-sky-950/75 border border-[#C7D2FE] dark:border-sky-800 rounded-md px-2.5 py-1 whitespace-nowrap shrink-0 self-start">
                    Ans: {q.options[q.correctOptionIndex]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
