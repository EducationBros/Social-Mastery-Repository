export type SubjectName =
  | 'History'
  | 'Geography'
  | 'Political Science'
  | 'Economics';

export type McqType =
  | 'Direct NCERT'
  | 'Assertion-Reason'
  | 'Statement / Match'
  | 'Map / Source Clue';

export interface ChapterMcq {
  id: string;
  number: number;
  type: McqType;
  question: string;
  assertion?: string;
  reason?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface ComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface NoteSection {
  heading: string;
  points: string[];
}

export interface MemoryHook {
  label: string;
  text: string;
}

export interface MapClueEntry {
  name: string;
  memoryTrick: string;
  cbseClue: string;
  mapItemId?: string;
}

export interface StateMapGroup {
  stateOrRegion: string;
  items: MapClueEntry[];
}

export interface CompetitiveMapClue {
  clue: string;
  answer: string;
  explanation: string;
}

export interface ChapterMapWork {
  applicable: boolean;
  marksNote: string;
  summary: string;
  stateGroups: StateMapGroup[];
  competitiveClues?: CompetitiveMapClue[];
}

export interface ChapterData {
  id: string;
  number: number;
  title: string;
  subject: SubjectName;
  bookName: string;
  ncertChapterRef: string;
  examStatus: string;
  isBoardEvaluated: boolean;
  bigPicture: string;
  masterNotes: {
    sections: NoteSection[];
    tables: ComparisonTable[];
    memoryHooks: MemoryHook[];
  };
  mapWork: ChapterMapWork;
  recap30Sec: string[];
  mcqs: ChapterMcq[];
}

export type MapCategory =
  | 'history-inc'
  | 'history-satyagraha'
  | 'dams'
  | 'soils'
  | 'crops'
  | 'minerals-iron-coal'
  | 'energy-oil-power'
  | 'industries-textile-steel'
  | 'software-parks'
  | 'ports-airports';

export interface IndiaMapItem {
  id: string;
  name: string;
  state: string;
  category: MapCategory;
  subject: 'History' | 'Geography';
  chapterNumber: number;
  x: number;
  y: number;
  memoryTrick: string;
  cbseClue: string;
  indirectClue: string;
  ncertSource: string;
  isRegion?: boolean;
}

export interface IndirectMapQuestion {
  id: string;
  difficulty: 'Board Standard' | 'Competitive' | 'Topper Trap';
  subject: 'History' | 'Geography';
  chapterNumber: number;
  boardFormat: 'Identify Point A/B (History 2M)' | 'Locate & Label (Geography 3M)' | 'Indirect Cross-Chapter Clue';
  prompt: string;
  targetItemId: string;
  distractorIds: string[];
  options: [string, string, string, string];
  correctOptionIndex: 0 | 1 | 2 | 3;
  explanation: string;
  hint: string;
}

export interface NcertBookInfo {
  id: string;
  subject: SubjectName;
  title: string;
  publicationCode: string;
  isbn: string;
  editionNote: string;
  boardWeightage: string;
  officialUrl: string;
  procurementNote: string;
  chapterNumbers: number[];
}
