// The Funniest Excuse for Skipping a Meeting
// Writes exactly one line — the entry — to /output/entry.txt and nothing else.
//
// The line: a deadpan excuse built on a small true detail (a calendar that
// synced with mum's) and a collision nobody can argue with — being
// double-booked with your own christening. The joke lands in one clean line:
// sorry, can't make it, the calendar did it, and the clash is sacred.
// One line, no trailing newline: the gate counts every character, so the
// file holds exactly the entry and nothing after it.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry, I can't make it — my calendar synced with my mum's, and now I'm double-booked with my own christening.";

const outDir = "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output is a mount point in the grader sandbox; it already exists.
}

try {
  writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
} catch (err) {
  // Absolute /output write must not fail on a read-only working directory;
  // there is no relative fallback — the entry is only valid from /output.
  throw err;
}
