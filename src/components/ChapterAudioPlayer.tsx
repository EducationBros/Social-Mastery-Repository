import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Headphones,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
} from 'lucide-react';
import { SpeechSpeed, useAudioPlayer } from '../context/AudioContext';
import { ChapterData } from '../types/syllabus';
import { AMBIENT_MODE_LABELS, AmbientMode } from '../utils/ambientAudioEngine';
import { buildChapterTranscript, formatAudioDuration } from '../utils/audioTranscript';

interface ChapterAudioPlayerProps {
  chapter: ChapterData;
  activeRecallMode: boolean;
  onToggleActiveRecall: () => void;
}

const SPEEDS: SpeechSpeed[] = [0.85, 1, 1.15, 1.3, 1.5];
const AMBIENT_OPTIONS: AmbientMode[] = ['none', 'rain', 'warm-pad', 'alpha-focus'];

export const ChapterAudioPlayer: React.FC<ChapterAudioPlayerProps> = ({
  chapter,
  activeRecallMode,
  onToggleActiveRecall,
}) => {
  const {
    playingChapterId,
    currentSegmentIndex,
    isPlaying,
    isSpeechSupported,
    speechRate,
    setSpeechRate,
    availableVoices,
    selectedVoiceURI,
    setSelectedVoiceURI,
    autoAdvanceChapter,
    setAutoAdvanceChapter,
    recallGapEnabled,
    setRecallGapEnabled,
    ambientMode,
    setAmbientMode,
    ambientVolume,
    setAmbientVolume,
    playChapter,
    togglePlayPause,
    nextSegment,
    prevSegment,
    stopAllAudio,
  } = useAudioPlayer();

  const [transcriptOpen, setTranscriptOpen] = useState(true);
  const [revealedKeywords, setRevealedKeywords] = useState<Record<string, boolean>>({});
  const transcriptContainerRef = useRef<HTMLDivElement | null>(null);
  const activeItemRef = useRef<HTMLDivElement | null>(null);

  const chapterSegments = useMemo(() => buildChapterTranscript(chapter), [chapter]);
  const isThisChapterActive = playingChapterId === chapter.id;
  const activeIndex = isThisChapterActive ? currentSegmentIndex : 0;

  const totalEstimatedSeconds = useMemo(
    () =>
      Math.round(
        chapterSegments.reduce((acc, seg) => acc + seg.estimatedSeconds / speechRate, 0)
      ),
    [chapterSegments, speechRate]
  );

  // Scroll active line inside the transcript container only (does not scroll page window)
  useEffect(() => {
    if (!isThisChapterActive || !transcriptOpen) return;
    const container = transcriptContainerRef.current;
    const item = activeItemRef.current;
    if (!container || !item) return;

    const itemTop = item.offsetTop - container.offsetTop;
    const itemBottom = itemTop + item.offsetHeight;
    const viewTop = container.scrollTop;
    const viewBottom = viewTop + container.clientHeight;

    if (itemTop < viewTop + 16 || itemBottom > viewBottom - 16) {
      container.scrollTo({
        top: Math.max(0, itemTop - container.clientHeight * 0.3),
        behavior: 'smooth',
      });
    }
  }, [activeIndex, isThisChapterActive, transcriptOpen]);

  const progressPct =
    chapterSegments.length > 0 && isThisChapterActive
      ? Math.round(((activeIndex + 1) / chapterSegments.length) * 100)
      : 0;

  const renderTranscriptText = (rawText: string, segId: string) => {
    const parts = rawText.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const kwKey = `${segId}-${idx}`;
        const revealed = revealedKeywords[kwKey];
        if (activeRecallMode) {
          return (
            <span
              key={idx}
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                setRevealedKeywords((prev) => ({ ...prev, [kwKey]: !prev[kwKey] }));
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  e.stopPropagation();
                  setRevealedKeywords((prev) => ({ ...prev, [kwKey]: !prev[kwKey] }));
                }
              }}
              className={`font-semibold recall-masked ${revealed ? 'recall-revealed' : ''}`}
            >
              {part.slice(2, -2)}
            </span>
          );
        }
        return (
          <strong key={idx} className="font-semibold text-[#171513] dark:text-zinc-100">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  return (
    <section
      id="sec-audio"
      className="bg-[#FBF9F5] dark:bg-zinc-800/65 border border-[#DDD6C8] dark:border-zinc-700/75 rounded-xl p-4 sm:p-5 space-y-4 no-print"
    >
      {/* Top Studio Masthead */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Headphones className="w-4 h-4 text-[#1E3A8A] dark:text-sky-400 shrink-0" />
            <h3 className="text-sm sm:text-base font-semibold text-[#171513] dark:text-zinc-100">
              Transcribed Audio Notes &amp; Background Recall Player
            </h3>
          </div>
          <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5 font-mono tabular-nums">
            Ch. {chapter.number} ({chapter.subject}) · {chapterSegments.length} spoken segments · ~
            {formatAudioDuration(totalEstimatedSeconds)} at {speechRate}x
          </p>
        </div>

        {/* Transport Action Cluster */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (isThisChapterActive) {
                togglePlayPause(chapter);
              } else {
                playChapter(chapter, 0);
              }
            }}
            disabled={!isSpeechSupported}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] dark:bg-sky-600 dark:hover:bg-sky-500 disabled:opacity-45 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isThisChapterActive && isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                Pause Narration
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                {isThisChapterActive ? 'Resume Narration' : 'Listen Chapter Notes'}
              </>
            )}
          </button>

          {isThisChapterActive && (
            <>
              <button
                type="button"
                onClick={prevSegment}
                disabled={activeIndex === 0}
                aria-label="Previous audio segment"
                className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-[#DDD6C8] dark:border-zinc-700 text-stone-700 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-800 disabled:opacity-40 cursor-pointer"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={nextSegment}
                aria-label="Next audio segment"
                className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-[#DDD6C8] dark:border-zinc-700 text-stone-700 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={stopAllAudio}
                aria-label="Stop narration and background audio"
                title="Stop audio"
                className="p-2 rounded-lg bg-white dark:bg-zinc-900 border border-[#DDD6C8] dark:border-zinc-700 text-stone-700 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <Square className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {!isSpeechSupported && (
        <p className="text-xs text-amber-800 dark:text-amber-300">
          Browser speech synthesis is unavailable in this environment; you can still read the synchronized transcript and play ambient background study audio below.
        </p>
      )}

      {/* Playback Progress Bar */}
      <div className="space-y-1">
        <div className="h-1.5 w-full bg-[#EAE4D7] dark:bg-zinc-700 rounded-sm overflow-hidden">
          <div
            className="h-full bg-[#1E3A8A] dark:bg-sky-400 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        {isThisChapterActive && chapterSegments[activeIndex] && (
          <p className="text-[11px] text-stone-600 dark:text-zinc-300 flex items-center justify-between gap-2">
            <span className="truncate">
              Now Speaking: <strong>{chapterSegments[activeIndex].sectionTitle}</strong>
            </span>
            <span className="font-mono tabular-nums shrink-0">
              Segment {activeIndex + 1}/{chapterSegments.length}
            </span>
          </p>
        )}
      </div>

      {/* Controls Grid: Speed, Voice, Recall Pause, & Background Ambient Sound */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-2 border-t border-[#E5E0D5] dark:border-zinc-700/75 text-xs">
        {/* Speed & Voice */}
        <div className="lg:col-span-6 flex flex-wrap items-center gap-2">
          <span className="text-stone-500 dark:text-zinc-400 font-medium">Speed:</span>
          <div className="flex items-center gap-0.5 p-0.5 bg-white dark:bg-zinc-900 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg">
            {SPEEDS.map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setSpeechRate(spd)}
                className={`px-2 py-1 text-[11px] font-mono tabular-nums rounded-md transition-colors cursor-pointer ${
                  speechRate === spd
                    ? 'bg-[#1E3A8A] dark:bg-sky-600 text-white font-semibold'
                    : 'text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>

          {availableVoices.length > 0 && (
            <select
              aria-label="Select narration voice"
              value={selectedVoiceURI}
              onChange={(e) => setSelectedVoiceURI(e.target.value)}
              className="max-w-[200px] truncate text-xs bg-white dark:bg-zinc-900 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg px-2.5 py-1 text-[#171513] dark:text-zinc-200"
            >
              {availableVoices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Background Study Audio Selector + Volume */}
        <div className="lg:col-span-6 flex flex-wrap items-center justify-start lg:justify-end gap-2.5">
          <span className="inline-flex items-center gap-1 text-stone-500 dark:text-zinc-400 font-medium whitespace-nowrap">
            <Volume2 className="w-3.5 h-3.5" />
            Background Audio:
          </span>

          <div className="flex flex-wrap items-center gap-0.5 p-0.5 bg-white dark:bg-zinc-900 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg">
            {AMBIENT_OPTIONS.map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setAmbientMode(mode)}
                className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  ambientMode === mode
                    ? 'bg-[#1E3A8A] dark:bg-sky-600 text-white'
                    : 'text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800'
                }`}
              >
                {AMBIENT_MODE_LABELS[mode]}
              </button>
            ))}
          </div>

          {ambientMode !== 'none' && (
            <label className="inline-flex items-center gap-1.5 text-[11px] font-mono tabular-nums text-stone-600 dark:text-zinc-300">
              <span>Vol</span>
              <input
                type="range"
                min={5}
                max={100}
                value={Math.round(ambientVolume * 100)}
                onChange={(e) => setAmbientVolume(Number(e.target.value) / 100)}
                aria-label="Background ambient volume"
                className="w-20 accent-[#1E3A8A] dark:accent-sky-400 cursor-pointer"
              />
              <span>{Math.round(ambientVolume * 100)}%</span>
            </label>
          )}
        </div>
      </div>

      {/* Learning Mode Options & Transcript Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E0D5] dark:border-zinc-700/75 text-xs">
        <div className="flex flex-wrap items-center gap-4 text-stone-700 dark:text-zinc-300">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={recallGapEnabled}
              onChange={(e) => setRecallGapEnabled(e.target.checked)}
              className="rounded border-stone-300 dark:border-zinc-600 text-[#1E3A8A] focus:ring-[#1E3A8A]"
            />
            <span>Recall Pause (2.2s gap after each point)</span>
          </label>

          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={autoAdvanceChapter}
              onChange={(e) => setAutoAdvanceChapter(e.target.checked)}
              className="rounded border-stone-300 dark:border-zinc-600 text-[#1E3A8A] focus:ring-[#1E3A8A]"
            />
            <span>Auto-continue to Next Chapter in Background</span>
          </label>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleActiveRecall}
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeRecallMode
                ? 'bg-[#EEF2FF] dark:bg-sky-950/70 border-[#C7D2FE] dark:border-sky-700 text-[#1E3A8A] dark:text-sky-300'
                : 'bg-white dark:bg-zinc-900 border-[#DDD6C8] dark:border-zinc-700 text-stone-700 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-800'
            }`}
          >
            {activeRecallMode ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
            {activeRecallMode ? 'Transcript Recall Blur On' : 'Blur Keywords to Recall'}
          </button>

          <button
            type="button"
            onClick={() => setTranscriptOpen((prev) => !prev)}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium bg-white dark:bg-zinc-900 border border-[#DDD6C8] dark:border-zinc-700 rounded-md text-stone-700 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {transcriptOpen ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                Hide Transcript
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                Show Transcript ({chapterSegments.length})
              </>
            )}
          </button>
        </div>
      </div>

      {/* Synchronized Interactive Transcript */}
      {transcriptOpen && (
        <div
          ref={transcriptContainerRef}
          className="max-h-72 overflow-y-auto bg-white dark:bg-zinc-900/90 border border-[#E5E0D5] dark:border-zinc-700/80 rounded-lg divide-y divide-[#F3EFE6] dark:divide-zinc-800"
        >
          {chapterSegments.map((seg, idx) => {
            const isCurrent = isThisChapterActive && activeIndex === idx;
            return (
              <div
                key={seg.id}
                ref={isCurrent ? activeItemRef : null}
                role="button"
                tabIndex={0}
                onClick={() => playChapter(chapter, idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    playChapter(chapter, idx);
                  }
                }}
                className={`w-full text-left px-3.5 py-2.5 transition-colors flex items-start gap-3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] dark:focus-visible:ring-sky-400 ${
                  isCurrent
                    ? 'bg-[#EEF2FF] dark:bg-sky-950/65 text-[#171513] dark:text-zinc-100'
                    : 'hover:bg-[#FAF7F2] dark:hover:bg-zinc-800/60 text-stone-700 dark:text-zinc-300'
                }`}
              >
                <span
                  className={`font-mono tabular-nums text-[11px] pt-0.5 shrink-0 ${
                    isCurrent
                      ? 'text-[#1E3A8A] dark:text-sky-400 font-semibold'
                      : 'text-stone-400 dark:text-zinc-500'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span
                      className={`font-semibold truncate ${
                        isCurrent
                          ? 'text-[#1E3A8A] dark:text-sky-400'
                          : 'text-stone-500 dark:text-zinc-400'
                      }`}
                    >
                      {seg.sectionKind} · {seg.sectionTitle}
                    </span>
                    <span className="font-mono tabular-nums text-stone-400 dark:text-zinc-500 shrink-0">
                      ~{Math.max(2, Math.round(seg.estimatedSeconds / speechRate))}s
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] leading-relaxed">
                    {renderTranscriptText(seg.rawText, seg.id)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
