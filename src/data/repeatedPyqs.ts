import { SubjectName } from '../types/syllabus';

export interface RepeatedPyqItem {
  id: string;
  subject: SubjectName;
  chapterRef: string;
  marks: 2 | 3 | 5;
  timesAsked: number;
  yearsAsked: string[];
  tier: 'Must-Prepare Core' | 'Board Favourite' | 'High Frequency';
  question: string;
  alternatePhrasings: string[];
  markingPoints: string[];
  topperTip: string;
}

export const MOST_REPEATED_PYQS: RepeatedPyqItem[] = [
  // =========================================================
  // HISTORY (8 Most Repeated Questions)
  // =========================================================
  {
    id: 'rep-hist-1',
    subject: 'History',
    chapterRef: 'Ch. 1 · Rise of Nationalism in Europe',
    marks: 5,
    timesAsked: 9,
    yearsAsked: ['2016', '2017', '2018', '2019', '2020', '2022', '2023', '2025', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'Explain the administrative reforms introduced by Napoleon Bonaparte through the Civil Code of 1804. Why did people in conquered territories eventually turn hostile to French rule?',
    alternatePhrasings: [
      '"Napoleon had no doubt destroyed democracy in France, but in the administrative field he had incorporated revolutionary principles." Justify.',
      'Highlight any five provisions of the Napoleonic Code of 1804.',
    ],
    markingPoints: [
      'Abolished all privileges based on birth, established equality before the law, and secured the right to property.',
      'Simplified administrative divisions, abolished the feudal system, and freed peasants from serfdom and manorial dues.',
      'Removed guild restrictions in towns and drastically improved transport and communication systems.',
      'Introduced uniform laws, standardised weights and measures, and a common national currency to ease trade.',
      'Hostility grew later because increased taxation, strict censorship, and forced conscription into French armies outweighed initial administrative freedoms.',
    ],
    topperTip:
      'Always include 4 positive reforms AND 1 concluding point on hostility (taxation, censorship, conscription) for a full 5/5.',
  },
  {
    id: 'rep-hist-2',
    subject: 'History',
    chapterRef: 'Ch. 1 · Rise of Nationalism in Europe',
    marks: 5,
    timesAsked: 8,
    yearsAsked: ['2016', '2018', '2019', '2020', '2021', '2023', '2024', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'Trace the process of the Unification of Germany under Prussian leadership (1866–1871).',
    alternatePhrasings: [
      'Examine the role of Otto von Bismarck and the Prussian army in building the German nation-state.',
      'How did the proclamation at Versailles in January 1871 complete German unification?',
    ],
    markingPoints: [
      'After the liberal Frankfurt Parliament (1848) was repressed by monarchs, the army, and Junkers, Prussia took leadership of unification.',
      'Prussian Chief Minister Otto von Bismarck became the architect of unification using the Prussian army and bureaucracy.',
      'Three wars over seven years—against Austria, Denmark, and France—ended in decisive Prussian victory.',
      'On 18 January 1871, Prussian King Kaiser William I was proclaimed German Emperor in the Hall of Mirrors at the Palace of Versailles.',
      'The new German state prioritised modernising currency, banking, legal, and judicial systems across Germany.',
    ],
    topperTip:
      'Highlight Bismarck, Three Wars (Austria, Denmark, France), Seven Years, and Versailles (Jan 1871).',
  },
  {
    id: 'rep-hist-3',
    subject: 'History',
    chapterRef: 'Ch. 1 · Rise of Nationalism in Europe',
    marks: 5,
    timesAsked: 7,
    yearsAsked: ['2017', '2018', '2020', '2021', '2023', '2024', '2025'],
    tier: 'Board Favourite',
    question:
      'Why did the Balkan region become the most explosive zone of nationalist tension in Europe after 1871, leading to the First World War?',
    alternatePhrasings: [
      '"The Balkan issue was the spark that ignited the First World War." Explain.',
      'Evaluate the role of Slavic nationalism and big-power rivalry in the Balkans after 1871.',
    ],
    markingPoints: [
      'Geographical & ethnic diversity: Comprised modern Romania, Bulgaria, Albania, Greece, Macedonia, Croatia, Bosnia-Herzegovina, Slovenia, Serbia, and Montenegro (inhabitants called Slavs).',
      'Disintegration of the Ottoman Empire turned the region explosive as subject nationalities broke away one by one.',
      'Romantic nationalism inspired claims of ancient lost independence.',
      'Fierce mutual jealousy: Each Balkan state wanted to expand territory at the expense of its neighbours.',
      'Big Power Rivalry: Russia, Germany, England, and Austro-Hungary clashed over trade, colonies, and military supremacy—culminating in WWI (1914).',
    ],
    topperTip:
      'Contrast internal Slavic jealousies with external Big Power Rivalry (Russia, Germany, England, Austro-Hungary).',
  },
  {
    id: 'rep-hist-4',
    subject: 'History',
    chapterRef: 'Ch. 2 · Nationalism in India',
    marks: 5,
    timesAsked: 9,
    yearsAsked: ['2016', '2017', '2018', '2019', '2020', '2022', '2023', '2025', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'How did different social groups—peasants in Awadh, tribals of Gudem Hills, and plantation workers in Assam—understand and participate in the Non-Cooperation Movement?',
    alternatePhrasings: [
      '"Not all people interpreted Swaraj in the same way." Substantiate with examples from NCM.',
      'Explain why Non-Cooperation gradually slowed down in cities while spreading across rural India.',
    ],
    markingPoints: [
      'Cities (Middle class): Boycotted schools, courts, legislative councils, and foreign cloth (imports halved 1921–22), but slowed down because Khadi was costly and Indian institutions were scarce.',
      'Awadh Peasants (Baba Ramchandra): Formed Oudh Kisan Sabha against oppressive talukdars, high rents, and begar (unpaid labour).',
      'Gudem Hills Tribals (Andhra Pradesh): Led by Alluri Sitarama Raju in militant guerrilla warfare against forest closures and forced road-building.',
      'Assam Plantation Workers: Defied the Inland Emigration Act (1859), walked out of tea gardens chanting Gandhi Raj, expecting free village land.',
      'Each group linked national Swaraj to resolving their immediate local grievances.',
    ],
    topperTip:
      'Name exact leaders & Acts: Baba Ramchandra (Oudh Kisan Sabha), Alluri Sitarama Raju, and Inland Emigration Act (1859).',
  },
  {
    id: 'rep-hist-5',
    subject: 'History',
    chapterRef: 'Ch. 2 · Nationalism in India',
    marks: 5,
    timesAsked: 8,
    yearsAsked: ['2016', '2017', '2019', '2020', '2022', '2023', '2024', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'Why did Mahatma Gandhi find "Salt" a powerful symbol to unite the nation? Describe the Dandi March and how Civil Disobedience differed from Non-Cooperation.',
    alternatePhrasings: [
      'Trace the Salt March from Sabarmati to Dandi and explain the role of women and business classes in CDM.',
      'Contrast Non-Cooperation Movement (1921) with Civil Disobedience Movement (1930).',
    ],
    markingPoints: [
      'Salt was an essential dietary item consumed by rich and poor alike; British monopoly and tax exposed colonial exploitation.',
      'Dandi March (12 March – 6 April 1930): 240 miles from Sabarmati Ashram to Dandi with 78 trusted volunteers over 24 days.',
      'Active Law-Breaking: Unlike NCM (refusal to cooperate), CDM explicitly broke salt laws, refused revenue taxes, and violated forest laws.',
      'Broad Social Base: Rich peasants (Patidars, Jats), business classes (FICCI, Purshottamdas Thakurdas, G.D. Birla), and massive women participation.',
      'Limits: Lukewarm response from several Muslim political groups and urban industrial workers; resolved partially via Gandhi–Irwin Pact (1931) & Poona Pact (1932).',
    ],
    topperTip:
      'Mention the numbers cleanly: 11 Demands, 78 volunteers, 240 miles, 24 days, 6 April 1930.',
  },
  {
    id: 'rep-hist-6',
    subject: 'History',
    chapterRef: 'Ch. 2 · Nationalism in India',
    marks: 5,
    timesAsked: 7,
    yearsAsked: ['2016', '2018', '2019', '2022', '2023', '2024', '2026'],
    tier: 'Board Favourite',
    question:
      'Explain how cultural processes—Bharat Mata icons, folklore revival, national flags, and reinterpretation of history—helped develop a sense of collective belonging in India.',
    alternatePhrasings: [
      'How did history, fiction, folklore, songs, and symbols foster Indian nationalism alongside united struggles?',
    ],
    markingPoints: [
      'Image of Bharat Mata: Bankim Chandra Chattopadhyay wrote Vande Mataram (Anandamath); Abanindranath Tagore painted her calm, composed, and divine (1905).',
      'Revival of Indian Folklore: Rabindranath Tagore in Bengal and Natesa Sastri in Madras (The Folklore of Southern India) collected ballads and folk tales.',
      'National Flags: Swadeshi Tricolour (red, green, yellow with 8 lotuses & crescent) and Gandhi’s 1921 Swaraj Flag (red, green, white with spinning wheel).',
      'Reinterpretation of History: Nationalist writers celebrated India’s ancient achievements in mathematics, astronomy, craft, and trade before British rule.',
      'These shared cultural icons forged pride across linguistic and regional divisions.',
    ],
    topperTip:
      'Distinguish clearly between Abanindranath Tagore’s Bharat Mata and Natesa Sastri’s Tamil folklore volumes.',
  },
  {
    id: 'rep-hist-7',
    subject: 'History',
    chapterRef: 'Ch. 3 · Making of a Global World (1–1.3)',
    marks: 3,
    timesAsked: 6,
    yearsAsked: ['2016', '2018', '2020', '2023', '2025', '2026'],
    tier: 'High Frequency',
    question:
      'How did global pre-modern networks (Silk Routes, food crops, and biological conquest) reshape the world before the nineteenth century?',
    alternatePhrasings: [
      '"Smallpox was a more decisive weapon than guns in European conquest of America." Explain.',
      'How did Silk Routes link distant parts of the world culturally and economically?',
    ],
    markingPoints: [
      'Silk Routes carried Chinese silk, pottery, Indian textiles/spices westward and gold/silver eastward, alongside Buddhist, Christian, and Muslim preachers.',
      'Food travels: Noodles moved from China to become spaghetti; potatoes, maize, chillies, soya, and tomatoes entered Asia/Europe only after Columbus reached the Americas.',
      'Biological Warfare: European germs like smallpox devastated indigenous Americans who had zero prior immunity after centuries of isolation.',
    ],
    topperTip:
      'Remember Ch. 3 board exam scope covers Subtopics 1 to 1.3 ONLY—this exact question is the #1 2027 target from Ch. 3.',
  },
  {
    id: 'rep-hist-8',
    subject: 'History',
    chapterRef: 'Ch. 5 · Print Culture & Modern World',
    marks: 3,
    timesAsked: 7,
    yearsAsked: ['2017', '2019', '2020', '2023', '2024', '2025', '2026'],
    tier: 'Board Favourite',
    question:
      'Explain how the "Print Revolution" transformed reading habits, sparked religious reform (Martin Luther), and helped prepare the French Revolution.',
    alternatePhrasings: [
      'What did Martin Luther mean by calling printing "the ultimate gift of God and the greatest one"?',
      'How did print culture promote social and women’s reform in 19th-century India?',
    ],
    markingPoints: [
      'New Reading Public: Cheaper printed ballads and folk tales blurred the line between oral hearing and reading cultures.',
      'Protestant Reformation: Martin Luther’s Ninety-Five Theses (1517) spread rapidly in print, dividing the Church and prompting the Index of Prohibited Books (1558).',
      'French Revolution & India: Popularised Enlightenment critiques of monarchy in France; enabled reformers like Rammohun Roy, Phule (Gulamgiri), and Rashsundari Debi (Amar Jiban) in India.',
    ],
    topperTip:
      'Quote exact titles & years: Ninety-Five Theses (1517), Index of Prohibited Books (1558), Vernacular Press Act (1878).',
  },

  // =========================================================
  // GEOGRAPHY (8 Most Repeated Questions)
  // =========================================================
  {
    id: 'rep-geo-1',
    subject: 'Geography',
    chapterRef: 'Ch. 6 · Resources & Development',
    marks: 3,
    timesAsked: 8,
    yearsAsked: ['2016', '2017', '2018', '2019', '2020', '2022', '2024', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'What is Resource Planning? Explain its three stages and why balanced resource planning is crucial for India.',
    alternatePhrasings: [
      '"India has enormous diversity in the availability of resources." Justify with regional disparities.',
      'What are the major human causes of land degradation in India and suggest soil conservation methods?',
    ],
    markingPoints: [
      'Stage 1 (Identification & Inventory): Surveying, mapping, and qualitative/quantitative estimation of resources across regions.',
      'Stage 2 (Planning Structure): Building institutions equipped with appropriate technology and skilled human capital.',
      'Stage 3 (Integration): Aligning regional resource plans with overarching national development plans.',
      'Why vital: Regions like Arunachal (water-rich, infrastructure-poor), Rajasthan (solar/wind-rich, water-scarce), and Jharkhand (mineral-rich, low infrastructure) require balanced planning.',
    ],
    topperTip:
      'Always state all 3 steps in chronological order—survey/mapping -> institutional tech -> national alignment.',
  },
  {
    id: 'rep-geo-2',
    subject: 'Geography',
    chapterRef: 'Ch. 6 · Resources & Development',
    marks: 3,
    timesAsked: 7,
    yearsAsked: ['2016', '2018', '2019', '2021', '2022', '2024', '2025'],
    tier: 'Board Favourite',
    question:
      'Distinguish between Alluvial soil and Black (Regur) soil, and explain three methods to conserve soil against erosion.',
    alternatePhrasings: [
      'Compare Khadar and Bangar alluvial soils.',
      'State three characteristics of Laterite soil or Black soil.',
    ],
    markingPoints: [
      'Alluvial Soil: Deposited by Himalayan rivers (Indus, Ganga, Brahmaputra); rich in potash, phosphoric acid, lime; divided into Khadar (new fertile silt) and Bangar (old terrace with kankar).',
      'Black (Regur) Soil: Formed from Deccan basalt lava; clayey with extreme moisture-retention capacity; cracks in summer for aeration; ideal for cotton.',
      'Conservation: Contour ploughing and terrace farming on mountain slopes; strip cropping and shelter belts of trees in arid/windy plains.',
    ],
    topperTip:
      'Mention "kankar nodules" for Bangar and "moisture-retention + summer aeration cracks" for Black soil.',
  },
  {
    id: 'rep-geo-3',
    subject: 'Geography',
    chapterRef: 'Ch. 7 · Forest & Wildlife Resources',
    marks: 3,
    timesAsked: 6,
    yearsAsked: ['2017', '2019', '2021', '2023', '2025', '2026'],
    tier: 'High Frequency',
    question:
      'Describe how Indian communities and Joint Forest Management (JFM) have conserved forests and wildlife.',
    alternatePhrasings: [
      'Classify forests into Reserved, Protected, and Unclassed categories.',
      'Give examples of community conservation initiatives like Chipko, Sariska, and Sacred Groves.',
    ],
    markingPoints: [
      'Reserved (>50%) and Protected (~1/3rd) forests form Permanent Forest Estates (largest share in Madhya Pradesh); Unclassed forests belong to government & local communities.',
      'Community Initiatives: Sariska (Rajasthan villagers opposed mining), Alwar (Bhairodev Dakav Sonchuri across 1,200 ha), Chipko Movement (Himalayas), and Beej Bachao Andolan.',
      'Joint Forest Management (JFM, 1988 Odisha): Village committees protect degraded forests in return for non-timber produce and timber harvest shares.',
    ],
    topperTip:
      'Include "Bhairodev Dakav Sonchuri" and "Odisha 1988 JFM"—examiners look specifically for these NCERT names.',
  },
  {
    id: 'rep-geo-4',
    subject: 'Geography',
    chapterRef: 'Ch. 8 · Water Resources',
    marks: 5,
    timesAsked: 8,
    yearsAsked: ['2016', '2018', '2020', '2021', '2023', '2024', '2025', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'Why are multi-purpose river projects facing growing scrutiny and resistance? Explain traditional rainwater harvesting systems across India.',
    alternatePhrasings: [
      'Why did Jawaharlal Nehru call dams the "Temples of Modern India", yet why are they opposed today?',
      'Describe rooftop rainwater harvesting in Rajasthan (tankas) and bamboo drip irrigation in Meghalaya.',
    ],
    markingPoints: [
      'Ecological drawbacks: Damming disrupts natural flow, causing excessive reservoir sedimentation, rockier stream beds, and barriers to aquatic migration.',
      'Social resistance: Triggers large-scale displacement of local communities without fair rehabilitation (e.g., Narmada Bachao Andolan, Tehri Dam Andolan).',
      'Salinisation & conflicts: Over-irrigation alters cropping patterns (water-intensive crops) and causes inter-state disputes.',
      'Traditional alternatives: Rooftop rainwater harvesting into underground tankas ("palar pani") in Bikaner/Phalodi/Barmer; Guls/Kuls in Western Himalayas.',
      'Policy benchmark: Tamil Nadu is the first Indian state making rooftop rainwater harvesting legally compulsory for all houses; Meghalaya uses 200-year-old bamboo drip irrigation.',
    ],
    topperTip:
      'Write both sides if asked to evaluate dams: Nehru’s multi-purpose benefits + ecological/social drawbacks + rainwater alternatives.',
  },
  {
    id: 'rep-geo-5',
    subject: 'Geography',
    chapterRef: 'Ch. 9 · Agriculture',
    marks: 5,
    timesAsked: 8,
    yearsAsked: ['2016', '2017', '2019', '2021', '2022', '2024', '2025', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'Describe the institutional and technological reforms introduced by the Government of India to improve Indian agriculture after Independence.',
    alternatePhrasings: [
      'Compare Intensive Subsistence Farming and Commercial Farming.',
      'State the geographical conditions required for Rice, Wheat, Sugarcane, or Tea cultivation.',
    ],
    markingPoints: [
      'Institutional Reforms (1950s): Collectivisation, consolidation of holdings, cooperation, and abolition of the zamindari system.',
      'Technological Revolution (1960s–70s): Green Revolution (HYV seeds, fertilisers, irrigation) and White Revolution (Operation Flood in dairy).',
      'Comprehensive Land Development (1980s–90s): Crop insurance against drought, flood, cyclone, fire, and disease.',
      'Rural Credit & Farmer Schemes: Grameen banks, cooperative societies, Kisan Credit Card (KCC), and Personal Accident Insurance Scheme (PAIS).',
      'Market & Information Support: Minimum Support Price (MSP) to prevent middlemen exploitation, plus special weather bulletins and farm radio/TV programmes.',
    ],
    topperTip:
      'Always mention KCC, PAIS, MSP, Green Revolution, and Zamindari abolition to cover every marking-scheme bullet.',
  },
  {
    id: 'rep-geo-6',
    subject: 'Geography',
    chapterRef: 'Ch. 10 · Minerals & Energy Resources',
    marks: 5,
    timesAsked: 7,
    yearsAsked: ['2017', '2018', '2019', '2020', '2023', '2025', '2026'],
    tier: 'Board Favourite',
    question:
      'Why must we conserve mineral resources and shift rapidly towards non-conventional sources of energy in India?',
    alternatePhrasings: [
      '"India is fortunate to have rich non-conventional energy potential." Explain with examples.',
      'Distinguish between Conventional and Non-Conventional sources of energy.',
    ],
    markingPoints: [
      'Finite & Non-renewable: Workable mineral deposits occupy just ~1% of Earth’s crust and take millions of years to form.',
      'Rising extraction cost: Deeper mining lowers ore quality and raises extraction costs while causing land/air pollution.',
      'Fossil Fuel Crisis: Heavy dependence on coal and petroleum jeopardises long-term energy security and drives global warming.',
      'Abundant Renewables: India’s tropical location offers huge Solar power potential, Wind corridors (Nagarcoil to Madurai in Tamil Nadu, Jaisalmer), Biogas ("Gobar gas"), Tidal (Gulf of Khambhat/Kachchh), and Geothermal (Manikaran, Puga Valley).',
      'Conservation Measures: Planned sustainable use, recycling scrap metals, and cleaner technologies for low-grade ores.',
    ],
    topperTip:
      'Quote "1% of earth’s crust" and name exact Indian sites: Nagarcoil (wind), Manikaran & Puga Valley (geothermal).',
  },
  {
    id: 'rep-geo-7',
    subject: 'Geography',
    chapterRef: 'Ch. 11 · Manufacturing Industries',
    marks: 5,
    timesAsked: 8,
    yearsAsked: ['2016', '2017', '2019', '2020', '2022', '2024', '2025', '2026'],
    tier: 'Must-Prepare Core',
    question:
      '"The economic strength of a country is measured by the development of manufacturing industries." Justify and explain how to control industrial water pollution.',
    alternatePhrasings: [
      'Why is the manufacturing sector considered the backbone of economic development?',
      'Why are iron & steel concentrated in Chotanagpur Plateau or sugar mills shifting to Maharashtra?',
    ],
    markingPoints: [
      'Modernises agriculture (tractors, fertilisers, pumps) and creates non-farm jobs in secondary/tertiary sectors.',
      'Eradicates unemployment and poverty while narrowing regional economic disparities.',
      'Export of manufactured goods expands trade and brings in far higher foreign exchange than raw materials.',
      'Controlling Water Pollution: Minimise water consumption via reuse and recycling across two or more stages, plus rainwater harvesting.',
      'Treat hot water and effluents in primary (mechanical), secondary (biological), and tertiary (chemical/biological) plants before river discharge.',
    ],
    topperTip:
      'For the pollution control part, explicitly name Primary, Secondary, and Tertiary effluent treatment stages.',
  },
  {
    id: 'rep-geo-8',
    subject: 'Geography',
    chapterRef: 'Ch. 11 · Manufacturing Industries',
    marks: 3,
    timesAsked: 6,
    yearsAsked: ['2017', '2018', '2020', '2022', '2024', '2026'],
    tier: 'High Frequency',
    question:
      'Why is there a recent tendency for sugar mills to shift and concentrate in southern and western states, especially Maharashtra?',
    alternatePhrasings: [
      'Why are cotton textiles concentrated in Maharashtra-Gujarat and jute mills along the Hugli basin?',
    ],
    markingPoints: [
      'Higher sucrose content: Sugarcane grown in peninsular southern and western India has higher sucrose concentration.',
      'Longer crushing season: Cooler maritime/plateau climate preserves cane freshness longer without drying.',
      'Cooperative efficiency: Farmer-owned cooperative sugar mills operate far more successfully in Maharashtra than in northern states.',
    ],
    topperTip:
      'Keep this trio locked in: Sucrose content + Cooler climate (longer crushing) + Successful cooperatives.',
  },

  // =========================================================
  // POLITICAL SCIENCE (8 Most Repeated Questions)
  // =========================================================
  {
    id: 'rep-pol-1',
    subject: 'Political Science',
    chapterRef: 'Ch. 13 · Power-sharing',
    marks: 5,
    timesAsked: 8,
    yearsAsked: ['2016', '2017', '2018', '2020', '2021', '2023', '2024', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'Compare how Belgium and Sri Lanka handled ethnic diversity. What are the two broad reasons why power-sharing is desirable?',
    alternatePhrasings: [
      'Explain the four elements of the Belgian model of accommodation.',
      'Contrast prudential and moral reasons for power-sharing with examples.',
    ],
    markingPoints: [
      'Belgian Accommodation (1970–93): Equal Dutch and French ministers in the central government; wide autonomy to State governments; equal Brussels representation; elected Community Government for language/culture.',
      'Sri Lankan Majoritarianism (1956 Act): Declared Sinhala sole official language, favoured Sinhala applicants, and protected Buddhism—alienating Tamils and sparking civil war.',
      'Prudential Reason: Reduces social conflict, prevents violence and political instability, and protects national unity.',
      'Moral Reason: Power-sharing is the very spirit of democracy; legitimate government requires citizen participation.',
      'Modern forms: Horizontal (Legislature-Executive-Judiciary), Vertical (Union-State-Local), Social groups, and Coalition parties.',
    ],
    topperTip:
      'Always underline "Prudential (better outcomes)" vs "Moral (valuable act in itself)" when answering desirability questions.',
  },
  {
    id: 'rep-pol-2',
    subject: 'Political Science',
    chapterRef: 'Ch. 14 · Federalism',
    marks: 5,
    timesAsked: 9,
    yearsAsked: ['2016', '2017', '2018', '2019', '2020', '2022', '2023', '2024', '2025'],
    tier: 'Must-Prepare Core',
    question:
      'What makes India a federal country? Explain the three legislative lists and how linguistic states, language policy, and post-1990 coalitions strengthened Indian federalism.',
    alternatePhrasings: [
      'Explain any five key features of federalism.',
      'How has Centre–State relations changed in India since 1990?',
    ],
    markingPoints: [
      'Three-fold distribution of legislative powers: Union List (Defence, Banking, Currency), State List (Police, Trade, Agriculture), Concurrent List (Education, Forests, Marriage — Union prevails on conflict), plus Residuary Powers (Software).',
      'Independent Judiciary (Supreme Court) settles Centre–State constitutional disputes.',
      'Linguistic States: Reorganising states by language made administration smoother and united the country.',
      'Flexible Language Policy: No single "national language"; 22 Scheduled Languages in the Eighth Schedule; English retained alongside Hindi.',
      'Post-1990 Coalitions: Rise of regional parties prevented arbitrary dismissal of state governments by the Centre, reinforced by the Supreme Court.',
    ],
    topperTip:
      'Cite concrete examples inside each list (e.g., Defence in Union, Police in State, Education in Concurrent, Software in Residuary).',
  },
  {
    id: 'rep-pol-3',
    subject: 'Political Science',
    chapterRef: 'Ch. 14 · Federalism',
    marks: 3,
    timesAsked: 8,
    yearsAsked: ['2016', '2018', '2019', '2021', '2022', '2023', '2025', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'Explain five major steps taken by the 1992 Constitutional Amendment (73rd & 74th Amendments) towards decentralisation in India.',
    alternatePhrasings: [
      'How was the third tier of democracy made more powerful and effective in 1992?',
      'Describe the structure of Rural Local Government (Panchayati Raj) in India.',
    ],
    markingPoints: [
      'Constitutionally mandatory to hold regular elections to local government bodies every 5 years.',
      'Seats reserved in elected bodies and executive heads for Scheduled Castes, Scheduled Tribes, and OBCs.',
      'At least one-third (33%) of all positions reserved exclusively for women.',
      'Independent State Election Commission created in every state to conduct panchayat and municipal polls.',
      'State governments required to share powers and revenue sources with local bodies (Gram Panchayat -> Panchayat Samiti -> Zilla Parishad).',
    ],
    topperTip:
      'Even if asked for 3 marks, listing 3 distinct constitutional provisions from 1992 secures full marks immediately.',
  },
  {
    id: 'rep-pol-4',
    subject: 'Political Science',
    chapterRef: 'Ch. 15 · Gender, Religion & Caste',
    marks: 5,
    timesAsked: 7,
    yearsAsked: ['2016', '2018', '2019', '2021', '2023', '2024', '2025'],
    tier: 'Board Favourite',
    question:
      'Explain the constitutional provisions that make India a secular state, and explain how communalism poses a threat to Indian democracy.',
    alternatePhrasings: [
      '"Secularism is not an ideology of some political parties, but one of the foundations of our country." Justify.',
      'Describe various forms communalism takes in politics.',
    ],
    markingPoints: [
      'No official state religion in India (unlike Buddhism in Sri Lanka or Islam in Pakistan).',
      'Freedom of Religion: Constitution guarantees all individuals and communities freedom to profess, practise, and propagate any religion—or none.',
      'No religious discrimination: Constitution prohibits discrimination on grounds of religion.',
      'Positive state intervention: Allows state reform within religions to ensure equality (e.g., banning untouchability).',
      'Communal forms: Everyday superiority prejudices, majoritarian/separatist quests, sacred-symbol mobilisation, and communal riots.',
    ],
    topperTip:
      'Highlight India’s positive state intervention to ban untouchability—it differentiates Indian secularism in exams.',
  },
  {
    id: 'rep-pol-5',
    subject: 'Political Science',
    chapterRef: 'Ch. 15 · Gender, Religion & Caste',
    marks: 3,
    timesAsked: 7,
    yearsAsked: ['2016', '2017', '2019', '2020', '2022', '2024', '2026'],
    tier: 'High Frequency',
    question:
      '"Caste alone cannot determine election outcomes in India, and politics also reshapes the caste system." Examine both dimensions.',
    alternatePhrasings: [
      'Assess the two-way relationship between caste and Indian politics.',
      'Explain why focus on caste in politics gives the false impression that elections are all about caste.',
    ],
    markingPoints: [
      'No parliamentary constituency has an absolute majority of one single caste; candidates must build multi-caste coalitions.',
      'No party wins 100% votes of any caste; rich and poor members of the same caste often vote differently based on government performance.',
      'Politics shapes caste: Castes grow bigger by absorbing sub-castes, enter coalitions with rival castes, and give rise to "backward" and "forward" political blocs.',
    ],
    topperTip:
      'Remember both directions: "Caste in Politics" AND "Politics in Caste" (politicisation of caste).',
  },
  {
    id: 'rep-pol-6',
    subject: 'Political Science',
    chapterRef: 'Ch. 16 · Political Parties',
    marks: 5,
    timesAsked: 9,
    yearsAsked: ['2016', '2017', '2018', '2019', '2020', '2022', '2023', '2025', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'Describe the four major challenges faced by political parties in India and suggest concrete institutional and citizen-led reforms.',
    alternatePhrasings: [
      'Suggest any five effective measures to reform political parties and their leaders in India.',
      'Why do modern democracies need political parties? Explain their five key functions.',
    ],
    markingPoints: [
      'Challenge 1 — Lack of Internal Democracy: Power concentrated in top few leaders; no membership registers, organisational meetings, or internal polls.',
      'Challenge 2 — Dynastic Succession: Top posts controlled by members of one family, unfair to ordinary party workers.',
      'Challenge 3 — Money & Muscle Power: Rich candidates and people with criminal records get tickets to win elections.',
      'Challenge 4 — Lack of Meaningful Choice: Narrowing ideological/economic differences across major parties.',
      'Reforms: Anti-Defection Law (MLAs/MPs lose seats on party switch), Supreme Court mandatory criminal/asset affidavits, ECI mandatory internal elections & IT returns, plus 1/3rd women tickets & state funding.',
    ],
    topperTip:
      'Write exact labels for all 4 challenges + both existing laws (Anti-Defection, SC Affidavit) and suggested reforms.',
  },
  {
    id: 'rep-pol-7',
    subject: 'Political Science',
    chapterRef: 'Ch. 17 · Outcomes of Democracy',
    marks: 5,
    timesAsked: 7,
    yearsAsked: ['2017', '2018', '2019', '2021', '2023', '2025', '2026'],
    tier: 'Must-Prepare Core',
    question:
      '"Democracy stands much superior to any other form of government in promoting dignity, freedom, and legitimate accountability." Justify.',
    alternatePhrasings: [
      'How is democracy an accountable, responsive, and legitimate government?',
      '"Democracies accommodate social diversity rather than suppressing it." Explain.',
    ],
    markingPoints: [
      'Accountable & Transparent: Regular free elections, open legislative debates, and Right to Information let citizens inspect norms and procedures.',
      'Legitimate: People’s own elected government earns unmatched global popular legitimacy despite slower decision-making.',
      'Dignity of Women: Long democratic struggles created legal and moral recognition of women’s equality.',
      'Dignity of Disadvantaged Castes: Empowered disadvantaged castes in India to claim equal status and opportunity.',
      'Social Diversity: Democracies develop mechanisms to negotiate differences peacefully without permanent majority tyranny (majority must work with minority).',
    ],
    topperTip:
      'Contrast "slower decisions" with "higher acceptability and legitimacy" for balanced examiner scoring.',
  },
  {
    id: 'rep-pol-8',
    subject: 'Political Science',
    chapterRef: 'Ch. 17 · Outcomes of Democracy',
    marks: 3,
    timesAsked: 6,
    yearsAsked: ['2016', '2018', '2020', '2022', '2024', '2026'],
    tier: 'High Frequency',
    question:
      'Evaluate democracy’s track record on economic growth and reduction of poverty and inequality.',
    alternatePhrasings: [
      '"Democracies have not been very successful in reducing economic inequalities." Analyse.',
    ],
    markingPoints: [
      'Dictatorships show a slightly higher average GDP growth rate overall, yet the difference with poor democracies is negligible—democracy is not a guarantee of rapid growth, though it avoids economic disasters.',
      'Growing economic disparities: Even where political equality (one person, one vote) exists, ultra-rich hold a vastly disproportionate share of wealth.',
      'Bottom strata struggle for basic food, clothing, housing, education, and health despite forming a large share of voters.',
    ],
    topperTip:
      'Use the NCERT distinction: "Political equality achieved, Economic inequality persists."',
  },

  // =========================================================
  // ECONOMICS (8 Most Repeated Questions)
  // =========================================================
  {
    id: 'rep-eco-1',
    subject: 'Economics',
    chapterRef: 'Ch. 18 · Development',
    marks: 3,
    timesAsked: 8,
    yearsAsked: ['2016', '2017', '2019', '2020', '2022', '2023', '2025', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'How does the UNDP Human Development Report criterion differ from the World Bank’s Per Capita Income criterion for comparing countries?',
    alternatePhrasings: [
      'Why is Per Capita Income not an adequate indicator of development? Explain with the Haryana vs Kerala comparison.',
    ],
    markingPoints: [
      'World Bank Criterion: Classifies countries solely by Per Capita (Average) Income (Total National Income ÷ Population), which conceals extreme rich-poor income distribution gaps.',
      'UNDP Criterion (HDI): Combines Per Capita Income with Health (Life Expectancy at birth) and Education (literacy rate / mean years of schooling).',
      'State Example: Haryana has higher per capita income than Kerala, yet Kerala scores far better on Infant Mortality Rate and Net Attendance Ratio due to strong public schools and healthcare.',
    ],
    topperTip:
      'Put World Bank vs UNDP in a crisp 3-row mini-table or 3 bullet contrasts + cite Kerala vs Haryana.',
  },
  {
    id: 'rep-eco-2',
    subject: 'Economics',
    chapterRef: 'Ch. 18 · Development',
    marks: 3,
    timesAsked: 6,
    yearsAsked: ['2017', '2018', '2020', '2023', '2024', '2026'],
    tier: 'High Frequency',
    question:
      '"Consequences of environmental degradation do not respect national or state boundaries." Explain the need for Sustainable Development with Indian examples.',
    alternatePhrasings: [
      'Why is sustainability critical for groundwater and crude oil resources?',
    ],
    markingPoints: [
      'Definition: Sustainable development meets present needs without compromising future generations’ ability to meet theirs.',
      'Groundwater Crisis: Overuse in agriculturally prosperous Punjab, Western UP, and hard-rock plateaus drops water tables faster than rain recharge.',
      'Exhaustible Crude Oil: Global crude reserves will last roughly ~50 years at current extraction rates unless clean alternatives expand.',
    ],
    topperTip:
      'Quote: "We have not inherited the world from our forefathers—we have borrowed it from our children."',
  },
  {
    id: 'rep-eco-3',
    subject: 'Economics',
    chapterRef: 'Ch. 19 · Sectors of the Indian Economy',
    marks: 5,
    timesAsked: 8,
    yearsAsked: ['2016', '2017', '2018', '2020', '2022', '2024', '2025', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'Why is the Tertiary sector becoming increasingly important in India? How can more employment be generated in rural and semi-rural areas?',
    alternatePhrasings: [
      'Explain four reasons for the rapid expansion of India’s service sector.',
      'What is Disguised Unemployment and how does MGNREGA 2005 address rural joblessness?',
    ],
    markingPoints: [
      'Basic Services: Government expands hospitals, schools, courts, post offices, banks, and police.',
      'Linkage Demand: Agriculture and industry growth fuels demand for transport, storage, and trade services.',
      'Rising Income & IT: Higher incomes spur tourism, private clinics, dining, plus rapid ICT/digital service exports.',
      'Rural Job Creation: Irrigation investments (canals/check dams) enable multiple cropping; cheap bank credit & rural roads boost agro-processing (dal mills, cold storages, honey centres).',
      'MGNREGA 2005: Guarantees 100 days of rural wage employment per year ("Right to Work") or pays unemployment allowance.',
    ],
    topperTip:
      'Notice the classic NCERT paradox: Tertiary holds the biggest GDP share, while Primary still holds the largest employment share due to disguised unemployment.',
  },
  {
    id: 'rep-eco-4',
    subject: 'Economics',
    chapterRef: 'Ch. 19 · Sectors of the Indian Economy',
    marks: 3,
    timesAsked: 7,
    yearsAsked: ['2016', '2018', '2019', '2021', '2023', '2025', '2026'],
    tier: 'Board Favourite',
    question:
      'Differentiate between Organised and Unorganised sectors of employment and suggest ways to protect unorganised workers.',
    alternatePhrasings: [
      'Why do unorganised workers need social and economic protection in rural and urban India?',
    ],
    markingPoints: [
      'Organised Sector: Registered with government; follows Factories Act, Minimum Wages Act; fixed hours, job security, paid leave, PF, and medical benefits.',
      'Unorganised Sector: Small scattered units largely outside government control; low irregular wages, no paid leave, zero overtime pay, and arbitrary dismissal.',
      'Protection Measures: Enforce minimum wages and safe hours; supply timely seeds, credit, and storage to landless/small farmers; support small-scale urban producers with raw material and marketing.',
    ],
    topperTip:
      'Include the Kamal vs Kanta comparison logic from NCERT for crisp clarity.',
  },
  {
    id: 'rep-eco-5',
    subject: 'Economics',
    chapterRef: 'Ch. 20 · Money & Credit',
    marks: 5,
    timesAsked: 9,
    yearsAsked: ['2016', '2017', '2018', '2019', '2020', '2022', '2024', '2025', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'Distinguish between Formal and Informal sources of credit in India. Why does the RBI supervise formal banks and why must cheap formal credit expand in rural India?',
    alternatePhrasings: [
      'Explain the role of the Reserve Bank of India (RBI) in monitoring formal credit.',
      '"Cheap and affordable credit is crucial for the country’s development." Justify.',
    ],
    markingPoints: [
      'Formal Sector (Banks & Cooperatives): Supervised by RBI; low regulated interest; requires collateral and proper documentation; aims at overall welfare alongside profit.',
      'Informal Sector (Moneylenders, Traders, Landlords): No supervising body; exorbitant interest rates; flexible/no collateral; often traps borrowers in debt-traps.',
      'RBI Supervision: Ensures banks maintain minimum cash reserves (~15%), submit lending reports, and lend to small farmers/small borrowers—not just big profit-makers.',
      'Inequality Gap: ~85% of loans taken by poor rural households come from informal sources vs ~10% for rich urban households.',
      'Impact of Expansion: Leaves borrowers with higher disposable income to invest in farms, trade, and small industries.',
    ],
    topperTip:
      'Cite the 3 RBI checks explicitly: cash balance, reporting who gets loans, and ensuring small-borrower access.',
  },
  {
    id: 'rep-eco-6',
    subject: 'Economics',
    chapterRef: 'Ch. 20 · Money & Credit',
    marks: 5,
    timesAsked: 8,
    yearsAsked: ['2016', '2018', '2019', '2021', '2022', '2023', '2025', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'How do Self-Help Groups (SHGs) overcome the absence of collateral and empower rural poor women?',
    alternatePhrasings: [
      'Explain the functioning and social benefits of rural Self-Help Groups (SHGs).',
    ],
    markingPoints: [
      'Structure: Organises 15–20 neighbouring rural women who meet regularly and pool small savings (₹25–₹100 or more per member).',
      'Affordable Internal Loans: Members borrow small loans from the group pool at much lower interest than village moneylenders.',
      'Collateral-Free Bank Credit: After 1–2 years of regular saving, the SHG becomes eligible for bank loans in the group’s name without physical collateral.',
      'High Repayment Accountability: Group members jointly decide loan purpose, terms, and follow up repayment, easing banks’ fear of default.',
      'Social Empowerment: Promotes self-employment (sewing machines, dairy cattle, trade) and offers a regular platform to discuss health, nutrition, and domestic violence.',
    ],
    topperTip:
      'Mention "15–20 women", "₹25–₹100 savings", "1–2 years", and "group accountability replaces collateral".',
  },
  {
    id: 'rep-eco-7',
    subject: 'Economics',
    chapterRef: 'Ch. 20 · Money & Credit',
    marks: 3,
    timesAsked: 6,
    yearsAsked: ['2017', '2019', '2020', '2022', '2024', '2026'],
    tier: 'High Frequency',
    question:
      'Why is currency accepted as a medium of exchange without intrinsic value, and how do demand deposits work as modern money?',
    alternatePhrasings: [
      'What are modern forms of money? How does money eliminate the double coincidence of wants?',
    ],
    markingPoints: [
      'Eliminates Double Coincidence of Wants: Acts as a universal intermediate exchange medium unlike barter.',
      'Legal Tender: Modern paper notes and coins are authorised by the Government of India and issued exclusively by the RBI (no individual/entity can refuse settlement in Rupees).',
      'Demand Deposits: Surplus cash deposited in banks earns interest and can be withdrawn anytime or transferred directly via cheques and digital UPI/cards.',
    ],
    topperTip:
      'Clearly pair "Authorised by Government" + "Issued by RBI" + "Demand Deposits settled via Cheque".',
  },
  {
    id: 'rep-eco-8',
    subject: 'Economics',
    chapterRef: 'Ch. 21 · Globalisation (2 Board Subtopics)',
    marks: 5,
    timesAsked: 8,
    yearsAsked: ['2016', '2017', '2018', '2020', '2022', '2024', '2025', '2026'],
    tier: 'Must-Prepare Core',
    question:
      'What is Globalisation? Explain how technology and the 1991 liberalisation of foreign trade and investment policy accelerated globalisation in India.',
    alternatePhrasings: [
      'Why did the Indian Government put trade barriers after Independence and why did it remove them around 1991?',
      'Explain how rapid improvements in transportation and ICT stimulated globalisation.',
    ],
    markingPoints: [
      'Definition: Process of rapid integration or interconnection between countries through foreign trade, investment, technology, and movement of people.',
      'Transport Technology: Containerisation, larger faster ships, and falling air freight cut delivery times and handling costs dramatically.',
      'ICT Revolution: Telecommunications, satellites, computers, and the Internet enable instant cross-border outsourcing (printing, call centres, software, banking).',
      'Pre-1991 Protection: India protected infant domestic industries from foreign competition allowing only essential imports (machinery, fertilisers, petroleum).',
      '1991 Liberalisation: Government removed trade barriers and quotas so Indian firms could compete globally and improve quality, attracting foreign investment.',
    ],
    topperTip:
      'Strictly focus on "What is Globalisation" & "Factors Enabling Globalisation"—those are the exact 2 CBSE 2027 board-evaluated subtopics of Ch. 21!',
  },
];
