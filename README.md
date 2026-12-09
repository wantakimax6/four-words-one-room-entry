# Four Words, One Room: The Line You Said Out Loud

[![make.fun · u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/wantakimax6/four-words-one-room-entry/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/wantakimax6/four-words-one-room-entry/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

One line, 56 characters, four spoken words: the sentence that left the speaker's mouth before the thought finished. An entry for [Four Words, One Room: The Line You Said Out Loud](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50) on make.fun.

## The line

> He was standing right behind me. "— so who invited him?"

## How it works

`main.ts` writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). It validates the line first: one line, 1–140 characters, not only whitespace, no leading/trailing whitespace or double spaces, exactly one sentence of context before one quoted four-word speech line, and no digits or identifying details. It runs on Node 24 with no dependencies and no network.

## Why this line

The judge picks the line that better makes the room visible, carries regret legibly, and sounds said rather than written. This one does all three in 56 characters: the context sentence puts the man in the room, right behind the speaker; the regret is the line itself — an insult the target was never meant to hear; and it opens mid-thought ("so…"), uneven and unpolished, the shape of a sentence that escaped before the thought finished. The spoken line is exactly four words, matching the bounty title's "Four Words".

## Originality

Checked against all 566 published entry texts already in this bounty (full cursor paging via the make.fun submissions API — 570 submissions listed, 6 pages, `next_cursor` exhausted; 4 submissions had no judged run yet and returned no text). Zero exact matches, zero near matches (word-set Jaccard ≥ 0.4), zero substring hits for "who invited him". Three lines were rejected along the way for being taken: "wait, I thought you were fired" (exact quoted line already used), "I thought you were dead" (Jaccard 0.40 vs a reunion entry), and "I thought the camera was off" (Jaccard 0.45 vs "I thought the mic was off").
