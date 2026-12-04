import fs from 'node:fs';
import path from 'node:path';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  CHAPTER_FREQUENCY_ANALYSIS,
  OFFICIAL_SOURCE_REGISTER,
  ORIGINAL_PREDICTED_QUESTION_BANK,
  PATTERN_EVOLUTION_TIMELINE,
  PRIORITY_CLASSIFICATION_2027,
  REPETITION_3_LEVELS,
  RESEARCH_METADATA,
} from '../src/data/intelligenceReport';
import { SAMPLE_PAPERS_3_SET, SamplePaperBundle } from '../src/data/samplePapers3Set';

const OUT_DIR = path.resolve(process.cwd(), 'public', 'deliverables');

function clean(text: string): string {
  return text
    .replace(/₹\s?/g, 'Rs. ')
    .replace(/→/g, '->')
    .replace(/—/g, ' - ')
    .replace(/–/g, '-')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/·/g, '|')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/×/g, 'x')
    .replace(/°/g, ' deg ')
    .replace(/…/g, '...')
    .replace(/[^\x20-\x7E\n\r]/g, '');
}

function createDoc(title: string, subtitle: string): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  doc.setProperties({
    title: clean(title),
    subject: 'CBSE Class 10 Social Science (Code 087) 2027 Preparation',
    creator: 'Social Science Folio 087 Research Engine',
  });

  // Top editorial archival masthead on page 1
  doc.setFillColor(23, 21, 19);
  doc.rect(0, 0, 210, 24, 'F');
  doc.setFillColor(30, 58, 138);
  doc.rect(0, 24, 210, 1.5, 'F');

  doc.setTextColor(251, 249, 245);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(clean(title), 14, 11.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(220, 214, 200);
  doc.text(clean(subtitle), 14, 18.5);

  doc.setTextColor(23, 21, 19);
  return doc;
}

function addFooters(doc: jsPDF, docLabel: string) {
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setDrawColor(220, 214, 200);
    doc.line(14, 285, 196, 285);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(110, 105, 98);
    doc.text(clean(`${docLabel} | Research Cutoff: ${RESEARCH_METADATA.researchCutoffDate}`), 14, 290);
    doc.text(`Page ${i} of ${pageCount}`, 196, 290, { align: 'right' });
  }
}

function ensureSpace(doc: jsPDF, y: number, needed = 28): number {
  if (y + needed > 276) {
    doc.addPage();
    return 18;
  }
  return y;
}

