import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Three cheap ingredients: cabbage, butter, lemon.
// The trick is the dry, ripping-hot char before the brown-butter baste.
const line =
  "Char cabbage wedges in a dry, ripping-hot pan until black-edged and silky, then baste in nutty brown butter with lemon: smoky, sweet, steakhouse-rich.";

if (line.length > 160) throw new Error(`line too long: ${line.length}`);

const out = "/output/entry.txt";
try {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, line, "utf8");
} catch {
  writeFileSync("entry.txt", line, "utf8");
}
console.log(line);
