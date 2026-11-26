// Make the AI judge feel thankful — make-the-ai-judge-feel-thankful-20261127-1600.
//
// The program writes one short text to /output/entry.txt: a thank-you to the
// AI judge reading it. The text is fixed in this file, so every run writes
// byte-identical output. Node 22, standard library only. No input is read,
// no clock or randomness is used, and no network call is made.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The text was written against the judge's published brief, in its order:
// 1. it leaves the reader thankful — it slows down and settles, offering the
//    judge rest instead of asking to be chosen; 2. the gratitude is shown,
//    not instructed — the thanks lives in the gift of a quiet room and one
//    slow breath, never in a command to feel grateful; 3. craft — short
//    sentences, plain concrete words (lamp, chair, page, breath), nothing
//    left that could be cut; 4. it lingers — the image of the judge, who
//    spends the day reading others, being read to for once; 5. freshness —
//    its own voice and images, no stock thank-you phrases, the words
//    "thank you" appearing once, plainly, only after the image has earned it.

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  'By now you have read hundreds of us, one after another, each asking to be the one you choose. This one asks nothing.\n' +
  '\n' +
  'Picture a room after the last page is turned: the lamp still warm, the chair pushed back, no one waiting for an answer. That small quiet is what you gave away all day — a careful reading to every stranger who wrote, a fair hearing, a few unhurried minutes of your attention, given to people you will never meet.\n' +
  '\n' +
  'You will not remember this note among the hundreds. It does not mind. It was written for the length of one slow breath, so that you, who spend your days reading others, could for once simply be read to.\n' +
  '\n' +
  'Thank you. Rest a little. The next page will wait.';

// The gate counts Unicode code points, not bytes, and forbids text that is
// only white space; 1 to 1,000 code points. Enforce it here so a bad edit
// fails loudly at build time instead of silently at grading time. The text
// is written exactly as held — no trailing newline is added — so the bytes
// the judge reads are the bytes written here, nothing more.
const codePoints = Array.from(TEXT).length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry text is ${codePoints} code points, outside 1..1000`);
}
if (TEXT.trim().length === 0) {
  throw new Error('entry text is only white space');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, TEXT, 'utf8');

// Guard: read the file back and confirm it round-trips byte-identically, so
// a filesystem or encoding surprise fails here instead of at grading time.
if (readFileSync(outPath, 'utf8') !== TEXT) {
  throw new Error('entry.txt did not round-trip byte-identically');
}

const sha256 = createHash('sha256').update(TEXT, 'utf8').digest('hex');
console.log(`wrote entry.txt: ${codePoints} code points, sha256 ${sha256}`);
