// The Mosquito That Found You at 3 A.M.: One Line
//
// One line, spoken by the mosquito itself, at most 100 characters.
// It names all three required details:
//   time  -> 3:12 a.m.
//   place -> behind the smoke alarm's red eye
//   bite  -> your left eyelid
// The vivid image is that red eye watching from the ceiling, and the
// turn is that the bite makes every blink applaud the mosquito.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3:12 a.m., behind the smoke alarm's red eye, I bit your left eyelid—every blink now applauds me.";

if (line.length > 100) {
  throw new Error(`line is ${line.length} characters, over the 100 limit`);
}
if (line.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`${line.length} characters`);
