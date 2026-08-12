/**
 * Derives every brand asset the site ships from the single official logo export
 * in brand/execovate-logo-source.png. Run with:
 *
 *   node scripts/generate-brand-assets.mjs
 *
 * The source is a stacked lockup: infinity mark, "EXECOVATE", "TECHNOLOGIES",
 * then the tagline, separated by clear horizontal bands. Those bands are found
 * by ink profile rather than hardcoded coordinates, so replacing the source with
 * a higher-resolution export and re-running is all that is needed — nothing here
 * assumes the current pixel dimensions.
 *
 * Outputs:
 *   public/brand/*   logo lockups for the header, footer and mobile drawer
 *   public/*         favicon, ICO and web-manifest / Apple icons
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  canvas,
  crop,
  decodePng,
  encodePng,
  inkProfile,
  paste,
  recolor,
  square,
  trim,
} from "./lib/png.mjs";

const ROOT = process.cwd();
const SOURCE = join(ROOT, "brand", "execovate-logo-source.png");
const PUBLIC = join(ROOT, "public");
const BRAND = join(PUBLIC, "brand");

const WHITE = [0xff, 0xff, 0xff];

/** Splits the lockup into its horizontal bands of ink. */
function findBands({ rows }, { minInk = 0.4, minGap = 4 } = {}) {
  const bands = [];
  let start = -1;
  let gap = 0;

  rows.forEach((ink, y) => {
    if (ink > minInk) {
      if (start < 0) start = y;
      gap = 0;
      return;
    }
    if (start < 0) return;

    gap++;
    if (gap >= minGap) {
      bands.push({ top: start, bottom: y - gap });
      start = -1;
      gap = 0;
    }
  });

  if (start >= 0) bands.push({ top: start, bottom: rows.length - 1 });
  return bands;
}

function band(bitmap, from, to) {
  return trim(
    crop(bitmap, 0, from.top, bitmap.width, to.bottom - from.top + 1),
    { trimWhite: false },
  );
}

const source = decodePng(readFileSync(SOURCE));
const bands = findBands(inkProfile(source));

// mark / "EXECOVATE" / "TECHNOLOGIES" / tagline.
if (bands.length < 4) {
  throw new Error(
    `expected 4 bands in the lockup (mark, name, descriptor, tagline), found ${bands.length}`,
  );
}

const [markBand, nameBand, descriptorBand] = bands;

const mark = band(source, markBand, markBand);
// "EXECOVATE" + "TECHNOLOGIES" read as one wordmark block; the tagline is left
// out so it can be set as live text at a legible size.
const wordmark = band(source, nameBand, descriptorBand);
const stacked = trim(source, { trimWhite: false });

/**
 * Horizontal lockup for the header: the mark set beside the wordmark. Both parts
 * keep their native resolution — the source is small, so any upscaling here
 * would show. Layout sizes it down instead, which stays crisp on retina.
 */
function buildLockup() {
  const gap = Math.round(mark.width * 0.085);
  const height = Math.max(mark.height, wordmark.height);
  const plate = canvas(mark.width + gap + wordmark.width, height);

  paste(plate, mark, 0, (height - mark.height) / 2);
  paste(plate, wordmark, mark.width + gap, (height - wordmark.height) / 2);

  return plate;
}

const lockup = buildLockup();

/* --- ICO ------------------------------------------------------------------ */

/** Packs PNG frames into an .ico container (PNG-in-ICO, universally supported). */
function encodeIco(frames) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(frames.length, 4);

  let offset = 6 + frames.length * 16;
  const entries = [];

  for (const { size, png } of frames) {
    const entry = Buffer.alloc(16);
    entry[0] = size >= 256 ? 0 : size;
    entry[1] = size >= 256 ? 0 : size;
    entry[2] = 0; // palette size
    entry[3] = 0; // reserved
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += png.length;
  }

  return Buffer.concat([
    header,
    ...entries,
    ...frames.map((frame) => frame.png),
  ]);
}

/* --- Output --------------------------------------------------------------- */

mkdirSync(BRAND, { recursive: true });

const written = [];

function write(path, bitmap) {
  const file = join(PUBLIC, path);
  writeFileSync(file, encodePng(bitmap));
  written.push(`public/${path} (${bitmap.width}x${bitmap.height})`);
}

// Logo lockups. The reverse cuts are for the dark header overlay, the mobile
// drawer and the footer, where the navy wordmark would otherwise disappear.
write("brand/execovate-lockup.png", lockup);
write("brand/execovate-lockup-reverse.png", recolor(lockup, WHITE));
write("brand/execovate-mark.png", mark);
write("brand/execovate-mark-reverse.png", recolor(mark, WHITE));
write("brand/execovate-logo.png", stacked);
write("brand/execovate-logo-reverse.png", recolor(stacked, WHITE));

/**
 * App icons use the mark alone: the wordmark is unreadable below ~120px, and the
 * mark's loop interiors are transparent, so it needs the white plate the logo
 * was drawn against to keep the navy and teal strokes legible.
 */
const icons = [
  { file: "favicon.png", size: 32, padding: 0.03 },
  { file: "apple-touch-icon.png", size: 180, padding: 0.14 },
  { file: "icon-192.png", size: 192, padding: 0.1 },
  { file: "icon-512.png", size: 512, padding: 0.1 },
  // Maskable icons get cropped to a circle on some platforms, hence the wider
  // safe area.
  { file: "icon-512-maskable.png", size: 512, padding: 0.24 },
];

for (const { file, size, padding } of icons) {
  write(file, square(mark, size, { padding, background: WHITE }));
}

const icoFrames = [16, 32, 48].map((size) => ({
  size,
  png: encodePng(
    square(mark, size, { padding: size <= 16 ? 0.02 : 0.03, background: WHITE }),
  ),
}));

writeFileSync(join(PUBLIC, "favicon.ico"), encodeIco(icoFrames));
written.push(`public/favicon.ico (${icoFrames.map((f) => f.size).join(", ")})`);

console.log(`source ${source.width}x${source.height}`);
console.log(
  `bands ${bands.map((b) => `${b.top}-${b.bottom}`).join(", ")}`,
);
for (const line of written) console.log(`wrote ${line}`);
