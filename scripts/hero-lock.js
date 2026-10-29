// Generates the hero illustration: a soft-UI padlock guarding an engraved circuit.
// Usage: node scripts/hero-lock.js public/img/about/hero-lock.svg
const fs = require("fs");

const W = 800, H = 1200;
const CX = 400, CY = 640;
const BG = "#e4e9f0", LIGHT = "#ffffff", SHADOW = "#b8c2d3", INK = "#1e2229";

const f = (n) => n.toFixed(1);
const pathOf = (pts) => "M" + pts.map((p) => `${f(p[0])},${f(p[1])}`).join(" L");

// Engraved (debossed) line: a dark edge with a light edge just below it
const engrave = (d, w = 3) =>
  `<path d="${d}" fill="none" stroke="${SHADOW}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" transform="translate(-1 -1)"/>` +
  `<path d="${d}" fill="none" stroke="${LIGHT}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.2 1.2)" opacity=".9"/>`;

const via = (x, y, r = 7) =>
  `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="url(#pit)"/>` +
  `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="none" stroke="${LIGHT}" stroke-width="1.4" opacity=".8" transform="translate(.8 .8)"/>`;

// --- Protected zone: concentric engraved rings ---------------------------
const rings = [250, 330].map((r) => engrave(`M${CX - r},${CY} a${r},${r} 0 1,0 ${r * 2},0 a${r},${r} 0 1,0 ${-r * 2},0`, 2.4)).join("\n");

// --- Circuit traces leaving the outer ring (45-degree bends) -------------
const traces = [
  [[CX - 330, CY], [80, CY], [40, CY - 40], [40, 200]],
  [[CX + 330, CY], [700, CY], [760, CY + 60], [760, 1000]],
  [[CX, CY - 330], [CX, 160], [CX - 60, 100], [120, 100]],
  [[CX, CY + 330], [CX, 1060], [CX + 50, 1110], [720, 1110]],
  [[CX - 233, CY - 233], [110, 300], [110, 120]],
  [[CX + 233, CY - 233], [640, 260], [700, 260], [700, 80]],
  [[CX - 233, CY + 233], [150, 950], [150, 1120]],
  [[CX + 233, CY + 233], [660, 920], [580, 920]],
];
const traceSvg = traces.map((t) => engrave(pathOf(t))).join("\n");
const vias = traces.map((t) => via(t[t.length - 1][0], t[t.length - 1][1])).join("\n");
// Pulses: a short ink dash travelling along some traces
const pulses = [0, 3, 5, 7]
  .map((i, k) => `<path d="${pathOf(traces[i])}" class="pulse" style="animation-delay:-${k * 1.6}s"/>`)
  .join("\n");

// --- Padlock --------------------------------------------------------------
const bw = 300, bh = 250, br = 44;
const bx = CX - bw / 2, by = CY - bh / 2 + 40;
const sw = 40;                       // shackle thickness
const sl = CX - 82, sr = CX + 82;    // shackle legs
const sTop = by - 150;
const shackle = `M${sl},${by + 10} L${sl},${sTop + 82} A82,82 0 0 1 ${sr},${sTop + 82} L${sr},${by + 10}`;

const kx = CX, ky = by + bh / 2 - 6;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
<defs>
  <filter id="raised" x="-30%" y="-30%" width="160%" height="160%">
    <feDropShadow dx="16" dy="16" stdDeviation="18" flood-color="#a7b2c5"/>
    <feDropShadow dx="-14" dy="-14" stdDeviation="16" flood-color="${LIGHT}" flood-opacity=".85"/>
  </filter>
  <filter id="raisedSoft" x="-30%" y="-30%" width="160%" height="160%">
    <feDropShadow dx="8" dy="8" stdDeviation="9" flood-color="#a7b2c5"/>
    <feDropShadow dx="-6" dy="-6" stdDeviation="7" flood-color="${LIGHT}"/>
  </filter>
  <linearGradient id="face" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#eef2f7"/>
    <stop offset="1" stop-color="#dbe1ea"/>
  </linearGradient>
  <radialGradient id="pit" cx="40%" cy="40%" r="70%">
    <stop offset="0" stop-color="#c3ccda"/>
    <stop offset="1" stop-color="#d9dfe8"/>
  </radialGradient>
  <radialGradient id="well" cx="42%" cy="40%" r="65%">
    <stop offset="0" stop-color="#c7d0dd"/>
    <stop offset=".8" stop-color="#dde3eb"/>
    <stop offset="1" stop-color="#e6ebf2"/>
  </radialGradient>
  <radialGradient id="halo" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="${LIGHT}" stop-opacity=".4"/>
    <stop offset="1" stop-color="${LIGHT}" stop-opacity="0"/>
  </radialGradient>
</defs>
<style>
  .pulse { fill: none; stroke: ${INK}; stroke-width: 3; stroke-linecap: round; stroke-dasharray: 22 1400; opacity: 0; animation: run 6.5s linear infinite; }
  .status { animation: breathe 3.2s ease-in-out infinite; }
  @keyframes run { from { stroke-dashoffset: 1422; opacity: .8; } to { stroke-dashoffset: 0; opacity: .8; } }
  @keyframes breathe { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) {
    .pulse { animation: none; }
    .status { animation: none; }
  }
</style>
<rect width="${W}" height="${H}" fill="${BG}"/>
<ellipse cx="${CX}" cy="${CY - 40}" rx="300" ry="300" fill="url(#halo)"/>
${rings}
${traceSvg}
${vias}
${pulses}

<!-- shackle -->
<path d="${shackle}" fill="none" stroke="${BG}" stroke-width="${sw}" stroke-linecap="round" filter="url(#raisedSoft)"/>
<path d="${shackle}" fill="none" stroke="${LIGHT}" stroke-width="3" stroke-linecap="round" opacity=".7" transform="translate(-10 -6)"/>

<!-- body -->
<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${br}" fill="url(#face)" filter="url(#raised)"/>
<rect x="${bx + 1}" y="${by + 1}" width="${bw - 2}" height="${bh - 2}" rx="${br - 1}" fill="none" stroke="${LIGHT}" stroke-width="2" opacity=".8"/>

<!-- keyhole well and keyhole -->
<circle cx="${kx}" cy="${ky}" r="62" fill="url(#well)"/>
<circle cx="${kx}" cy="${ky}" r="62" fill="none" stroke="${SHADOW}" stroke-width="2" transform="translate(-1.5 -1.5)" opacity=".8"/>
<circle cx="${kx}" cy="${ky}" r="62" fill="none" stroke="${LIGHT}" stroke-width="2" transform="translate(1.5 1.5)"/>
<circle cx="${kx}" cy="${ky - 12}" r="17" fill="${INK}"/>
<path d="M${kx - 8},${ky - 2} L${kx - 13},${ky + 32} Q${kx},${ky + 38} ${kx + 13},${ky + 32} L${kx + 8},${ky - 2} Z" fill="${INK}"/>

<!-- secure status light -->
<circle cx="${CX}" cy="${by + bh - 28}" r="5" fill="${INK}" class="status"/>
</svg>
`;

fs.writeFileSync(process.argv[2], svg);
console.log("bytes", svg.length);
