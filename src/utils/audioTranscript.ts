import { ChapterData } from '../types/syllabus';

export type TranscriptSectionKind =
  | 'Big Picture'
  | 'Master Notes'
  | 'Memory Hook'
  | '30-Sec Recap';

export interface TranscriptSegment {
  id: string;
  chapterId: string;
  index: number;
  sectionKind: TranscriptSectionKind;
  sectionTitle: string;
  rawText: string;
  speechText: string;
  estimatedSeconds: number;
}

export function cleanTextForSpeech(input: string): string {
  return input
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/→/g, ', leading to ')
    .replace(/—/g, ', ')
    .replace(/–/g, ' to ')
    .replace(/\s*·\s*/g, '. ')
    .replace(/\bCh\.\s*/g, 'Chapter ')
    .replace(/\be\.g\.,?/gi, 'for example,')
    .replace(/\bi\.e\.,?/gi, 'that is,')
    .replace(/\bRs\.\s*/g, 'Rupees ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function estimateSpeechSeconds(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  // Average CBSE clear instructional narration rate (~145 wpm ≈ 2.4 words/sec), min 3s
  return Math.max(3, Math.ceil(words / 2.4));
}

export function formatAudioDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.max(0, Math.round(totalSeconds % 60));
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

export function buildChapterTranscript(chapter: ChapterData): TranscriptSegment[] {
  const segments: TranscriptSegment[] = [];
  let idx = 0;

  const pushSegment = (
    sectionKind: TranscriptSectionKind,
    sectionTitle: string,
    rawText: string,
    spokenOverride?: string
  ) => {
    const speechText = cleanTextForSpeech(spokenOverride ?? rawText);
    if (!speechText) return;
    segments.push({
      id: `${chapter.id}-seg-${idx}`,
      chapterId: chapter.id,
      index: idx,
      sectionKind,
      sectionTitle,
      rawText,
      speechText,
      estimatedSeconds: estimateSpeechSeconds(speechText),
    });
    idx += 1;
  };

  // 1. Chapter Intro & 60-Second Big Picture
  pushSegment(
    'Big Picture',
    '60-Second Big Picture',
    chapter.bigPicture,
    `Chapter ${chapter.number}: ${chapter.title}. Subject: ${chapter.subject}. Big Picture Overview. ${chapter.bigPicture}`
  );

  // 2. Master Notes Sections
  chapter.masterNotes.sections.forEach((sec) => {
    sec.points.forEach((point, pIdx) => {
      const spokenPrefix = pIdx === 0 ? `${sec.heading}. ` : '';
      pushSegment(
        'Master Notes',
        sec.heading,
        point,
        `${spokenPrefix}${point}`
      );
    });
  });

  // 3. Memory Hooks
  chapter.masterNotes.memoryHooks.forEach((hook, hIdx) => {
    const prefix = hIdx === 0 ? 'Memory Hook. ' : '';
    pushSegment(
      'Memory Hook',
      hook.label,
      `${hook.label}: ${hook.text}`,
      `${prefix}${hook.label}. ${hook.text}`
    );
  });

  // 4. 30-Second Rapid Recap
  chapter.recap30Sec.forEach((line, rIdx) => {
    const prefix = rIdx === 0 ? '30-Second Rapid Recap. ' : '';
    pushSegment(
      '30-Sec Recap',
      '30-Second Easy Recap',
      line,
      `${prefix}${line}`
    );
  });

  return segments;
}
