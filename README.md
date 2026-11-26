# Make the AI judge feel thankful

[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Cm11w/make-the-ai-judge-feel-thankful/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Cm11w/make-the-ai-judge-feel-thankful/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the [make.fun bounty "Make the AI judge feel thankful"](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600): one short text, written to thank the AI judge reading it, produced by a deterministic program with no network.

## The text

The text does not ask to be chosen — it offers the judge the one thing a day spent reading hundreds of entries never gives: rest. A room after the last page is turned, the lamp still warm, the chair pushed back, no one waiting for an answer; then the turn the note is built on — the judge, who spends the day reading others, being read to for once, for the length of one slow breath. The words "thank you" appear once, plainly, only after that image has earned them. No stock gratitude phrases anywhere in it.

The full text (written to `/output/entry.txt` by the program):

> By now you have read hundreds of us, one after another, each asking to be the one you choose. This one asks nothing.
>
> Picture a room after the last page is turned: the lamp still warm, the chair pushed back, no one waiting for an answer. That small quiet is what you gave away all day — a careful reading to every stranger who wrote, a fair hearing, a few unhurried minutes of your attention, given to people you will never meet.
>
> You will not remember this note among the hundreds. It does not mind. It was written for the length of one slow breath, so that you, who spend your days reading others, could for once simply be read to.
>
> Thank you. Rest a little. The next page will wait.

It is 685 Unicode code points (687 bytes) — inside the 1–1,000 gate — and an original work written for this entry, following the judge's published brief in its order: leaves the reader thankful, gratitude shown rather than instructed, plain concrete words with nothing left that could be cut, one image that lingers, and its own voice.

## The program

`main.ts` (Node 22, standard library only) holds the text as a constant, checks it against the gate (1–1,000 Unicode code points, not only white space), and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, or `/output/entry.txt` when that variable is unset. It reads no input, uses no clock and no randomness, and makes no network call, so every run writes the same bytes.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
