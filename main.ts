// grandma-01 — make.fun entry for "Explain Your Job to Grandma in One Line"
// Revision note: one sentence, kitchen-table image, word budget enforced below.
// Clarity pass: length, word count and sentence count are all checked
// before writing, mirroring the brief's three gates.
// (u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9).
//
// Node 22+, standard library only. Writes the judged line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), then
// reads it back and verifies it byte for byte.
// Deterministic: no network, no model call, no randomness.
//
// Revision: re-read the judge criteria and sharpened the judged
// line (see README "Why it wins" for what changed and why).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

const LINE =
  "Grandma, I'm in cybersecurity: I guard computers like you guard the good biscuits, checking every visitor and chasing off anyone pretending to be your grandson.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-${LIMIT} gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const words = text.split(/\s+/).length;
  if (words > 25) {
    throw new Error(`entry is ${words} words, over the 25-word brief`);
  }
  if ((text.match(/[.!?]/g) ?? []).length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== text) {
    throw new Error("read-back verification failed: entry.txt does not match");
  }
  console.log(`wrote ${text.length} characters to ${target}`);
  console.log(written);
}

// Read-back above is the last gate: entry.txt is byte-identical to LINE.
main();
