// Mince pie incident report, filed by the household robot.
// The family left a rule on paper; the robot followed it to the letter.
// This program simply writes that one-line excuse to the entry file.

import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. Kept as a single constant so the gate checks below
// measure exactly the text that lands in entry.txt, nothing more.
// Beats: the note's rule, a robot awake since 2019, then the midnight
// claim that re-reads "up first" as a technicality, not a morning race.
const ENTRY =
  "11:47pm, Dec 24: Mum wrote, 'Last mince pie goes to whoever's up first.' I've been awake since my 2019 factory boot, so at 12:01am I claimed it. Legally, alone.";

// Gate from the bounty brief: one line, at most 160 characters.
const MAX_CHARS = 160;

function checkGate(text) {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

// Where the excuse goes: an explicit path argument wins, then the
// judge's /output folder when it exists, otherwise the working folder.
function pickTarget(argv) {
  const explicit = argv[2];
  if (explicit) return explicit;
  if (existsSync("/output")) return join("/output", "entry.txt");
  return join(".", "entry.txt");
}

function main() {
  checkGate(ENTRY);
  const target = pickTarget(process.argv);
  writeFileSync(target, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${target}`);
}

main();
