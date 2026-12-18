/**
 * Compress and convert retreat gallery images in-place to WebP.
 *
 * Usage:
 *   node scripts/compress_gallery.mjs [folder] [--max=1600] [--quality=80]
 */

import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(new URL('../astro-app/package.json', import.meta.url));
const sharp = require('sharp');

const DEFAULT_DIR = fileURLToPath(
  new URL('../astro-app/public/assets/forge-gallery', import.meta.url)
);
const DEFAULT_MAX_DIM = 1600;
const DEFAULT_QUALITY = 80;
const SUPPORTED_EXTS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
  '.tiff',
  '.tif',
  '.heic',
  '.heif',
]);

function parseArgs(argv) {
  let targetDir = DEFAULT_DIR;
  let maxDim = DEFAULT_MAX_DIM;
  let quality = DEFAULT_QUALITY;

  for (const arg of argv) {
    if (arg.startsWith('--max=')) {
      const value = Number(arg.slice('--max='.length));
      if (Number.isFinite(value) && value > 0) {
        maxDim = Math.round(value);
      }
    } else if (arg.startsWith('--quality=')) {
      const value = Number(arg.slice('--quality='.length));
      if (Number.isFinite(value) && value >= 1 && value <= 100) {
        quality = Math.round(value);
      }
    } else if (!arg.startsWith('-')) {
      targetDir = path.resolve(arg);
    }
  }

  return { targetDir, maxDim, quality };
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatSavings(before, after) {
  if (before === 0) return '0.0%';
  const pct = ((before - after) / before) * 100;
  return `${pct >= 0 ? '-' : '+'}${Math.abs(pct).toFixed(1)}%`;
}

async function compressFile(inputPath, maxDim, quality) {
  const dir = path.dirname(inputPath);
  const ext = path.extname(inputPath).toLowerCase();
  const stem = path.basename(inputPath, path.extname(inputPath));
  const outputPath = path.join(dir, `${stem}.webp`);
  const tempPath = path.join(dir, `${stem}.tmp.webp`);

  const beforeSize = fs.statSync(inputPath).size;
  const inputBuffer = fs.readFileSync(inputPath);
  const meta = await sharp(inputBuffer).metadata();
  const exceedsMaxDim =
    Math.max(meta.width ?? 0, meta.height ?? 0) > maxDim;

  try {
    await sharp(inputBuffer)
      .rotate()
      .resize({
        width: maxDim,
        height: maxDim,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality, effort: 5 })
      .toFile(tempPath);

    const afterSize = fs.statSync(tempPath).size;

    if (ext === '.webp' && afterSize >= beforeSize && !exceedsMaxDim) {
      fs.unlinkSync(tempPath);
      return {
        inputName: path.basename(inputPath),
        outputName: path.basename(outputPath),
        beforeSize,
        afterSize: beforeSize,
        skipped: true,
      };
    }

    if (fs.existsSync(outputPath)) {
      fs.unlinkSync(outputPath);
    }
    fs.renameSync(tempPath, outputPath);
    if (inputPath !== outputPath && fs.existsSync(inputPath)) {
      fs.unlinkSync(inputPath);
    }

    return {
      inputName: path.basename(inputPath),
      outputName: path.basename(outputPath),
      beforeSize,
      afterSize,
      skipped: false,
    };
  } catch (err) {
    if (fs.existsSync(tempPath)) {
      fs.unlinkSync(tempPath);
    }
    throw err;
  }
}

async function main() {
  const { targetDir, maxDim, quality } = parseArgs(process.argv.slice(2));

  if (!fs.existsSync(targetDir)) {
    console.log(`Gallery folder not found: ${targetDir}`);
    return;
  }

  const files = fs
    .readdirSync(targetDir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        !entry.name.endsWith('.tmp.webp') &&
        SUPPORTED_EXTS.has(path.extname(entry.name).toLowerCase())
    )
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  if (files.length === 0) {
    console.log(`No images found in ${targetDir}`);
    return;
  }

  console.log(
    `Compressing ${files.length} image(s) in ${targetDir} (max=${maxDim}px, quality=${quality})...`
  );

  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of files) {
    const inputPath = path.join(targetDir, file);
    const res = await compressFile(inputPath, maxDim, quality);
    totalBefore += res.beforeSize;
    totalAfter += res.afterSize;

    if (res.skipped) {
      console.log(`  [kept] ${res.inputName} (${formatBytes(res.beforeSize)} — already optimal)`);
    } else {
      console.log(
        `  ${res.inputName} -> ${res.outputName}: ${formatBytes(res.beforeSize)} -> ${formatBytes(res.afterSize)} (${formatSavings(res.beforeSize, res.afterSize)})`
      );
    }
  }

  console.log(
    `Done: ${formatBytes(totalBefore)} -> ${formatBytes(totalAfter)} (${formatSavings(totalBefore, totalAfter)})`
  );
}

main().catch((err) => {
  console.error('Error compressing gallery images:', err);
  process.exitCode = 1;
});
