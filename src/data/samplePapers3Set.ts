import { SubjectName } from '../types/syllabus';

export type SamplePaperDiscipline = SubjectName;

export interface SampleMcqQuestion {
  qNumber: number;
  id: string;
  subject: SamplePaperDiscipline;
  chapterRef: string;
  questionType: 'Direct NCERT' | 'Assertion-Reason' | 'Statement / Match' | 'Data / Chronology' | 'Picture / Source Clue';
  question: string;
  assertion?: string;
  reason?: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface SampleSubjectiveQuestion {
  qNumber: number;
  id: string;
  subject: SamplePaperDiscipline;
  chapterRef: string;
  marks: 2 | 3 | 5;
  wordLimit: string;
  question: string;
  markingPoints: string[];
  orQuestion?: string;
  orMarkingPoints?: string[];
}

export interface SampleCaseSubQuestion {
  label: string;
  question: string;
  marks: 1 | 2;
  answer: string;
}

export interface SampleCaseQuestion {
  qNumber: number;
  id: string;
  subject: SamplePaperDiscipline;
  chapterRef: string;
  title: string;
  passage: string;
  subQuestions: SampleCaseSubQuestion[];
}

export interface SampleMapItemPrompt {
  code: string;
  part: 'History (Q9 · Identify)' | 'Geography (Q19 · Locate & Label — Any 3 of 4)';
  clue: string;
  targetItemId: string;
  options: [string, string, string, string];
  correctIndex: number;
  answerName: string;
  explanation: string;
}

export interface SamplePaperBundle {
  id: 'paper-1' | 'paper-2' | 'paper-3';
  paperNumber: 1 | 2 | 3;
  title: string;
  subtitle: string;
  focusTag: 'Foundation Practice' | 'Competency Practice' | 'Board Simulation';
  generalInstructions: string[];
  sectionAMcqsHistory: SampleMcqQuestion[]; // Q1-Q4 (4M)
  sectionASubjectiveHistory: SampleSubjectiveQuestion[]; // Q5(2M), Q6(3M), Q7(5M)
  sectionACaseHistory: SampleCaseQuestion; // Q8 (4M)
  sectionAMapHistory: SampleMapItemPrompt[]; // Q9 (2M: A & B)
  sectionBMcqsGeography: SampleMcqQuestion[]; // Q10-Q15 (6M)
  sectionBSubjectiveGeography: SampleSubjectiveQuestion[]; // Q16(2M), Q17(5M)
  sectionBCaseGeography: SampleCaseQuestion; // Q18 (4M)
  sectionBMapGeography: SampleMapItemPrompt[]; // Q19 (3M: any 3 of 4)
  sectionCMcqsPolSci: SampleMcqQuestion[]; // Q20-Q23 (4M)
  sectionCSubjectivePolSci: SampleSubjectiveQuestion[]; // Q24(2M), Q25(2M), Q26(3M), Q27(5M)
  sectionCCasePolSci: SampleCaseQuestion; // Q28 (4M)
  sectionDMcqsEconomics: SampleMcqQuestion[]; // Q29-Q34 (6M)
  sectionDSubjectiveEconomics: SampleSubjectiveQuestion[]; // Q35(3M), Q36(3M), Q37(3M), Q38(5M)
}

const STANDARD_INSTRUCTIONS = [
  'Original practice paper designed strictly on the CBSE Class X Social Science (Code 087) 2026–27 Blueprint (38 compulsory questions across 4 discipline sections: History, Geography, Political Science, Economics — 20 marks each, 80 marks total, 3 hours).',
  'MCQs (1M each): Q1–4 (History), Q10–15 (Geography), Q20–23 (Political Science), Q29–34 (Economics).',
  'Very Short Answer (2M, max 40 words): Q5, Q16, Q24, Q25. Short Answer (3M, max 60 words): Q6, Q26, Q35, Q36, Q37.',
  'Long Answer (5M, max 120 words, with internal OR choice): Q7, Q17, Q27, Q38. Case-Based (4M = 1+1+2): Q8, Q18, Q28.',
  'Map Skill-Based (5M total): Q9 (History 2M: Identify A & B) and Q19 (Geography 3M: Locate & label any three of four).',
];

export const SAMPLE_PAPERS_3_SET: SamplePaperBundle[] = [
  // =========================================================================
  // SAMPLE PAPER 1: FOUNDATION PRACTICE (CONCEPTUAL CLARITY)
  // =========================================================================
  {
    id: 'paper-1',
    paperNumber: 1,
    title: 'Sample Paper 1 — Foundation Practice',
    subtitle: 'Original 38-Question Paper · Core NCERT Conceptual Mastery (80 Marks)',
    focusTag: 'Foundation Practice',
    generalInstructions: STANDARD_INSTRUCTIONS,
    sectionAMcqsHistory: [
      {
        qNumber: 1,
        id: 'sp1-q1',
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        questionType: 'Direct NCERT',
        question:
          'Which treaty recognised Greece as an independent nation in 1832 after a prolonged struggle against the Ottoman Empire?',
        options: [
          'Treaty of Vienna',
          'Treaty of Versailles',
          'Treaty of Constantinople',
          'Treaty of Frankfurt',
        ],
        correctIndex: 2,
        explanation:
          'The Treaty of Constantinople of 1832 formally recognised Greece as an independent sovereign nation.',
      },
      {
        qNumber: 2,
        id: 'sp1-q2',
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        questionType: 'Statement / Match',
        question:
          'Match the following Indian freedom milestones with their correct years: (i) Kheda Satyagraha — 1917; (ii) Chauri Chaura incident — 1922; (iii) Gandhi-Irwin Pact — 1931. Which of these pairs are accurately matched?',
        options: [
          'Only (i) and (ii)',
          'Only (ii) and (iii)',
          'Only (i) and (iii)',
          '(i), (ii), and (iii)',
        ],
        correctIndex: 3,
        explanation:
          'All three milestone pairs are historically accurate according to NCERT Ch. 2.',
      },
      {
        qNumber: 3,
        id: 'sp1-q3',
        subject: 'History',
        chapterRef: 'Ch. 3 · Making of a Global World (1–1.3)',
        questionType: 'Direct NCERT',
        question:
          'Before European oceanic expansion in the 16th century, which vibrant network carried Chinese pottery, Indian spices, and precious metals across Asia, Europe, and North Africa?',
        options: [
          'The Trans-Siberian Rail Corridor',
          'The Silk Routes',
          'The Suez Canal Transit',
          'The Bretton Woods Exchange',
        ],
        correctIndex: 1,
        explanation:
          'Silk Routes connected Asia with Europe and northern Africa via land and sea long before the 15th century.',
      },
      {
        qNumber: 4,
        id: 'sp1-q4',
        subject: 'History',
        chapterRef: 'Ch. 5 · Print Culture',
        questionType: 'Direct NCERT',
        question:
          'Who authored the 19th-century Bengali autobiography "Amar Jiban" (1876), the first full-length autobiography published in the Bengali language?',
        options: [
          'Tarabai Shinde',
          'Begum Rokeya Sakhawat Hossein',
          'Rashsundari Debi',
          'Kailashbashini Debi',
        ],
        correctIndex: 2,
        explanation:
          'Rashsundari Debi learnt to read secretly in her kitchen and published "Amar Jiban" in 1876.',
      },
    ],
    sectionASubjectiveHistory: [
      {
        qNumber: 5,
        id: 'sp1-q5',
        subject: 'History',
        chapterRef: 'Ch. 3 · Global World (1–1.3)',
        marks: 2,
        wordLimit: 'Max 40 words',
        question:
          'How did biological germs such as smallpox prove more decisive than conventional weapons in the Spanish conquest of the Americas?',
        markingPoints: [
          'Indigenous Americans had lived in long isolation and lacked immunity against Old World diseases like smallpox carried by Spanish conquerors.',
          'Once introduced, smallpox spread deep into the continent ahead of Europeans, decimating whole communities and collapsing resistance.',
        ],
        orQuestion:
          'Why did the British colonial government pass the Vernacular Press Act in 1878?',
        orMarkingPoints: [
          'Modeled on Irish Press Laws, the Act gave the government sweeping rights to censor reports and editorials in vernacular newspapers turning increasingly nationalist after 1857.',
          'If a newspaper published seditious content after a warning, its press could be seized and printing machinery confiscated.',
        ],
      },
      {
        qNumber: 6,
        id: 'sp1-q6',
        subject: 'History',
        chapterRef: 'Ch. 5 · Print Culture',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'Explain any three ways in which the Print Revolution transformed the lives of ordinary readers in Europe during the 15th and 16th centuries.',
        markingPoints: [
          'Created a new reading public by reducing book production costs and expanding printed editions of ballads and folk tales.',
          'Blurred the boundary between oral and reading cultures—non-literate villagers listened to printed texts read aloud in taverns and gatherings.',
          'Stimulated religious debate and individual interpretation, notably enabling Martin Luther’s Ninety-Five Theses to ignite the Protestant Reformation.',
        ],
        orQuestion:
          'How did the First World War create a new economic and political situation in India?',
        orMarkingPoints: [
          'Massive rise in British defence expenditure financed by war loans, increased taxes, higher customs duties, and the introduction of income tax.',
          'Prices roughly doubled between 1913 and 1918, causing extreme hardship for common villagers and forced recruitment into the army.',
          'Crop failures (1918–19 and 1920–21) combined with an influenza epidemic caused acute food shortages and deep anti-colonial anger.',
        ],
      },
      {
        qNumber: 7,
        id: 'sp1-q7',
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        marks: 5,
        wordLimit: 'Max 120 words',
        question:
          'Describe the major decisions taken at the Congress of Vienna (1815) and explain why conservative regimes set up after 1815 were autocratic.',
        markingPoints: [
          'Hosted by Austrian Chancellor Duke Metternich, bringing together Britain, Russia, Prussia, and Austria to undo Napoleonic changes.',
          'The Bourbon dynasty was restored to power in France, and France lost territories annexed under Napoleon.',
          'A ring of buffer states—such as the Kingdom of the Netherlands (including Belgium) in the north and Piedmont gaining Genoa in the south—was built to prevent future French expansion.',
          'Prussia received new western territories and part of Saxony; Austria controlled northern Italy; Russia took part of Poland, while the 39-state German Confederation remained intact.',
          'These conservative regimes tolerated no criticism or dissent and imposed strict censorship over newspapers, books, plays, and songs reflecting ideas of liberty.',
        ],
        orQuestion:
          'Compare the Civil Disobedience Movement (1930) with the Non-Cooperation Movement (1921) in terms of goals, methods, and social participation.',
        orMarkingPoints: [
          'Goal: NCM sought Swaraj alongside Khilafat redressal; CDM aimed at Purna Swaraj (complete independence) declared at Lahore (1929).',
          'Method: NCM urged peaceful non-cooperation and boycott; CDM went further by actively breaking colonial laws (Salt Law, forest laws, non-payment of chowkidari tax).',
          'Rural & Business Support: Rich peasants (Patidars, Jats) joined CDM strongly against fixed revenue demands, and FICCI industrialists initially backed it.',
          'Women’s Participation: Thousands of women stepped out for the first time during CDM to manufacture salt and picket liquor shops.',
          'Limitations: Dalit and large sections of Muslim participation were comparatively restrained during CDM due to earlier political alienation.',
        ],
      },
    ],
    sectionACaseHistory: {
      qNumber: 8,
      id: 'sp1-q8',
      subject: 'History',
      chapterRef: 'Ch. 2 · Nationalism in India',
      title: 'The Sense of Collective Belonging Through Cultural Symbols',
      passage:
        'As India’s national movement spread across regions, unity required not only political agitation but also shared cultural symbols that could bind diverse communities together. In the early twentieth century, artists painted Bharat Mata as a serene, spiritual figure, while folklorists collected village ballads and legends to restore pride in an authentic past. Swadeshi flags featuring lotus flowers or the spinning wheel further gave citizens a concrete emblem of defiance to carry during processions.',
      subQuestions: [
        {
          label: '8.1',
          question: 'Who painted the famous earliest image of Bharat Mata as an ascetic figure in 1905?',
          marks: 1,
          answer: 'Abanindranath Tagore (initially Bankim Chandra Chattopadhyay wrote "Vande Mataram").',
        },
        {
          label: '8.2',
          question: 'Name the Madras folklorist who published the four-volume collection "The Folklore of Southern India".',
          marks: 1,
          answer: 'Natesa Sastri.',
        },
        {
          label: '8.3',
          question: 'Distinguish between the 1905 Swadeshi tricolour flag and Gandhiji’s 1921 Swaraj flag.',
          marks: 2,
          answer:
            'The 1905 Swadeshi flag (red, green, yellow) carried eight lotuses for eight British Indian provinces and a crescent moon; Gandhiji’s 1921 Swaraj flag (red, green, white) placed a spinning wheel (charkha) at the centre symbolising self-help.',
        },
      ],
    },
    sectionAMapHistory: [
      {
        code: 'A',
        part: 'History (Q9 · Identify)',
        clue: 'Identify the place where Mahatma Gandhi organised a Satyagraha in 1918 for cotton mill workers.',
        targetItemId: 'sat-ahmedabad',
        options: ['Kheda', 'Ahmedabad', 'Dandi', 'Champaran'],
        correctIndex: 1,
        answerName: 'Ahmedabad (Gujarat)',
        explanation: 'In 1918, Gandhiji went to Ahmedabad to organise a Satyagraha among cotton mill workers.',
      },
      {
        code: 'B',
        part: 'History (Q9 · Identify)',
        clue: 'Identify the city where the Indian National Congress session of December 1920 ratified the Non-Cooperation programme.',
        targetItemId: 'inc-nagpur',
        options: ['Calcutta', 'Madras', 'Nagpur', 'Amritsar'],
        correctIndex: 2,
        answerName: 'Nagpur (Maharashtra)',
        explanation: 'At the December 1920 Nagpur session, a compromise was reached and Non-Cooperation was adopted.',
      },
    ],
    sectionBMcqsGeography: [
      {
        qNumber: 10,
        id: 'sp1-q10',
        subject: 'Geography',
        chapterRef: 'Ch. 6 · Resources & Development',
        questionType: 'Direct NCERT',
        question:
          'Which soil develops deep cracks during hot weather—helping proper aeration—and becomes sticky when wet, making early ploughing essential after first showers?',
        options: ['Alluvial soil', 'Laterite soil', 'Black (Regur) soil', 'Arid soil'],
        correctIndex: 2,
        explanation:
          'Black/Regur soil is clayey, retains moisture deeply, and forms wide cracks during summer heat.',
      },
      {
        qNumber: 11,
        id: 'sp1-q11',
        subject: 'Geography',
        chapterRef: 'Ch. 7 · Forest & Wildlife',
        questionType: 'Direct NCERT',
        question:
          'Under the Joint Forest Management (JFM) programme started formally in 1988, which Indian state passed the first state-level resolution empowering village committees to protect degraded forests?',
        options: ['Madhya Pradesh', 'Odisha', 'Uttarakhand', 'Rajasthan'],
        correctIndex: 1,
        explanation:
          'Odisha passed the first formal Joint Forest Management (JFM) resolution in 1988.',
      },
      {
        qNumber: 12,
        id: 'sp1-q12',
        subject: 'Geography',
        chapterRef: 'Ch. 8 · Water Resources',
        questionType: 'Direct NCERT',
        question:
          'In the semi-arid towns of Bikaner, Phalodi, and Barmer in Rajasthan, what local name is given to pure rainwater stored inside underground tankas?',
        options: ['Khadins', 'Johads', 'Palar pani', 'Kuls'],
        correctIndex: 2,
        explanation:
          'Rainwater collected in underground tankas is locally revered as "palar pani", the purest natural water.',
      },
      {
        qNumber: 13,
        id: 'sp1-q13',
        subject: 'Geography',
        chapterRef: 'Ch. 9 · Agriculture',
        questionType: 'Assertion-Reason',
        question: 'Read the Assertion (A) and Reason (R) carefully and choose the correct option.',
        assertion: 'Pulses are mostly grown in rotation with other cereal crops across India.',
        reason:
          'All leguminous pulse crops except Arhar help restore soil fertility by fixing atmospheric nitrogen.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation:
          'Rotating pulses (except Tur/Arhar) replenishes nitrogen naturally in the soil.',
      },
      {
        qNumber: 14,
        id: 'sp1-q14',
        subject: 'Geography',
        chapterRef: 'Ch. 10 · Minerals & Energy',
        questionType: 'Direct NCERT',
        question:
          'Which mineral deposit in Odisha’s Koraput district (Panchpatmali deposits) provides the principal raw ore from which aluminium is extracted?',
        options: ['Magnetite', 'Bauxite', 'Mica', 'Limestone'],
        correctIndex: 1,
        explanation:
          'Panchpatmali deposits in Koraput (Odisha) are India’s most important bauxite reserves.',
      },
      {
        qNumber: 15,
        id: 'sp1-q15',
        subject: 'Geography',
        chapterRef: 'Ch. 11 · Manufacturing Industries',
        questionType: 'Direct NCERT',
        question:
          'Which industry is classified as a "basic or key industry" because all heavy, medium, and light engineering machines depend on its finished output?',
        options: [
          'Sugar industry',
          'Cotton textile industry',
          'Iron and steel industry',
          'Jute packaging industry',
        ],
        correctIndex: 2,
        explanation:
          'Iron and steel supplies machinery and structural steel to almost all other industries.',
      },
    ],
    sectionBSubjectiveGeography: [
      {
        qNumber: 16,
        id: 'sp1-q16',
        subject: 'Geography',
        chapterRef: 'Ch. 9 · Agriculture',
        marks: 2,
        wordLimit: 'Max 40 words',
        question:
          'Distinguish between Rabi and Kharif cropping seasons in India with one crop example for each.',
        markingPoints: [
          'Rabi: Sown in winter (Oct–Dec) and harvested in summer (Apr–June); examples include wheat, barley, peas, gram, and mustard.',
          'Kharif: Sown with the onset of monsoon (June–July) and harvested in Sept–Oct; examples include paddy (rice), maize, jowar, bajra, cotton, and jute.',
        ],
      },
      {
        qNumber: 17,
        id: 'sp1-q17',
        subject: 'Geography',
        chapterRef: 'Ch. 11 · Manufacturing Industries',
        marks: 5,
        wordLimit: 'Max 120 words',
        question:
          'Why is the manufacturing sector considered the backbone of economic development in India? Explain five key reasons.',
        markingPoints: [
          'Modernises agriculture by supplying tractors, pumps, fertilisers, and pesticides while reducing heavy rural dependence on farm income.',
          'Generates large-scale jobs in secondary and tertiary sectors, helping eradicate unemployment and poverty.',
          'Exports manufactured goods expand foreign trade and earn vital foreign exchange.',
          'Adds higher economic value by transforming cheap raw materials into finished consumer and capital goods.',
          'Regional industrial hubs in tribal and backward districts narrow regional disparities.',
        ],
        orQuestion:
          'Describe the geographical conditions required for the cultivation of Rice and Cotton in India, naming two leading producing states for each.',
        orMarkingPoints: [
          'Rice: Kharif crop requiring high temperature (above 25°C), high humidity, and annual rainfall above 100 cm (or assured canal/tubewell irrigation).',
          'Leading Rice States: West Bengal, Punjab, Uttar Pradesh, Bihar, coastal Odisha/Andhra Pradesh.',
          'Cotton: Kharif fibre crop requiring high temperature, light rainfall (or irrigation), 210 frost-free days, and bright sunshine for boll ripening.',
          'Cotton thrives in drier black cotton soil of the Deccan plateau and takes 6–8 months to mature.',
          'Leading Cotton States: Gujarat, Maharashtra, Telangana, Madhya Pradesh.',
        ],
      },
    ],
    sectionBCaseGeography: {
      qNumber: 18,
      id: 'sp1-q18',
      subject: 'Geography',
      chapterRef: 'Ch. 8 · Water Resources',
      title: 'Multi-Purpose Dams vs Ecological Sustainability',
      passage:
        'After Independence, mega-dams were hailed as engines that could unite agriculture with rapid industrialisation through irrigation and hydroelectricity. Yet over recent decades, river regulation has come under sharp scrutiny. Trapping water behind massive concrete walls alters natural river flow, traps fertile silt inside reservoirs, fragments aquatic migration routes, and triggers soil salinisation when farmers shift aggressively toward water-intensive commercial crops.',
      subQuestions: [
        {
          label: '18.1',
          question: 'Who famously called multi-purpose river dams the "Temples of Modern India"?',
          marks: 1,
          answer: 'Jawaharlal Nehru.',
        },
        {
          label: '18.2',
          question: 'Name one major social movement opposing displacement caused by a large dam on the Narmada river.',
          marks: 1,
          answer: 'Narmada Bachao Andolan (Sardar Sarovar Dam).',
        },
        {
          label: '18.3',
          question: 'Mention two ecological problems triggered by excessive reservoir sedimentation and damming.',
          marks: 2,
          answer:
            'Floodplains below the dam become deprived of fertile silt, worsening land degradation, and sediment accumulation inside reservoirs reduces water storage capacity while sometimes triggering floods or aquatic habitat loss.',
        },
      ],
    },
    sectionBMapGeography: [
      {
        code: 'i',
        part: 'Geography (Q19 · Locate & Label — Any 3 of 4)',
        clue: 'Locate and label the Bhakra Nangal multi-purpose dam on the Sutlej river.',
        targetItemId: 'dam-bhakra',
        options: ['Salal Dam', 'Bhakra Nangal Dam', 'Tehri Dam', 'Hirakud Dam'],
        correctIndex: 1,
        answerName: 'Bhakra Nangal Dam (Himachal Pradesh / Punjab)',
        explanation: 'Built across the Sutlej river creating the Gobind Sagar reservoir.',
      },
      {
        code: 'ii',
        part: 'Geography (Q19 · Locate & Label — Any 3 of 4)',
        clue: 'Locate and label the Kudremukh iron ore mines in Karnataka.',
        targetItemId: 'iron-kudremukh',
        options: ['Bailadila', 'Mayurbhanj', 'Kudremukh', 'Durg'],
        correctIndex: 2,
        answerName: 'Kudremukh (Karnataka)',
        explanation: 'Western Ghats Karnataka iron ore mine connected by slurry pipeline to New Mangalore port.',
      },
      {
        code: 'iii',
        part: 'Geography (Q19 · Locate & Label — Any 3 of 4)',
        clue: 'Locate and label the Bhilai integrated iron and steel plant in Chhattisgarh.',
        targetItemId: 'stl-bhilai',
        options: ['Durgapur', 'Bokaro', 'Bhilai', 'Salem'],
        correctIndex: 2,
        answerName: 'Bhilai (Chhattisgarh)',
        explanation: 'Public-sector steel plant in Chhattisgarh near Durg iron ore mines.',
      },
      {
        code: 'iv',
        part: 'Geography (Q19 · Locate & Label — Any 3 of 4)',
        clue: 'Locate and label India’s deepest landlocked and well-protected east-coast port (Visakhapatnam).',
        targetItemId: 'port-vizag',
        options: ['Paradip', 'Visakhapatnam', 'Chennai', 'Haldia'],
        correctIndex: 1,
        answerName: 'Visakhapatnam Port (Andhra Pradesh)',
        explanation: 'Deepest landlocked port on the Bay of Bengal coast exporting Bailadila iron ore.',
      },
    ],
    sectionCMcqsPolSci: [
      {
        qNumber: 20,
        id: 'sp1-q20',
        subject: 'Political Science',
        chapterRef: 'Ch. 13 · Power-sharing',
        questionType: 'Direct NCERT',
        question:
          'In Belgium’s unique constitutional arrangement, what special third-tier body was created to govern cultural, educational, and language-related matters for each linguistic group?',
        options: [
          'Zila Parishad',
          'Community Government',
          'Provincial Federal Senate',
          'Ethnic Minority Council',
        ],
        correctIndex: 1,
        explanation:
          'Belgium created a "Community Government" elected by people belonging to Dutch, French, or German language groups.',
      },
      {
        qNumber: 21,
        id: 'sp1-q21',
        subject: 'Political Science',
        chapterRef: 'Ch. 14 · Federalism',
        questionType: 'Statement / Match',
        question:
          'Which pair of subjects correctly belongs to the Concurrent List of the Indian Constitution?',
        options: [
          'Defence and Banking',
          'Police and Agriculture',
          'Education and Forests',
          'Currency and Foreign Affairs',
        ],
        correctIndex: 2,
        explanation:
          'Education, forests, trade unions, marriage, adoption, and succession belong to the Concurrent List.',
      },
      {
        qNumber: 22,
        id: 'sp1-q22',
        subject: 'Political Science',
        chapterRef: 'Ch. 15 · Gender, Religion & Caste',
        questionType: 'Direct NCERT',
        question:
          'The Equal Remuneration Act (1976) in India legally establishes which principle?',
        options: [
          'One-third seats reserved for women in Lok Sabha',
          'Equal wages should be paid for equal work regardless of gender',
          'Free secondary education for all rural girls',
          'Compulsory women heads in all Panchayats',
        ],
        correctIndex: 1,
        explanation:
          'The Equal Remuneration Act (1976) mandates equal pay for equal work across men and women.',
      },
      {
        qNumber: 23,
        id: 'sp1-q23',
        subject: 'Political Science',
        chapterRef: 'Ch. 17 · Outcomes of Democracy',
        questionType: 'Assertion-Reason',
        question: 'Read Assertion (A) and Reason (R) carefully and select the right option.',
        assertion:
          'Democratic governments are generally considered legitimate governments even if they work slowly.',
        reason:
          'A democratic government is the people’s own elected government, generating overwhelming popular support worldwide.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation:
          'Popular electoral mandate makes democratic rule legitimate even when procedural deliberation takes time.',
      },
    ],
    sectionCSubjectivePolSci: [
      {
        qNumber: 24,
        id: 'sp1-q24',
        subject: 'Political Science',
        chapterRef: 'Ch. 13 · Power-sharing',
        marks: 2,
        wordLimit: 'Max 40 words',
        question:
          'Distinguish between the Prudential reason and the Moral reason for power-sharing in a democracy.',
        markingPoints: [
          'Prudential reason: Stressing better outcomes—reduces the possibility of violent conflict between social groups and ensures political stability.',
          'Moral reason: Power-sharing is the very spirit of democracy because citizens have a right to be consulted on how they are governed.',
        ],
      },
      {
        qNumber: 25,
        id: 'sp1-q25',
        subject: 'Political Science',
        chapterRef: 'Ch. 16 · Political Parties',
        marks: 2,
        wordLimit: 'Max 40 words',
        question:
          'What is the official Election Commission criterion for a party to be recognised as a "State Party" in India?',
        markingPoints: [
          'A party that secures at least 6% of total valid votes in an election to the State Legislative Assembly AND wins at least 2 seats is recognised as a State Party.',
        ],
      },
      {
        qNumber: 26,
        id: 'sp1-q26',
        subject: 'Political Science',
        chapterRef: 'Ch. 14 · Federalism',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'Mention any three key changes brought about by the 73rd and 74th Constitutional Amendments of 1992 to strengthen local self-government in India.',
        markingPoints: [
          'It became constitutionally mandatory to hold regular elections to local government bodies every five years.',
          'Seats were reserved for Scheduled Castes, Scheduled Tribes, and Other Backward Classes, with at least one-third of all positions reserved for women.',
          'Independent State Election Commissions were established in every state, and state governments were required to share powers and revenue with local bodies.',
        ],
      },
      {
        qNumber: 27,
        id: 'sp1-q27',
        subject: 'Political Science',
        chapterRef: 'Ch. 16 · Political Parties',
        marks: 5,
        wordLimit: 'Max 120 words',
        question:
          'Explain five essential functions performed by political parties in a modern representative democracy.',
        markingPoints: [
          'Contest Elections: Parties select candidates (through party leadership or members) to stand for polls.',
          'Policies & Programmes: Parties compress diverse voter opinions into clear manifestos for voters to choose from.',
          'Law Making: Ruling-party legislators debate and pass laws shaped largely by party leadership.',
          'Forming & Running Government: Winning parties recruit, train, and appoint ministers to execute policy.',
          'Role of Opposition & Public Opinion: Losing parties question government failures, mobilise protests, and connect citizens to welfare schemes.',
        ],
        orQuestion:
          'Analyse five key features of Indian Federalism that make India a strong "Holding Together" federation.',
        orMarkingPoints: [
          'Two or more tiers of government (Union, State, and 1992 Third Tier—Panchayats/Municipalities) govern the same citizens with separate jurisdictions.',
          'Constitutional division of legislative powers across Union, State, and Concurrent Lists, plus Residuary powers with the Centre.',
          'Rigid constitutional amendment safeguards: basic federal provisions require a 2/3rd Parliamentary majority plus ratification by at least half of all state legislatures.',
          'Independent Supreme Court and High Courts act as umpires to settle Centre–State jurisdictional disputes.',
          'Distinct financial revenue sources allocated to each tier, reinforced by linguistic states and balanced language policy.',
        ],
      },
    ],
    sectionCCasePolSci: {
      qNumber: 28,
      id: 'sp1-q28',
      subject: 'Political Science',
      chapterRef: 'Ch. 17 · Outcomes of Democracy',
      title: 'Accountability, Transparency, and Democratic Legitimacy',
      passage:
        'A democracy rests on the simple expectation that citizens can verify how decisions affecting their taxes and daily lives are made. Unlike closed autocratic regimes where decrees emerge behind locked doors, democratic governments follow established legislative debate and publish records. Though slow procedural checks sometimes delay immediate infrastructure projects, citizens value the right to question officials and hold rulers accountable at regular elections.',
      subQuestions: [
        {
          label: '28.1',
          question: 'Which feature allows Indian citizens to examine the process by which a government decision was taken?',
          marks: 1,
          answer: 'Transparency (strengthened by mechanisms like the Right to Information Act).',
        },
        {
          label: '28.2',
          question: 'Why does decision-making take longer in a democracy than in a dictatorship?',
          marks: 1,
          answer: 'Because democracy relies on deliberation, parliamentary debate, and negotiation with multiple stakeholders.',
        },
        {
          label: '28.3',
          question: 'Give two measurable criteria on which we expect democracies to perform better than non-democracies.',
          marks: 2,
          answer:
            'Regular free and fair elections with open public debate, and protection of citizen dignity and freedom without arbitrary state secrecy.',
        },
      ],
    },
    sectionDMcqsEconomics: [
      {
        qNumber: 29,
        id: 'sp1-q29',
        subject: 'Economics',
        chapterRef: 'Ch. 18 · Development',
        questionType: 'Direct NCERT',
        question:
          'Which international organisation publishes the annual Human Development Report comparing countries on education, health status (life expectancy), and per capita income?',
        options: ['World Bank', 'International Monetary Fund', 'UNDP', 'World Trade Organization'],
        correctIndex: 2,
        explanation:
          'The United Nations Development Programme (UNDP) publishes the Human Development Report using HDI indicators.',
      },
      {
        qNumber: 30,
        id: 'sp1-q30',
        subject: 'Economics',
        chapterRef: 'Ch. 18 · Development',
        questionType: 'Direct NCERT',
        question:
          'What does Infant Mortality Rate (IMR) measure in state-level development statistics?',
        options: [
          'Total deaths per 1,000 adults aged above 60',
          'Number of children dying before the age of one year per 1,000 live births in that year',
          'Percentage of children aged 14–15 attending school',
          'Average years a newborn is expected to live',
        ],
        correctIndex: 1,
        explanation:
          'IMR indicates children dying before completing one year of age out of every 1,000 live children born in that year.',
      },
      {
        qNumber: 31,
        id: 'sp1-q31',
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors of Economy',
        questionType: 'Statement / Match',
        question:
          'A software engineer designing a hospital billing app and a courier rider delivering parcels belong to which economic sector?',
        options: ['Primary Sector', 'Secondary Sector', 'Tertiary Sector', 'Quaternary Primary'],
        correctIndex: 2,
        explanation:
          'Both IT services and transport/delivery provide services rather than physical goods, placing them in the Tertiary sector.',
      },
      {
        qNumber: 32,
        id: 'sp1-q32',
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors of Economy',
        questionType: 'Direct NCERT',
        question:
          'Under the Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA) 2005, how many days of guaranteed wage employment per year are assured to eligible rural households?',
        options: ['60 days', '100 days', '150 days', '200 days'],
        correctIndex: 1,
        explanation:
          'MGNREGA 2005 guarantees 100 days of wage employment per year in rural areas (or unemployment allowance if not provided).',
      },
      {
        qNumber: 33,
        id: 'sp1-q33',
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        questionType: 'Direct NCERT',
        question:
          'Approximately what share of total deposits do Indian commercial banks normally hold as cash reserves with themselves to meet daily depositor withdrawals?',
        options: ['15%', '50%', '75%', '90%'],
        correctIndex: 0,
        explanation:
          'Banks in India hold roughly 15% of deposits as liquid cash for daily withdrawals and lend out the major remainder.',
      },
      {
        qNumber: 34,
        id: 'sp1-q34',
        subject: 'Economics',
        chapterRef: 'Ch. 21 · Globalisation (2 Subtopics)',
        questionType: 'Direct NCERT',
        question:
          'Removing government-imposed barriers or restrictions on foreign trade and investment is known as:',
        options: ['Nationalisation', 'Liberalisation', 'Collectivisation', 'Demonetisation'],
        correctIndex: 1,
        explanation:
          'Liberalisation refers to removing official barriers and restrictions on foreign trade and investment.',
      },
    ],
    sectionDSubjectiveEconomics: [
      {
        qNumber: 35,
        id: 'sp1-q35',
        subject: 'Economics',
        chapterRef: 'Ch. 18 · Development',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          '"Money in your pocket cannot buy all the goods and services that you may need to live well." Justify this statement with three clear examples.',
        markingPoints: [
          'Money alone cannot buy a pollution-free environment unless an entire community reduces emissions.',
          'Private income cannot guarantee unadulterated medicines or effective protection against infectious diseases unless collective preventive healthcare exists.',
          'Public facilities like clean street lighting, public schools, and safe security systems are far cheaper and effective when provided collectively.',
        ],
      },
      {
        qNumber: 36,
        id: 'sp1-q36',
        subject: 'Economics',
        chapterRef: 'Ch. 21 · Globalisation (2 Subtopics)',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'Explain how rapid improvements in transportation technology and information & communication technology (ICT) have stimulated globalisation.',
        markingPoints: [
          'Containerisation in ocean shipping allows goods to be loaded directly onto ships, railways, and trucks, cutting port handling time and freight costs.',
          'Lower air freight costs enable rapid cross-continental movement of electronics and perishables.',
          'Telecommunications, the Internet, and satellite communication let MNCs coordinate design, customer call centres, and payments globally in real time.',
        ],
      },
      {
        qNumber: 37,
        id: 'sp1-q37',
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'State any three distinct ways in which the Reserve Bank of India (RBI) supervises the functioning of formal sector banks.',
        markingPoints: [
          'Monitors that banks actually maintain the prescribed minimum cash balance out of public deposits.',
          'Ensures banks lend not only to profit-making big businesses but also to small cultivators, small-scale industries, and marginal borrowers.',
          'Requires banks to submit periodic reports detailing whom they are lending to, how much, and at what interest rates.',
        ],
      },
      {
        qNumber: 38,
        id: 'sp1-q38',
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors of Economy',
        marks: 5,
        wordLimit: 'Max 120 words',
        question:
          'Compare working conditions in the Organised Sector with those in the Unorganised Sector in India using five specific parameters.',
        markingPoints: [
          'Registration & Regulation: Organised units are registered with the government and follow laws (Factories Act, Minimum Wages Act); unorganised units remain largely outside government control.',
          'Job Security: Organised workers enjoy formal appointment letters and security against arbitrary dismissal; unorganised workers can be asked to leave anytime.',
          'Working Hours & Overtime: Organised employees have fixed hours and paid overtime; unorganised workers often work erratic long hours without overtime pay.',
          'Leave & Social Benefits: Organised workers receive paid leave, holidays, provident fund, medical allowance, and pensions; unorganised workers typically get no paid sick leave.',
          'Wage Stability: Salaries in the organised sector are regular and higher compared to low, irregular daily wages in unorganised casual labour.',
        ],
        orQuestion:
          'Explain what "Terms of Credit" means and illustrate why informal credit frequently pushes poor borrowers into a debt trap compared to formal bank loans.',
        orMarkingPoints: [
          'Terms of Credit comprise interest rate, collateral security, required documentation, and the mode/schedule of repayment.',
          'Informal lenders (moneylenders, landlords, traders) charge very high interest rates and face no RBI supervision.',
          'High interest consumes a large chunk of the borrower’s earnings, leaving little disposable income.',
          'If a crop fails or emergency hits, unpaid principal plus compounding interest exceeds repayment capacity, forcing land or asset distress sale—a debt trap.',
          'Expanding formal banks and cooperatives at affordable interest leaves borrowers with higher net income and builds productive assets.',
        ],
      },
    ],
  },

  // =========================================================================
  // SAMPLE PAPER 2: COMPETENCY PRACTICE (APPLICATION, DATA & CASE REASONING)
  // =========================================================================
  {
    id: 'paper-2',
    paperNumber: 2,
    title: 'Sample Paper 2 — Competency Practice',
    subtitle: 'Original 38-Question Paper · Scenarios, Data Tables & Analytical Prompts (80 Marks)',
    focusTag: 'Competency Practice',
    generalInstructions: STANDARD_INSTRUCTIONS,
    sectionAMcqsHistory: [
      {
        qNumber: 1,
        id: 'sp2-q1',
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        questionType: 'Picture / Source Clue',
        question:
          'In Frederic Sorrieu’s 1848 utopian print, the shattered remains of absolutist crowns and sceptres lie in the foreground on the earth. What political transition does this visual symbol represent?',
        options: [
          'Triumph of colonial empires over European republics',
          'Collapse of autocratic monarchical rule in favour of democratic republics',
          'Revival of feudal guilds across Germany',
          'Subordination of parliaments to church authority',
        ],
        correctIndex: 1,
        explanation:
          'The shattered symbols of absolutist institutions represent the end of monarchical absolutism as peoples march under national flags.',
      },
      {
        qNumber: 2,
        id: 'sp2-q2',
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        questionType: 'Assertion-Reason',
        question: 'Read Assertion (A) and Reason (R) and select the accurate option.',
        assertion:
          'Rich peasant communities like Patidars of Gujarat and Jats of Uttar Pradesh enthusiastically supported the Civil Disobedience Movement in 1930.',
        reason:
          'The Great Depression had caused crop prices to crash, making it impossible for them to pay the government’s unreduced land revenue demand.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation:
          'Falling cash crop prices squeezed commercial farmers against fixed British revenue demands, motivating their fight for revenue reduction.',
      },
      {
        qNumber: 3,
        id: 'sp2-q3',
        subject: 'History',
        chapterRef: 'Ch. 5 · Print Culture',
        questionType: 'Data / Chronology',
        question:
          'Which sequence accurately traces the early technological spread of printing from East Asia to Europe?',
        options: [
          'Metal Movable Type in Germany -> Woodblock in China -> Buddhist Diamond Sutra in Japan',
          'Hand-printing in China -> Woodblock brought to Japan -> Marco Polo returns to Italy -> Gutenberg press in Germany',
          'Vernacular Press Act -> Gutenberg Bible -> Chinese accordion book',
          'Penny chapbooks -> Woodblock in Italy -> Gutenberg in China',
        ],
        correctIndex: 1,
        explanation:
          'Woodblock began in China (AD 594), moved to Japan (AD 768–770), reached Italy via Marco Polo (1295), and led to Gutenberg’s mechanical press (1430s–1448).',
      },
      {
        qNumber: 4,
        id: 'sp2-q4',
        subject: 'History',
        chapterRef: 'Ch. 3 · Global World (1–1.3)',
        questionType: 'Statement / Match',
        question:
          'A food historian notes that Italian pasta, Indian chillies, and European tomatoes did not exist in their modern forms before 1500. Which historical insight does this prove?',
        options: [
          'Pre-modern societies never traded food across oceans.',
          'Food crops crossed continents via traders and explorers, transforming global diets after Columbus reached the Americas.',
          'All crops originated exclusively inside Europe.',
          'Industrial railways invented modern crops.',
        ],
        correctIndex: 1,
        explanation:
          'Many staple foods—potatoes, soya, groundnuts, maize, tomatoes, chillies—entered Europe and Asia from the Americas after the 15th century.',
      },
    ],
    sectionASubjectiveHistory: [
      {
        qNumber: 5,
        id: 'sp2-q5',
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        marks: 2,
        wordLimit: 'Max 40 words',
        question:
          'Why did 19th-century European artists represent nations as female allegories like Marianne and Germania?',
        markingPoints: [
          'Artists sought a concrete visual face to personify an abstract idea like the nation so citizens could emotionally identify with it.',
          'Marianne wore the red cap of liberty and tricolour in France; Germania wore a crown of oak leaves symbolising heroism in Germany.',
        ],
      },
      {
        qNumber: 6,
        id: 'sp2-q6',
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'Why did Mahatma Gandhi pick ordinary table salt as the unifying symbol for launching the Civil Disobedience Movement in 1930?',
        markingPoints: [
          'Salt was consumed by rich and poor alike across every caste, religion, and region as an essential item of food.',
          'Colonial monopoly over salt manufacture and the salt tax exposed the most oppressive, inhumane face of British rule.',
          'In his 31 January 1930 letter to Viceroy Irwin, demanding abolition of the salt tax became a rallying call uniting all Indians.',
        ],
        orQuestion:
          'Why did some 16th-century European scholars and monarchs fear the rapid spread of printed books?',
        orMarkingPoints: [
          'Critics feared that without control over what was printed and read, rebellious and irreligious ideas would spread unchecked.',
          'Authorities worried that valuable classical literature would be devalued if vulgar or dissenting books proliferated.',
          'The Catholic Church created the Index of Prohibited Books (1558) after peasant miller Menocchio reinterpreted the Bible in ways deemed heretical.',
        ],
      },
      {
        qNumber: 7,
        id: 'sp2-q7',
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        marks: 5,
        wordLimit: 'Max 120 words',
        question:
          'Evaluate how culture—specifically Romanticism, folk traditions, and vernacular language—helped build nationalist feeling across Europe even where armed revolutions failed.',
        markingPoints: [
          'Romantic artists rejected cold glorification of science/reason and focused on shared emotions, intuition, and collective heritage.',
          'German philosopher Johann Gottfried Herder argued true German culture ("Das Volk") resided among common folk through folk songs, poetry, and dances ("Volksgeist").',
          'Grimm Brothers collected German fairy tales and compiled a German dictionary to resist French cultural dominance.',
          'In partitioned Poland, composer Karol Kurpinski celebrated national struggle through operas and transformed folk dances like the polonaise and mazurka into nationalist symbols.',
          'When Russian rulers banned Polish in schools, Polish clergy used the Polish language in Church gatherings as a weapon of national resistance.',
        ],
        orQuestion:
          'Explain how the formation of a British nation-state differed fundamentally from European upheavals in Germany and Italy.',
        orMarkingPoints: [
          'In Britain, nation-building was not a sudden revolutionary upheaval but the gradual outcome of a long-drawn-out parliamentary process.',
          'Primary identities were ethnic—English, Welsh, Scot, or Irish—before the 18th century.',
          'As the English nation grew wealthy, its Parliament seized power from the monarchy (1688) and forged a nation-state with England at the centre.',
          'The Act of Union (1707) merged England and Scotland into "Great Britain", suppressing Highland Gaelic culture and distinct Catholic institutions.',
          'Ireland was forcibly incorporated into the United Kingdom in 1801 after a failed 1798 revolt, imposing the Union Jack and English anthem across all islands.',
        ],
      },
    ],
    sectionACaseHistory: {
      qNumber: 8,
      id: 'sp2-q8',
      subject: 'History',
      chapterRef: 'Ch. 5 · Print Culture',
      title: 'Print, Reform Debates, and Colonial Censorship in India',
      passage:
        'From the 1820s onwards, Indian reformers and orthodox religious leaders launched competing newspapers and cheap lithographic tracts in Bengali, Urdu, Persian, Tamil, and Hindi. While social reformers argued fiercely against widow immolation, caste hierarchy, and idolatry, traditional institutions such as the Deoband Seminary issued thousands of Urdu fatwas guiding daily life. Worried by rising political critique in Indian-owned papers after 1857, colonial administrators tightened surveillance over vernacular presses.',
      subQuestions: [
        {
          label: '8.1',
          question: 'Name the Bengali weekly founded by Raja Rammohun Roy in 1821 to debate social and religious reform.',
          marks: 1,
          answer: 'Sambad Kaumudi.',
        },
        {
          label: '8.2',
          question: 'Why did the Ullema in north India adopt cheap lithographic presses?',
          marks: 1,
          answer: 'Fearing colonial collapse of Muslim dynasties and conversion, they printed Persian/Urdu scriptures and fatwas to guide Muslims widely.',
        },
        {
          label: '8.3',
          question: 'Give two ways in which print helped widen public political participation in 19th-century India.',
          marks: 2,
          answer:
            'Print carried reform debates across wide regions in everyday languages and enabled nationalist papers like Tilak’s Kesari to mobilise public opinion against colonial policies.',
        },
      ],
    },
    sectionAMapHistory: [
      {
        code: 'A',
        part: 'History (Q9 · Identify)',
        clue: 'Identify the Punjab city where British troops fired on an unarmed Baisakhi crowd on 13 April 1919.',
        targetItemId: 'sat-amritsar',
        options: ['Lahore', 'Amritsar', 'Delhi', 'Nagpur'],
        correctIndex: 1,
        answerName: 'Amritsar (Punjab)',
        explanation: 'Jallianwala Bagh massacre occurred in Amritsar on 13 April 1919.',
      },
      {
        code: 'B',
        part: 'History (Q9 · Identify)',
        clue: 'Identify the southern coastal city where the 1927 INC Session resolved to boycott the Simon Commission.',
        targetItemId: 'inc-madras',
        options: ['Calcutta', 'Madras', 'Dandi', 'Kheda'],
        correctIndex: 1,
        answerName: 'Madras (Tamil Nadu)',
        explanation: 'The 1927 INC session met at Madras.',
      },
    ],
    sectionBMcqsGeography: [
      {
        qNumber: 10,
        id: 'sp2-q10',
        subject: 'Geography',
        chapterRef: 'Ch. 6 · Resources & Development',
        questionType: 'Direct NCERT',
        question:
          'A farm plot in western Rajasthan shows white powdery salt crusts and hard subsurface kankar layers blocking rainwater percolation. Which soil type is present here?',
        options: ['Red & Yellow soil', 'Laterite soil', 'Arid soil', 'Forest soil'],
        correctIndex: 2,
        explanation:
          'Arid soils in western Rajasthan have rising calcium content downward forming kankar layers that restrict infiltration.',
      },
      {
        qNumber: 11,
        id: 'sp2-q11',
        subject: 'Geography',
        chapterRef: 'Ch. 7 · Forest & Wildlife',
        questionType: 'Statement / Match',
        question:
          'In Alwar district of Rajasthan, five villages declared 1,200 hectares as "Bhairodev Dakav Sonchuri" with self-made rules against hunting. What does this case best demonstrate?',
        options: [
          'Commercial timber plantations always boost biodiversity.',
          'Community-led conservation can protect wildlife effectively alongside or beyond state agencies.',
          'Unclassed forests belong strictly to private mining firms.',
          'Only national parks protect local wildlife.',
        ],
        correctIndex: 1,
        explanation:
          'Bhairodev Dakav Sonchuri is a landmark NCERT example of community-managed wildlife protection.',
      },
      {
        qNumber: 12,
        id: 'sp2-q12',
        subject: 'Geography',
        chapterRef: 'Ch. 8 · Water Resources',
        questionType: 'Direct NCERT',
        question:
          'Farmers in Meghalaya channel spring water over rocky terrain using hollowed natural stems over hundreds of metres to deliver 20–80 drops per minute to crops. Identify this system.',
        options: [
          'Rooftop tankas',
          'Guls or Kuls',
          'Bamboo drip irrigation',
          'Inundation channels',
        ],
        correctIndex: 2,
        explanation:
          'Meghalaya’s 200-year-old bamboo drip irrigation system taps hill streams efficiently for betel and pepper vines.',
      },
      {
        qNumber: 13,
        id: 'sp2-q13',
        subject: 'Geography',
        chapterRef: 'Ch. 9 · Agriculture',
        questionType: 'Statement / Match',
        question:
          'A farmer clears a forest patch, burns vegetation to mix ash with soil, grows millets using a digging stick without fertilisers, and shifts to a new patch once fertility falls. Which farming type is practised?',
        options: [
          'Intensive subsistence farming',
          'Commercial plantation farming',
          'Slash-and-burn (Jhumming) primitive subsistence farming',
          'Cooperative horticulture',
        ],
        correctIndex: 2,
        explanation:
          'Jhumming / slash-and-burn uses primitive tools and natural soil fertility without synthetic inputs.',
      },
      {
        qNumber: 14,
        id: 'sp2-q14',
        subject: 'Geography',
        chapterRef: 'Ch. 10 · Minerals & Energy',
        questionType: 'Assertion-Reason',
        question: 'Read Assertion (A) and Reason (R) carefully and choose the right answer.',
        assertion:
          'India has enormous scope to expand solar energy across its rural households and plateau regions.',
        reason:
          'India is a tropical country that receives abundant sunlight through most of the year, especially in arid western and southern states.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation:
          'Tropical latitude gives India huge solar photovoltaic potential that can cut rural dependence on firewood and dung cakes.',
      },
      {
        qNumber: 15,
        id: 'sp2-q15',
        subject: 'Geography',
        chapterRef: 'Ch. 11 · Manufacturing Industries',
        questionType: 'Direct NCERT',
        question:
          'Why have modern sugar mills shifted steadily southward and westward toward Maharashtra in recent decades?',
        options: [
          'North Indian plains stopped cultivating sugarcane.',
          'Southern cane has higher sucrose content, cooler climate gives a longer crushing season, and cooperatives succeed better there.',
          'Maharashtra relies entirely on imported sea cane.',
          'Thermal plants subsidise only western mills.',
        ],
        correctIndex: 1,
        explanation:
          'Higher sucrose percentage, longer crushing season due to cooler coastal moderation, and stronger cooperatives explain the shift.',
      },
    ],
    sectionBSubjectiveGeography: [
      {
        qNumber: 16,
        id: 'sp2-q16',
        subject: 'Geography',
        chapterRef: 'Ch. 6 · Resources & Development',
        marks: 2,
        wordLimit: 'Max 40 words',
        question:
          'Contrast how contour ploughing and shelter belts control two different forms of soil erosion in India.',
        markingPoints: [
          'Contour ploughing: Ploughing along hill contour lines slows water runoff down slopes, preventing water-driven sheet and gully erosion.',
          'Shelter belts: Planting rows of trees along desert margins breaks wind velocity and stabilises shifting sand dunes against wind erosion.',
        ],
      },
      {
        qNumber: 17,
        id: 'sp2-q17',
        subject: 'Geography',
        chapterRef: 'Ch. 10 · Minerals & Energy',
        marks: 5,
        wordLimit: 'Max 120 words',
        question:
          '"Mineral resources are finite, non-renewable, and take millions of years to form, yet industrial extraction rapidly depletes high-grade seams." Propose a five-point conservation strategy for minerals and energy in India.',
        markingPoints: [
          'Concerted use in a planned and sustainable manner rather than wasteful over-extraction.',
          'Upgrading extraction and refining technologies so low-grade ores can be processed economically.',
          'Recycling metals, using scrap steel/aluminium, and adopting renewable substitutes wherever feasible.',
          'Shifting public transport and power grids toward renewable solar, wind, biogas, and small hydro sources.',
          'Strict personal energy conservation—switching off idle appliances, carpooling, and deploying energy-efficient LEDs and motors.',
        ],
        orQuestion:
          'Explain five geographical and infrastructural factors that concentrated India’s jute mills along the Hugli river basin in West Bengal.',
        orMarkingPoints: [
          'Close proximity to fertile jute-producing floodplains of West Bengal.',
          'Inexpensive water transport via the Hugli river supported by dense rail and road networks.',
          'Abundant fresh water directly available for washing and processing raw jute.',
          'Cheap, skilled labour readily available from West Bengal and neighbouring states (Bihar, Odisha, UP).',
          'Kolkata urban centre provides banking, insurance, and deep-port export facilities.',
        ],
      },
    ],
    sectionBCaseGeography: {
      qNumber: 18,
      id: 'sp2-q18',
      subject: 'Geography',
      chapterRef: 'Ch. 11 · Manufacturing Industries',
      title: 'Industrial Growth and Environmental Stewardship',
      passage:
        'Every litre of untreated industrial wastewater discharged into streams pollutes roughly eight times that quantity of fresh water. Thermal power stations also release superheated cooling water into rivers before cooling it, threatening aquatic life, while noisy factory generators raise stress levels in nearby towns. Modern industrial estates are increasingly turning to closed-loop water recycling, electrostatic precipitators, and acoustic enclosures to decouple output from ecological harm.',
      subQuestions: [
        {
          label: '18.1',
          question: 'Which specific pollution is caused when thermal plants drain hot water directly into rivers?',
          marks: 1,
          answer: 'Thermal pollution of water (reducing dissolved oxygen and harming aquatic organisms).',
        },
        {
          label: '18.2',
          question: 'Name one mechanical device factories install in smokestacks to trap airborne particulate matter.',
          marks: 1,
          answer: 'Electrostatic precipitators (or fabric filters, scrubbers, inertial separators).',
        },
        {
          label: '18.3',
          question: 'Suggest two practical steps under NTPC’s environmental approach to reduce factory water and waste impact.',
          marks: 2,
          answer:
            'Minimising water usage by reusing and recycling water in two or more successive stages, and harvesting rainwater plus treating industrial effluents in three biological/chemical phases before release.',
        },
      ],
    },
    sectionBMapGeography: [
      {
        code: 'i',
        part: 'Geography (Q19 · Locate & Label — Any 3 of 4)',
        clue: 'Locate the tallest dam in India built across the Bhagirathi river in Uttarakhand.',
        targetItemId: 'dam-tehri',
        options: ['Bhakra Nangal', 'Tehri Dam', 'Salal Dam', 'Rana Pratap Sagar'],
        correctIndex: 1,
        answerName: 'Tehri Dam (Uttarakhand)',
        explanation: 'Tallest dam in India on the Bhagirathi river.',
      },
      {
        code: 'ii',
        part: 'Geography (Q19 · Locate & Label — Any 3 of 4)',
        clue: 'Locate India’s oldest petroleum field situated in upper Assam.',
        targetItemId: 'oil-digboi',
        options: ['Kalol', 'Ankaleshwar', 'Digboi', 'Mumbai High'],
        correctIndex: 2,
        answerName: 'Digboi (Assam)',
        explanation: 'Oldest producing oilfield in India located in upper Assam.',
      },
      {
        code: 'iii',
        part: 'Geography (Q19 · Locate & Label — Any 3 of 4)',
        clue: 'Locate the Uttar Pradesh nuclear power station built on the banks of the Ganga.',
        targetItemId: 'nuc-narora',
        options: ['Narora', 'Kakrapara', 'Tarapur', 'Kalpakkam'],
        correctIndex: 0,
        answerName: 'Narora (Uttar Pradesh)',
        explanation: 'Northernmost CBSE nuclear power plant located in Bulandshahr district, UP.',
      },
      {
        code: 'iv',
        part: 'Geography (Q19 · Locate & Label — Any 3 of 4)',
        clue: 'Locate the extreme south-western major port of India built at the entrance of a lagoon.',
        targetItemId: 'port-kochi',
        options: ['Marmagao', 'Kochi', 'Tuticorin', 'New Mangalore'],
        correctIndex: 1,
        answerName: 'Kochi Port (Kerala)',
        explanation: 'Extreme south-western natural harbour port at the entrance of a Kerala lagoon.',
      },
    ],
    sectionCMcqsPolSci: [
      {
        qNumber: 20,
        id: 'sp2-q20',
        subject: 'Political Science',
        chapterRef: 'Ch. 13 · Power-sharing',
        questionType: 'Statement / Match',
        question:
          'A municipality, a state assembly, and the Union Parliament share distinct lawmaking areas in a country. What specific form of power-sharing does this illustrate?',
        options: [
          'Horizontal division across executive and judiciary',
          'Vertical division of power among governments at different levels',
          'Coalition bargaining among rival parties',
          'Majoritarian unitary rule',
        ],
        correctIndex: 1,
        explanation:
          'Sharing power across Union, State, and Local tiers is Vertical (Federal) division of power.',
      },
      {
        qNumber: 21,
        id: 'sp2-q21',
        subject: 'Political Science',
        chapterRef: 'Ch. 14 · Federalism',
        questionType: 'Statement / Match',
        question:
          'Consider two countries: Country X formed when six sovereign provinces pooled security while retaining equal rights; Country Y divided internal authority across unequal states under a strong central constitution. Identify them:',
        options: [
          'X = Holding Together; Y = Coming Together',
          'X = Coming Together (e.g. USA); Y = Holding Together (e.g. India)',
          'Both X and Y are Unitary States',
          'X = Unitary; Y = Confederation',
        ],
        correctIndex: 1,
        explanation:
          'USA/Switzerland/Australia are "Coming Together" federations; India/Spain/Belgium are "Holding Together" federations.',
      },
      {
        qNumber: 22,
        id: 'sp2-q22',
        subject: 'Political Science',
        chapterRef: 'Ch. 16 · Political Parties',
        questionType: 'Direct NCERT',
        question:
          'Why did the Indian Parliament enact the Anti-Defection Constitutional Amendment?',
        options: [
          'To ban regional political parties from contesting Lok Sabha polls',
          'To stop elected MLAs and MPs from changing parties after elections for ministerial posts or money',
          'To abolish the secret ballot',
          'To mandate proportional representation',
        ],
        correctIndex: 1,
        explanation:
          'The Anti-Defection Law disqualifies any elected MLA/MP who defects to another party after winning.',
      },
      {
        qNumber: 23,
        id: 'sp2-q23',
        subject: 'Political Science',
        chapterRef: 'Ch. 15 · Gender, Religion & Caste',
        questionType: 'Assertion-Reason',
        question: 'Evaluate Assertion (A) and Reason (R).',
        assertion:
          'Elections in India cannot be reduced simply to a calculation of caste arithmetic.',
        reason:
          'No parliamentary constituency has a single caste in an absolute majority, and voters weigh party performance alongside community ties.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation:
          'Because no constituency is mono-caste and voters judge performance, incumbent parties frequently lose despite caste alliances.',
      },
    ],
    sectionCSubjectivePolSci: [
      {
        qNumber: 24,
        id: 'sp2-q24',
        subject: 'Political Science',
        chapterRef: 'Ch. 14 · Federalism',
        marks: 2,
        wordLimit: 'Max 40 words',
        question:
          'Why did India’s constitutional decision to respect linguistic diversity strengthen rather than break national unity?',
        markingPoints: [
          'Reorganising states on linguistic lines made administration easier and respected regional cultural identity.',
          'Adopting cautious flexibility on official languages (preventing forceful imposition of Hindi) avoided civil conflict like Sri Lanka.',
        ],
      },
      {
        qNumber: 25,
        id: 'sp2-q25',
        subject: 'Political Science',
        chapterRef: 'Ch. 17 · Outcomes of Democracy',
        marks: 2,
        wordLimit: 'Max 40 words',
        question:
          'Why do democracies fail to eliminate economic inequality entirely even though they achieve political equality?',
        markingPoints: [
          'Democracies grant "one person, one vote, one value" politically, yet a small ultra-rich minority often commands a disproportionate share of wealth.',
          'Even when poor voters form the largest electoral bloc, democratically elected governments often neglect sharp wealth redistribution.',
        ],
      },
      {
        qNumber: 26,
        id: 'sp2-q26',
        subject: 'Political Science',
        chapterRef: 'Ch. 16 · Political Parties',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'Why do countries like India evolve multi-party systems while countries like the USA and UK tend toward two-party systems?',
        markingPoints: [
          'Party systems are not chosen arbitrarily; they evolve over time based on a country’s social diversity, geography, history, and electoral rules.',
          'India’s vast linguistic, regional, religious, and social diversity cannot be absorbed adequately by just two national parties.',
          'Coalition alliances within a multi-party framework give diverse regional interests a direct voice in national governance.',
        ],
      },
      {
        qNumber: 27,
        id: 'sp2-q27',
        subject: 'Political Science',
        chapterRef: 'Ch. 13 · Power-sharing',
        marks: 5,
        wordLimit: 'Max 120 words',
        question:
          'Compare how Belgium and Sri Lanka handled ethnic and linguistic diversity after 1948, and evaluate why their outcomes diverged so sharply.',
        markingPoints: [
          'Sri Lanka (Majoritarianism): The 1956 Act made Sinhala the only official language, favoured Sinhalas in universities/jobs, and protected Buddhism.',
          'Result in Sri Lanka: Alienated Sri Lankan Tamils launched struggles for regional autonomy and Tamil Eelam, escalating into decades of civil war.',
          'Belgium (Accommodation): Leaders amended the Constitution four times (1970–1993) to give equal Dutch and French ministers in the Central Government.',
          'Key Powers & Brussels: State governments gained autonomous powers (not subordinate to the Centre), Brussels got equal representation, and each linguistic group got an elected Community Government.',
          'Conclusion: Accommodation preserved Belgian territorial unity and made Brussels the headquarters of the European Union, whereas majoritarian exclusion tore Sri Lanka apart.',
        ],
        orQuestion:
          'Examine five ways in which communalism can take dangerous political forms in a democracy, and state how Indian secularism counters it.',
        orMarkingPoints: [
          'Everyday prejudices and stereotypes against other religious communities.',
          'Quest for political dominance of one’s own religious community (majoritarianism or separatist desire).',
          'Political mobilisation on religious lines using sacred symbols, emotional appeals, and fear.',
          'Ugly communal violence, riots, and massacres during periods of political polarisation.',
          'Counter-measure: Secular Indian Constitution grants no official religion, guarantees freedom of belief, bans religious discrimination, and allows state reform of religious inequalities.',
        ],
      },
    ],
    sectionCCasePolSci: {
      qNumber: 28,
      id: 'sp2-q28',
      subject: 'Political Science',
      chapterRef: 'Ch. 15 · Gender, Religion & Caste',
      title: 'Women’s Representation and Political Reform in India',
      passage:
        'Despite high female voter turnout and growing literacy, women’s representation inside national and state legislatures has historically lagged far behind local Panchayats and Municipalities. Constitutional reservation of one-third of all rural and urban local-body seats brought over ten lakh elected women representatives into village governance, proving that mandated quotas unlock leadership on water, schooling, and community health.',
      subQuestions: [
        {
          label: '28.1',
          question: 'Which tier of Indian government constitutionally reserves at least one-third seats for women since 1992?',
          marks: 1,
          answer: 'Panchayats and Municipalities (Local Self-Government).',
        },
        {
          label: '28.2',
          question: 'What term describes social expectations assigning unpaid housework exclusively to women and paid outside labour to men?',
          marks: 1,
          answer: 'Sexual division of labour.',
        },
        {
          label: '28.3',
          question: 'State two ways low female political representation impacts democratic policy priorities.',
          marks: 2,
          answer:
            'Issues directly affecting women’s wages, safety, healthcare, and workplace parity receive inadequate legislative urgency, and patriarchal attitudes inside party ticket distribution remain unchallenged.',
        },
      ],
    },
    sectionDMcqsEconomics: [
      {
        qNumber: 29,
        id: 'sp2-q29',
        subject: 'Economics',
        chapterRef: 'Ch. 18 · Development',
        questionType: 'Data / Chronology',
        question:
          'State X has Per Capita Income ₹2,40,000, IMR 32, and Literacy 78%. State Y has Per Capita Income ₹2,15,000, IMR 7, and Literacy 94%. Which insight best explains State Y’s superior human outcomes?',
        options: [
          'High per capita income automatically guarantees low infant mortality.',
          'Collective public facilities like accessible primary health centres and public schools matter beyond raw income.',
          'State Y earns zero agricultural revenue.',
          'State X must abolish secondary education.',
        ],
        correctIndex: 1,
        explanation:
          'Like NCERT’s Kerala vs Haryana example, strong public healthcare and schooling reduce IMR and boost literacy even at lower per capita income.',
      },
      {
        qNumber: 30,
        id: 'sp2-q30',
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors of Economy',
        questionType: 'Assertion-Reason',
        question: 'Evaluate Assertion (A) and Reason (R).',
        assertion:
          'Although agriculture’s share in India’s GDP fell steeply after 1973, it continues to employ the largest share of workers.',
        reason:
          'The industrial and service sectors did not create enough urban jobs to absorb surplus labour trapped in rural farming.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation:
          'Slow job absorption in secondary and tertiary sectors left over 40%+ workers underemployed in primary agriculture.',
      },
      {
        qNumber: 31,
        id: 'sp2-q31',
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        questionType: 'Statement / Match',
        question:
          'A shoe manufacturer pays a leather supplier directly by printing an order instructing her bank to transfer funds from her account without using cash notes. Which instrument is she using?',
        options: ['Barter bond', 'Cheque', 'Collateral deed', 'Promissory coin'],
        correctIndex: 1,
        explanation:
          'A cheque instructs a bank to pay a specific sum from the drawer’s demand deposit account without physical currency.',
      },
      {
        qNumber: 32,
        id: 'sp2-q32',
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors of Economy',
        questionType: 'Direct NCERT',
        question:
          'Which entity belongs strictly to the Public Sector because its primary motive is social infrastructure rather than profit maximisation?',
        options: [
          'Tata Iron & Steel Company (TISCO)',
          'Reliance Industries Limited',
          'Indian Railways',
          'Private courier firm',
        ],
        correctIndex: 2,
        explanation:
          'Indian Railways is owned and operated by the Government of India with public service objectives.',
      },
      {
        qNumber: 33,
        id: 'sp2-q33',
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        questionType: 'Direct NCERT',
        question:
          'Why is modern currency (rupee notes and coins) accepted as a medium of exchange across India even though paper has negligible intrinsic value?',
        options: [
          'Each note is backed by equal weight in gold in every bank branch.',
          'It is authorised by the Government of India and legally enforced via RBI issue.',
          'It was traditionally used in ancient barter fairs.',
          'Shops accept it only for foreign exports.',
        ],
        correctIndex: 1,
        explanation:
          'Legal authorisation by the Government of India (with RBI holding sole note-issue monopoly) ensures universal acceptability.',
      },
      {
        qNumber: 34,
        id: 'sp2-q34',
        subject: 'Economics',
        chapterRef: 'Ch. 21 · Globalisation (2 Subtopics)',
        questionType: 'Statement / Match',
        question:
          'An Indian mobile firm buys microchips designed in California, manufactured in Taiwan, assembled in Tamil Nadu, and marketed across Europe. What economic process does this highlight?',
        options: [
          'Autarkic self-sufficiency',
          'Globalisation integrating production and markets across countries',
          'Barter trade restriction',
          'Agricultural collectivisation',
        ],
        correctIndex: 1,
        explanation:
          'Globalisation interconnects design, component manufacturing, assembly, and markets across national borders.',
      },
    ],
    sectionDSubjectiveEconomics: [
      {
        qNumber: 35,
        id: 'sp2-q35',
        subject: 'Economics',
        chapterRef: 'Ch. 18 · Development',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'Using groundwater over-extraction in Punjab and Western UP as an example, explain what "Sustainability of Development" demands.',
        markingPoints: [
          'Groundwater is a renewable resource replenished naturally by rain, yet over-pumping for tubewells exceeds annual recharge rates in ~300 Indian districts.',
          'Water tables have dropped sharply in Punjab and Western UP, threatening long-term farming.',
          'Sustainability demands using resources at or below replenishment rates so future generations inherit an intact ecological base.',
        ],
      },
      {
        qNumber: 36,
        id: 'sp2-q36',
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors of Economy',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'Why has the Tertiary (Service) Sector emerged as the single largest contributor to India’s GDP over recent decades? Give three reasons.',
        markingPoints: [
          'Basic Services Expansion: Growing demand for hospitals, schools, courts, banks, and police stations managed largely by government.',
          'Support to Agriculture & Industry: Expanding farm and factory output creates parallel demand for transport, storage, wholesale trade, and credit.',
          'Rising Incomes & IT: Higher household incomes drive dining, tourism, and private clinics, while ICT and digital services grew rapidly.',
        ],
      },
      {
        qNumber: 37,
        id: 'sp2-q37',
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'Contrast how cheap formal credit transforms production in a positive scenario versus how crop failure turns high-interest informal credit into a debt trap.',
        markingPoints: [
          'Positive Role (Salim-type): Timely working capital buys raw materials early, fulfils bulk orders, and leaves higher net profit after repaying the loan.',
          'Negative Debt Trap (Swapna-type): When crop fails due to pests, informal loan repayment stalls; taking fresh loans compounds debt until part of family land must be sold.',
          'Outcome depends heavily on the risk profile of production and interest burden.',
        ],
      },
      {
        qNumber: 38,
        id: 'sp2-q38',
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        marks: 5,
        wordLimit: 'Max 120 words',
        question:
          'Analyse why Self-Help Groups (SHGs) are regarded as the building blocks of organisation for rural poor women in India.',
        markingPoints: [
          'Organisational Model: Pool 15–20 neighbouring rural women who save ₹25–₹100 or more regularly each month.',
          'Accessible Internal Credit: Members take small, timely loans from the pooled fund at modest interest without needing land collateral.',
          'Eliminates Moneylender Exploitation: Saves households from predatory 36–60% informal interest rates during health or crop emergencies.',
          'Gateway to Bank Credit: After 1–2 years of regular savings, banks sanction collateral-free loans in the SHG’s name to launch sewing, dairy, or artisan enterprises.',
          'Social Empowerment: Regular group meetings become forums where women jointly tackle domestic violence, nutrition, and health issues.',
        ],
        orQuestion:
          'Examine five ways in which the Public Sector actively contributes to India’s overall economic development and human welfare.',
        orMarkingPoints: [
          'Builds Massive Infrastructure: Railways, ports, highways, dams, and power grids require huge capital that private firms struggle to finance quickly or affordably.',
          'Subsidises Essential Inputs: Supplies electricity to small industries and buys foodgrains at MSP to sell via ration shops to poor families.',
          'Drives Human Capital: Funds government schools, public hospitals, and safe drinking water critical for raising literacy and lowering infant mortality.',
          'Balances Regional Growth: Establishes steel and heavy engineering hubs in resource-rich backward regions.',
          'Safeguards Employment: Offers secure wages, social benefits, and price stability against private monopolies.',
        ],
      },
    ],
  },

  // =========================================================================
  // SAMPLE PAPER 3: BOARD SIMULATION (EXAM-DAY DIFFICULTY & RIGOR)
  // =========================================================================
  {
    id: 'paper-3',
    paperNumber: 3,
    title: 'Sample Paper 3 — Board Simulation',
    subtitle: 'Original 38-Question Paper · Balanced CBSE Board Simulation (80 Marks)',
    focusTag: 'Board Simulation',
    generalInstructions: STANDARD_INSTRUCTIONS,
    sectionAMcqsHistory: [
      {
        qNumber: 1,
        id: 'sp3-q1',
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        questionType: 'Direct NCERT',
        question:
          'Who remarked famously during the 19th-century European revolutions: "When France sneezes, the rest of Europe catches cold"?',
        options: [
          'Giuseppe Mazzini',
          'Otto von Bismarck',
          'Duke Metternich',
          'Count Cavour',
        ],
        correctIndex: 2,
        explanation:
          'Austrian Chancellor Duke Metternich made this remark after the July 1830 revolution in France triggered uprisings across Europe.',
      },
      {
        qNumber: 2,
        id: 'sp3-q2',
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        questionType: 'Direct NCERT',
        question:
          'Who formed the Swaraj Party inside the Congress in 1923 arguing for entry into provincial councils to oppose British policies from within?',
        options: [
          'Jawaharlal Nehru and Subhas Chandra Bose',
          'C.R. Das and Motilal Nehru',
          'Lala Lajpat Rai and Bal Gangadhar Tilak',
          'Vallabhbhai Patel and Rajendra Prasad',
        ],
        correctIndex: 1,
        explanation:
          'C.R. Das and Motilal Nehru founded the Swaraj Party in 1923 to contest council elections after NCM was withdrawn.',
      },
      {
        qNumber: 3,
        id: 'sp3-q3',
        subject: 'History',
        chapterRef: 'Ch. 5 · Print Culture',
        questionType: 'Statement / Match',
        question:
          'Identify the correctly matched pair of historical publication and author/editor:',
        options: [
          'Gulamgiri — Kashibaba',
          'Kesari — Bal Gangadhar Tilak',
          'Bengal Gazette (1780) — Raja Rammohun Roy',
          'Istri Dharm Vichar — Pandita Ramabai',
        ],
        correctIndex: 1,
        explanation:
          'Bal Gangadhar Tilak edited Kesari (Marathi). Gulamgiri was by Jyotiba Phule; Bengal Gazette by James Augustus Hickey; Istri Dharm Vichar by Ram Chaddha.',
      },
      {
        qNumber: 4,
        id: 'sp3-q4',
        subject: 'History',
        chapterRef: 'Ch. 3 · Global World (1–1.3)',
        questionType: 'Direct NCERT',
        question:
          'Until well into the 18th century, which two Asian economies stood alongside Europe as the richest regions of world trade before China retreated into isolation?',
        options: [
          'Japan and Korea',
          'India and China',
          'Persia and Egypt',
          'Indonesia and Thailand',
        ],
        correctIndex: 1,
        explanation:
          'NCERT Ch. 3 notes that until the 18th century, China and India were among the world’s richest countries, dominating Asian trade.',
      },
    ],
    sectionASubjectiveHistory: [
      {
        qNumber: 5,
        id: 'sp3-q5',
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        marks: 2,
        wordLimit: 'Max 40 words',
        question:
          'Why did Mahatma Gandhi launch the Khilafat–Non-Cooperation alliance alongside Ali Brothers (Muhammad Ali and Shaukat Ali)?',
        markingPoints: [
          'Gandhiji saw the post-WWI fear over the harsh Ottoman peace treaty as a rare opportunity to unite Hindus and Muslims in a broad national movement.',
          'Together with the Khilafat Committee (Bombay 1919), he convinced Congress at Calcutta (Sept 1920) to launch Non-Cooperation for Khilafat and Swaraj.',
        ],
      },
      {
        qNumber: 6,
        id: 'sp3-q6',
        subject: 'History',
        chapterRef: 'Ch. 5 · Print Culture',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'Explain any three ways in which print culture created conditions conducive to the outbreak of the French Revolution in 1789.',
        markingPoints: [
          'Popularised Enlightenment writings (Voltaire, Rousseau) questioning sacred monarchy, Church dogma, and hereditary privilege in favour of reason.',
          'Created a vibrant public culture of dialogue and debate where citizens re-evaluated old norms and questioned absolute rule.',
          'Satirical cartoons and pamphlets mocked royal extravagance in contrast to starving commoners, eroding public loyalty to the Crown.',
        ],
      },
      {
        qNumber: 7,
        id: 'sp3-q7',
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        marks: 5,
        wordLimit: 'Max 120 words',
        question:
          'Trace the unification of Italy into a single nation-state by highlighting the distinct contributions of Giuseppe Mazzini, Count Cavour, and Giuseppe Garibaldi.',
        markingPoints: [
          'Fragmented Italy: Mid-19th-century Italy was divided into seven states; only Sardinia-Piedmont was ruled by an Italian princely house.',
          'Giuseppe Mazzini: Formed secret society "Young Italy" to spread unitary republican nationalism, though his 1831 & 1848 uprisings failed.',
          'Count Cavour (Chief Minister of Sardinia-Piedmont): Engineered a tactful diplomatic alliance with France and defeated Austrian forces in 1859.',
          'Giuseppe Garibaldi: Led armed volunteer "Red Shirts" into South Italy and the Kingdom of Two Sicilies (1860), winning peasant support to expel Spanish rulers.',
          'Culmination: Victor Emmanuel II was proclaimed King of united Italy in 1861.',
        ],
        orQuestion:
          'Describe the major provisions and national impact of the Rowlatt Act (1919) and explain why Gandhi called off the Non-Cooperation Movement in February 1922.',
        orMarkingPoints: [
          'Rowlatt Act (1919): Hurriedly passed through the Imperial Legislative Council despite united Indian opposition; gave government enormous powers to repress political activities and detain prisoners without trial for two years.',
          'Rowlatt Satyagraha & Jallianwala Bagh: Peaceful hartals (6 April 1919) were met with Martial Law in Amritsar and General Dyer’s massacre on 13 April 1919.',
          'Why NCM was withdrawn (Feb 1922): After a peaceful demonstration turned violent at Chauri Chaura (Gorakhpur, UP) leaving policemen dead, Gandhi felt satyagrahis needed proper training in non-violence before mass struggles.',
          'Withdrawal triggered debate inside Congress, leading C.R. Das and Motilal Nehru to form the Swaraj Party while younger leaders demanded Purna Swaraj.',
          'Shifted focus toward constructive rural work and preparing future disciplined Satyagrahas.',
        ],
      },
    ],
    sectionACaseHistory: {
      qNumber: 8,
      id: 'sp3-q8',
      subject: 'History',
      chapterRef: 'Ch. 1 · Nationalism in Europe',
      title: '1848 — The Revolution of the Liberals in Germany',
      passage:
        'Parallel to the revolts of starving workers and weavers in 1848, educated middle-class professionals, prosperous artisans, and businessmen across German states convened in Frankfurt to vote for an all-German National Assembly. Inside the Church of St. Paul on 18 May 1848, 831 elected representatives drafted a constitution establishing a German nation headed by a constitutional monarchy. Yet when the crown was offered to Prussian King Friedrich Wilhelm IV, he rejected it and joined conservative monarchs to disband the assembly.',
      subQuestions: [
        {
          label: '8.1',
          question: 'Where did the 831 elected representatives of the all-German National Assembly convene in May 1848?',
          marks: 1,
          answer: 'The Church of St. Paul in Frankfurt.',
        },
        {
          label: '8.2',
          question: 'Why did King Friedrich Wilhelm IV of Prussia reject the crown offered by the Frankfurt Parliament?',
          marks: 1,
          answer: 'Because it was an elected constitutional crown subject to a Parliament rather than hereditary divine authority.',
        },
        {
          label: '8.3',
          question: 'Identify two internal weaknesses—social and gender-related—that undermined the 1848 Frankfurt Parliament.',
          marks: 2,
          answer:
            'Middle-class deputies resisted the economic demands of workers and artisans, losing mass support; simultaneously, women who founded newspapers and associations were denied voting rights and admitted only as observers in the visitors’ gallery.',
        },
      ],
    },
    sectionAMapHistory: [
      {
        code: 'A',
        part: 'History (Q9 · Identify)',
        clue: 'Identify the northern Bihar district where Gandhiji inspired peasants to resist the oppressive indigo plantation system in 1917.',
        targetItemId: 'sat-champaran',
        options: ['Champaran', 'Chauri Chaura', 'Calcutta', 'Nagpur'],
        correctIndex: 0,
        answerName: 'Champaran (Bihar)',
        explanation: 'Champaran (1917) was Mahatma Gandhi’s first Satyagraha in India.',
      },
      {
        code: 'B',
        part: 'History (Q9 · Identify)',
        clue: 'Identify the Gujarat coastal village where Mahatma Gandhi broke the Salt Law on 6 April 1930.',
        targetItemId: 'sat-dandi',
        options: ['Ahmedabad', 'Kheda', 'Dandi', 'Madras'],
        correctIndex: 2,
        answerName: 'Dandi (Gujarat)',
        explanation: 'Gandhiji ended the 240-mile Salt March at Dandi on 6 April 1930.',
      },
    ],
    sectionBMcqsGeography: [
      {
        qNumber: 10,
        id: 'sp3-q10',
        subject: 'Geography',
        chapterRef: 'Ch. 6 · Resources & Development',
        questionType: 'Direct NCERT',
        question:
          'What critical insight did Mahatma Gandhi express with the words: "There is enough for everybody’s need and not for any body’s greed"?',
        options: [
          'Industrial mining should stop completely.',
          'Resource depletion arises mainly from selfish greed and exploitative modern technology rather than natural scarcity.',
          'Only rich nations have resource rights.',
          'Population growth cannot be managed.',
        ],
        correctIndex: 1,
        explanation:
          'Gandhiji warned against mass production driven by greed and urged production by the masses sustainably.',
      },
      {
        qNumber: 11,
        id: 'sp3-q11',
        subject: 'Geography',
        chapterRef: 'Ch. 7 · Forest & Wildlife',
        questionType: 'Direct NCERT',
        question:
          'More than half of India’s total forest area—regarded as the most valuable for wildlife and timber conservation—is classified under which category?',
        options: ['Unclassed Forests', 'Protected Forests', 'Reserved Forests', 'Village Commons'],
        correctIndex: 2,
        explanation:
          'Reserved Forests cover over half of India’s forest land and carry the strictest protection.',
      },
      {
        qNumber: 12,
        id: 'sp3-q12',
        subject: 'Geography',
        chapterRef: 'Ch. 8 · Water Resources',
        questionType: 'Direct NCERT',
        question:
          'The inter-state Krishna–Godavari water dispute primarily emerged because:',
        options: [
          'Odisha blocked Mahanadi tides.',
          'Karnataka and Andhra Pradesh objected to Maharashtra diverting Koyna water, reducing downstream river flow.',
          'Punjab stopped Sutlej winter canals.',
          'Rajasthan halted Sabarmati aquifers.',
        ],
        correctIndex: 1,
        explanation:
          'Karnataka and Andhra Pradesh opposed Maharashtra’s Koyna diversion project as it reduced downstream flow for farming and industry.',
      },
      {
        qNumber: 13,
        id: 'sp3-q13',
        subject: 'Geography',
        chapterRef: 'Ch. 9 · Agriculture',
        questionType: 'Statement / Match',
        question:
          'Why is Jute commonly referred to as the "Golden Fibre" of India, and which economic challenge threatens its market today?',
        options: [
          'It shines like gold; high production cost leads buyers toward cheaper synthetic nylon packing.',
          'It grows only in Rajasthan dunes; drought harms yield.',
          'It yields edible oil; excess exports caused scarcity.',
          'It requires 200 cm snowfall; climate warming harms it.',
        ],
        correctIndex: 0,
        explanation:
          'Golden lustre earns the nickname, while high cost exposes jute to stiff competition from synthetic fibres and nylon.',
      },
      {
        qNumber: 14,
        id: 'sp3-q14',
        subject: 'Geography',
        chapterRef: 'Ch. 10 · Minerals & Energy',
        questionType: 'Direct NCERT',
        question:
          'Which variety of coal has the highest carbon content (over 80%), burns cleanly with little smoke, and constitutes the highest-grade hard coal?',
        options: ['Peat', 'Lignite', 'Bituminous', 'Anthracite'],
        correctIndex: 3,
        explanation:
          'Anthracite is the highest-quality hard coal, superior in heating value to bituminous, lignite, and peat.',
      },
      {
        qNumber: 15,
        id: 'sp3-q15',
        subject: 'Geography',
        chapterRef: 'Ch. 11 · Manufacturing Industries',
        questionType: 'Assertion-Reason',
        question: 'Read Assertion (A) and Reason (R) carefully and pick the accurate answer.',
        assertion:
          'The Chhotanagpur plateau region has India’s highest concentration of integrated iron and steel plants.',
        reason:
          'The plateau offers low-cost iron ore, high-grade coking coal nearby, cheap labour, and vast domestic market access.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation:
          'Co-location of bulky iron ore, coking coal, limestone, and labour gives Chhotanagpur decisive cost advantages.',
      },
    ],
    sectionBSubjectiveGeography: [
      {
        qNumber: 16,
        id: 'sp3-q16',
        subject: 'Geography',
        chapterRef: 'Ch. 10 · Minerals & Energy',
        marks: 2,
        wordLimit: 'Max 40 words',
        question:
          'Distinguish between Ferrous and Non-Ferrous metallic minerals with one Indian example of each.',
        markingPoints: [
          'Ferrous minerals contain iron and form the base for metallurgical industries (examples: iron ore, manganese, chromite).',
          'Non-ferrous minerals do not contain iron yet are crucial for electrical, engineering, and alloy uses (examples: copper, bauxite, lead, zinc).',
        ],
      },
      {
        qNumber: 17,
        id: 'sp3-q17',
        subject: 'Geography',
        chapterRef: 'Ch. 9 · Agriculture',
        marks: 5,
        wordLimit: 'Max 120 words',
        question:
          'Describe five major institutional and technological reforms introduced in India since Independence to transform agriculture and support farmers.',
        markingPoints: [
          'Land Reforms: Abolition of zamindari, collectivisation, and consolidation of fragmented landholdings prioritised after 1947.',
          'Green & White Revolutions (1960s–70s): High-yielding seeds, chemical fertilisers, and cooperative dairy ("Operation Flood") boosted food and milk output.',
          'Risk & Credit Support (1980s–90s): Crop insurance against drought/flood/fire, Grameen Banks, and Kisan Credit Card (KCC) plus Personal Accident Insurance Scheme (PAIS).',
          'Market & Price Shield: Government announces Minimum Support Price (MSP) and procurement prices to protect farmers from middlemen exploitation.',
          'Weather & Extension Bulletins: Special weather reports and agricultural broadcasts on radio and television.',
        ],
        orQuestion:
          'Compare Alluvial Soil and Laterite Soil across five parameters: formation process, nutrient profile, regional distribution, fertility, and suitable crops.',
        orMarkingPoints: [
          'Formation: Alluvial is deposited by Indus–Ganga–Brahmaputra rivers; Laterite forms via intense leaching under high tropical temperature and heavy rain.',
          'Nutrients: Alluvial is rich in potash, phosphoric acid, and lime; Laterite is acidic (pH < 6.0) and generally poor in plant nutrients/humus unless forested.',
          'Distribution: Alluvial covers the Northern Plains and eastern river deltas; Laterite occurs in coastal Karnataka/Kerala, Odisha, and Meghalaya hills.',
          'Fertility: Alluvial is intensely cultivated and highly fertile (Khadar fresher than Bhangar); Laterite requires heavy manuring and soil conservation.',
          'Crops: Alluvial grows paddy, wheat, sugarcane, and pulses; Laterite supports tea, coffee (Karnataka/Kerala/TN), and cashew nuts.',
        ],
      },
    ],
    sectionBCaseGeography: {
      qNumber: 18,
      id: 'sp3-q18',
      subject: 'Geography',
      chapterRef: 'Ch. 6 · Resources & Development',
      title: 'Agenda 21, Resource Planning, and Land Degradation',
      passage:
        'Unplanned exploitation of soil, water, and mineral wealth creates two opposite crises simultaneously: rapid resource depletion in the hands of a few and severe ecological imbalance for all. Following the 1992 Rio Earth Summit’s Agenda 21 framework, sustainable resource planning insists on balancing current economic output with future planetary health while empowering local municipalities to prepare tailored conservation blueprints.',
      subQuestions: [
        {
          label: '18.1',
          question: 'Which state experiences widespread land degradation primarily due to over-grazing?',
          marks: 1,
          answer: 'Gujarat, Rajasthan, Madhya Pradesh, or Maharashtra.',
        },
        {
          label: '18.2',
          question: 'List the three sequential steps involved in systematic Resource Planning in India.',
          marks: 1,
          answer:
            '(i) Identification & inventory via surveying/mapping; (ii) Evolving a planning structure with technology & institutions; (iii) Matching resource plans with national development plans.',
        },
        {
          label: '18.3',
          question: 'Explain two objectives of Agenda 21 adopted at the 1992 Rio de Janeiro Earth Summit.',
          marks: 2,
          answer:
            'To achieve global sustainable development by combating environmental damage, poverty, and disease through global cooperation, and ensuring every local government draws up its own local Agenda 21.',
        },
      ],
    },
    sectionBMapGeography: [
      {
        code: 'i',
        part: 'Geography (Q19 · Locate & Label — Any 3 of 4)',
        clue: 'Locate the Sardar Sarovar multi-purpose project built across the Narmada river.',
        targetItemId: 'dam-sardar',
        options: ['Sardar Sarovar', 'Nagarjuna Sagar', 'Hirakud', 'Tungabhadra'],
        correctIndex: 0,
        answerName: 'Sardar Sarovar Dam (Gujarat)',
        explanation: 'Major Narmada river dam supplying water to Gujarat, MP, Maharashtra, and Rajasthan.',
      },
      {
        code: 'ii',
        part: 'Geography (Q19 · Locate & Label — Any 3 of 4)',
        clue: 'Locate the Tamil Nadu brown coal (lignite) reserve used for power generation.',
        targetItemId: 'coal-neyveli',
        options: ['Raniganj', 'Bokaro', 'Talcher', 'Neyveli'],
        correctIndex: 3,
        answerName: 'Neyveli Lignite Field (Tamil Nadu)',
        explanation: 'Principal lignite coal reserve in Tamil Nadu.',
      },
      {
        code: 'iii',
        part: 'Geography (Q19 · Locate & Label — Any 3 of 4)',
        clue: 'Locate the Tamil Nadu city widely dubbed the "Manchester of South India" for cotton textiles.',
        targetItemId: 'cot-coimbatore',
        options: ['Kanpur', 'Coimbatore', 'Surat', 'Indore'],
        correctIndex: 1,
        answerName: 'Coimbatore (Tamil Nadu)',
        explanation: 'Dense spinning & cotton textile cluster in western Tamil Nadu.',
      },
      {
        code: 'iv',
        part: 'Geography (Q19 · Locate & Label — Any 3 of 4)',
        clue: 'Locate the eastern international airport located at Dum Dum, Kolkata named after Netaji Subhash Chandra Bose.',
        targetItemId: 'air-kolkata',
        options: ['Raja Sansi', 'Meenambakkam', 'Netaji Subhash Chandra Bose', 'Rajiv Gandhi'],
        correctIndex: 2,
        answerName: 'Kolkata — Netaji Subhash Chandra Bose Airport (West Bengal)',
        explanation: 'Eastern international aviation hub in West Bengal.',
      },
    ],
    sectionCMcqsPolSci: [
      {
        qNumber: 20,
        id: 'sp3-q20',
        subject: 'Political Science',
        chapterRef: 'Ch. 13 · Power-sharing',
        questionType: 'Direct NCERT',
        question:
          'A coalition cabinet comprising two ideologically distinct parties jointly agreeing to a Common Minimum Programme exemplifies which form of power-sharing?',
        options: [
          'Horizontal division',
          'Power-sharing among political parties, pressure groups, and movements',
          'Majoritarian unitary domination',
          'Vertical judicial oversight',
        ],
        correctIndex: 1,
        explanation:
          'Coalition alliances share executive power directly across competing political parties.',
      },
      {
        qNumber: 21,
        id: 'sp3-q21',
        subject: 'Political Science',
        chapterRef: 'Ch. 14 · Federalism',
        questionType: 'Statement / Match',
        question:
          'Before 1990, Centre–State relations in India were heavily influenced by single-party dominance. What transformative change strengthened Indian federalism after 1990?',
        options: [
          'States were stripped of legislative lists.',
          'The rise of coalition governments at the Centre compelled respect for regional parties and state autonomy.',
          'The Supreme Court abolished State High Courts.',
          'Municipalities replaced State Assemblies.',
        ],
        correctIndex: 1,
        explanation:
          'Coalition governments post-1990 relied on regional allies, curbing arbitrary use of Article 356 dismissals.',
      },
      {
        qNumber: 22,
        id: 'sp3-q22',
        subject: 'Political Science',
        chapterRef: 'Ch. 16 · Political Parties',
        questionType: 'Direct NCERT',
        question:
          'What was the objective of the Supreme Court’s mandatory affidavit order for every election candidate in India?',
        options: [
          'To ban independent candidates from Parliament',
          'To compel every candidate to disclose personal assets and pending criminal cases to voters publicly',
          'To restrict party manifestos to two pages',
          'To introduce compulsory state funding',
        ],
        correctIndex: 1,
        explanation:
          'Mandatory SC affidavits curb money and muscle power by letting voters see financial and criminal disclosures.',
      },
      {
        qNumber: 23,
        id: 'sp3-q23',
        subject: 'Political Science',
        chapterRef: 'Ch. 17 · Outcomes of Democracy',
        questionType: 'Assertion-Reason',
        question: 'Evaluate Assertion (A) and Reason (R).',
        assertion:
          'Continuous complaints and rising expectations from citizens are actually a sign of democratic success rather than failure.',
        reason:
          'Public expression of dissatisfaction shows people have transformed from passive subjects into aware citizens who expect governance accountability.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation:
          'As democracies pass one test, citizens raise new expectations—turning passive subjects into active citizens.',
      },
    ],
    sectionCSubjectivePolSci: [
      {
        qNumber: 24,
        id: 'sp3-q24',
        subject: 'Political Science',
        chapterRef: 'Ch. 15 · Gender, Religion & Caste',
        marks: 2,
        wordLimit: 'Max 40 words',
        question:
          'Give two reasons why the mere existence of caste diversity does not automatically ruin Indian politics, and how politics also reshapes caste.',
        markingPoints: [
          'Each caste group expands horizontally by absorbing neighbouring sub-castes and bargaining with other castes to build winning majorities.',
          'Political mobilisation has enabled previously excluded backward and Dalit castes to demand dignity, land, and educational access.',
        ],
      },
      {
        qNumber: 25,
        id: 'sp3-q25',
        subject: 'Political Science',
        chapterRef: 'Ch. 13 · Power-sharing',
        marks: 2,
        wordLimit: 'Max 40 words',
        question:
          'Why is horizontal distribution of power often referred to as a system of "Checks and Balances"?',
        markingPoints: [
          'Power is shared horizontally among legislature, executive, and judiciary placed at the same level.',
          'Each organ monitors and limits the others (e.g., Parliament questions ministers; courts review executive laws), preventing unlimited concentration of power.',
        ],
      },
      {
        qNumber: 26,
        id: 'sp3-q26',
        subject: 'Political Science',
        chapterRef: 'Ch. 17 · Outcomes of Democracy',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'State the two essential conditions a democracy must fulfil to accommodate deep social diversity peacefully.',
        markingPoints: [
          'Majority–Minority Cooperation: Democracy is not brute rule by majority opinion; the majority must always work with minorities so government reflects general public interest.',
          'Non-Permanent Majority: Rule by majority must not solidify into permanent rule by a religious, racial, or linguistic community—every citizen must always have a chance of being in the majority at different times.',
          'Recognising differences openly prevents explosive resentment.',
        ],
      },
      {
        qNumber: 27,
        id: 'sp3-q27',
        subject: 'Political Science',
        chapterRef: 'Ch. 16 · Political Parties',
        marks: 5,
        wordLimit: 'Max 120 words',
        question:
          'Explain four major internal challenges currently confronting political parties in India and suggest one concrete institutional reform for each.',
        markingPoints: [
          'Lack of Internal Democracy: Concentration of power at the top with no membership registers or internal polls -> Enact a law requiring open membership rolls and regular internal party elections.',
          'Dynastic Succession: Unfair elevation of leaders’ family members over loyal grassroots workers -> Independent party authority and merit-based internal primaries.',
          'Money & Muscle Power: Parties field wealthy or criminal-record candidates in tight races -> Strict enforcement of Election Commission expenditure ceilings and state funding of elections.',
          'Lack of Meaningful Choice: Ideological convergence leaves voters with weak alternatives -> Mandate diverse programmatic policy debates and give one-third party tickets to women.',
          'Citizen Vigilance: Active media scrutiny, petitions, and voter awareness keep party leaders accountable.',
        ],
        orQuestion:
          'Explain how legislative powers are constitutionally distributed between the Union and State Governments in India, including how disputes and new subjects are settled.',
        orMarkingPoints: [
          'Union List: Subjects of national importance requiring uniform nationwide policy—defence, foreign affairs, banking, communications, currency (Union Parliament legislates alone).',
          'State List: Regional and local matters—police, trade, commerce, agriculture, irrigation (State Legislatures legislate alone).',
          'Concurrent List: Subjects of shared interest—education, forests, trade unions, marriage, adoption, succession (both can make laws).',
          'Conflict Rule: Whenever a State law and Union law clash on a Concurrent List subject, the Union law prevails.',
          'Residuary Subjects & Umpire: Post-1950 subjects like computer software fall under Union Residuary powers; the Supreme Court resolves any Union–State constitutional dispute.',
        ],
      },
    ],
    sectionCCasePolSci: {
      qNumber: 28,
      id: 'sp3-q28',
      subject: 'Political Science',
      chapterRef: 'Ch. 14 · Federalism',
      title: 'Rural & Urban Local Self-Government Under the 1992 Decentralisation Act',
      passage:
        'Before 1992, Panchayats and Municipalities existed in name but lacked regular elections, guaranteed funds, and constitutional protection. The landmark 1992 Amendment transformed local bodies into India’s third tier of democracy. Rural village groups now meet periodically in the Gram Sabha to approve annual village budgets and audit Panchayat accounts, bringing governance directly to residents’ doorsteps.',
      subQuestions: [
        {
          label: '28.1',
          question: 'Who is the elected political chairperson of a Municipal Corporation in a major city?',
          marks: 1,
          answer: 'The Mayor.',
        },
        {
          label: '28.2',
          question: 'What is the collective district-level body sitting above Panchayat Samitis (blocks) in rural India?',
          marks: 1,
          answer: 'Zilla Parishad.',
        },
        {
          label: '28.3',
          question: 'Mention one major achievement and one persisting limitation of local self-government in India today.',
          marks: 2,
          answer:
            'Achievement: Deepened democracy with ~36 lakh elected local representatives including >10 lakh women. Limitation: Most state governments still hesitate to transfer adequate revenue powers and Gram Sabhas meet irregularly.',
        },
      ],
    },
    sectionDMcqsEconomics: [
      {
        qNumber: 29,
        id: 'sp3-q29',
        subject: 'Economics',
        chapterRef: 'Ch. 18 · Development',
        questionType: 'Direct NCERT',
        question:
          'Why might a hydropower dam project appear as "Development" to industrialists yet "Destruction" to displaced forest communities?',
        options: [
          'Because electricity cannot power factories.',
          'Because different groups hold conflicting developmental goals depending on their life situations.',
          'Because GDP counts only farming.',
          'Because industrialists dislike electricity.',
        ],
        correctIndex: 1,
        explanation:
          'Different persons hold not only different but sometimes directly conflicting developmental goals.',
      },
      {
        qNumber: 30,
        id: 'sp3-q30',
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors of Economy',
        questionType: 'Statement / Match',
        question:
          'Which pair correctly classifies an economic activity as Secondary Sector vs Tertiary Sector?',
        options: [
          'Dairy farming = Secondary; Sugar milling = Tertiary',
          'Cotton spinning mill = Secondary; Banking & Transport = Tertiary',
          'Fishing = Secondary; Coal mining = Tertiary',
          'Teaching = Secondary; Biscuit baking = Tertiary',
        ],
        correctIndex: 1,
        explanation:
          'Spinning mills manufacture physical yarn (Secondary), while banking and transport deliver services (Tertiary).',
      },
      {
        qNumber: 31,
        id: 'sp3-q31',
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        questionType: 'Assertion-Reason',
        question: 'Evaluate Assertion (A) and Reason (R).',
        assertion:
          'Demand deposits held in commercial banks share the essential features of money alongside cash.',
        reason:
          'Cheques drawn against demand deposits settle payments directly without requiring physical currency notes.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation:
          'Demand deposits can be withdrawn on demand and settled via cheques/digital payments just like cash.',
      },
      {
        qNumber: 32,
        id: 'sp3-q32',
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        questionType: 'Direct NCERT',
        question:
          'Why does collateral act as the main stumbling block preventing poor landless households from accessing bank credit?',
        options: [
          'Banks charge higher interest than moneylenders.',
          'Poor families rarely own assets like land titles, houses, or fixed deposits to pledge as lender security.',
          'Banks ban rural deposits.',
          'Poor borrowers refuse long repayment periods.',
        ],
        correctIndex: 1,
        explanation:
          'Absence of marketable assets (collateral) and proper salary records excludes poor borrowers from routine bank lending.',
      },
      {
        qNumber: 33,
        id: 'sp3-q33',
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors of Economy',
        questionType: 'Direct NCERT',
        question:
          'To measure a country’s Gross Domestic Product (GDP) accurately without double counting, economists sum the market value of:',
        options: [
          'All intermediate raw materials plus finished items',
          'Only final goods and services produced within the country during a specific year',
          'Only agricultural harvests sold abroad',
          'All bank deposits held in cities',
        ],
        correctIndex: 1,
        explanation:
          'GDP counts only final goods and services because intermediate inputs are already embedded in final prices.',
      },
      {
        qNumber: 34,
        id: 'sp3-q34',
        subject: 'Economics',
        chapterRef: 'Ch. 21 · Globalisation (2 Subtopics)',
        questionType: 'Direct NCERT',
        question:
          'Suppose the Government of India imposes a high customs tariff on imported toys. What economic policy tool is being applied?',
        options: ['Trade Barrier', 'Microfinance', 'Demand Deposit', 'Public Distribution'],
        correctIndex: 0,
        explanation:
          'Tax on imports is an example of a trade barrier used by governments to regulate foreign trade.',
      },
    ],
    sectionDSubjectiveEconomics: [
      {
        qNumber: 35,
        id: 'sp3-q35',
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'Explain how money resolves the problem of "double coincidence of wants" inherent in a barter exchange system.',
        markingPoints: [
          'Under barter, both parties must agree to sell and buy each other’s exact goods simultaneously (e.g., shoe seller finding a wheat farmer wanting shoes).',
          'Money acts as an intermediate medium of exchange: the shoe seller receives money from anyone buying shoes and uses it freely to buy wheat anywhere.',
          'Eliminates direct matching hurdles and expands trade specialization.',
        ],
      },
      {
        qNumber: 36,
        id: 'sp3-q36',
        subject: 'Economics',
        chapterRef: 'Ch. 18 · Development',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'Why is Per Capita Income considered useful for comparing countries, yet insufficient on its own to measure human well-being?',
        markingPoints: [
          'Useful: Normalises national income by population size, letting large and small countries be compared fairly (World Bank WDR benchmark).',
          'Hides Inequality: Average income conceals whether wealth is shared equitably or concentrated in a tiny elite.',
          'Ignores Non-Income Aspects: Excludes literacy, healthcare, infant mortality, dignity, and clean environment tracked by UNDP’s HDI.',
        ],
      },
      {
        qNumber: 37,
        id: 'sp3-q37',
        subject: 'Economics',
        chapterRef: 'Ch. 21 · Globalisation (2 Subtopics)',
        marks: 3,
        wordLimit: 'Max 60 words',
        question:
          'Define Globalisation and identify three major factors that accelerated global economic integration over the past half-century.',
        markingPoints: [
          'Globalisation: Rapid integration or interconnection between countries via foreign trade and foreign investment by multinational corporations.',
          'Factor 1 (Technology): Cheaper container shipping and fast ICT/Internet telecommunications.',
          'Factor 2 (Liberalisation): Removal of post-1991 trade barriers and import quotas enabling freer movement of goods, services, and capital.',
        ],
      },
      {
        qNumber: 38,
        id: 'sp3-q38',
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors of Economy',
        marks: 5,
        wordLimit: 'Max 120 words',
        question:
          'How can government policy and local infrastructure create sustainable rural and semi-urban jobs beyond temporary relief schemes like MGNREGA? Suggest five actionable measures.',
        markingPoints: [
          'Irrigation Canals & Wells: Building local canals and check-dams lets smallholder families cultivate a second Rabi crop, doubling farm labour days.',
          'Rural Storage & Roads: Cold storage warehouses and all-weather village roads generate transport and trading jobs while preventing spoilage.',
          'Cheap Formal Credit: Local banks lending at low rates help farmers buy improved seeds, pump sets, and livestock rather than losing profits to moneylenders.',
          'Agro-Based Semi-Rural Industries: Promoting dal mills, honey collection centres near forests, and vegetable-processing plants employs surplus rural youth locally.',
          'Schools, Clinics & Regional Tourism: Expanding rural schooling, primary healthcare centres, and heritage eco-tourism creates lasting teaching, nursing, and service livelihoods.',
        ],
        orQuestion:
          'Explain why formal banking credit needs to expand rapidly in rural India and outline four concrete steps to make bank loans reach poorer households.',
        orMarkingPoints: [
          'Need to Expand: Cheap formal credit rescues poor farmers and workers from predatory informal interest rates (reducing debt-traps and leaving higher surplus income).',
          'Step 1 (Wider Rural Branch & Cooperative Reach): Expand bank branches and primary agricultural cooperative societies into unbanked villages.',
          'Step 2 (RBI Priority Supervision): Enforce RBI mandates ensuring banks direct credit toward small cultivators, artisans, and low-income enterprises rather than solely rich urban firms.',
          'Step 3 (SHG Linkage): Finance collateral-free group loans to disciplined women’s Self-Help Groups.',
          'Step 4 (Simplified Documentation): Replace intimidating paperwork with simple regional-language loan forms and transparent schedules.',
        ],
      },
    ],
  },
];
