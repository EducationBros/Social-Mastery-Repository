import { ChapterMcq, SubjectName } from '../types/syllabus';

export interface PastSubjectiveItem {
  id: string;
  qCode: string;
  marks: 2 | 3 | 5;
  subject: SubjectName;
  chapterRef: string;
  question: string;
  orQuestion?: string;
  markingPoints: string[];
}

export interface PastCaseItem {
  id: string;
  subject: SubjectName;
  chapterRef: string;
  title: string;
  passage: string;
  subQuestions: { label: string; marks: 1 | 2; question: string; answer: string }[];
}

export interface PastMapItem {
  code: string;
  part: 'History (2M)' | 'Geography (3M)';
  clue: string;
  answer: string;
  mapItemId: string;
}

export interface PastBoardPaper {
  year: string;
  seriesCode: string;
  examDateLabel: string;
  trendNote: string;
  sectionA: { subject: SubjectName; chapterRef: string; mcq: ChapterMcq }[];
  sectionB: PastSubjectiveItem[];
  sectionC: PastSubjectiveItem[];
  sectionD: PastSubjectiveItem[];
  sectionE: PastCaseItem;
  sectionF: PastMapItem[];
}

export const PAST_10_YEAR_PAPERS: PastBoardPaper[] = [
  {
    year: '2026',
    seriesCode: 'CBSE Code 087 · Set 32/1/1',
    examDateLabel: 'March 2026 Board Examination',
    trendNote:
      'Balanced 20 marks per textbook with competency-based Assertion-Reason MCQs, source extracts, and indirect clue-based Geography mapping.',
    sectionA: [
      {
        subject: 'History',
        chapterRef: 'Ch. 1',
        mcq: {
          id: 'pyq-2026-a1',
          number: 1,
          type: 'Direct NCERT',
          question:
            'Which custom union formed in 1834 at the initiative of Prussia abolished tariff barriers and reduced currencies from over thirty to two?',
          options: ['Carbonari', 'Zollverein', 'Young Europe', 'Frankfurt Diet'],
          correctIndex: 1,
          explanation: 'Zollverein (1834) unified German economic interests prior to political unification.',
        },
      },
      {
        subject: 'Geography',
        chapterRef: 'Ch. 6',
        mcq: {
          id: 'pyq-2026-a2',
          number: 2,
          type: 'Assertion-Reason',
          question: 'Read Assertion (A) and Reason (R) and pick the correct option.',
          assertion: 'Black soil develops deep cracks during the hot dry summer season.',
          reason: 'Deep cracks help in proper aeration of the regur soil before monsoon showers.',
          options: [
            'Both A and R are true, and R explains A.',
            'Both A and R are true, but R does not explain A.',
            'A is true, but R is false.',
            'A is false, but R is true.',
          ],
          correctIndex: 0,
          explanation: 'Black (regur) soil swells when sticky wet and cracks on drying, aerating itself naturally.',
        },
      },
      {
        subject: 'Political Science',
        chapterRef: 'Ch. 14',
        mcq: {
          id: 'pyq-2026-a3',
          number: 3,
          type: 'Statement / Match',
          question: 'Which pair of countries represents a "Holding Together" federation?',
          options: [
            'USA and Switzerland',
            'India and Spain',
            'Australia and USA',
            'Switzerland and Australia',
          ],
          correctIndex: 1,
          explanation: 'India, Spain, and Belgium are classic "Holding Together" federations.',
        },
      },
      {
        subject: 'Economics',
        chapterRef: 'Ch. 20',
        mcq: {
          id: 'pyq-2026-a4',
          number: 4,
          type: 'Direct NCERT',
          question:
            'Which body supervises the functioning of formal sources of credit and monitors minimum cash balance maintenance by commercial banks in India?',
          options: [
            'Ministry of Finance',
            'Reserve Bank of India (RBI)',
            'NITI Aayog',
            'State Bank of India',
          ],
          correctIndex: 1,
          explanation: 'RBI supervises banks, cash reserves (~15%), and priority sector lending.',
        },
      },
    ],
    sectionB: [
      {
        id: 'pyq-2026-b1',
        qCode: '21 (2M)',
        marks: 2,
        subject: 'History',
        chapterRef: 'Ch. 5 · Print Culture',
        question: 'How did the Gutenberg printing press speed up book production compared to hand-copying manuscripts?',
        markingPoints: [
          'Metal movable type allowed 250 sheets per hour to be printed on one side via the olive-press screw mechanism.',
          'Books became uniform, durable, error-free, and affordable for wider readership.',
        ],
      },
      {
        id: 'pyq-2026-b2',
        qCode: '22 (2M)',
        marks: 2,
        subject: 'Geography',
        chapterRef: 'Ch. 9 · Agriculture',
        question: 'State two climatic conditions required for the cultivation of Rice (Kharif crop) in India.',
        markingPoints: [
          'High temperature above 25°C with high humidity.',
          'Annual rainfall above 100 cm (or assured canal/tubewell irrigation in Punjab and Haryana).',
        ],
      },
    ],
    sectionC: [
      {
        id: 'pyq-2026-c1',
        qCode: '25 (3M)',
        marks: 3,
        subject: 'Political Science',
        chapterRef: 'Ch. 13 · Power-sharing',
        question: 'Explain why power-sharing is desirable in a democracy using prudential and moral reasons.',
        markingPoints: [
          'Prudential reason: Reduces conflict between social groups and prevents political instability and violence.',
          'Prudential outcome: Imposing majority will undermines national unity in the long run (e.g., Sri Lanka).',
          'Moral reason: Power-sharing is the very spirit of democracy because citizens have a right to be consulted on how they are governed.',
        ],
      },
      {
        id: 'pyq-2026-c2',
        qCode: '26 (3M)',
        marks: 3,
        subject: 'Economics',
        chapterRef: 'Ch. 21 · Globalisation',
        question: 'Explain three ways rapid improvement in Information and Communication Technology (ICT) has enabled globalisation.',
        markingPoints: [
          'Telecommunications, satellite links, and mobile phones allow instant contact across continents.',
          'Internet allows immediate transfer of designs, software, and financial payments at negligible cost.',
          'Enables call centres, publishing, and accounting services to be outsourced across borders (e.g., magazine designed in Delhi for London readers).',
        ],
      },
    ],
    sectionD: [
      {
        id: 'pyq-2026-d1',
        qCode: '30 (5M)',
        marks: 5,
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        question: 'How did different cultural processes—folklore, icons, reinterpretation of history, and the Swadeshi flag—forge collective belonging in India?',
        orQuestion: 'Examine the role of industrial workers, business classes, and women in the Civil Disobedience Movement.',
        markingPoints: [
          'Image of Bharat Mata: Bankim Chandra Chattopadhyay wrote Vande Mataram; Abanindranath Tagore painted Bharat Mata as calm, ascetic, and spiritual.',
          'Revival of Folklore: Rabindranath Tagore in Bengal and Natesa Sastri in Madras (The Folklore of Southern India) preserved folk tales to restore national pride.',
          'National Flag: Tricolour designed during Swadeshi (red, green, yellow) and Gandhi’s Swaraj Flag (1921, red, green, white with spinning wheel).',
          'Reinterpretation of History: Indian scholars highlighted ancient achievements in art, architecture, mathematics, and trade before British decline.',
          'Collective participation in songs and symbols united diverse linguistic regions against colonial rule.',
        ],
      },
      {
        id: 'pyq-2026-d2',
        qCode: '31 (5M)',
        marks: 5,
        subject: 'Geography',
        chapterRef: 'Ch. 11 · Manufacturing',
        question: 'Explain how industries pollute the environment and suggest four practical steps to control industrial pollution of fresh water.',
        markingPoints: [
          'Types: Air (SO2, CO, particulate smoke), Water (organic/inorganic dyes, acids, heavy metals), Thermal (hot water into rivers), and Noise pollution.',
          'Control 1: Minimising water use by reusing and recycling in two or more successive stages.',
          'Control 2: Harvesting rainwater to meet industrial water requirements.',
          'Control 3: Treating hot water and effluents in three phases—primary (mechanical), secondary (biological), and tertiary (chemical/biological recycling).',
          'Control 4: Legally regulating groundwater extraction where reserves are threatened.',
        ],
      },
    ],
    sectionE: {
      id: 'pyq-2026-e1',
      subject: 'Economics',
      chapterRef: 'Ch. 19 · Sectors of the Indian Economy',
      title: 'Case Extract: Organised vs Unorganised Employment Protection',
      passage:
        'Kamal works in an office from 9:30 a.m. to 5:30 p.m., receives his salary regularly at the end of every month, and gets paid leave, provident fund, and medical allowances. In contrast, his neighbour Kanta works in a small garment workshop on daily wages without paid holidays or job security.',
      subQuestions: [
        { label: '34.1', marks: 1, question: 'Identify the sector in which Kamal is employed.', answer: 'Organised sector.' },
        { label: '34.2', marks: 1, question: 'State one legislative Act that protects workers like Kamal.', answer: 'Factories Act / Minimum Wages Act / Payment of Gratuity Act.' },
        { label: '34.3', marks: 2, question: 'Suggest two measures to protect unorganised workers like Kanta in urban areas.', answer: 'Enforce strict minimum wages and safe working hours; provide affordable credit, social security pensions, and skill support.' },
      ],
    },
    sectionF: [
      { code: 'A', part: 'History (2M)', clue: 'Place where the Dec 1920 Congress Session adopted the Non-Cooperation programme.', answer: 'Nagpur', mapItemId: 'inc-nagpur' },
      { code: 'B', part: 'History (2M)', clue: 'District in Bihar where Gandhiji organised Indigo planters’ Satyagraha (1917).', answer: 'Champaran', mapItemId: 'sat-champaran' },
      { code: 'i', part: 'Geography (3M)', clue: 'Dam built across the Satluj river in Himachal Pradesh/Punjab border.', answer: 'Bhakra Nangal Dam', mapItemId: 'dam-bhakra' },
      { code: 'ii', part: 'Geography (3M)', clue: 'Nuclear Power Station located in Maharashtra.', answer: 'Tarapur', mapItemId: 'nuc-tarapur' },
      { code: 'iii', part: 'Geography (3M)', clue: 'Major Iron & Steel Plant in Chhattisgarh built with Soviet collaboration.', answer: 'Bhilai', mapItemId: 'stl-bhilai' },
    ],
  },
  {
    year: '2025',
    seriesCode: 'CBSE Code 087 · Set 32/2/1',
    examDateLabel: 'March 2025 Board Examination',
    trendNote:
      'Strong focus on chronology MCQs in History, soil conservation & energy in Geography, and SHGs / Credit in Economics.',
    sectionA: [
      {
        subject: 'History',
        chapterRef: 'Ch. 1',
        mcq: {
          id: 'pyq-2025-a1',
          number: 1,
          type: 'Direct NCERT',
          question: 'Which Italian revolutionary founded the secret societies "Young Italy" in Marseilles and "Young Europe" in Berne?',
          options: ['Count Cavour', 'Giuseppe Garibaldi', 'Giuseppe Mazzini', 'Victor Emmanuel II'],
          correctIndex: 2,
          explanation: 'Giuseppe Mazzini founded both underground nationalist youth societies.',
        },
      },
      {
        subject: 'Geography',
        chapterRef: 'Ch. 10',
        mcq: {
          id: 'pyq-2025-a2',
          number: 2,
          type: 'Direct NCERT',
          question: 'Which non-conventional energy plant at Manikaran in Himachal Pradesh generates electricity cleanly?',
          options: ['Tidal Energy', 'Geothermal Energy', 'Nuclear Energy', 'Wind Energy'],
          correctIndex: 1,
          explanation: 'Manikaran (Parvati Valley, HP) and Puga Valley (Ladakh) are India’s experimental geothermal projects.',
        },
      },
      {
        subject: 'Political Science',
        chapterRef: 'Ch. 16',
        mcq: {
          id: 'pyq-2025-a3',
          number: 3,
          type: 'Direct NCERT',
          question: 'According to the Anti-Defection Law, what happens if an elected MLA or MP changes political parties after winning?',
          options: [
            'They receive a cabinet ministry automatically',
            'They lose their seat in the legislature',
            'Their constituency seat is abolished',
            'The Election Commission bans their party',
          ],
          correctIndex: 1,
          explanation: 'The Constitutional amendment prevents defection by disqualifying defectors from the legislature.',
        },
      },
      {
        subject: 'Economics',
        chapterRef: 'Ch. 18',
        mcq: {
          id: 'pyq-2025-a4',
          number: 4,
          type: 'Direct NCERT',
          question: 'Why does Kerala have a significantly lower Infant Mortality Rate than Haryana despite comparable per capita income?',
          options: [
            'Higher mineral mining revenues',
            'Adequate provision of basic health and educational facilities',
            'Larger industrial factory clusters',
            'Higher annual rainfall only',
          ],
          correctIndex: 1,
          explanation: 'Public health infrastructure, maternal care, and literacy drive Kerala’s low IMR.',
        },
      },
    ],
    sectionB: [
      {
        id: 'pyq-2025-b1',
        qCode: '21 (2M)',
        marks: 2,
        subject: 'History',
        chapterRef: 'Ch. 3 · Global World',
        question: 'How did the "Silk Routes" exemplify pre-modern trade and cultural links across continents?',
        markingPoints: [
          'Connected Asia (China, India) with Europe and northern Africa over land and sea for trade in Chinese silk, Indian textiles, spices, and European gold/silver.',
          'Christian missionaries, Muslim preachers, and Buddhist monks travelled along the same routes spreading faith and culture.',
        ],
      },
      {
        id: 'pyq-2025-b2',
        qCode: '22 (2M)',
        marks: 2,
        subject: 'Political Science',
        chapterRef: 'Ch. 15 · Gender, Religion & Caste',
        question: 'Mention any two constitutional provisions that make India a secular state.',
        markingPoints: [
          'India has no official religion (unlike Sri Lanka or Pakistan).',
          'Article 25–28 guarantee freedom to profess, practise, and propagate any religion, and prohibit religious discrimination.',
        ],
      },
    ],
    sectionC: [
      {
        id: 'pyq-2025-c1',
        qCode: '25 (3M)',
        marks: 3,
        subject: 'Geography',
        chapterRef: 'Ch. 7 · Forest & Wildlife',
        question: 'Describe how local communities have actively conserved forests and wildlife in India with three examples.',
        markingPoints: [
          'Sariska Tiger Reserve (Rajasthan): Villagers fought mining citing the Wildlife Protection Act.',
          'Alwar (Rajasthan): Five villages declared 1,200 hectares as "Bhairodev Dakav Sonchuri" with their own anti-hunting rules.',
          'Chipko Movement (Himalayas) & Beej Bachao Andolan (Tehri): Stopped deforestation and promoted chemical-free diversified crops; JFM (1988, Odisha) involved village committees.',
        ],
      },
      {
        id: 'pyq-2025-c2',
        qCode: '26 (3M)',
        marks: 3,
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors',
        question: 'Give three reasons for the rising importance of the Tertiary (Service) sector in India.',
        markingPoints: [
          'Expansion of basic public services: hospitals, schools, courts, post offices, and banks.',
          'Growth in agriculture and industry creates huge demand for transport, trade, and storage services.',
          'Rising income levels boost demand for tourism, private healthcare, dining, and IT/communication services.',
        ],
      },
    ],
    sectionD: [
      {
        id: 'pyq-2025-d1',
        qCode: '30 (5M)',
        marks: 5,
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        question: 'Explain the key administrative changes introduced by Napoleon through the Civil Code of 1804 and why conquered peoples later turned hostile.',
        markingPoints: [
          'Abolished privileges based on birth, established equality before the law, and secured the right to property.',
          'Simplified administrative divisions, abolished feudalism, and freed peasants from serfdom and manorial dues.',
          'Removed guild restrictions in towns and improved transport and communication systems.',
          'Standardised weights, measures, and a common national currency.',
          'Hostility grew due to increased taxation, censorship, and forced conscription into French armies.',
        ],
      },
      {
        id: 'pyq-2025-d2',
        qCode: '31 (5M)',
        marks: 5,
        subject: 'Political Science',
        chapterRef: 'Ch. 17 · Outcomes of Democracy',
        question: 'How does democracy produce an accountable, responsive, and legitimate government?',
        markingPoints: [
          'Accountable: Citizens choose rulers through free, fair regular elections and can replace non-performing governments.',
          'Transparent: Decisions follow norms and procedures; tools like RTI empower citizens to examine decision-making.',
          'Responsive: Democracies debate public demands, even though deliberation takes longer than in dictatorships.',
          'Legitimate: It is the people’s own government, earning overwhelming global popular support.',
          'Contrast: Non-democratic regimes suppress dissent and lack popular legitimacy.',
        ],
      },
    ],
    sectionE: {
      id: 'pyq-2025-e1',
      subject: 'Geography',
      chapterRef: 'Ch. 8 · Water Resources',
      title: 'Case Extract: Rooftop Rainwater Harvesting in Rajasthan',
      passage:
        'In the semi-arid and arid regions of Rajasthan, particularly in Bikaner, Phalodi and Barmer, almost all the houses traditionally had underground tanks or tankas for storing drinking water. The rainwater can be stored in the tankas till the next rainfall, making it an extremely reliable source of drinking water called palar pani.',
      subQuestions: [
        { label: '35.1', marks: 1, question: 'What is "palar pani" in Rajasthan?', answer: 'Purest form of natural rainwater stored for drinking.' },
        { label: '35.2', marks: 1, question: 'Why has rooftop rainwater harvesting declined in western Rajasthan today?', answer: 'Due to availability of perennial drinking water from the Indira Gandhi Canal.' },
        { label: '35.3', marks: 2, question: 'Describe two benefits of underground tankas besides water storage.', answer: 'They beat the summer heat by cooling adjacent underground rooms and prevent evaporation losses.' },
      ],
    },
    sectionF: [
      { code: 'A', part: 'History (2M)', clue: '1927 Indian National Congress Session demanding Purna Swaraj resolution groundwork.', answer: 'Madras', mapItemId: 'inc-madras' },
      { code: 'B', part: 'History (2M)', clue: 'City in Punjab where General Dyer opened fire on peaceful Baisakhi pilgrims (13 April 1919).', answer: 'Amritsar', mapItemId: 'sat-amritsar' },
      { code: 'i', part: 'Geography (3M)', clue: 'Highest dam in India constructed on the Bhagirathi river in Uttarakhand.', answer: 'Tehri Dam', mapItemId: 'dam-tehri' },
      { code: 'ii', part: 'Geography (3M)', clue: 'Software Technology Park located in Telangana.', answer: 'Hyderabad', mapItemId: 'stp-hyderabad' },
      { code: 'iii', part: 'Geography (3M)', clue: 'Tidal / First post-Independence major sea port in Gujarat.', answer: 'Kandla', mapItemId: 'port-kandla' },
    ],
  },
  {
    year: '2024',
    seriesCode: 'CBSE Code 087 · Set 32/1/1',
    examDateLabel: 'March 2024 Board Examination',
    trendNote:
      'Introduced high-concept Print Culture questions, Belgian vs Sri Lankan comparisons, and MGNREGA / Collateral credit problems.',
    sectionA: [
      {
        subject: 'History',
        chapterRef: 'Ch. 5',
        mcq: {
          id: 'pyq-2024-a1',
          number: 1,
          type: 'Direct NCERT',
          question: 'Why did the Roman Catholic Church begin maintaining an "Index of Prohibited Books" from 1558?',
          options: [
            'To promote vernacular poetry across France',
            'To control heretical and anti-Church ideas spreading through cheap print',
            'To standardise Latin grammar in universities',
            'To encourage Protestant translations',
          ],
          correctIndex: 1,
          explanation: 'Troubled by independent Bible interpretations like Menocchio’s, the Church censored heretical print from 1558.',
        },
      },
      {
        subject: 'Geography',
        chapterRef: 'Ch. 9',
        mcq: {
          id: 'pyq-2024-a2',
          number: 2,
          type: 'Direct NCERT',
          question: 'Which fibre crop is known as the "Golden Fibre" and grows best on well-drained fertile floodplains of the Ganga-Brahmaputra delta?',
          options: ['Cotton', 'Jute', 'Hemp', 'Silk'],
          correctIndex: 1,
          explanation: 'Jute is India’s golden fibre, concentrated in West Bengal (Hooghly basin).',
        },
      },
      {
        subject: 'Political Science',
        chapterRef: 'Ch. 14',
        mcq: {
          id: 'pyq-2024-a3',
          number: 3,
          type: 'Direct NCERT',
          question: 'Which subjects fall exclusively under the Residuary Powers of the Union Government in India?',
          options: [
            'Police, Trade, and Agriculture',
            'Education, Forests, and Marriage',
            'Computer Software and E-Commerce',
            'Defence and Currency only',
          ],
          correctIndex: 2,
          explanation: 'Subjects invented after the Constitution (like computer software) belong to the Union Parliament under Residuary Powers.',
        },
      },
      {
        subject: 'Economics',
        chapterRef: 'Ch. 20',
        mcq: {
          id: 'pyq-2024-a4',
          number: 4,
          type: 'Direct NCERT',
          question: 'Why is the Indian Rupee legally accepted as a medium of exchange without refusal?',
          options: [
            'Because it is backed 100% by silver coins',
            'Because it is authorised by the Government of India and issued by the RBI',
            'Because commercial banks print currency privately',
            'Because foreign MNCs guarantee its value',
          ],
          correctIndex: 1,
          explanation: 'Legal tender status conferred by Indian law prevents refusal in settling transactions.',
        },
      },
    ],
    sectionB: [
      {
        id: 'pyq-2024-b1',
        qCode: '21 (2M)',
        marks: 2,
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        question: 'Why did Mahatma Gandhi support the Khilafat issue alongside the Non-Cooperation Movement?',
        markingPoints: [
          'Saw a historic opportunity to bring Hindus and Muslims together on a united mass national platform.',
          'Responded to brothers Muhammad Ali and Shaukat Ali seeking protection of the Ottoman Khalifa’s temporal powers.',
        ],
      },
      {
        id: 'pyq-2024-b2',
        qCode: '22 (2M)',
        marks: 2,
        subject: 'Economics',
        chapterRef: 'Ch. 21 · Globalisation',
        question: 'Distinguish between foreign trade and foreign investment with one example each.',
        markingPoints: [
          'Foreign trade: Buying and selling goods across borders (imports/exports), connecting markets.',
          'Foreign investment: Money spent by MNCs to buy assets like land, buildings, and machinery in another country to earn profits.',
        ],
      },
    ],
    sectionC: [
      {
        id: 'pyq-2024-c1',
        qCode: '25 (3M)',
        marks: 3,
        subject: 'Geography',
        chapterRef: 'Ch. 6 · Resources',
        question: 'Why is Resource Planning vital for balanced development in India? Explain with three regional examples.',
        markingPoints: [
          'Jharkhand, Chhattisgarh, and MP are rich in minerals/coal but lag in infrastructure.',
          'Arunachal Pradesh has abundant water resources but lacks infrastructural development.',
          'Rajasthan is endowed with solar and wind energy yet faces acute water scarcity; Ladakh has rich cultural heritage yet lacks water and vital minerals.',
        ],
      },
      {
        id: 'pyq-2024-c2',
        qCode: '26 (3M)',
        marks: 3,
        subject: 'Political Science',
        chapterRef: 'Ch. 15 · Gender, Religion & Caste',
        question: 'Mention three factors showing that caste alone does not determine Indian election outcomes.',
        markingPoints: [
          'No parliamentary constituency has a clear majority of one single caste.',
          'No party wins votes of all voters of a single caste ("vote bank" is never monolithic).',
          'Voters weigh party performance, candidate merit, and economic issues—many sitting MPs/MLAs lose despite caste equations.',
        ],
      },
    ],
    sectionD: [
      {
        id: 'pyq-2024-d1',
        qCode: '30 (5M)',
        marks: 5,
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        question: 'Explain the process of Unification of Italy highlighting the roles of Mazzini, Cavour, and Garibaldi.',
        markingPoints: [
          'Italy was fragmented into seven states; only Sardinia-Piedmont was ruled by an Italian princely house.',
          'Giuseppe Mazzini spread the idea of a unitary Italian Republic via Young Italy (1830s) despite failed uprisings.',
          'Chief Minister Count Camillo de Cavour forged a diplomatic alliance with France and defeated Austrian forces in 1859.',
          'Giuseppe Garibaldi led armed volunteers ("Red Shirts") into South Italy and the Kingdom of the Two Sicilies in 1860, winning peasant support.',
          'In 1861, Victor Emmanuel II was proclaimed king of a united Italy.',
        ],
      },
      {
        id: 'pyq-2024-d2',
        qCode: '31 (5M)',
        marks: 5,
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        question: 'Explain what "Terms of Credit" means and why poor rural households depend heavily on informal credit.',
        markingPoints: [
          'Terms of credit: Interest rate, collateral (security asset), documentation requirement, and mode of repayment taken together.',
          'Banks are absent in many remote rural villages.',
          'Obtaining bank loans demands strict documentation and physical collateral (land/house/livestock) that poor households lack.',
          'Informal moneylenders know borrowers personally and lend rapidly without paperwork or collateral.',
          'High informal interest traps poor borrowers in perpetual debt unless SHGs and rural banks expand.',
        ],
      },
    ],
    sectionE: {
      id: 'pyq-2024-e1',
      subject: 'Political Science',
      chapterRef: 'Ch. 13 · Power-sharing',
      title: 'Case Extract: Belgian Accommodation vs Sri Lankan Majoritarianism',
      passage:
        'In Belgium, the Constitution prescribes equal numbers of Dutch and French-speaking ministers in the central government, while Brussels has a separate government in which both communities have equal representation. Meanwhile, the 1956 Act in Sri Lanka recognised Sinhala as the only official language, disregarding Tamil.',
      subQuestions: [
        { label: '34.1', marks: 1, question: 'Name the third level of government unique to Belgium that handles cultural and educational issues.', answer: 'Community Government.' },
        { label: '34.2', marks: 1, question: 'How did the Sri Lankan Tamils react politically to the 1956 majoritarian policies?', answer: 'Launched parties demanding recognition of Tamil as an official language, regional autonomy, and later an independent Tamil Eelam.' },
        { label: '34.3', marks: 2, question: 'Contrast the outcomes of power-sharing in Belgium and majoritarianism in Sri Lanka.', answer: 'Belgium achieved lasting unity and Brussels became EU headquarters, whereas Sri Lanka suffered a devastating decades-long civil war.' },
      ],
    },
    sectionF: [
      { code: 'A', part: 'History (2M)', clue: 'Place in Gujarat where Cotton Mill Workers organised a Satyagraha in 1918.', answer: 'Ahmedabad', mapItemId: 'sat-ahmedabad' },
      { code: 'B', part: 'History (2M)', clue: 'Special Session of Congress held in Sept 1920.', answer: 'Calcutta', mapItemId: 'inc-calcutta' },
      { code: 'i', part: 'Geography (3M)', clue: 'Dam built on the Narmada River in Gujarat.', answer: 'Sardar Sarovar Dam', mapItemId: 'dam-sardar' },
      { code: 'ii', part: 'Geography (3M)', clue: 'Deepest landlocked sea port on the east coast.', answer: 'Visakhapatnam', mapItemId: 'port-vizag' },
      { code: 'iii', part: 'Geography (3M)', clue: 'Oldest Nuclear Power Plant on the Tamil Nadu coast near Chennai.', answer: 'Kalpakkam', mapItemId: 'nuc-kalpakkam' },
    ],
  },
  {
    year: '2023',
    seriesCode: 'CBSE Code 087 · Set 32/4/1',
    examDateLabel: 'March 2023 Board Examination',
    trendNote:
      'First full post-pandemic 80-mark paper under the rationalised syllabus; tested Treaty of Vienna, Salt March, and Decentralisation.',
    sectionA: [
      {
        subject: 'History',
        chapterRef: 'Ch. 1',
        mcq: {
          id: 'pyq-2023-a1',
          number: 1,
          type: 'Direct NCERT',
          question: 'Which European power was NOT among the four victorious powers (Britain, Russia, Prussia, Austria) that signed the 1815 Treaty of Vienna?',
          options: ['Britain', 'Austria', 'Ottoman Empire', 'Prussia'],
          correctIndex: 2,
          explanation: 'Britain, Russia, Prussia, and Austria collectively defeated Napoleon and hosted the Congress of Vienna.',
        },
      },
      {
        subject: 'Geography',
        chapterRef: 'Ch. 11',
        mcq: {
          id: 'pyq-2023-a2',
          number: 2,
          type: 'Direct NCERT',
          question: 'Which industry is regarded as a "Basic / Key Industry" because heavy, medium, and light engineering industries depend on it for machinery?',
          options: ['Sugar Industry', 'Iron and Steel Industry', 'Jute Industry', 'IT Industry'],
          correctIndex: 1,
          explanation: 'Iron and steel supplies essential machinery and construction metal to all other sectors.',
        },
      },
      {
        subject: 'Political Science',
        chapterRef: 'Ch. 16',
        mcq: {
          id: 'pyq-2023-a3',
          number: 3,
          type: 'Direct NCERT',
          question: 'What minimum percentage of total valid votes and Lok Sabha seats is needed for a party to be recognised as a National Party in India?',
          options: [
            '6% votes in 4+ states in Lok Sabha/Assembly elections AND 4 Lok Sabha seats',
            '10% votes in 2 states AND 2 Lok Sabha seats',
            '2% votes in 1 state only',
            '25% seats in Rajya Sabha',
          ],
          correctIndex: 0,
          explanation: 'Election Commission criterion: 6% votes in 4+ states (LS/Assembly) plus 4 LS seats (or 2% LS seats across 3+ states).',
        },
      },
      {
        subject: 'Economics',
        chapterRef: 'Ch. 18',
        mcq: {
          id: 'pyq-2023-a4',
          number: 4,
          type: 'Direct NCERT',
          question: 'Why is sustainable development vital when using non-renewable resources like crude oil and groundwater?',
          options: [
            'Because groundwater regenerates overnight everywhere',
            'Because exhaustible stocks will run out for future generations if over-exploited',
            'Because crude oil prices always stay zero',
            'Because sustainability reduces literacy rates',
          ],
          correctIndex: 1,
          explanation: 'We have not inherited the world from our forefathers; we have borrowed it from our children.',
        },
      },
    ],
    sectionB: [
      {
        id: 'pyq-2023-b1',
        qCode: '21 (2M)',
        marks: 2,
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        question: 'Mention two impacts of the First World War on the Indian economy.',
        markingPoints: [
          'Huge increase in defence expenditure financed by war loans, customs duties, and the introduction of income tax.',
          'Prices of essential goods doubled between 1913 and 1918, causing extreme hardship for common people, alongside forced village recruitment.',
        ],
      },
      {
        id: 'pyq-2023-b2',
        qCode: '22 (2M)',
        marks: 2,
        subject: 'Geography',
        chapterRef: 'Ch. 10 · Minerals',
        question: 'Distinguish between Ferrous and Non-Ferrous minerals with one Indian example of each.',
        markingPoints: [
          'Ferrous minerals contain iron (e.g., Iron ore, Manganese, Chromite) and form the base for metallurgical industries.',
          'Non-ferrous minerals lack iron content (e.g., Copper, Bauxite, Lead, Gold) and are vital for electrical and engineering industries.',
        ],
      },
    ],
    sectionC: [
      {
        id: 'pyq-2023-c1',
        qCode: '25 (3M)',
        marks: 3,
        subject: 'Political Science',
        chapterRef: 'Ch. 14 · Federalism',
        question: 'Explain how the creation of Linguistic States and India’s Language Policy strengthened Indian federalism.',
        markingPoints: [
          'Linguistic states made administration easier and actually made the country more united rather than breaking it.',
          'No single language was imposed as the "national language"; Hindi is an official language alongside 21 other Scheduled Languages in the Eighth Schedule.',
          'Central government continued English alongside Hindi for official use after 1965, respecting non-Hindi states.',
        ],
      },
      {
        id: 'pyq-2023-c2',
        qCode: '26 (3M)',
        marks: 3,
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors',
        question: 'Compare the Public Sector and Private Sector with three clear differences.',
        markingPoints: [
          'Ownership: Public sector assets are owned and run by the government (e.g., Indian Railways); Private sector is owned by individuals/companies (e.g., TISCO, Reliance).',
          'Motive: Public sector prioritises social welfare and universal access; Private sector is guided primarily by profit.',
          'Scale & Pricing: Public sector invests heavily in public infrastructure (roads, dams, health) at affordable rates that private firms cannot provide cheaply.',
        ],
      },
    ],
    sectionD: [
      {
        id: 'pyq-2023-d1',
        qCode: '30 (5M)',
        marks: 5,
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        question: 'Why did Gandhiji choose "Salt" as the symbol to unite the nation, and trace the major events of the Civil Disobedience Movement.',
        markingPoints: [
          'Salt was consumed by rich and poor alike, making the British monopoly and tax on salt the most oppressive face of colonial rule.',
          '11 Demands letter sent to Viceroy Irwin (31 Jan 1930) was ignored.',
          'Dandi March: Gandhiji marched 240 miles from Sabarmati to Dandi with 78 volunteers over 24 days, breaking the Salt Law on 6 April 1930.',
          'Mass defiance: Peasants refused revenue and chaukidari taxes, forest tribes broke forest laws, and women picketed liquor and foreign cloth shops.',
          'Gandhi–Irwin Pact (March 1931) led to the Second Round Table Conference; movement relaunched in 1932 before fading by 1934.',
        ],
      },
      {
        id: 'pyq-2023-d2',
        qCode: '31 (5M)',
        marks: 5,
        subject: 'Political Science',
        chapterRef: 'Ch. 16 · Political Parties',
        question: 'Describe five key functions performed by political parties in a modern democracy.',
        markingPoints: [
          'Contest elections by fielding nominated candidates across constituencies.',
          'Put forward distinct policies and programmes so voters can choose a governance direction.',
          'Play a decisive role in making laws for a country through party whips in legislatures.',
          'Form and run governments by recruiting, training, and appointing ministers.',
          'Shape public opinion, act as an active Opposition criticising government failures, and connect citizens to government welfare schemes.',
        ],
      },
    ],
    sectionE: {
      id: 'pyq-2023-e1',
      subject: 'History',
      chapterRef: 'Ch. 5 · Print Culture',
      title: 'Case Extract: Print & Women’s Literacy in 19th-Century India',
      passage:
        'In East Bengal, in the early nineteenth century, Rashsundari Debi, a young married girl in a very orthodox household, learnt to read in the secrecy of her kitchen. Later, she wrote her autobiography Amar Jiban which was published in 1876. It was the first full-length autobiography published in the Bengali language.',
      subQuestions: [
        { label: '34.1', marks: 1, question: 'Why did conservative families discourage women from learning to read?', answer: 'Superstitious belief that literate women would become widows or get corrupted by romantic ideas.' },
        { label: '34.2', marks: 1, question: 'Name one 19th-century Marathi woman reformer who wrote passionately about upper-caste widows.', answer: 'Tarabai Shinde or Pandita Ramabai.' },
        { label: '34.3', marks: 2, question: 'How did early 20th-century women writers and journals empower Indian women?', answer: 'Journals written and edited by women discussed education, widowhood, remarriage, and national politics, giving women a public voice.' },
      ],
    },
    sectionF: [
      { code: 'A', part: 'History (2M)', clue: 'Place in Gujarat where farmers demanded revenue relaxation in 1917.', answer: 'Kheda', mapItemId: 'sat-kheda' },
      { code: 'B', part: 'History (2M)', clue: 'Coastal village where the Salt March concluded.', answer: 'Dandi', mapItemId: 'sat-dandi' },
      { code: 'i', part: 'Geography (3M)', clue: 'Longest earthen dam built across the Mahanadi.', answer: 'Hirakud Dam', mapItemId: 'dam-hirakud' },
      { code: 'ii', part: 'Geography (3M)', clue: 'Nuclear Power Station located in Gujarat.', answer: 'Kakrapara', mapItemId: 'nuc-kakrapara' },
      { code: 'iii', part: 'Geography (3M)', clue: 'Artificial sea port located in Tamil Nadu.', answer: 'Chennai', mapItemId: 'port-chennai' },
    ],
  },
  {
    year: '2022',
    seriesCode: 'CBSE Code 087 · Term I & II (Rationalised)',
    examDateLabel: '2021–22 Split Board Pattern',
    trendNote:
      'Focused sharply on Nationalism in India, Manufacturing, Lifelines, Political Parties, Money & Credit, and Globalisation.',
    sectionA: [
      {
        subject: 'History',
        chapterRef: 'Ch. 2',
        mcq: {
          id: 'pyq-2022-a1',
          number: 1,
          type: 'Direct NCERT',
          question: 'Who formed the "Swaraj Party" inside the Congress in 1923 to argue for returning to provincial council elections?',
          options: [
            'Jawaharlal Nehru and Subhas Chandra Bose',
            'C.R. Das and Motilal Nehru',
            'Vallabhbhai Patel and Rajendra Prasad',
            'Alluri Sitarama Raju and Baba Ramchandra',
          ],
          correctIndex: 1,
          explanation: 'C.R. Das and Motilal Nehru formed the Swaraj Party to contest elections under the 1919 Act.',
        },
      },
      {
        subject: 'Geography',
        chapterRef: 'Ch. 6',
        mcq: {
          id: 'pyq-2022-a2',
          number: 2,
          type: 'Direct NCERT',
          question: 'Under which type of erosion does running water cut through clayey soils and make deep channels making land unfit for cultivation ("bad land" in Chambal basin)?',
          options: ['Sheet erosion', 'Gully erosion', 'Wind erosion', 'Glacial erosion'],
          correctIndex: 1,
          explanation: 'Gully erosion creates ravines (known as "bad land") in the Chambal basin.',
        },
      },
      {
        subject: 'Political Science',
        chapterRef: 'Ch. 16',
        mcq: {
          id: 'pyq-2022-a3',
          number: 3,
          type: 'Direct NCERT',
          question: 'Which country is the classic NCERT example of a "One-Party System" that restricts democratic choice?',
          options: ['United States', 'United Kingdom', 'China', 'India'],
          correctIndex: 2,
          explanation: 'Only the Communist Party is legally allowed to rule in China.',
        },
      },
      {
        subject: 'Economics',
        chapterRef: 'Ch. 20',
        mcq: {
          id: 'pyq-2022-a4',
          number: 4,
          type: 'Direct NCERT',
          question: 'Why are demand deposits with commercial banks considered money?',
          options: [
            'Because banks lock gold coins in every customer’s name',
            'Because deposits can be withdrawn on demand and settled directly via cheques and digital payments',
            'Because they never earn interest',
            'Because only RBI officials hold bank accounts',
          ],
          correctIndex: 1,
          explanation: 'Cheque/digital facility against demand deposits allows direct settlement of payments without physical cash.',
        },
      },
    ],
    sectionB: [
      {
        id: 'pyq-2022-b1',
        qCode: '21 (2M)',
        marks: 2,
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        question: 'Why did Baba Ramchandra lead the peasant movement in Awadh during the Non-Cooperation Movement?',
        markingPoints: [
          'Against talukdars and landlords who demanded exorbitantly high rents and irregular cesses.',
          'Opposed begar (forced unpaid labour) and lack of security of tenure; demanded nai-dhobi bandhs.',
        ],
      },
      {
        id: 'pyq-2022-b2',
        qCode: '22 (2M)',
        marks: 2,
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        question: 'What is "Double Coincidence of Wants" and how does money eliminate it?',
        markingPoints: [
          'Double coincidence of wants requires both barter parties to agree to sell and buy each other’s exact goods simultaneously.',
          'Money acts as an intermediate medium of exchange, letting a seller swap goods for cash and buy anything later.',
        ],
      },
    ],
    sectionC: [
      {
        id: 'pyq-2022-c1',
        qCode: '25 (3M)',
        marks: 3,
        subject: 'Geography',
        chapterRef: 'Ch. 11 · Manufacturing',
        question: 'Why is the Chotanagpur Plateau region ideal for the concentration of India’s iron and steel industries?',
        markingPoints: [
          'Low cost and proximity of high-grade iron ore mines (Jharkhand–Odisha belt).',
          'Availability of high-grade coking coal and limestone nearby.',
          'Cheap skilled/unskilled labour from adjoining Bihar, Jharkhand, Odisha, and West Bengal plus proximity to Kolkata market and port.',
        ],
      },
      {
        id: 'pyq-2022-c2',
        qCode: '26 (3M)',
        marks: 3,
        subject: 'Political Science',
        chapterRef: 'Ch. 17 · Outcomes of Democracy',
        question: 'Why do democracies often appear unsuccessful in reducing economic inequalities despite achieving political equality?',
        markingPoints: [
          'Every adult holds one vote of equal value, yet a small number of ultra-rich enjoy a highly disproportionate share of wealth.',
          'Incomes of those at the bottom have declined or grown very slowly, leaving basic needs like food, housing, and education unmet.',
          'Because the poor constitute a large share of voters, democratically elected governments remain reluctant to tackle structural inequality boldly.',
        ],
      },
    ],
    sectionD: [
      {
        id: 'pyq-2022-d1',
        qCode: '30 (5M)',
        marks: 5,
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        question: 'Analyse the significance of the Poona Pact (September 1932) and the limits of the Civil Disobedience Movement.',
        markingPoints: [
          'Dr B.R. Ambedkar (Depressed Classes Association, 1930) demanded separate electorates for Dalits at the Second Round Table Conference.',
          'Gandhiji began a fast unto death fearing separate electorates would slow Dalit integration into society.',
          'Poona Pact (Sept 1932): Gave Depressed Classes reserved seats in provincial and central legislative councils, voted in by the general electorate.',
          'Muslim political organisations felt alienated after the decline of NCM-Khilafat and demands for reserved seats failed in 1928.',
          'Industrial workers (except Nagpur) stayed largely aloof as Congress aligned closely with industrialists.',
        ],
      },
      {
        id: 'pyq-2022-d2',
        qCode: '31 (5M)',
        marks: 5,
        subject: 'Economics',
        chapterRef: 'Ch. 21 · Globalisation',
        question: 'What is Globalisation? Explain the major factors that have enabled globalisation over recent decades.',
        markingPoints: [
          'Definition: Globalisation is the process of rapid integration or interconnection between countries via foreign trade, investment, technology, and people.',
          'Transportation technology: Containerisation, faster ships, and cheaper air cargo cut delivery times and costs.',
          'ICT revolution: Telecommunications, computers, and the Internet enable instant cross-border coordination and outsourcing.',
          'Liberalisation of foreign trade & investment: Removal of quotas and tariffs (e.g., India 1991 reforms) allowed freer import/export and MNC entry.',
          'WTO framework pushed developing countries toward lower trade barriers.',
        ],
      },
    ],
    sectionE: {
      id: 'pyq-2022-e1',
      subject: 'Geography',
      chapterRef: 'Ch. 11 · Manufacturing',
      title: 'Case Extract: Backbone of Development — Manufacturing',
      passage:
        'Manufacturing sector is considered the backbone of development in general and economic development in particular. Manufacturing industries not only help in modernising agriculture, which forms the backbone of our economy, they also reduce the heavy dependence of people on agricultural income by providing them jobs in secondary and tertiary sectors.',
      subQuestions: [
        { label: '35.1', marks: 1, question: 'How do manufacturing industries help modernise Indian agriculture?', answer: 'By supplying tractors, irrigation pumps, fertilisers, pesticides, and PVC pipes.' },
        { label: '35.2', marks: 1, question: 'What are "agglomeration economies"?', answer: 'Tendency of industries to cluster together in cities to share banking, transport, insurance, and labour benefits.' },
        { label: '35.3', marks: 2, question: 'Explain two economic benefits of exporting manufactured goods over raw materials.', answer: 'Brings much higher foreign exchange earnings and transforms raw inputs into higher-value finished products.' },
      ],
    },
    sectionF: [
      { code: 'A', part: 'History (2M)', clue: 'Place associated with the Jallianwala Bagh massacre.', answer: 'Amritsar', mapItemId: 'sat-amritsar' },
      { code: 'B', part: 'History (2M)', clue: '1920 December Session where Non-Cooperation was ratified.', answer: 'Nagpur', mapItemId: 'inc-nagpur' },
      { code: 'i', part: 'Geography (3M)', clue: 'Dam built on the Krishna river on Telangana–Andhra border.', answer: 'Nagarjuna Sagar Dam', mapItemId: 'dam-nagarjuna' },
      { code: 'ii', part: 'Geography (3M)', clue: 'Software Technology Park in Uttar Pradesh near Delhi.', answer: 'Noida', mapItemId: 'stp-noida' },
      { code: 'iii', part: 'Geography (3M)', clue: 'Major International Airport in Tamil Nadu (Meenambakkam).', answer: 'Chennai', mapItemId: 'air-chennai' },
    ],
  },
  {
    year: '2021',
    seriesCode: 'CBSE Official SQP / Rationalised Assessment',
    examDateLabel: '2021 CBSE Board Assessment Pattern',
    trendNote:
      'Because 2021 main board exams were replaced by internal assessment, these are the official 2021 CBSE Sample Question Paper items aligned to the 2026–27 syllabus.',
    sectionA: [
      {
        subject: 'History',
        chapterRef: 'Ch. 1',
        mcq: {
          id: 'pyq-2021-a1',
          number: 1,
          type: 'Direct NCERT',
          question: 'Who painted the series of four prints in 1848 visualising a dream of a world made up of "democratic and social Republics"?',
          options: ['Eugene Delacroix', 'Frédéric Sorrieu', 'Karl Kaspar Fritz', 'Lorenz Clasen'],
          correctIndex: 1,
          explanation: 'French artist Frédéric Sorrieu created the iconic utopian print series in 1848.',
        },
      },
      {
        subject: 'Geography',
        chapterRef: 'Ch. 9',
        mcq: {
          id: 'pyq-2021-a2',
          number: 2,
          type: 'Direct NCERT',
          question: 'In which type of farming is a single crop grown on a large estate using capital-intensive inputs and migrant labour for market export?',
          options: [
            'Primitive subsistence farming',
            'Intensive subsistence farming',
            'Plantation agriculture',
            'Mixed farming',
          ],
          correctIndex: 2,
          explanation: 'Plantations (tea in Assam, coffee in Karnataka, rubber in Kerala) bridge agriculture and industry.',
        },
      },
      {
        subject: 'Political Science',
        chapterRef: 'Ch. 13',
        mcq: {
          id: 'pyq-2021-a3',
          number: 3,
          type: 'Direct NCERT',
          question: 'Which city in Belgium has a special separate government with equal Dutch and French representation despite being 80% French-speaking?',
          options: ['Antwerp', 'Ghent', 'Brussels', 'Bruges'],
          correctIndex: 2,
          explanation: 'Brussels balanced the national Dutch majority with an equal French-Dutch seat share.',
        },
      },
      {
        subject: 'Economics',
        chapterRef: 'Ch. 19',
        mcq: {
          id: 'pyq-2021-a4',
          number: 4,
          type: 'Direct NCERT',
          question: 'Which value is counted when calculating Gross Domestic Product (GDP) to avoid double counting?',
          options: [
            'Value of all intermediate raw materials plus final goods',
            'Value of all final goods and services produced within a country during a particular year',
            'Value of unpaid household chores only',
            'Total government tax revenue only',
          ],
          correctIndex: 1,
          explanation: 'Final goods already incorporate the value of intermediate inputs like wheat and flour inside biscuit prices.',
        },
      },
    ],
    sectionB: [
      {
        id: 'pyq-2021-b1',
        qCode: '21 (2M)',
        marks: 2,
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        question: 'Explain any two ways in which Romanticism contributed to nationalist feelings in Europe.',
        markingPoints: [
          'Criticised the glorification of reason and science, focusing instead on emotions, intuition, and a shared collective heritage.',
          'Collected vernacular folk songs, folk dances, and folk tales (e.g., Grimm Brothers, Karol Kurpinski) to build national consciousness among illiterate masses.',
        ],
      },
      {
        id: 'pyq-2021-b2',
        qCode: '22 (2M)',
        marks: 2,
        subject: 'Economics',
        chapterRef: 'Ch. 18 · Development',
        question: 'Why do different persons have different, and sometimes conflicting, developmental goals? Give one example.',
        markingPoints: [
          'Life situations vary across individuals, shaping differing priorities.',
          'Example: Industrialists want more dams for cheap electricity, whereas displaced tribals want small check dams to preserve their ancestral land.',
        ],
      },
    ],
    sectionC: [
      {
        id: 'pyq-2021-c1',
        qCode: '25 (3M)',
        marks: 3,
        subject: 'Geography',
        chapterRef: 'Ch. 8 · Water Resources',
        question: 'Give three causes of acute water scarcity in India even in regions receiving high rainfall.',
        markingPoints: [
          'Over-exploitation and excessive use by a large growing population requiring more food grain via irrigated dry-season agriculture.',
          'Intensive industrialisation and urbanisation demanding vast water and hydroelectric power.',
          'Deteriorating water quality (bad quality) due to domestic sewage, industrial effluents, pesticides, and fertilisers.',
        ],
      },
      {
        id: 'pyq-2021-c2',
        qCode: '26 (3M)',
        marks: 3,
        subject: 'Political Science',
        chapterRef: 'Ch. 15 · Gender, Religion & Caste',
        question: 'State three forms of discrimination faced by women in India despite constitutional equality.',
        markingPoints: [
          'Lower female literacy rate compared to males and higher school dropout rates.',
          'Unequal remuneration for equal work despite the Equal Remuneration Act, 1976, and unpaid household work undervaluation.',
          'Declining child sex ratio in some regions and low representation of women in state assemblies and Parliament.',
        ],
      },
    ],
    sectionD: [
      {
        id: 'pyq-2021-d1',
        qCode: '30 (5M)',
        marks: 5,
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        question: 'Why did the Balkan region become the most serious source of nationalist tension in Europe after 1871?',
        markingPoints: [
          'Ethnic & geographical diversity: Inhabited by Slavic groups across modern Romania, Bulgaria, Albania, Greece, Croatia, Bosnia-Herzegovina, etc.',
          'Disintegration of the Ottoman Empire left Balkan nationalities breaking away one by one citing lost independence.',
          'Romantic nationalism fuelled mutual jealousy as each Balkan state hoped to grab more territory at the others’ expense.',
          'Big Power Rivalry: Russia, Germany, England, and Austro-Hungary competed fiercely over Balkan trade, colonies, and naval power.',
          'This explosive rivalry sparked a series of Balkan wars and ultimately triggered the First World War in 1914.',
        ],
      },
      {
        id: 'pyq-2021-d2',
        qCode: '31 (5M)',
        marks: 5,
        subject: 'Geography',
        chapterRef: 'Ch. 9 · Agriculture',
        question: 'Compare "Primitive Subsistence Farming" and "Commercial Farming" on five points.',
        markingPoints: [
          'Land size: Primitive uses small patches of forest land; Commercial uses large tracts/plantations.',
          'Tools: Primitive relies on hoe, dao, and digging sticks; Commercial uses modern tractors, harvesters, and machinery.',
          'Inputs: Primitive depends on monsoon and natural soil fertility; Commercial uses HYV seeds, chemical fertilisers, and pesticides.',
          'Labour: Primitive uses family/community labour; Commercial employs hired/migrant labour.',
          'Purpose: Primitive grows food for family survival (e.g., Jhumming); Commercial produces crops like sugarcane, cotton, or tea strictly for market sale.',
        ],
      },
    ],
    sectionE: {
      id: 'pyq-2021-e1',
      subject: 'Political Science',
      chapterRef: 'Ch. 14 · Federalism',
      title: 'Case Extract: Decentralisation to the Third Tier',
      passage:
        'When power is taken away from Central and State governments and given to local government, it is called decentralisation. The basic idea behind decentralisation is that there are a large number of problems and issues which are best settled at the local level. People have better knowledge of problems in their localities.',
      subQuestions: [
        { label: '34.1', marks: 1, question: 'What is the popular name given to rural local government in India?', answer: 'Panchayati Raj.' },
        { label: '34.2', marks: 1, question: 'Who supervises the functioning of the Gram Panchayat in a village?', answer: 'The Gram Sabha (consisting of all adult voters in the village), which meets at least twice or thrice a year.' },
        { label: '34.3', marks: 2, question: 'State two major powers reserved for local urban bodies (Municipalities/Corporations) since 1992.', answer: 'Regular mandatory 5-year elections conducted by State Election Commissions and 33% seat reservation for women.' },
      ],
    },
    sectionF: [
      { code: 'A', part: 'History (2M)', clue: '1927 INC Session held in Southern India.', answer: 'Madras', mapItemId: 'inc-madras' },
      { code: 'B', part: 'History (2M)', clue: 'Indigo planters Satyagraha (1917).', answer: 'Champaran', mapItemId: 'sat-champaran' },
      { code: 'i', part: 'Geography (3M)', clue: 'Dam constructed on the Chenab River in Jammu & Kashmir.', answer: 'Salal Dam', mapItemId: 'dam-salal' },
      { code: 'ii', part: 'Geography (3M)', clue: 'Oldest Nuclear Power Station on the Konkan coast of Maharashtra.', answer: 'Tarapur', mapItemId: 'nuc-tarapur' },
      { code: 'iii', part: 'Geography (3M)', clue: 'Major iron and steel plant in Jharkhand (public sector).', answer: 'Bokaro', mapItemId: 'stl-bokaro' },
    ],
  },
  {
    year: '2020',
    seriesCode: 'CBSE Code 087 · Set 32/1/1',
    examDateLabel: 'March 2020 Board Examination',
    trendNote:
      'Last pre-COVID regular 80-mark paper; heavily tested Napoleonic Code, Alluri Sitarama Raju, Minerals, and Formal Credit.',
    sectionA: [
      {
        subject: 'History',
        chapterRef: 'Ch. 1',
        mcq: {
          id: 'pyq-2020-a1',
          number: 1,
          type: 'Direct NCERT',
          question: 'Which of the following revolutions is called the "first clear expression of nationalism" in Europe?',
          options: ['Russian Revolution', 'French Revolution (1789)', 'Glorious Revolution', 'Industrial Revolution'],
          correctIndex: 1,
          explanation: 'The 1789 French Revolution transferred sovereignty from absolute monarchy to a body of French citizens.',
        },
      },
      {
        subject: 'Geography',
        chapterRef: 'Ch. 10',
        mcq: {
          id: 'pyq-2020-a2',
          number: 2,
          type: 'Direct NCERT',
          question: 'Which mineral is found in placer deposits of valley floors and is the chief ore of aluminium?',
          options: ['Bauxite (from rock weathering)', 'Magnetite', 'Mica', 'Gypsum'],
          correctIndex: 0,
          explanation: 'Bauxite forms from decomposition of surface rocks rich in aluminium silicates (Amarkantak, Bilaspur, Koraput).',
        },
      },
      {
        subject: 'Political Science',
        chapterRef: 'Ch. 13',
        mcq: {
          id: 'pyq-2020-a3',
          number: 3,
          type: 'Direct NCERT',
          question: 'Which community enjoyed the benefits of economic development and education much later in Belgium, causing tension in the 1950s–60s?',
          options: ['German-speaking', 'French-speaking', 'Dutch-speaking', 'Italian-speaking'],
          correctIndex: 2,
          explanation: 'The minority French-speaking community was relatively rich and powerful, sparking resentment from the Dutch majority.',
        },
      },
      {
        subject: 'Economics',
        chapterRef: 'Ch. 18',
        mcq: {
          id: 'pyq-2020-a4',
          number: 4,
          type: 'Direct NCERT',
          question: 'What does Body Mass Index (BMI) measure when assessing adult nourishment levels?',
          options: [
            'Weight in kg divided by height in metres squared',
            'Annual income divided by family size',
            'Literacy rate multiplied by life expectancy',
            'Calorie intake per month',
          ],
          correctIndex: 0,
          explanation: 'BMI = Weight (kg) / Height (m)²; under 18.5 indicates undernourishment, above 25 overweight.',
        },
      },
    ],
    sectionB: [
      {
        id: 'pyq-2020-b1',
        qCode: '21 (2M)',
        marks: 2,
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        question: 'How did Alluri Sitarama Raju interpret Gandhiji’s message among the tribals of the Gudem Hills?',
        markingPoints: [
          'Claimed special astrological/healing powers and inspired tribals to wear khadi and give up drinking.',
          'At the same time, asserted that India could only be liberated by force—not non-violence—leading guerrilla attacks on police stations.',
        ],
      },
      {
        id: 'pyq-2020-b2',
        qCode: '22 (2M)',
        marks: 2,
        subject: 'Geography',
        chapterRef: 'Ch. 10 · Minerals',
        question: 'Why is Copper heavily used in electrical cables, electronics, and chemical industries?',
        markingPoints: [
          'Copper is highly malleable, ductile, and an exceptional conductor of heat and electricity.',
          'Major Indian mines include Balaghat (MP), Khetri (Rajasthan), and Singhbhum (Jharkhand).',
        ],
      },
    ],
    sectionC: [
      {
        id: 'pyq-2020-c1',
        qCode: '25 (3M)',
        marks: 3,
        subject: 'Political Science',
        chapterRef: 'Ch. 14 · Federalism',
        question: 'Distinguish between "Coming Together" and "Holding Together" federations with examples.',
        markingPoints: [
          'Coming Together: Independent states pool sovereignty voluntarily to build a bigger unit (USA, Switzerland, Australia); all constituent states hold equal power.',
          'Holding Together: A large country divides power between constituent states and the national government (India, Spain, Belgium).',
          'In Holding Together, the Central Government tends to be more powerful than states, and some units enjoy special status.',
        ],
      },
      {
        id: 'pyq-2020-c2',
        qCode: '26 (3M)',
        marks: 3,
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        question: 'Explain how commercial banks mediate between those with surplus funds and those in need of credit.',
        markingPoints: [
          'Banks accept surplus cash deposits from households/businesses and pay them interest.',
          'Keeping only ~15% cash reserve for daily withdrawals, banks lend the major portion to borrowers for farming, factories, and housing.',
          'The difference between interest charged from borrowers and interest paid to depositors is the banks’ main source of income.',
        ],
      },
    ],
    sectionD: [
      {
        id: 'pyq-2020-d1',
        qCode: '30 (5M)',
        marks: 5,
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        question: 'Explain the major decisions taken at the Congress of Vienna in 1815.',
        markingPoints: [
          'Hosted by Austrian Chancellor Duke Metternich to undo most Napoleonic changes.',
          'Bourbon dynasty was restored to power in France, and France lost territories annexed under Napoleon.',
          'A series of buffer states were erected on French borders (Kingdom of the Netherlands, Genoa added to Piedmont) to prevent future French expansion.',
          'Prussia received important western territories; Austria got control of northern Italy; Russia got part of Poland.',
          'The German confederation of 39 states set up by Napoleon was left untouched to preserve conservative autocratic order.',
        ],
      },
      {
        id: 'pyq-2020-d2',
        qCode: '31 (5M)',
        marks: 5,
        subject: 'Geography',
        chapterRef: 'Ch. 11 · Manufacturing',
        question: 'Describe five factors responsible for the location of Cotton Textile Mills in Maharashtra and Gujarat in early years.',
        markingPoints: [
          'Availability of abundant raw cotton grown in the black soil belt of Deccan.',
          'Moist humid coastal climate prevents yarn from breaking during spinning.',
          'Dense market network and skilled traditional weaving labour.',
          'Accessible transport network linking Mumbai and Ahmedabad ports for machinery import and cloth export.',
          'Cheap hydroelectricity and banking capital available in port cities.',
        ],
      },
    ],
    sectionE: {
      id: 'pyq-2020-e1',
      subject: 'Economics',
      chapterRef: 'Ch. 18 · Development',
      title: 'Case Extract: Income vs Public Facilities',
      passage:
        'Money in your pocket cannot buy all the goods and services that you may need to live well. Normally, your money cannot buy you a pollution-free environment or ensure that you get unadulterated medicines, unless you can afford to shift to a community that already has all these things.',
      subQuestions: [
        { label: '34.1', marks: 1, question: 'Name any one non-material goal people value alongside income.', answer: 'Equal treatment, freedom, security, or respect from others.' },
        { label: '34.2', marks: 1, question: 'Why is collective provision of security or sanitation cheaper than individual buying?', answer: 'Providing collective services for an entire locality/society shares infrastructure costs efficiently.' },
        { label: '34.3', marks: 2, question: 'Mention two public facilities essential for human development across Indian states.', answer: 'Public Distribution System (PDS) fair-price rations and public schools/primary healthcare centres.' },
      ],
    },
    sectionF: [
      { code: 'A', part: 'History (2M)', clue: 'Special Sept 1920 Congress Session.', answer: 'Calcutta', mapItemId: 'inc-calcutta' },
      { code: 'B', part: 'History (2M)', clue: 'Place in Gujarat where Salt Law was violated.', answer: 'Dandi', mapItemId: 'sat-dandi' },
      { code: 'i', part: 'Geography (3M)', clue: 'Dam built on the Chambal River in Rajasthan.', answer: 'Rana Pratap Sagar Dam', mapItemId: 'dam-rana' },
      { code: 'ii', part: 'Geography (3M)', clue: 'Software Technology Park known as India’s Silicon Valley.', answer: 'Bengaluru', mapItemId: 'stp-bengaluru' },
      { code: 'iii', part: 'Geography (3M)', clue: 'Major Iron & Steel Plant in West Bengal.', answer: 'Durgapur', mapItemId: 'stl-durgapur' },
    ],
  },
  {
    year: '2019',
    seriesCode: 'CBSE Code 087 · Set 32/1/1',
    examDateLabel: 'March 2019 Board Examination',
    trendNote:
      'Known for direct 5-mark analytical questions on Frankfurt Parliament, Print Revolution, Secularism, and Coalition Federalism.',
    sectionA: [
      {
        subject: 'History',
        chapterRef: 'Ch. 5',
        mcq: {
          id: 'pyq-2019-a1',
          number: 1,
          type: 'Direct NCERT',
          question: 'Which is the oldest printed Japanese book dating to AD 868 containing six sheets of text and woodcut illustrations?',
          options: ['Ukiyo', 'Diamond Sutra', 'Ninety-Five Theses', 'Gulamgiri'],
          correctIndex: 1,
          explanation: 'The Buddhist Diamond Sutra (AD 868) is Japan’s oldest surviving printed book.',
        },
      },
      {
        subject: 'Geography',
        chapterRef: 'Ch. 6',
        mcq: {
          id: 'pyq-2019-a2',
          number: 2,
          type: 'Direct NCERT',
          question: 'Where was the First International Earth Summit held in June 1992 to adopt Agenda 21?',
          options: ['Kyoto', 'Paris', 'Rio de Janeiro', 'Geneva'],
          correctIndex: 2,
          explanation: 'Over 100 heads of state met in Rio de Janeiro, Brazil (1992) for sustainable global development.',
        },
      },
      {
        subject: 'Political Science',
        chapterRef: 'Ch. 14',
        mcq: {
          id: 'pyq-2019-a3',
          number: 3,
          type: 'Direct NCERT',
          question: 'Which event after 1990 marked the beginning of true coalition federalism in India?',
          options: [
            'Abolition of Panchayati Raj',
            'Rise of regional political parties and coalition governments at the Centre',
            'Single-party dominance in every state',
            'Removal of the Supreme Court’s jurisdiction',
          ],
          correctIndex: 1,
          explanation: 'Post-1990 coalition governments made it impossible for the Centre to dismiss State governments arbitrarily.',
        },
      },
      {
        subject: 'Economics',
        chapterRef: 'Ch. 20',
        mcq: {
          id: 'pyq-2019-a4',
          number: 4,
          type: 'Direct NCERT',
          question: 'Which organisation in Bangladesh founded by Prof. Muhammad Yunus demonstrates that poor women are reliable borrowers?',
          options: ['SEWA', 'Grameen Bank', 'NABARD', 'World Bank'],
          correctIndex: 1,
          explanation: 'Grameen Bank reached millions of low-income rural women borrowers with ~99% repayment rates.',
        },
      },
    ],
    sectionB: [
      {
        id: 'pyq-2019-b1',
        qCode: '21 (2M)',
        marks: 2,
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        question: 'Why did Britain’s pathway to a nation-state differ from continental Europe?',
        markingPoints: [
          'Rather than sudden upheaval or revolution, Britain formed through a long drawn-out parliamentary process.',
          'The Act of Union (1707) merged Scotland into England, suppressing Gaelic identity, and Ireland was forcibly incorporated in 1801.',
        ],
      },
      {
        id: 'pyq-2019-b2',
        qCode: '22 (2M)',
        marks: 2,
        subject: 'Geography',
        chapterRef: 'Ch. 9 · Agriculture',
        question: 'Distinguish between Rabi and Kharif cropping seasons with two crops each.',
        markingPoints: [
          'Rabi: Sown in winter (Oct–Dec), harvested in summer (Apr–June); e.g., Wheat, Barley, Gram, Mustard.',
          'Kharif: Grown with monsoon onset, harvested in Sept–Oct; e.g., Rice (Paddy), Maize, Cotton, Jowar.',
        ],
      },
    ],
    sectionC: [
      {
        id: 'pyq-2019-c1',
        qCode: '25 (3M)',
        marks: 3,
        subject: 'History',
        chapterRef: 'Ch. 5 · Print Culture',
        question: 'Explain three ways print culture created the conditions for the French Revolution.',
        markingPoints: [
          'Popularised Enlightenment thinkers (Voltaire, Rousseau), questioning sacred tradition, Church authority, and despotic monarchy.',
          'Created a new public culture of dialogue, critical reasoning, and debate.',
          'Cartoons and caricatures ridiculed the monarchy’s luxury versus commoners’ hardship, fuelling anti-royalist hostility.',
        ],
      },
      {
        id: 'pyq-2019-c2',
        qCode: '26 (3M)',
        marks: 3,
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors',
        question: 'How are the three sectors of the economy interdependent? Explain with one Indian example.',
        markingPoints: [
          'Primary supplies raw materials (cotton, iron ore, sugarcane) to Secondary factories.',
          'Secondary supplies tractors, fertilisers, and machinery back to Primary farms.',
          'Tertiary supports both via transport, cold storage, banking, and wholesale markets (e.g., sugarcane harvested -> sugar mill -> transport & retail sale).',
        ],
      },
    ],
    sectionD: [
      {
        id: 'pyq-2019-d1',
        qCode: '30 (5M)',
        marks: 5,
        subject: 'Political Science',
        chapterRef: 'Ch. 15 · Gender, Religion & Caste',
        question: 'Explain five ways communalism can take various forms in Indian politics.',
        markingPoints: [
          'Everyday prejudices: Religious stereotypes and belief in the superiority of one’s religion over others.',
          'Political dominance: Majority community quest for majoritarian dominance or minority quest for a separate political unit.',
          'Political mobilisation: Using sacred symbols, religious leaders, and emotional appeals to unite voters along religious lines.',
          'Communal violence: Ugly eruption of communal riots and massacres (e.g., Partition violence).',
          'Constitutional safeguard: Secular state strictly bans state religion and guards religious equality.',
        ],
      },
      {
        id: 'pyq-2019-d2',
        qCode: '31 (5M)',
        marks: 5,
        subject: 'Geography',
        chapterRef: 'Ch. 10 · Minerals & Energy',
        question: 'Why is Coal still India’s most important fossil fuel, and compare its four geological types.',
        markingPoints: [
          'Coal meets a substantial share of India’s commercial power generation and industrial metallurgy needs.',
          'Anthracite: Highest quality hard coal (over 80% carbon).',
          'Bituminous: Most popular in commercial use; high-grade metallurgical coal used in smelting iron.',
          'Lignite: Low-grade brown coal, soft with high moisture (found in Neyveli, Tamil Nadu).',
          'Peat: Decaying plants in swamps with low carbon, high moisture, and low heating capacity.',
        ],
      },
    ],
    sectionE: {
      id: 'pyq-2019-e1',
      subject: 'Economics',
      chapterRef: 'Ch. 20 · Money & Credit',
      title: 'Case Extract: Debt-Trap vs Productive Credit',
      passage:
        'Swapna, a small farmer, grows groundnut on her three acres of land. She takes a loan from the moneylender to meet the expenses of cultivation, hoping her harvest would help repay the loan. Midway through the season the crop is hit by pests and fails. Even after spraying expensive pesticides, it makes little difference, and Swapna has to sell a part of her land to pay off the debt.',
      subQuestions: [
        { label: '34.1', marks: 1, question: 'What happened to Swapna’s credit outcome in this case?', answer: 'Credit pushed her into a painful debt-trap instead of increasing her earnings.' },
        { label: '34.2', marks: 1, question: 'Why was Swapna unable to recover after borrowing again the next year?', answer: 'Compounded high informal interest exceeded modest crop earnings.' },
        { label: '34.3', marks: 2, question: 'Contrast Swapna’s outcome with a successful formal credit case like Salim’s.', answer: 'Salim borrowed working capital at low cost, delivered shoe orders on time, made profit, and repaid smoothly; Swapna suffered crop risk + costly informal loan.' },
      ],
    },
    sectionF: [
      { code: 'A', part: 'History (2M)', clue: 'Cotton mill workers Satyagraha (1918).', answer: 'Ahmedabad', mapItemId: 'sat-ahmedabad' },
      { code: 'B', part: 'History (2M)', clue: 'Jallianwala Bagh incident city.', answer: 'Amritsar', mapItemId: 'sat-amritsar' },
      { code: 'i', part: 'Geography (3M)', clue: 'Dam on Tungabhadra river in Karnataka.', answer: 'Tungabhadra Dam', mapItemId: 'dam-tungabhadra' },
      { code: 'ii', part: 'Geography (3M)', clue: 'Major Oil Field in Assam (oldest in India).', answer: 'Digboi', mapItemId: 'oil-digboi' },
      { code: 'iii', part: 'Geography (3M)', clue: 'Deepest coastal international airport / port in Kerala (Kochi).', answer: 'Kochi', mapItemId: 'port-kochi' },
    ],
  },
  {
    year: '2018',
    seriesCode: 'CBSE Code 087 · Set 32/1',
    examDateLabel: 'March 2018 Board Examination',
    trendNote:
      'Notable for testing Allegories (Marianne & Germania), Non-Cooperation withdrawal at Chauri Chaura, and Consumer Awareness / SHGs.',
    sectionA: [
      {
        subject: 'History',
        chapterRef: 'Ch. 1',
        mcq: {
          id: 'pyq-2018-a1',
          number: 1,
          type: 'Direct NCERT',
          question: 'Which female allegory wore a crown of oak leaves symbolising heroism in German art?',
          options: ['Marianne', 'Britannia', 'Germania', 'Bharat Mata'],
          correctIndex: 2,
          explanation: 'Germania symbolised the German nation wearing oak leaves (heroism).',
        },
      },
      {
        subject: 'Geography',
        chapterRef: 'Ch. 6',
        mcq: {
          id: 'pyq-2018-a2',
          number: 2,
          type: 'Direct NCERT',
          question: 'What is the difference between Khadar and Bangar alluvial soils?',
          options: [
            'Khadar is older alluvial with kankar nodules; Bangar is new silt',
            'Khadar is new, finer, more fertile alluvial deposited annually; Bangar is older with kankar nodules',
            'Khadar is volcanic black lava soil',
            'Bangar is found only in Ladakh',
          ],
          correctIndex: 1,
          explanation: 'Khadar = new fertile flood silt; Bangar = old higher terrace soil with kankar.',
        },
      },
      {
        subject: 'Political Science',
        chapterRef: 'Ch. 14',
        mcq: {
          id: 'pyq-2018-a3',
          number: 3,
          type: 'Direct NCERT',
          question: 'Which subjects belong to the Union List of the Indian Constitution?',
          options: [
            'Police, Trade, Agriculture',
            'Defence, Foreign Affairs, Banking, Currency',
            'Forests, Trade Unions, Adoption',
            'Irrigation and Local Sanitation',
          ],
          correctIndex: 1,
          explanation: 'National unity subjects like Defence, Banking, Communications, and Currency are in the Union List.',
        },
      },
      {
        subject: 'Economics',
        chapterRef: 'Ch. 21',
        mcq: {
          id: 'pyq-2018-a4',
          number: 4,
          type: 'Direct NCERT',
          question: 'What is a "Trade Barrier" imposed by a government?',
          options: [
            'Tax on imports or quotas restricting import quantities',
            'Free trade pact between countries',
            'Building new container ports',
            'Subsidising internet access',
          ],
          correctIndex: 0,
          explanation: 'Governments use import taxes or quotas to regulate foreign goods entering domestic markets.',
        },
      },
    ],
    sectionB: [
      {
        id: 'pyq-2018-b1',
        qCode: '21 (2M)',
        marks: 2,
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        question: 'Why did Mahatma Gandhi abruptly withdraw the Non-Cooperation Movement in February 1922?',
        markingPoints: [
          'At Chauri Chaura in Gorakhpur (UP), a peaceful demonstration turned violent and burnt a police station killing 22 policemen.',
          'Gandhiji felt satyagrahis needed proper training in non-violence before engaging in mass struggles.',
        ],
      },
      {
        id: 'pyq-2018-b2',
        qCode: '22 (2M)',
        marks: 2,
        subject: 'Political Science',
        chapterRef: 'Ch. 15 · Gender, Religion & Caste',
        question: 'What is meant by "Feminist Movement"? State its primary demand.',
        markingPoints: [
          'Organised agitation by women and men advocating equal social, economic, and political rights for women.',
          'Demands equal voting rights, educational/career access, and equality in personal and family life.',
        ],
      },
    ],
    sectionC: [
      {
        id: 'pyq-2018-c1',
        qCode: '25 (3M)',
        marks: 3,
        subject: 'Geography',
        chapterRef: 'Ch. 8 · Water Resources',
        question: 'Why have multi-purpose river projects and large dams faced severe social and ecological opposition recently?',
        markingPoints: [
          'Displacement of local tribal and farming communities without fair rehabilitation (e.g., Narmada Bachao Andolan).',
          'Excessive reservoir sedimentation and rockier stream beds harming aquatic habitats and spawning migration.',
          'Inter-state water disputes (Krishna–Godavari, Kaveri) and induced earthquakes or floods during heavy rains.',
        ],
      },
      {
        id: 'pyq-2018-c2',
        qCode: '26 (3M)',
        marks: 3,
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors',
        question: 'How does the Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA 2005) guarantee the "Right to Work"?',
        markingPoints: [
          'Implemented in around 625 districts across India guaranteeing 100 days of wage employment per year to rural households able and willing to work.',
          'If the government fails to provide work within 15 days, the applicant receives a daily unemployment allowance.',
          'Prioritises rural asset-building projects (ponds, canals, rural roads) raising future agricultural productivity.',
        ],
      },
    ],
    sectionD: [
      {
        id: 'pyq-2018-d1',
        qCode: '30 (5M)',
        marks: 5,
        subject: 'History',
        chapterRef: 'Ch. 1 · Nationalism in Europe',
        question: 'Describe the 1848 Revolution of the Liberals and why the Frankfurt Parliament failed.',
        markingPoints: [
          'Led by educated middle classes demanding constitutionalism with national unification (freedom of press & association).',
          '831 elected representatives assembled in the Church of St Paul, Frankfurt (18 May 1848), drafting a constitution for a parliamentary German nation.',
          'King Friedrich Wilhelm IV of Prussia rejected the crown offered by elected deputies and joined other monarchs to oppose the assembly.',
          'Social base eroded: Middle-class dominated parliament ignored workers’ and artisans’ demands, losing mass support.',
          'Women were denied suffrage rights and confined to observers’ galleries; troops disbanded the assembly in 1849.',
        ],
      },
      {
        id: 'pyq-2018-d2',
        qCode: '31 (5M)',
        marks: 5,
        subject: 'Political Science',
        chapterRef: 'Ch. 14 · Federalism',
        question: 'Explain five key features of Federalism as practised under the Indian Constitution.',
        markingPoints: [
          'Two or more tiers of government (Union, State, and third-tier Local bodies).',
          'Different tiers govern the same citizens, but each tier has clearly specified jurisdiction in legislation, taxation, and administration.',
          'Three-fold distribution of legislative powers: Union List, State List, and Concurrent List.',
          'Fundamental provisions of the Constitution cannot be altered unilaterally by one level; requires special majority + half of state legislatures.',
          'Independent Judiciary (Supreme Court) acts as umpire in disputes between Centre and States, backed by independent revenue sources.',
        ],
      },
    ],
    sectionE: {
      id: 'pyq-2018-e1',
      subject: 'Geography',
      chapterRef: 'Ch. 6 · Resources',
      title: 'Case Extract: Land Degradation in India',
      passage:
        'Some human activities such as deforestation, over-grazing, mining and quarrying too have contributed significantly in land degradation. Mining sites are abandoned after excavation work is complete leaving deep scars and traces of over-burdening. In states like Jharkhand, Chhattisgarh, Madhya Pradesh and Odisha deforestation due to mining have caused severe land degradation.',
      subQuestions: [
        { label: '34.1', marks: 1, question: 'Name two states where over-grazing is the primary cause of land degradation.', answer: 'Gujarat, Rajasthan, Madhya Pradesh, or Maharashtra.' },
        { label: '34.2', marks: 1, question: 'How does industrial mineral processing (grinding limestone) degrade surrounding soil?', answer: 'Generates huge dust clouds in the atmosphere that settle on land and block rainwater infiltration into soil.' },
        { label: '34.3', marks: 2, question: 'Suggest two arid/semi-arid methods to check wind erosion and sand dune expansion.', answer: 'Planting shelter belts of trees and growing thorny bushes to stabilise sand dunes.' },
      ],
    },
    sectionF: [
      { code: 'A', part: 'History (2M)', clue: '1920 December Session of INC.', answer: 'Nagpur', mapItemId: 'inc-nagpur' },
      { code: 'B', part: 'History (2M)', clue: 'Peasant Satyagraha against revenue collection (1917).', answer: 'Kheda', mapItemId: 'sat-kheda' },
      { code: 'i', part: 'Geography (3M)', clue: 'Dam built on the Narmada River.', answer: 'Sardar Sarovar Dam', mapItemId: 'dam-sardar' },
      { code: 'ii', part: 'Geography (3M)', clue: 'Thermal Power Station in Assam.', answer: 'Namrup', mapItemId: 'thm-namrup' },
      { code: 'iii', part: 'Geography (3M)', clue: 'Major sea port in Odisha exporting iron ore.', answer: 'Paradip', mapItemId: 'port-paradip' },
    ],
  },
  {
    year: '2017',
    seriesCode: 'CBSE Code 087 · Set 32/1/1',
    examDateLabel: 'March 2017 Board Examination',
    trendNote:
      'High-yield questions on Jallianwala Bagh aftermath, Alluvial vs Laterite soil, Political Party reforms, and Formal vs Informal Credit.',
    sectionA: [
      {
        subject: 'History',
        chapterRef: 'Ch. 2',
        mcq: {
          id: 'pyq-2017-a1',
          number: 1,
          type: 'Direct NCERT',
          question: 'Why was the Simon Commission (1928) greeted with the slogan "Go Back Simon" upon arriving in India?',
          options: [
            'It proposed immediate independence in 1929',
            'The seven-member commission had not a single Indian member',
            'It cancelled the Rowlatt Act immediately',
            'It supported the Swadeshi boycott',
          ],
          correctIndex: 1,
          explanation: 'All members of the statutory commission looking into India’s constitutional system were British.',
        },
      },
      {
        subject: 'Geography',
        chapterRef: 'Ch. 9',
        mcq: {
          id: 'pyq-2017-a2',
          number: 2,
          type: 'Direct NCERT',
          question: 'Which country is the largest producer AND consumer of pulses in the world?',
          options: ['Brazil', 'China', 'India', 'Bangladesh'],
          correctIndex: 2,
          explanation: 'India is both the largest producer and consumer of pulses (major vegetarian protein source).',
        },
      },
      {
        subject: 'Political Science',
        chapterRef: 'Ch. 16',
        mcq: {
          id: 'pyq-2017-a3',
          number: 3,
          type: 'Direct NCERT',
          question: 'What are the three integral components of a Political Party?',
          options: [
            'Judges, Bureaucrats, and Voters',
            'The Leaders, the Active Members, and the Followers',
            'The President, Governors, and Mayors',
            'The Press, Civil Servants, and Unions',
          ],
          correctIndex: 1,
          explanation: 'NCERT explicitly defines every party through its Leaders, Active Members, and Followers.',
        },
      },
      {
        subject: 'Economics',
        chapterRef: 'Ch. 18',
        mcq: {
          id: 'pyq-2017-a4',
          number: 4,
          type: 'Direct NCERT',
          question: 'Which criterion does the World Bank’s World Development Report primarily use to classify countries as High, Middle, or Low Income?',
          options: [
            'Gross National Happiness',
            'Per Capita Income (Average Income)',
            'Mean Years of Schooling',
            'Forest Cover Ratio',
          ],
          correctIndex: 1,
          explanation: 'World Bank uses Per Capita Income (Total National Income ÷ Population).',
        },
      },
    ],
    sectionB: [
      {
        id: 'pyq-2017-b1',
        qCode: '21 (2M)',
        marks: 2,
        subject: 'History',
        chapterRef: 'Ch. 5 · Print Culture',
        question: 'What was the "Vernacular Press Act" of 1878 and why did the British pass it?',
        markingPoints: [
          'Modelled on the Irish Press Laws, it gave the colonial government extensive rights to censor reports and editorials in the vernacular press.',
          'Passed to silence growing nationalist criticism of British rule following the 1857 revolt (e.g., Amrita Bazar Patrika turning English overnight).',
        ],
      },
      {
        id: 'pyq-2017-b2',
        qCode: '22 (2M)',
        marks: 2,
        subject: 'Geography',
        chapterRef: 'Ch. 10 · Minerals',
        question: 'Why is conservation of energy resources essential? Suggest two simple habits for energy conservation.',
        markingPoints: [
          'Energy demand is rising sharply while fossil fuels take millions of years to form and cause heavy carbon pollution.',
          'Habits: Using public transport instead of individual vehicles; switching off electrical appliances when not in use and adopting power-saving devices.',
        ],
      },
    ],
    sectionC: [
      {
        id: 'pyq-2017-c1',
        qCode: '25 (3M)',
        marks: 3,
        subject: 'Political Science',
        chapterRef: 'Ch. 16 · Political Parties',
        question: 'Why can modern democracies not exist without political parties? Give three reasons.',
        markingPoints: [
          'If every candidate ran as an independent, no one could make major national policy promises to the people.',
          'Government could be formed, yet its utility would remain uncertain and fragmented without unified accountability.',
          'Representative democracies need an agency to gather diverse views, form a responsible government, and check it through an organised opposition.',
        ],
      },
      {
        id: 'pyq-2017-c2',
        qCode: '26 (3M)',
        marks: 3,
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        question: 'Why is cheap and affordable credit crucial for India’s economic development? Give three points.',
        markingPoints: [
          'High borrowing costs swallow up borrowers’ earnings, leaving tiny profits or trapping families in debt.',
          'Affordable formal credit lets farmers purchase high-yield seeds, irrigation, and fertilisers, boosting output.',
          'Allows small entrepreneurs and artisans to set up industries, trade goods, and create non-farm employment.',
        ],
      },
    ],
    sectionD: [
      {
        id: 'pyq-2017-d1',
        qCode: '30 (5M)',
        marks: 5,
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        question: 'Trace the Rowlatt Satyagraha of 1919 and the horrific Jallianwala Bagh tragedy that followed.',
        markingPoints: [
          'Rowlatt Act (1919) was hurriedly passed by the Imperial Legislative Council despite united opposition of Indian members.',
          'It empowered the government to repress political activities and detain political prisoners without trial for two years.',
          'Gandhiji called for non-violent civil disobedience starting with a hartal on 6 April 1919.',
          'On 13 April 1919, General Dyer blocked the only exit of Jallianwala Bagh in Amritsar where Baisakhi villagers and protesters had gathered, firing without warning.',
          'Hundreds died, triggering martial law, public floggings, and Gandhiji calling off the Rowlatt Satyagraha.',
        ],
      },
      {
        id: 'pyq-2017-d2',
        qCode: '31 (5M)',
        marks: 5,
        subject: 'Geography',
        chapterRef: 'Ch. 11 · Manufacturing',
        question: 'Why is the Jute Textile industry heavily concentrated along the Hugli river basin in West Bengal?',
        markingPoints: [
          'Proximity to jute-producing alluvial tracts of West Bengal.',
          'Inexpensive water transport backed by a dense network of railways, roadways, and waterways.',
          'Abundant fresh water from the Hugli river for processing and retting raw jute.',
          'Cheap labour available from West Bengal and neighbouring Bihar, Odisha, and Uttar Pradesh.',
          'Kolkata provides banking, insurance, and major port facilities for global jute exports.',
        ],
      },
    ],
    sectionE: {
      id: 'pyq-2017-e1',
      subject: 'Political Science',
      chapterRef: 'Ch. 17 · Outcomes of Democracy',
      title: 'Case Extract: Citizens’ Complaints as Proof of Democratic Success',
      passage:
        'Expectations from democracy also function as the criteria for judging any democratic country. What is most distinctive about democracy is that its examination never gets over. As democracy passes one test, it produces another test. As people get some benefits of democracy, they ask for more and want to make democracy even better.',
      subQuestions: [
        { label: '34.1', marks: 1, question: 'What does the fact that people complain against government failures in a democracy prove?', answer: 'It shows people have developed awareness and expect accountability from power-holders.' },
        { label: '34.2', marks: 1, question: 'How does public criticism transform individuals inside a democracy?', answer: 'It transforms people from passive "subjects" into active "citizens".' },
        { label: '34.3', marks: 2, question: 'Explain one reason why non-democratic regimes cannot replicate this test of public expectations.', answer: 'Dictatorships suppress criticism and free press, whereas democracies empower citizens to vote out failing leaders.' },
      ],
    },
    sectionF: [
      { code: 'A', part: 'History (2M)', clue: '1927 INC Session held in Madras Presidency.', answer: 'Madras', mapItemId: 'inc-madras' },
      { code: 'B', part: 'History (2M)', clue: 'Indigo planters Satyagraha (1917).', answer: 'Champaran', mapItemId: 'sat-champaran' },
      { code: 'i', part: 'Geography (3M)', clue: 'Bhakra Nangal multipurpose dam on Satluj.', answer: 'Bhakra Nangal Dam', mapItemId: 'dam-bhakra' },
      { code: 'ii', part: 'Geography (3M)', clue: 'Private sector steel plant in Jharkhand.', answer: 'Jamshedpur', mapItemId: 'stl-jamshedpur' },
      { code: 'iii', part: 'Geography (3M)', clue: 'Premier natural harbour & commercial capital sea port.', answer: 'Mumbai', mapItemId: 'port-mumbai' },
    ],
  },
  {
    year: '2016',
    seriesCode: 'CBSE Code 087 · Set 32/1/1',
    examDateLabel: 'March 2016 Board Examination',
    trendNote:
      'Anchored recurring classics: Napoleonic reforms, Gandhi’s 11 Demands & Salt March, Power Sharing in Belgium, and SHGs.',
    sectionA: [
      {
        subject: 'History',
        chapterRef: 'Ch. 1',
        mcq: {
          id: 'pyq-2016-a1',
          number: 1,
          type: 'Direct NCERT',
          question: 'Which secret treaty recognised Greece as an independent nation in 1832?',
          options: [
            'Treaty of Vienna',
            'Treaty of Constantinople',
            'Act of Union',
            'Treaty of Versailles',
          ],
          correctIndex: 1,
          explanation: 'The Treaty of Constantinople (1832) formally recognised Greece as an independent nation.',
        },
      },
      {
        subject: 'Geography',
        chapterRef: 'Ch. 9',
        mcq: {
          id: 'pyq-2016-a2',
          number: 2,
          type: 'Direct NCERT',
          question: 'Which beverage crop originally introduced in the Baba Budan Hills is confined today to the Nilgiris in Karnataka, Kerala, and Tamil Nadu?',
          options: ['Assam Tea', 'Arabica Coffee', 'Darjeeling Tea', 'Rubber'],
          correctIndex: 1,
          explanation: 'Indian Arabica coffee (brought from Yemen) began at Baba Budan Hills in Karnataka.',
        },
      },
      {
        subject: 'Political Science',
        chapterRef: 'Ch. 13',
        mcq: {
          id: 'pyq-2016-a3',
          number: 3,
          type: 'Direct NCERT',
          question: 'Which system of government shares power among different organs—Legislature, Executive, and Judiciary—at the same level?',
          options: [
            'Vertical division of power',
            'Horizontal distribution (Checks and Balances)',
            'Majoritarianism',
            'Unitary monarchy',
          ],
          correctIndex: 1,
          explanation: 'Horizontal sharing prevents unlimited power in any single organ through mutual checks and balances.',
        },
      },
      {
        subject: 'Economics',
        chapterRef: 'Ch. 20',
        mcq: {
          id: 'pyq-2016-a4',
          number: 4,
          type: 'Direct NCERT',
          question: 'Why do banks ask for collateral before approving loans to borrowers?',
          options: [
            'To give away assets to neighbours',
            'As an asset guarantee the lender can sell to recover the loan if the borrower defaults',
            'To increase rural moneylenders’ profits',
            'To avoid tracking interest rates',
          ],
          correctIndex: 1,
          explanation: 'Collateral (land titles, deposits, livestock) protects the lender against default risk.',
        },
      },
    ],
    sectionB: [
      {
        id: 'pyq-2016-b1',
        qCode: '21 (2M)',
        marks: 2,
        subject: 'History',
        chapterRef: 'Ch. 3 · Global World',
        question: 'Why did thousands of Europeans flee to America in the nineteenth century?',
        markingPoints: [
          'Widespread poverty, hunger, crowded cities, and deadly diseases gripped Europe till the 19th century.',
          'Religious conflicts and persecution of religious dissenters pushed families to migrate for opportunity.',
        ],
      },
      {
        id: 'pyq-2016-b2',
        qCode: '22 (2M)',
        marks: 2,
        subject: 'Economics',
        chapterRef: 'Ch. 19 · Sectors',
        question: 'How is the "Underemployment" (Disguised Unemployment) seen in agriculture different from open urban unemployment?',
        markingPoints: [
          'In open unemployment, a person has no job and is visibly idle.',
          'In disguised unemployment, everyone appears to be working on a small farm, yet removing extra hands does not lower total output.',
        ],
      },
    ],
    sectionC: [
      {
        id: 'pyq-2016-c1',
        qCode: '25 (3M)',
        marks: 3,
        subject: 'Geography',
        chapterRef: 'Ch. 6 · Resources',
        question: 'Explain three steps involved in the complex process of Resource Planning in India.',
        markingPoints: [
          'Identification and inventory of resources across regions via surveying, mapping, and qualitative/quantitative estimation.',
          'Evolving a planning structure endowed with appropriate technology, skill, and institutional set-up.',
          'Matching resource development plans with overall national development plans.',
        ],
      },
      {
        id: 'pyq-2016-c2',
        qCode: '26 (3M)',
        marks: 3,
        subject: 'Political Science',
        chapterRef: 'Ch. 15 · Gender, Religion & Caste',
        question: 'How does politics influence the caste system in India? Mention three positive/structural changes.',
        markingPoints: [
          'Each caste group tries to grow bigger by incorporating neighbouring castes or sub-castes.',
          'Various caste groups enter into coalitions and dialogue with other castes to negotiate electoral support.',
          'New categories like "backward" and "forward" caste groups have emerged, giving disadvantaged communities space to demand dignity and land.',
        ],
      },
    ],
    sectionD: [
      {
        id: 'pyq-2016-d1',
        qCode: '30 (5M)',
        marks: 5,
        subject: 'History',
        chapterRef: 'Ch. 2 · Nationalism in India',
        question: 'How did the Non-Cooperation Movement unfold in towns, the countryside (Awadh & Gudem Hills), and Assam plantations?',
        markingPoints: [
          'Towns: Students left government schools, teachers resigned, lawyers gave up practice, and foreign goods were boycotted (import halved in 1921–22).',
          'Awadh Peasants: Baba Ramchandra & Nehru formed Oudh Kisan Sabha against high rents and begar.',
          'Gudem Hills (AP): Alluri Sitarama Raju led militant guerrilla resistance against strict British forest enclosures.',
          'Assam Plantation Workers: Interpreted "Swaraj" as freedom to leave confined tea gardens under the Inland Emigration Act of 1859.',
          'Diverse social groups imagined "Swaraj" in terms of freedom from their own specific local suffering.',
        ],
      },
      {
        id: 'pyq-2016-d2',
        qCode: '31 (5M)',
        marks: 5,
        subject: 'Economics',
        chapterRef: 'Ch. 20 · Money & Credit',
        question: 'Explain how Self-Help Groups (SHGs) act as the building blocks of rural women’s economic empowerment.',
        markingPoints: [
          'Pools regular micro-savings (₹25–₹100/month) of 15–20 neighbouring rural women.',
          'Lends small urgent loans to members at very reasonable interest compared to village moneylenders.',
          'Group savings build creditworthiness so banks lend collateral-free loans in the group’s name after 1–2 years.',
          'Group members jointly decide loan purpose, schedule, and follow up repayment, preventing defaults.',
          'Empowers rural women financially and creates a community forum on health, nutrition, and domestic safety.',
        ],
      },
    ],
    sectionE: {
      id: 'pyq-2016-e1',
      subject: 'Geography',
      chapterRef: 'Ch. 10 · Minerals',
      title: 'Case Extract: Hazards of Mining & Conservation',
      passage:
        'The dust and noxious fumes inhaled by miners make them vulnerable to pulmonary diseases. The risk of collapsing mine roofs, inundation and fires in coalmines are a constant threat to miners. The water sources in the region get contaminated due to mining. Dumping of waste and slurry leads to degradation of land, soil, and increase in stream and river pollution.',
      subQuestions: [
        { label: '35.1', marks: 1, question: 'Name one occupational health risk faced by miners.', answer: 'Pulmonary / respiratory diseases from inhaling dust and noxious fumes.' },
        { label: '35.2', marks: 1, question: 'Why is mining sometimes called a "killer industry"?', answer: 'Due to frequent mine roof collapses, flooding, fires, and fatal lung hazards.' },
        { label: '35.3', marks: 2, question: 'Mention two ways to conserve finite mineral resources.', answer: 'Recycling scrap metals and evolving cleaner technology to utilise low-grade ores economically.' },
      ],
    },
    sectionF: [
      { code: 'A', part: 'History (2M)', clue: 'Coastal village where Gandhi broke the Salt Law.', answer: 'Dandi', mapItemId: 'sat-dandi' },
      { code: 'B', part: 'History (2M)', clue: 'September 1920 Congress Special Session.', answer: 'Calcutta', mapItemId: 'inc-calcutta' },
      { code: 'i', part: 'Geography (3M)', clue: 'Tallest concrete/rockfill dam in India (Uttarakhand).', answer: 'Tehri Dam', mapItemId: 'dam-tehri' },
      { code: 'ii', part: 'Geography (3M)', clue: 'Major Iron Ore belt mine in Odisha/Chhattisgarh (Bailadila).', answer: 'Bailadila', mapItemId: 'iron-bailadila' },
      { code: 'iii', part: 'Geography (3M)', clue: 'Easternmost coastal sea port in West Bengal (riverine).', answer: 'Haldia', mapItemId: 'port-haldia' },
    ],
  },
];
