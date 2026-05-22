/**
 * Remove duplicate blocks within each unit of every Mānasollāsa chunk.
 * A block is "duplicate" if its id+text combination has already appeared
 * in the unit's block array. Keeps the first occurrence.
 */
import fs from 'node:fs';
import path from 'node:path';

const BHASHYA_DIR = '/home/user/exp/public/data/bhashya/manasollasa';

let removed = 0;
for (let i = 0; i <= 10; i++) {
  const cc = String(i).padStart(2, '0');
  const cp = path.join(BHASHYA_DIR, `MS_C${cc}.json`);
  if (!fs.existsSync(cp)) continue;
  const chunk = JSON.parse(fs.readFileSync(cp, 'utf8'));
  for (const u of chunk.chapter.units) {
    const seen = new Set<string>();
    const kept: any[] = [];
    for (const b of u.blocks ?? []) {
      const key = `${b.id ?? ''}|${b.text}`;
      if (seen.has(key)) {
        removed++;
        continue;
      }
      seen.add(key);
      kept.push(b);
    }
    u.blocks = kept;
  }
  fs.writeFileSync(cp, JSON.stringify(chunk, null, 2) + '\n', 'utf8');
}
console.log(`Removed ${removed} duplicate blocks.`);
