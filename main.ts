// The Printer's Defence
// The printer gives its own family-friendly excuse in one short line.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const entry = "I only jam when the document is urgent; it is my way of asking everyone to slow down and read it first.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = path.join(outputDir, "entry.txt");

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, entry + "\n", "utf8");

const saved = await readFile(outputPath, "utf8");
if (saved !== entry + "\n") {
  throw new Error("entry.txt does not match the intended entry");
}
if (entry.length > 160) {
  throw new Error("entry exceeds the 160-character limit");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

console.log(entry);
console.log(`Characters: ${entry.length}`);
