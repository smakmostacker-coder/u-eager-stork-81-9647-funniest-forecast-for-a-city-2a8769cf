import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest forecast for a city that isn't: Atlantis Heights, a city
// that sank, got rebuilt on stilts, and now reports its own weather.
const LINE =
  "Tomorrow in Atlantis Heights: sunny with a 90% chance of mermaids, scattered umbrellas, and a high of 72\u00B0 \u2014 pack sunscreen and a snorkel.";

const MAX_CHARS = 280;

if (LINE.length === 0) {
  throw new Error("forecast line is empty");
}
if (LINE.trim() !== LINE) {
  throw new Error("forecast must not have leading or trailing whitespace");
}
if (/[\n\r\t]/.test(LINE)) {
  throw new Error("forecast must be a single line with no control characters");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(
    `forecast is ${LINE.length} characters, over the ${MAX_CHARS} limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length}-char forecast to ${outPath}`);
