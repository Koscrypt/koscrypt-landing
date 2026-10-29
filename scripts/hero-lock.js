// Generates the hero illustration: a cracked glass padlock on a red circuit board.
// Usage: node scripts/hero-lock.js public/img/about/hero-lock.svg
const fs = require("fs");

const W = 800, H = 1200;
const CX = 400;
const HORIZON = 520, CAM = 3, FOCAL = 520;

let seed = 23;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const f = (n) => n.toFixed(1);

// Ground plane (x across, z into the screen) projected to the screen
const project = (x, z) => [CX + (x * FOCAL) / z, HORIZON + (CAM * FOCAL) / z];
const pathOf = (pts) => "M" + pts.map((p) => `${f(p[0])},${f(p[1])}`).join(" L");

// --- Circuit traces ------------------------------------------------------
const board = [];
const halos = [];
const pulses = [];
const vias = [];

function route() {
  let x = (rnd() - 0.5) * 20, z = 2.3 + Math.pow(rnd(), 1.4) * 17;
  const pts = [[x, z]];
  let alongZ = rnd() > 0.45;
  const steps = 3 + Math.floor(rnd() * 4);
  for (let i = 0; i < steps; i++) {
    const len = 0.8 + rnd() * (alongZ ? 6 : 3);
    const dir = rnd() > 0.5 ? 1 : -1;
    // 45-degree chamfer before turning, like a PCB router
    const c = 0.35;
    if (alongZ) {
      z += dir * len;
      pts.push([x, z]);
      const dx = (rnd() > 0.5 ? 1 : -1) * c;
      x += dx; z += dir * c;
      pts.push([x, z]);
    } else {
      x += dir * len;
      pts.push([x, z]);
      const dz = (rnd() > 0.5 ? 1 : -1) * c;
      x += dir * c; z += dz;
      pts.push([x, z]);
    }
    alongZ = !alongZ;
  }
  return pts.filter((p) => p[1] > 2.1 && p[1] < 26);
}

for (let i = 0; i < 110; i++) {
  const pts = route();
  if (pts.length < 2) continue;
  const avgZ = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const w = Math.min(3.2, Math.max(0.5, 9 / avgZ));
  const fade = Math.max(0, Math.min(1, (24 - avgZ) / 14)); // dissolve toward the horizon
  const screen = pts.map(([x, z]) => project(x, z));
  const d = pathOf(screen);
  const bright = rnd() > 0.35;
  board.push(`<path d="${d}" class="${bright ? "trace" : "trace trace--dim"}" stroke-width="${f(w)}" opacity="${f(fade)}"/>`);
  if (bright) halos.push(`<path d="${d}" class="halo" stroke-width="${f(w * 5)}" opacity="${f(fade * 0.14)}"/>`);
  if (bright && rnd() > 0.6) {
    pulses.push(`<path d="${d}" class="pulse" stroke-width="${f(w * 1.4)}" style="animation-delay:-${f(rnd() * 6)}s"/>`);
  }
  for (const [x, z] of [pts[0], pts[pts.length - 1]]) {
    const [vx, vy] = project(x, z);
    const rx = Math.max(1.2, 70 / z / 4);
    vias.push(`<ellipse cx="${f(vx)}" cy="${f(vy)}" rx="${f(rx)}" ry="${f(Math.max(0.7, (rx * CAM) / z))}" class="via"/>`);
  }
}

// Ring of light around the lock base
const ringZ = 4.7;
const ring = [];
for (let a = 0; a <= 360; a += 6) {
  const r = 0.95;
  ring.push(project(Math.cos((a * Math.PI) / 180) * r, ringZ + Math.sin((a * Math.PI) / 180) * r * 0.9));
}
const ringPath = pathOf(ring) + " Z";

// --- Padlock (screen space) ----------------------------------------------
const L = 252, R = 548, T = 612, B = 862, D = 30; // front face and depth offset
const keyX = 400, keyY = 712;

