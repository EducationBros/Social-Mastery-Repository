import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ALL_CHAPTERS, getChapterById } from '../data/allChapters';
import { ChapterData } from '../types/syllabus';
import { AmbientMode, ambientAudioEngine } from '../utils/ambientAudioEngine';
import { buildChapterTranscript, TranscriptSegment } from '../utils/audioTranscript';

export type SpeechSpeed = 0.85 | 1 | 1.15 | 1.3 | 1.5;

interface AudioContextValue {
  playingChapterId: string | null;
  playingChapter: ChapterData | null;
  segments: TranscriptSegment[];
  currentSegmentIndex: number;
  currentSegment: TranscriptSegment | null;
  isPlaying: boolean;
  isSpeechSupported: boolean;
  speechRate: SpeechSpeed;
  setSpeechRate: (rate: SpeechSpeed) => void;
  availableVoices: SpeechSynthesisVoice[];
  selectedVoiceURI: string;
  setSelectedVoiceURI: (uri: string) => void;
  autoAdvanceChapter: boolean;
  setAutoAdvanceChapter: (next: boolean) => void;
  recallGapEnabled: boolean;
  setRecallGapEnabled: (next: boolean) => void;
  ambientMode: AmbientMode;
  setAmbientMode: (mode: AmbientMode) => void;
  ambientVolume: number;
  setAmbientVolume: (vol: number) => void;
  playChapter: (chapter: ChapterData, startIndex?: number) => void;
  togglePlayPause: (fallbackChapter?: ChapterData) => void;
  nextSegment: () => void;
  prevSegment: () => void;
  stopAllAudio: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export const AudioProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const isSpeechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const [playingChapterId, setPlayingChapterId] = useState<string | null>(null);
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speechRate, setSpeechRateState] = useState<SpeechSpeed>(1);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURIState] = useState<string>('');
  const [autoAdvanceChapter, setAutoAdvanceChapter] = useState<boolean>(true);
  const [recallGapEnabled, setRecallGapEnabled] = useState<boolean>(false);
  const [ambientMode, setAmbientModeState] = useState<AmbientMode>('none');
  const [ambientVolume, setAmbientVolumeState] = useState<number>(0.25);

  const sessionTokenRef = useRef<number>(0);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const gapTimeoutRef = useRef<number | null>(null);

  // Refs synced with latest state for speech callbacks
  const stateRef = useRef({
    playingChapterId,
    currentSegmentIndex,
    isPlaying,
    speechRate,
    selectedVoiceURI,
    autoAdvanceChapter,
    recallGapEnabled,
    ambientMode,
    ambientVolume,
    availableVoices,
  });
  stateRef.current = {
    playingChapterId,
    currentSegmentIndex,
    isPlaying,
    speechRate,
    selectedVoiceURI,
    autoAdvanceChapter,
    recallGapEnabled,
    ambientMode,
    ambientVolume,
    availableVoices,
  };

  const playingChapter = useMemo(
    () => (playingChapterId ? getChapterById(playingChapterId) ?? null : null),
    [playingChapterId]
  );

  const segments = useMemo(
    () => (playingChapter ? buildChapterTranscript(playingChapter) : []),
    [playingChapter]
  );

  const currentSegment = segments[currentSegmentIndex] ?? null;

  // Load English-first browser voices
  useEffect(() => {
    if (!isSpeechSupported) return;

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;
      const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
      const sorted = (englishVoices.length > 0 ? englishVoices : voices).slice().sort((a, b) => {
        const aIn = a.lang.toLowerCase().includes('en-in') ? 0 : 1;
        const bIn = b.lang.toLowerCase().includes('en-in') ? 0 : 1;
        if (aIn !== bIn) return aIn - bIn;
        return a.name.localeCompare(b.name);
      });
      setAvailableVoices(sorted);
      if (!stateRef.current.selectedVoiceURI && sorted[0]) {
        setSelectedVoiceURIState(sorted[0].voiceURI);
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, [isSpeechSupported]);

  const clearTimersAndUtterance = useCallback(() => {
    sessionTokenRef.current += 1;
    if (gapTimeoutRef.current !== null) {
      window.clearTimeout(gapTimeoutRef.current);
      gapTimeoutRef.current = null;
    }
    if (isSpeechSupported) {
      window.speechSynthesis.cancel();
    }
    activeUtteranceRef.current = null;
  }, [isSpeechSupported]);

  const speakSegmentInternal = useCallback(
    (chapter: ChapterData, segIdx: number, rateOverride?: SpeechSpeed, voiceOverride?: string) => {
      const chapterSegments = buildChapterTranscript(chapter);
      const targetSeg = chapterSegments[segIdx];
      if (!targetSeg) {
        setIsPlaying(false);
        return;
      }

      clearTimersAndUtterance();
      const token = sessionTokenRef.current;

      setPlayingChapterId(chapter.id);
      setCurrentSegmentIndex(segIdx);
      setIsPlaying(true);

      if (stateRef.current.ambientMode !== 'none') {
        ambientAudioEngine.start(stateRef.current.ambientMode, stateRef.current.ambientVolume);
      }

      if (!isSpeechSupported) return;

      const utterance = new SpeechSynthesisUtterance(targetSeg.speechText);
      utterance.rate = rateOverride ?? stateRef.current.speechRate;
      utterance.pitch = 1;
      utterance.volume = 1;

      const desiredVoiceURI = voiceOverride ?? stateRef.current.selectedVoiceURI;
      const chosenVoice = stateRef.current.availableVoices.find(
        (v) => v.voiceURI === desiredVoiceURI
      );
      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang;
      } else {
        utterance.lang = 'en-IN';
      }

      utterance.onend = () => {
        if (sessionTokenRef.current !== token) return;
        const nextIdx = segIdx + 1;

        const proceed = () => {
          if (sessionTokenRef.current !== token) return;
          if (nextIdx < chapterSegments.length) {
            speakSegmentInternal(chapter, nextIdx);
          } else if (stateRef.current.autoAdvanceChapter) {
            const chIndex = ALL_CHAPTERS.findIndex((c) => c.id === chapter.id);
            const nextChapter = chIndex >= 0 ? ALL_CHAPTERS[chIndex + 1] : undefined;
            if (nextChapter) {
              speakSegmentInternal(nextChapter, 0);
            } else {
              setIsPlaying(false);
            }
          } else {
            setIsPlaying(false);
          }
        };

        if (stateRef.current.recallGapEnabled) {
          gapTimeoutRef.current = window.setTimeout(proceed, 2200);
        } else {
          gapTimeoutRef.current = window.setTimeout(proceed, 180);
        }
      };

      utterance.onerror = () => {
        if (sessionTokenRef.current !== token) return;
        setIsPlaying(false);
      };

      // Prevent Chromium garbage collection of active utterance
      activeUtteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    },
    [clearTimersAndUtterance, isSpeechSupported]
  );

  const playChapter = useCallback(
    (chapter: ChapterData, startIndex = 0) => {
      speakSegmentInternal(chapter, startIndex);
    },
    [speakSegmentInternal]
  );

  const togglePlayPause = useCallback(
    (fallbackChapter?: ChapterData) => {
      if (isPlaying) {
        clearTimersAndUtterance();
        setIsPlaying(false);
        return;
      }

      const targetChapter = playingChapter ?? fallbackChapter ?? ALL_CHAPTERS[0];
      const idxToResume =
        playingChapter && playingChapter.id === targetChapter.id ? currentSegmentIndex : 0;
      speakSegmentInternal(targetChapter, idxToResume);
    },
    [clearTimersAndUtterance, currentSegmentIndex, isPlaying, playingChapter, speakSegmentInternal]
  );

  const nextSegment = useCallback(() => {
    if (!playingChapter) return;
    const nextIdx = currentSegmentIndex + 1;
    if (nextIdx < segments.length) {
      speakSegmentInternal(playingChapter, nextIdx);
    } else {
      const chIndex = ALL_CHAPTERS.findIndex((c) => c.id === playingChapter.id);
      const nextChapter = chIndex >= 0 ? ALL_CHAPTERS[chIndex + 1] : undefined;
      if (nextChapter) {
        speakSegmentInternal(nextChapter, 0);
      }
    }
  }, [currentSegmentIndex, playingChapter, segments.length, speakSegmentInternal]);

  const prevSegment = useCallback(() => {
    if (!playingChapter) return;
    const prevIdx = Math.max(0, currentSegmentIndex - 1);
    speakSegmentInternal(playingChapter, prevIdx);
  }, [currentSegmentIndex, playingChapter, speakSegmentInternal]);

  const stopAllAudio = useCallback(() => {
    clearTimersAndUtterance();
    ambientAudioEngine.stop();
    setAmbientModeState('none');
    setIsPlaying(false);
    setPlayingChapterId(null);
    setCurrentSegmentIndex(0);
  }, [clearTimersAndUtterance]);

  const setSpeechRate = useCallback(
    (rate: SpeechSpeed) => {
      setSpeechRateState(rate);
      if (stateRef.current.isPlaying && playingChapter) {
        speakSegmentInternal(playingChapter, stateRef.current.currentSegmentIndex, rate);
      }
    },
    [playingChapter, speakSegmentInternal]
  );

  const setSelectedVoiceURI = useCallback(
    (uri: string) => {
      setSelectedVoiceURIState(uri);
      if (stateRef.current.isPlaying && playingChapter) {
        speakSegmentInternal(
          playingChapter,
          stateRef.current.currentSegmentIndex,
          undefined,
          uri
        );
      }
    },
    [playingChapter, speakSegmentInternal]
  );

  const setAmbientMode = useCallback((mode: AmbientMode) => {
    setAmbientModeState(mode);
    if (mode === 'none') {
      ambientAudioEngine.stop();
    } else {
      ambientAudioEngine.start(mode, stateRef.current.ambientVolume);
    }
  }, []);

  const setAmbientVolume = useCallback((vol: number) => {
    setAmbientVolumeState(vol);
    ambientAudioEngine.setVolume(vol);
  }, []);

  // Media Session API for lock-screen & background audio controls (PWA & mobile browsers)
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;

    const ms = navigator.mediaSession;
    if (playingChapter) {
      ms.metadata = new MediaMetadata({
        title: `Ch. ${playingChapter.number}: ${playingChapter.title}`,
        artist: `${playingChapter.subject} · ${currentSegment?.sectionTitle ?? 'Audio Notes'}`,
        album: 'Social Science Folio 087 · 2027 Revision',
        artwork: [{ src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' }],
      });
      ms.playbackState = isPlaying ? 'playing' : 'paused';
    } else if (ambientMode !== 'none') {
      ms.metadata = new MediaMetadata({
        title: 'Study Focus Background Audio',
        artist: 'Social Science Folio 087',
        album: 'Ambient Learning Soundscape',
        artwork: [{ src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' }],
      });
      ms.playbackState = 'playing';
    } else {
      ms.playbackState = 'none';
    }

    ms.setActionHandler('play', () => togglePlayPause());
    ms.setActionHandler('pause', () => {
      clearTimersAndUtterance();
      setIsPlaying(false);
    });
    ms.setActionHandler('previoustrack', () => prevSegment());
    ms.setActionHandler('nexttrack', () => nextSegment());
    ms.setActionHandler('stop', () => stopAllAudio());
  }, [
    ambientMode,
    clearTimersAndUtterance,
    currentSegment,
    isPlaying,
    nextSegment,
    playingChapter,
    prevSegment,
    stopAllAudio,
    togglePlayPause,
  ]);

  // Clean up speech/ambient audio if provider unmounts
  useEffect(() => {
    return () => {
      clearTimersAndUtterance();
      ambientAudioEngine.stop();
    };
  }, [clearTimersAndUtterance]);

  const value: AudioContextValue = {
    playingChapterId,
    playingChapter,
    segments,
    currentSegmentIndex,
    currentSegment,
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
  };

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
};

export function useAudioPlayer(): AudioContextValue {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudioPlayer must be used inside AudioProvider');
  }
  return ctx;
}
