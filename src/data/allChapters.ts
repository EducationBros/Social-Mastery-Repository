import { ChapterData } from '../types/syllabus';
import { ECONOMICS_CHAPTERS } from './economicsChapters';
import { GEOGRAPHY_CHAPTERS } from './geographyChapters';
import { HISTORY_CHAPTERS } from './historyChapters';
import { POLSCI_CHAPTERS } from './polSciChapters';

export const ALL_CHAPTERS: ChapterData[] = [
  ...HISTORY_CHAPTERS,
  ...GEOGRAPHY_CHAPTERS,
  ...POLSCI_CHAPTERS,
  ...ECONOMICS_CHAPTERS,
].sort((a, b) => a.number - b.number);

export function getChapterById(id: string): ChapterData | undefined {
  return ALL_CHAPTERS.find((c) => c.id === id);
}

export function getChapterByNumber(num: number): ChapterData | undefined {
  return ALL_CHAPTERS.find((c) => c.number === num);
}
