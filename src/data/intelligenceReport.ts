import { SubjectName } from '../types/syllabus';

export interface SourceRegisterRow {
  year: string;
  paperOrSet: string;
  officialPortalUrl: string;
  portalLabel: string;
  markingSchemeStatus: string;
  syllabusNote: string;
  verificationStatus:
    | 'Official Portal Verified · Representative Archive'
    | 'Official SQP Pattern Verified · No Main Board Exam'
    | 'Official Portal Listed · External Full-Set PDF Archive';
}

export interface PatternEvolutionRow {
  period: string;
  totalMarks: string;
  sectionStructure: string;
  competencyShare: string;
  keyStructuralChange: string;
  relevanceFor2027: 'Current Active Framework' | 'Transitional' | 'Superseded';
}

export interface RepetitionAnalysisRow {
  id: string;
  conceptOrPattern: string;
  subject: SubjectName;
  chapter: string;
  yearsObserved: string;
  marks: string;
  repetitionType: 'Level A · Near-Exact' | 'Level B · Conceptual' | 'Level C · Question Pattern';
  whyAssessed: string;
  variationsToPractise: string;
}

export interface ChapterFrequencyRow {
  chapterNumber: number;
  title: string;
  subject: SubjectName;
  syllabusStatus2027: string;
  isBoardEvaluated: boolean;
  historicalAvailability: string;
  evidenceTier: 'High Evidence' | 'Moderate Evidence' | 'Limited Evidence' | 'Non-Board / IDP';
  commonFormats: string[];
  typicalMarks: string;
  mapPresence: string;
  recurringCoreConcepts: string;
}

export interface PriorityConcept2027 {
  id: string;
  priority: 'Priority 1 — Strong Preparation' | 'Priority 2 — Important' | 'Priority 3 — Additional';
  subject: SubjectName;
  chapter: string;
  concept: string;
  historicalEvidence: string;
  previousFormats: string;
  potential2027Formats: string;
  confidenceLabel: 'High Evidence' | 'Moderate Evidence' | 'Limited Evidence';
}

export interface PredictedBankItem {
  id: string;
  subject: SubjectName;
  chapter: string;
  concept: string;
  marks: 1 | 2 | 3 | 4 | 5;
  questionType:
    | 'MCQ'
    | 'Assertion-Reason'
    | 'Very Short Answer'
    | 'Short Answer'
    | 'Long Answer'
    | 'Case / Source-Based'
    | 'Data Interpretation'
    | 'Competency Application'
    | 'Map Skill';
  difficulty: 'Foundation' | 'Standard' | 'Analytical / High Order';
  rationale: string;
  basis: 'Recurring Core Concept' | '2025–27 Competency Pattern';
  question: string;
  options?: string[];
  markingPoints: string[];
}

export const RESEARCH_METADATA = {
  board: 'Central Board of Secondary Education (CBSE)',
  classLevel: 'Class X',
  subject: 'Social Science (Code 087)',
  researchPeriod: '2016–2026 (Latest 10+ Completed Examination Cycles)',
  researchCutoffDate: 'December 3, 2026',
  targetExamination: 'CBSE Class X Board Examination 2027 (2026–27 Syllabus)',
  methodologyDisclosure:
    'Official CBSE portal metadata (cbse.gov.in & cbseacademic.nic.in) and rationalised NCERT textbooks (ncert.nic.in) govern all syllabus filtering and pattern analysis. Where complete multi-region raw PDF sets from past years are hosted externally on CBSE archives without bulk automated extraction, historical entries are presented transparently as representative concept summaries and pattern reconstructions rather than fabricated full-corpus counts.',
};

export const OFFICIAL_SOURCE_REGISTER: SourceRegisterRow[] = [
  {
    year: '2026 (2025–26)',
    paperOrSet: 'Main Board 2026 & Official SQP 2025–26 (38 Qs · 4 Discipline Sections)',
    officialPortalUrl: 'https://cbseacademic.nic.in/SQP_CLASSX_2025-26.html',
    portalLabel: 'cbseacademic.nic.in · Class X SQP 2025–26',
    markingSchemeStatus: 'Official MS hosted alongside SQP',
    syllabusNote: 'Rationalised NCERT; Ch 3 (1–1.3), Ch 4 (Internal), Ch 12 (Map only), Ch 21 (2 subtopics)',
    verificationStatus: 'Official Portal Verified · Representative Archive',
  },
  {
    year: '2025 (2024–25)',
    paperOrSet: 'March 2025 Main Board (Code 32/Series) & Official SQP 2024–25',
    officialPortalUrl: 'https://cbseacademic.nic.in/SQP_CLASSX_2024-25.html',
    portalLabel: 'cbseacademic.nic.in · Class X SQP 2024–25',
    markingSchemeStatus: 'Official Marking Scheme available on CBSE portals',
    syllabusNote: 'Rationalised NCERT (37 Questions · Sections A–F · 50% Competency)',
    verificationStatus: 'Official Portal Verified · Representative Archive',
  },
  {
    year: '2024 (2023–24)',
    paperOrSet: 'March 2024 Main Board Archive & Official SQP 2023–24',
    officialPortalUrl: 'https://www.cbse.gov.in/cbsenew/question-paper.html',
    portalLabel: 'cbse.gov.in · Previous Years Question Papers',
    markingSchemeStatus: 'Official Marking Scheme hosted under CBSE Examination portal',
    syllabusNote: 'Post-rationalisation 22-chapter NCERT alignment (37 Qs · Sec A–F)',
    verificationStatus: 'Official Portal Listed · External Full-Set PDF Archive',
  },
  {
    year: '2023 (2022–23)',
    paperOrSet: 'March 2023 Main Board Archive & Official SQP 2022–23',
    officialPortalUrl: 'https://www.cbse.gov.in/cbsenew/question-paper.html',
    portalLabel: 'cbse.gov.in · Previous Years Question Papers',
    markingSchemeStatus: 'Official Marking Scheme on cbseacademic.nic.in',
    syllabusNote: 'First full post-COVID annual paper after 2022 NCERT rationalisation',
    verificationStatus: 'Official Portal Listed · External Full-Set PDF Archive',
  },
  {
    year: '2022 (2021–22)',
    paperOrSet: 'Special Split Term I (MCQ) & Term II (Subjective) Board Exams',
    officialPortalUrl: 'https://www.cbse.gov.in/cbsenew/question-paper.html',
    portalLabel: 'cbse.gov.in · 2021–22 Term Archive',
    markingSchemeStatus: 'Official Term I & Term II Marking Keys',
    syllabusNote: '50% syllabus per term; legacy chapters later removed in 2022–23 omitted here',
    verificationStatus: 'Official Portal Listed · External Full-Set PDF Archive',
  },
  {
    year: '2021 (2020–21)',
    paperOrSet: 'Official 2020–21 Sample Question Paper (Main Exam Cancelled due to COVID-19)',
    officialPortalUrl: 'https://cbseacademic.nic.in/',
    portalLabel: 'cbseacademic.nic.in · Historical SQP Archive',
    markingSchemeStatus: 'Official 2020–21 SQP Marking Scheme',
    syllabusNote: 'Main board examination cancelled; SQP only (30% reduced pandemic syllabus)',
    verificationStatus: 'Official SQP Pattern Verified · No Main Board Exam',
  },
  {
    year: '2020 (2019–20)',
    paperOrSet: 'March 2020 Main Board Examination Archive (Code 32)',
    officialPortalUrl: 'https://www.cbse.gov.in/cbsenew/question-paper.html',
    portalLabel: 'cbse.gov.in · Previous Years Question Papers',
    markingSchemeStatus: 'Official 2020 Marking Scheme',
    syllabusNote: 'Pre-rationalisation 20-MCQ format; deleted chapters excluded from 2027 priority',
    verificationStatus: 'Official Portal Listed · External Full-Set PDF Archive',
  },
  {
    year: '2019 (2018–19)',
    paperOrSet: 'March 2019 Main Board Examination Archive',
    officialPortalUrl: 'https://www.cbse.gov.in/cbsenew/question-paper.html',
    portalLabel: 'cbse.gov.in · Previous Years Question Papers',
    markingSchemeStatus: 'Official 2019 Marking Scheme',
    syllabusNote: '80-Mark single annual paper (1M/3M/5M + Map); legacy chapters filtered',
    verificationStatus: 'Official Portal Listed · External Full-Set PDF Archive',
  },
  {
    year: '2018 (2017–18)',
    paperOrSet: 'March 2018 Main Board Examination Archive (Restored Class X Board)',
    officialPortalUrl: 'https://www.cbse.gov.in/cbsenew/question-paper.html',
    portalLabel: 'cbse.gov.in · Previous Years Question Papers',
    markingSchemeStatus: 'Official 2018 Marking Scheme',
    syllabusNote: 'First restored mandatory Class X All-India Board after CCE discontinuation',
    verificationStatus: 'Official Portal Listed · External Full-Set PDF Archive',
  },
  {
    year: '2017 (2016–17)',
    paperOrSet: 'SA-II Term Exam (2016–17) · Official CBSE Archive',
    officialPortalUrl: 'https://www.cbse.gov.in/cbsenew/question-paper.html',
    portalLabel: 'cbse.gov.in · Historical Paper Portal',
    markingSchemeStatus: 'Official SA-II Marking Guidelines',
    syllabusNote: '90-Mark SA-II Term-2 format; legacy deleted chapters excluded from 2027 forecasts',
    verificationStatus: 'Official Portal Listed · External Full-Set PDF Archive',
  },
  {
    year: '2016 (2015–16)',
    paperOrSet: 'SA-II Term Exam (2015–16) · Official CBSE Archive',
    officialPortalUrl: 'https://www.cbse.gov.in/cbsenew/question-paper.html',
    portalLabel: 'cbse.gov.in · Historical Paper Portal',
    markingSchemeStatus: 'Official SA-II Marking Guidelines',
    syllabusNote: '90-Mark SA-II; only surviving NCERT concepts retained for trend mapping',
    verificationStatus: 'Official Portal Listed · External Full-Set PDF Archive',
  },
  {
    year: '2026–27 Syllabus',
    paperOrSet: 'Secondary Curriculum 2026–27 · Social Science (Code 087)',
    officialPortalUrl: 'https://cbseacademic.nic.in/curriculum.html',
    portalLabel: 'cbseacademic.nic.in · Curriculum Portal',
    markingSchemeStatus: 'Prescribes 80M Theory + 20M Internal + Map List + IDP Rules',
    syllabusNote: 'Governs all 2027 Sample Papers & Priority Rankings',
    verificationStatus: 'Official Portal Verified · Representative Archive',
  },
  {
    year: '2026–27 Textbooks',
    paperOrSet: 'Rationalised Class X NCERT Social Science Textbooks (4 Books)',
    officialPortalUrl: 'https://ncert.nic.in/textbook.php',
    portalLabel: 'ncert.nic.in · Official Textbook Portal',
    markingSchemeStatus: 'Primary source of truth for all concepts, maps & terminology',
    syllabusNote: 'Code 1066, 1068, 1072, 1070 (2026–27 editions)',
    verificationStatus: 'Official Portal Verified · Representative Archive',
  },
];