// Cracks radiating from the keyhole
const cracks = [];
for (let i = 0; i < 22; i++) {
  const ang = (i / 22) * Math.PI * 2 + rnd() * 0.25;
  let x = keyX + Math.cos(ang) * 18, y = keyY + Math.sin(ang) * 18;
  const pts = [[x, y]];
  const len = 60 + rnd() * 150;
  const segs = 3 + Math.floor(rnd() * 3);
  for (let s = 0; s < segs; s++) {
    const a2 = ang + (rnd() - 0.5) * 0.7;
    x += Math.cos(a2) * (len / segs);
    y += Math.sin(a2) * (len / segs);
    x = Math.min(Math.max(x, L + 6), R - 6);
    y = Math.min(Math.max(y, T + 6), B - 6);
    pts.push([x, y]);
    if (rnd() > 0.65) {
      const bx = x + Math.cos(a2 + 0.9) * 26, by = y + Math.sin(a2 + 0.9) * 26;
      cracks.push(`<path d="${pathOf([[x, y], [Math.min(Math.max(bx, L + 6), R - 6), Math.min(Math.max(by, T + 6), B - 6)]])}" class="crack crack--fine"/>`);
    }
  }
  cracks.push(`<path d="${pathOf(pts)}" class="${i % 4 === 0 ? "crack crack--bright" : "crack"}"/>`);
}

// Engraved code strip on the left edge
const engraving = [];
for (let y = T + 40; y < T + 150; y += 7) {
  const len = 6 + rnd() * 12;
  engraving.push(`<line x1="${L + 12}" y1="${y}" x2="${f(L + 12 + len)}" y2="${y}" class="engrave"/>`);
}

// Shards flying off to the upper right
const shards = [];
for (let i = 0; i < 46; i++) {
  const t = rnd();
  const ox = R + 10 + t * 230 + (rnd() - 0.5) * 60;
  const oy = 700 - t * 430 + (rnd() - 0.5) * 120;
  const s = 3 + (1 - t) * 13 * rnd() + 2;
  const rot = rnd() * 360;
  const pts = [];
  const n = 3 + Math.floor(rnd() * 2);
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rnd() * 0.6;
    const r = s * (0.5 + rnd() * 0.6);
    pts.push(`${f(Math.cos(a) * r)},${f(Math.sin(a) * r)}`);
  }
  const op = 0.35 + rnd() * 0.6;
  shards.push(`<g transform="translate(${f(ox)} ${f(oy)}) rotate(${f(rot)})"><polygon points="${pts.join(" ")}" class="shard" style="opacity:${f(op)};animation-delay:-${f(rnd() * 5)}s"/></g>`);
}
for (let i = 0; i < 60; i++) {
  const t = rnd();
  const x = R + t * 280 + (rnd() - 0.5) * 80;
  const y = 690 - t * 470 + (rnd() - 0.5) * 140;
  shards.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(0.8 + rnd() * 2.2)}" class="spark" style="animation-delay:-${f(rnd() * 4)}s"/>`);
}
// Splash streaks bursting from the right side of the lock
const splash = [];
for (let i = 0; i < 9; i++) {
  const sx = R + 4 + rnd() * 20, sy = T + 40 + rnd() * 120;
  const ex = sx + 140 + rnd() * 140, ey = sy - 200 - rnd() * 230;
  const c1x = sx + 60 + rnd() * 40, c1y = sy - 10 - rnd() * 40;
  const c2x = ex - 70, c2y = ey + 90 + rnd() * 40;
  splash.push(`<path d="M${f(sx)},${f(sy)} C${f(c1x)},${f(c1y)} ${f(c2x)},${f(c2y)} ${f(ex)},${f(ey)}" class="splash" stroke-width="${f(1 + rnd() * 4)}"/>`);
}

// A couple of fragments resting on the board to the left
shards.push(`<polygon points="206,868 232,856 240,874 214,882" class="shard shard--still"/>`);
shards.push(`<polygon points="170,900 186,893 190,905" class="shard shard--still"/>`);

