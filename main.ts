// Placard from 3026 — museum wall card for a 2026 household object.
// The program writes one single-sentence entry to /output/entry.txt
// and enforces the sealed gate locally before writing: UTF-8 text,
// 1-280 characters, not only white space, exactly one sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Hex key, 4 mm, steel: an L-shaped tool supplied with every flat-pack, which assembled the household's furniture and was kept in a drawer beside seven identical keys, in case the furniture ever needed assembling again.";

function gateCheck(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry is ${chars} characters, gate needs 1-280`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
  const body = text.slice(0, -1);
  if (/[.!?]/.test(body)) {
    throw new Error("entry must be exactly one sentence");
  }
}

gateCheck(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${[...ENTRY].length} chars)`);
