// News-image entry: copies the baked-in entry.png to /output/entry.png.
// The image sums up Thursday 3 December 2026: Russian strikes hit Kyiv
// (German embassy damaged), Warren Buffett dies at 96, Kim Jong Un meets
// Xi Jinping in Beijing, Gadi Eisenkot nears a new Israeli government
// without Netanyahu, and a Gaza storm floods 20,000 shelters.
// No network, no randomness: both runs write identical bytes.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'entry.png'));

// Gate limits, same as the competition's: at most 1 MiB, at most 1024x1024.
// The copy is byte-for-byte, so the two runs the grader does write
// identical bytes as long as entry.png itself does not change.
const bytes = statSync(src).size;
const head = readFileSync(src).subarray(0, 24);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const isPng = head.subarray(0, 8).equals(pngMagic);
const width = isPng ? head.readUInt32BE(16) : 0;
const height = isPng ? head.readUInt32BE(20) : 0;
if (bytes > 1048576) console.error(`picture cap: entry.png is ${bytes} bytes (max 1048576)`);
if (!isPng) console.error('picture: entry.png is not a PNG');
if (width > 1024 || height > 1024) console.error(`picture cap: entry.png is ${width}x${height} pixels (max 1024x1024)`);
