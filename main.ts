import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line answering "Is all water the same?": ask the salmon —
// born in the river, killed by the sea. Both just water, only one murders.
// (A river fish dropped in the sea dehydrates: salt water pulls the water
// out of it. Same H2O, opposite fate — that is the whole joke.)
const line =
  "No \u2014 ask the salmon: born in the river, killed by the sea; both just water, only one of them murders.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-check gate: the line must be UTF-8 text of 1-199 characters,
// on a single line, not only whitespace. Refuse to write anything
// that would fail the gate.
const chars = [...line];
if (chars.length < 1 || chars.length > 199) {
  throw new Error(`gate: line is ${chars.length} chars, must be 1-199`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("gate: line must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("gate: line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");

// Print exactly what was written, so stdout and entry.txt can never drift.
console.log(readFileSync(`${outDir}/entry.txt`, "utf8"));
