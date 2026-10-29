// Generates the hero illustration: a graphite padlock that locks itself over an engraved circuit.
// Writes the standalone SVG and a JS module with the same markup so the page can inline it
// and replay the locking animation.
// Usage: node scripts/hero-lock.js
const fs = require("fs");
const path = require("path");

const W = 800, H = 1200;
const CX = 400, CY = 640;
const BG = "#e4e9f0", LIGHT = "#ffffff", SHADOW = "#a9b4c6", INK = "#1e2229";
const LOCK_AT = 3.6; // default seconds until the shackle snaps shut (the preloader covers the first ~2s)

const f = (n) => n.toFixed(1);
const pathOf = (pts) => "M" + pts.map((p) => `${f(p[0])},${f(p[1])}`).join(" L");

// Engraved (debossed) line: a dark edge with a light edge just below it
const engrave = (d, w = 3, dark = SHADOW) =>
  `<path d="${d}" fill="none" stroke="${dark}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" transform="translate(-1 -1)"/>` +
  `<path d="${d}" fill="none" stroke="${LIGHT}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.2 1.2)" opacity=".9"/>`;

const via = (x, y, r = 8) =>
  `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#3a404a"/>` +
  `<circle cx="${f(x)}" cy="${f(y)}" r="${r - 4}" fill="${BG}"/>`;

const circle = (r) => `M${CX - r},${CY} a${r},${r} 0 1,0 ${r * 2},0 a${r},${r} 0 1,0 ${-r * 2},0`;

// --- Protected zone: an inset plate and engraved rings --------------------
const plate = `<circle cx="${CX}" cy="${CY}" r="250" fill="url(#hl-plate)"/>` + engrave(circle(250), 2.4, "#97a2b5");
const rings = engrave(circle(330), 2.4, "#8f9aad");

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
const traceSvg = traces.map((t) => `<path d="${pathOf(t)}" class="hl-trace"/>`).join("\n");
const vias = traces.map((t) => via(t[t.length - 1][0], t[t.length - 1][1])).join("\n");
const pulses = [0, 3, 5, 7]
  .map((i, k) => `<path d="${pathOf(traces[i])}" class="hl-pulse" style="animation-delay:-${k * 1.6}s"/>`)
  .join("\n");

// --- Padlock --------------------------------------------------------------
const bw = 300, bh = 250, br = 44;
const bx = CX - bw / 2, by = CY - bh / 2 + 40;
const sw = 40;                       // shackle thickness
const sl = CX - 82, sr = CX + 82;    // shackle legs
const sTop = by - 150;
// Legs run deep into the body so they stay hidden while the shackle is lifted
const shackle = `M${sl},${by + 70} L${sl},${sTop + 82} A82,82 0 0 1 ${sr},${sTop + 82} L${sr},${by + 70}`;
const kx = CX, ky = by + bh / 2 - 10;
const statusY = by + bh - 34;

// Classes and ids carry an "hl-" prefix because the markup is also inlined into the page.
// The lock animation only runs while the root has the "hl-run" class, so removing and re-adding
// it replays the sequence; --hl-lock-at controls when the shackle closes.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" class="hl-run" aria-hidden="true" focusable="false">
<defs>
  <filter id="hl-raised" x="-30%" y="-30%" width="160%" height="160%">
    <feDropShadow dx="18" dy="20" stdDeviation="20" flood-color="#8e9ab0" flood-opacity=".9"/>
    <feDropShadow dx="-14" dy="-14" stdDeviation="16" flood-color="${LIGHT}" flood-opacity=".9"/>
  </filter>
  <filter id="hl-raisedSoft" x="-30%" y="-30%" width="160%" height="160%">
    <feDropShadow dx="9" dy="9" stdDeviation="9" flood-color="#8e9ab0" flood-opacity=".8"/>
    <feDropShadow dx="-6" dy="-6" stdDeviation="7" flood-color="${LIGHT}"/>
  </filter>
  <filter id="hl-glow" x="-200%" y="-200%" width="500%" height="500%">
    <feGaussianBlur stdDeviation="6"/>
  </filter>
  <radialGradient id="hl-plate" cx="45%" cy="40%" r="60%">
    <stop offset="0" stop-color="#d3dae4"/>
    <stop offset="1" stop-color="#dfe5ed"/>
  </radialGradient>
  <linearGradient id="hl-graphite" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#454c58"/>
    <stop offset=".55" stop-color="#2a2f37"/>
    <stop offset="1" stop-color="#1a1d23"/>
  </linearGradient>
  <linearGradient id="hl-steel" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#5d6573"/>
    <stop offset=".3" stop-color="#c9d0da"/>
    <stop offset=".55" stop-color="#8a93a1"/>
    <stop offset="1" stop-color="#3b414b"/>
  </linearGradient>
  <radialGradient id="hl-keyPlate" cx="40%" cy="35%" r="70%">
    <stop offset="0" stop-color="#565e6b"/>
    <stop offset="1" stop-color="#2b3038"/>
  </radialGradient>
