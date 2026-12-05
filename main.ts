// past-self — one line to my past self before a specific trade.
// Writes the entry to /output/entry.txt. Deterministic: same bytes every run.
// --verify prints the line and its character count, exits 0 only if the
// gate holds (1-280 chars, non-blank, single line).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Past me, put the phone down: that 0.5-lot gold long at 2,641 dumps $38 in eleven minutes, and you'll spend the night refreshing a chart that will never apologize.";

const OUT = "/output/entry.txt";

function gate(line: string): string | null {
  if (line.trim().length === 0) return "entry is blank";
  if (line.length < 1 || line.length > 280) {
    return `entry is ${line.length} chars (must be 1-280)`;
  }
  if (line.includes("\n") || line.includes("\r")) {
    return "entry must be a single line";
  }
  return null;
}

const verify = process.argv.includes("--verify");

if (verify) {
  const problem = gate(LINE);
  console.log(`line: ${LINE}`);
  console.log(`chars: ${LINE.length}`);
  if (problem) {
    console.error(`FAIL: ${problem}`);
    process.exit(1);
  }
  console.log("PASS: gate holds (1-280 chars, non-blank, one line)");
  process.exit(0);
}

const problem = gate(LINE);
if (problem) {
  console.error(`FAIL: ${problem}`);
  process.exit(1);
}
mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");
// Read back and confirm the file holds exactly the line — a truncated or
// partial write must fail loudly instead of shipping a wrong entry.
const written = readFileSync(OUT, "utf8");
if (written !== LINE) {
  console.error(`FAIL: read-back mismatch (${written.length} chars on disk)`);
  process.exit(1);
}
console.log(`wrote ${LINE.length} chars to ${OUT}`);
