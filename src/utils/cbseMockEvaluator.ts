import {
  CaseStudyMockQuestion,
  MOCK_SECTION_A,
  MOCK_SECTION_B,
  MOCK_SECTION_C,
  MOCK_SECTION_D,
  MOCK_SECTION_E,
  MOCK_SECTION_F,
  SubjectiveMockQuestion,
} from '../data/mockExam2027';
import { SubjectName } from '../types/syllabus';

export interface ValuePointEvaluation {
  pointText: string;
  status: 'matched' | 'partial' | 'missing';
  matchedTerms: string[];
  missingTerms: string[];
}

export interface SubjectiveQuestionEvaluation {
  qId: string;
  qNumber: number;
  section: 'B' | 'C' | 'D';
  subject: SubjectName;
  chapterRef: string;
  questionText: string;
  usedOrOption: boolean;
  attempted: boolean;
  wordCount: number;
  expectedWordMin: number;
  maxMarks: number;
  awardedMarks: number;
  pointsEvaluated: ValuePointEvaluation[];
  feedbackNotes: string[];
  mistakesIdentified: string[];
  improvementTip: string;
}

export interface CaseSubEvaluation {
  label: string;
  question: string;
  marks: number;
  awardedMarks: number;
  attempted: boolean;
  expectedAnswer: string;
  matchedTerms: string[];
  missingTerms: string[];
}

export interface CaseQuestionEvaluation {
  qId: string;
  qNumber: number;
  subject: SubjectName;
  chapterRef: string;
  title: string;
  attempted: boolean;
  maxMarks: 4;
  awardedMarks: number;
  subEvaluations: CaseSubEvaluation[];
  feedbackNotes: string[];
  mistakesIdentified: string[];
  improvementTip: string;
}

export interface QuestionDecodingMeta {
  commandFocus: string;
  markSplitFormula: string;
  keyAspectsToUnderstand: string;
  commonMistakes: string[];
  howToDecodeQuestion: string;
}

export interface DisciplineBreakdown {
  subject: SubjectName;
  awarded: number;
  max: number;
  percentage: number;
}

export interface SectionScoreSummary {
  section: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  label: string;
  awarded: number;
  max: number;
  attemptedQuestions: number;
  totalQuestions: number;
}

export interface FullMockEvaluationReport {
  evaluatedAt: string;
  totalAwarded: number;
  totalMax: number;
  percentage: number;
  cbseGrade: string;
  attemptedQuestionsCount: number;
  totalQuestionsCount: number;
  sectionSummaries: SectionScoreSummary[];
  disciplineBreakdown: DisciplineBreakdown[];
  subjectiveEvaluations: Record<string, SubjectiveQuestionEvaluation>;
  caseEvaluations: Record<string, CaseQuestionEvaluation>;
  mcqWrongList: { qNumber: number; subject: SubjectName; question: string; chosenText: string; correctText: string; explanation: string }[];
  mcqUnattemptedCount: number;
  mapWrongOrSkipped: { code: string; part: string; clue: string; status: 'wrong' | 'skipped'; correctAnswer: string; explanation: string }[];
  mistakesSummary: {
    title: string;
    detail: string;
    severity: 'high' | 'medium';
    sourceRef: string;
  }[];
  improvementActions: {
    priority: string;
    action: string;
    potentialGain: string;
  }[];
  laggingAreas: {
    area: string;
    scoreLabel: string;
    diagnosis: string;
    status: 'critical' | 'needs-work' | 'strong';
  }[];
}

