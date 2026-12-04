import { IndiaMapItem, IndirectMapQuestion, MapCategory } from '../types/syllabus';

const CATEGORY_FRIENDLY_NAME: Record<MapCategory, string> = {
  'history-inc': 'Indian National Congress Sessions',
  'history-satyagraha': 'Indian National Movement Centres',
  dams: 'Multi-Purpose Dams & River Valley Projects',
  soils: 'Major Soil Types of India',
  crops: 'Major Crop Belts & Leading Producer States',
  'minerals-iron-coal': 'Iron Ore & Coal Mining Centres',
  'energy-oil-power': 'Oil Fields, Thermal & Nuclear Power Plants',
  'industries-textile-steel': 'Cotton Textile & Iron-Steel Centres',
  'software-parks': 'Software Technology Parks',
  'ports-airports': 'Major Sea Ports & International Airports',
};

const DIFFICULTIES: IndirectMapQuestion['difficulty'][] = [
  'Board Standard',
  'Competitive',
  'Topper Trap',
];

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const out = arr.slice();
  let s = seed || 1;
  for (let i = out.length - 1; i > 0; i--) {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function shortOptionLabel(item: IndiaMapItem): string {
  // Keep clean unambiguous name (e.g. "Chennai Port", "Tarapur Nuclear Plant" vs "Salal Dam")
  return item.name;
}

/**
 * Masks accidental occurrences of the answer's proper name inside cbseClue/memoryTrick
 * so the clue never leaks the target directly.
 */
function maskTargetName(text: string, item: IndiaMapItem): string {
  let out = text.trim();
  const baseName = item.name.split('—')[0].split('(')[0].trim();
  const tokensToMask = [baseName];

  // For airports formatted as "Delhi — Indira Gandhi Intl. Airport", also mask the named part
  if (item.name.includes('—')) {
    const secondHalf = item.name.split('—')[1].replace(/Airport/gi, '').trim();
    if (secondHalf.length >= 4) {
      tokensToMask.push(secondHalf);
    }
  }

  for (const token of tokensToMask) {
    if (token.length < 3) continue;
    const re = new RegExp(`\\b${escapeRegExp(token)}\\b`, 'gi');
    out = out.replace(re, 'this syllabus location');
  }
  return out;
}

function pickDistractors(
  target: IndiaMapItem,
  allItems: IndiaMapItem[],
  seed: number,
  preferSameState = false
): IndiaMapItem[] {
  const others = allItems.filter((i) => i.id !== target.id);

  const sameState = seededShuffle(
    others.filter((i) => i.state === target.state),
    seed + 11
  );
  const sameCategory = seededShuffle(
    others.filter((i) => i.category === target.category && i.state !== target.state),
    seed + 23
  );
  const sameChapter = seededShuffle(
    others.filter((i) => i.chapterNumber === target.chapterNumber && i.category !== target.category),
    seed + 37
  );
  const sameSubject = seededShuffle(
    others.filter((i) => i.subject === target.subject && i.chapterNumber !== target.chapterNumber),
    seed + 53
  );

  const orderedPool = preferSameState
    ? [...sameState, ...sameCategory, ...sameChapter, ...sameSubject, ...others]
    : [...sameCategory, ...sameState, ...sameChapter, ...sameSubject, ...others];

  const picked: IndiaMapItem[] = [];
  const usedIds = new Set<string>([target.id]);
  const usedNames = new Set<string>([shortOptionLabel(target).toLowerCase()]);

  for (const candidate of orderedPool) {
    const labelLower = shortOptionLabel(candidate).toLowerCase();
    if (!usedIds.has(candidate.id) && !usedNames.has(labelLower)) {
      picked.push(candidate);
      usedIds.add(candidate.id);
      usedNames.add(labelLower);
    }
    if (picked.length === 3) break;
  }

  return picked;
}

function formatPromptByAngle(
  item: IndiaMapItem,
  angle: 0 | 1 | 2 | 3 | 4
): {
  prompt: string;
  boardFormat: IndirectMapQuestion['boardFormat'];
  difficulty: IndirectMapQuestion['difficulty'];
} {
  const cleanIndirect = item.indirectClue.trim();
  const maskedCbse = maskTargetName(item.cbseClue, item);
  const catLabel = CATEGORY_FRIENDLY_NAME[item.category];

  if (angle === 0) {
    return {
      prompt:
        item.subject === 'History'
          ? `On the political outline map of India, a historical site is marked under ${catLabel}. ${cleanIndirect}`
          : `During the Geography Map Skill drill (${catLabel}), decode this indirect CBSE feature: ${cleanIndirect}`,
      boardFormat:
        item.subject === 'History'
          ? 'Identify Point A/B (History 2M)'
          : 'Locate & Label (Geography 3M)',
      difficulty: 'Board Standard',
    };
  }

  if (angle === 1) {
    return {
      prompt: `Board Examiner Clue (${item.ncertSource}): "${maskedCbse}" Identify the exact CBSE syllabus location marked on the map.`,
      boardFormat:
        item.subject === 'History'
          ? 'Identify Point A/B (History 2M)'
          : 'Locate & Label (Geography 3M)',
      difficulty: 'Competitive',
    };
  }

  if (angle === 2) {
    return {
      prompt: `Careful elimination trap among related ${catLabel.toLowerCase()} on the outline map! Pinpoint the specific site matching: ${cleanIndirect}`,
      boardFormat: 'Indirect Cross-Chapter Clue',
      difficulty: 'Topper Trap',
    };
  }

  if (angle === 3) {
    const lowerFirst =
      maskedCbse.charAt(0).toLowerCase() + maskedCbse.slice(1).replace(/\.$/, '');
    return {
      prompt: `Reverse Deduction (${catLabel}): Four syllabus markers A, B, C, and D are highlighted on the India map. Which pin represents ${lowerFirst}?`,
      boardFormat:
        item.subject === 'History'
          ? 'Identify Point A/B (History 2M)'
          : 'Locate & Label (Geography 3M)',
      difficulty: 'Competitive',
    };
  }

  return {
    prompt: `CBSE Competency Map Check (${item.state} / Region context): Identify the syllabus entry from ${item.ncertSource} described as — ${cleanIndirect}`,
    boardFormat: 'Indirect Cross-Chapter Clue',
    difficulty: DIFFICULTIES[hashSeed(item.id) % DIFFICULTIES.length],
  };
}

function buildQuestionObject(
  id: string,
  item: IndiaMapItem,
  allItems: IndiaMapItem[],
  angle: 0 | 1 | 2 | 3 | 4,
  seed: number,
  preferSameState = false
): IndirectMapQuestion {
  const distractors = pickDistractors(item, allItems, seed, preferSameState);
  const allFour = seededShuffle([item, ...distractors], seed + 71);
  const correctIdx = allFour.findIndex((x) => x.id === item.id) as 0 | 1 | 2 | 3;
  const { prompt, boardFormat, difficulty } = formatPromptByAngle(item, angle);

  return {
    id,
    difficulty,
    subject: item.subject,
    chapterNumber: item.chapterNumber,
    boardFormat,
    prompt,
    targetItemId: item.id,
    distractorIds: distractors.map((d) => d.id),
    options: [
      shortOptionLabel(allFour[0]),
      shortOptionLabel(allFour[1]),
      shortOptionLabel(allFour[2]),
      shortOptionLabel(allFour[3]),
    ],
    correctOptionIndex: correctIdx,
    explanation: `${item.name} (${item.state}) — ${item.cbseClue} Source: ${item.ncertSource}.`,
    hint: `Memory Trick: ${item.memoryTrick} (Region: ${item.state})`,
  };
}

/**
 * Expands the 25 hand-crafted Board questions into a 160-question verified bank
 * covering 100% of all 87 official CBSE Class 10 syllabus locations plus state/category disambiguation traps.
 */
export function buildExpandedIndirectBank(
  allItems: IndiaMapItem[],
  curatedBase: IndirectMapQuestion[]
): IndirectMapQuestion[] {
  const list: IndirectMapQuestion[] = [...curatedBase];

  // Pass 1: Ensure every single one of the 87 CBSE locations has a dedicated indirect identification question
  allItems.forEach((item, idx) => {
    const angle = (idx % 2 === 0 ? 0 : 1) as 0 | 1;
    const seed = hashSeed(`pass1-${item.id}-${idx}`);
    list.push(buildQuestionObject(`ind-full-${item.id}`, item, allItems, angle, seed, false));
  });

  // Pass 2: High-value State/Category Topper Traps (48 extra disambiguation questions -> 160 total)
  const highConfusionItems = allItems.filter((item) => {
    const sameStateCount = allItems.filter((o) => o.state === item.state).length;
    return sameStateCount >= 2 || item.chapterNumber === 2 || item.chapterNumber === 8 || item.chapterNumber === 10;
  });

  highConfusionItems.slice(0, 48).forEach((item, idx) => {
    const angle = (idx % 3 === 0 ? 2 : idx % 3 === 1 ? 3 : 4) as 2 | 3 | 4;
    const seed = hashSeed(`pass2-${item.id}-${idx}`);
    list.push(buildQuestionObject(`ind-trap-${item.id}`, item, allItems, angle, seed, true));
  });

  return list;
}

/**
 * Synthesizes an unlimited stream of unique CBSE Indirect Clue questions
 * respecting Subject/Chapter filters and avoiding recently seen target pins.
 */
export function generateEndlessIndirectQuestion(
  allItems: IndiaMapItem[],
  subjectFilter: 'all' | 'Geography' | 'History',
  chapterFilter: number | 'all',
  recentTargetIds: string[],
  sequenceNumber: number
): IndirectMapQuestion | null {
  const pool = allItems.filter((item) => {
    if (subjectFilter !== 'all' && item.subject !== subjectFilter) return false;
    if (chapterFilter !== 'all' && item.chapterNumber !== chapterFilter) return false;
    return true;
  });

  if (pool.length === 0) return null;

  // Prefer items not seen in the recent cooldown window
  const cooldownWindow = Math.max(1, Math.min(pool.length - 1, 12));
  const blocked = new Set(recentTargetIds.slice(-cooldownWindow));
  const freshPool = pool.filter((i) => !blocked.has(i.id));
  const selectable = freshPool.length > 0 ? freshPool : pool;

  const runtimeEntropy = Math.floor(Math.random() * 1_000_000) + sequenceNumber * 97;
  const chosenItem = selectable[runtimeEntropy % selectable.length];
  const angle = (runtimeEntropy % 5) as 0 | 1 | 2 | 3 | 4;
  const preferSameState = angle === 2 || angle === 4;

  return buildQuestionObject(
    `endless-${sequenceNumber}-${chosenItem.id}-${runtimeEntropy}`,
    chosenItem,
    allItems,
    angle,
    runtimeEntropy,
    preferSameState
  );
}