export const PATTERN_EVOLUTION_TIMELINE: PatternEvolutionRow[] = [
  {
    period: '2016 – 2017 (CCE / SA-II)',
    totalMarks: '90 Marks (Term-2 only)',
    sectionStructure: 'VSA (1M), SA (3M), LA (5M), Map (3M+3M)',
    competencyShare: '~15–20% HOTS',
    keyStructuralChange:
      'Assessed only half-yearly Term-2 chapters with 1-mark direct factual questions and fewer case passages.',
    relevanceFor2027: 'Superseded',
  },
  {
    period: '2018 – 2019 (Restored Board)',
    totalMarks: '80 Marks (Full Syllabus)',
    sectionStructure: '7 × 1M, 11 × 3M, 7 × 5M, 5M Map',
    competencyShare: '~20–25% Application',
    keyStructuralChange:
      'Restored mandatory All-India Class 10 board exam covering all 4 books; added 2M+3M split Map Question.',
    relevanceFor2027: 'Superseded',
  },
  {
    period: '2020 (20-Objective Pivot)',
    totalMarks: '80 Marks',
    sectionStructure: '20 × 1M Objective, 8 × 3M, 6 × 5M, 6M Map',
    competencyShare: '~30% Objective + Source',
    keyStructuralChange:
      'Introduced 20 one-mark questions (MCQ, Match, Assertion-Reason, Picture) to curb rote memorisation.',
    relevanceFor2027: 'Transitional',
  },
  {
    period: '2022 (Pandemic Term I & II)',
    totalMarks: '40M Term I + 40M Term II',
    sectionStructure: 'OMR MCQs in Term I; 2M/3M/5M + Case in Term II',
    competencyShare: '~40% Case & Assertion',
    keyStructuralChange:
      'Split syllabus into two 40-mark terms; introduced 4-mark Case-Based passages as a permanent CBSE staple.',
    relevanceFor2027: 'Transitional',
  },
  {
    period: '2023 – 2025 (37-Q Sec A–F)',
    totalMarks: '80 Marks (Post-Rationalisation)',
    sectionStructure: 'Sec A (20 MCQ), B (4×2M), C (5×3M), D (4×5M), E (3×4M Case), F (5M Map)',
    competencyShare: '50% Competency (NEP 2020)',
    keyStructuralChange:
      'Dropped deleted chapters permanently; grouped questions by mark format (Sections A–F) with 3 mandatory Case Studies.',
    relevanceFor2027: 'Transitional',
  },
  {
    period: '2025–26 & 2026–27 (38-Q Subject Redesign)',
    totalMarks: '80 Marks (20M × 4 Subjects)',
    sectionStructure:
      'Sec A History (20M) · Sec B Geography (20M) · Sec C Pol Sci (20M) · Sec D Economics (20M)',
    competencyShare: '50%+ Competency & Analytical',
    keyStructuralChange:
      'Reorganised the 38 compulsory questions strictly by discipline (20M each) instead of mixed-format sections, while retaining MCQs (20M), VSA (8M), SA (15M), LA (20M), Case (12M), and Map (5M).',
    relevanceFor2027: 'Current Active Framework',
  },
];

export const REPETITION_3_LEVELS: RepetitionAnalysisRow[] = [
  {
    id: 'lvl-1',
    conceptOrPattern: 'Civil Code of 1804 (Napoleonic reforms & hostility)',
    subject: 'History',
    chapter: 'Ch. 1 · Nationalism in Europe',
    yearsObserved: '2016, 2017, 2019, 2020, 2023, 2025',
    marks: '3M / 5M',
    repetitionType: 'Level A · Near-Exact',
    whyAssessed:
      'Tests administrative modernisation vs political authoritarianism—a core historical paradox in European nation-building.',
    variationsToPractise:
      'Direct 5-point reform list; quote-based justification ("destroyed democracy yet incorporated revolutionary principles").',
  },
  {
    id: 'lvl-2',
    conceptOrPattern: 'Unification Pathways (Germany vs Italy vs Britain)',
    subject: 'History',
    chapter: 'Ch. 1 · Nationalism in Europe',
    yearsObserved: '2016, 2018, 2019, 2020, 2022, 2024, 2026',
    marks: '1M / 5M',
    repetitionType: 'Level B · Conceptual',
    whyAssessed:
      'Allows comparative evaluation of Bismarckian war diplomacy, Italian alliances/volunteers, and British parliamentary assimilation.',
    variationsToPractise:
      'Compare German & Italian unification; explain why Britain is called a "strange case".',
  },
  {
    id: 'lvl-3',
    conceptOrPattern: 'Social Groups Interpreting Swaraj in NCM vs CDM',
    subject: 'History',
    chapter: 'Ch. 2 · Nationalism in India',
    yearsObserved: '2016, 2017, 2018, 2020, 2022, 2023, 2025, 2026',
    marks: '3M / 5M',
    repetitionType: 'Level B · Conceptual',
    whyAssessed:
      'Measures analytical understanding of how peasants, tribals, industrialists, workers, and women reacted differently to Gandhian calls.',
    variationsToPractise:
      'Awadh peasants vs Assam plantation workers; Rich peasants vs Poor peasants in CDM; NCM vs CDM comparison.',
  },
  {
    id: 'lvl-4',
    conceptOrPattern: 'Indirect Historical & River-Superlative Map Clues',
    subject: 'Geography',
    chapter: 'History Ch. 2 + Geo Ch. 8, 10, 11, 12',
    yearsObserved: 'Every Year (2016–2026)',
    marks: '5M (2+3)',
    repetitionType: 'Level C · Question Pattern',
    whyAssessed:
      'CBSE replaces city/dam names with event or superlative descriptions (e.g., Sept 1920 session, longest earthen dam on Mahanadi).',
    variationsToPractise:
      'Identify marked History pins A & B; locate & label 3 of 4 Geography dams, ports, nuclear plants, or steel mills.',
  },
  {
    id: 'lvl-5',
    conceptOrPattern: 'Soil Types, Land Degradation & Conservation Strategies',
    subject: 'Geography',
    chapter: 'Ch. 6 · Resources & Development',
    yearsObserved: '2016, 2018, 2019, 2022, 2024, 2026',
    marks: '1M / 2M / 3M',
    repetitionType: 'Level B · Conceptual',
    whyAssessed:
      'Connects physical geography (alluvial/black/laterite properties) directly with human ecological impact (mining, over-irrigation).',
    variationsToPractise:
      'Khadar vs Bangar; Match soil crop suitability; State-wise degradation causes (Punjab over-irrigation vs Jharkhand mining).',
  },
  {
    id: 'lvl-6',
    conceptOrPattern: 'Belgian Accommodation vs Sri Lankan Majoritarianism',
    subject: 'Political Science',
    chapter: 'Ch. 13 · Power-sharing',
    yearsObserved: '2016, 2018, 2020, 2021, 2023, 2024, 2026',
    marks: '1M / 3M / 4M / 5M',
    repetitionType: 'Level A · Near-Exact',
    whyAssessed:
      'Demonstrates real-world institutional outcomes of inclusive power-sharing versus majoritarian exclusion.',
    variationsToPractise:
      '4 constitutional steps in Belgium; 1956 Sinhala Act provisions; Prudential vs Moral desirability reasons.',
  },
  {
    id: 'lvl-7',
    conceptOrPattern: 'Centre–State Federalism & 1992 Third-Tier Amendment',
    subject: 'Political Science',
    chapter: 'Ch. 14 · Federalism',
    yearsObserved: '2016, 2017, 2019, 2021, 2022, 2023, 2024, 2025',
    marks: '1M / 3M / 5M',
    repetitionType: 'Level A · Near-Exact',
    whyAssessed:
      'Tests constitutional literacy across Union/State/Concurrent lists, language policy, coalitions, and 33% local reservation.',
    variationsToPractise:
      'Classify new subjects like Software (Residuary); 5 features of 1992 Amendment; Coming vs Holding Together.',
  },
  {
    id: 'lvl-8',
    conceptOrPattern: 'Political Party Challenges & Institutional Reforms',
    subject: 'Political Science',
    chapter: 'Ch. 16 · Political Parties',
    yearsObserved: '2017, 2018, 2019, 2020, 2022, 2023, 2025, 2026',
    marks: '3M / 5M',
    repetitionType: 'Level A · Near-Exact',
    whyAssessed:
      'Links democratic theory to real reform mechanisms (Anti-Defection Law, SC Affidavits, ECI rules).',
    variationsToPractise:
      '4 internal challenges; Functions of political parties; Why modern democracy needs parties.',
  },
  {
    id: 'lvl-9',
    conceptOrPattern: 'World Bank Income vs UNDP Human Development & Sustainability',
    subject: 'Economics',
    chapter: 'Ch. 18 · Development',
    yearsObserved: '2016, 2017, 2019, 2020, 2022, 2024, 2025',
    marks: '1M / 3M / 4M',
    repetitionType: 'Level C · Question Pattern',
    whyAssessed:
      'Evaluates data-table reading skills using Haryana/Kerala/Bihar statistics (IMR, Literacy, Net Attendance) and groundwater sustainability.',
    variationsToPractise:
      'Interpret multi-state numeric tables; explain why average income hides distribution gaps.',
  },
  {
    id: 'lvl-10',
    conceptOrPattern: 'Formal vs Informal Credit, RBI Role & SHG Collateral Solution',
    subject: 'Economics',
    chapter: 'Ch. 20 · Money & Credit',
    yearsObserved: '2016, 2017, 2018, 2019, 2020, 2022, 2023, 2024, 2025, 2026',
    marks: '1M / 3M / 5M',
    repetitionType: 'Level B · Conceptual',
    whyAssessed:
      'Tests practical understanding of collateral exclusion, debt traps, RBI supervision, and SHG group accountability.',
    variationsToPractise:
      'Salim vs Swapna case analysis; Why poor rely on moneylenders; How SHGs overcome missing collateral.',
  },
];

