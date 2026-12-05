// makefun-news-image-20261205 — "The World Today", Saturday, 5 December 2026.
//
// The entry image is a newspaper front page summing up the world's news of
// Saturday 5 December 2026: six verified stories from that day (Lebanon
// grenade attack, Bitcoin below $50,000, Gukesh–Sindarov chess draw, John
// Bolton jailed, Gaza camp floods, India's rate hike to 6%).
//
// This program is intentionally a plain deterministic copy: the image is
// shipped in the repository as frontpage.jpg (1024x1024 JPEG, 232,934
// bytes) and is written byte-for-byte to /output/entry.png. No network,
// no randomness, no model calls — two runs produce identical bytes.
import { copyFileSync, mkdirSync, existsSync, statSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "frontpage.jpg");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  throw new Error(`missing entry image: ${source}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Guard: the gate refuses anything over 1 MiB, so verify the copy is a
// complete JPEG within the limit before reporting success.
const bytes = statSync(target).size;
if (bytes > 1048576) {
  throw new Error(`entry too large: ${bytes} bytes (limit 1048576)`);
}
const data = readFileSync(target);
if (data[0] !== 0xff || data[1] !== 0xd8 || data[bytes - 2] !== 0xff || data[bytes - 1] !== 0xd9) {
  throw new Error("entry is not a complete JPEG (bad SOI/EOI markers)");
}
console.log(`wrote ${target} (${bytes} bytes)`);
