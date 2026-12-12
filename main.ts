// Restart Required to Update: The Honest One-Line Popup
// make.fun round 9 entry #4. Exactly one line, in the popup's voice.
// Writes it to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after judging 18 candidates ruthlessly: the 'never' line was
// familiar. The champion names the full honest price — every tab, 45
// minutes — then reveals the payoff nobody wanted, as the last words.
const line =
  "Restart now: we'll close every tab, take 45 minutes, and return " +
  "with an AI button nobody asked for.";

const target = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), line + "\n", "utf8");
process.stdout.write(line + "\n");