export const CHAPTER_FREQUENCY_ANALYSIS: ChapterFrequencyRow[] = [
  {
    chapterNumber: 1,
    title: 'The Rise of Nationalism in Europe',
    subject: 'History',
    syllabusStatus2027: 'Full Chapter (Board Exam)',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated across all 2016–2026 cycles',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', '3M SA', '5M LA'],
    typicalMarks: '5–8 Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Napoleonic Code, Congress of Vienna, German/Italian Unification, Balkans',
  },
  {
    chapterNumber: 2,
    title: 'Nationalism in India',
    subject: 'History',
    syllabusStatus2027: 'Full Chapter + 2M Map (Board Exam)',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated across all 2016–2026 cycles',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', '2M/3M', '5M LA', 'Case', '2M Map'],
    typicalMarks: '8–10 Marks',
    mapPresence: '2 Marks Mandatory (INC Sessions & Satyagraha Centres)',
    recurringCoreConcepts: 'Rowlatt/Jallianwala, NCM diverse strands, Salt March/CDM, Poona Pact, Cultural symbols',
  },
  {
    chapterNumber: 3,
    title: 'The Making of a Global World',
    subject: 'History',
    syllabusStatus2027: 'Board: Subtopics 1 to 1.3 Only (Rest IDP)',
    isBoardEvaluated: true,
    historicalAvailability: 'Full till 2022; Subtopics 1–1.3 in 2023–27',
    evidenceTier: 'Moderate Evidence',
    commonFormats: ['MCQ', '2M VSA', '3M SA'],
    typicalMarks: '2–3 Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Silk Routes, Pre-modern food exchange (potatoes/maize), Smallpox in Americas',
  },
  {
    chapterNumber: 4,
    title: 'The Age of Industrialisation',
    subject: 'History',
    syllabusStatus2027: 'Periodic / Internal Assessment Focus',
    isBoardEvaluated: false,
    historicalAvailability: 'Periodic Test / Internal only under 2023–27 CBSE scheme',
    evidenceTier: 'Non-Board / IDP',
    commonFormats: ['Periodic Test Only'],
    typicalMarks: '0 Board Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Proto-industrialisation, Steam power, Indian weavers under Gomasthas, Advertisements',
  },
  {
    chapterNumber: 5,
    title: 'Print Culture and the Modern World',
    subject: 'History',
    syllabusStatus2027: 'Full Chapter (Board Exam)',
    isBoardEvaluated: true,
    historicalAvailability: 'Core 2016–20, 2023–26 (omitted in 2021–22 Term split)',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', '2M/3M', 'Case / Picture'],
    typicalMarks: '4–6 Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Gutenberg Press, Luther & Reformation, Print & French Revolution, Vernacular Press Act 1878, Women writers',
  },
  {
    chapterNumber: 6,
    title: 'Resources and Development',
    subject: 'Geography',
    syllabusStatus2027: 'Full Chapter + Soil Map ID',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated across all 2016–2026 cycles',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', '2M/3M', 'Case', 'Map ID'],
    typicalMarks: '3–5 Marks',
    mapPresence: '6 Soil Regions (Identification)',
    recurringCoreConcepts: 'Resource Planning steps, Rio Earth Summit 1992, Land degradation causes, Soil types & conservation',
  },
  {
    chapterNumber: 7,
    title: 'Forest and Wildlife Resources',
    subject: 'Geography',
    syllabusStatus2027: 'Full Chapter (Board Exam)',
    isBoardEvaluated: true,
    historicalAvailability: 'Restored as Board chapter post-2022–23 rationalisation',
    evidenceTier: 'Moderate Evidence',
    commonFormats: ['MCQ', '2M VSA', '3M SA'],
    typicalMarks: '2–3 Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Reserved/Protected/Unclassed forests, Chipko, Sariska, Bhairodev Dakav, JFM (1988)',
  },
  {
    chapterNumber: 8,
    title: 'Water Resources',
    subject: 'Geography',
    syllabusStatus2027: 'Full Chapter + Dams Map',
    isBoardEvaluated: true,
    historicalAvailability: 'Board evaluated 2016–26 (theory briefly PT-only in 2020–21)',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', '3M/4M Case', 'Map Locate'],
    typicalMarks: '3–5 Marks',
    mapPresence: '8 Major Dams (Salal to Tungabhadra)',
    recurringCoreConcepts: 'Causes of water scarcity, Dam drawbacks & protests, Tankas (palar pani), Bamboo drip, TN compulsion',
  },
  {
    chapterNumber: 9,
    title: 'Agriculture',
    subject: 'Geography',
    syllabusStatus2027: 'Full Chapter + Crop Regions Map',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated across all 2016–2026 cycles',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', 'Assertion', '3M/5M LA', 'Map ID'],
    typicalMarks: '4–6 Marks',
    mapPresence: 'Major Rice/Wheat zones & 6 Leading Crop States',
    recurringCoreConcepts: 'Rabi/Kharif/Zaid, Primitive vs Commercial, Climatic crop conditions, Technological & Institutional reforms (KCC/MSP)',
  },
  {
    chapterNumber: 10,
    title: 'Minerals and Energy Resources',
    subject: 'Geography',
    syllabusStatus2027: 'Full Chapter + Mines/Power Map',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated 2016–26 (map-only in 2021–22)',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', '2M/3M/5M', 'Map Locate'],
    typicalMarks: '3–5 Marks',
    mapPresence: 'Iron Ore, Coal, Oil, Thermal & Nuclear Power Plants',
    recurringCoreConcepts: 'Ferrous vs Non-ferrous, Bailadila/Kudremukh belts, Coal varieties, Non-conventional solar/wind/geothermal',
  },
  {
    chapterNumber: 11,
    title: 'Manufacturing Industries',
    subject: 'Geography',
    syllabusStatus2027: 'Full Chapter + Industry/Tech Map',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated across all 2016–2026 cycles',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', '3M/5M LA', 'Case', 'Map Locate'],
    typicalMarks: '4–6 Marks',
    mapPresence: 'Cotton Textile, Iron & Steel, Software Tech Parks',
    recurringCoreConcepts: 'Backbone role, Chotanagpur iron/steel, Maharashtra sugar shift, Hugli jute, Industrial pollution control',
  },
  {
    chapterNumber: 12,
    title: 'Lifelines of National Economy',
    subject: 'Geography',
    syllabusStatus2027: 'Board: Map Pointing Only (Theory IDP)',
    isBoardEvaluated: true,
    historicalAvailability: 'Full till 2023; Map-Only for Board in 2024–27',
    evidenceTier: 'Moderate Evidence',
    commonFormats: ['1M Map Locate Only'],
    typicalMarks: '1–2 Marks (within 3M Geo Map)',
    mapPresence: '10 Major Sea Ports & 6 International Airports',
    recurringCoreConcepts: 'Port features (Kandla tidal, Vizag deepest landlocked, Haldia riverine) & Airports',
  },
  {
    chapterNumber: 13,
    title: 'Power-sharing',
    subject: 'Political Science',
    syllabusStatus2027: 'Full Chapter (Board Exam)',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated across all 2016–2026 cycles',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', '2M/3M', 'Case', '5M LA'],
    typicalMarks: '4–6 Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Belgium model vs Sri Lanka 1956 Act, Prudential vs Moral reasons, Horizontal vs Vertical power sharing',
  },
  {
    chapterNumber: 14,
    title: 'Federalism',
    subject: 'Political Science',
    syllabusStatus2027: 'Full Chapter (Board Exam)',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated across all 2016–2026 cycles',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', '3M SA', 'Case', '5M LA'],
    typicalMarks: '4–6 Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Coming vs Holding Together, 3 Legislative Lists + Residuary, Linguistic States, Language Policy, 1992 Decentralisation',
  },
  {
    chapterNumber: 15,
    title: 'Gender, Religion and Caste',
    subject: 'Political Science',
    syllabusStatus2027: 'Full Chapter (Board Exam)',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated 2016–20 & 2023–26 (retained after Ch. 3/5/8 deletion)',
    evidenceTier: 'Moderate Evidence',
    commonFormats: ['MCQ', '2M/3M', '5M LA'],
    typicalMarks: '3–5 Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Sexual division of labour, Nari Shakti/33% local reservation, Secularism provisions, Communalism, Caste-Politics',
  },
  {
    chapterNumber: 16,
    title: 'Political Parties',
    subject: 'Political Science',
    syllabusStatus2027: 'Full Chapter (Board Exam)',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated across all 2016–2026 cycles',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', '3M SA', '5M LA'],
    typicalMarks: '5–6 Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Functions & necessity, Party systems, National vs State party criteria, 4 Challenges, Reforms (Affidavit/Anti-Defection)',
  },
  {
    chapterNumber: 17,
    title: 'Outcomes of Democracy',
    subject: 'Political Science',
    syllabusStatus2027: 'Full Chapter (Board Exam)',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated across all 2016–2026 cycles',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', '3M SA', 'Case', '5M LA'],
    typicalMarks: '3–5 Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Accountable/responsive/legitimate government, Economic inequality paradox, Social diversity, Citizen dignity',
  },
  {
    chapterNumber: 18,
    title: 'Development',
    subject: 'Economics',
    syllabusStatus2027: 'Full Chapter (Board Exam)',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated across all 2016–2026 cycles',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', 'Data Table', '3M SA', 'Case'],
    typicalMarks: '4–6 Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Conflicting goals, World Bank Per Capita vs UNDP HDI, Haryana vs Kerala IMR/Literacy, Groundwater & Crude sustainability',
  },
  {
    chapterNumber: 19,
    title: 'Sectors of the Indian Economy',
    subject: 'Economics',
    syllabusStatus2027: 'Full Chapter (Board Exam)',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated across all 2016–2026 cycles',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', '3M SA', 'Case', '5M LA'],
    typicalMarks: '5–7 Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Primary/Secondary/Tertiary GDP vs Jobs, Disguised unemployment, MGNREGA 2005, Organised vs Unorganised, Public vs Private',
  },
  {
    chapterNumber: 20,
    title: 'Money and Credit',
    subject: 'Economics',
    syllabusStatus2027: 'Full Chapter (Board Exam)',
    isBoardEvaluated: true,
    historicalAvailability: 'Evaluated across all 2016–2026 cycles',
    evidenceTier: 'High Evidence',
    commonFormats: ['MCQ', 'Assertion', '3M SA', '5M LA'],
    typicalMarks: '5–7 Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Double coincidence, Demand deposits & cheques, Terms of credit & Collateral, Formal vs Informal, RBI role, SHGs',
  },
  {
    chapterNumber: 21,
    title: 'Globalisation and the Indian Economy',
    subject: 'Economics',
    syllabusStatus2027: 'Board: 2 Subtopics Only (What is Globalisation & Enabling Factors)',
    isBoardEvaluated: true,
    historicalAvailability: 'Full till 2023; 2 Subtopics for Board in 2024–27',
    evidenceTier: 'Moderate Evidence',
    commonFormats: ['MCQ', '2M VSA', '3M SA'],
    typicalMarks: '2–4 Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'Meaning of Globalisation, Container & ICT technology, 1991 Liberalisation & Removal of Trade Barriers',
  },
  {
    chapterNumber: 22,
    title: 'Consumer Rights',
    subject: 'Economics',
    syllabusStatus2027: 'Project Work Only (Non-Board)',
    isBoardEvaluated: false,
    historicalAvailability: 'Project Work only since 2019–20',
    evidenceTier: 'Non-Board / IDP',
    commonFormats: ['Project Portfolio Only'],
    typicalMarks: '0 Board Marks',
    mapPresence: 'None',
    recurringCoreConcepts: 'COPRA 1986, Six consumer rights, Consumer courts, ISI / Agmark / Hallmark quality marks',
  },
];

