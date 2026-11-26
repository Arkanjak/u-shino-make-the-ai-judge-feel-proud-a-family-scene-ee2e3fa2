import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

const firstLine =
  "Grandma still cuts my toast into triangles and calls it 'fancy restaurant style.'";
const secondLine =
  "I'm thirty-two, I tip her with the last bite, and she always acts surprised.";

const entry = `${firstLine}\n${secondLine}`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, entry, "utf8");
