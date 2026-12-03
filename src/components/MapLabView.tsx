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
import { IndiaMapItem, MapCategory } from '../types/syllabus';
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
  const [challengeSubject, setChallengeSubject] = useState<'all' | 'Geography' | 'History'>(
    initialChapterFilter === 2 ? 'History' : initialChapterFilter ? 'Geography' : 'all'
  );
  const [challengeChapter, setChallengeChapter] = useState<number | 'all'>(
    initialChapterFilter ?? 'all'
  );
  const [qIndex, setQIndex] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [clickedPinId, setClickedPinId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [scoreMap, setScoreMap] = useState<Record<string, boolean>>({});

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

  const activeQuestion = challengeQuestions[qIndex % challengeQuestions.length];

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
  };

  const handleMapPinAttempt = (item: IndiaMapItem) => {
    if (mode !== 'challenge' || !activeQuestion || selectedOptionIdx !== null) return;
    setClickedPinId(item.id);
    const isCorrect = item.id === activeQuestion.targetItemId;
    if (isCorrect) {
      setSelectedOptionIdx(activeQuestion.correctOptionIndex);
      setScoreMap((prev) => ({ ...prev, [activeQuestion.id]: true }));
    } else {
      const wrongIdx = activeQuestion.options.findIndex(
        (_, i) => i !== activeQuestion.correctOptionIndex
      );
      setSelectedOptionIdx(wrongIdx >= 0 ? wrongIdx : 0);
      setScoreMap((prev) => ({ ...prev, [activeQuestion.id]: false }));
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
    setQIndex((prev) => (prev + 1) % challengeQuestions.length);
  };

  const resetChallenge = () => {
    setQIndex(0);
    setSelectedOptionIdx(null);
    setClickedPinId(null);
    setShowHint(false);
    setScoreMap({});
  };

  const totalAttempted = Object.keys(scoreMap).length;
  const totalCorrect = Object.values(scoreMap).filter(Boolean).length;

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
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 bg-[#FBF9F5]/92 backdrop-blur-md border border-[#E5E0D5] rounded-xl p-5 sm:p-6 shadow-sm">
        <div>
          <p className="text-xs font-medium text-stone-500">
            2027 CBSE Board Map Work · History (2 Marks) + Geography (3 Marks) = 5 Marks
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#171513] mt-1">
            Interactive India Map Lab &amp; Map Mastery Arena
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] rounded-lg self-start">
          <button
            type="button"
            onClick={() => setMode('atlas')}
            className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'atlas'
                ? 'bg-white text-[#171513] shadow-xs'
                : 'text-stone-600 hover:text-[#171513]'
            }`}
          >
            Interactive Atlas ({ALL_MAP_ITEMS.length} Sites)
          </button>
          <button
            type="button"
            onClick={() => setMode('challenge')}
            className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'challenge'
                ? 'bg-white text-[#171513] shadow-xs'
                : 'text-stone-600 hover:text-[#171513]'
            }`}
          >
            Map Mastery Challenge (Indirect Clues)
          </button>
          <button
            type="button"
            onClick={() => setMode('cheatsheet')}
            className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'cheatsheet'
                ? 'bg-white text-[#171513] shadow-xs'
                : 'text-stone-600 hover:text-[#171513]'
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
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white/95 backdrop-blur-sm border border-[#E5E0D5] rounded-xl p-3 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="cat-select" className="text-xs font-medium text-stone-600">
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
                  className="text-xs bg-[#FBF9F5] border border-[#DDD6C8] rounded-md px-2.5 py-1.5 text-[#171513] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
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
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-[#EEF2FF] text-[#1E3A8A] rounded-md hover:bg-blue-100 cursor-pointer"
                  >
                    <span>State: {stateFilter}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setRevealLabels((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 bg-[#F5F2EB] hover:bg-[#EAE4D7] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
              <div className="bg-white border border-[#E5E0D5] rounded-xl p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-stone-500">
                      {selectedItem.subject} · Chapter {selectedItem.chapterNumber} · {selectedItem.state}
                    </p>
                    <h2 className="text-xl font-semibold text-[#171513] mt-0.5">
                      {selectedItem.name}
                    </h2>
                  </div>
                  <MapPin className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-1" />
                </div>

                <div className="space-y-3 text-sm">
                  <div className="bg-[#FBF9F5] border border-[#E5E0D5] rounded-lg p-3.5">
                    <p className="text-xs font-semibold text-stone-700">
                      CBSE Examiner Clue Phrasing
                    </p>
                    <p className="text-stone-700 mt-1 leading-relaxed">{selectedItem.cbseClue}</p>
                  </div>

                  <div className="bg-[#F5F7FF] border border-[#CBD5E1] rounded-lg p-3.5">
                    <p className="text-xs font-semibold text-[#1E3A8A]">
                      Competitive Indirect Clue Pattern
                    </p>
                    <p className="text-stone-800 mt-1 leading-relaxed">{selectedItem.indirectClue}</p>
                  </div>

                  <div className="border border-[#E5E0D5] rounded-lg p-3.5">
                    <p className="text-xs font-semibold text-stone-700">Memory Trick</p>
                    <p className="text-stone-700 mt-1">{selectedItem.memoryTrick}</p>
                  </div>

                  <p className="text-xs text-stone-500 font-mono">
                    Source: {selectedItem.ncertSource}
                  </p>
                </div>
              </div>
            )}

            {/* Filtered Quick Picker */}
            <div className="bg-white border border-[#E5E0D5] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-[#171513]">
                  Locations in View ({visibleAtlasItems.length})
                </h3>
                <span className="text-xs text-stone-500">
                  {stateFilter ? `Filtered by ${stateFilter}` : 'Click any item or state'}
                </span>
              </div>
              {visibleAtlasItems.length === 0 ? (
                <div className="py-6 text-center text-xs text-stone-500 space-y-2">
                  <p>No CBSE Board syllabus sites in {stateFilter} under this category filter.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setStateFilter(null);
                      setActiveCategory('all');
                    }}
                    className="text-[#1E3A8A] font-medium hover:underline cursor-pointer"
                  >
                    Show all locations
                  </button>
                </div>
              ) : (
                <div className="max-h-64 overflow-y-auto divide-y divide-[#F3EFE6] pr-1">
                  {visibleAtlasItems.map((item) => {
                    const active = selectedItem?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className={`w-full text-left py-2 px-2.5 rounded-md flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#EEF2FF] text-[#1E3A8A] font-semibold'
                            : 'text-stone-700 hover:bg-[#F7F4EE]'
                        }`}
                      >
                        <span className="truncate">{item.name}</span>
                        <span className="text-stone-400 shrink-0 font-mono tabular-nums">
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
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E5E0D5] rounded-xl p-3">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 p-1 bg-[#EFEAE0] rounded-lg">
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
                      }}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        challengeSubject === subj
                          ? 'bg-white text-[#171513] shadow-xs'
                          : 'text-stone-600 hover:text-[#171513]'
                      }`}
                    >
                      {subj === 'all' ? 'All (25)' : subj}
                    </button>
                  ))}
                </div>

                <select
                  aria-label="Filter Map Mastery by Chapter"
                  value={challengeChapter}
                  onChange={(e) => {
                    const val = e.target.value === 'all' ? 'all' : Number(e.target.value);
                    setChallengeChapter(val);
                    if (val === 2) setChallengeSubject('History');
                    else if (typeof val === 'number') setChallengeSubject('Geography');
                    setQIndex(0);
                    setSelectedOptionIdx(null);
                    setClickedPinId(null);
                    setShowHint(false);
                  }}
                  className="text-xs bg-[#FBF9F5] border border-[#DDD6C8] rounded-md px-2 py-1 text-[#171513]"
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

              <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-stone-700">
                <span>
                  Score: {totalCorrect}/{totalAttempted}
                </span>
                <button
                  type="button"
                  onClick={resetChallenge}
                  className="inline-flex items-center gap-1 text-stone-600 hover:text-[#171513] cursor-pointer"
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
            <p className="text-xs text-stone-500">
              Tip: Click the lettered pin (A, B, C, D) directly on the map OR choose from the four options on the right.
            </p>
          </div>

          {/* Right: Indirect Clue Card & Competitive Options */}
          <div className="lg:col-span-6 bg-white border border-[#E5E0D5] rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 border-b border-[#EFEBE2] pb-3">
              <span className="font-mono tabular-nums">
                Question {(qIndex % challengeQuestions.length) + 1} of {challengeQuestions.length}
              </span>
              <span>
                {activeQuestion.subject} · Ch. {activeQuestion.chapterNumber} · {activeQuestion.difficulty} · {activeQuestion.boardFormat}
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1E3A8A] mb-2">
                <Target className="w-4 h-4" />
                <span>Indirect Board Identification Clue</span>
              </div>
              <p className="text-base sm:text-lg font-medium text-[#171513] leading-relaxed">
                {activeQuestion.prompt}
              </p>
            </div>

            {/* Hint Toggle */}
            <div>
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-[#1E3A8A] cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showHint ? 'Hide Memory Hint' : 'Need a Conceptual Hint?'}
              </button>
              {showHint && (
                <p className="mt-2 text-xs text-stone-700 bg-[#FBF9F5] border border-[#E5E0D5] rounded-lg p-3">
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
                  'border-[#E5E0D5] bg-white text-stone-800 hover:border-[#1E3A8A] hover:bg-[#F5F7FF]';
                if (answered) {
                  if (isRight) {
                    btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-medium';
                  } else if (isChosen) {
                    btnStyle = 'border-red-500 bg-red-50 text-red-950';
                  } else {
                    btnStyle = 'border-[#E5E0D5] bg-stone-50 text-stone-400';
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
                      <span className="font-mono text-xs mr-2.5 text-stone-400">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </span>
                    {answered && isRight && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                        <CheckCircle2 className="w-4 h-4" /> Correct
                      </span>
                    )}
                    {answered && isChosen && !isRight && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                        <XCircle className="w-4 h-4" /> Incorrect
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOptionIdx !== null && (
              <div className="bg-[#FBF9F5] border border-[#E5E0D5] rounded-lg p-4 space-y-3">
                <p className="text-xs font-semibold text-[#171513]">NCERT Examiner Explanation</p>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {activeQuestion.explanation}
                </p>
                <button
                  type="button"
                  onClick={goToNextQuestion}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-lg transition-colors cursor-pointer"
                >
                  Next Indirect Clue →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE 3: EXHAUSTIVE 10-YEAR CHEAT SHEET BY CHAPTER */}
      {mode === 'cheatsheet' && (
        <div className="mt-6 space-y-8">
          <div className="bg-white border border-[#E5E0D5] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#171513]">
                <Compass className="w-4 h-4 text-[#1E3A8A]" />
                <span>2027 CBSE Board Map Work Blueprint (5 Marks Total)</span>
              </div>
              <p className="text-sm text-stone-600">
                History (2 Marks): Identification only of Points A &amp; B from Chapter 2. Geography (3 Marks): Locate &amp; label / identify any 3 out of 4 given items across Chapters 6, 8, 9, 10, 11, and 12.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMode('challenge')}
              className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Launch Indirect Clue Drill
            </button>
          </div>

          {chapterMapGroups.map((group) => (
            <div
              key={group.chapterNumber}
              className="bg-white border border-[#E5E0D5] rounded-xl overflow-hidden"
            >
              <div className="px-5 py-3.5 bg-[#F7F4EE] border-b border-[#E5E0D5] flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-[#171513]">{group.heading}</h2>
                <span className="text-xs font-mono tabular-nums text-stone-500">
                  {group.items.length} items
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E0D5] text-xs text-stone-500 bg-white">
                      <th className="py-2.5 px-4 font-semibold">Syllabus Location</th>
                      <th className="py-2.5 px-4 font-semibold">State / Belt</th>
                      <th className="py-2.5 px-4 font-semibold">CBSE Examiner Clue Phrasing</th>
                      <th className="py-2.5 px-4 font-semibold">Memory Trick</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0ECE3]">
                    {group.items.map((item) => (
                      <tr key={item.id} className="hover:bg-[#FBF9F5]">
                        <td className="py-2.5 px-4 font-medium text-[#171513] whitespace-nowrap">
                          {item.name}
                        </td>
                        <td className="py-2.5 px-4 text-stone-600 whitespace-nowrap">
                          {item.state}
                        </td>
                        <td className="py-2.5 px-4 text-stone-700">{item.cbseClue}</td>
                        <td className="py-2.5 px-4 text-stone-600">{item.memoryTrick}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          {/* Competitive Indirect Identification List */}
          <div className="bg-white border border-[#E5E0D5] rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#F7F4EE] border-b border-[#E5E0D5]">
              <h2 className="text-base font-semibold text-[#171513]">
                25 Competitive Indirect-Style Identification Questions (Topper Bank)
              </h2>
            </div>
            <div className="divide-y divide-[#F0ECE3]">
              {INDIRECT_MAP_QUESTIONS.map((q, i) => (
                <div key={q.id} className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs text-stone-500 font-mono tabular-nums">
                      Q{i + 1} · Ch. {q.chapterNumber} · {q.difficulty}
                    </p>
                    <p className="text-sm text-[#171513] font-medium">{q.prompt}</p>
                    <p className="text-xs text-stone-600">{q.explanation}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#1E3A8A] bg-[#EEF2FF] border border-[#C7D2FE] rounded-md px-2.5 py-1 whitespace-nowrap shrink-0 self-start">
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
