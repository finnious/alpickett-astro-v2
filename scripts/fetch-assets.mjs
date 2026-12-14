// Downloads the images used on the current alpickett.com (HighLevel media library)
// into public/images/ so the site self-hosts them. Oversized photos are resized.
//
// Runs before `dev` and `build`. Files that already exist are skipped, so once
// public/images/ is committed this script is a no-op. Failures only warn.

import { mkdir, access, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public', 'images');
const FILES = 'https://files.leadconnectorhq.com/file/';
const MEDIA = 'https://assets.cdn.filesafe.space/r6ReKIajxW477kPCuRM8/media/';
const ICONS = 'https://stcdn.leadconnectorhq.com/funnel/icons/square/';
const MAX_WIDTH = 1800;

const ASSETS = {
  'blackprint-logo.png': FILES + '6b14d922abadffd1dddce46c/blackprint-logo-transparent.png',
  'hero-montage.jpg': FILES + '6b16b6a5b7f994b210c8f126/blackprint-hero-montage-hires.jpg',
  'why-background.webp': FILES + '6b0dc8406d0ec010a680187f/the-blackprint-why-background.webp',
  'wall-street-bull.png': FILES + '6b1246546afbbd33f38094ff/wall-street-bull-cutout.png',
  'al-teaching.jpg': FILES + '6b1243cf66f2f87a81216444/5805594873141334124.jpg',
  'community-dinner.jpg': FILES + '650b23156b4593b8d5a10f87/al-pickett-blackprint-ob-1.jpg',
  'community-group.jpg': FILES + '650b2315e039899a3ddc8894/blackprint-group-photo-1.jpg',
  'community-class.jpg': FILES + '650b2315e03989d892dc8895/al-p-loves-the-kids.jpg',
  'al-welcome.webp': FILES + '6b16fb3a69515241452e7661/651377626bd8d3e9b23b3723.webp',
  // /edge page (You Are The Edge book)
  'edge-book-mockup.png': MEDIA + '651181a217179d88c40c6eb7.png',
  'edge-al-and-eric.jpg': MEDIA + '6512676c33ded455fea0b54f.jpeg',
  'edge-book-graphic.png': MEDIA + '65114b9e33ded4ed71986ef3.png',
  'edge-al-and-eric-library.jpg': MEDIA + '651267c517179d7de4150a0f.jpeg',
  'icon-instagram.svg': ICONS + 'instagram-square.svg',
  'icon-linkedin.svg': ICONS + 'linkedin-square.svg',
  'icon-youtube.svg': ICONS + 'youtube-square.svg',
  'icon-facebook.svg': ICONS + 'facebook-square.svg',
  'icon-x.svg': ICONS + 'x-square.svg',
};

const exists = (p) => access(p).then(() => true, () => false);

let sharp = null;
try {
  sharp = (await import('sharp')).default;
} catch {
  // sharp is optional; images are saved as-is without it
}

await mkdir(OUT, { recursive: true });
let fetched = 0;
let failed = 0;
for (const [name, url] of Object.entries(ASSETS)) {
  const dest = join(OUT, name);
  if (await exists(dest)) continue;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    let buf = Buffer.from(await res.arrayBuffer());
    if (sharp && /\.(jpe?g|webp)$/i.test(name)) {
      const img = sharp(buf);
      const { width } = await img.metadata();
      if (width && width > MAX_WIDTH) {
        buf = await img.rotate().resize({ width: MAX_WIDTH }).toBuffer();
      }
    }
    await writeFile(dest, buf);
    fetched++;
  } catch (err) {
    failed++;
    console.warn(`[fetch-assets] could not download ${name}: ${err.message}`);
  }
}
if (fetched || failed) console.log(`[fetch-assets] downloaded ${fetched}, failed ${failed}`);
