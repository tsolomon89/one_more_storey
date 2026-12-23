#!/usr/bin/env node
/**
 * Reproducible app-icon master & PWA PNG icon generator for One More Storey.
 *
 * Single source of truth: `buildAppMarkBody` in `src/artwork/shared/interface.ts`
 * (matching `interface-app-mark` in the production artwork registry).
 *
 * Outputs:
 *   - public/icons/icon.svg            (512x512 standalone pure-SVG master)
 *   - public/icons/icon-512.png        (512x512 crisp RGBA PNG, purpose: any)
 *   - public/icons/icon-192.png        (192x192 crisp RGBA PNG, purpose: any)
 *   - public/icons/apple-touch-icon.png (180x180 opaque edge-to-edge PNG for iOS squircle mask)
 *
 * Usage:
 *   node scripts/build-icons.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { tsImport } from 'tsx/esm/api';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const ICONS_DIR = path.join(ROOT, 'public', 'icons');

const ifaceMod = await tsImport('../src/artwork/shared/interface.ts', import.meta.url);
const sanitizeMod = await tsImport('../src/artwork/sanitize.ts', import.meta.url);

const { buildAppMarkBody } = ifaceMod;
const { checkRawSvgSafety } = sanitizeMod;

const masterBody = buildAppMarkBody('icon', false);
const appleBody = buildAppMarkBody('icon-apple', true);

// Validate raw SVG bodies with the production sanitizer rules (no rasters, scripts, CSS, external links)
for (const [label, body] of [
  ['public/icons/icon.svg body', masterBody],
  ['apple-touch-icon body', appleBody],
]) {
  const errors = checkRawSvgSafety(body);
  if (errors.length > 0) {
    console.error(`${label} failed SVG validation:`, errors);
    process.exit(1);
  }
}

const masterSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="512" height="512" role="img" aria-label="One More Storey storybook dollhouse app icon">
  <title>One More Storey</title>${masterBody}
</svg>
`;

const appleFullBleedSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="512" height="512">
${appleBody}
</svg>
`;

fs.mkdirSync(ICONS_DIR, { recursive: true });
const masterPath = path.join(ICONS_DIR, 'icon.svg');
fs.writeFileSync(masterPath, masterSvg, 'utf8');

// Rasterize at high density (512 -> exact targets with Lanczos3 crispness)
const buf512 = await sharp(Buffer.from(masterSvg), { density: 384 })
  .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png({ compressionLevel: 9, palette: false })
  .toBuffer();

await fs.promises.writeFile(path.join(ICONS_DIR, 'icon-512.png'), buf512);

await sharp(buf512)
  .resize(192, 192, { kernel: sharp.kernel.lanczos3 })
  .png({ compressionLevel: 9, palette: false })
  .toFile(path.join(ICONS_DIR, 'icon-192.png'));

// Opaque edge-to-edge full-bleed render for iOS apple-touch-icon (prevents black corners on iOS squircle mask)
await sharp(Buffer.from(appleFullBleedSvg), { density: 384 })
  .resize(180, 180, { kernel: sharp.kernel.lanczos3 })
  .flatten({ background: '#242756' })
  .png({ compressionLevel: 9, palette: false })
  .toFile(path.join(ICONS_DIR, 'apple-touch-icon.png'));

for (const file of ['icon.svg', 'icon-512.png', 'icon-192.png', 'apple-touch-icon.png']) {
  const full = path.join(ICONS_DIR, file);
  const stat = fs.statSync(full);
  if (file.endsWith('.png')) {
    const meta = await sharp(full).metadata();
    console.log(`Generated public/icons/${file} (${meta.width}x${meta.height}, ${meta.channels}ch, ${stat.size} bytes)`);
  } else {
    console.log(`Generated public/icons/${file} (${stat.size} bytes)`);
  }
}
