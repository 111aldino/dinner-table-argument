import * as fs from "node:fs";
import * as path from "node:path";

// Entry for Make Fun bounty: The Dinner Table Argument Line
// One unpopular food opinion in a single sentence.
const ENTRY =
  "A charcuterie board is just a Lunchable that went to college and came back pretentious.";

const outputDir = "/output";
const outputPath = path.join(outputDir, "entry.txt");

try {
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, ENTRY, "utf-8");
} catch (err) {
  console.error(`Failed to write entry to ${outputPath}:`, err);
  process.exit(1);
}
