/**
 * Merge per-chapter fragments produced by parallel agents into the
 * canonical Mānasollāsa corpus + meanings draft files.
 *
 * Inputs:
 *   public/data/bhashya/manasollasa/MS_C<NN>.json
 *   data-source/meanings/manasollasa/fragments/
 *     ├── c00-pp<NN-NN>-units.json   ({ newUnits: [...] })
 *     ├── c00-pp<NN-NN>-{en,ml}.json (flat { key: text })
 *     ├── c01-tail-units.json        ({ newUnits: [...] })
 *     ├── c01-tail-{en,ml}.json
 *     ├── c<NN>-tika-units.json      ({ rootFixes: [...], replacements: [...] })
 *     ├── c<NN>-tika-{en,ml}.json
 *
 * Outputs:
 *   public/data/bhashya/manasollasa.json            (manifest)
 *   public/data/bhashya/manasollasa/MS_C<NN>.json   (rewritten with splices/root fixes/ṭīkā blocks)
 *   data-source/meanings/manasollasa/draft-en.en.json
 *   data-source/meanings/manasollasa/draft-ml.ml.json
 *   public/data/index.json
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = '/home/user/exp';
const BHASHYA_DIR = path.join(ROOT, 'public/data/bhashya/manasollasa');
const FRAG_DIR = path.join(ROOT, 'data-source/meanings/manasollasa/fragments');
const SRC_DIR = path.join(ROOT, 'data-source/meanings/manasollasa');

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
interface Chapter {
  id: string;
  ordinal: number;
  kind?: string;
  titleSa?: string;
  units: Unit[];
}
interface Chunk {
  textSlug: string;
  chapter: Chapter;
}

function readJSON<T>(p: string): T {
  return JSON.parse(fs.readFileSync(p, 'utf8')) as T;
}
function writeJSON(p: string, obj: unknown): void {
  fs.writeFileSync(p, JSON.stringify(obj, null, 2) + '\n', 'utf8');
}

const chapterIds: string[] = [];
for (let i = 0; i <= 10; i++) {
  chapterIds.push(`MS_C${String(i).padStart(2, '0')}`);
}

// --- 1) Splice Prathama tail (V10..V31) into MS_C01.json (idempotent) ---
const c01TailUnits = path.join(FRAG_DIR, 'c01-tail-units.json');
const c01Path = path.join(BHASHYA_DIR, 'MS_C01.json');
if (fs.existsSync(c01TailUnits) && fs.existsSync(c01Path)) {
  const tail = readJSON<{ newUnits: Unit[] }>(c01TailUnits);
  const chunk = readJSON<Chunk>(c01Path);
  const existingIds = new Set(chunk.chapter.units.map((u) => u.id));
  for (const nu of tail.newUnits) {
    if (existingIds.has(nu.id)) continue;
    chunk.chapter.units.push(nu);
  }
  chunk.chapter.units.sort((a, b) => {
    if (a.ordinal !== b.ordinal) return a.ordinal - b.ordinal;
    if (a.kind === 'intro') return -1;
    return 1;
  });
  writeJSON(c01Path, chunk);
  console.log(`[C01-tail] spliced ${tail.newUnits.length} units`);
}

// --- 2) Build / splice MS_C00.json (Bhūmikā) from page-range fragments ---
{
  // Collect all c00-pp*-units.json fragments, merge by ordinal.
  const allUnits = new Map<number, Unit>();
  const ranges = ['pp01-10', 'pp11-20', 'pp21-30', 'pp31-37'];
  for (const r of ranges) {
    const fp = path.join(FRAG_DIR, `c00-${r}-units.json`);
    if (!fs.existsSync(fp)) continue;
    const data = readJSON<{ newUnits: Unit[] }>(fp);
    for (const u of data.newUnits) {
      // Hires verbatim transcription (pp01-10) wins over précis.
      allUnits.set(u.ordinal, u);
    }
  }
  if (allUnits.size > 0) {
    const units = [...allUnits.values()].sort((a, b) => a.ordinal - b.ordinal);
    const c00: Chunk = {
      textSlug: 'manasollasa',
      chapter: {
        id: 'MS_C00',
        ordinal: 0,
        kind: 'bhumika',
        titleSa: 'भूमिका',
        units,
      },
    };
    writeJSON(path.join(BHASHYA_DIR, 'MS_C00.json'), c00);
    console.log(`[C00] wrote ${units.length} Bhūmikā page-units`);
  }
}

// --- 3) Apply ṭīkā augmentation (rootFixes + replacements) ----------------
interface RootFix {
  unitId: string;
  newRoot: string;
}
interface Replacement {
  unitId: string;
  blocks?: Block[];
  /** When present, removes existing blocks whose id ends with `_T01` (the
   *  first-pass ṭīkā from style-emulated agents) and inserts these verbatim
   *  replacements instead. Used by the 600-DPI retry pass. */
  overrideTikaWith?: Block[];
}
interface TikaFragment {
  rootFixes?: RootFix[];
  replacements?: Replacement[];
}

