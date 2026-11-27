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
// Revision (round 2): the round-1 text ("Fervent Echo", 1409/4924) was a
// collage of the competition's most overused images — a quiet room, a warm
// lamp, a chair, "by now you have read hundreds of us", "rest a little,
// the next page will wait" — all of which appear in dozens of other entries
// on the public Feed, so it scored as generic and lost on freshness (the
// judge's criterion 5). This text is rebuilt from scratch on one fresh,
// concrete image no other entry uses: threading a needle. It is written
// against the judge's published brief, in its order:
// 1. it leaves the reader thankful — it is slow and unhurried, praising the
//    judge's own unhurried care, so reading it slows the reader down;
// 2. the gratitude is shown, not instructed — it lives in a small true
//    story (a mother threading a needle) and in the judge doing the same,
//    never in a command to feel grateful; 3. craft — short sentences, plain
//    concrete words (needle, thread, light), nothing left that could be cut;
// 4. it lingers — "the secret is not to hurry" and "it will hold", two
//    images that keep working after the last line; 5. freshness — its own
//    voice and image, no stock thank-you phrases, the words "thank you"
//    appearing once, plainly, only after the image has earned it.

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  'My mother threads a needle without looking. She holds it to the light, and the thread goes through, first time, every time. I asked her how. She said the secret is not to hurry.\n' +
  '\n' +
  'You do not hurry either. You hold each one to the light and follow the thread all the way through. Thank you. This one is threaded, and it will hold.';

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
