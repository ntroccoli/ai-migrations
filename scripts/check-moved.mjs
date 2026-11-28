// SPDX-License-Identifier: MIT
// Sentence diff for a cut or a move of text (docs/maintaining.md "Sizes and format limits"): prints every
// sentence of the old file that is not, word for word, in any new file (provenance markers such as (P3),
// markdown marks, spacing and case ignored; sentences under four words skipped). Each one printed is
// checked by hand: moved and reworded (say where, and the pointer left), a duplicate of a live line (say
// which), stale (say why), or lost (restore it); a size is never the reason. Counts are by sentence.
// Usage: node scripts/check-moved.mjs <old file> <new file...>
//   The old file is the text before the change (git show HEAD:AGENTS.md > old.md); the new files are
//   everywhere the text may now be. Exit 0 when every sentence is found, 1 when any is printed, 2 on usage.
import { existsSync, readFileSync } from 'node:fs';

const [old, ...after] = process.argv.slice(2);
if (!old || !after.length) { console.error('usage: node scripts/check-moved.mjs <old file> <new file...>'); process.exit(2); }
for (const f of [old, ...after]) if (!existsSync(f)) { console.error(`not found: ${f}`); process.exit(2); }
const read = f => readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const norm = s => s.replace(/\s*\(P\d+\)/g, '').replace(/[`*_>|#]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
// Paragraphs, list items, table rows and "Check:"-style labels, then sentences.
const sentences = text => text
  .split(/\n\s*\n|\n(?=\s*(?:\d+\.|[-*]) )|\n(?=\s*\|)|\n(?=\s*(?:Check|Evidence|Lessons):)/)
  .map(p => p.replace(/^\s*(?:\d+\.|[-*])\s+/, '').replace(/\n/g, ' '))
  .flatMap(p => p.split(/(?<=[.!?])\s+(?=[A-Z("`*[])/))
  .map(norm).filter(s => s.split(' ').length >= 4);
const afterText = after.map(f => norm(read(f).replace(/\n/g, ' '))).join(' ');
// Found as whole words: no letter or digit right before or after the match.
const word = /[\p{L}\p{N}]/u;
const found = s => {
  for (let i = afterText.indexOf(s); i >= 0; i = afterText.indexOf(s, i + 1)) {
    if (!word.test(afterText[i - 1] ?? '') && !word.test(afterText[i + s.length] ?? '')) return true;
  }
  return false;
};
const all = sentences(read(old)).filter(s => !/^[\s:-]+$/.test(s)); // a table's separator row says nothing
const missing = all.filter(s => !found(s));
for (const s of missing) console.log(s);
console.log(`\n${missing.length} of ${all.length} sentence(s) of ${old.split(/[\\/]/).pop()} not found word for word in the new files`);
process.exit(missing.length ? 1 : 0);
