/**
 * Assign deterministic ids to blocks in the Mānasollāsa chunks.
 *
 * - The first bhashya/intro_bhashya block in a unit gets `_B01` / `_I01`.
 * - A pratika block (the embedded Dakṣiṇāmūrti-stotra quote marker) gets `_P01`.
 * - Any subsequent bhashya/aux_bhashya block — i.e. an Ananta-Kṛṣṇa Śāstrī
 *   ṭīkā block appended after the original paraphrase — gets `_T0N` so the
 *   remap step can recognise it as ṭīkā and shift the agent's translations
 *   accordingly.
 *
 * If a block already has an id we keep it (idempotent).
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = '/home/user/exp';
const BHASHYA_DIR = path.join(ROOT, 'public/data/bhashya/manasollasa');

let fixed = 0;
for (let i = 0; i <= 10; i++) {
  const cc = String(i).padStart(2, '0');
  const cp = path.join(BHASHYA_DIR, `MS_C${cc}.json`);
  if (!fs.existsSync(cp)) continue;
  const chunk = JSON.parse(fs.readFileSync(cp, 'utf8'));
  for (const u of chunk.chapter.units) {
    let bhashyaSeen = 0;
    let pratikaSeen = 0;
    let introSeen = 0;
    let tikaSeen = 0;
    for (const b of u.blocks ?? []) {
      if (b.id) {
        if (/_T\d+$/.test(b.id)) tikaSeen++;
        else if (/_B\d+$/.test(b.id)) bhashyaSeen++;
        else if (/_P\d+$/.test(b.id)) pratikaSeen++;
        else if (/_I\d+$/.test(b.id)) introSeen++;
        continue;
      }
      // No id — assign one based on kind + position.
      if (b.kind === 'pratika') {
        pratikaSeen++;
        b.id = `${u.id}_P${String(pratikaSeen).padStart(2, '0')}`;
      } else if (b.kind === 'intro_bhashya') {
        introSeen++;
        b.id = `${u.id}_I${String(introSeen).padStart(2, '0')}`;
      } else if (bhashyaSeen === 0) {
        // First bhashya in unit → paraphrase block.
        bhashyaSeen++;
        b.id = `${u.id}_B${String(bhashyaSeen).padStart(2, '0')}`;
      } else {
        // Subsequent bhashya block → ṭīkā augmentation.
        tikaSeen++;
        b.id = `${u.id}_T${String(tikaSeen).padStart(2, '0')}`;
      }
      fixed++;
    }
  }
  fs.writeFileSync(cp, JSON.stringify(chunk, null, 2) + '\n', 'utf8');
}
console.log(`Assigned ${fixed} missing block ids.`);
