// The Alarm Clock's Funniest Excuse — make.fun entry.
// Writes one line, the excuse an alarm clock gives for letting its owner
// sleep in, to /output/entry.txt.
// Gate: UTF-8 text, 1-100 characters, not only whitespace. Node 22, stdlib only.
// The line is a fixed string on purpose: the joke is the entry, and a fixed
// string keeps all three runs byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "I didn't fail. I gave you a free trial of retirement.";

if (ENTRY.length < 1 || ENTRY.length > 100 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-100 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