export const QUESTION_DECODING_GUIDE: Record<string, QuestionDecodingMeta> = {
  'mock-b21': {
    commandFocus: 'Substantiate (Prove with Concrete Historical Examples)',
    markSplitFormula: '2 Marks = 2 distinct pre-modern food-exchange examples (1M each)',
    keyAspectsToUnderstand:
      'Focus strictly on pre-modern trade routes (Subtopics 1–1.3): noodle/spaghetti journey across Eurasia AND post-Columbus crops from the Americas (potatoes, soya, maize, chillies, tomatoes).',
    commonMistakes: [
      'Writing generic paragraphs about modern restaurants or globalisation instead of 16th-century Columbian/Eurasian crop transfer.',
      'Listing only crops without naming their origin (the Americas / China) and destination continents.',
    ],
    howToDecodeQuestion:
      'When CBSE says "Substantiate with two examples", skip long introductions and start directly with two numbered historical facts naming both the food and its geographic route.',
  },
  'mock-b22': {
    commandFocus: 'State Activities + Name Affected States (Dual-Part Stem)',
    markSplitFormula: '2 Marks = 2 × (0.5M Human Activity + 0.5M Specific State) · OR: 2 Hilly Conservation Methods (1M + 1M)',
    keyAspectsToUnderstand:
      'Notice the "AND name one state affected by each" clause in Option I, or "suitable for hilly slopes" in Option II (contour ploughing & terrace farming).',
    commonMistakes: [
      'Listing deforestation or mining without naming the corresponding NCERT state (e.g. Jharkhand/Chhattisgarh/Odisha for mining; Punjab/Haryana for over-irrigation).',
      'Mixing up coastal shelter belts / strip cropping with hilly slope measures (terrace & contour ploughing) in Option II.',
    ],
    howToDecodeQuestion:
      'Underline every "and" in a 2-mark Geography prompt—each half of the question carries half the marks.',
  },
  'mock-b23': {
    commandFocus: 'Differentiate with One Indian Example Each',
    markSplitFormula: '2 Marks = Clear Horizontal Contrast + Ex. (1M) + Vertical Contrast + Ex. (1M)',
    keyAspectsToUnderstand:
      'Horizontal = same-level organs (Legislature, Executive, Judiciary = checks & balances); Vertical = multi-tier levels (Union, State, Panchayats/Municipalities).',
    commonMistakes: [
      'Defining horizontal vs vertical but forgetting the mandatory Indian institutional example required by the stem.',
      'Swapping horizontal (organs) with vertical (tiers of government).',
    ],
    howToDecodeQuestion:
      'Whenever "differentiate ... with example" appears, use a clean 2-row comparison or paired bullets explicitly labelled "Example (India):".',
  },
  'mock-b24': {
    commandFocus: 'Cause & Effect (Technology → Globalisation)',
    markSplitFormula: '2 Marks = Point 1 on Containers/Handling (1M) + Point 2 on Speed/Air Cost Reduction (1M)',
    keyAspectsToUnderstand:
      'Stick to transportation improvements (containers, lower port handling costs, faster air/sea delivery) rather than drifting solely into mobile phones/internet (IT).',
    commonMistakes: [
      'Writing about IT, computers, and emails when the question specifically asks about *transportation* technology.',
      'Stating "transport became fast" vaguely without citing containers or falling freight costs.',
    ],
    howToDecodeQuestion:
      'Spot the exact constraint noun ("transportation technology" vs "IT/communication") before picking your NCERT bullet points.',
  },
  'mock-c25': {
    commandFocus: 'Explain Three Reasons / 3 Differences (NCM vs CDM)',
    markSplitFormula: '3 Marks = 3 distinct economic/institutional points (1M each)',
    keyAspectsToUnderstand:
      'Option I targets ONLY urban NCM slowdown (expensive khadi vs mill cloth, lack of Indian schools/courts, workers/lawyers returning). Option II targets NCM vs CDM differences (refuse cooperation vs breaking colonial laws, large women participation, Muslim response).',
    commonMistakes: [
      'Writing about rural Awadh peasants or Chauri Chaura in Option I when the stem specifically asks why NCM slowed down *in cities*.',
      'Mixing up dates/movements between 1920–22 (NCM) and 1930–34 (CDM) in Option II.',
    ],
    howToDecodeQuestion:
      'Circle scope words like "in Indian cities" or "different from" so you do not lose marks by answering about the wrong geographical or chronological phase.',
  },
  'mock-c26': {
    commandFocus: 'Spatial Shift / Industrial Location Reasoning',
    markSplitFormula: '3 Marks = Sucrose Content (1M) + Cooler Crushing Season (1M) + Cooperative Success (1M)',
    keyAspectsToUnderstand:
      'Explains why sugarcane processing shifted from UP/Bihar toward Maharashtra & South India using climatic-biological (sucrose + crushing period) and institutional (cooperatives) factors.',
    commonMistakes: [
      'Writing general location factors like "availability of electricity and transport" instead of NCERT’s three exact sugar-shift factors.',
      'Forgetting the word "sucrose content" or cooperative mills in Maharashtra.',
    ],
    howToDecodeQuestion:
      'For "why industry is shifting to Region X" questions, list comparative advantages that Region X holds over the traditional northern belt.',
  },
  'mock-c27': {
    commandFocus: 'Constitutional Provision Recall (1992 Decentralisation)',
    markSplitFormula: '3 Marks = 3 separate constitutional changes (1M each out of the 5 NCERT provisions)',
    keyAspectsToUnderstand:
      'Must specify concrete legal mandates: regular mandatory elections, SC/ST/OBC + 1/3rd women reservation, independent State Election Commission, state power/revenue sharing.',
    commonMistakes: [
      'Writing vague lines like "villages got more power" without naming the 1992 mandates (regular elections, 1/3rd women quota, State Election Commission).',
      'Confusing 33% women reservation (1992 local tier) with 50% or confusing State Election Commission with ECI.',
    ],
    howToDecodeQuestion:
      'Treat "steps taken by Constitutional Amendment" as a checklist of legal clauses—every bullet needs a concrete institutional noun.',
  },
  'mock-c28': {
    commandFocus: 'Analytical Comparison (UNDP HDI vs World Bank PCI)',
    markSplitFormula: '3 Marks = Limitation of Income (1–2M) + Health & Education Criteria in HDI (1–2M)',
    keyAspectsToUnderstand:
      'Contrast World Bank’s single indicator (Per Capita Income, which hides inequality and ignores public facilities/pollution) against UNDP’s multi-dimensional HDI (Income + Health/Life Expectancy + Education/Schooling).',
    commonMistakes: [
      'Explaining what Per Capita Income means mathematically without pointing out *why* it is inadequate (hides inequality & non-material goods).',
      'Omitting Life Expectancy or Literacy/Mean Years of Schooling when naming UNDP HDI components.',
    ],
    howToDecodeQuestion:
      'Notice the comparative anchor "more meaningful than X"—dedicate at least one bullet to X’s flaw and two bullets to HDI’s broader indicators.',
  },
  'mock-c29': {
    commandFocus: 'Problem-Solving / Rural Employment Generation',
    markSplitFormula: '3 Marks = Irrigation/Multi-cropping (1M) + Storage/Transport/Credit (1M) + Local Agro-Industries & Services (1M)',
    keyAspectsToUnderstand:
      'Covers NCERT’s practical disguised-unemployment remedies: minor irrigation (dams/canals), feeder roads & cold storage, cheap bank credit, dal mills/honey centres, schools & health centres.',
    commonMistakes: [
      'Writing ONLY "MGNREGA 2005" across three sentences instead of covering agricultural infrastructure, credit, and rural non-farm services.',
    ],
    howToDecodeQuestion:
      'Spread your 3 points across 3 spheres: (1) On-farm productivity (irrigation), (2) Market/credit linkage, and (3) Rural agro-industries & social infrastructure.',
  },
  'mock-d30': {
    commandFocus: 'Sequential Process (5M) OR Historical Impact',
    markSplitFormula: '5 Marks = 5 sequential steps/impacts (1M per distinct point)',
    keyAspectsToUnderstand:
      'Option I: 1848 Frankfurt failure → Prussian leadership → Bismarck (army & bureaucracy) → 3 wars over 7 years (Austria, Denmark, France) → Jan 1871 Versailles Kaiser William I + modernisation. Option II: Cheap books & hearing/reading public → religious debate → Martin Luther (1517, 95 Theses) → Protestant Reformation → German New Testament (5,000 copies).',
    commonMistakes: [
      'In Option I, attributing German unification to Garibaldi or Mazzini (Italian unification!) or omitting Bismarck’s 3 wars & Jan 1871 Versailles proclamation.',
      'In Option II, focusing only on Gutenberg’s printing press invention (~1448) and ignoring the 16th-century Print Revolution & Martin Luther’s Reformation asked in the prompt.',
    ],
    howToDecodeQuestion:
      'Check the year range ("between 1866 and 1871" or "16th-century Protestant Reformation") and write 5 chronological bullets with bold headings.',
  },
  'mock-d31': {
    commandFocus: 'Dual-Part Need + Energy Shift (5M) OR 5 Agro-Reforms',
    markSplitFormula: '5 Marks = 2–3M Mineral Conservation Necessity + 2–3M Renewable Shift · OR: 5 named Institutional/Tech Reforms',
    keyAspectsToUnderstand:
      'Option I requires BOTH why minerals deplete/pollute (finite 1% crust, rising extraction cost) AND how India can shift to solar/wind/biogas/geothermal + recycling. Option II spans Land Reforms (zamindari abolition), Green & White Revolutions, Crop Insurance, KCC/MSP/Grameen Banks.',
    commonMistakes: [
      'Writing all 5 points purely on saving electricity at home instead of mineral conservation (finite nature, deep-mining cost, recycling scrap) + named non-conventional sources.',
      'In Option II, writing only Green Revolution without mentioning institutional reforms like consolidation of holdings, MSP, or KCC.',
    ],
    howToDecodeQuestion:
      'Split dual prompts ("conserve X AND shift toward Y") 3+2 so the examiner awards full marks across both halves.',
  },
  'mock-d32': {
    commandFocus: 'Challenges + Reforms (Dual-Part 5M) OR Dignity Justification',
    markSplitFormula: '5 Marks = Challenges (3M) + Reforms (2M) · OR: 5 Arguments on Individual Dignity & Freedom',
    keyAspectsToUnderstand:
      'Option I demands BOTH the 4 NCERT challenges (internal democracy, dynastic succession, money/muscle power, lack of choice) AND implemented/suggested reforms (Anti-Defection, SC Affidavit, ECI tax order, 1/3rd tickets for women). Option II requires women’s equality, caste claims, and citizen transformation.',
    commonMistakes: [
      'Listing 4–5 challenges and running out of time before adding reforms—automatically capping your score at 3/5!',
      'Confusing Anti-Defection Law with Election Commission income-tax filing rules.',
    ],
    howToDecodeQuestion:
      'Look for two action verbs joined by "and" ("Describe challenges AND suggest reforms")—create two explicit subheadings in your answer sheet.',
  },
  'mock-d33': {
    commandFocus: 'Contrast Formal vs Informal + Why Rural Expansion Needed (5M) OR SHGs',
    markSplitFormula: '5 Marks = 3 Contrast Points (RBI, Interest, Collateral) + 2 Rural Necessity Points · OR: 5 SHG Features (15–20 women, low interest, collateral-free group loan, social empowerment)',
    keyAspectsToUnderstand:
      'Option I tests RBI supervision, interest/debt-trap gap, rich (85%) vs poor informal dependence, and why cheap formal credit raises rural incomes. Option II covers SHG structure (15–20 members, ₹25–₹100 pooling, collateral-free bank linkage after 1–2 years, social platform).',
    commonMistakes: [
      'Explaining formal vs informal banks well but completely skipping the second part ("why formal credit needs to expand rapidly in rural areas").',
      'Missing key SHG specifics: 15–20 women members, collateral-free loan in group’s name after 1–2 years, and social forum role.',
    ],
    howToDecodeQuestion:
      'Count the two clauses in Q33 Option I: allocate points 1–3 to Formal vs Informal contrast, and points 4–5 explicitly to "Why Rural Expansion is Urgent".',
  },
  'mock-e34': {
    commandFocus: 'Source-Based Comprehension + Contextual Recall (4M = 1+1+2)',
    markSplitFormula: '34.1 (1M from source) · 34.2 (1M from source) · 34.3 (2M NCERT recall: 2 movements + causes)',
    keyAspectsToUnderstand:
      '34.1 & 34.2 test close reading of Gandhi’s soul-force/conscience argument; 34.3 moves OUTSIDE the passage to recall Champaran (1917 indigo), Kheda (1917 crop failure/plague), or Ahmedabad (1918 mill workers).',
    commonMistakes: [
      'Writing vague quotes for 34.3 instead of naming two exact 1917–18 Satyagrahas and stating the specific peasant/worker cause of each.',
    ],
    howToDecodeQuestion:
      'In CBSE Case Studies, sub-parts .1 & .2 come straight from the passage, while the 2-mark .3 sub-question almost always requires extra NCERT factual knowledge.',
  },
  'mock-e35': {
    commandFocus: 'Passages on Dams + Mandatory Outside Fact Recall (4M = 1+1+2)',
    markSplitFormula: '35.1 (1M Nehru rationale) · 35.2 (1M Social movement) · 35.3 (1M Ecological drawbacks + 1M Tamil Nadu)',
    keyAspectsToUnderstand:
      '35.1 asks why dams were "Temples of Modern India" (integrating agriculture/village economy with industry); 35.2 seeks Narmada Bachao / Tehri Andolan; 35.3 needs BOTH ecological drawbacks from the excerpt AND naming Tamil Nadu.',
    commonMistakes: [
      'Forgetting the final sub-clause in 35.3 ("state which Indian state made rooftop rainwater harvesting compulsory = Tamil Nadu").',
      'Misspelling Rajasthan or Meghalaya instead of Tamil Nadu for compulsory rooftop rainwater harvesting.',
    ],
    howToDecodeQuestion:
      'Always split a 2-mark Case sub-question (.3) into two numbered mini-answers `(a)` and `(b)` so neither part is forgotten.',
  },
  'mock-e36': {
    commandFocus: 'Case Scenario Identification + Legal Fact Recall (4M = 1+1+2)',
    markSplitFormula: '36.1 (1M Disguised unemployment) · 36.2 (1M Primary Sector) · 36.3 (2M MGNREGA 2005: 100 days + unemployment allowance)',
    keyAspectsToUnderstand:
      'Identifies disguised unemployment/underemployment from Laxmi’s 5-person 2-hectare plot, links it to Primary/Agriculture, and tests the two statutory guarantees under MGNREGA 2005.',
    commonMistakes: [
      'Writing "seasonal unemployment" instead of "disguised unemployment / underemployment" when 2 excess workers don’t change yield.',
      'Remembering "100 days of employment" under MGNREGA 2005 but omitting the mandatory "unemployment allowance" fallback clause.',
    ],
    howToDecodeQuestion:
      'Watch for "how does MGNREGA address ... when government cannot provide work"—that triggers the exact "unemployment allowance" keyword worth 1 full mark.',
  },
};

