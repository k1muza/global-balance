/**
 * Generates public/og-image.jpg: a 1200×630 brand card (logo, divisions
 * and location) used for social sharing. Run: node scripts/build-og-image.mjs
 */
import { Buffer } from 'node:buffer';
import sharp from 'sharp';

const logo = await sharp('src/assets/brand/logo-lockup.png')
  .resize({ width: 540 })
  .png()
  .toBuffer();
const W = 1200;
const H = 630;

const svg = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${W}" height="${H}" fill="#ffffff"/>
  <polygon points="840,0 ${W},0 ${W},${H} 740,${H}" fill="#04244f"/>
  <polygon points="804,0 840,0 740,${H} 704,${H}" fill="#0b9a33"/>
  <g font-family="Segoe UI, Arial, sans-serif">
    <text x="70" y="420" font-size="30" font-weight="700" fill="#04244f">Harare, Zimbabwe · Established 2019</text>
    <text x="70" y="470" font-size="23" fill="#48546a">Hardware supplies · Construction · Technology</text>
    <text x="880" y="215" font-size="22" font-weight="700" fill="#5fd082" letter-spacing="3">THREE DIVISIONS</text>
    <text x="880" y="290" font-size="52" font-weight="800" fill="#ffffff">Supply.</text>
    <text x="880" y="355" font-size="52" font-weight="800" fill="#ffffff">Build.</text>
    <text x="880" y="420" font-size="52" font-weight="800" fill="#ffffff">Innovate.</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg))
  .composite([{ input: logo, left: 60, top: 175 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('public/og-image.jpg');
console.log('Wrote public/og-image.jpg');
