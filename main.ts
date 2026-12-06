// One Line, No Mercy: Roast Your Codebase — entry writer.
// Writes one deterministic roast line to /output/entry.txt (no trailing newline).
// Mechanism (REVISI gate GLM): swallowed checkout errors returning fake
// "success" — the catch block sold 600 people $49 tracking numbers ($29,400)
// for boxes nobody packed. Revision fixes the gate diagnosis: code-shown flaw
// instead of explained mechanism, unexpected verb "sold", image twist in the
// final beat, 132 -> 88 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "catch { return 'success' } sold 600 people $49 tracking numbers for boxes nobody packed.";

// Gate: UTF-8 text of 1 to 180 characters. This entry is 88 characters / 88 bytes.
if (ENTRY.length !== 88) {
  throw new Error(`entry length drifted: ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
