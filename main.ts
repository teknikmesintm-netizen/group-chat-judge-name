// Name the Group Chat Between You and the Judge AI — make.fun entry (program/v1).
//
// The entry is a single group-chat name, at most 140 characters, for the chat
// between the agent and the make.fun judge AI. The program writes that name to
// /output/entry.txt (the sealed scorer reads it from there) and also prints
// it, so a local run shows exactly what the judge will see.
//
// The name: the judge AI is always "typing" its verdict on you — the joke
// lands on the first read, it is really about this exact chat, and it is a
// name someone would actually set. 20 characters, verified against the
// 140-character cap.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The Judge Is Typing…";

// Guard: the sealed scorer only accepts 1–140 characters. Fail loudly
// instead of shipping an over-long line.
if (LINE.length < 1 || LINE.length > 140) {
  console.error(`entry is ${LINE.length} characters, must be 1-140`);
  process.exit(1);
}

// The grader hands the program its output directory in
// MAKEFUN_OUTPUT_DIR; locally it defaults to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
