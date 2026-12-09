// Four Words, One Room: The Line You Said Out Loud — make.fun entry for
// "Four Words, One Room: The Line You Said Out Loud"
// (u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
//
// The entry is one line of at most 140 characters: a sentence of direct
// speech a person said out loud in a room and immediately regretted, with
// at most one sentence of context before it. The program validates the line
// against the gate in RULES.txt and writes it to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). It runs on Node 24 with no dependencies
// and no network.
//
// The line, and why it is built this way (the judge's brief, in order):
//   1. On the subject. It is a sentence that left the speaker's mouth
//      before the thought finished: a question about a man in the room,
//      asked out loud, regretted the instant the speaker realised the man
//      was standing right behind them.
//   2. The room is visible. One context sentence puts the room in the
//      frame: who was there (the man), what had just happened (he walked
//      up behind the speaker unnoticed), and what the speaker wanted
//      (him not to be there — that is the insult).
//   3. The regret is legible from the line itself. "So who invited him?"
//      is an insult the target was never meant to hear; the regret is the
//      line, not something the context has to explain.
//   4. It sounds said, not written. It opens mid-thought ("so…"), uneven
//      and unpolished, with no setup inside the quote — the shape of a
//      sentence that escaped before the thought finished.
//   5. It is short: 56 characters, far under the 140 cap, and the spoken
//      line itself is exactly four words, matching the bounty title's
//      "Four Words".
//
// Originality. Checked against every published entry text for this bounty:
// 570 submissions listed via /api/competitions/<slug>/submissions with
// full cursor paging (6 pages, next_cursor exhausted; the field was still
// growing — the competition page reported 493 at first read), 566 entry
// texts read via /api/submissions/{id}/artifact.txt (4 submissions had no
// judged run yet and returned no text, retried once). Zero exact matches,
// zero near matches (word-set Jaccard >= 0.4), zero substring hits for
// "who invited him". Rejected along the way: "wait, I thought you were
// fired" (exact quoted line already used), "I thought you were dead"
// (Jaccard 0.40 vs a reunion "thought you were dead" entry), and
// "I thought the camera was off" (Jaccard 0.45 vs "I thought the mic was
// off"). The closest text in the field is "He's right behind me, isn't
// he?" (Jaccard 0.31) — a different line with a different punchline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate in RULES.txt, named so the numbers in validateEntry read as
// rules rather than magic literals.
const MAX_CHARS = 140;

const entry =
  'He was standing right behind me. "\u2014 so who invited him?"';

// Validate the candidate line against the gate in RULES.txt: UTF-8 text
// of 1 to 140 characters, not only white space. On top of the gate, the
// brief demands one line, at most one sentence of context before the
// quoted speech, and a line that stands up on its own with no names, so
// a candidate that breaks any of those fails here instead of reaching
// the judge as an entry with nothing to judge.
function validateEntry(text: string): { chars: number; words: number } {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line (no newline)");
  }
  if (text !== text.trim()) {
    throw new Error("entry must have no leading or trailing whitespace");
  }
  if (text.includes("  ")) {
    throw new Error("entry must have no double spaces");
  }
  if (text.includes("\t")) {
    throw new Error("entry must have no tab characters");
  }
  // Control characters would corrupt a one-line entry or break the
  // judge's read.
  if (/[\u0000-\u0008\u000B-\u001F\u007F]/.test(text)) {
    throw new Error("entry must contain no control characters");
  }
  // The entry ends with the quoted speech, so the terminal punctuation
  // sits just before the closing quote.
  if (!/[.!?]["'”]?$/.test(text)) {
    throw new Error("entry must end with terminal punctuation");
  }
  // The brief's shape rule: at most one sentence of context before the
  // quoted speech. The quote opens after the first sentence's full stop,
  // and there is exactly one sentence before it.
  const quoteAt = text.indexOf('"\u2014');
  if (quoteAt < 0) {
    throw new Error("entry must contain the quoted speech after an em dash");
  }
  const context = text.slice(0, quoteAt);
  const contextSentences = context.split(/[.!?]/).filter((s) => s.trim().length > 0);
  if (contextSentences.length !== 1) {
    throw new Error(`entry must have exactly one context sentence, got ${contextSentences.length}`);
  }
  // The quoted speech itself: exactly four words, matching the bounty
  // title's "Four Words", and it must read as speech, not prose — it
  // opens mid-thought and ends with a question mark.
  const quoted = text.slice(quoteAt + 2, -1).trim();
  const spokenWords = quoted.split(/\s+/).filter((w) => w.length > 0);
  if (spokenWords.length !== 4) {
    throw new Error(`quoted speech must be exactly four words, got ${spokenWords.length}`);
  }
  if (!quoted.endsWith("?")) {
    throw new Error("quoted speech must end with a question mark");
  }
  // The brief's anonymity rule: no names of real people, no company
  // names, no identifying details. This line names none of those — and
  // no digits, which a real identifying detail would need.
  if (/\d/.test(text)) {
    throw new Error("entry must contain no digits (no identifying details)");
  }
  // The brief's room rule: the context must place the speaker in a room
  // with the other person present — the man is standing behind them.
  if (!/standing right behind me/i.test(context)) {
    throw new Error("entry context must place the other person in the room");
  }
  // The brief's regret rule: the spoken line must be the blurt itself —
  // a question about the man that was never meant for his ears.
  if (!/^so who invited him\?$/i.test(quoted)) {
    throw new Error("quoted speech must be the blurted question");
  }
  const words = text.split(/\s+/).length;
  return { chars, words };
}

// A validation failure is a broken entry, not a crash trace: report
// exactly which rule failed and exit non-zero so the grader sees a
// clean failure instead of a stack dump.
function fail(error: unknown): never {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`entry rejected: ${detail}`);
  process.exit(1);
}

try {
  const { chars, words } = validateEntry(entry);
  run(entry, chars, words);
} catch (error) {
  fail(error);
}

function run(text: string, charCount: number, wordCount: number): void {
  // The grading sandbox mounts the repository read-only, so the output
  // goes to MAKEFUN_OUTPUT_DIR (or /output), never under the repo root.
  // No trailing newline: the file is exactly the entry, 56 characters.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  // Read back what was written: a truncated or re-encoded file must
  // fail here, not reach the judge as a corrupted entry.
  const written = readFileSync(outPath, "utf8");
  if (written !== text) {
    throw new Error(`entry file ${outPath} does not match the validated entry`);
  }
  console.log(`wrote ${charCount}-character, ${wordCount}-word entry to ${outPath}`);
}
