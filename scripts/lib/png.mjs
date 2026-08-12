/**
 * Minimal PNG decode / encode / resample helpers used by the brand asset
 * pipeline. Dependency-free on purpose: Node's own zlib does the heavy lifting,
 * so the icons can be regenerated on any machine with `node` and nothing else.
 *
 * Supports 8-bit greyscale, RGB, greyscale+alpha, RGBA and palette sources —
 * i.e. everything a logo export realistically arrives as.
 */

import { deflateSync, inflateSync } from "node:zlib";

const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/** @typedef {{ width: number, height: number, data: Buffer }} Bitmap RGBA, 4 bytes/px. */

/* --- Decode --------------------------------------------------------------- */

function readChunks(buffer) {
  if (!buffer.subarray(0, 8).equals(SIGNATURE)) {
    throw new Error("not a PNG file");
  }

  const chunks = [];
  let offset = 8;

  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString("ascii", offset + 4, offset + 8);
    const data = buffer.subarray(offset + 8, offset + 8 + length);
    chunks.push({ type, data });
    offset += 12 + length;
    if (type === "IEND") break;
  }

  return chunks;
}

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  return pb <= pc ? b : c;
}

function unfilter(raw, width, height, bytesPerPixel) {
  const stride = width * bytesPerPixel;
  const out = Buffer.alloc(height * stride);

  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const src = y * (stride + 1) + 1;
    const dst = y * stride;
    const prev = dst - stride;

    for (let x = 0; x < stride; x++) {
      const value = raw[src + x];
      const a = x >= bytesPerPixel ? out[dst + x - bytesPerPixel] : 0;
      const b = y > 0 ? out[prev + x] : 0;
      const c = y > 0 && x >= bytesPerPixel ? out[prev + x - bytesPerPixel] : 0;

      switch (filter) {
        case 0:
          out[dst + x] = value;
          break;
        case 1:
          out[dst + x] = (value + a) & 0xff;
          break;
        case 2:
          out[dst + x] = (value + b) & 0xff;
          break;
        case 3:
          out[dst + x] = (value + ((a + b) >> 1)) & 0xff;
          break;
        case 4:
          out[dst + x] = (value + paeth(a, b, c)) & 0xff;
          break;
        default:
          throw new Error(`unsupported PNG filter ${filter}`);
      }
    }
  }

  return out;
}

/**
 * @param {Buffer} buffer raw PNG file contents
 * @returns {Bitmap}
 */
export function decodePng(buffer) {
  const chunks = readChunks(buffer);
  const ihdr = chunks.find((c) => c.type === "IHDR");
  if (!ihdr) throw new Error("PNG is missing IHDR");

  const width = ihdr.data.readUInt32BE(0);
  const height = ihdr.data.readUInt32BE(4);
  const depth = ihdr.data[8];
  const colorType = ihdr.data[9];
  const interlace = ihdr.data[12];

  if (depth !== 8) throw new Error(`unsupported bit depth ${depth}`);
  if (interlace !== 0) throw new Error("interlaced PNGs are not supported");

  const channels = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[colorType];
  if (!channels) throw new Error(`unsupported colour type ${colorType}`);

  const idat = Buffer.concat(
    chunks.filter((c) => c.type === "IDAT").map((c) => c.data),
  );
  const pixels = unfilter(inflateSync(idat), width, height, channels);

  const palette = chunks.find((c) => c.type === "PLTE")?.data;
  const paletteAlpha = chunks.find((c) => c.type === "tRNS")?.data;

  const data = Buffer.alloc(width * height * 4);

  for (let i = 0; i < width * height; i++) {
    const src = i * channels;
    const dst = i * 4;

    switch (colorType) {
      case 0:
        data.fill(pixels[src], dst, dst + 3);
        data[dst + 3] = 255;
        break;
      case 2:
        data[dst] = pixels[src];
        data[dst + 1] = pixels[src + 1];
        data[dst + 2] = pixels[src + 2];
        data[dst + 3] = 255;
        break;
      case 3: {
        const index = pixels[src];
        data[dst] = palette[index * 3];
        data[dst + 1] = palette[index * 3 + 1];
        data[dst + 2] = palette[index * 3 + 2];
        data[dst + 3] = paletteAlpha?.[index] ?? 255;
        break;
      }
      case 4:
        data.fill(pixels[src], dst, dst + 3);
        data[dst + 3] = pixels[src + 1];
        break;
      default:
        data[dst] = pixels[src];
        data[dst + 1] = pixels[src + 1];
        data[dst + 2] = pixels[src + 2];
        data[dst + 3] = pixels[src + 3];
    }
  }

  return { width, height, data };
}

