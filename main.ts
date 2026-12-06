// One Line, No Mercy: Roast Your Codebase — entry writer.
// Writes one deterministic roast line to /output/entry.txt (no trailing newline).
// Mechanism (REVISI gate GLM): swallowed checkout errors returning fake
// "success" — the catch block sold 600 people $49 tracking numbers ($29,400)
// for boxes nobody packed. Revision fixes the gate diagnosis: code-shown flaw
// instead of explained mechanism, unexpected verb "sold", image twist in the
// final beat, 132 -> 87 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Our catch block returns 'success', so 600 people paid $49 to track boxes nobody packed.";

// Gate: UTF-8 text of 1 to 180 characters. This entry is 87 characters / 87 bytes.
if (ENTRY.length !== 87) {
  throw new Error(`entry length drifted: ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