const lock = `
  <!-- shackle -->
  <path d="M318,${T} L318,505 A82,82 0 0 1 482,505 L482,${T}" class="shackle"/>
  <path d="M318,${T} L318,505 A82,82 0 0 1 482,505 L482,${T}" class="shackle-hi"/>
  <path d="M${318 + D * 0.6},${T - 8} L${318 + D * 0.6},515" class="shackle-back"/>
  <!-- glass body -->
  <polygon points="${R},${T} ${R + D},${T - 16} ${R + D},${B - 16} ${R},${B}" fill="url(#glassSide)"/>
  <polygon points="${L},${T} ${L + D},${T - 16} ${R + D},${T - 16} ${R},${T}" fill="url(#glassTop)"/>
  <rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" rx="10" fill="url(#glassFront)"/>
  <polygon points="${L + 30},${T} ${L + 90},${T} ${L + 10},${B - 40} ${L},${B - 90} ${L},${T + 40}" class="sheen"/>
  <polygon points="${R - 70},${T} ${R - 48},${T} ${R - 140},${B} ${R - 162},${B}" class="sheen sheen--thin"/>
  ${engraving.join("\n  ")}
  ${cracks.join("\n  ")}
  <!-- keyhole -->
  <g class="glow-blue">
    <circle cx="${keyX}" cy="${keyY}" r="24" class="keyhole"/>
    <path d="M${keyX - 9},${keyY + 14} L${keyX - 15},${keyY + 66} L${keyX + 15},${keyY + 66} L${keyX + 9},${keyY + 14} Z" class="keyhole"/>
  </g>
  <!-- lit edges -->
  <g class="glow-blue">
    <rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" rx="10" class="edge"/>
    <polyline points="${L},${T} ${L + D},${T - 16} ${R + D},${T - 16} ${R + D},${B - 16} ${R},${B}" class="edge edge--soft"/>
    <line x1="${R}" y1="${T}" x2="${R + D}" y2="${T - 16}" class="edge edge--soft"/>
  </g>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
<defs>
  <radialGradient id="sky" cx="50%" cy="55%" r="75%">
    <stop offset="0" stop-color="#0d1a33"/>
    <stop offset=".5" stop-color="#060a14"/>
    <stop offset="1" stop-color="#020306"/>
  </radialGradient>
  <radialGradient id="backGlow" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#1e6bff" stop-opacity=".28"/>
    <stop offset="1" stop-color="#1e6bff" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="splashGrad" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0" stop-color="#bfe9ff" stop-opacity=".9"/>
    <stop offset="1" stop-color="#3aa0ff" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="pool" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#3aa0ff" stop-opacity=".55"/>
    <stop offset=".6" stop-color="#1d5cff" stop-opacity=".12"/>
    <stop offset="1" stop-color="#1d5cff" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="glassFront" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#9fe3ff" stop-opacity=".42"/>
    <stop offset=".45" stop-color="#2f8cff" stop-opacity=".28"/>
    <stop offset="1" stop-color="#0a2a6b" stop-opacity=".55"/>
  </linearGradient>
  <linearGradient id="glassSide" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#4fb4ff" stop-opacity=".45"/>
    <stop offset="1" stop-color="#0a2459" stop-opacity=".6"/>
  </linearGradient>
  <linearGradient id="glassTop" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#c8f0ff" stop-opacity=".55"/>
    <stop offset="1" stop-color="#5cb8ff" stop-opacity=".35"/>
  </linearGradient>
  <linearGradient id="steel" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#0b1630"/>
    <stop offset=".3" stop-color="#3f6fb8"/>
    <stop offset=".5" stop-color="#b9dcff"/>
    <stop offset=".7" stop-color="#2b4f8f"/>
    <stop offset="1" stop-color="#0b1630"/>
  </linearGradient>
  <linearGradient id="reflectFade" x1="0" y1="${B}" x2="0" y2="${B + 170}" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#fff" stop-opacity=".35"/>
    <stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </linearGradient>
  <mask id="reflectMask"><rect x="0" y="${B}" width="${W}" height="200" fill="url(#reflectFade)"/></mask>
  <filter id="blueGlow" x="-30%" y="-30%" width="160%" height="160%">
    <feGaussianBlur stdDeviation="4" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<style>
  .trace { fill: none; stroke: #ff3046; stroke-linecap: round; stroke-linejoin: round; }
  .trace--dim { stroke: #7a1220; }
  .halo { fill: none; stroke: #ff1f3a;stroke-linecap: round; stroke-linejoin: round; }
  .via { fill: #1a0408; stroke: #ff4d5f; stroke-width: 1; }
  .ring { fill: none; stroke: #ff3046; stroke-width: 3; }
  .ring-halo { fill: none; stroke: #ff1f3a; stroke-width: 18; opacity: .2; }
  .pulse { fill: none; stroke: #ffd2d7; stroke-linecap: round; stroke-dasharray: 30 900; animation: run 6s linear infinite; }
  .shackle { fill: none; stroke: url(#steel); stroke-width: 44; stroke-linecap: butt; }
  .shackle-hi { fill: none; stroke: #e3f3ff; stroke-width: 2; opacity: .55; transform: translateX(-9px); }
  .shackle-back { stroke: #071024; stroke-width: 10; opacity: .6; }
  .sheen { fill: #ffffff; opacity: .1; }
  .sheen--thin { opacity: .07; }
  .engrave { stroke: #bfe8ff; stroke-width: 2; opacity: .45; }
  .crack { fill: none; stroke: #d9f3ff; stroke-width: 1.3; opacity: .6; stroke-linejoin: round; }
  .crack--bright { stroke-width: 1.8; opacity: .9; }
  .crack--fine { stroke-width: .8; opacity: .45; }
  .keyhole { fill: #01040b; stroke: #7fd6ff; stroke-width: 2; }
  .edge { fill: none; stroke: #9fe2ff; stroke-width: 2.4; }
  .edge--soft { stroke-width: 1.6; opacity: .7; }
  .glow-blue { filter: url(#blueGlow); }
  .shard { fill: #7fd3ff; stroke: #d8f4ff; stroke-width: .6; animation: drift 5s ease-in-out infinite; }
  .shard--still { opacity: .55; animation: none; }
  .splash { fill: none; stroke: url(#splashGrad); stroke-linecap: round; opacity: .7; }
  .spark { fill: #9fe2ff; animation: twinkle 4s ease-in-out infinite; }
  @keyframes run { from { stroke-dashoffset: 930; } to { stroke-dashoffset: 0; } }
  @keyframes drift { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(6px, -8px); } }
  @keyframes twinkle { 0%, 100% { opacity: .15; } 50% { opacity: .9; } }
  @media (prefers-reduced-motion: reduce) {
    .pulse, .shard, .spark { animation: none; }
  }
</style>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
<g>
${halos.join("\n")}
${board.join("\n")}
${vias.join("\n")}
${pulses.join("\n")}
</g>
<ellipse cx="${CX}" cy="${B + 4}" rx="250" ry="70" fill="url(#pool)"/>
<path d="${ringPath}" class="ring-halo"/>
<path d="${ringPath}" class="ring"/>
<g mask="url(#reflectMask)" transform="translate(0 ${2 * B}) scale(1 -1)" opacity=".5">
  <rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" rx="10" fill="url(#glassFront)"/>
  <rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" rx="10" class="edge"/>
</g>
<ellipse cx="${CX}" cy="${T + 90}" rx="260" ry="300" fill="url(#backGlow)"/>
<g transform="translate(${CX} ${B}) scale(1.22) translate(${-CX} ${-B})">
${lock}
${splash.join("\n")}
${shards.join("\n")}
</g>
</svg>
`;

fs.writeFileSync(process.argv[2], svg);
console.log("bytes", svg.length);