function writeWrapped(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight = 5,
  fontStyle: 'normal' | 'bold' | 'italic' = 'normal',
  fontSize = 9.5
): number {
  doc.setFont('helvetica', fontStyle);
  doc.setFontSize(fontSize);
  const lines = doc.splitTextToSize(clean(text), maxWidth) as string[];
  let curY = y;
  for (const line of lines) {
    if (curY > 276) {
      doc.addPage();
      curY = 18;
    }
    doc.text(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

function sectionHeading(doc: jsPDF, y: number, heading: string): number {
  y = ensureSpace(doc, y, 18);
  doc.setFillColor(244, 240, 232);
  doc.rect(14, y - 4.5, 182, 7.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(30, 58, 138);
  doc.text(clean(heading), 16, y + 0.8);
  doc.setTextColor(23, 21, 19);
  return y + 7.5;
}

function savePdf(doc: jsPDF, filename: string) {
  const filePath = path.join(OUT_DIR, filename);
  const arrayBuffer = doc.output('arraybuffer');
  fs.writeFileSync(filePath, Buffer.from(arrayBuffer));
  console.log(`Generated ${filename} (${Math.round(arrayBuffer.byteLength / 1024)} KB)`);
}

// ---------------------------------------------------------------------------
// 1. CBSE_10Y_Social_Science_Analysis_Report.pdf
// ---------------------------------------------------------------------------
function buildAnalysisReportPdf() {
  const doc = createDoc(
    'CBSE Class 10 Social Science (087) - 10-Year Examination Intelligence Report',
    'Research Period: 2016-2026 | Target: CBSE 2027 Board Exam | Rationalised 2026-27 NCERT Syllabus'
  );

  let y = 33;
  y = sectionHeading(doc, y, '1. Executive Summary, Scope & Source Transparency');
  y = writeWrapped(
    doc,
    `Board: ${RESEARCH_METADATA.board} | Class: ${RESEARCH_METADATA.classLevel} | Subject: ${RESEARCH_METADATA.subject} | Cutoff Date: ${RESEARCH_METADATA.researchCutoffDate}`,
    14,
    y,
    182,
    5,
    'bold',
    9.5
  );
  y = writeWrapped(doc, RESEARCH_METADATA.methodologyDisclosure, 14, y + 1, 182, 4.8, 'normal', 9);
  y += 2;
  y = writeWrapped(
    doc,
    'Important Notice: Predictions identify recurring NCERT concepts and assessment formats as evidence-based priorities, never guarantees of future examination questions. Deleted chapters (Ch. 4 Industrialisation periodic focus; Ch. 12 theory; Ch. 22 Consumer Rights project) are strictly excluded from 2027 Board exam priority tiers.',
    14,
    y,
    182,
    4.8,
    'italic',
    8.8
  );

  // Vector Chart: 2027 Format & Marks Distribution (80M)
  y = sectionHeading(doc, y + 3, '2. Visual Blueprint: 2027 Question Format Distribution (80 Marks / 38 Questions)');
  const formatBars = [
    { label: 'MCQs (20 x 1M)', marks: 20, color: [30, 58, 138] as [number, number, number] },
    { label: 'Long Answer (4 x 5M)', marks: 20, color: [15, 118, 110] as [number, number, number] },
    { label: 'Short Answer (5 x 3M)', marks: 15, color: [194, 65, 12] as [number, number, number] },
    { label: 'Case Studies (3 x 4M)', marks: 12, color: [109, 40, 217] as [number, number, number] },
    { label: 'Very Short (4 x 2M)', marks: 8, color: [180, 83, 9] as [number, number, number] },
    { label: 'Map Skill (2M + 3M)', marks: 5, color: [4, 120, 87] as [number, number, number] },
  ];
  y = ensureSpace(doc, y, 48);
  for (const bar of formatBars) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(23, 21, 19);
    doc.text(bar.label, 14, y + 3.5);
    doc.setFillColor(238, 234, 224);
    doc.rect(62, y, 108, 4.8, 'F');
    doc.setFillColor(bar.color[0], bar.color[1], bar.color[2]);
    doc.rect(62, y, (bar.marks / 20) * 108, 4.8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.text(`${bar.marks} Marks`, 174, y + 3.5);
    y += 7;
  }

  // Pattern Evolution Table
  y = sectionHeading(doc, y + 3, '3. 10-Year Examination Pattern Evolution (2016 - 2027)');
  autoTable(doc, {
    startY: y,
    margin: { left: 14, right: 14 },
    styles: { fontSize: 7.8, cellPadding: 2.2, overflow: 'linebreak' },
    headStyles: { fillColor: [30, 58, 138], textColor: 255 },
    head: [['Period', 'Marks', 'Structure', 'Competency', 'Key Change']],
    body: PATTERN_EVOLUTION_TIMELINE.map((r) => [
      clean(r.period),
      clean(r.totalMarks),
      clean(r.sectionStructure),
      clean(r.competencyShare),
      clean(r.keyStructuralChange),
    ]),
  });

  // 3-Level Repetition Analysis
  y = ((doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY || 120) + 8;
  y = sectionHeading(doc, y, '4. Three-Level Repetition Intelligence (Level A / B / C)');
  autoTable(doc, {
    startY: y,
    margin: { left: 14, right: 14 },
    styles: { fontSize: 7.5, cellPadding: 2, overflow: 'linebreak' },
    headStyles: { fillColor: [23, 21, 19], textColor: 255 },
    head: [['Concept / Pattern', 'Subject & Ch.', 'Years Observed', 'Marks', 'Type', 'Variations to Practise']],
    body: REPETITION_3_LEVELS.map((r) => [
      clean(r.conceptOrPattern),
      clean(`${r.subject} (${r.chapter})`),
      clean(r.yearsObserved),
      clean(r.marks),
      clean(r.repetitionType),
      clean(r.variationsToPractise),
    ]),
  });

  // Chapter-Wise Analysis (22 Chapters)
  y = ((doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY || 120) + 8;
  y = sectionHeading(doc, y, '5. Chapter-Wise Syllabus Status & Evidence Assessment (All 22 Chapters)');
  autoTable(doc, {
    startY: y,
    margin: { left: 14, right: 14 },
    styles: { fontSize: 7.2, cellPadding: 1.8, overflow: 'linebreak' },
    headStyles: { fillColor: [15, 118, 110], textColor: 255 },
    head: [['Ch.', 'Title (Subject)', '2027 Syllabus Status', 'Evidence Tier', 'Formats & Marks', 'Recurring Core Concepts']],
    body: CHAPTER_FREQUENCY_ANALYSIS.map((c) => [
      String(c.chapterNumber),
      clean(`${c.title} (${c.subject})`),
      clean(c.syllabusStatus2027),
      clean(c.evidenceTier),
      clean(`${c.commonFormats.join(', ')} (${c.typicalMarks})`),
      clean(c.recurringCoreConcepts),
    ]),
  });

  // Subject-Wise Analysis Summaries
  y = ((doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY || 120) + 8;
  y = sectionHeading(doc, y, '6. Independent Four-Discipline Analytical Findings (20 Marks Each)');
  const subjectNotes = [
    [
      'History (20M - Sec A Q1-Q9)',
      'Core anchors are Ch. 1 (Napoleonic Code, Congress of Vienna, German/Italian Unification, Balkans) and Ch. 2 (NCM social strands, Salt March/CDM, Poona Pact, Cultural Symbols + 2M mandatory Map Q9). Ch. 3 is restricted strictly to Subtopics 1-1.3 (Silk Routes, Food, Smallpox); Ch. 5 Print Culture supplies book-match MCQs, Censorship, and 19th-century social reform questions. Ch. 4 Industrialisation is non-board.',
    ],
    [
      'Geography (20M - Sec B Q10-Q19)',
      'Ch. 6 (Soils & Land Degradation), Ch. 8 (Water Scarcity, Dams & Rainwater Harvesting), Ch. 9 (Rabi/Kharif crops, KCC/MSP), Ch. 10 (Ferrous/Non-ferrous, Coal, Non-conventional), and Ch. 11 (Chotanagpur steel, sugar shift, pollution control) share theory marks. Ch. 12 Lifelines appears ONLY as 1-2 map items inside Q19 (3M Geography Map).',
    ],
    [
      'Political Science (20M - Sec C Q20-Q28)',
      'Ch. 13 Power-sharing (Belgium vs Sri Lanka, Prudential/Moral) and Ch. 14 Federalism (3 Lists, Residuary subjects, 1992 Amendment) provide scenario MCQs and 3M/5M items. Ch. 16 Political Parties consistently supplies 5M Reform/Challenge answers; Ch. 15 & Ch. 17 deliver high-order analytical prompts.',
    ],
    [
      'Economics (20M - Sec D Q29-Q38)',
      'Ch. 18 Development anchors data-table MCQs (Haryana vs Kerala IMR, UNDP HDI, Groundwater sustainability). Ch. 19 Sectors covers GDP vs Employment gap, MGNREGA 2005, and Organised/Unorganised workers. Ch. 20 Money & Credit consistently dominates 5M LA (SHGs, RBI, Collateral). Ch. 21 is strictly 2 subtopics (Meaning + Technology & 1991 Liberalisation); Ch. 22 is Project only.',
    ],
  ];
  for (const [subTitle, note] of subjectNotes) {
    y = ensureSpace(doc, y, 22);
    y = writeWrapped(doc, subTitle, 14, y, 182, 4.8, 'bold', 9.5);
    y = writeWrapped(doc, note, 14, y, 182, 4.6, 'normal', 8.8);
    y += 2;
  }

  // 2027 Priority Matrix Table
  y = sectionHeading(doc, y + 2, '7. 2027 Evidence-Based Revision Priority Classification & Exam Strategy');
  autoTable(doc, {
    startY: y,
    margin: { left: 14, right: 14 },
    styles: { fontSize: 7.4, cellPadding: 2, overflow: 'linebreak' },
    headStyles: { fillColor: [194, 65, 12], textColor: 255 },
    head: [['Priority Tier', 'Subject & Chapter', 'Core Concept Focus', 'Potential 2027 Format', 'Confidence']],
    body: PRIORITY_CLASSIFICATION_2027.map((p) => [
      clean(p.priority),
      clean(`${p.subject} - ${p.chapter}`),
      clean(p.concept),
      clean(p.potential2027Formats),
      clean(p.confidenceLabel),
    ]),
  });

  y = ((doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY || 120) + 6;
  y = ensureSpace(doc, y, 30);
  y = writeWrapped(
    doc,
    '180-Minute Board Exam Time Allocation: Reading Time (15 min: pick OR choices early & decode indirect Q9/Q19 map clues) | 20 MCQs (25 min) | 4 x 2M VSA (15 min) | 5 x 3M SA (35 min) | 4 x 5M LA (50 min, 5 crisp underlined sub-points each) | 3 x 4M Case Studies (30 min) | Map Q9 + Q19 (12 min) | Final Revision & Numbering Check (13 min).',
    14,
    y,
    182,
    4.8,
    'normal',
    8.8
  );

  addFooters(doc, 'CBSE 10-Year Social Science (087) Analysis Report');
  savePdf(doc, 'CBSE_10Y_Social_Science_Analysis_Report.pdf');
}

// ---------------------------------------------------------------------------
// 2. CBSE_Social_Science_Predicted_Question_Bank.pdf
// ---------------------------------------------------------------------------
function buildPredictedBankPdf() {
  const doc = createDoc(
    'CBSE Class 10 Social Science (087) - Original Predicted Question Bank (2027)',
    `${ORIGINAL_PREDICTED_QUESTION_BANK.length} Evidence-Based Original Practice Questions Across All 4 Disciplines + Separate Marking Scheme Appendix`
  );

  let y = 33;
  y = writeWrapped(
    doc,
    `Disclaimer: All ${ORIGINAL_PREDICTED_QUESTION_BANK.length} questions below are 100% original practice items constructed from recurring 2016-2026 CBSE core concepts and 2025-27 competency patterns. They are NOT leaked or guaranteed 2027 questions. Attempt questions first before turning to the Marking Points Appendix.`,
    14,
    y,
    182,
    4.6,
    'italic',
    8.6
  );
  y += 3;

  ORIGINAL_PREDICTED_QUESTION_BANK.forEach((item, idx) => {
    y = ensureSpace(doc, y, 30);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(30, 58, 138);
    doc.text(
      clean(
        `PQ${idx + 1} | ${item.subject} | ${item.chapter} | ${item.marks} Marks (${item.questionType}) | ${item.difficulty}`
      ),
      14,
      y
    );
    doc.setTextColor(23, 21, 19);
    y += 4.8;
    y = writeWrapped(doc, item.question, 14, y, 182, 4.7, 'normal', 9.2);
    if (item.options) {
      item.options.forEach((opt, oIdx) => {
        y = writeWrapped(
          doc,
          `(${String.fromCharCode(97 + oIdx)}) ${opt}`,
          18,
          y,
          176,
          4.4,
          'normal',
          8.8
        );
      });
    }
    y = writeWrapped(
      doc,
      `Research Basis (${item.basis}): ${item.rationale}`,
      14,
      y,
      182,
      4.3,
      'italic',
      8.2
    );
    y += 3.5;
  });

  // Separate Appendix for Marking Points
  doc.addPage();
  y = 20;
  y = sectionHeading(doc, y, 'APPENDIX: Expected CBSE Marking Points (Predicted Question Bank)');
  ORIGINAL_PREDICTED_QUESTION_BANK.forEach((item, idx) => {
    y = ensureSpace(doc, y, 22);
    y = writeWrapped(
      doc,
      `PQ${idx + 1} (${item.subject} - ${item.marks}M | ${item.concept}):`,
      14,
      y,
      182,
      4.6,
      'bold',
      9
    );
    item.markingPoints.forEach((pt, pIdx) => {
      y = writeWrapped(doc, `${pIdx + 1}. ${pt}`, 17, y, 178, 4.5, 'normal', 8.6);
    });
    y += 2.5;
  });

  addFooters(doc, 'CBSE Social Science (087) Original Predicted Question Bank');
  savePdf(doc, 'CBSE_Social_Science_Predicted_Question_Bank.pdf');
}

// ---------------------------------------------------------------------------
// 3, 4, 5. Sample Papers 1, 2, 3 (Questions Only - Clean Printable Exams)
// ---------------------------------------------------------------------------
function renderSamplePaperMcqBlock(
  doc: jsPDF,
  y: number,
  mcqs: SamplePaperBundle['sectionAMcqsHistory']
): number {
  for (const mcq of mcqs) {
    y = ensureSpace(doc, y, 28);
    y = writeWrapped(
      doc,
      `Q${mcq.qNumber}. [${mcq.chapterRef} | 1M] ${mcq.question}`,
      14,
      y,
      182,
      4.7,
      'bold',
      9.1
    );
    if (mcq.assertion && mcq.reason) {
      y = writeWrapped(doc, `Assertion (A): ${mcq.assertion}`, 18, y, 176, 4.4, 'normal', 8.7);
      y = writeWrapped(doc, `Reason (R): ${mcq.reason}`, 18, y, 176, 4.4, 'normal', 8.7);
    }
    mcq.options.forEach((opt, i) => {
      y = writeWrapped(
        doc,
        `(${String.fromCharCode(97 + i)}) ${opt}`,
        18,
        y,
        176,
        4.3,
        'normal',
        8.7
      );
    });
    y += 2;
  }
  return y;
}

function renderSamplePaperSubjectiveBlock(
  doc: jsPDF,
  y: number,
  questions: SamplePaperBundle['sectionASubjectiveHistory']
): number {
  for (const q of questions) {
    y = ensureSpace(doc, y, 24);
    y = writeWrapped(
      doc,
      `Q${q.qNumber}. [${q.chapterRef} | ${q.marks} Marks | ${q.wordLimit}] ${q.question}`,
      14,
      y,
      182,
      4.7,
      'normal',
      9.1
    );
    if (q.orQuestion) {
      y = writeWrapped(doc, `OR: ${q.orQuestion}`, 18, y, 176, 4.6, 'italic', 8.9);
    }
    y += 2.5;
  }
  return y;
}

function renderSamplePaperCaseBlock(
  doc: jsPDF,
  y: number,
  cs: SamplePaperBundle['sectionACaseHistory']
): number {
  y = ensureSpace(doc, y, 36);
  y = writeWrapped(
    doc,
    `Q${cs.qNumber}. Case-Based Question [${cs.chapterRef} | 4 Marks]: ${cs.title}`,
    14,
    y,
    182,
    4.7,
    'bold',
    9.2
  );
  y = writeWrapped(doc, cs.passage, 16, y, 178, 4.5, 'italic', 8.8);
  y += 1;
  for (const sub of cs.subQuestions) {
    y = writeWrapped(
      doc,
      `${sub.label} ${sub.question} (${sub.marks}M)`,
      18,
      y,
      176,
      4.5,
      'normal',
      8.8
    );
  }
  return y + 3;
}

function buildSamplePaperPdf(paper: SamplePaperBundle, filename: string) {
  const doc = createDoc(
    `CBSE Class 10 Social Science (087) - ${paper.title}`,
    `${paper.subtitle} | Time Allowed: 3 Hours | Maximum Marks: 80`
  );

  let y = 32;
  y = sectionHeading(doc, y, 'General Instructions (2026-27 CBSE Blueprint)');
  for (const inst of paper.generalInstructions) {
    y = writeWrapped(doc, `- ${inst}`, 14, y, 182, 4.4, 'normal', 8.5);
  }
  y += 3;

  // Section A: History (20M)
  y = sectionHeading(doc, y, 'SECTION A - HISTORY (20 Marks | Q1 to Q9)');
  y = renderSamplePaperMcqBlock(doc, y, paper.sectionAMcqsHistory);
  y = renderSamplePaperSubjectiveBlock(doc, y, paper.sectionASubjectiveHistory);
  y = renderSamplePaperCaseBlock(doc, y, paper.sectionACaseHistory);
  y = ensureSpace(doc, y, 22);
  y = writeWrapped(
    doc,
    'Q9. History Map Skill-Based Question (1 + 1 = 2 Marks): Two features A and B are marked on the outline political map of India. Identify these features from the clues below:',
    14,
    y,
    182,
    4.6,
    'bold',
    9.1
  );
  for (const mp of paper.sectionAMapHistory) {
    y = writeWrapped(doc, `Point ${mp.code}: ${mp.clue}`, 18, y, 176, 4.5, 'normal', 8.8);
  }
  y += 3;

  // Section B: Geography (20M)
  y = sectionHeading(doc, y, 'SECTION B - GEOGRAPHY (20 Marks | Q10 to Q19)');
  y = renderSamplePaperMcqBlock(doc, y, paper.sectionBMcqsGeography);
  y = renderSamplePaperSubjectiveBlock(doc, y, paper.sectionBSubjectiveGeography);
  y = renderSamplePaperCaseBlock(doc, y, paper.sectionBCaseGeography);
  y = ensureSpace(doc, y, 24);
  y = writeWrapped(
    doc,
    'Q19. Geography Map Skill-Based Question (3 x 1 = 3 Marks): On the outline map of India, locate and label ANY THREE of the following four items:',
    14,
    y,
    182,
    4.6,
    'bold',
    9.1
  );
  for (const mp of paper.sectionBMapGeography) {
    y = writeWrapped(doc, `(${mp.code}) ${mp.clue}`, 18, y, 176, 4.5, 'normal', 8.8);
  }
  y += 3;

  // Section C: Political Science (20M)
  y = sectionHeading(doc, y, 'SECTION C - POLITICAL SCIENCE (20 Marks | Q20 to Q28)');
  y = renderSamplePaperMcqBlock(doc, y, paper.sectionCMcqsPolSci);
  y = renderSamplePaperSubjectiveBlock(doc, y, paper.sectionCSubjectivePolSci);
  y = renderSamplePaperCaseBlock(doc, y, paper.sectionCCasePolSci);

  // Section D: Economics (20M)
  y = sectionHeading(doc, y, 'SECTION D - ECONOMICS (20 Marks | Q29 to Q38)');
  y = renderSamplePaperMcqBlock(doc, y, paper.sectionDMcqsEconomics);
  y = renderSamplePaperSubjectiveBlock(doc, y, paper.sectionDSubjectiveEconomics);

  addFooters(doc, `${paper.title} (Questions Only - Refer to Answer Keys PDF)`);
  savePdf(doc, filename);
}

// ---------------------------------------------------------------------------
// 6. CBSE_Social_Science_Answer_Keys.pdf
// ---------------------------------------------------------------------------
function buildAnswerKeysPdf() {
  const doc = createDoc(
    'CBSE Class 10 Social Science (087) - Official-Style Answer Keys & Marking Schemes',
    'Complete Solutions & Point-Wise Value Points for Sample Papers 1, 2, and 3 (38 Questions Each)'
  );

  let y = 32;

  SAMPLE_PAPERS_3_SET.forEach((paper, pIdx) => {
    if (pIdx > 0) {
      doc.addPage();
      y = 20;
    }
    y = sectionHeading(doc, y, `${paper.title} - Complete Marking Scheme (80 Marks)`);

    // Compact MCQ Key Table (20 MCQs)
    const allMcqs = [
      ...paper.sectionAMcqsHistory,
      ...paper.sectionBMcqsGeography,
      ...paper.sectionCMcqsPolSci,
      ...paper.sectionDMcqsEconomics,
    ];
    autoTable(doc, {
      startY: y,
      margin: { left: 14, right: 14 },
      styles: { fontSize: 7.5, cellPadding: 1.8, overflow: 'linebreak' },
      headStyles: { fillColor: [30, 58, 138], textColor: 255 },
      head: [['Q#', 'Section / Ch.', 'Correct Answer', 'Concise Rationale']],
      body: allMcqs.map((m) => [
        `Q${m.qNumber}`,
        clean(`${m.subject} (${m.chapterRef})`),
        clean(`(${String.fromCharCode(97 + m.correctIndex)}) ${m.options[m.correctIndex]}`),
        clean(m.explanation),
      ]),
    });

    y = ((doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY || 100) + 6;

    // Subjective Value Points
    const allSubjective = [
      ...paper.sectionASubjectiveHistory,
      ...paper.sectionBSubjectiveGeography,
      ...paper.sectionCSubjectivePolSci,
      ...paper.sectionDSubjectiveEconomics,
    ].sort((a, b) => a.qNumber - b.qNumber);

    for (const q of allSubjective) {
      y = ensureSpace(doc, y, 22);
      y = writeWrapped(
        doc,
        `Q${q.qNumber} (${q.subject} | ${q.marks} Marks):`,
        14,
        y,
        182,
        4.6,
        'bold',
        9
      );
      q.markingPoints.forEach((pt, idx) => {
        y = writeWrapped(doc, `${idx + 1}. ${pt}`, 17, y, 178, 4.4, 'normal', 8.5);
      });
      if (q.orMarkingPoints && q.orMarkingPoints.length > 0) {
        y = writeWrapped(doc, 'OR Option Marking Points:', 17, y, 178, 4.4, 'bold', 8.5);
        q.orMarkingPoints.forEach((pt, idx) => {
          y = writeWrapped(doc, `${idx + 1}. ${pt}`, 20, y, 175, 4.3, 'normal', 8.4);
        });
      }
      y += 2;
    }

    // Case Studies
    const allCases = [
      paper.sectionACaseHistory,
      paper.sectionBCaseGeography,
      paper.sectionCCasePolSci,
    ];
    for (const cs of allCases) {
      y = ensureSpace(doc, y, 20);
      y = writeWrapped(
        doc,
        `Q${cs.qNumber} Case Study (${cs.subject} | 4M):`,
        14,
        y,
        182,
        4.6,
        'bold',
        9
      );
      for (const sub of cs.subQuestions) {
        y = writeWrapped(doc, `${sub.label} (${sub.marks}M): ${sub.answer}`, 17, y, 178, 4.4, 'normal', 8.5);
      }
      y += 2;
    }

    // Map Answers (Q9 & Q19)
    y = ensureSpace(doc, y, 20);
    y = writeWrapped(doc, 'Map Answers (Q9 History 2M & Q19 Geography 3M):', 14, y, 182, 4.6, 'bold', 9);
    for (const m of [...paper.sectionAMapHistory, ...paper.sectionBMapGeography]) {
      y = writeWrapped(
        doc,
        `(${m.code}) ${m.answerName} - ${m.explanation}`,
        17,
        y,
        178,
        4.4,
        'normal',
        8.5
      );
    }
  });

  addFooters(doc, 'CBSE Social Science (087) Sample Papers 1, 2 & 3 Answer Keys');
  savePdf(doc, 'CBSE_Social_Science_Answer_Keys.pdf');
}

// ---------------------------------------------------------------------------
// 7. CBSE_Official_Source_Register.pdf
// ---------------------------------------------------------------------------
function buildSourceRegisterPdf() {
  const doc = createDoc(
    'CBSE Class 10 Social Science (087) - Official Source Register (2016 - 2026)',
    'Verified Primary Links to cbse.gov.in, cbseacademic.nic.in & ncert.nic.in'
  );

  let y = 32;
  y = writeWrapped(
    doc,
    `Research Cutoff Date: ${RESEARCH_METADATA.researchCutoffDate}. Strict Source Policy: Only official CBSE portals (cbse.gov.in, cbseacademic.nic.in) and official NCERT textbooks (ncert.nic.in) serve as primary evidence. Historical multi-set external archive files not extracted verbatim are transparently marked as "External Full-Set PDF Archive" without fabricated statistics.`,
    14,
    y,
    182,
    4.6,
    'normal',
    8.8
  );
  y += 3;

  autoTable(doc, {
    startY: y,
    margin: { left: 14, right: 14 },
    styles: { fontSize: 7.4, cellPadding: 2.2, overflow: 'linebreak' },
    headStyles: { fillColor: [23, 21, 19], textColor: 255 },
    head: [['Year / Scope', 'Paper / Set Reference', 'Official Source URL', 'Marking Scheme Status', 'Verification']],
    body: OFFICIAL_SOURCE_REGISTER.map((row) => [
      clean(row.year),
      clean(`${row.paperOrSet} (${row.syllabusNote})`),
      row.officialPortalUrl,
      clean(row.markingSchemeStatus),
      clean(row.verificationStatus),
    ]),
  });

  // Add clickable portal quick-reference links below table
  y = ((doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY || 160) + 8;
  y = sectionHeading(doc, y, 'Clickable Primary Official CBSE & NCERT Portals');
  const directPortals = [
    ['CBSE Official Examination & Previous Papers Portal', 'https://www.cbse.gov.in/cbsenew/question-paper.html'],
    ['CBSE Academic Class X Sample Question Papers (2025-26)', 'https://cbseacademic.nic.in/SQP_CLASSX_2025-26.html'],
    ['CBSE Secondary Curriculum 2026-27', 'https://cbseacademic.nic.in/curriculum.html'],
    ['NCERT Official Rationalised Textbooks Portal', 'https://ncert.nic.in/textbook.php'],
  ];
  for (const [label, url] of directPortals) {
    y = ensureSpace(doc, y, 10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(23, 21, 19);
    doc.text(`${label}: `, 14, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 58, 138);
    doc.textWithLink(url, 14, y + 4.2, { url });
    y += 9.5;
  }

  addFooters(doc, 'CBSE Official Source Register (Code 087)');
  savePdf(doc, 'CBSE_Official_Source_Register.pdf');
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  buildAnalysisReportPdf();
  buildPredictedBankPdf();
  buildSamplePaperPdf(SAMPLE_PAPERS_3_SET[0], 'CBSE_Social_Science_Sample_Paper_1.pdf');
  buildSamplePaperPdf(SAMPLE_PAPERS_3_SET[1], 'CBSE_Social_Science_Sample_Paper_2.pdf');
  buildSamplePaperPdf(SAMPLE_PAPERS_3_SET[2], 'CBSE_Social_Science_Sample_Paper_3.pdf');
  buildAnswerKeysPdf();
  buildSourceRegisterPdf();
  console.log('All 7 CBSE Social Science deliverable PDFs built in public/deliverables/');
}

main();
