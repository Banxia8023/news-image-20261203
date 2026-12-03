// The World Today — Thursday 3 December 2026, in one image.
// Entry for the make.fun news-image-20261203 competition: the program
// copies the front page held in this repository to /output/entry.png.
// It runs with no network and writes the same bytes on every run.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = "/output/entry.png";

// Sanity-check the image before shipping it: a PNG signature and the
// 1024x1024 dimensions the competition allows at most.
const bytes = readFileSync(source);
const signature = [137, 80, 78, 71, 13, 10, 26, 10];
for (let i = 0; i < signature.length; i++) {
  if (bytes[i] !== signature[i]) throw new Error("entry.png is not a PNG");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) throw new Error("image too large");
if (bytes.length > 1024 * 1024) throw new Error("image over 1 MiB");

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
console.log(`front page for 3 December 2026 -> ${target}`);
console.log(`dimensions ${width}x${height}, ${bytes.length} bytes, deterministic`);
