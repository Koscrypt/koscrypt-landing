// Builds the social share image (1200x630) and the apple touch icon from the hero illustration.
// Usage: node scripts/og-image.js
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const root = path.join(__dirname, "..");
const hero = fs.readFileSync(path.join(root, "public/img/about/hero-lock.svg"));

const roundedMask = (w, h, r) =>
  Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" ry="${r}"/></svg>`);

async function heroPanel(w, h, r) {
  const art = await sharp(hero, { density: 220 }).resize(w, h, { fit: "cover" }).png().toBuffer();
  return sharp(art).composite([{ input: roundedMask(w, h, r), blend: "dest-in" }]).png().toBuffer();
}

async function ogImage() {
  const W = 1200, H = 630;
  const panel = { x: 48, y: 48, w: 404, h: 534, r: 28 };
  const font = "Segoe UI, Arial, sans-serif";
  const base = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <filter id="raised" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="12" dy="12" stdDeviation="14" flood-color="#b8c2d3"/>
      <feDropShadow dx="-12" dy="-12" stdDeviation="14" flood-color="#ffffff"/>
    </filter>
  </defs>
  <rect width="${W}" height="${H}" fill="#e4e9f0"/>
  <rect x="${panel.x - 12}" y="${panel.y - 12}" width="${panel.w + 24}" height="${panel.h + 24}" rx="${panel.r + 10}" fill="#e4e9f0" filter="url(#raised)"/>
  <text x="520" y="230" font-family="${font}" font-size="92" font-weight="700" fill="#1e2229">KOSCRYPT</text>
  <rect x="524" y="262" width="84" height="8" rx="4" fill="#1e2229"/>
  <text x="520" y="340" font-family="${font}" font-size="40" font-weight="600" fill="#1e2229">Ciberseguridad orientada a IA</text>
  <text x="520" y="392" font-family="${font}" font-size="40" font-weight="600" fill="#1e2229">y guiada por IA</text>
  <rect x="520" y="440" width="470" height="72" rx="36" fill="#1e2229"/>
  <text x="755" y="486" text-anchor="middle" font-family="${font}" font-size="28" font-weight="600" fill="#ffffff">Diagnóstico de seguridad gratis</text>
  <text x="520" y="572" font-family="${font}" font-size="26" fill="#5a6375">koscrypt.com · Bogotá, Colombia</text>
</svg>`;
  const art = await heroPanel(panel.w, panel.h, panel.r);
  await sharp(Buffer.from(base))
    .composite([{ input: art, left: panel.x, top: panel.y }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, "public/img/og-koscrypt.png"));
}

async function touchIcon() {
  const art = await sharp(hero, { density: 220 }).resize(180, 180, { fit: "cover", position: "attention" }).png().toBuffer();
  await sharp(art).png({ compressionLevel: 9 }).toFile(path.join(root, "public/img/apple-touch-icon.png"));
}

Promise.all([ogImage(), touchIcon()]).then(() => console.log("done"));
