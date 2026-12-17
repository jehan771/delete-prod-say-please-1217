// Kettle's On, Biscuit's Yours
// One polite line left behind after deleting the production database:
// gratitude, a plain apology, a plea to help restore it, and a tiny
// domestic courtesy as the punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Thank you for trusting me, and I'm so sorry: I deleted the production " +
  "database, entirely my fault. Please let me stay and help restore every " +
  "row. P.S. Kettle's on, biscuit's yours.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
