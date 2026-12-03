import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Next week, Mercury enters your wallet: three coins moon, two rug, and you sell the wrong one first.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
const outFile = `${outDir}/entry.txt`;

const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 140) {
  throw new Error(`line is ${codePoints} code points, gate is 1-140`);
}
const words = LINE.split(/\s+/).filter(Boolean);
if (words.length < 1 || words.length > 20) {
  throw new Error(`line is ${words.length} words, brief allows at most 20`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is whitespace only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE.includes("—")) {
  throw new Error("line must not contain an em dash");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not have leading or trailing whitespace");
}
for (const ch of LINE) {
  if (ch.codePointAt(0) < 0x20 || ch.codePointAt(0) === 0x7f) {
    throw new Error("line must not contain control characters");
  }
}
if (!/^Next week,/.test(LINE)) {
  throw new Error("line must open as next week's horoscope");
}
if (!/wallet/.test(LINE)) {
  throw new Error("line must be a horoscope for a crypto wallet");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
const back = readFileSync(outFile, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: written file differs from the line");
}
if (!back.endsWith(".")) {
  throw new Error("line must end with a period");
}
console.log(`wrote ${codePoints} code points to ${outFile}`);
