export interface ConstitutionalProvision {
  articleOrAct: string;
  title: string;
  coreRule: string;
  impact2026: string;
}

export interface CommissionCompositionRole {
  role: string;
  appointedMember: string;
  votingStatus: string;
  responsibility: string;
}

export interface FunctioningStage {
  stepNumber: number;
  stageTitle: string;
  actor: string;
  processDetail: string;
  legalEffect: string;
}

export interface HistoricalDelimitationCycle {
  yearAndAct: string;
  censusUsed: string;
  chairpersonOrKeyMilestone: string;
  seatOutcome: string;
}

export interface Timeline2026Event {
  dateLabel: string;
  milestone: string;
  parliamentaryMechanics: string;
  significance: string;
}

export interface DelimitationMcq {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const DELIMITATION_OVERVIEW = {
  kicker: 'Indian Constitutional Law & Electoral Governance · Updated December 2026',
  title: 'Delimitation Commission of India',
  subtitle:
    'Constitutional mandate, non-permanent statutory structure, six-stage operational mechanism, and how the 2026 legislative package functioned to resolve the post-2026 freeze and operationalise Women’s Reservation.',
  definition:
    'Delimitation literally means the act or process of fixing limits or boundaries of territorial constituencies in a country or province having a legislative body. In India, this high-powered independent exercise guarantees equal value to every vote ("one vote, one value") as populations shift over time.',
  ncertLinkage:
    'Connects directly to Class 10 Political Science Ch. 14 (Federalism — Centre–State balance) & Ch. 15 (Gender, Religion and Caste — 33% Women’s Reservation / Nari Shakti Vandan Adhiniyam).',
};

export const CONSTITUTIONAL_PROVISIONS: ConstitutionalProvision[] = [
  {
    articleOrAct: 'Article 81 & Article 82',
    title: 'Lok Sabha Seat Allocation & Post-Census Readjustment',
    coreRule:
      'Article 81 governs composition of the House of the People based on state population ratios. Article 82 requires Parliament by law to appoint an authority after every Census to readjust total seats per state and divide each state into territorial constituencies.',
    impact2026:
      'Because Article 82 is triggered upon completion of Census thresholds, the arrival of 2026 forced Parliament to prevent Southern/population-stabilising states from losing Lok Sabha share.',
  },
  {
    articleOrAct: 'Article 170',
    title: 'State Legislative Assembly Readjustment',
    coreRule:
      'Mirrors Article 82 at the state level, requiring division of each state into territorial Assembly constituencies with roughly uniform population per seat (historically capped at 500 maximum members).',
    impact2026:
      'The 2026 package elevates maximum Assembly strength from 500 to 650 seats to absorb uniform proportional expansion and 33% women’s reserved constituencies.',
  },
  {
    articleOrAct: 'Article 327 & Article 329(a)',
    title: 'Parliamentary Legislation & Complete Judicial Bar',
    coreRule:
      'Article 327 empowers Parliament to enact Delimitation Acts. Article 329(a) explicitly bars the validity of any law or final order relating to delimitation from being called into question in any court.',
    impact2026:
      'While individual boundary maps retain "force of law" under Article 329(a) so elections are not stalled by lawsuits, the overarching Constitution (132nd Amendment) Bill remains open to Basic Structure review.',
  },
  {
    articleOrAct: '42nd (1976) & 84th (2001) Amendments',
    title: 'The 1971 Census Freeze & 2026 Deadline',
    coreRule:
      'To ensure states enforcing family planning were not penalised with fewer MPs, the 42nd Amendment froze inter-state seat numbers at 1971 levels until 2001; the 84th Amendment extended this freeze until the first Census taken after 2026 (while the 87th Amendment 2003 allowed boundary redrawing inside states using 2001 population).',
    impact2026:
      '2026 marked the constitutional expiry window of the 84th Amendment freeze, creating the immediate legislative catalyst of December 2026.',
  },
  {
    articleOrAct: '106th Amendment Act (2023)',
    title: 'Nari Shakti Vandan Adhiniyam (33% Women’s Quota)',
    coreRule:
      'Mandated 1/3rd reservation for women in the Lok Sabha, State Assemblies, and Delhi Assembly, but its Section 5 linked commencement to a new Census + subsequent delimitation exercise.',
    impact2026:
      'Served as the central urgency behind the December 2026 Delimitation (Second) Bill & 132nd Amendment so 33% reservation is not delayed for another decade.',
  },
];

export const COMMISSION_COMPOSITION: CommissionCompositionRole[] = [
  {
    role: 'Chairperson (Voting)',
    appointedMember: 'A retired (or sitting/former) Judge of the Supreme Court of India',
    votingStatus: 'Full Voting Member · Chair',
    responsibility:
      'Presides over all Commission hearings, arbitrates population equity disputes, and ensures neutral, non-partisan constitutional boundary lines.',
  },
  {
    role: 'Ex-Officio Member (Voting)',
    appointedMember: 'Chief Election Commissioner (CEC) or an Election Commissioner nominated by CEC',
    votingStatus: 'Full Voting Member',
    responsibility:
      'Contributes Election Commission of India administrative data, electoral roll logistics, and polling-station contiguity benchmarks.',
  },
  {
    role: 'State Ex-Officio Member (Voting)',
    appointedMember: 'State Election Commissioner (SEC) of the concerned State / UT',
    votingStatus: 'Full Voting Member (per State)',
    responsibility:
      'Provides district, tehsil, and panchayat/municipal administrative map accuracy during state-level boundary exercises.',
  },
  {
    role: 'Associate Members (Non-Voting)',
    appointedMember: '10 MPs & MLAs from the concerned state nominated by Speakers (5 Lok Sabha + 5 State Assembly typically)',
    votingStatus: 'Advisory Only · Zero Vote',
    responsibility:
      'Voice local geographic barriers (rivers, hills, transport links) and social realities, but cannot vote on or veto final Commission boundaries.',
  },
];

export const FUNCTIONING_STAGES: FunctioningStage[] = [
  {
    stepNumber: 1,
    stageTitle: 'Parliamentary Enactment & Notification',
    actor: 'Parliament & Union Ministry of Law and Justice',
    processDetail:
      'Because the Delimitation Commission is NOT a permanent constitutional body, Parliament must first pass a dedicated Delimitation Act (e.g., Acts of 1952, 1962, 1972, 2002, and the 2026 package), after which the President/Central Government formally constitutes the Commission.',
    legalEffect: 'Defines baseline Census year, terms of reference, and seat ceilings.',
  },
  {
    stepNumber: 2,
    stageTitle: 'State Quota & Average Population Calculation',
    actor: 'Commission Secretariat + Office of the Registrar General',
    processDetail:
      'Official Census population totals are divided by the fixed number of seats to compute the "State Average Population per Seat". Boundaries must keep every constituency’s population as uniform as practicable within natural geography.',
    legalEffect: 'Eliminates malapportionment ("rotten boroughs" with tiny electorates).',
  },
  {
    stepNumber: 3,
    stageTitle: 'SC / ST Reserved Seat Determination',
    actor: 'Voting Members (SC Judge + CEC + SEC)',
    processDetail:
      'Under Articles 330 & 332, seats for Scheduled Tribes (ST) are allocated strictly where ST population concentration is highest, while Scheduled Caste (SC) seats are distributed across different districts/regions proportionate to SC percentage.',
    legalEffect: 'Protects marginalised constitutional representation in legislatures.',
  },
  {
    stepNumber: 4,
    stageTitle: 'Associate Member Review & Draft Gazette',
    actor: '3 Voting Members + Associate MPs/MLAs',
    processDetail:
      'Working papers are debated with Associate Members. Revised draft proposals—keeping districts and administrative blocks intact wherever feasible—are published in the Gazette of India, State Gazettes, and regional newspapers.',
    legalEffect: 'Ensures transparency and notifies all citizens before changes lock in.',
  },
  {
    stepNumber: 5,
    stageTitle: 'Public Hearings & Objections Window',
    actor: 'Citizens, Civil Society & Political Parties',
    processDetail:
      'The Commission holds open public sittings across state capitals and regional towns to hear written objections regarding contiguous geography, river/mountain barriers, or SC/ST rotation.',
    legalEffect: 'Democratic consultation prior to final boundary determination.',
  },
  {
    stepNumber: 6,
    stageTitle: 'Final Order & Constitutional Immunity',
    actor: 'Delimitation Commission & President of India',
    processDetail:
      'Once finalised and published in the Gazette, the Commission’s orders take full "force of law" under the Delimitation Act and Article 329(a). The President specifies the effective date for upcoming general/assembly elections.',
    legalEffect: 'Cannot be challenged or modified in any court or altered by Parliament.',
  },
];

export const HISTORICAL_CYCLES: HistoricalDelimitationCycle[] = [
  {
    yearAndAct: '1952 (Delimitation Commission Act, 1952)',
    censusUsed: '1951 Census',
    chairpersonOrKeyMilestone: 'Justice N. Chandrasekhara Aiyar (First statutory Commission)',
    seatOutcome: 'Established 494 Lok Sabha seats; created initial multi-member & single-member boundaries.',
  },
  {
    yearAndAct: '1962 (Delimitation Commission Act, 1962)',
    censusUsed: '1961 Census',
    chairpersonOrKeyMilestone: 'Justice J.L. Kapur',
    seatOutcome: 'Expanded Lok Sabha seats to 522 following early states reorganisation.',
  },
  {
    yearAndAct: '1972 (Delimitation Act, 1972)',
    censusUsed: '1971 Census',
    chairpersonOrKeyMilestone: 'Justice P.B. Gajendragadkar / Commission finalised 1973–75',
    seatOutcome: 'Fixed Lok Sabha strength at 543 elected seats (state-wise share later frozen by 42nd Amendment, 1976).',
  },
  {
    yearAndAct: '2002 (Delimitation Act, 2002 · Orders Finalised 2008)',
    censusUsed: '2001 Census (after 87th Amendment 2003)',
    chairpersonOrKeyMilestone: 'Justice Kuldip Singh · First used in 2008 Karnataka & 2009 Lok Sabha polls',
    seatOutcome:
      'Total seats per state stayed frozen at 543 (1971 allocation), but internal boundaries and SC/ST seats were redrawn across India (barring NE exceptions / later J&K 2020–22).',
  },
  {
    yearAndAct: '2020–2022 (J&K Specific Commission under J&K Reorganisation Act)',
    censusUsed: '2011 Census',
    chairpersonOrKeyMilestone: 'Justice Ranjana Prakash Desai',
    seatOutcome: 'Redrew Jammu & Kashmir UT Assembly seats (increased from 83 to 90; first ST reservation added).',
  },
  {
    yearAndAct: 'December 2026 (Constitution 132nd Amendment + Delimitation Second Bill, 2026)',
    censusUsed: 'Pre-2051 Ratio Freeze + Latest Census Baseline',
    chairpersonOrKeyMilestone: 'Passed Lok Sabha (Dec 1, 2026) & Rajya Sabha (Dec 3, 2026)',
    seatOutcome:
      'Raises Lok Sabha ceiling 550 → 850 & Assemblies 500 → 650 uniformly (~50% expansion), extends 1971 inter-state share freeze to post-2051, and activates 33% Women’s Reservation.',
  },
];

export const EXAMPLE_2026_TIMELINE: Timeline2026Event[] = [
  {
    dateLabel: 'Pre-2026 Dilemma',
    milestone: 'Why 2026 Was a Constitutional Crossroads',
    parliamentaryMechanics:
      'Two constitutional clocks collided in 2026: (1) The 84th Amendment freeze on inter-state Lok Sabha seats expired after the first Census post-2026, raising alarms in Southern states (Kerala, Tamil Nadu, Andhra Pradesh, Telangana, Karnataka) that population control would slash their parliamentary weight; (2) The 106th Amendment (Women’s Reservation Act, 2023) could NOT take effect until Census + Delimitation completed.',
    significance:
      'A purely population-based post-2026 redistribution risked North–South federal friction, while inaction delayed 33% Women’s Reservation.',
  },
  {
    dateLabel: 'April 2026',
    milestone: 'Earlier Constitutional Amendment Attempt Stalls (Article 368 Hurdle)',
    parliamentaryMechanics:
      'Because changing Lok Sabha ceilings and federal Articles 81/82/170 requires a strict Special Majority under Article 368 (majority of total House strength + two-thirds of members present & voting), the earlier 131st Amendment proposal in April 2026 failed to clear opposition resistance over regional parity.',
    significance:
      'Demonstrated how federal checks force the executive to negotiate and redesign legislative formulas.',
  },
  {
    dateLabel: 'Late Nov 2026',
    milestone: 'Revised 2026 Legislative Package Tabled (132nd Amendment + Companion Bills)',
    parliamentaryMechanics:
      'To resolve state concerns, the government drafted a bundled solution: the Constitution (132nd Amendment) Bill, 2026 alongside the Delimitation (Second) Bill, 2026 and the Union Territories Laws (Amendment) Second Bill, 2026. Instead of redistributing existing 543 seats between North and South, it proposed expanding total capacity uniformly while freezing inter-state proportions.',
    significance:
      'Engineered federal consensus by ensuring zero state loses relative share while accommodating population growth.',
  },
  {
    dateLabel: '1 December 2026',
    milestone: 'Lok Sabha Clears Package via Special Majority Division (363–166)',
    parliamentaryMechanics:
      'After intense multi-day floor debate and clause-by-clause voting—with opposition amendments negatived via division counts—the Lok Sabha passed the 132nd Amendment Bill with 363 votes in favour and 166 against, supported by cross-party alignments from key regional blocs.',
    significance:
      'Exceeded the mandatory Article 368 two-thirds threshold in the Lower House.',
  },
  {
    dateLabel: '3 December 2026',
    milestone: 'Rajya Sabha Clears Bill (177–65) · Next Operational Phase Begins',
    parliamentaryMechanics:
      'The Upper House approved the Bill with 177 in favour against 65 opposing. Companion provisions empower a newly constituted Delimitation Commission (chaired by a sitting/former Supreme Court judge) to redraw expanded Lok Sabha (cap raised 550 → 850: 815 States + 35 UTs) and State Assembly (500 → 650) boundaries while earmarking 33% seats for women (including SC/ST women).',
    significance:
      'Opens fresh debate on Rajya Sabha strength (remaining unchanged while Lok Sabha expands) and paves the operational road toward the 2029 cycle.',
  },
];

export const DELIMITATION_2026_KEY_PILLARS = [
  {
    metric: '550 → 850',
    label: 'Lok Sabha Ceiling Expansion',
    detail:
      'Raises maximum Lok Sabha strength by ~54.5% (up to 815 State seats + 35 Union Territory seats), giving every state a uniform ~50% seat hike without shrinking any region’s MPs.',
  },
  {
    metric: '500 → 650',
    label: 'State Assembly Max Cap',
    detail:
      'Increases the constitutional cap for State Legislative Assemblies under Article 170, creating headroom for both population-adjusted intra-state carving and 33% women’s seats.',
  },
  {
    metric: 'Frozen → 2051',
    label: 'Inter-State Ratio Protection',
    detail:
      'Extends the 1971 Census-based proportional inter-state share freeze until the first Census published after 2051, shielding states that stabilised population growth.',
  },
  {
    metric: '33% Quota',
    label: 'Nari Shakti Vandan Activated',
    detail:
      'Decouples Women’s Reservation from multi-decade Census delays by tying 1/3rd seats (including 1/3rd within SC/ST quotas) to the newly mandated Delimitation Commission exercise.',
  },
];

export const DELIMITATION_MCQS: DelimitationMcq[] = [
  {
    id: 'dl-q1',
    question:
      'Under Articles 82 and 329(a) of the Constitution of India, what is the legal status of final orders issued by a Delimitation Commission?',
    options: [
      'They are advisory suggestions that Parliament can amend by simple majority',
      'They have the force of law and cannot be called into question in any court',
      'They must be ratified individually by every Gram Panchayat before taking effect',
      'They remain valid only until challenged in a State High Court within 60 days',
    ],
    correctIndex: 1,
    explanation:
      'Under the Delimitation Act and Article 329(a), once published in the Official Gazette, final Delimitation Commission orders carry the force of law and enjoy immunity from judicial challenge so elections are not stalled.',
  },
  {
    id: 'dl-q2',
    question:
      'Which role inside the Delimitation Commission of India assists with local feedback (Associate Members) but does NOT hold voting power on final boundary orders?',
    options: [
      'The Chairperson (retired/former Supreme Court Judge)',
      'The Chief Election Commissioner',
      'The concerned State Election Commissioner',
      'Nominated MPs and MLAs serving as Associate Members',
    ],
    correctIndex: 3,
    explanation:
      'Only the three full members (Supreme Court Judge Chair, CEC/nominee, and concerned State Election Commissioner) hold voting authority; Associate MPs and MLAs advise without voting rights.',
  },
  {
    id: 'dl-q3',
    question:
      'How did the Constitution (132nd Amendment) Bill, 2026 passed by Lok Sabha and Rajya Sabha in December 2026 resolve the Southern vs Northern states delimitation dilemma?',
    options: [
      'It abolished state-wise quotas and shifted immediately to 2021 population share',
      'It raised Lok Sabha & Assembly ceilings uniformly while extending the inter-state proportional freeze until post-2051',
      'It permanently cancelled the 33% Women’s Reservation Act passed in 2023',
      'It transferred all delimitation powers away from Parliament to the Supreme Court Registry',
    ],
    correctIndex: 1,
    explanation:
      'The December 2026 package expanded Lok Sabha max seats (550 → 850) and Assembly max seats (500 → 650) with a uniform proportional hike while extending the 1971 inter-state share freeze until after 2051.',
  },
  {
    id: 'dl-q4',
    question:
      'Why was the earlier delimitation amendment attempt in April 2026 revised and reintroduced as the 132nd Amendment Bill in late November 2026?',
    options: [
      'Because Article 368 requires a Special Majority (majority of total membership + 2/3rd present and voting) in both Houses',
      'Because the Election Commission refused to print ballot papers',
      'Because the President vetoed the bill using a pocket veto',
      'Because Article 82 bans Parliament from amending seats in leap years',
    ],
    correctIndex: 0,
    explanation:
      'Amending Lok Sabha composition and Articles 81/82/170 requires a strict Article 368 two-thirds special majority in both Houses; redrafting to preserve regional seat parity secured 363–166 (Lok Sabha) and 177–65 (Rajya Sabha) votes in Dec 2026.',
  },
  {
    id: 'dl-q5',
    question:
      'Before the 2026 legislative package, which Constitutional Amendment had frozen inter-state allocation of Lok Sabha seats until the first Census taken after 2026?',
    options: [
      '73rd Constitutional Amendment Act, 1992',
      '84th Constitutional Amendment Act, 2001',
      '91st Constitutional Amendment Act, 2003',
      '101st Constitutional Amendment Act, 2016',
    ],
    correctIndex: 1,
    explanation:
      'Building on the 42nd Amendment (1976 freeze to 2001), the 84th Amendment Act (2001) extended the state-wise seat freeze until the first Census published after 2026.',
  },
];
