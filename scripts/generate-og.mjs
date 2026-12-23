import sharp from 'sharp';
import { readFileSync } from 'fs';
// public/og-image.jpg is generated at build time (repo snapshot is text-only).
const svg = readFileSync(new URL('./og-image.svg', import.meta.url));
await sharp(svg).jpeg({ quality: 90 }).toFile(new URL('../public/og-image.jpg', import.meta.url).pathname);
console.log('og-image.jpg generated');