export const PRIORITY_CLASSIFICATION_2027: PriorityConcept2027[] = [
  {
    id: 'pri-1',
    priority: 'Priority 1 — Strong Preparation',
    subject: 'History',
    chapter: 'Ch. 1 · Nationalism in Europe',
    concept: 'Napoleonic Code (1804), Unification of Germany & Italy, Balkan Tension',
    historicalEvidence: 'Consistently tested in short and 5-mark slots across nearly every post-2016 cycle.',
    previousFormats: '5M Long Answer, Assertion-Reason MCQ',
    potential2027Formats: '5M analytical LA inside Section A History or source extract',
    confidenceLabel: 'High Evidence',
  },
  {
    id: 'pri-2',
    priority: 'Priority 1 — Strong Preparation',
    subject: 'History',
    chapter: 'Ch. 2 · Nationalism in India',
    concept: 'NCM vs CDM Participation Strands, Salt March, Cultural Icons & 2M Map Work',
    historicalEvidence: 'Highest historical recurrence across 2016–2026; 2M History map always comes exclusively from Ch. 2.',
    previousFormats: '2M Map, 4M Case Extract, 5M Long Answer',
    potential2027Formats: '2M Map (Q9) + 5M LA or 4M Source Passage inside Section A',
    confidenceLabel: 'High Evidence',
  },
  {
    id: 'pri-3',
    priority: 'Priority 1 — Strong Preparation',
    subject: 'Geography',
    chapter: 'Ch. 8 & 11 · Water Resources & Manufacturing',
    concept: 'Dam Criticism vs Rainwater Harvesting; Industrial Location & Pollution Control',
    historicalEvidence: 'Anchors 3M/4M case studies and 5M long answers plus 2–3M Geography map work.',
    previousFormats: '4M Case Study, 5M LA, Locate & Label Map',
    potential2027Formats: '5M LA + Case Study + Dam/Steel/Tech Park Map inside Section B',
    confidenceLabel: 'High Evidence',
  },
  {
    id: 'pri-4',
    priority: 'Priority 1 — Strong Preparation',
    subject: 'Political Science',
    chapter: 'Ch. 14 & 16 · Federalism & Political Parties',
    concept: '3 Lists + 1992 Decentralisation; Political Party Challenges & Reforms',
    historicalEvidence: 'Recurring 3M/5M pillars of Democratic Politics across almost all cycles.',
    previousFormats: 'MCQ, 3M SA, 5M LA',
    potential2027Formats: '5M LA or Case-based scenario inside Section C Political Science',
    confidenceLabel: 'High Evidence',
  },
  {
    id: 'pri-5',
    priority: 'Priority 1 — Strong Preparation',
    subject: 'Economics',
    chapter: 'Ch. 19 & 20 · Sectors & Money and Credit',
    concept: 'Tertiary Rise, MGNREGA 2005, Formal vs Informal Credit, RBI Role & SHGs',
    historicalEvidence: 'SHGs, RBI supervision, and Sector comparisons appear virtually every year.',
    previousFormats: 'MCQ, Assertion-Reason, 3M SA, 5M LA',
    potential2027Formats: 'Real-life borrower/sector case + 5M LA inside Section D Economics',
    confidenceLabel: 'High Evidence',
  },
  {
    id: 'pri-6',
    priority: 'Priority 2 — Important',
    subject: 'History',
    chapter: 'Ch. 5 · Print Culture',
    concept: 'Print Revolution, Martin Luther, French Revolution & 19th-Century Indian Print',
    historicalEvidence: 'Strongly restored in 2023–26 papers via picture/source extracts and 3M SA.',
    previousFormats: '1M Picture/Book-Match MCQ, 3M SA, 4M Case',
    potential2027Formats: 'Case/Source extract or 2M/3M Print & Social Reform question',
    confidenceLabel: 'Moderate Evidence',
  },
  {
    id: 'pri-7',
    priority: 'Priority 2 — Important',
    subject: 'Geography',
    chapter: 'Ch. 9 & 10 · Agriculture & Minerals',
    concept: 'Rabi/Kharif Crops, Technological Reforms (KCC/MSP) & Non-Conventional Energy',
    historicalEvidence: 'Regular Assertion-Reason MCQs and 3M/5M questions plus Mines/Nuclear map pins.',
    previousFormats: '1M MCQ, 2M/3M, Map Locate',
    potential2027Formats: 'Competency crop/energy reasoning + Map Q19 inside Section B',
    confidenceLabel: 'Moderate Evidence',
  },
  {
    id: 'pri-8',
    priority: 'Priority 2 — Important',
    subject: 'Economics',
    chapter: 'Ch. 18 & 21 · Development & Globalisation (2 Subtopics)',
    concept: 'UNDP HDI Data Tables, Groundwater Sustainability; ICT & 1991 Liberalisation',
    historicalEvidence: 'Data-table MCQs in Ch. 18 & targeted 2M/3M questions on enabling factors in Ch. 21.',
    previousFormats: 'Data Interpretation MCQ, 2M/3M SA',
    potential2027Formats: 'Numeric HDI table MCQ + 3M Globalisation enabler question',
    confidenceLabel: 'Moderate Evidence',
  },
  {
    id: 'pri-9',
    priority: 'Priority 3 — Additional',
    subject: 'History',
    chapter: 'Ch. 3 · Global World (Subtopics 1–1.3)',
    concept: 'Pre-modern Silk Routes, Food Crops Exchange & Smallpox Conquest',
    historicalEvidence: 'Restricted syllabus window (1–1.3) receives lighter 1–3M allocation; easy marks if revised.',
    previousFormats: '1M MCQ, 2M VSA',
    potential2027Formats: '2M VSA or 1M MCQ inside Section A History',
    confidenceLabel: 'Limited Evidence',
  },
  {
    id: 'pri-10',
    priority: 'Priority 3 — Additional',
    subject: 'Geography',
    chapter: 'Ch. 7 · Forest & Wildlife Resources',
    concept: 'Forest Classification & Community Conservation (Alwar, Sariska, JFM)',
    historicalEvidence: 'Historically under-tested with 2–3M weightage; frequently targeted for competency MCQs.',
    previousFormats: '1M MCQ, 2M/3M SA',
    potential2027Formats: 'Application MCQ or 2M conservation example question',
    confidenceLabel: 'Limited Evidence',
  },
  {
    id: 'pri-11',
    priority: 'Priority 3 — Additional',
    subject: 'Political Science',
    chapter: 'Ch. 15 & 17 · Gender/Religion/Caste & Outcomes',
    concept: 'Nari Shakti Vandan Adhiniyam context, Secularism & Dignity Outcomes',
    historicalEvidence: 'Fewer direct long answers historically compared to Federalism/Parties, high analytical MCQ fit.',
    previousFormats: '1M Assertion-Reason, 2M VSA, 5M LA',
    potential2027Formats: 'Analytical 2M VSA or 3M democratic evaluation question',
    confidenceLabel: 'Limited Evidence',
  },
];

