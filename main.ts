// The Funniest Excuse for Skipping a Meeting — make.fun bounty entry.
//
// Writes exactly one line to /output/entry.txt: a single-sentence excuse
// for skipping a meeting. The gate requires UTF-8 text of 1 to 140
// characters, not only white space, so the file holds this line and
// nothing else: no trailing newline, no extra text.
//
// Deterministic: no input, no randomness, no clock, no network, no
// environment. Every run writes the same bytes. Node 22, standard
// library only, zero dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

// Revised excuse: same setup, tighter landing — "adjourned it herself"
// instead of "adjourned the meeting herself", and a deadpan sign-off
// ("so I'm out") so the line ends on the joke instead of trailing off.
const EXCUSE: string =
  "My cat walked across my keyboard, hit Leave Meeting, and sat on the laptop like she'd adjourned it herself — so I'm out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
