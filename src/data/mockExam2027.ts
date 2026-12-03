import { ChapterMcq, SubjectName } from '../types/syllabus';

export interface SubjectiveMockQuestion {
  id: string;
  qNumber: number;
  section: 'B' | 'C' | 'D';
  marks: 2 | 3 | 5;
  subject: SubjectName;
  chapterRef: string;
  wordLimit: string;
  question: string;
  orQuestion?: string;
  markingPoints: string[];
  orMarkingPoints?: string[];
}

export interface CaseSubQuestion {
  label: string; // e.g. '34.1'
  marks: 1 | 2;
  question: string;
  answer: string;
}

export interface CaseStudyMockQuestion {
  id: string;
  qNumber: number;
  marks: 4;
  subject: SubjectName;
  chapterRef: string;
  title: string;
  passage: string;
  subQuestions: CaseSubQuestion[];
}

export interface MapMockPrompt {
  id: string;
  code: string; // 'A', 'B', 'i', 'ii', 'iii', 'iv'
  part: 'History (37a · 2 Marks)' | 'Geography (37b · Any 3 of 4 · 3 Marks)';
  clue: string;
  targetItemId: string;
  distractorIds: string[];
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

// SECTION A: 20 MCQs (1 Mark each = 20 Marks) — Strictly 2026-27 Board Syllabus
export const MOCK_SECTION_A: {
  qNumber: number;
  subject: SubjectName;
  chapterRef: string;
  mcq: ChapterMcq;
}[] = [
  {
    qNumber: 1,
    subject: 'History',
    chapterRef: 'Ch. 1',
    mcq: {
      id: 'mock-a1',
      number: 1,
      type: 'Direct NCERT',
      question:
        'Who among the following hosted the Congress of Vienna in 1815 and described Giuseppe Mazzini as "the most dangerous enemy of our social order"?',
      options: [
        'Otto von Bismarck',
        'Duke Metternich',
        'Count Camillo de Cavour',
        'Kaiser William I',
      ],
      correctIndex: 1,
      explanation: 'Austrian Chancellor Duke Metternich hosted the 1815 Congress of Vienna and feared Mazzini’s democratic-republican vision.',
    },
  },
  {
    qNumber: 2,
    subject: 'History',
    chapterRef: 'Ch. 2',
    mcq: {
      id: 'mock-a2',
      number: 2,
      type: 'Statement / Match',
      question:
        'Arrange the following events in the correct chronological sequence: (I) Chauri Chaura incident (II) Poona Pact (III) Jallianwala Bagh massacre (IV) Dandi Salt March',
      options: [
        'III – I – IV – II',
        'I – III – IV – II',
        'III – IV – I – II',
        'IV – III – I – II',
      ],
      correctIndex: 0,
      explanation: 'Jallianwala Bagh (Apr 1919) → Chauri Chaura (Feb 1922) → Dandi March (Mar–Apr 1930) → Poona Pact (Sept 1932).',
    },
  },
  {
    qNumber: 3,
    subject: 'History',
    chapterRef: 'Ch. 3 (1–1.3)',
    mcq: {
      id: 'mock-a3',
      number: 3,
      type: 'Direct NCERT',
      question:
        'Before the mid-sixteenth century conquest of the Americas, which deadly European disease proved more decisive than guns because indigenous populations lacked immunity?',
      options: ['Cholera', 'Smallpox', 'Plague', 'Malaria'],
      correctIndex: 1,
      explanation: 'Smallpox germs spread deep into the American continent ahead of European armies, wiping out whole communities.',
    },
  },
  {
    qNumber: 4,
    subject: 'History',
    chapterRef: 'Ch. 5',
    mcq: {
      id: 'mock-a4',
      number: 4,
      type: 'Statement / Match',
      question:
        'Match the Indian social reformer/writer with their published work: (a) Jyotiba Phule, (b) Rashsundari Debi, (c) Rammohun Roy, (d) Kashibaba',
      options: [
        'a–Gulamgiri, b–Amar Jiban, c–Sambad Kaumudi, d–Chhote Aur Bade Ka Sawal',
        'a–Sambad Kaumudi, b–Amar Jiban, c–Gulamgiri, d–Kesari',
        'a–Gulamgiri, b–Stripurushtulna, c–Bengal Gazette, d–Chhote Aur Bade Ka Sawal',
        'a–Amar Jiban, b–Gulamgiri, c–Sambad Kaumudi, d–Diamond Sutra',
      ],
      correctIndex: 0,
      explanation: 'Phule (Gulamgiri, 1871), Rashsundari Debi (Amar Jiban, 1876), Rammohun Roy (Sambad Kaumudi, 1821), Kashibaba (1938).',
    },
  },
  {
    qNumber: 5,
    subject: 'History',
    chapterRef: 'Ch. 2',
    mcq: {
      id: 'mock-a5',
      number: 5,
      type: 'Map / Source Clue',
      question:
        'Who painted the famous ascetic figure of "Bharat Mata" in 1905 holding learning, food, and clothing, appearing calm, composed, and divine?',
      options: [
        'Raja Ravi Varma',
        'Bankim Chandra Chattopadhyay',
        'Abanindranath Tagore',
        'Nandalal Bose',
      ],
      correctIndex: 2,
      explanation: 'Abanindranath Tagore painted Bharat Mata in 1905 during the Swadeshi movement.',
    },
  },
  {
    qNumber: 6,
    subject: 'Geography',
    chapterRef: 'Ch. 6',
    mcq: {
      id: 'mock-a6',
      number: 6,
      type: 'Direct NCERT',
      question:
        'Which soil type is formed due to intense leaching in areas with high temperature and heavy rainfall, and is well-suited for cashew nuts in southern India?',
      options: ['Alluvial soil', 'Black soil', 'Laterite soil', 'Arid soil'],
      correctIndex: 2,
      explanation: 'Laterite ("later" = brick) develops under intense tropical leaching and supports tea, coffee, and cashew nuts.',
    },
  },
  {
    qNumber: 7,
    subject: 'Geography',
    chapterRef: 'Ch. 7',
    mcq: {
      id: 'mock-a7',
      number: 7,
      type: 'Direct NCERT',
      question:
        'Which Indian state holds the largest area under "Permanent Forest Estates" (Reserved and Protected forests combined)?',
      options: ['Odisha', 'Madhya Pradesh', 'Uttarakhand', 'Assam'],
      correctIndex: 1,
      explanation: 'Madhya Pradesh has the largest area under permanent forests (~75% of its total forest area).',
    },
  },
  {
    qNumber: 8,
    subject: 'Geography',
    chapterRef: 'Ch. 8',
    mcq: {
      id: 'mock-a8',
      number: 8,
      type: 'Direct NCERT',
      question:
        'In which state is the 200-year-old system of tapping stream and spring water using bamboo pipes ("Bamboo Drip Irrigation") practised?',
      options: ['Mizoram', 'Meghalaya', 'Himachal Pradesh', 'Kerala'],
      correctIndex: 1,
      explanation: 'Bamboo drip irrigation is widely practised in Meghalaya to irrigate black pepper and betel leaf crops.',
    },
  },
  {
    qNumber: 9,
    subject: 'Geography',
    chapterRef: 'Ch. 9',
    mcq: {
      id: 'mock-a9',
      number: 9,
      type: 'Assertion-Reason',
      question:
        'Read Assertion (A) and Reason (R) carefully and choose the correct option.',
      assertion:
        'Pulses are predominantly grown in rotation with other crops by Indian farmers.',
      reason:
        'All leguminous pulse crops—except arhar (tur)—help restore soil fertility by fixing nitrogen from the air.',
      options: [
        'Both A and R are true, and R is the correct explanation of A.',
        'Both A and R are true, but R is not the correct explanation of A.',
        'A is true, but R is false.',
        'A is false, but R is true.',
      ],
      correctIndex: 0,
      explanation: 'Nitrogen fixation by leguminous pulses restores soil fertility in crop rotation.',
    },
  },
  {
    qNumber: 10,
    subject: 'Geography',
    chapterRef: 'Ch. 10',
    mcq: {
      id: 'mock-a10',
      number: 10,
      type: 'Map / Source Clue',
      question:
        'Which mineral belt exports super high-grade hematite iron ore from the Bailadila hills to Japan and South Korea via Visakhapatnam port?',
      options: [
        'Odisha–Jharkhand belt',
        'Durg–Bastar–Chandrapur belt',
        'Ballari–Chitradurga–Tumakuru belt',
        'Maharashtra–Goa belt',
      ],
      correctIndex: 1,
      explanation: 'Bailadila lies in Bastar district (Chhattisgarh) inside the Durg–Bastar–Chandrapur belt.',
    },
  },
  {
    qNumber: 11,
    subject: 'Political Science',
    chapterRef: 'Ch. 13',
    mcq: {
      id: 'mock-a11',
      number: 11,
      type: 'Direct NCERT',
      question:
        'Why did Belgian leaders amend their Constitution four times between 1970 and 1993?',
      options: [
        'To establish Dutch as the sole official language',
        'To enable every linguistic community to live together harmoniously within the same country',
        'To abolish state governments and centralise authority in Brussels',
        'To join France and the Netherlands as one federation',
      ],
      correctIndex: 1,
      explanation: 'Four constitutional amendments crafted an innovative accommodation model sharing power equitably.',
    },
  },
  {
    qNumber: 12,
    subject: 'Political Science',
    chapterRef: 'Ch. 14',
    mcq: {
      id: 'mock-a12',
      number: 12,
      type: 'Direct NCERT',
      question:
        'If there is a conflict between a law made by the Union Government and a law made by a State Government on a subject in the Concurrent List (such as Education or Forests), which law prevails?',
      options: [
        'The State Government law always prevails',
        'The law made by the Union Government prevails',
        'Both laws are automatically repealed',
        'The Governor decides without judicial review',
      ],
      correctIndex: 1,
      explanation: 'On Concurrent List subjects, if central and state laws conflict, the Union law prevails.',
    },
  },
  {
    qNumber: 13,
    subject: 'Political Science',
    chapterRef: 'Ch. 15',
    mcq: {
      id: 'mock-a13',
      number: 13,
      type: 'Assertion-Reason',
      question:
        'Read Assertion (A) and Reason (R) carefully and choose the correct option.',
      assertion:
        'The Indian Constitution allows the State to intervene in religious matters in order to ensure equality within religious communities.',
      reason:
        'Indian secularism treats religion strictly as a private matter where the State can never reform practices like untouchability.',
      options: [
        'Both A and R are true, and R is the correct explanation of A.',
        'Both A and R are true, but R is not the correct explanation of A.',
        'A is true, but R is false.',
        'A is false, but R is true.',
      ],
      correctIndex: 2,
      explanation: 'A is true, while R is false—India explicitly banned untouchability through state constitutional intervention.',
    },
  },
  {
    qNumber: 14,
    subject: 'Political Science',
    chapterRef: 'Ch. 16',
    mcq: {
      id: 'mock-a14',
      number: 14,
      type: 'Direct NCERT',
      question:
        'Which institution in India passed an order requiring every candidate contesting elections to file an affidavit detailing property and pending criminal cases?',
      options: [
        'The Lok Sabha Speaker',
        'The Supreme Court of India',
        'The NITI Aayog',
        'The Finance Commission',
      ],
      correctIndex: 1,
      explanation: 'The Supreme Court passed this order to curb the influence of money and criminals in elections.',
    },
  },
  {
    qNumber: 15,
    subject: 'Political Science',
    chapterRef: 'Ch. 17',
    mcq: {
      id: 'mock-a15',
      number: 15,
      type: 'Statement / Match',
      question:
        'Which statement best reflects the core NCERT finding on "Outcomes of Democracy"?',
      options: [
        'Democracies always achieve faster GDP growth than dictatorships',
        'Democracy is a legitimate, accountable government that enhances citizen dignity, even if economic inequalities persist',
        'Democracies completely eliminate corruption within five years',
        'Majoritarian rule by one religious community is essential for democratic stability',
      ],
      correctIndex: 1,
      explanation: 'Democracy excels in legitimacy, accountability, and dignity while facing real challenges in reducing wealth inequality.',
    },
  },
  {
    qNumber: 16,
    subject: 'Economics',
    chapterRef: 'Ch. 18',
    mcq: {
      id: 'mock-a16',
      number: 16,
      type: 'Direct NCERT',
      question:
        'Suppose four families in Country X earn ₹4,000, ₹7,000, ₹3,000, and ₹6,000 respectively. What is the average (per capita) income of Country X?',
      options: ['₹4,500', '₹5,000', '₹5,500', '₹6,000'],
      correctIndex: 1,
      explanation: 'Total income = 4000 + 7000 + 3000 + 6000 = ₹20,000 ÷ 4 = ₹5,000.',
    },
  },
  {
    qNumber: 17,
    subject: 'Economics',
    chapterRef: 'Ch. 19',
    mcq: {
      id: 'mock-a17',
      number: 17,
      type: 'Statement / Match',
      question:
        'Which pair of workers belongs strictly to the UNORGANISED sector?',
      options: [
        'A government school teacher and an Indian Railways loco pilot',
        'A casual construction labourer and a headload street vendor',
        'A software engineer at an MNC and a public sector bank manager',
        'A factory inspector and a hospital nurse on regular payroll',
      ],
      correctIndex: 1,
      explanation: 'Casual construction workers and street vendors operate outside formal employment protection, paid leave, and fixed hours.',
    },
  },
  {
    qNumber: 18,
    subject: 'Economics',
    chapterRef: 'Ch. 20',
    mcq: {
      id: 'mock-a18',
      number: 18,
      type: 'Assertion-Reason',
      question:
        'Read Assertion (A) and Reason (R) carefully and choose the correct option.',
      assertion:
        'Cheap and affordable credit is crucial for the country’s development.',
      reason:
        'High interest rates charged by informal moneylenders leave borrowers with less income and can push them into a debt-trap.',
      options: [
        'Both A and R are true, and R is the correct explanation of A.',
        'Both A and R are true, but R is not the correct explanation of A.',
        'A is true, but R is false.',
        'A is false, but R is true.',
      ],
      correctIndex: 0,
      explanation: 'Affordable formal credit enables higher farm/business earnings without trapping households in debt.',
    },
  },
  {
    qNumber: 19,
    subject: 'Economics',
    chapterRef: 'Ch. 20',
    mcq: {
      id: 'mock-a19',
      number: 19,
      type: 'Direct NCERT',
      question:
        'In a rural Self-Help Group (SHG), who takes the important decisions regarding savings and loan activities?',
      options: [
        'The local village moneylender',
        'The Reserve Bank of India directly',
        'The group members themselves',
        'The District Collector',
      ],
      correctIndex: 2,
      explanation: 'SHG members themselves decide on purpose, amount, interest rate, and repayment schedule of loans.',
    },
  },
  {
    qNumber: 20,
    subject: 'Economics',
    chapterRef: 'Ch. 21 (2 Subtopics)',
    mcq: {
      id: 'mock-a20',
      number: 20,
      type: 'Direct NCERT',
      question:
        'Which policy change introduced in India around 1991 removed government-imposed barriers on foreign trade and foreign investment?',
      options: [
        'Collectivisation',
        'Liberalisation',
        'Nationalisation',
        'Protectionism',
      ],
      correctIndex: 1,
      explanation: 'Removing barriers or restrictions set by the government on trade and investment is known as liberalisation.',
    },
  },
];

// SECTION B: 4 Very Short Answer Questions (4 × 2 = 8 Marks)
export const MOCK_SECTION_B: SubjectiveMockQuestion[] = [
  {
    id: 'mock-b21',
    qNumber: 21,
    section: 'B',
    marks: 2,
    subject: 'History',
    chapterRef: 'Ch. 3 (Subtopics 1–1.3)',
    wordLimit: 'Up to 40 words',
    question:
      '"Food offers many examples of long-distance cultural exchange." Substantiate this statement with two historical examples from the pre-modern world.',
    markingPoints: [
      'Noodles travelled west from China to become spaghetti (or Arab traders took pasta to 5th-century Sicily).',
      'Many common foods today—potatoes, soya, groundnuts, maize, tomatoes, chillies, and sweet potatoes—were introduced to Europe and Asia only after Columbus reached the Americas.',
    ],
  },
  {
    id: 'mock-b22',
    qNumber: 22,
    section: 'B',
    marks: 2,
    subject: 'Geography',
    chapterRef: 'Ch. 6',
    wordLimit: 'Up to 40 words',
    question:
      'State any two human activities responsible for land degradation in India and name one state affected by each.',
    orQuestion:
      'Suggest any two soil conservation measures suitable for hilly and mountainous slopes.',
    markingPoints: [
      'Mining and quarrying leave deep scars and overburden dumps (e.g., Jharkhand, Chhattisgarh, Madhya Pradesh, or Odisha).',
      'Over-irrigation causes waterlogging, increasing salinity and alkalinity in the soil (e.g., Punjab, Haryana, or Western Uttar Pradesh).',
    ],
    orMarkingPoints: [
      'Contour ploughing: Ploughing along contour lines decelerates the flow of water down slopes.',
      'Terrace cultivation: Cutting steps into slopes restricts soil erosion (widely practised in Western and Central Himalayas).',
    ],
  },
  {
    id: 'mock-b23',
    qNumber: 23,
    section: 'B',
    marks: 2,
    subject: 'Political Science',
    chapterRef: 'Ch. 13',
    wordLimit: 'Up to 40 words',
    question:
      'Differentiate between horizontal and vertical distribution of power with one Indian example for each.',
    markingPoints: [
      'Horizontal distribution shares power among Legislature, Executive, and Judiciary at the same level to ensure checks and balances (e.g., Indian Parliament, Union Executive, and Supreme Court).',
      'Vertical distribution divides power across governments at different levels—Union, State, and Local (Panchayats/Municipalities).',
    ],
  },
  {
    id: 'mock-b24',
    qNumber: 24,
    section: 'B',
    marks: 2,
    subject: 'Economics',
    chapterRef: 'Ch. 21 (2 Subtopics)',
    wordLimit: 'Up to 40 words',
    question:
      'How has rapid improvement in transportation technology stimulated the globalisation process? Give two points.',
    markingPoints: [
      'Use of standardised containers allows goods to be loaded intact onto ships, railways, trucks, and planes, drastically lowering port handling costs.',
      'Faster shipping and declining air transport costs enable much quicker delivery of goods across long distances at lower prices.',
    ],
  },
];

// SECTION C: 5 Short Answer Questions (5 × 3 = 15 Marks)
export const MOCK_SECTION_C: SubjectiveMockQuestion[] = [
  {
    id: 'mock-c25',
    qNumber: 25,
    section: 'C',
    marks: 3,
    subject: 'History',
    chapterRef: 'Ch. 2',
    wordLimit: 'Up to 60 words',
    question:
      'Why did the Non-Cooperation Movement gradually slow down in Indian cities? Explain three reasons.',
    orQuestion:
      'Explain any three ways in which the Civil Disobedience Movement was different from the Non-Cooperation Movement.',
    markingPoints: [
      'Khadi cloth was often more expensive than mass-produced British mill cloth, so poor people could not afford to boycott foreign cloth for long.',
      'Alternative Indian schools, colleges, and courts were slow to be established, forcing students and teachers back to government schools and lawyers back to courts.',
      'Economic hardship and lack of indigenous institutional substitutes weakened sustained urban participation.',
    ],
    orMarkingPoints: [
      'Objective & Method: In NCM people were asked to refuse cooperation, whereas in CDM people were asked not only to refuse cooperation but also to actively break colonial laws (Salt Law, Forest Laws).',
      'Mass & Women Participation: Women participated on a much larger scale in CDM, picketing liquor/foreign cloth shops and manufacturing salt.',
      'Communal Response: While NCM saw strong Hindu–Muslim unity via Khilafat, Muslim response during CDM remained comparatively lukewarm.',
    ],
  },
  {
    id: 'mock-c26',
    qNumber: 26,
    section: 'C',
    marks: 3,
    subject: 'Geography',
    chapterRef: 'Ch. 11',
    wordLimit: 'Up to 60 words',
    question:
      'Why are sugar mills shifting and concentrating in southern and western states of India, especially Maharashtra, in recent years?',
    markingPoints: [
      'Higher sucrose content: Sugarcane grown in southern and western states has higher sucrose content than northern cane.',
      'Longer crushing season: A cooler coastal/plateau climate ensures a longer crushing season without rapid cane drying.',
      'Successful cooperatives: Cooperative sugar mills are far more organised and successful in states like Maharashtra.',
    ],
  },
  {
    id: 'mock-c27',
    qNumber: 27,
    section: 'C',
    marks: 3,
    subject: 'Political Science',
    chapterRef: 'Ch. 14',
    wordLimit: 'Up to 60 words',
    question:
      'Highlight any three major steps taken by the 1992 Constitutional Amendment to make the third tier of democracy more powerful and effective.',
    markingPoints: [
      'It became constitutionally mandatory to hold regular elections to local government bodies.',
      'Seats were reserved in elected bodies and executive heads for SCs, STs, and OBCs, with at least one-third (33%) of all positions reserved for women.',
      'An independent State Election Commission was created in every state, and state governments were required to share powers and revenue with local bodies.',
    ],
  },
  {
    id: 'mock-c28',
    qNumber: 28,
    section: 'C',
    marks: 3,
    subject: 'Economics',
    chapterRef: 'Ch. 18',
    wordLimit: 'Up to 60 words',
    question:
      'Why does the UNDP Human Development Index (HDI) offer a more meaningful comparison of development than the World Bank’s Per Capita Income criterion alone?',
    markingPoints: [
      'Per capita income hides extreme income disparities between the rich and the poor within a country.',
      'Money alone cannot buy essential collective goods like a pollution-free environment, peace, or protection from infectious diseases.',
      'UNDP pairs Per Capita Income with Health (Life Expectancy at birth) and Education (literacy/mean years of schooling), capturing overall human well-being.',
    ],
  },
  {
    id: 'mock-c29',
    qNumber: 29,
    section: 'C',
    marks: 3,
    subject: 'Economics',
    chapterRef: 'Ch. 19',
    wordLimit: 'Up to 60 words',
    question:
      'Explain three measures to create more employment opportunities in rural and semi-rural areas of India.',
    markingPoints: [
      'Investing in irrigation (canals, wells, check dams) enables farmers to grow two or three crops a year, generating year-round farm work.',
      'Improving rural transport, storage, and cheap bank credit boosts agro-processing, cold storages, and small rural enterprises.',
      'Promoting local industries and services—such as honey collection centres, dal mills, rural tourism, and expanding schools/health centres—creates non-farm jobs.',
    ],
  },
];

// SECTION D: 4 Long Answer Questions (4 × 5 = 20 Marks — Every question has OR choice)
export const MOCK_SECTION_D: SubjectiveMockQuestion[] = [
  {
    id: 'mock-d30',
    qNumber: 30,
    section: 'D',
    marks: 5,
    subject: 'History',
    chapterRef: 'Ch. 1',
    wordLimit: 'Up to 120 words',
    question:
      'Describe the process of the unification of Germany under Prussian leadership between 1866 and 1871.',
    orQuestion:
      'Examine how the "Print Revolution" transformed the lives of ordinary people in 16th-century Europe and helped spark the Protestant Reformation.',
    markingPoints: [
      'After the 1848 Frankfurt Parliament failed, Prussia took on the leadership of the movement for national unification.',
      'Prussian Chief Minister Otto von Bismarck was the architect of this process, using the Prussian army and bureaucracy.',
      'Three wars over seven years—against Austria, Denmark, and France—ended in Prussian victory and completed the process of unification.',
      'In January 1871, the Prussian King, Kaiser William I, was proclaimed German Emperor in a ceremony at the Hall of Mirrors in the Palace of Versailles.',
      'The new state placed strong emphasis on modernising currency, banking, legal, and judicial systems across Germany.',
    ],
    orMarkingPoints: [
      'Lowered book costs and boosted copies, creating a brand new reading public alongside the older hearing public (via ballads and folk tales).',
      'Enabled wide circulation of ideas, debate, and dissent even among people who disagreed with established authorities.',
      'In 1517, religious reformer Martin Luther wrote Ninety-Five Theses criticising practices and rituals of the Roman Catholic Church.',
      'Printed copies of Luther’s theses were reproduced in vast numbers and read widely, leading to a division within the Church and the Protestant Reformation.',
      'Luther’s German translation of the New Testament sold 5,000 copies within weeks, prompting Luther to call printing "the ultimate gift of God".',
    ],
  },
  {
    id: 'mock-d31',
    qNumber: 31,
    section: 'D',
    marks: 5,
    subject: 'Geography',
    chapterRef: 'Ch. 10',
    wordLimit: 'Up to 120 words',
    question:
      'Why is there a pressing need to conserve mineral resources and shift towards non-conventional sources of energy in India? Suggest five points.',
    orQuestion:
      'Explain five institutional and technological reforms introduced by the Government of India to improve Indian agriculture after Independence.',
    markingPoints: [
      'Workable mineral deposits occupy barely 1% of the earth’s crust and take millions of years to form, making them finite and non-renewable.',
      'Continued extraction from deeper levels raises costs and lowers mineral grade.',
      'Rapid depletion of fossil fuels (coal, petroleum) threatens energy security and accelerates global warming and environmental pollution.',
      'India possesses abundant renewable potential—solar energy, wind clusters (Tamil Nadu/Gujarat), biogas, tidal, and geothermal (Manikaran, Puga Valley).',
      'Conservation via recycling metals, using scrap, and improving extraction technology preserves resources for future generations.',
    ],
    orMarkingPoints: [
      'Land reforms: Collectivisation, consolidation of holdings, cooperation, and abolition of zamindari were prioritised in the First Five-Year Plan.',
      'Green Revolution (1960s–70s): Introduction of High Yielding Variety (HYV) seeds, chemical fertilisers, and assured irrigation boosted grain output.',
      'White Revolution (Operation Flood): Modernised dairy farming across rural cooperatives.',
      'Comprehensive Land Development (1980s–90s): Crop insurance against drought, flood, cyclone, fire, and disease.',
      'Credit & Price Support: Grameen Banks, cooperative societies, Kisan Credit Card (KCC), PAIS, Minimum Support Price (MSP), and weather bulletins.',
    ],
  },
  {
    id: 'mock-d32',
    qNumber: 32,
    section: 'D',
    marks: 5,
    subject: 'Political Science',
    chapterRef: 'Ch. 16',
    wordLimit: 'Up to 120 words',
    question:
      'Describe the major challenges faced by political parties in India and suggest effective reforms to strengthen them.',
    orQuestion:
      '"Democracy stands much superior to any other form of government in promoting dignity and freedom of the individual." Justify this statement with five arguments.',
    markingPoints: [
      'Challenge 1 — Lack of internal democracy: Power concentrates in a few top leaders without membership registers or regular internal elections.',
      'Challenge 2 — Dynastic succession: Top positions are frequently controlled by members of one family, sidelining ordinary workers.',
      'Challenge 3 — Money and muscle power: Parties nominate rich candidates or individuals with criminal backgrounds to win elections.',
      'Challenge 4 — Lack of meaningful choice: Ideological differences among parties have narrowed on core economic policies.',
      'Reforms: Anti-Defection Law, Supreme Court mandatory affidavits (assets & criminal records), ECI tax/organisational election rules, 1/3rd party tickets for women, and public pressure.',
    ],
    orMarkingPoints: [
      'Passion for respect and freedom forms the moral basis of democracy worldwide.',
      'Dignity of women: Long struggles forced legal and moral recognition that equal treatment of women is a necessary ingredient of democracy.',
      'Dignity of disadvantaged castes: In India, democracy strengthened the claims of disadvantaged and discriminated castes for equal status and opportunity.',
      'Legal and moral force allows citizens to challenge unacceptable hierarchies that lack legitimacy in democratic systems.',
      'Public expectations and complaints themselves show that people have transformed from passive subjects into active citizens.',
    ],
  },
  {
    id: 'mock-d33',
    qNumber: 33,
    section: 'D',
    marks: 5,
    subject: 'Economics',
    chapterRef: 'Ch. 20',
    wordLimit: 'Up to 120 words',
    question:
      'Contrast the functioning of formal and informal sources of credit in India, and explain why formal credit needs to expand rapidly in rural areas.',
    orQuestion:
      'How do Self-Help Groups (SHGs) transform the lives of the rural poor, especially women? Explain five points.',
    markingPoints: [
      'Supervision: The RBI supervises formal banks and cooperatives, whereas no organisation monitors informal moneylenders or traders.',
      'Interest rates: Formal lenders charge low, transparent interest; informal lenders charge exorbitant rates that trap borrowers in debt.',
      'Social priority: RBI ensures banks lend to small farmers and small borrowers—not just rich profit-makers.',
      'Unequal access today: Rich urban households obtain ~85% formal credit, while poor rural households still depend heavily on informal lenders.',
      'Expansion of rural banks/cooperatives raises disposable farm/business income, prevents distress land sales, and fuels national development.',
    ],
    orMarkingPoints: [
      'Organises 15–20 rural women neighbours who meet and pool small regular savings (₹25–₹100 or more).',
      'Provides timely small internal loans at interest rates far below village moneylenders.',
      'After 1–2 years of regular saving, the group becomes eligible for a bank loan in the group’s name without physical collateral.',
      'Peer accountability within the group ensures high repayment rates, overcoming bankers’ reluctance to lend to the poor.',
      'Creates self-employment opportunities and provides a social platform to discuss health, nutrition, and domestic violence.',
    ],
  },
];

// SECTION E: 3 Case-Based / Source-Based Questions (3 × 4 = 12 Marks)
export const MOCK_SECTION_E: CaseStudyMockQuestion[] = [
  {
    id: 'mock-e34',
    qNumber: 34,
    marks: 4,
    subject: 'History',
    chapterRef: 'Ch. 2 · Nationalism in India',
    title: 'Source: Gandhi’s Concept of Satyagraha',
    passage:
      '"Satyagraha is not physical force. A satyagrahi does not inflict pain on the adversary; he does not seek his destruction… In the use of satyagraha, there is no ill-will whatever. Satyagraha is pure soul-force. Truth is the very substance of the soul. That is why this force is called satyagraha. The soul is informed with knowledge. In it burns the flame of love… Non-violence is the supreme dharma…"',
    subQuestions: [
      {
        label: '34.1',
        marks: 1,
        question: 'What is the literal basis of "Satyagraha" according to Mahatma Gandhi?',
        answer:
          'It emphasises the power of truth and the need to search for truth through pure soul-force without physical force or ill-will.',
      },
      {
        label: '34.2',
        marks: 1,
        question: 'How does a satyagrahi win over an oppressor without using vengeance?',
        answer:
          'By appealing to the conscience of the oppressor and persuading them to see the truth through non-violence rather than forcing them via violence.',
      },
      {
        label: '34.3',
        marks: 2,
        question:
          'Name any two early Satyagraha movements organised by Gandhiji in India between 1917 and 1918 and state their causes.',
        answer:
          '1) Champaran (1917, Bihar): against the oppressive indigo plantation system; 2) Kheda (1917, Gujarat): for revenue relaxation after crop failure & plague (or Ahmedabad, 1918: cotton mill workers).',
      },
    ],
  },
  {
    id: 'mock-e35',
    qNumber: 35,
    marks: 4,
    subject: 'Geography',
    chapterRef: 'Ch. 8 · Water Resources',
    title: 'Source: Multi-Purpose Projects & Rainwater Harvesting',
    passage:
      'In recent years, multi-purpose projects and large dams have come under great scrutiny and opposition for a variety of reasons. Regulating and damming of rivers affect their natural flow causing poor sediment flow and excessive sedimentation at the bottom of the reservoir, resulting in rockier stream beds and poorer habitats for the rivers’ aquatic life. Meanwhile, in semi-arid Rajasthan, rooftop rainwater harvesting stored in underground tankas ("palar pani") remains a reliable and ecologically sound alternative.',
    subQuestions: [
      {
        label: '35.1',
        marks: 1,
        question: 'Why did Jawaharlal Nehru proudly proclaim dams as the "Temples of Modern India"?',
        answer:
          'Because dams integrated development of agriculture and the village economy with rapid industrialisation and urban growth.',
      },
      {
        label: '35.2',
        marks: 1,
        question: 'Name any one river valley social movement triggered by large dam displacement.',
        answer:
          'Narmada Bachao Andolan (Sardar Sarovar Dam) or Tehri Dam Andolan.',
      },
      {
        label: '35.3',
        marks: 2,
        question:
          'Explain two ecological drawbacks of large dams mentioned in the passage and state which Indian state made rooftop rainwater harvesting compulsory.',
        answer:
          'Drawbacks: Poor sediment flow / reservoir sedimentation and fragmentation of rivers blocking aquatic migration/spawning. Tamil Nadu is the first Indian state to make rooftop rainwater harvesting compulsory for all houses.',
      },
    ],
  },
  {
    id: 'mock-e36',
    qNumber: 36,
    marks: 4,
    subject: 'Economics',
    chapterRef: 'Ch. 19 · Sectors of the Indian Economy',
    title: 'Source: Underemployment & Rural Job Creation',
    passage:
      'Laxmi owns about two hectares of unirrigated land dependent only on rain and growing crops like jowar and arhar. All five members of her family work on the plot throughout the year because they have nowhere else to go for work. Even if two family members are withdrawn to work elsewhere, the total agricultural production on Laxmi’s farm does not suffer at all.',
    subQuestions: [
      {
        label: '36.1',
        marks: 1,
        question: 'Which specific type of unemployment is illustrated by Laxmi’s family?',
        answer:
          'Disguised unemployment (or underemployment), where more people are employed than actually required.',
      },
      {
        label: '36.2',
        marks: 1,
        question: 'Which economic sector continues to hold the largest share of disguised unemployment in India?',
        answer: 'The Primary (Agriculture and related) sector.',
      },
      {
        label: '36.3',
        marks: 2,
        question:
          'How does MGNREGA 2005 address rural unemployment when the government cannot immediately provide regular jobs?',
        answer:
          'MGNREGA 2005 ("Right to Work") guarantees 100 days of wage employment per year to rural households needing work; if the government fails to provide work, it pays an unemployment allowance.',
      },
    ],
  },
];

// SECTION F: Map Skill-Based Question (Q37 · 2 + 3 = 5 Marks)
export const MOCK_SECTION_F: MapMockPrompt[] = [
  {
    id: 'mock-f-37a-1',
    code: 'A',
    part: 'History (37a · 2 Marks)',
    clue: '37(a) Point A: Identify the city where the September 1920 Special Session of the Indian National Congress was held.',
    targetItemId: 'inc-calcutta',
    distractorIds: ['inc-nagpur', 'inc-madras', 'sat-champaran'],
    options: ['Nagpur', 'Calcutta', 'Madras', 'Bombay'],
    correctIndex: 1,
    explanation: 'Calcutta hosted the Special Session of September 1920; Nagpur hosted December 1920.',
  },
  {
    id: 'mock-f-37a-2',
    code: 'B',
    part: 'History (37a · 2 Marks)',
    clue: '37(a) Point B: Identify the coastal place in Gujarat where Mahatma Gandhi violated the Salt Law on 6 April 1930.',
    targetItemId: 'sat-dandi',
    distractorIds: ['sat-kheda', 'sat-ahmedabad', 'sat-amritsar'],
    options: ['Kheda', 'Ahmedabad', 'Dandi', 'Champaran'],
    correctIndex: 2,
    explanation: 'Dandi on the southern Gujarat coast marked the culmination of the Salt March.',
  },
  {
    id: 'mock-f-37b-1',
    code: 'i',
    part: 'Geography (37b · Any 3 of 4 · 3 Marks)',
    clue: '37(b)(i): Locate and label the longest earthen dam built across the longest river in Odisha (Mahanadi).',
    targetItemId: 'dam-hirakud',
    distractorIds: ['dam-nagarjuna', 'dam-sardar', 'dam-tehri'],
    options: ['Tehri Dam', 'Hirakud Dam', 'Sardar Sarovar Dam', 'Nagarjuna Sagar Dam'],
    correctIndex: 1,
    explanation: 'Hirakud Dam spans the Mahanadi river in Odisha.',
  },
  {
    id: 'mock-f-37b-2',
    code: 'ii',
    part: 'Geography (37b · Any 3 of 4 · 3 Marks)',
    clue: '37(b)(ii): Locate and label the Nuclear Power Station situated in Uttar Pradesh on the banks of the Ganga.',
    targetItemId: 'nuc-narora',
    distractorIds: ['nuc-kakrapara', 'nuc-tarapur', 'nuc-kalpakkam'],
    options: ['Kakrapara', 'Tarapur', 'Narora', 'Kalpakkam'],
    correctIndex: 2,
    explanation: 'Narora Atomic Power Station is located in Bulandshahr district, Uttar Pradesh.',
  },
  {
    id: 'mock-f-37b-3',
    code: 'iii',
    part: 'Geography (37b · Any 3 of 4 · 3 Marks)',
    clue: '37(b)(iii): Locate and label the private-sector Iron & Steel Plant in Jharkhand founded at the Subarnarekha–Kharkai confluence.',
    targetItemId: 'stl-jamshedpur',
    distractorIds: ['stl-bokaro', 'stl-bhilai', 'stl-salem'],
    options: ['Bokaro', 'Bhilai', 'Jamshedpur', 'Salem'],
    correctIndex: 2,
    explanation: 'Jamshedpur (TISCO) in Jharkhand is the private-sector integrated steel plant.',
  },
  {
    id: 'mock-f-37b-4',
    code: 'iv',
    part: 'Geography (37b · Any 3 of 4 · 3 Marks)',
    clue: '37(b)(iv): Locate and label the deepest landlocked and well-protected sea port on the eastern coast of India.',
    targetItemId: 'port-vizag',
    distractorIds: ['port-chennai', 'port-paradip', 'port-tuticorin'],
    options: ['Chennai', 'Paradip', 'Visakhapatnam', 'Tuticorin'],
    correctIndex: 2,
    explanation: 'Visakhapatnam (Andhra Pradesh) is India’s deepest landlocked and well-protected port.',
  },
];
