// Candidate lines considered (all original, printer first-person):
// 1. Pages 1-39 were flawless; page 40 was the only boarding pass, so my magenta cartridge, empty since March, picked it to finally confess.
// 2. In my defense, page 7 of your thesis smelled like a deadline, and my tray holds exactly six sheets of courage.
// 3. I could smell the 9 a.m. meeting on page 12, so I ate it and blinked orange until you opened me like a confession booth.
// 4. My cyan has been low since 2023, but page 2 of your contract was the first thing worth lying about.
// 5. You fed me a receipt, a label, and a sunset photo; page 3 of the eviction notice was where my rollers drew the line.
//
// Self-review: #2 is charming but "sheets of courage" is a person-joke, not
// machine behaviour. #3 has a good orange-light image but two metaphors
// compete. #4 is petty and specific yet the jam itself is only implied.
// #5 lists grievances well, though the punchline is a familiar idiom.
// #1 wins: flawless pages 1-39 prove it could print, page 40 is the one
// sheet that matters, and a magenta cartridge empty since March gives the
// machine a long-held secret — the excuse turns into a confession timed
// for maximum damage, which is exactly this printer's grudge.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised from an earlier draft ("...finally had something to protect"):
// "the only boarding pass" raises the stakes, and ending on "confess" puts
// the punchline in the last word instead of trailing off.
const LINE =
  "Pages 1-39 were flawless; page 40 was the only boarding pass, so my magenta cartridge, empty since March, picked it to finally confess.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line must be 1-160 characters, got ${line.length}`);
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("line must not contain control characters or newlines");
  }
  if (/https?:\/\/|www\./i.test(line)) {
    throw new Error("line must not contain a URL");
  }
  if (/@[A-Za-z0-9_]/.test(line)) {
    throw new Error("line must not contain an @handle");
  }
  const first = line.charAt(0);
  const last = line.charAt(line.length - 1);
  if (
    (first === '"' && last === '"') ||
    (first === "'" && last === "'") ||
    (first === "“" && last === "”")
  ) {
    throw new Error("line must not be wrapped in quotation marks");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`(${LINE.length} characters)`);
