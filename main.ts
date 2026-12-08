// One Sentence to Grow AgentQuest — entry program.
//
// Writes a single growth idea, one sentence, to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR when set, otherwise /output), after checking
// it against the competition gate: 1 to 240 characters, one line, and not
// only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Mint a streak badge that climbs one rarity tier every 7 consecutive daily check-ins; miss a day and your streak resets to zero, so make today's check-in count toward your next mint before time runs out.";

const MAX_CHARS = 240;

function main(): void {
  const text = SENTENCE.trim();

  if (text.length === 0) {
    throw new Error("entry sentence is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry sentence is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry sentence must be a single line");
  }
  // The idea has to stay tied to the badge and the check-in loop: a pitch
  // that names neither cannot move badge mints or daily check-ins.
  if (!/badge/i.test(text) || !/check-in/i.test(text)) {
    throw new Error("entry sentence must name both the badge and the check-in");
  }
  // One sentence only: exactly one sentence-ending mark, at the very end.
  const enders = text.match(/[.!?]/g) ?? [];
  if (enders.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry sentence must be exactly one sentence");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} characters to ${outPath}`);
}

main();