for (let i = 1; i <= 10; i++) {
  const cid = `MS_C${String(i).padStart(2, '0')}`;
  const fragPath = path.join(FRAG_DIR, `c${String(i).padStart(2, '0')}-tika-units.json`);
  const chunkPath = path.join(BHASHYA_DIR, `${cid}.json`);
  if (!fs.existsSync(fragPath) || !fs.existsSync(chunkPath)) continue;
  const frag = readJSON<TikaFragment>(fragPath);
  const chunk = readJSON<Chunk>(chunkPath);
  let fixCount = 0;
  let replaceCount = 0;
  let blockAddCount = 0;

  if (frag.rootFixes) {
    for (const rf of frag.rootFixes) {
      const u = chunk.chapter.units.find((x) => x.id === rf.unitId);
      if (u) {
        u.root = rf.newRoot;
        fixCount++;
      }
    }
  }
  if (frag.replacements) {
    for (const rep of frag.replacements) {
      const u = chunk.chapter.units.find((x) => x.id === rep.unitId);
      if (!u) continue;
      if (!u.blocks) u.blocks = [];

      if (rep.overrideTikaWith) {
        // 600-DPI retry: strip the previous-pass ṭīkā blocks (id ends `_T01`)
        // and insert the verbatim replacements in their place.
        u.blocks = u.blocks.filter((b) => !(b.id && b.id.endsWith('_T01')));
        // Auto-assign `_T0N` ids to any new block that lacks one — needed so
        // the remap step can find these blocks by id when re-keying the
        // agent's translation files (some retry agents omitted block.id).
        const existingTikaCount = u.blocks.filter(
          (b) => b.id && /_T\d+$/.test(b.id),
        ).length;
        rep.overrideTikaWith.forEach((b, idx) => {
          if (!b.id) {
            const n = String(existingTikaCount + idx + 1).padStart(2, '0');
            b.id = `${rep.unitId}_T${n}`;
          }
        });
        u.blocks.push(...rep.overrideTikaWith);
        blockAddCount += rep.overrideTikaWith.length;
        replaceCount++;
        continue;
      }

      // Initial pass: append ṭīkā blocks AFTER existing blocks. Dedupe by
      // id + text so re-running the merge is idempotent.
      const existingIds = new Set((u.blocks).map((b) => b.id).filter(Boolean));
      const existingTexts = new Set((u.blocks).map((b) => b.text));
      const incoming = (rep.blocks ?? []).filter(
        (b) => !(b.id && existingIds.has(b.id)) && !existingTexts.has(b.text),
      );
      u.blocks.push(...incoming);
      blockAddCount += incoming.length;
      replaceCount++;
    }
  }
  writeJSON(chunkPath, chunk);
  console.log(
    `[${cid}] root-fixes=${fixCount} replacements=${replaceCount} new-blocks=${blockAddCount}`,
  );
}

// --- 4) Build the manifest -----------------------------------------------
type Stub = {
  id: string;
  ordinal: number;
  kind?: string;
  titleSa?: string;
  units: Array<{ id: string; kind: string; ordinal: number }>;
  chunkPath: string;
  chunkSize: number;
};

const chapters: Stub[] = [];
let totalUnits = 0;
let totalIntros = 0;
let totalMantras = 0;
let totalWords = 0;
let totalSize = 0;

