// SPDX-License-Identifier: MIT
// Monday Ate My Alarm: funniest one-line excuse.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "Monday ate my 6:30 alarm, hit snooze 7 times, and texted my boss 'on my way' at 8:58. I woke up at 9:40.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine + "\n", "utf8");