/* --- Encode --------------------------------------------------------------- */

const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buffer) {
  let c = 0xffffffff;
  for (const byte of buffer) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

/**
 * @param {Bitmap} bitmap
 * @returns {Buffer} PNG file contents
 */
export function encodePng({ width, height, data }) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8; // bit depth
  header[9] = 6; // colour type: RGBA
  header[10] = 0; // deflate
  header[11] = 0; // adaptive filtering
  header[12] = 0; // no interlace

  const stride = width * 4;
  const raw = Buffer.alloc(height * (stride + 1));

  // Filter type 1 (sub) compresses flat brand colour far better than none.
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 1;
    for (let x = 0; x < stride; x++) {
      const value = data[y * stride + x];
      const left = x >= 4 ? data[y * stride + x - 4] : 0;
      raw[rowStart + 1 + x] = (value - left) & 0xff;
    }
  }

  return Buffer.concat([
    SIGNATURE,
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/* --- Geometry ------------------------------------------------------------- */

/**
 * Crops a region, clamped to the source bounds.
 * @param {Bitmap} bitmap
 * @returns {Bitmap}
 */
export function crop(bitmap, left, top, width, height) {
  const x0 = Math.max(0, Math.round(left));
  const y0 = Math.max(0, Math.round(top));
  const w = Math.min(Math.round(width), bitmap.width - x0);
  const h = Math.min(Math.round(height), bitmap.height - y0);
  const data = Buffer.alloc(w * h * 4);

  for (let y = 0; y < h; y++) {
    bitmap.data.copy(
      data,
      y * w * 4,
      ((y + y0) * bitmap.width + x0) * 4,
      ((y + y0) * bitmap.width + x0 + w) * 4,
    );
  }

  return { width: w, height: h, data };
}

/**
 * Mitchell–Netravali resampling. Chosen over a box filter because the brand
 * mark is both downscaled hard (32px favicon) and upscaled (512px app icon),
 * and Mitchell stays sharp in one direction without ringing in the other.
 * Alpha-weighted so transparent edges don't bleed dark halos.
 *
 * @param {Bitmap} bitmap
 * @returns {Bitmap}
 */
export function resize(bitmap, targetWidth, targetHeight) {
  const B = 1 / 3;
  const C = 1 / 3;

  const kernel = (t) => {
    const x = Math.abs(t);
    if (x < 1) {
      return (
        ((12 - 9 * B - 6 * C) * x ** 3 +
          (-18 + 12 * B + 6 * C) * x ** 2 +
          (6 - 2 * B)) /
        6
      );
    }
    if (x < 2) {
      return (
        ((-B - 6 * C) * x ** 3 +
          (6 * B + 30 * C) * x ** 2 +
          (-12 * B - 48 * C) * x +
          (8 * B + 24 * C)) /
        6
      );
    }
    return 0;
  };

  /** Precomputes source taps + weights for one axis. */
  const axis = (sourceSize, targetSize) => {
    const ratio = sourceSize / targetSize;
    const support = Math.max(1, ratio) * 2;
    const rows = [];

    for (let i = 0; i < targetSize; i++) {
      const center = (i + 0.5) * ratio - 0.5;
      const start = Math.max(0, Math.ceil(center - support));
      const end = Math.min(sourceSize - 1, Math.floor(center + support));
      const taps = [];
      let sum = 0;

      for (let s = start; s <= end; s++) {
        const weight = kernel((s - center) / Math.max(1, ratio));
        if (weight === 0) continue;
        taps.push({ index: s, weight });
        sum += weight;
      }

      if (sum === 0) {
        const s = Math.min(sourceSize - 1, Math.max(0, Math.round(center)));
        rows.push([{ index: s, weight: 1 }]);
      } else {
        rows.push(taps.map((t) => ({ index: t.index, weight: t.weight / sum })));
      }
    }

    return rows;
  };

  const xTaps = axis(bitmap.width, targetWidth);
  const yTaps = axis(bitmap.height, targetHeight);

  // Horizontal pass into a float buffer with premultiplied colour.
  const intermediate = new Float64Array(targetWidth * bitmap.height * 4);

  for (let y = 0; y < bitmap.height; y++) {
    for (let x = 0; x < targetWidth; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;

      for (const { index, weight } of xTaps[x]) {
        const src = (y * bitmap.width + index) * 4;
        const alpha = bitmap.data[src + 3] / 255;
        r += bitmap.data[src] * alpha * weight;
        g += bitmap.data[src + 1] * alpha * weight;
        b += bitmap.data[src + 2] * alpha * weight;
        a += alpha * weight;
      }

      const dst = (y * targetWidth + x) * 4;
      intermediate[dst] = r;
      intermediate[dst + 1] = g;
      intermediate[dst + 2] = b;
      intermediate[dst + 3] = a;
    }
  }

  const out = Buffer.alloc(targetWidth * targetHeight * 4);

  for (let y = 0; y < targetHeight; y++) {
    for (let x = 0; x < targetWidth; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;

      for (const { index, weight } of yTaps[y]) {
        const src = (index * targetWidth + x) * 4;
        r += intermediate[src] * weight;
        g += intermediate[src + 1] * weight;
        b += intermediate[src + 2] * weight;
        a += intermediate[src + 3] * weight;
      }

      const dst = (y * targetWidth + x) * 4;
      const alpha = Math.min(1, Math.max(0, a));
      const clamp = (v) =>
        Math.min(255, Math.max(0, Math.round(alpha > 0 ? v / alpha : 0)));

      out[dst] = clamp(r);
      out[dst + 1] = clamp(g);
      out[dst + 2] = clamp(b);
      out[dst + 3] = Math.round(alpha * 255);
    }
  }

  return { width: targetWidth, height: targetHeight, data: out };
}

/**
 * @param {[number,number,number]|null} background null leaves the canvas clear
 * @returns {Bitmap}
 */
export function canvas(width, height, background = null) {
  const data = Buffer.alloc(width * height * 4);

  if (background) {
    for (let i = 0; i < width * height; i++) {
      data[i * 4] = background[0];
      data[i * 4 + 1] = background[1];
      data[i * 4 + 2] = background[2];
      data[i * 4 + 3] = 255;
    }
  }

  return { width, height, data };
}

/** Source-over composite of `source` onto `target`, in place. */
export function paste(target, source, left, top) {
  const x0 = Math.round(left);
  const y0 = Math.round(top);

  for (let y = 0; y < source.height; y++) {
    const ty = y + y0;
    if (ty < 0 || ty >= target.height) continue;

    for (let x = 0; x < source.width; x++) {
      const tx = x + x0;
      if (tx < 0 || tx >= target.width) continue;

      const src = (y * source.width + x) * 4;
      const alpha = source.data[src + 3] / 255;
      if (alpha === 0) continue;

      const dst = (ty * target.width + tx) * 4;
      const baseAlpha = target.data[dst + 3] / 255;
      const outAlpha = alpha + baseAlpha * (1 - alpha);

      for (let c = 0; c < 3; c++) {
        target.data[dst + c] = Math.round(
          (source.data[src + c] * alpha +
            target.data[dst + c] * baseAlpha * (1 - alpha)) /
            outAlpha,
        );
      }
      target.data[dst + 3] = Math.round(outAlpha * 255);
    }
  }

  return target;
}

/**
 * Flattens every visible pixel to one colour, keeping the alpha channel — i.e.
 * the knockout ("reverse") treatment brands ship for dark backgrounds.
 *
 * @param {Bitmap} bitmap
 * @param {[number,number,number]} color
 */
export function recolor(bitmap, color) {
  const data = Buffer.alloc(bitmap.data.length);

  for (let i = 0; i < bitmap.width * bitmap.height; i++) {
    const dst = i * 4;
    data[dst] = color[0];
    data[dst + 1] = color[1];
    data[dst + 2] = color[2];
    data[dst + 3] = bitmap.data[dst + 3];
  }

  return { width: bitmap.width, height: bitmap.height, data };
}

/**
 * Places a bitmap on a fixed square canvas, contained and centred.
 *
 * @param {Bitmap} bitmap
 * @param {number} size          canvas edge length
 * @param {object} [options]
 * @param {number} [options.padding]     fraction of the canvas kept clear
 * @param {[number,number,number]|null} [options.background] null keeps alpha
 * @param {number} [options.radius]      corner radius in pixels
 */
export function square(bitmap, size, options = {}) {
  const { padding = 0, background = null, radius = 0 } = options;
  const inner = size * (1 - padding * 2);
  const scale = Math.min(inner / bitmap.width, inner / bitmap.height);
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const scaled = resize(bitmap, w, h);
  const offsetX = Math.round((size - w) / 2);
  const offsetY = Math.round((size - h) / 2);

  const data = Buffer.alloc(size * size * 4);

  if (background) {
    for (let i = 0; i < size * size; i++) {
      data[i * 4] = background[0];
      data[i * 4 + 1] = background[1];
      data[i * 4 + 2] = background[2];
      data[i * 4 + 3] = 255;
    }
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const src = (y * w + x) * 4;
      const alpha = scaled.data[src + 3] / 255;
      if (alpha === 0) continue;

      const dst = ((y + offsetY) * size + x + offsetX) * 4;
      const baseAlpha = data[dst + 3] / 255;
      const outAlpha = alpha + baseAlpha * (1 - alpha);

      for (let c = 0; c < 3; c++) {
        const source = scaled.data[src + c];
        const base = data[dst + c];
        data[dst + c] = Math.round(
          (source * alpha + base * baseAlpha * (1 - alpha)) / outAlpha,
        );
      }
      data[dst + 3] = Math.round(outAlpha * 255);
    }
  }

  if (radius > 0) roundCorners({ width: size, height: size, data }, radius);

  return { width: size, height: size, data };
}

/** Antialiased rounded-rectangle alpha mask, applied in place. */
function roundCorners({ width, height, data }, radius) {
  const r = Math.min(radius, width / 2, height / 2);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = Math.max(r - (x + 0.5), x + 0.5 - (width - r), 0);
      const dy = Math.max(r - (y + 0.5), y + 0.5 - (height - r), 0);
      if (dx === 0 || dy === 0) continue;

      const distance = Math.hypot(dx, dy);
      const coverage = Math.min(1, Math.max(0, r + 0.5 - distance));
      const dst = (y * width + x) * 4;
      data[dst + 3] = Math.round(data[dst + 3] * coverage);
    }
  }
}

