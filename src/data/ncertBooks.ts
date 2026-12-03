import { NcertBookInfo } from '../types/syllabus';

export const NCERT_BOOKS: NcertBookInfo[] = [
  {
    id: 'history-book',
    subject: 'History',
    title: 'India and the Contemporary World – II',
    publicationCode: 'NCERT Code 1066',
    isbn: '81-7450-707-8',
    editionNote: 'Rationalised 2026–27 Reprint (5 Chapters)',
    boardWeightage: '18 Marks Theory + 2 Marks Map = 20 Marks',
    officialUrl: 'https://ncert.nic.in/textbook.php?jess3=0-5',
    procurementNote:
      'Procure the latest rationalised reprint via NCERT e-Pathshala, official NCERT Publication Sales Counters (New Delhi, Ahmedabad, Bengaluru, Guwahati, Kolkata), or authorised CBSE textbook distributors.',
    chapterNumbers: [1, 2, 3, 4, 5],
  },
  {
    id: 'geography-book',
    subject: 'Geography',
    title: 'Contemporary India – II',
    publicationCode: 'NCERT Code 1068',
    isbn: '81-7450-644-6',
    editionNote: 'Rationalised 2026–27 Reprint (7 Chapters)',
    boardWeightage: '17 Marks Theory + 3 Marks Map = 20 Marks',
    officialUrl: 'https://ncert.nic.in/textbook.php?jess1=0-7',
    procurementNote:
      'Verify the 2026–27 rationalised edition (Ch. 2 & Ch. 6 retain updated forest/wildlife and manufacturing rationalisations). Available free as chapter-wise PDFs on ncert.nic.in/textbook.php.',
    chapterNumbers: [6, 7, 8, 9, 10, 11, 12],
  },
  {
    id: 'polsci-book',
    subject: 'Political Science',
    title: 'Democratic Politics – II',
    publicationCode: 'NCERT Code 1072',
    isbn: '81-7450-711-6',
    editionNote: 'Rationalised 2026–27 Reprint (5 Chapters)',
    boardWeightage: '20 Marks Theory (Zero Map Weightage)',
    officialUrl: 'https://ncert.nic.in/textbook.php?jess4=0-5',
    procurementNote:
      'All 5 chapters retained in the rationalised edition (erstwhile Democracy & Diversity, Popular Struggles, and Challenges to Democracy remain deleted). Available directly via NCERT portals.',
    chapterNumbers: [13, 14, 15, 16, 17],
  },
  {
    id: 'economics-book',
    subject: 'Economics',
    title: 'Understanding Economic Development',
    publicationCode: 'NCERT Code 1070',
    isbn: '81-7450-655-1',
    editionNote: 'Rationalised 2026–27 Reprint (5 Chapters)',
    boardWeightage: '20 Marks Theory (Zero Map Weightage)',
    officialUrl: 'https://ncert.nic.in/textbook.php?jess2=0-5',
    procurementNote:
      'Chapters 1–3 are evaluated in full; Chapter 4 is restricted to 2 subtopics for Board Exam; Chapter 5 (Consumer Rights) is strictly designated for CBSE Internal Assessment Project Work.',
    chapterNumbers: [18, 19, 20, 21, 22],
  },
];

export const BOARD_BLUEPRINT_SUMMARY = [
  {
    unit: 'Unit I: India and the Contemporary World – II',
    book: 'History',
    theoryMarks: 18,
    mapMarks: 2,
    totalMarks: 20,
    evaluationScope: 'Ch 1, 2, 5 (Full) · Ch 3 (Subtopics 1–1.3 only) · Ch 4 (Periodic Assessment)',
  },
  {
    unit: 'Unit II: Contemporary India – II',
    book: 'Geography',
    theoryMarks: 17,
    mapMarks: 3,
    totalMarks: 20,
    evaluationScope: 'Ch 6–11 (Full) · Ch 12 (Map Pointing Only; theory for IDP)',
  },
  {
    unit: 'Unit III: Democratic Politics – II',
    book: 'Political Science',
    theoryMarks: 20,
    mapMarks: 0,
    totalMarks: 20,
    evaluationScope: 'Ch 13–17 (All 5 Chapters evaluated in Board Exam)',
  },
  {
    unit: 'Unit IV: Understanding Economic Development',
    book: 'Economics',
    theoryMarks: 20,
    mapMarks: 0,
    totalMarks: 20,
    evaluationScope: 'Ch 18–20 (Full) · Ch 21 (2 subtopics only) · Ch 22 (Project Work)',
  },
];
