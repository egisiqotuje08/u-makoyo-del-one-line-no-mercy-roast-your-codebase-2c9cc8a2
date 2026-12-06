// One Line, No Mercy: Roast Your Codebase — entry writer.
// Writes one deterministic roast line to /output/entry.txt (no trailing newline).
// Mechanism: swallowed checkout errors returning fake "success" — 600 customers
// paid $49 each ($29,400) for orders the database has never heard of.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your checkout catches every error and returns 'success', so 600 customers paid $49 each for orders your database has never heard of.";

// Gate: UTF-8 text of 1 to 180 characters. This entry is 132 characters / 132 bytes.
if (ENTRY.length !== 132) {
  throw new Error(`entry length drifted: ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