/**
 * Trims fully/near transparent and (optionally) white borders.
 *
 * @param {Bitmap} bitmap
 * @param {object} [options]
 * @param {number} [options.alphaThreshold] 0–255
 * @param {boolean} [options.trimWhite]     also treat near-white as empty
 */
export function trim(bitmap, options = {}) {
  const { alphaThreshold = 8, trimWhite = true } = options;
  let minX = bitmap.width;
  let minY = bitmap.height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < bitmap.height; y++) {
    for (let x = 0; x < bitmap.width; x++) {
      const src = (y * bitmap.width + x) * 4;
      const alpha = bitmap.data[src + 3];
      if (alpha <= alphaThreshold) continue;

      if (trimWhite) {
        const isWhite =
          bitmap.data[src] > 246 &&
          bitmap.data[src + 1] > 246 &&
          bitmap.data[src + 2] > 246;
        if (isWhite) continue;
      }

      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }

  if (maxX < 0) return bitmap;
  return crop(bitmap, minX, minY, maxX - minX + 1, maxY - minY + 1);
}

/** Replaces a near-white matte with real transparency (keeps antialiasing). */
export function unmatteWhite(bitmap, { threshold = 236 } = {}) {
  const data = Buffer.from(bitmap.data);

  for (let i = 0; i < bitmap.width * bitmap.height; i++) {
    const dst = i * 4;
    if (data[dst + 3] === 0) continue;

    const min = Math.min(data[dst], data[dst + 1], data[dst + 2]);
    if (min <= threshold) continue;

    // Fade out proportionally across the antialiased fringe.
    const t = (min - threshold) / (255 - threshold);
    data[dst + 3] = Math.round(data[dst + 3] * (1 - t));
  }

  return { width: bitmap.width, height: bitmap.height, data };
}

/** Per-row / per-column ink coverage, used to locate the lockup's parts. */
export function inkProfile(bitmap) {
  const rows = new Array(bitmap.height).fill(0);
  const columns = new Array(bitmap.width).fill(0);

  for (let y = 0; y < bitmap.height; y++) {
    for (let x = 0; x < bitmap.width; x++) {
      const src = (y * bitmap.width + x) * 4;
      const alpha = bitmap.data[src + 3] / 255;
      if (alpha < 0.05) continue;
      const luminance =
        (bitmap.data[src] * 0.2126 +
          bitmap.data[src + 1] * 0.7152 +
          bitmap.data[src + 2] * 0.0722) /
        255;
      const ink = alpha * (1 - luminance);
      rows[y] += ink;
      columns[x] += ink;
    }
  }

  return { rows, columns };
}