</defs>
<style>
  .hl-trace { fill: none; stroke: #9aa4b5; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
  .hl-pulse { fill: none; stroke: ${INK}; stroke-width: 3.4; stroke-linecap: round; stroke-dasharray: 26 1400; opacity: 0; animation: hl-run 6.5s linear infinite; }
  .hl-status { fill: #eef4fb; }
  .hl-status-glow { fill: #ffffff; opacity: .9; }
  .hl-wave { fill: none; stroke: ${INK}; stroke-width: 3; opacity: 0; transform-box: fill-box; transform-origin: center; }
  .hl-run .hl-shackle { animation: hl-snap .55s cubic-bezier(.5, 0, .75, 1) var(--hl-lock-at, ${LOCK_AT}s) both; }
  .hl-run .hl-status { animation: hl-light-on .3s ease-out calc(var(--hl-lock-at, ${LOCK_AT}s) + .45s) both; }
  .hl-run .hl-status-glow { animation: hl-glow-on .6s ease-out calc(var(--hl-lock-at, ${LOCK_AT}s) + .45s) both; }
  .hl-run .hl-wave { animation: hl-wave 1.4s ease-out calc(var(--hl-lock-at, ${LOCK_AT}s) + .45s) both; }
  @keyframes hl-run { from { stroke-dashoffset: 1426; opacity: .85; } to { stroke-dashoffset: 0; opacity: .85; } }
  @keyframes hl-snap {
    0% { transform: translateY(-58px); }
    82% { transform: translateY(5px); }
    100% { transform: translateY(0); }
  }
  @keyframes hl-light-on { from { fill: #4f5664; } to { fill: #eef4fb; } }
  @keyframes hl-glow-on { from { opacity: 0; } to { opacity: .9; } }
  @keyframes hl-wave {
    0% { opacity: .55; transform: scale(.55); }
    100% { opacity: 0; transform: scale(1.35); }
  }
  @media (prefers-reduced-motion: reduce) {
    .hl-pulse, .hl-run .hl-shackle, .hl-run .hl-status, .hl-run .hl-status-glow, .hl-run .hl-wave { animation: none; }
  }
</style>
<rect width="${W}" height="${H}" fill="${BG}"/>
${traceSvg}
${vias}
${pulses}
${rings}
${plate}

<!-- "secured" wave released when the lock closes -->
<circle cx="${CX}" cy="${CY}" r="240" class="hl-wave"/>

<!-- shackle (drawn behind the body) -->
<g class="hl-shackle">
  <path d="${shackle}" fill="none" stroke="url(#hl-steel)" stroke-width="${sw}" stroke-linecap="round" filter="url(#hl-raisedSoft)"/>
  <path d="${shackle}" fill="none" stroke="${LIGHT}" stroke-width="2.5" stroke-linecap="round" opacity=".55" transform="translate(-11 -4)"/>
</g>

<!-- graphite body -->
<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${br}" fill="url(#hl-graphite)" filter="url(#hl-raised)"/>
<rect x="${bx + 1.5}" y="${by + 1.5}" width="${bw - 3}" height="${bh - 3}" rx="${br - 1.5}" fill="none" stroke="${LIGHT}" stroke-width="1.5" opacity=".22"/>
<path d="M${bx + br},${by + 2} L${bx + bw - br},${by + 2}" stroke="${LIGHT}" stroke-width="2" opacity=".35" stroke-linecap="round"/>

<!-- keyhole plate and keyhole -->
<circle cx="${kx}" cy="${ky}" r="58" fill="url(#hl-keyPlate)"/>
<circle cx="${kx}" cy="${ky}" r="58" fill="none" stroke="${LIGHT}" stroke-width="1.5" opacity=".25"/>
<circle cx="${kx}" cy="${ky - 12}" r="16" fill="#0c0e11"/>
<path d="M${kx - 8},${ky - 2} L${kx - 13},${ky + 30} Q${kx},${ky + 36} ${kx + 13},${ky + 30} L${kx + 8},${ky - 2} Z" fill="#0c0e11"/>

<!-- status light: dim while open, lit once locked -->
<circle cx="${CX}" cy="${statusY}" r="11" class="hl-status-glow" filter="url(#hl-glow)"/>
<circle cx="${CX}" cy="${statusY}" r="5.5" class="hl-status"/>
</svg>
`;

const root = path.join(__dirname, "..");
fs.writeFileSync(path.join(root, "public/img/about/hero-lock.svg"), svg);
fs.writeFileSync(
  path.join(root, "src/components/author/hero-lock-svg.js"),
  `// Generated by scripts/hero-lock.js. Do not edit by hand.\nconst heroLockSvg = ${JSON.stringify(svg)};\n\nexport default heroLockSvg;\n`
);
console.log("bytes", svg.length);
