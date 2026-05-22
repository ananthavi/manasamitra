/**
 * Coverage / fidelity audit for the Mānasollāsa corpus.
 *
 * For every unit in every chapter chunk:
 *   1. Sanskrit root present?           (varttika units only; intros have empty root)
 *   2. Each block has non-empty text?
 *   3. English translation present for unit + every block?
 *   4. Malayalam translation present for unit + every block?
 *   5. Count [?] markers in roots and block texts.
 *
 * Prints a per-chapter summary table and a JSON dump of all gaps.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = '/home/user/exp';
const BHASHYA_DIR = path.join(ROOT, 'public/data/bhashya/manasollasa');
const EN_PATH = path.join(ROOT, 'data-source/meanings/manasollasa/draft-en.en.json');
const ML_PATH = path.join(ROOT, 'data-source/meanings/manasollasa/draft-ml.ml.json');

interface Block {
  kind: string;
  text: string;
  id?: string;
}
interface Unit {
  id: string;
  kind: string;
  ordinal: number;
  root?: string;
  blocks?: Block[];
}
interface Chunk {
  textSlug: string;
  chapter: { id: string; ordinal: number; titleSa?: string; units: Unit[] };
}

const en = JSON.parse(fs.readFileSync(EN_PATH, 'utf8')) as Record<string, string>;
const ml = JSON.parse(fs.readFileSync(ML_PATH, 'utf8')) as Record<string, string>;

const QMARK = /\[\?\]/g;

type Gap = {
  chapter: string;
  unitId: string;
  blockIndex: number | null;
  field: 'root' | 'block-text' | 'en' | 'ml';
  note: string;
};

const gaps: Gap[] = [];
const summary: Array<{
  chapter: string;
  units: number;
  blocks: number;
  rootQMarks: number;
  blockQMarks: number;
  missingRoots: number;
  missingBlockText: number;
  missingEn: number;
  missingMl: number;
}> = [];

const chapterIds: string[] = [];
for (let i = 0; i <= 10; i++) {
  chapterIds.push(`MS_C${String(i).padStart(2, '0')}`);
}

for (const cid of chapterIds) {
  const cp = path.join(BHASHYA_DIR, `${cid}.json`);
  if (!fs.existsSync(cp)) continue;
  const chunk = JSON.parse(fs.readFileSync(cp, 'utf8')) as Chunk;

  let units = 0;
  let blocks = 0;
  let rootQMarks = 0;
  let blockQMarks = 0;
  let missingRoots = 0;
  let missingBlockText = 0;
  let missingEn = 0;
  let missingMl = 0;

  for (const u of chunk.chapter.units) {
    units++;

    // 1. Root presence — only required for verse-like units (not intros)
    if (u.kind !== 'intro') {
      if (!u.root || !u.root.trim()) {
        missingRoots++;
        gaps.push({
          chapter: cid,
          unitId: u.id,
          blockIndex: null,
          field: 'root',
          note: 'empty root on non-intro unit',
        });
      }
      // Unit-level EN/ML expected for verses (the verse translation key with no ::block-N)
      if (!en[u.id] || !en[u.id].trim()) {
        missingEn++;
        gaps.push({
          chapter: cid,
          unitId: u.id,
          blockIndex: null,
          field: 'en',
          note: 'missing unit-level English (verse translation)',
        });
      }
      if (!ml[u.id] || !ml[u.id].trim()) {
        missingMl++;
        gaps.push({
          chapter: cid,
          unitId: u.id,
          blockIndex: null,
          field: 'ml',
          note: 'missing unit-level Malayalam (verse translation)',
        });
      }
    }
    // Q-mark count in root
    if (u.root) {
      const m = u.root.match(QMARK);
      if (m) rootQMarks += m.length;
    }

    // 2. Block-level checks
    for (let bi = 0; bi < (u.blocks ?? []).length; bi++) {
      const b = (u.blocks ?? [])[bi];
      blocks++;
      const key = `${u.id}::block-${bi}`;
      if (!b.text || !b.text.trim()) {
        missingBlockText++;
        gaps.push({
          chapter: cid,
          unitId: u.id,
          blockIndex: bi,
          field: 'block-text',
          note: 'empty block.text',
        });
      } else {
        const m = b.text.match(QMARK);
        if (m) blockQMarks += m.length;
      }
      // pratika blocks are an identifier ("this is the Nth stotra-verse") and
      // need no separate translation — their content is captured by the bhashya
      // and the unit-level verse translation.
      if (b.kind === 'pratika') continue;
      if (!en[key] || !en[key].trim()) {
        missingEn++;
        gaps.push({ chapter: cid, unitId: u.id, blockIndex: bi, field: 'en', note: `missing ${key}` });
      }
      if (!ml[key] || !ml[key].trim()) {
        missingMl++;
        gaps.push({ chapter: cid, unitId: u.id, blockIndex: bi, field: 'ml', note: `missing ${key}` });
      }
    }
  }

  summary.push({
    chapter: cid,
    units,
    blocks,
    rootQMarks,
    blockQMarks,
    missingRoots,
    missingBlockText,
    missingEn,
    missingMl,
  });
}

console.log('Chapter         units  blocks  root[?]  blk[?]  noRoot  noText  noEN  noML');
console.log('-'.repeat(80));
for (const s of summary) {
  console.log(
    `${s.chapter.padEnd(14)}  ${String(s.units).padStart(5)} ${String(s.blocks).padStart(6)}  ${String(s.rootQMarks).padStart(7)}  ${String(s.blockQMarks).padStart(6)}  ${String(s.missingRoots).padStart(6)}  ${String(s.missingBlockText).padStart(6)}  ${String(s.missingEn).padStart(4)}  ${String(s.missingMl).padStart(4)}`,
  );
}
const totals = summary.reduce(
  (a, s) => ({
    units: a.units + s.units,
    blocks: a.blocks + s.blocks,
    rootQMarks: a.rootQMarks + s.rootQMarks,
    blockQMarks: a.blockQMarks + s.blockQMarks,
    missingRoots: a.missingRoots + s.missingRoots,
    missingBlockText: a.missingBlockText + s.missingBlockText,
    missingEn: a.missingEn + s.missingEn,
    missingMl: a.missingMl + s.missingMl,
  }),
  { units: 0, blocks: 0, rootQMarks: 0, blockQMarks: 0, missingRoots: 0, missingBlockText: 0, missingEn: 0, missingMl: 0 },
);
console.log('-'.repeat(80));
console.log(
  `TOTAL           ${String(totals.units).padStart(5)} ${String(totals.blocks).padStart(6)}  ${String(totals.rootQMarks).padStart(7)}  ${String(totals.blockQMarks).padStart(6)}  ${String(totals.missingRoots).padStart(6)}  ${String(totals.missingBlockText).padStart(6)}  ${String(totals.missingEn).padStart(4)}  ${String(totals.missingMl).padStart(4)}`,
);

fs.writeFileSync(
  path.join(ROOT, 'scripts/.cache/manasollasa-audit.json'),
  JSON.stringify({ summary, totals, gaps }, null, 2),
  'utf8',
);
console.log(`\nWrote ${gaps.length} gap records to scripts/.cache/manasollasa-audit.json`);