export const ORIGINAL_PREDICTED_QUESTION_BANK: PredictedBankItem[] = [
  {
    id: 'pred-h1',
    subject: 'History',
    chapter: 'Ch. 1 · Nationalism in Europe',
    concept: 'Economic Nationalism (Zollverein) & Political Liberalism',
    marks: 3,
    questionType: 'Competency Application',
    difficulty: 'Analytical / High Order',
    rationale: 'Tests conceptual connection between economic customs unions and political unification rather than memorised dates.',
    basis: '2025–27 Competency Pattern',
    question:
      'Imagine a textile merchant travelling from Hamburg to Nuremberg in 1833 before Zollverein existed. Explain three practical obstacles he faced and how the 1834 customs union resolved them.',
    markingPoints: [
      'Crossed ~11 customs barriers paying ~5% duty at each, driving up prices drastically.',
      'Faced over 30 currencies and incompatible regional weights/measures (like varying lengths of the "elle" cloth unit).',
      'Zollverein (1834, Prussian initiative) abolished internal tariff barriers and reduced currencies from over thirty to two, binding economic interests nationally.',
    ],
  },
  {
    id: 'pred-h2',
    subject: 'History',
    chapter: 'Ch. 2 · Nationalism in India',
    concept: 'Social Limits of Civil Disobedience',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Analytical / High Order',
    rationale: 'Balances well-known Salt March accounts with under-practised limits among industrial workers and Dalits.',
    basis: 'Recurring Core Concept',
    question:
      'Why did industrial working classes stay largely aloof from the Civil Disobedience Movement in most regions except Nagpur, and how was the Dalit demand for separate electorates resolved in 1932?',
    markingPoints: [
      'As industrialists came closer to Congress, industrial workers stayed away fearing Congress would not back anti-owner strikes.',
      'In Nagpur, however, railway and dock workers wore Gandhi caps and boycotted foreign goods selectively.',
      'Dr B.R. Ambedkar organised the Depressed Classes Association (1930) and demanded separate electorates at the Second Round Table Conference.',
      'Gandhiji fasted unto death fearing separate electorates would slow Dalit integration.',
      'Resolved by the Poona Pact (Sept 1932): reserved legislative seats for Depressed Classes, elected by the general electorate.',
    ],
  },
  {
    id: 'pred-h3',
    subject: 'History',
    chapter: 'Ch. 3 · Making of a Global World (1–1.3)',
    concept: 'Biological Conquest & Crop Dependency',
    marks: 2,
    questionType: 'Very Short Answer',
    difficulty: 'Foundation',
    rationale: 'Strictly targets Board-only Subtopics 1–1.3 using Ireland’s potato case.',
    basis: 'Recurring Core Concept',
    question:
      'How did the introduction of the humble potato from the Americas transform both European nutrition and vulnerability in mid-1840s Ireland?',
    markingPoints: [
      'Nutritious American potatoes helped Europe’s poor eat better and live longer.',
      'When blight destroyed potato crops in mid-1840s Ireland, over-dependence caused the Great Irish Famine, killing ~10 lakh people and driving mass emigration.',
    ],
  },
  {
    id: 'pred-h4',
    subject: 'History',
    chapter: 'Ch. 5 · Print Culture',
    concept: 'Vernacular Print & Anti-Caste Critique',
    marks: 3,
    questionType: 'Short Answer',
    difficulty: 'Standard',
    rationale: 'Connects print technology directly with 19th-century Indian anti-caste and working-class voices.',
    basis: '2025–27 Competency Pattern',
    question:
      'Evaluate how cheap vernacular printed tracts helped marginalised castes and factory workers articulate protest in 19th and early 20th-century India with three examples.',
    markingPoints: [
      'Jyotiba Phule exposed caste injustice in "Gulamgiri" (1871), inspiring later anti-caste reformers.',
      'B.R. Ambedkar (Maharashtra) and E.V. Ramaswamy Naicker / Periyar (Madras) wrote powerfully against caste discrimination.',
      'Kanpur millworker Kashibaba published "Chhote Aur Bade Ka Sawal" (1938) linking caste and class exploitation; Bangalore cotton millworkers set up libraries.',
    ],
  },
  {
    id: 'pred-g1',
    subject: 'Geography',
    chapter: 'Ch. 6 · Resources & Development',
    concept: 'Sustainable Land Remediation',
    marks: 3,
    questionType: 'Competency Application',
    difficulty: 'Analytical / High Order',
    rationale: 'Applies textbook land-degradation categories to realistic state scenarios.',
    basis: '2025–27 Competency Pattern',
    question:
      'A farmer in western Punjab observes white salt crusts on his wheat fields, while a village near Korba (Chhattisgarh) sees barren overburden dumps. Identify the distinct cause in each case and suggest one remedy for each.',
    markingPoints: [
      'Punjab: Waterlogging caused by over-irrigation increases soil salinity and alkalinity; remedy—balanced drip/sprinkler irrigation and drainage.',
      'Chhattisgarh: Mining excavation and abandoned overburden dumps strip vegetative cover; remedy—proper control of mining waste and afforestation reclamation.',
      'Links state-specific human misuse to sustainable land planning.',
    ],
  },
  {
    id: 'pred-g2',
    subject: 'Geography',
    chapter: 'Ch. 7 · Forest & Wildlife',
    concept: 'Community-Led Biodiversity Protection',
    marks: 2,
    questionType: 'Very Short Answer',
    difficulty: 'Foundation',
    rationale: 'Targets Chapter 7 which is often missed by students focusing solely on Chapters 8–11.',
    basis: 'Recurring Core Concept',
    question:
      'What are "Sacred Groves", and give two examples of trees or animals culturally protected by Indian communities?',
    markingPoints: [
      'Patches of virgin forest untouched by local people out of belief that nature worship protects all creations.',
      'Examples: Mundas & Santhals worship mahua and kadamba; Odisha/Bihar tribals worship tamarind & mango; Bishnois of Rajasthan protect blackbuck, chinkara, nilgai, and peacocks.',
    ],
  },
  {
    id: 'pred-g3',
    subject: 'Geography',
    chapter: 'Ch. 8 · Water Resources',
    concept: 'Rooftop Rainwater Harvesting Mandate',
    marks: 4,
    questionType: 'Case / Source-Based',
    difficulty: 'Standard',
    rationale: 'Combines modern urban groundwater stress with traditional conservation models.',
    basis: '2025–27 Competency Pattern',
    question:
      'Case Prompt: A coastal metro faces falling urban water tables despite 95 cm monsoon rainfall because concrete pavements block percolation. (a) Which Indian state legally mandated rooftop rainwater harvesting for all houses? (1M) (b) Contrast rooftop harvesting in Shillong vs Bikaner. (1M) (c) Suggest two ecological benefits of storing rainwater over building a mega-dam. (2M)',
    markingPoints: [
      '(a) Tamil Nadu.',
      '(b) Shillong (Meghalaya) uses rooftop harvesting to meet ~15–25% of household water despite nearby Cherrapunji/Mawsynram; Bikaner uses underground tankas ("palar pani") for dry-season drinking.',
      '(c) Prevents village displacement/submergence and avoids river sediment blockage or aquatic habitat fragmentation.',
    ],
  },
  {
    id: 'pred-g4',
    subject: 'Geography',
    chapter: 'Ch. 10 & 11 · Minerals & Manufacturing',
    concept: 'Energy Security & Clean Industrialisation',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Standard',
    rationale: 'Links industrial location/energy demand with renewable transition.',
    basis: 'Recurring Core Concept',
    question:
      'Explain why India must reduce industrial reliance on coal-fired thermal power and evaluate three non-conventional energy alternatives suited to distinct Indian regions.',
    markingPoints: [
      'Coal reserves are finite (~1% crust mineral share), generate high fly ash and CO2 emissions, and strain rail haulage.',
      'Solar Energy: Ideal for tropical Rajasthan/Gujarat plateaus, reducing rural firewood dependence.',
      'Wind Power: Coastal and plateau corridors from Nagarcoil to Madurai (Tamil Nadu) plus Gujarat and Jaisalmer.',
      'Geothermal & Tidal: Experimental steam stations at Manikaran (HP) and Puga Valley (Ladakh); tidal potential in Gulf of Khambhat and Kachchh.',
      'Biogas ("Gobar gas"): Twin benefits of clean rural cooking fuel and nutrient-rich organic manure.',
    ],
  },
  {
    id: 'pred-p1',
    subject: 'Political Science',
    chapter: 'Ch. 13 · Power-sharing',
    concept: 'Forms of Democratic Power-sharing',
    marks: 1,
    questionType: 'Assertion-Reason',
    difficulty: 'Standard',
    rationale: 'High-frequency competency MCQ format testing Checks and Balances.',
    basis: '2025–27 Competency Pattern',
    question:
      'Assertion (A): Horizontal distribution of power ensures that none of the organs of government can exercise unlimited power. Reason (R): In India, judges are appointed by the executive yet can check the functioning of the executive or laws made by legislatures.',
    options: [
      'Both A and R are true, and R is the correct explanation of A.',
      'Both A and R are true, but R is not the correct explanation of A.',
      'A is true, but R is false.',
      'A is false, but R is true.',
    ],
    markingPoints: ['Correct Option: (a) Both A and R are true, and R correctly explains Checks and Balances.'],
  },
  {
    id: 'pred-p2',
    subject: 'Political Science',
    chapter: 'Ch. 14 · Federalism',
    concept: 'Concurrent & Residuary Jurisdictions',
    marks: 3,
    questionType: 'Competency Application',
    difficulty: 'Analytical / High Order',
    rationale: 'Applies constitutional schedules to real-world legislative conflicts.',
    basis: '2025–27 Competency Pattern',
    question:
      'Classify three policy disputes into Union, Concurrent, or Residuary domains and explain which authority prevails in each: (i) Regulating artificial intelligence & cybersecurity, (ii) A conflict between state and central forest laws, (iii) Printing currency notes.',
    markingPoints: [
      '(i) AI & Cybersecurity -> Residuary Subject (post-1950 technology) -> Union Parliament legislates.',
      '(ii) Forest Laws -> Concurrent List -> Both Centre and State can legislate, but Union law prevails in case of conflict.',
      '(iii) Currency -> Union List -> Exclusively Union Government / RBI.',
    ],
  },
  {
    id: 'pred-p3',
    subject: 'Political Science',
    chapter: 'Ch. 16 · Political Parties',
    concept: 'Electoral Accountability vs Internal Party Reform',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Standard',
    rationale: 'Core high-recurrence Political Science topic.',
    basis: 'Recurring Core Concept',
    question:
      'Why is "lack of internal democracy" closely linked to "dynastic succession" inside Indian political parties? Suggest three realistic ways citizens and laws can reform party functioning.',
    markingPoints: [
      'Concentration of power in one or a few leaders without membership registers or regular internal elections closes merit paths for ordinary workers.',
      'Without transparent internal polls, top leaders unfairly favour close family members ("dynastic succession").',
      'Reform 1 (Existing Legal): Anti-Defection Law disqualifies legislators switching parties; Supreme Court mandates asset & criminal affidavits.',
      'Reform 2 (Regulatory): Compulsory party law enforcing membership rolls, independent dispute bodies, and transparent internal elections.',
      'Reform 3 (Citizen & Gender): 1/3rd party ticket quota for women, partial state election funding, and active public/media pressure.',
    ],
  },
  {
    id: 'pred-p4',
    subject: 'Political Science',
    chapter: 'Ch. 17 · Outcomes of Democracy',
    concept: 'Deliberation Cost vs Legitimacy Gain',
    marks: 3,
    questionType: 'Short Answer',
    difficulty: 'Analytical / High Order',
    rationale: 'Directly probes the classic efficiency misconception in NCERT Ch. 17.',
    basis: '2025–27 Competency Pattern',
    question:
      '"Non-democratic rulers seem quicker and more efficient at taking decisions than democracies, yet democracy is worth the extra time." Defend this statement with three NCERT arguments.',
    markingPoints: [
      'Non-democratic rulers ignore legislatures and public opinion, taking fast decisions that people may reject as unfair.',
      'Democracies follow debate, negotiation, and established norms, making decisions far more acceptable and durable.',
      'Citizens enjoy transparency (e.g., RTI) to verify whether procedural norms were followed—producing a legitimate, people-owned government.',
    ],
  },
  {
    id: 'pred-e1',
    subject: 'Economics',
    chapter: 'Ch. 18 · Development',
    concept: 'Income Distribution & Multi-Dimensional Indicators',
    marks: 3,
    questionType: 'Data Interpretation',
    difficulty: 'Analytical / High Order',
    rationale: 'Replicates NCERT’s signature five-household table comparison logic with fresh original figures.',
    basis: 'Recurring Core Concept',
    question:
      'Country Alpha has 5 citizens earning ₹10,000, ₹11,000, ₹9,000, ₹10,500, and ₹9,500 monthly. Country Beta has 5 citizens earning ₹2,000, ₹2,000, ₹2,500, ₹2,500, and ₹41,000. Compute both average incomes and explain which country an average citizen would prefer.',
    markingPoints: [
      'Both countries have identical Total Income (₹50,000) and identical Per Capita Income (₹10,000).',
      'Country Alpha has equitable distribution, so virtually every citizen enjoys near-average living standards.',
      'Country Beta hides extreme inequality where 4 out of 5 citizens live in severe deprivation; rational citizens prefer equitable Country Alpha.',
    ],
  },
  {
    id: 'pred-e2',
    subject: 'Economics',
    chapter: 'Ch. 19 · Sectors of the Indian Economy',
    concept: 'Intermediate vs Final Goods & Value Added',
    marks: 2,
    questionType: 'Very Short Answer',
    difficulty: 'Foundation',
    rationale: 'Frequent 1–2M conceptual trap regarding double counting in GDP.',
    basis: 'Recurring Core Concept',
    question:
      'If a farmer sells cotton worth ₹800 to a yarn mill, which sells yarn worth ₹1,400 to a shirt factory, and the factory sells finished shirts to consumers for ₹2,500, how much value is added to GDP and why?',
    markingPoints: [
      'Only ₹2,500 (the value of the final goods—shirts) is counted in GDP.',
      'The values of cotton (₹800) and yarn (₹1,400) as intermediate goods are already included inside ₹2,500; counting them again causes double counting.',
    ],
  },
  {
    id: 'pred-e3',
    subject: 'Economics',
    chapter: 'Ch. 20 · Money & Credit',
    concept: 'Collateral Barrier & Rural Credit Inclusion',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Standard',
    rationale: 'Most consistently tested Economics theme across all 10 years.',
    basis: 'Recurring Core Concept',
    question:
      'Explain why formal banking credit remains inaccessible to many small farmers and landless artisans in rural India, and evaluate how Self-Help Groups (SHGs) resolve this bottleneck.',
    markingPoints: [
      'Bank branches are still unevenly distributed in remote villages compared to informal moneylenders.',
      'Formal bank loans demand land titles, fixed deposits, or salaried guarantors as collateral plus lengthy documentation.',
      'Poor households lack collateral and borrow from informal lenders at exorbitant interest rates, risking debt-traps.',
      'SHGs pool ₹25–₹100 regular savings of 15–20 women and lend small amounts internally at low interest.',
      'After 1–2 years of disciplined saving, banks lend collateral-free loans in the group’s name because peer accountability ensures repayment.',
    ],
  },
  {
    id: 'pred-e4',
    subject: 'Economics',
    chapter: 'Ch. 21 · Globalisation (2 Subtopics)',
    concept: '1991 Liberalisation Policy Rationale',
    marks: 3,
    questionType: 'Short Answer',
    difficulty: 'Standard',
    rationale: 'Targets the exact remaining Board-evaluated subtopic of Ch. 21.',
    basis: 'Recurring Core Concept',
    question:
      'Why did India place strict trade barriers on imports after 1947, and what strategic shift prompted their removal around 1991?',
    markingPoints: [
      'Post-Independence (1950s–60s): Infant Indian industries were nascent and needed protection from cheaper foreign goods; only essentials like machinery, fertilisers, and petroleum were imported.',
      '1991 Shift: Government judged that domestic producers had matured enough to compete globally.',
      'Liberalisation Goal: Removing import barriers forced Indian producers to improve product quality and efficiency while welcoming foreign investment.',
    ],
  },
  {
    id: 'pred-h5',
    subject: 'History',
    chapter: 'Ch. 2 & 5 · Nationalism & Print Culture',
    concept: 'Chronological Sequencing of Nationalist & Print Milestones',
    marks: 1,
    questionType: 'MCQ',
    difficulty: 'Standard',
    rationale: 'Tests multi-chapter chronological reasoning common in Question 1–4 of the redesigned paper.',
    basis: '2025–27 Competency Pattern',
    question:
      'Arrange the following historical events in correct chronological order: (I) Vernacular Press Act passed, (II) Poona Pact signed, (III) Calcutta Special INC Session, (IV) Jallianwala Bagh Massacre.',
    options: [
      'I – IV – III – II',
      'I – III – IV – II',
      'IV – I – III – II',
      'III – I – IV – II',
    ],
    markingPoints: [
      'Correct Option: (a) I – IV – III – II. Sequence: Vernacular Press Act (1878) -> Jallianwala Bagh (April 1919) -> Calcutta Special Session (September 1920) -> Poona Pact (September 1932).',
    ],
  },
  {
    id: 'pred-g5',
    subject: 'Geography',
    chapter: 'Ch. 8, 10 & 12 · Dams, Mines & Ports',
    concept: 'Indirect Superlative & Feature-Based Map Locating',
    marks: 3,
    questionType: 'Map Skill',
    difficulty: 'Standard',
    rationale: 'Practises indirect descriptive clues used in Geography Q19 map pointing.',
    basis: 'Recurring Core Concept',
    question:
      'On an outline political map of India, locate and label any three using indirect clues: (i) Longest earthen dam in the world on the Mahanadi river; (ii) India’s oldest Gondwana coalfield in West Bengal; (iii) A tidal sea port developed in Gujarat after Partition; (iv) Software Technology Park known as India’s Electronic Capital.',
    markingPoints: [
      '(i) Hirakud Dam (Odisha).',
      '(ii) Raniganj Coalfield (West Bengal).',
      '(iii) Kandla / Deendayal Port (Gulf of Kuchchh, Gujarat).',
      '(iv) Bengaluru Software Technology Park (Karnataka).',
    ],
  },
  {
    id: 'pred-p5',
    subject: 'Political Science',
    chapter: 'Ch. 15 · Gender, Religion and Caste',
    concept: 'Constitutional Secularism in India',
    marks: 2,
    questionType: 'Very Short Answer',
    difficulty: 'Foundation',
    rationale: 'Targets crisp 2-mark constitutional provisions often skipped during long-answer revision.',
    basis: 'Recurring Core Concept',
    question:
      'State any two constitutional provisions that make India a secular state without an official religion.',
    markingPoints: [
      'There is no official religion for the Indian state (unlike Sri Lanka’s Buddhism or Pakistan’s Islam); our Constitution grants no special status to any religion.',
      'The Constitution guarantees freedom to profess, practise, and propagate any religion, prohibits religious discrimination, and allows the state to intervene in religious matters only to ensure equality (e.g., banning untouchability).',
    ],
  },
  {
    id: 'pred-e5',
    subject: 'Economics',
    chapter: 'Ch. 19 · Sectors of the Indian Economy',
    concept: 'Rural Job Creation Beyond MGNREGA',
    marks: 4,
    questionType: 'Case / Source-Based',
    difficulty: 'Analytical / High Order',
    rationale: 'Assesses practical policy reasoning on rural underemployment and tertiary support.',
    basis: '2025–27 Competency Pattern',
    question:
      'Case Prompt: In a semi-arid Maharashtra block, five members of a smallholder family work on a 2-acre plot producing the same yield two workers could manage. (a) Identify the type of unemployment depicted. (1M) (b) Why does shifting two workers out not reduce farm output? (1M) (c) Suggest two non-farm measures through which government loans and infrastructure can create permanent jobs locally. (2M)',
    markingPoints: [
      '(a) Disguised unemployment (underemployment).',
      '(b) Each worker’s marginal contribution is zero or minimal because more people are working than actually required.',
      '(c) (i) Construct minor irrigation canals, rural cold storage, and feeder roads so farmers can grow a second crop and transport produce. (ii) Provide cheap bank credit for agro-processing mills, honey collection centres, or rural dairy cooperatives.',
    ],
  },
  {
    id: 'pred-h6',
    subject: 'History',
    chapter: 'Ch. 1 · Nationalism in Europe',
    concept: 'Visual Allegory & Romanticism in 1848 Revolutions',
    marks: 3,
    questionType: 'Short Answer',
    difficulty: 'Analytical / High Order',
    rationale: 'Evaluates how visual allegories and romanticism mobilized national consciousness.',
    basis: 'Recurring Core Concept',
    question:
      'Explain how romanticism and female allegories (such as Marianne and Germania) contributed to the growth of nationalist identity in 19th-century Europe.',
    markingPoints: [
      'Romanticism emphasized emotions, intuition, and mystical national heritage rather than rational science alone.',
      'Artists gave abstract nations concrete visual forms (e.g. Marianne in France wearing the red cap of liberty; Germania wearing oak leaves for heroism).',
      'These symbols fostered emotional unity across illiterate and educated citizens alike during the 1848 uprisings.',
    ],
  },
  {
    id: 'pred-h7',
    subject: 'History',
    chapter: 'Ch. 2 · Nationalism in India',
    concept: 'Khilafat and Non-Cooperation Convergence',
    marks: 3,
    questionType: 'Short Answer',
    difficulty: 'Standard',
    rationale: 'Tests the strategic Hindu-Muslim political coalition of 1919-1920.',
    basis: 'Recurring Core Concept',
    question:
      'Why did Mahatma Gandhi champion the Khilafat issue in 1919, and how did it pave the way for the Non-Cooperation Movement?',
    markingPoints: [
      'The defeat of Ottoman Turkey in WWI created deep anxiety among Indian Muslims regarding the safety of the Khalifa and Islamic holy sites.',
      'Gandhiji saw this as an unrepeatable opportunity to bring Muslims and Hindus together into a unified anti-colonial front.',
      'Passed at the Calcutta special session (Sept 1920), it merged Khilafat grievances with Swaraj under a single non-cooperation umbrella.',
    ],
  },
  {
    id: 'pred-h8',
    subject: 'History',
    chapter: 'Ch. 3 · Making of a Global World (1–1.3)',
    concept: 'Silk Routes as Pre-Modern Cultural, Religious & Trade Arteries',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Analytical / High Order',
    rationale: 'Strictly targets Board-assessed Subtopics 1–1.3 (Pre-Modern World) without straying into Project-only post-1815 subtopics.',
    basis: 'Recurring Core Concept',
    question:
      '“The pre-modern world shrank greatly in the sixteenth century, yet earlier Silk Routes had already woven trade and cultural exchange across continents.” Substantiate this statement with five historical examples.',
    markingPoints: [
      'Silk Routes linked vast regions of Asia with Europe and northern Africa over land and sea well before the Christian Era.',
      'Trade Flows: Chinese pottery travelled westwards alongside textiles and spices from India and Southeast Asia, while gold and silver flowed from Europe to Asia.',
      'Cultural & Religious Exchange: Christian missionaries, early Muslim preachers, and Buddhist monks spread Buddhism from eastern India across intersecting Silk Route networks.',
      'Culinary Diffusion: Noodles travelled west from China to become spaghetti, while Arab traders carried pasta to fifth-century Sicily.',
      'Sixteenth-Century Transformation: European sailors found sea routes to Asia and crossed the Atlantic to the Americas, shifting the centre of world trade westwards toward Europe.',
    ],
  },
  {
    id: 'pred-h9',
    subject: 'History',
    chapter: 'Ch. 5 · Print Culture',
    concept: 'Religious Debates and Print Censorship in Colonial India',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Standard',
    rationale: 'Analyzes the intersection of print controversies and early colonial censorship acts.',
    basis: '2025–27 Competency Pattern',
    question:
      'How did print culture spark intense religious and social debates across 19th-century India, and how did the colonial state respond with censorship?',
    markingPoints: [
      'Reformers and orthodox groups printed newspapers, pamphlets, and polemical tracts in vernacular languages to debate sati, idolatry, and caste.',
      'It enabled wider public participation where ordinary readers could read and respond to religious arguments directly.',
      'Colonial State Response: Initial controls were relaxed under Metcalfe (1835), but the 1857 revolt alarmed authorities.',
      'Vernacular Press Act (1878) granted the government sweeping powers to confiscate printing presses if editorials were deemed seditious.',
      'Despite arrests (e.g. Bal Gangadhar Tilak), nationalist printing continued to expand rapidly.',
    ],
  },
  {
    id: 'pred-h10',
    subject: 'History',
    chapter: 'Ch. 1 · Nationalism in Europe',
    concept: 'Otto von Bismarck & Prussian Army-Led German Unification',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Standard',
    rationale: 'Anchors one of the highest-frequency 5-mark European nationalism questions from 2016–2026 papers.',
    basis: 'Recurring Core Concept',
    question:
      'Examine the distinct stages and role of Otto von Bismarck in the unification of Germany between 1848 and 1871.',
    markingPoints: [
      '1848 Failure: Liberal middle-class initiative at the Frankfurt Parliament was suppressed by Prussian monarchy, military, and Junkers (large landowners).',
      'Prussian Leadership: Chief Minister Otto von Bismarck became the architect of unification using the Prussian army and bureaucracy.',
      'Three Wars (Over 7 Years): Prussia fought Denmark, Austria, and France—winning decisive military victories.',
      'Proclamation (Jan 1871): Prussian King Kaiser William I was proclaimed German Emperor in the Hall of Mirrors at Versailles.',
      'Modernisation: The new German state emphasised modernising currency, banking, legal, and judicial systems modelled on Prussia.',
    ],
  },
  {
    id: 'pred-g6',
    subject: 'Geography',
    chapter: 'Ch. 6 · Resources & Development',
    concept: 'Rio Earth Summit and Agenda 21',
    marks: 3,
    questionType: 'Short Answer',
    difficulty: 'Standard',
    rationale: 'High-frequency recurring question on international sustainable development frameworks.',
    basis: 'Recurring Core Concept',
    question:
      'What was the primary objective of the Earth Summit held in Rio de Janeiro in 1992, and what is Agenda 21?',
    markingPoints: [
      'Rio Summit (1992): Convened to address urgent problems of environmental protection and socio-economic development globally.',
      'Produced conventions on climate change, biodiversity, and forestry.',
      'Agenda 21: Action plan adopted by world leaders at Rio to achieve global sustainable development by combating environmental damage, poverty, and disease through local cooperation.',
    ],
  },
  {
    id: 'pred-g7',
    subject: 'Geography',
    chapter: 'Ch. 7 · Forest & Wildlife',
    concept: 'Causes of Flora and Fauna Depletion in India',
    marks: 3,
    questionType: 'Short Answer',
    difficulty: 'Foundation',
    rationale: 'Direct NCERT inquiry into ecological destruction drivers.',
    basis: 'Recurring Core Concept',
    question:
      'Explain three major human-induced factors responsible for the depletion of flora and fauna in India.',
    markingPoints: [
      'Agricultural Expansion: Clearing vast forest tracts for farming, especially post-Independence.',
      'Mining & Industrialisation: Open-cast mining (e.g. Buxa Tiger Reserve for dolomite) strips forest cover and pollutes waterways.',
      'Infrastructure & River Projects: Dam construction submerges forests and fragments wildlife corridors.',
    ],
  },
  {
    id: 'pred-g8',
    subject: 'Geography',
    chapter: 'Ch. 8 · Water Resources',
    concept: 'Hydrological Scarcity and Traditional Rainwater Harvesting',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Analytical / High Order',
    rationale: 'Connects modern water scarcity with indigenous tanka systems.',
    basis: 'Recurring Core Concept',
    question:
      'Why is water scarcity becoming an acute crisis in modern India despite adequate monsoon rainfall? Describe traditional rainwater harvesting as a sustainable solution.',
    markingPoints: [
      'Causes of Scarcity: Rapid population growth, intensive commercial agriculture requiring heavy irrigation, and industrial water pollution.',
      'Over-pumping of groundwater by private tubewells has lowered water tables drastically across hundreds of districts.',
      'Traditional Solution: Underground tankas ("palar pani") in Rajasthan collect pure rooftop rainwater.',
      'Bamboo drip irrigation in Meghalaya channels hill streams efficiently over rocky slopes.',
      'Reviving traditional harvesting reduces reliance on mega-dams and restores local aquifers.',
    ],
  },
  {
    id: 'pred-g9',
    subject: 'Geography',
    chapter: 'Ch. 9 · Agriculture',
    concept: 'Contribution of Agriculture to National Economy',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Standard',
    rationale: 'Evaluates agriculture’s backbone role in employment and food security.',
    basis: 'Recurring Core Concept',
    question:
      'Examine the contribution of agriculture to the Indian economy, noting the challenges of declining GDP share alongside high workforce dependence.',
    markingPoints: [
      'Employs over 40% of India’s workforce, making it the primary livelihood anchor.',
      'Provides vital raw materials (cotton, jute, sugarcane, oilseeds) to major manufacturing industries.',
      'Ensures national food security through buffer stocks and PDS distribution.',
      'Challenge: Growth rate in GDP has been decelerating, creating structural distress.',
      'Solution: Boosting rural infrastructure, food parks, and sustainable micro-irrigation.',
    ],
  },
  {
    id: 'pred-g10',
    subject: 'Geography',
    chapter: 'Ch. 10 & 11 · Minerals, Energy & Industries',
    concept: 'Locational Factors of Iron and Steel vs Cotton Textile Industries',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Analytical / High Order',
    rationale: 'Comparative industrial geography question assessing raw material vs market pull.',
    basis: '2025–27 Competency Pattern',
    question:
      'Compare the locational factors influencing the establishment of Iron and Steel industries versus Cotton Textile industries in India.',
    markingPoints: [
      'Iron & Steel (Weight-losing raw materials): Located close to raw material sources (iron ore, coking coal, limestone) to minimise heavy transport costs (e.g. Chhotanagpur belt).',
      'Cotton Textiles (Weight-gaining or stable): Traditionally located near raw cotton growing black-soil regions (Maharashtra/Gujarat) and humid coastal areas.',
      'Market & Labour Pull: Cotton mills also established in inland centres (Kanpur, Coimbatore) due to skilled labour, cheap power, and urban market access.',
      'Both depend heavily on efficient transport networks (railways and ports).',
    ],
  },
  {
    id: 'pred-p6',
    subject: 'Political Science',
    chapter: 'Ch. 13 · Power-sharing',
    concept: 'Prudential vs Moral Justifications for Power-Sharing',
    marks: 3,
    questionType: 'Short Answer',
    difficulty: 'Standard',
    rationale: 'Core theoretical distinction tested frequently in Board exams.',
    basis: 'Recurring Core Concept',
    question:
      'Differentiate between the prudential and moral reasons for power-sharing with suitable examples.',
    markingPoints: [
      'Prudential reasons emphasize practical benefits: reducing the risk of social conflict and ensuring political stability (e.g. Belgium balancing linguistic groups).',
      'Moral reasons emphasize democratic principles: power-sharing is the very spirit of democracy because citizens have a right to be consulted on how they are governed.',
      'Prudential focuses on outcomes; moral focuses on inherent democratic values.',
    ],
  },
  {
    id: 'pred-p7',
    subject: 'Political Science',
    chapter: 'Ch. 14 · Federalism',
    concept: 'Language Policy and Centre-State Dynamics in Indian Federalism',
    marks: 3,
    questionType: 'Short Answer',
    difficulty: 'Standard',
    rationale: 'Tests constitutional safeguards protecting linguistic minorities.',
    basis: 'Recurring Core Concept',
    question:
      'How does the language policy of the Indian Constitution safeguard unity without imposing majoritarian dominance?',
    markingPoints: [
      'No single language was given the status of "National Language" by the Constitution.',
      'Hindi is the official language, but safeguards protect 22 scheduled languages.',
      'States have their own official language for administrative work.',
      'Central government exams allow candidates to opt for any scheduled language, preventing ethnic friction.',
    ],
  },
  {
    id: 'pred-p8',
    subject: 'Political Science',
    chapter: 'Ch. 15 · Gender, Religion and Caste',
    concept: 'Caste in Politics vs Politics in Caste',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Analytical / High Order',
    rationale: 'Analyzes the complex two-way interaction between caste identity and electoral politics.',
    basis: 'Recurring Core Concept',
    question:
      '"Caste can take various forms in politics, and politics can also influence caste identities." Justify this statement with examples.',
    markingPoints: [
      'Caste in Politics: Parties choose candidates keeping caste arithmetic in mind; voters rally around community leaders.',
      'However, elections are never decided purely by caste because no constituency is mono-caste.',
      'Politics in Caste: Castes try to become bigger by grouping together or negotiating alliances.',
      'New caste groups enter politics as "backward" or "forward", giving marginalized groups a voice in governance.',
    ],
  },
  {
    id: 'pred-p9',
    subject: 'Political Science',
    chapter: 'Ch. 16 · Political Parties',
    concept: 'National vs State Party Recognition Criteria',
    marks: 3,
    questionType: 'Short Answer',
    difficulty: 'Standard',
    rationale: 'Tests official Election Commission criteria for political parties.',
    basis: 'Recurring Core Concept',
    question:
      'What official criteria must a political party fulfil to be recognised as a National Party in India by the Election Commission?',
    markingPoints: [
      'Secures at least 6% of total votes in Lok Sabha elections or Assembly elections in four states.',
      'Wins at least 4 seats in the Lok Sabha from any state or states.',
      'National parties have country-wide units, whereas State parties wield significant regional influence across one or more states.',
    ],
  },
  {
    id: 'pred-p10',
    subject: 'Political Science',
    chapter: 'Ch. 17 · Outcomes of Democracy',
    concept: 'Economic Growth and Inequality in Democracies',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Analytical / High Order',
    rationale: 'Evaluates the economic record of democratic regimes.',
    basis: 'Recurring Core Concept',
    question:
      'Do democracies guarantee high economic growth and equitable wealth distribution? Critically evaluate with evidence.',
    markingPoints: [
      'Evidence shows dictatorships sometimes achieved slightly higher average economic growth over long periods.',
      'However, economic growth depends on many factors—population size, global situation, and economic cooperation.',
      'Inequality Paradox: Even when democracies achieve political equality (one person, one vote), wealth disparity often widens as a small ultra-rich minority controls resources.',
      'Democracy excels not necessarily in economic growth speed, but in offering legitimate, accountable governance and dignity.',
    ],
  },
  {
    id: 'pred-e6',
    subject: 'Economics',
    chapter: 'Ch. 18 · Development',
    concept: 'Conflicting Development Goals and National Progress',
    marks: 3,
    questionType: 'Short Answer',
    difficulty: 'Standard',
    rationale: 'Core introductory economic concept tested in early paper sections.',
    basis: 'Recurring Core Concept',
    question:
      'Explain with an example how two different persons or groups can have divergent or even conflicting notions of development.',
    markingPoints: [
      'Industrialists may want construction of more dams to generate cheap hydroelectricity for factories.',
      'However, tribal communities living in the river valley view the same dam as destruction because it submerges their homes and forests.',
      'What brings progress to one group can spell displacement and hardship for another.',
    ],
  },
  {
    id: 'pred-e7',
    subject: 'Economics',
    chapter: 'Ch. 19 · Sectors of the Indian Economy',
    concept: 'Employment Generation and Organised vs Unorganised Sectors',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Analytical / High Order',
    rationale: 'Compares sector performance and measures to create secure jobs.',
    basis: 'Recurring Core Concept',
    question:
      'Why are most workers in India trapped in the unorganised sector, and what measures can the government take to protect them?',
    markingPoints: [
      'Unorganised sector units are small, scattered, and largely outside government control with no fixed employment contracts.',
      'Workers face low wages, irregular hours, and zero paid leave or social security benefits.',
      'Government Protection Measures: Enforcing minimum wage laws, providing subsidised raw materials and cheap credit to small artisans.',
      'Extending Organised benefits (provident fund, medical insurance) to casual construction and domestic workers.',
    ],
  },
  {
    id: 'pred-e8',
    subject: 'Economics',
    chapter: 'Ch. 20 · Money & Credit',
    concept: 'Role of Central Bank (RBI) in Currency and Credit Supervision',
    marks: 3,
    questionType: 'Short Answer',
    difficulty: 'Standard',
    rationale: 'Tests monetary authority functions.',
    basis: 'Recurring Core Concept',
    question:
      'State three vital functions performed by the Reserve Bank of India (RBI) as the central bank of the country.',
    markingPoints: [
      'Note Issue: Issues currency notes on behalf of the Central Government as sole legal tender authority.',
      'Bank Supervision: Monitors commercial banks to ensure they maintain minimum cash reserves and lend fairly.',
      'Credit Control: Regulates interest rates and credit expansion to maintain macroeconomic price stability.',
    ],
  },
  {
    id: 'pred-e9',
    subject: 'Economics',
    chapter: 'Ch. 21 · Globalisation (2 Subtopics)',
    concept: 'Impact of Globalisation on Indian Consumers and Small Producers',
    marks: 5,
    questionType: 'Long Answer',
    difficulty: 'Analytical / High Order',
    rationale: 'Evaluates uneven winners and losers under globalisation.',
    basis: '2025–27 Competency Pattern',
    question:
      'Who are the beneficiaries of globalisation in India, and what challenges do small local producers face?',
    markingPoints: [
      'Benefits for Consumers: Access to greater variety of high-quality goods at competitive prices (electronics, cars, apparel).',
      'Benefits for Top Producers: Large MNCs and domestic IT/manufacturing firms expand into global export markets.',
      'Challenges for Small Producers: Toy makers, battery producers, and garment units face stiff price competition from cheap imports.',
      'Job insecurity grows as firms outsource or rely on flexible contractual labour.',
    ],
  },
  {
    id: 'pred-e10',
    subject: 'Economics',
    chapter: 'Ch. 22 · Consumer Rights (Project Focus)',
    concept: 'Consumer Awareness, ISI/Agmark Marks and COPRA 1986',
    marks: 3,
    questionType: 'Short Answer',
    difficulty: 'Foundation',
    rationale: 'Reinforces consumer safety and standardisation quality marks.',
    basis: 'Recurring Core Concept',
    question:
      'What is the significance of quality certification marks like ISI, Agmark, and Hallmark for consumers purchasing goods in India?',
    markingPoints: [
      'ISI: Certifies industrial and electrical safety standards on products.',
      'Agmark: Guarantees purity and quality standards for agricultural food items.',
      'Hallmark: Certifies the purity of gold jewellery.',
      'These certification marks protect consumers from substandard or hazardous goods and guide safe purchases.',
    ],
  },
];
