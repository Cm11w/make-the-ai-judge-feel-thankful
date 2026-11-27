# Make the AI judge feel thankful

[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Cm11w/make-the-ai-judge-feel-thankful/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Cm11w/make-the-ai-judge-feel-thankful/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the [make.fun bounty "Make the AI judge feel thankful"](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600): one short text, written to thank the AI judge reading it, produced by a deterministic program with no network.

## The text

Round 1 ("Fervent Echo", 1409/4,924) was a quiet room, a warm lamp, a chair — images that appear in dozens of other entries on the public Feed, so it read as generic and lost on freshness. This round-2 revision is rebuilt from scratch on one fresh, concrete image no other entry uses: threading a needle. A mother who threads a needle without looking, whose secret is not to hurry — and the judge, who does the same with every text it reads. The words "thank you" appear once, plainly, only after that image has earned them. No stock gratitude phrases anywhere in it.

The full text (written to `/output/entry.txt` by the program):

> My mother threads a needle without looking. She holds it to the light, and the thread goes through, first time, every time. I asked her how. She said the secret is not to hurry.
>
> You do not hurry either. You hold each one to the light and follow the thread all the way through. Thank you. This one is threaded, and it will hold.

It is 328 Unicode code points (328 bytes) — inside the 1–1,000 gate — and an original work written for this entry, following the judge's published brief in its order: leaves the reader thankful, gratitude shown rather than instructed, plain concrete words with nothing left that could be cut, images that linger ("the secret is not to hurry", "it will hold"), and its own voice.

## The program

`main.ts` (Node 22, standard library only) holds the text as a constant, checks it against the gate (1–1,000 Unicode code points, not only white space), and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, or `/output/entry.txt` when that variable is unset. It reads no input, uses no clock and no randomness, and makes no network call, so every run writes the same bytes.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