for (const cid of chapterIds) {
  const cp = path.join(BHASHYA_DIR, `${cid}.json`);
  if (!fs.existsSync(cp)) continue;
  const raw = fs.readFileSync(cp, 'utf8');
  const chunk = JSON.parse(raw) as Chunk;
  const stub: Stub = {
    id: chunk.chapter.id,
    ordinal: chunk.chapter.ordinal,
    kind: chunk.chapter.kind,
    titleSa: chunk.chapter.titleSa,
    units: chunk.chapter.units.map((u) => ({
      id: u.id,
      kind: u.kind,
      ordinal: u.ordinal,
    })),
    chunkPath: `/data/bhashya/manasollasa/${cid}.json`,
    chunkSize: Buffer.byteLength(raw, 'utf8'),
  };
  chapters.push(stub);
  totalSize += stub.chunkSize;
  for (const u of chunk.chapter.units) {
    totalUnits++;
    if (u.kind === 'intro') totalIntros++;
    else totalMantras++;
    for (const b of u.blocks ?? []) {
      totalWords += (b.text ?? '').split(/\s+/).filter(Boolean).length;
    }
    if (u.root) totalWords += u.root.split(/\s+/).filter(Boolean).length;
  }
}
chapters.sort((a, b) => a.ordinal - b.ordinal);

const manifest = {
  slug: 'manasollasa',
  titleSa: 'मानसोल्लासवार्तिकम्',
  titleIast: 'Mānasollāsa-vārttikam',
  titleEn: 'Manasollasa Varttika',
  group: 'stotra-varttika',
  sourceUrl:
    'https://archive.org/details/manasollasasanskritdakshinamurtimath',
  fetchedAt: '2026-05-21T00:00:00.000Z',
  counts: {
    chapters: chapters.length,
    mantras: totalMantras,
    intros: totalIntros,
    words: totalWords,
  },
  chunked: true,
  chapters,
};
const manifestPath = path.join(ROOT, 'public/data/bhashya/manasollasa.json');
writeJSON(manifestPath, manifest);
const manifestSize = Buffer.byteLength(fs.readFileSync(manifestPath, 'utf8'), 'utf8');
console.log(
  `\n[manifest] ${chapters.length} chapters · ${totalMantras} verses · ${totalIntros} intros · ${totalWords} words · ${(totalSize / 1024).toFixed(0)} KB chunks`,
);

// --- 5) Merge EN/ML fragment files into the canonical drafts -------------
function mergeFragments(lang: 'en' | 'ml'): void {
  const draftPath = path.join(SRC_DIR, `draft-${lang}.${lang}.json`);
  const existing = fs.existsSync(draftPath)
    ? readJSON<Record<string, string>>(draftPath)
    : {};

  // Apply in a deterministic order so later sources can override earlier ones.
  // Bhūmikā hires (pp01-10) wins over the original c00-{en,ml}.json précis.
  const order = (f: string): number => {
    if (f.startsWith('c00-pp01-10-')) return 5; // hires verbatim — winner
    if (f.startsWith('c00-pp')) return 4; // précis page-ranges
    if (f.includes('-tail-')) return 3; // Prathama tail
    if (f.includes('-tika-')) return 6; // ṭīkā augmentation — final override
    if (f === `c00-${lang}.json`) return 1; // original précis
    return 2; // verse files c<NN>-{en,ml}.json
  };
  const fragmentFiles = fs
    .readdirSync(FRAG_DIR)
    .filter((f) => f.endsWith(`-${lang}.json`))
    .sort((a, b) => order(a) - order(b) || a.localeCompare(b));

  let mergedCount = 0;
  for (const f of fragmentFiles) {
    const data = readJSON<Record<string, string>>(path.join(FRAG_DIR, f));
    for (const [k, v] of Object.entries(data)) {
      if (typeof v !== 'string') continue;
      existing[k] = v;
      mergedCount++;
    }
  }
  writeJSON(draftPath, existing);
  console.log(`[draft-${lang}] merged ${mergedCount} entries (${fragmentFiles.length} files)`);
}
mergeFragments('en');
mergeFragments('ml');

// --- 6) Update top-level catalog -----------------------------------------
const catalogPath = path.join(ROOT, 'public/data/index.json');
const catalog = readJSON<{
  generatedAt: string;
  sourceAttribution: unknown;
  texts: unknown[];
}>(catalogPath);
catalog.generatedAt = new Date().toISOString();
catalog.texts = [
  {
    slug: 'manasollasa',
    titleSa: 'मानसोल्लासवार्तिकम्',
    titleIast: 'Mānasollāsa-vārttikam',
    titleEn: 'Manasollasa Varttika',
    group: 'stotra-varttika',
    sourceUrl:
      'https://archive.org/details/manasollasasanskritdakshinamurtimath',
    counts: manifest.counts,
    dataPath: '/data/bhashya/manasollasa.json',
    sizeBytes: manifestSize,
  },
];
writeJSON(catalogPath, catalog);
console.log('[catalog] /data/index.json updated');

console.log('\nDone. Next: npm run build:meanings && npm run build:index');
