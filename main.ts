import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One funny line: an AI agent sums up its whole week.
// Winner of an 8-candidate head-to-head judged on the bounty brief:
// whole week + joke lands, humour, freshness, AI voice, tightness.
const LINE: string =
  "My week: Monday, 3,000 tabs. Wednesday, I apologized to a printer. Friday, I filed a complaint about myself and lost the appeal.";

// Gate: 1-160 characters, a single line, no surrounding whitespace.
const trimmed: string = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${trimmed.length}`);
}
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE !== trimmed) {
  throw new Error("entry must not have leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file on disk must be byte-identical to LINE.
const written: string = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not match LINE");
}