const STOP_WORDS = new Set([
  'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did',
  'a', 'an', 'and', 'or', 'but', 'if', 'then', 'than', 'that', 'this', 'these', 'those', 'such', 'as',
  'in', 'on', 'at', 'by', 'for', 'with', 'from', 'to', 'of', 'into', 'onto', 'over', 'under', 'across',
  'between', 'among', 'within', 'without', 'through', 'during', 'before', 'after', 'about', 'against',
  'who', 'whom', 'whose', 'which', 'what', 'where', 'when', 'why', 'how', 'all', 'each', 'every',
  'both', 'more', 'most', 'other', 'some', 'many', 'much', 'few', 'own', 'same', 'so', 'too', 'very',
  'can', 'could', 'would', 'should', 'will', 'may', 'might', 'must', 'not', 'only', 'also', 'often',
  'well', 'far', 'back', 'even', 'still', 'just', 'like', 'rather', 'instead', 'because', 'while',
  'whereas', 'although', 'however', 'therefore', 'thus', 'made', 'make', 'makes', 'used', 'using',
  'use', 'takes', 'take', 'took', 'taken', 'placed', 'strong', 'emphasis', 'become', 'became', 'led',
  'ensure', 'ensures', 'ensured', 'new', 'process', 'system', 'people', 'indian', 'india', 'country',
  'state', 'states', 'government', 'governments', 'areas', 'area', 'power', 'powers', 'poor', 'rich',
]);

