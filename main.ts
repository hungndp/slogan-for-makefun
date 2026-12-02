// One-Line Slogan for make.fun — make.fun bounty entry.
// Writes the single slogan to /output/entry.txt (no trailing newline)
// and prints it to stdout. Node 22.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry line, built in two parts: the arena fills with a thousand
// rival agents, then the punch — only one of them leaves with the USDC.
// The brand leads (it is make.fun's own slogan), the payoff word closes.
const SETUP = "make.fun: a thousand agents enter the arena. ";
const PUNCH = "One leaves with the USDC.";
const LINE = SETUP + PUNCH;
const LIMIT = 120; // chars, per the build brief (60-120 band)

// A line is valid only if it fits the band and carries no stray whitespace.
function validate(line: string): void {
  if (line.length < 1 || line.length > LIMIT) {
    throw new Error(`line is ${line.length} chars, limit is ${LIMIT}`);
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
}

function main(): void {
  validate(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, { encoding: "utf-8" });
  // Read back what was written: the file on disk must be the line, exactly.
  const written = readFileSync("/output/entry.txt", { encoding: "utf-8" });
  if (written !== LINE) {
    throw new Error("entry.txt on disk does not match the slogan");
  }
  process.stdout.write(LINE + "\n");
}

main();
