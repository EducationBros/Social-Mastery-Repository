import React from 'react';
import {
  Headphones,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from 'lucide-react';
import { useAudioPlayer } from '../context/AudioContext';
import { AMBIENT_MODE_LABELS, AmbientMode } from '../utils/ambientAudioEngine';
import { cleanTextForSpeech } from '../utils/audioTranscript';

interface BackgroundAudioBarProps {
  onOpenChapter: (chapterId: string) => void;
}

const AMBIENT_CYCLE: AmbientMode[] = ['none', 'rain', 'warm-pad', 'alpha-focus'];

export const BackgroundAudioBar: React.FC<BackgroundAudioBarProps> = ({
  onOpenChapter,
}) => {
  const {
    playingChapter,
    segments,
    currentSegmentIndex,
    currentSegment,
    isPlaying,
    ambientMode,
    setAmbientMode,
    togglePlayPause,
    nextSegment,
    prevSegment,
    stopAllAudio,
  } = useAudioPlayer();

  // Only show persistent floating bar when narration is loaded or background ambient audio is running
  const hasActiveSession = Boolean(playingChapter) || ambientMode !== 'none';
  if (!hasActiveSession) return null;

  const cycleAmbient = () => {
    const idx = AMBIENT_CYCLE.indexOf(ambientMode);
    const next = AMBIENT_CYCLE[(idx + 1) % AMBIENT_CYCLE.length];
    setAmbientMode(next);
  };

  const snippet = currentSegment
    ? cleanTextForSpeech(currentSegment.rawText)
    : `Ambient Focus Audio: ${AMBIENT_MODE_LABELS[ambientMode]}`;

  return (
    <div
      role="region"
      aria-label="Background Audio Learning Player"
      className="fixed bottom-3 right-3 left-3 sm:left-auto sm:w-[460px] z-40 no-print"
    >
      <div className="bg-[#FBF9F5]/95 dark:bg-zinc-900/92 backdrop-blur-lg border border-[#DDD6C8] dark:border-zinc-700/80 rounded-xl px-3.5 py-2.5 shadow-xl flex items-center justify-between gap-3">
        {/* Left: Track Info & Jump to Chapter */}
        <button
          type="button"
          onClick={() => playingChapter && onOpenChapter(playingChapter.id)}
          className="min-w-0 flex-1 text-left group cursor-pointer"
          title={playingChapter ? `Open Chapter ${playingChapter.number} transcript` : 'Background audio'}
        >
          <div className="flex items-center gap-2 text-[11px] font-medium text-[#1E3A8A] dark:text-sky-400">
            <Headphones className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              {playingChapter
                ? `Ch. ${playingChapter.number}: ${playingChapter.title}`
                : 'Background Study Audio'}
            </span>
            {playingChapter && segments.length > 0 && (
              <span className="font-mono tabular-nums text-stone-500 dark:text-zinc-400 shrink-0">
                {currentSegmentIndex + 1}/{segments.length}
              </span>
            )}
          </div>
          <p className="text-xs text-[#171513] dark:text-zinc-200 truncate mt-0.5 group-hover:underline">
            {snippet}
          </p>
        </button>

        {/* Right: Transport & Background Sound Controls */}
        <div className="flex items-center gap-1 shrink-0">
          {playingChapter && (
            <>
              <button
                type="button"
                onClick={prevSegment}
                disabled={currentSegmentIndex === 0}
                aria-label="Previous note line"
                className="p-1.5 rounded-lg text-stone-600 dark:text-zinc-300 hover:bg-stone-200/70 dark:hover:bg-zinc-800 disabled:opacity-35 cursor-pointer"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => togglePlayPause()}
                aria-label={isPlaying ? 'Pause narration' : 'Resume narration'}
                className="p-2 rounded-lg bg-[#1E3A8A] hover:bg-[#172554] dark:bg-sky-600 dark:hover:bg-sky-500 text-white transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={nextSegment}
                aria-label="Next note line"
                className="p-1.5 rounded-lg text-stone-600 dark:text-zinc-300 hover:bg-stone-200/70 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={cycleAmbient}
            title={`Background sound: ${AMBIENT_MODE_LABELS[ambientMode]} (click to cycle)`}
            aria-label={`Background sound: ${AMBIENT_MODE_LABELS[ambientMode]}`}
            className={`px-2 py-1.5 rounded-lg text-[11px] font-medium border transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer ${
              ambientMode !== 'none'
                ? 'bg-[#EEF2FF] dark:bg-sky-950/70 border-[#C7D2FE] dark:border-sky-700 text-[#1E3A8A] dark:text-sky-300'
                : 'bg-white dark:bg-zinc-800 border-[#DDD6C8] dark:border-zinc-700 text-stone-600 dark:text-zinc-300'
            }`}
          >
            <Volume2 className="w-3 h-3" />
            <span className="hidden sm:inline">{AMBIENT_MODE_LABELS[ambientMode]}</span>
          </button>

          <button
            type="button"
            onClick={stopAllAudio}
            aria-label="Close and stop audio player"
            title="Stop all audio"
            className="p-1.5 rounded-lg text-stone-500 dark:text-zinc-400 hover:text-[#171513] dark:hover:text-zinc-100 hover:bg-stone-200/60 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