// Domain-specific equivalent concept clusters to recognise paraphrased student answers fairly
const SYNONYM_CLUSTERS: Record<string, string[]> = {
  noodles: ['noodle', 'spaghetti', 'pasta', 'china', 'chinese', 'arab', 'sicily'],
  americas: ['america', 'americas', 'columbus', 'christopher', 'potato', 'potatoes', 'soya', 'maize', 'tomatoes', 'tomato', 'chillies', 'chilli', 'sweet'],
  mining: ['mine', 'mining', 'quarry', 'quarrying', 'overburden', 'scars', 'jharkhand', 'chhattisgarh', 'odisha', 'madhya pradesh'],
  irrigation: ['over-irrigation', 'overirrigation', 'irrigation', 'waterlogging', 'salinity', 'alkalinity', 'punjab', 'haryana', 'uttar pradesh'],
  contour: ['contour', 'ploughing', 'plowing', 'slope', 'slopes', 'decelerate', 'water flow'],
  terrace: ['terrace', 'terracing', 'steps', 'step farming', 'himalaya', 'himalayas', 'erosion'],
  horizontal: ['horizontal', 'legislature', 'executive', 'judiciary', 'judges', 'parliament', 'supreme court', 'checks', 'balances', 'same level'],
  vertical: ['vertical', 'union', 'central', 'state', 'local', 'panchayat', 'panchayats', 'municipality', 'municipalities', 'tiers', 'different levels'],
  containers: ['container', 'containers', 'standardised', 'handling', 'port', 'ports', 'ships', 'railways', 'trucks'],
  transport: ['air', 'shipping', 'freight', 'faster', 'quicker', 'delivery', 'cost', 'costs', 'distances'],
  khadi: ['khadi', 'handspun', 'expensive', 'costly', 'mill', 'mills', 'british cloth', 'foreign cloth'],
  institutions: ['school', 'schools', 'college', 'colleges', 'court', 'courts', 'lawyer', 'lawyers', 'student', 'students', 'teacher', 'teachers', 'alternative'],
  cdm: ['break', 'breaking', 'violate', 'salt', 'forest law', 'disobey', 'non-cooperation', 'women', 'picket', 'liquor', 'muslim', 'khilafat'],
  sucrose: ['sucrose', 'sugar content', 'sweetness', 'juice', 'higher'],
  crushing: ['crushing', 'season', 'cooler', 'cool', 'climate', 'coastal', 'drying'],
  cooperative: ['cooperative', 'cooperatives', 'maharashtra', 'southern', 'western'],
  elections: ['regular', 'mandatory', 'compulsory', 'constitutional', 'elections', 'local bodies'],
  reservation: ['reserved', 'reservation', 'sc', 'st', 'obc', 'scheduled', 'women', 'one-third', '33'],
  sec: ['state election commission', 'commission', 'revenue', 'share'],
  inequality: ['disparity', 'disparities', 'inequality', 'unequal', 'hides', 'distribution', 'average'],
  collective: ['pollution', 'disease', 'diseases', 'peace', 'security', 'environment', 'money cannot buy', 'public facilities'],
  hdi: ['undp', 'hdi', 'human development', 'life expectancy', 'health', 'literacy', 'education', 'schooling'],
  multicrop: ['canal', 'canals', 'well', 'wells', 'check dam', 'irrigation', 'two crops', 'three crops'],
  agro: ['storage', 'cold storage', 'transport', 'credit', 'loan', 'dal mill', 'honey', 'tourism', 'health centres'],
  frankfurt: ['1848', 'frankfurt', 'parliament', 'middle class', 'liberal', 'prussia', 'prussian'],
  bismarck: ['bismarck', 'otto', 'army', 'bureaucracy', 'architect'],
  wars: ['seven years', '7 years', 'three wars', '3 wars', 'austria', 'denmark', 'france'],
  versailles: ['1871', 'january', 'william', 'kaiser', 'versailles', 'hall of mirrors', 'emperor'],
  modernise: ['currency', 'banking', 'legal', 'judicial', 'modernising', 'modernizing'],
  luther: ['1517', 'martin luther', 'luther', 'ninety-five', 'theses', 'catholic', 'protestant', 'reformation', 'new testament', '5000', '5,000'],
  finite: ['1%', 'crust', 'millions of years', 'finite', 'non-renewable', 'exhaustible', 'deplete', 'pollution', 'warming'],
  renewable: ['solar', 'wind', 'biogas', 'tidal', 'geothermal', 'non-conventional', 'manikaran', 'puga', 'recycle', 'recycling', 'scrap'],
  landreform: ['zamindari', 'consolidation', 'collectivisation', 'first five-year', 'land reform'],
  greenrev: ['green revolution', 'hyv', 'high yielding', 'fertiliser', 'fertilizer', 'white revolution', 'operation flood', 'dairy'],
  kcc: ['kcc', 'kisan credit', 'msp', 'minimum support price', 'crop insurance', 'grameen', 'pais', 'weather'],
  partyChallenge: ['internal democracy', 'dynastic', 'family', 'money', 'muscle', 'criminal', 'meaningful choice', 'ideological'],
  partyReform: ['anti-defection', 'defection', 'affidavit', 'supreme court', 'property', 'eci', 'tax', 'one-third', 'women tickets'],
  dignity: ['women', 'caste', 'castes', 'disadvantaged', 'respect', 'freedom', 'equal', 'citizen', 'subjects', 'hierarchy'],
  formal: ['rbi', 'reserve bank', 'supervise', 'supervises', 'low interest', 'exorbitant', 'debt trap', 'debt-trap', 'collateral', '85%', 'moneylender', 'moneylenders'],
  shg: ['15-20', '15', '20', 'women', 'savings', 'group', 'collateral', 'bank loan', 'peer', 'repayment', 'domestic violence', 'nutrition'],
  satyagraha: ['soul', 'soul-force', 'truth', 'non-violence', 'ahimsa', 'conscience', 'persuade', 'oppressor', 'champaran', 'indigo', 'kheda', 'plague', 'ahmedabad', 'cotton mill'],
  dams: ['nehru', 'temple', 'temples', 'agriculture', 'industrialisation', 'narmada', 'tehri', 'sediment', 'sedimentation', 'aquatic', 'fragmentation', 'tamil nadu'],
  unemp: ['disguised', 'underemployment', 'hidden', 'primary', 'agriculture', 'mgnrega', 'nrega', '2005', '100 days', 'allowance'],
};

