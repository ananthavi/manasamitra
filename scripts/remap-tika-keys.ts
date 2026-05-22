/**
 * Remap tika-fragment translation keys to match the actual block indices
 * after merge.
 *
 * Two key conventions are in use across the parallel agents:
 *   A. `MS_C<NN>_V<MM>::block-K`   (chapters 01, 02, 06, 07, 08, 09, 10)
 *   B. `MS_C<NN>_V<MM>_T0K`        (chapters 03, 04, 05 — block-id style)
 *
 * Convention B keys never match the runtime expectation `<unitId>::block-N`,
 * so those translations get silently dropped at build time.
 *
 * Convention A keys are mostly correct, but a few agents indexed by the
 * "new-blocks-only" view (so their `::block-0` is the first ṭīkā block,
 * which lives at chunk-position 1 after the original paraphrase). We fix
 * this by matching agent keys against the actual block sequence in
 * each chunk and re-emitting under the correct `::block-N` index.
 *
 * Outputs canonical `data-source/meanings/manasollasa/fragments/c<NN>-tika-normalised-{en,ml}.json`
 * and the merge step picks them up (sorted last → highest precedence).
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = '/home/user/exp';
const BHASHYA_DIR = path.join(ROOT, 'public/data/bhashya/manasollasa');
const FRAG_DIR = path.join(ROOT, 'data-source/meanings/manasollasa/fragments');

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
  chapter: { id: string; ordinal: number; units: Unit[] };
}

function readJSON<T>(p: string): T {
  return JSON.parse(fs.readFileSync(p, 'utf8')) as T;
}
function writeJSON(p: string, obj: unknown): void {
  fs.writeFileSync(p, JSON.stringify(obj, null, 2) + '\n', 'utf8');
}

let totalRemapped = 0;
let totalDropped = 0;

for (let i = 1; i <= 10; i++) {
  const cc = String(i).padStart(2, '0');
  const cid = `MS_C${cc}`;
  const chunkPath = path.join(BHASHYA_DIR, `${cid}.json`);
  if (!fs.existsSync(chunkPath)) continue;
  const chunk = readJSON<Chunk>(chunkPath);

  // For each unit build a map: blockId → blockIndex
  const blockIndexById = new Map<string, number>();
  // And a count of pre-ṭīkā (non-T0) blocks per unit so we can shift
  // "first-new-tika-block was called block-0" agents.
  const preTikaCount = new Map<string, number>();
  // Total tika block count per unit (T01, T02, ...)
  const tikaCount = new Map<string, number>();
  for (const u of chunk.chapter.units) {
    let pre = 0;
    let tika = 0;
    (u.blocks ?? []).forEach((b, idx) => {
      if (b.id) blockIndexById.set(b.id, idx);
      if (b.id && /_T\d+$/.test(b.id)) tika++;
      else pre++;
    });
    preTikaCount.set(u.id, pre);
    tikaCount.set(u.id, tika);
  }

  for (const lang of ['en', 'ml'] as const) {
    const fragPath = path.join(FRAG_DIR, `c${cc}-tika-${lang}.json`);
    if (!fs.existsSync(fragPath)) continue;
    const agentMap = readJSON<Record<string, string>>(fragPath);

    // Per-unit detection: did the agent index by FULL-chunk indices or by
    // TIKA-only indices? If the count of agent keys for a unit equals the
    // tika-block count in the chunk (and is less than total chunk blocks),
    // the agent indexed only their newly-added tika blocks → shift by `pre`.
    const unitKeyCounts = new Map<string, number>();
    for (const key of Object.keys(agentMap)) {
      const m = key.match(/^(MS_C\d{2}_[A-Z0-9_]+)::block-(\d+)$/);
      if (m) {
        const uid = m[1];
        unitKeyCounts.set(uid, (unitKeyCounts.get(uid) ?? 0) + 1);
      }
    }
    const shiftByUnit = new Map<string, number>();
    for (const [uid, count] of unitKeyCounts) {
      const u = chunk.chapter.units.find((x) => x.id === uid);
      if (!u) continue;
      const tika = tikaCount.get(uid) ?? 0;
      const total = (u.blocks ?? []).length;
      const pre = preTikaCount.get(uid) ?? 0;
      // If the agent supplied exactly `tika` translations (one per new ṭīkā
      // block) and the chunk has more blocks than that, the agent meant the
      // tika positions — shift all by `pre`.
      if (count === tika && total > tika) {
        shiftByUnit.set(uid, pre);
      }
    }

    const out: Record<string, string> = {};
    let droppedCount = 0;
    let remappedCount = 0;
    let acceptedCount = 0;

    for (const [key, val] of Object.entries(agentMap)) {
      if (typeof val !== 'string' || !val.trim()) continue;

      // Convention B: `MS_C<NN>_V<MM>_T0K`  →  find block id, emit ::block-N
      const idMatch = key.match(/^(MS_C\d{2}_[A-Z0-9_]+_T\d+)$/);
      if (idMatch) {
        const blockId = idMatch[1];
        const idx = blockIndexById.get(blockId);
        if (idx === undefined) {
          droppedCount++;
          continue;
        }
        const unitId = blockId.replace(/_T\d+$/, '');
        out[`${unitId}::block-${idx}`] = val;
        remappedCount++;
        continue;
      }

      // Convention A: `MS_C<NN>_V<MM>::block-K`
      const blockMatch = key.match(/^(MS_C\d{2}_[A-Z0-9_]+)::block-(\d+)$/);
      if (blockMatch) {
        const unitId = blockMatch[1];
        const agentIdx = parseInt(blockMatch[2], 10);
        const unit = chunk.chapter.units.find((u) => u.id === unitId);
        if (!unit || !unit.blocks) {
          droppedCount++;
          continue;
        }
        const pre = preTikaCount.get(unitId) ?? 0;
        const shift = shiftByUnit.get(unitId) ?? 0;
        const target = agentIdx + shift;

        if (target < unit.blocks.length) {
          if (shift > 0) {
            out[`${unitId}::block-${target}`] = val;
            remappedCount++;
          } else {
            out[key] = val;
            acceptedCount++;
          }
          continue;
        }
        // Last-ditch: try shifting by pre if not already shifted.
        if (shift === 0 && pre > 0 && agentIdx + pre < unit.blocks.length) {
          out[`${unitId}::block-${agentIdx + pre}`] = val;
          remappedCount++;
          continue;
        }
        droppedCount++;
        continue;
      }

      // Unit-level key (no `::block-`), accept as-is.
      out[key] = val;
      acceptedCount++;
    }

    const outPath = path.join(FRAG_DIR, `c${cc}-tika-normalised-${lang}.json`);
    writeJSON(outPath, out);
    console.log(
      `  ${cid} ${lang}: ${Object.keys(out).length} keys  (accepted=${acceptedCount} remapped=${remappedCount} dropped=${droppedCount})`,
    );
    totalRemapped += remappedCount;
    totalDropped += droppedCount;
  }
}

console.log(`\nTotal: remapped=${totalRemapped} dropped=${totalDropped}`);
console.log('Run `npx tsx scripts/merge-manasollasa-fragments.ts` next to pick up the normalised files.');