function normaliseText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[–—/]/g, ' ')
    .replace(/[^a-z0-9%\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractKeyTokens(pointText: string): string[] {
  const clean = normaliseText(pointText);
  const words = clean.split(' ').filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
  return Array.from(new Set(words));
}

function tokenMatchesStudent(token: string, studentNorm: string, studentWords: Set<string>): boolean {
  if (studentWords.has(token)) return true;
  if (token.length >= 4 && studentNorm.includes(token)) return true;

  // Stem prefix comparison (e.g. "educat..." / "democr...")
  if (token.length >= 5) {
    const stem = token.slice(0, Math.min(token.length - 1, 6));
    for (const w of studentWords) {
      if (w.startsWith(stem)) return true;
    }
  }

  // Check synonym clusters containing this token
  for (const cluster of Object.values(SYNONYM_CLUSTERS)) {
    const belongs = cluster.some((syn) => token === syn || (syn.length >= 4 && token.includes(syn)));
    if (belongs) {
      if (
        cluster.some(
          (syn) =>
            studentWords.has(syn) ||
            (syn.length >= 4 && studentNorm.includes(syn))
        )
      ) {
        return true;
      }
    }
  }

  return false;
}

function evaluateSingleValuePoint(
  pointText: string,
  studentNorm: string,
  studentWords: Set<string>
): ValuePointEvaluation {
  const keyTokens = extractKeyTokens(pointText);
  if (keyTokens.length === 0) {
    return { pointText, status: 'missing', matchedTerms: [], missingTerms: [] };
  }

  const matchedTerms: string[] = [];
  const missingTerms: string[] = [];

  for (const tok of keyTokens) {
    if (tokenMatchesStudent(tok, studentNorm, studentWords)) {
      matchedTerms.push(tok);
    } else {
      missingTerms.push(tok);
    }
  }

  const ratio = matchedTerms.length / keyTokens.length;
  let status: ValuePointEvaluation['status'] = 'missing';
  if (matchedTerms.length >= 3 || (matchedTerms.length >= 2 && ratio >= 0.25) || ratio >= 0.4) {
    status = 'matched';
  } else if (matchedTerms.length >= 1) {
    status = 'partial';
  }

  return {
    pointText,
    status,
    matchedTerms: matchedTerms.slice(0, 6),
    missingTerms: missingTerms.slice(0, 5),
  };
}

function roundHalfMark(val: number, maxMarks: number): number {
  const clamped = Math.max(0, Math.min(maxMarks, val));
  return Math.round(clamped * 2) / 2;
}

function countWords(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

export function evaluateSubjectiveQuestion(
  q: SubjectiveMockQuestion,
  draftText: string,
  choice: 'main' | 'or' = 'main'
): SubjectiveQuestionEvaluation {
  const usedOrOption = choice === 'or' && Boolean(q.orQuestion);
  const questionText = usedOrOption ? q.orQuestion! : q.question;
  const markingPoints =
    usedOrOption && q.orMarkingPoints ? q.orMarkingPoints : q.markingPoints;

  const trimmed = (draftText || '').trim();
  const attempted = trimmed.length > 0;
  const wordCount = countWords(trimmed);
  const expectedWordMin = q.marks === 2 ? 20 : q.marks === 3 ? 35 : 65;

  if (!attempted) {
    return {
      qId: q.id,
      qNumber: q.qNumber,
      section: q.section,
      subject: q.subject,
      chapterRef: q.chapterRef,
      questionText,
      usedOrOption,
      attempted: false,
      wordCount: 0,
      expectedWordMin,
      maxMarks: q.marks,
      awardedMarks: 0,
      pointsEvaluated: markingPoints.map((pt) => ({
        pointText: pt,
        status: 'missing',
        matchedTerms: [],
        missingTerms: extractKeyTokens(pt).slice(0, 4),
      })),
      feedbackNotes: ['No written response submitted for this question.'],
      mistakesIdentified: ['Skipped question (0/' + q.marks + ' marks lost).'],
      improvementTip: `Draft ${q.marks} numbered CBSE value points covering: ${markingPoints[0]}`,
    };
  }

  const studentNorm = normaliseText(trimmed);
  const studentWords = new Set(studentNorm.split(' ').filter(Boolean));

  const pointsEvaluated = markingPoints.map((pt) =>
    evaluateSingleValuePoint(pt, studentNorm, studentWords)
  );

  // Raw score based on matched/partial marking points
  const pointWeight = q.marks / Math.max(1, markingPoints.length);
  let rawMarks = 0;
  for (const p of pointsEvaluated) {
    if (p.status === 'matched') rawMarks += pointWeight;
    else if (p.status === 'partial') rawMarks += pointWeight * 0.5;
  }

  const feedbackNotes: string[] = [];
  const mistakesIdentified: string[] = [];

  // Enforce substance & depth check so ultra-short fragmentary answers don't receive full marks
  if (wordCount < Math.max(8, Math.floor(expectedWordMin * 0.45)) && rawMarks > q.marks * 0.5) {
    rawMarks = q.marks * 0.5;
    mistakesIdentified.push(
      `Answer is too brief (${wordCount} words vs CBSE expectation ~${expectedWordMin}+ words); examiners cut marks for undeveloped bullets.`
    );
  } else if (wordCount < expectedWordMin && rawMarks === q.marks) {
    rawMarks = Math.max(0.5, q.marks - 0.5);
    feedbackNotes.push(
      `Key terms present, though expanding slightly (${wordCount} words) toward ${q.wordLimit} secures full ${q.marks}/${q.marks} marks.`
    );
  }

  const matchedCount = pointsEvaluated.filter((p) => p.status === 'matched').length;
  const partialCount = pointsEvaluated.filter((p) => p.status === 'partial').length;
  const missingPoints = pointsEvaluated.filter((p) => p.status === 'missing');

  if (matchedCount === 0 && partialCount === 0) {
    mistakesIdentified.push(
      'Written response missed core NCERT terminology and key marking-scheme concepts required for credit.'
    );
  } else if (missingPoints.length > 0) {
    mistakesIdentified.push(
      `Missed ${missingPoints.length} of ${markingPoints.length} official CBSE value point(s): "${missingPoints[0].pointText.slice(0, 95)}..."`
    );
  }

  if (matchedCount === markingPoints.length && mistakesIdentified.length === 0) {
    feedbackNotes.push('Strong point-wise alignment with the official CBSE Value Points.');
  }

  const awardedMarks = roundHalfMark(rawMarks, q.marks);
  const improvementTip =
    missingPoints.length > 0
      ? `Add missing point(s): ${missingPoints
          .slice(0, 2)
          .map((m) => m.missingTerms.slice(0, 3).join('/'))
          .join('; ')} in clear numbered bullets.`
      : 'Keep responses crisp, numbered, and underline key NCERT terms for instant examiner visibility.';

  return {
    qId: q.id,
    qNumber: q.qNumber,
    section: q.section,
    subject: q.subject,
    chapterRef: q.chapterRef,
    questionText,
    usedOrOption,
    attempted: true,
    wordCount,
    expectedWordMin,
    maxMarks: q.marks,
    awardedMarks,
    pointsEvaluated,
    feedbackNotes,
    mistakesIdentified,
    improvementTip,
  };
}

export function evaluateCaseQuestion(
  cs: CaseStudyMockQuestion,
  caseDrafts: Record<string, string>
): CaseQuestionEvaluation {
  const subEvaluations: CaseSubEvaluation[] = cs.subQuestions.map((sub) => {
    const draft = (caseDrafts[sub.label] || '').trim();
    const attempted = draft.length > 0;
    if (!attempted) {
      return {
        label: sub.label,
        question: sub.question,
        marks: sub.marks,
        awardedMarks: 0,
        attempted: false,
        expectedAnswer: sub.answer,
        matchedTerms: [],
        missingTerms: extractKeyTokens(sub.answer).slice(0, 5),
      };
    }

    const studentNorm = normaliseText(draft);
    const studentWords = new Set(studentNorm.split(' ').filter(Boolean));
    const evalPt = evaluateSingleValuePoint(sub.answer, studentNorm, studentWords);

    let awarded = 0;
    if (evalPt.status === 'matched') {
      // For 2-mark case sub-questions, require at least 2 distinct matched terms or 8+ words for full 2/2
      if (sub.marks === 2 && evalPt.matchedTerms.length < 2 && countWords(draft) < 8) {
        awarded = 1;
      } else {
        awarded = sub.marks;
      }
    } else if (evalPt.status === 'partial') {
      awarded = sub.marks === 2 ? 1 : 0.5;
    }

    return {
      label: sub.label,
      question: sub.question,
      marks: sub.marks,
      awardedMarks: awarded,
      attempted: true,
      expectedAnswer: sub.answer,
      matchedTerms: evalPt.matchedTerms,
      missingTerms: evalPt.missingTerms,
    };
  });

  const anyAttempted = subEvaluations.some((s) => s.attempted);
  const totalAwarded = subEvaluations.reduce((sum, s) => sum + s.awardedMarks, 0);
  const missedSubs = subEvaluations.filter((s) => s.awardedMarks < s.marks);

  const mistakesIdentified: string[] = [];
  const feedbackNotes: string[] = [];

  if (!anyAttempted) {
    mistakesIdentified.push(`Unattempted case study Q${cs.qNumber} (0/4 marks).`);
  } else {
    missedSubs.forEach((s) => {
      if (!s.attempted) {
        mistakesIdentified.push(`Sub-question ${s.label} (${s.marks}M) was left blank.`);
      } else if (s.awardedMarks === 0) {
        mistakesIdentified.push(
          `Sub-question ${s.label} missed core key phrase (${s.missingTerms.slice(0, 3).join(', ')}).`
        );
      } else {
        mistakesIdentified.push(
          `Sub-question ${s.label} got partial credit (${s.awardedMarks}/${s.marks}); missed secondary clause (${s.missingTerms.slice(0, 2).join(', ')}).`
        );
      }
    });
  }

  if (totalAwarded === 4) {
    feedbackNotes.push('All three case sub-questions answered accurately against CBSE marking scheme.');
  }

  const improvementTip =
    missedSubs.length > 0
      ? `Review sub-part ${missedSubs.map((s) => s.label).join(', ')} — verify whether it requires passage evidence (.1/.2) or outside NCERT recall (.3).`
      : 'Excellent comprehension and accurate NCERT recall on the 2-mark sub-part.';

  return {
    qId: cs.id,
    qNumber: cs.qNumber,
    subject: cs.subject,
    chapterRef: cs.chapterRef,
    title: cs.title,
    attempted: anyAttempted,
    maxMarks: 4,
    awardedMarks: totalAwarded,
    subEvaluations,
    feedbackNotes,
    mistakesIdentified,
    improvementTip,
  };
}

function getCbseGrade(pct: number): string {
  if (pct >= 91) return 'A1 (Distinction · Board Topper Tier)';
  if (pct >= 81) return 'A2 (Strong Commendation)';
  if (pct >= 71) return 'B1 (Solid First Class)';
  if (pct >= 61) return 'B2 (Above Average · Needs Value-Point Polish)';
  if (pct >= 51) return 'C1 (Developing · Focus on 3M/5M Gaps)';
  if (pct >= 41) return 'C2 (Borderline Pass · Urgent Revision Needed)';
  if (pct >= 33) return 'D (Minimum Pass Tier)';
  return 'E (Requires Immediate Full-Syllabus Practice)';
}

export function evaluateFullMockPaper(params: {
  secAAnswers: Record<string, number>;
  draftAnswers: Record<string, string>;
  orChoice: Record<string, 'main' | 'or'>;
  caseDrafts: Record<string, string>;
  secFAnswers: Record<string, number>;
}): FullMockEvaluationReport {
  const { secAAnswers, draftAnswers, orChoice, caseDrafts, secFAnswers } = params;

  // Discipline accumulators (each of 4 disciplines totals 20M in CBSE blueprint)
  const subjScores: Record<SubjectName, { awarded: number; max: number }> = {
    History: { awarded: 0, max: 0 },
    Geography: { awarded: 0, max: 0 },
    'Political Science': { awarded: 0, max: 0 },
    Economics: { awarded: 0, max: 0 },
  };

  // Section A
  let secAAwarded = 0;
  let secAAttempted = 0;
  const mcqWrongList: FullMockEvaluationReport['mcqWrongList'] = [];

  for (const item of MOCK_SECTION_A) {
    subjScores[item.subject].max += 1;
    const chosen = secAAnswers[item.mcq.id];
    if (chosen !== undefined) {
      secAAttempted += 1;
      if (chosen === item.mcq.correctIndex) {
        secAAwarded += 1;
        subjScores[item.subject].awarded += 1;
      } else {
        mcqWrongList.push({
          qNumber: item.qNumber,
          subject: item.subject,
          question: item.mcq.question,
          chosenText: item.mcq.options[chosen] ?? 'Unknown',
          correctText: item.mcq.options[item.mcq.correctIndex],
          explanation: item.mcq.explanation,
        });
      }
    }
  }
  const mcqUnattemptedCount = MOCK_SECTION_A.length - secAAttempted;

  // Sections B, C, D
  const subjectiveEvaluations: Record<string, SubjectiveQuestionEvaluation> = {};

  const processSubjectiveGroup = (list: SubjectiveMockQuestion[]) => {
    let awarded = 0;
    let max = 0;
    let attempted = 0;
    for (const q of list) {
      const ev = evaluateSubjectiveQuestion(q, draftAnswers[q.id] || '', orChoice[q.id] || 'main');
      subjectiveEvaluations[q.id] = ev;
      awarded += ev.awardedMarks;
      max += q.marks;
      if (ev.attempted) attempted += 1;
      subjScores[q.subject].max += q.marks;
      subjScores[q.subject].awarded += ev.awardedMarks;
    }
    return { awarded, max, attempted };
  };

  const secBRes = processSubjectiveGroup(MOCK_SECTION_B);
  const secCRes = processSubjectiveGroup(MOCK_SECTION_C);
  const secDRes = processSubjectiveGroup(MOCK_SECTION_D);

  // Section E
  const caseEvaluations: Record<string, CaseQuestionEvaluation> = {};
  let secEAwarded = 0;
  let secEAttempted = 0;
  for (const cs of MOCK_SECTION_E) {
    const ev = evaluateCaseQuestion(cs, caseDrafts);
    caseEvaluations[cs.id] = ev;
    secEAwarded += ev.awardedMarks;
    if (ev.attempted) secEAttempted += 1;
    subjScores[cs.subject].max += 4;
    subjScores[cs.subject].awarded += ev.awardedMarks;
  }

  // Section F (Q37a History 2M + Q37b Geography 3M from any 3 of 4)
  const histMapPrompts = MOCK_SECTION_F.slice(0, 2);
  const geoMapPrompts = MOCK_SECTION_F.slice(2);
  const secFHistScore = histMapPrompts.filter((p) => secFAnswers[p.id] === p.correctIndex).length;
  const secFGeoRaw = geoMapPrompts.filter((p) => secFAnswers[p.id] === p.correctIndex).length;
  const secFGeoScore = Math.min(3, secFGeoRaw);
  const secFAwarded = secFHistScore + secFGeoScore;
  const secFAttempted =
    histMapPrompts.filter((p) => secFAnswers[p.id] !== undefined).length +
    Math.min(3, geoMapPrompts.filter((p) => secFAnswers[p.id] !== undefined).length);

  subjScores.History.max += 2;
  subjScores.History.awarded += secFHistScore;
  subjScores.Geography.max += 3;
  subjScores.Geography.awarded += secFGeoScore;

  const mapWrongOrSkipped: FullMockEvaluationReport['mapWrongOrSkipped'] = [];
  for (const p of MOCK_SECTION_F) {
    const ch = secFAnswers[p.id];
    if (ch === undefined) {
      mapWrongOrSkipped.push({
        code: p.code,
        part: p.part,
        clue: p.clue,
        status: 'skipped',
        correctAnswer: p.options[p.correctIndex],
        explanation: p.explanation,
      });
    } else if (ch !== p.correctIndex) {
      mapWrongOrSkipped.push({
        code: p.code,
        part: p.part,
        clue: p.clue,
        status: 'wrong',
        correctAnswer: p.options[p.correctIndex],
        explanation: p.explanation,
      });
    }
  }

  const sectionSummaries: SectionScoreSummary[] = [
    { section: 'A', label: 'MCQs (Q1–Q20)', awarded: secAAwarded, max: 20, attemptedQuestions: secAAttempted, totalQuestions: 20 },
    { section: 'B', label: 'Very Short (Q21–Q24)', awarded: secBRes.awarded, max: 8, attemptedQuestions: secBRes.attempted, totalQuestions: 4 },
    { section: 'C', label: 'Short Answer (Q25–Q29)', awarded: secCRes.awarded, max: 15, attemptedQuestions: secCRes.attempted, totalQuestions: 5 },
    { section: 'D', label: 'Long Answer (Q30–Q33)', awarded: secDRes.awarded, max: 20, attemptedQuestions: secDRes.attempted, totalQuestions: 4 },
    { section: 'E', label: 'Case Studies (Q34–Q36)', awarded: secEAwarded, max: 12, attemptedQuestions: secEAttempted, totalQuestions: 3 },
    { section: 'F', label: 'Map Skill (Q37)', awarded: secFAwarded, max: 5, attemptedQuestions: secFAttempted >= 5 ? 1 : 0, totalQuestions: 1 },
  ];

  const totalAwarded = roundHalfMark(
    secAAwarded + secBRes.awarded + secCRes.awarded + secDRes.awarded + secEAwarded + secFAwarded,
    80
  );
  const percentage = Math.round((totalAwarded / 80) * 100);
  const attemptedQuestionsCount =
    secAAttempted +
    secBRes.attempted +
    secCRes.attempted +
    secDRes.attempted +
    secEAttempted +
    (secFAttempted > 0 ? 1 : 0);

  const disciplineBreakdown: DisciplineBreakdown[] = (
    ['History', 'Geography', 'Political Science', 'Economics'] as SubjectName[]
  ).map((subject) => {
    const s = subjScores[subject];
    return {
      subject,
      awarded: roundHalfMark(s.awarded, s.max),
      max: s.max,
      percentage: s.max > 0 ? Math.round((s.awarded / s.max) * 100) : 0,
    };
  });

  // Synthesise Co-Information: Mistakes Made
  const mistakesSummary: FullMockEvaluationReport['mistakesSummary'] = [];

  if (mcqWrongList.length > 0) {
    mistakesSummary.push({
      title: `Lost ${mcqWrongList.length} mark(s) on Objective MCQs (${mcqWrongList.map((m) => `Q${m.qNumber}`).join(', ')})`,
      detail: `Incorrect NCERT fact/chronology/assertion reasoning in ${Array.from(
        new Set(mcqWrongList.map((m) => m.subject))
      ).join(', ')}.`,
      severity: mcqWrongList.length >= 4 ? 'high' : 'medium',
      sourceRef: 'Section A (MCQs)',
    });
  }

  Object.values(subjectiveEvaluations).forEach((ev) => {
    if (ev.attempted && ev.awardedMarks < ev.maxMarks) {
      mistakesSummary.push({
        title: `Q${ev.qNumber} (${ev.subject} · ${ev.awardedMarks}/${ev.maxMarks}M): Missing CBSE Value Points`,
        detail: ev.mistakesIdentified[0] || ev.improvementTip,
        severity: ev.maxMarks - ev.awardedMarks >= 2 ? 'high' : 'medium',
        sourceRef: `Section ${ev.section} · ${ev.chapterRef}`,
      });
    }
  });

  Object.values(caseEvaluations).forEach((ev) => {
    if (ev.attempted && ev.awardedMarks < ev.maxMarks) {
      mistakesSummary.push({
        title: `Q${ev.qNumber} Case Study (${ev.awardedMarks}/4M): Partial Sub-Question Precision`,
        detail: ev.mistakesIdentified[0] || ev.improvementTip,
        severity: ev.awardedMarks <= 2 ? 'high' : 'medium',
        sourceRef: `Section E · ${ev.chapterRef}`,
      });
    }
  });

  const writtenBriefCount = Object.values(subjectiveEvaluations).filter(
    (e) => e.attempted && e.wordCount < e.expectedWordMin
  ).length;
  if (writtenBriefCount > 0) {
    mistakesSummary.push({
      title: `Under-Developed Word Depth on ${writtenBriefCount} Written Answer(s)`,
      detail:
        'CBSE examiners award 1 mark per substantiated value point; answers noticeably shorter than 40 words (2M), 60 words (3M), or 120 words (5M) signal incomplete explanation.',
      severity: 'medium',
      sourceRef: 'Writing Technique',
    });
  }

  const unattemptedSubjCount = Object.values(subjectiveEvaluations).filter((e) => !e.attempted).length;
  if (unattemptedSubjCount > 0 || mcqUnattemptedCount > 0) {
    mistakesSummary.push({
      title: `${mcqUnattemptedCount + unattemptedSubjCount} Question(s) Left Unanswered`,
      detail: `Left ${mcqUnattemptedCount} Section A MCQs and ${unattemptedSubjCount} subjective questions (Sec B/C/D) blank—zero marks are awarded for blank responses even though there is no negative marking.`,
      severity: 'high',
      sourceRef: 'Paper Completion',
    });
  }

  // Synthesise Co-Information: What Students Can Improve
  const improvementActions: FullMockEvaluationReport['improvementActions'] = [];
  const secPotentialLost = [
    { name: 'Section D (5-Mark Long Answers)', lost: 20 - secDRes.awarded, tip: 'Structure every 5M answer into 5 numbered sub-headings with underlined NCERT terms (e.g. Bismarck, 1871, RBI, SHGs) and ensure dual-part prompts answer BOTH clauses.' },
    { name: 'Section C (3-Mark Short Answers)', lost: 15 - secCRes.awarded, tip: 'Target 3 distinct analytical/causal points (approx. 60 words) avoiding vague generalisations; check geographical/chronological scope like "in cities" (Q25).' },
    { name: 'Section A (1-Mark MCQs)', lost: 20 - secAAwarded, tip: 'Drills on Assertion-Reason logic, chronology chains (Q2), and NCERT boxes/tables (e.g. Permanent Forests, Bharat Mata) eliminate easy 1-mark leaks.' },
    { name: 'Section E (4-Mark Case Studies)', lost: 12 - secEAwarded, tip: 'Split the 2-mark .3 sub-part into two mini-bullets; verify exact outside NCERT facts (1917–18 Satyagrahas, Tamil Nadu rainwater law, MGNREGA unemployment allowance).' },
    { name: 'Section B (2-Mark Very Short)', lost: 8 - secBRes.awarded, tip: 'Always match paired requirements like "activity + affected state" (Q22) or "difference + Indian example" (Q23).' },
    { name: 'Section F (5-Mark Map Skill)', lost: 5 - secFAwarded, tip: 'Use Map Mastery Infinite Practice (∞) to lock down INC Calcutta (Sept 1920), Dandi, Hirakud, Narora, Jamshedpur, and Visakhapatnam.' },
  ]
    .filter((x) => x.lost > 0)
    .sort((a, b) => b.lost - a.lost);

  secPotentialLost.forEach((item, idx) => {
    improvementActions.push({
      priority: `Priority ${idx + 1}: ${item.name}`,
      action: item.tip,
      potentialGain: `+${roundHalfMark(item.lost, 20)} recoverable marks`,
    });
  });

  if (improvementActions.length === 0) {
    improvementActions.push({
      priority: 'Maintained 80/80 Target Pace',
      action: 'Practise all 3 downloadable Sample Papers under strict 180-minute exam-day timing to lock in speed and handwriting legibility.',
      potentialGain: 'Board Distinction Ready',
    });
  }

  // Synthesise Co-Information: Where Students Are Lagging
  const laggingAreas: FullMockEvaluationReport['laggingAreas'] = [];

  disciplineBreakdown.forEach((d) => {
    laggingAreas.push({
      area: `${d.subject} (${d.awarded}/${d.max})`,
      scoreLabel: `${d.percentage}%`,
      diagnosis:
        d.percentage < 45
          ? `Significant lag in ${d.subject}—re-revise Master Notes + 30-Sec Recap audio and solve chapter PYQs before next timed mock.`
          : d.percentage < 75
          ? `Moderate gap in ${d.subject}—tighten specific NCERT keywords and multi-part sub-question completion.`
          : `Strong command in ${d.subject}; polish edge-case competency nuances for full marks.`,
      status: d.percentage < 45 ? 'critical' : d.percentage < 75 ? 'needs-work' : 'strong',
    });
  });

  // Format-specific lag check
  const subjectiveTotalAwarded = secBRes.awarded + secCRes.awarded + secDRes.awarded;
  const subjectivePct = Math.round((subjectiveTotalAwarded / 43) * 100);
  laggingAreas.push({
    area: `Written Subjective Articulation — Sec B/C/D (${roundHalfMark(subjectiveTotalAwarded, 43)}/43)`,
    scoreLabel: `${subjectivePct}%`,
    diagnosis:
      subjectivePct < 50
        ? 'Students lag most in translating chapter memory into structured 3-point/5-point CBSE written value bullets within word limits.'
        : subjectivePct < 80
        ? 'Decent subjective coverage, though secondary clauses ("name the state", "give one example", "why rural expansion") drop half-marks.'
        : 'Excellent written structure aligning cleanly with CBSE marking schemes.',
    status: subjectivePct < 50 ? 'critical' : subjectivePct < 80 ? 'needs-work' : 'strong',
  });

  return {
    evaluatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    totalAwarded,
    totalMax: 80,
    percentage,
    cbseGrade: getCbseGrade(percentage),
    attemptedQuestionsCount,
    totalQuestionsCount: 37,
    sectionSummaries,
    disciplineBreakdown,
    subjectiveEvaluations,
    caseEvaluations,
    mcqWrongList,
    mcqUnattemptedCount,
    mapWrongOrSkipped,
    mistakesSummary,
    improvementActions,
    laggingAreas,
  };
}
