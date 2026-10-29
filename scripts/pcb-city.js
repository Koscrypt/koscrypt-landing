// Generates an isometric "PCB city" SVG: chips as towers, circuit traces as streets.
// Usage: node scripts/pcb-city.js public/img/about/pcb-city.svg
const fs = require("fs");

const N = 12;               // board cells per side
const S = 40;               // cell size
const A = S * 0.866, B = S * 0.5;
const CX = 400, CY = 560;
const VIEW = "130 150 540 864";

let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const P = (x, y, z = 0) => [CX + (x - y) * A, CY + (x + y) * B - z];
const f = (n) => n.toFixed(1);
const pt = (p) => `${f(p[0])},${f(p[1])}`;
const poly = (pts, attrs) => `<polygon points="${pts.map(pt).join(" ")}" ${attrs}/>`;
const line = (p, q, attrs) => `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" ${attrs}/>`;
const path = (pts, attrs) => `<path d="M${pts.map(pt).join(" L")}" ${attrs}/>`;

const board = [];
const glow = [];
const city = [];

// --- Board -------------------------------------------------------------
const T = 18;
board.push(poly([P(0, N), P(N, N), [P(N, N)[0], P(N, N)[1] + T], [P(0, N)[0], P(0, N)[1] + T]], 'fill="#12151b"'));
board.push(poly([P(N, 0), P(N, N), [P(N, N)[0], P(N, N)[1] + T], [P(N, 0)[0], P(N, 0)[1] + T]], 'fill="#0c0e12"'));
board.push(poly([P(0, 0), P(N, 0), P(N, N), P(0, N)], 'fill="url(#board)"'));
for (let i = 0.5; i < N; i += 0.5) {
  board.push(line(P(i, 0), P(i, N), 'class="grid"'));
  board.push(line(P(0, i), P(N, i), 'class="grid"'));
}

// --- Streets: buses of parallel traces between 3x3 blocks --------------
const streets = [3, 6, 9];
const bus = [-0.36, -0.18, 0, 0.18, 0.36];
for (const s of streets) {
  for (const o of bus) {
    const xs = [P(s + o, 0), P(s + o, N)];
    const ys = [P(0, s + o), P(N, s + o)];
    board.push(line(xs[0], xs[1], 'class="trace"'));
    board.push(line(ys[0], ys[1], 'class="trace"'));
  }
  // Pulses travel along a few lanes of each bus
  for (const o of [-0.18, 0.18]) {
    const d1 = rnd() * 5, d2 = rnd() * 5;
    for (const c of ["pulse pulse--halo", "pulse"]) {
      glow.push(path([P(s + o, 0), P(s + o, N)], `class="${c}" style="animation-delay:-${f(d1)}s"`));
      glow.push(path([P(0, s + o), P(N, s + o)], `class="${c}" style="animation-delay:-${f(d2)}s"`));
    }
  }
}
// Vias and SMD parts along the streets
for (const s of streets) {
  for (let t = 0.6; t < N; t += 1.1 + rnd()) {
    const o = bus[Math.floor(rnd() * bus.length)];
    const [vx, vy] = P(s + o, t);
    board.push(`<ellipse cx="${f(vx)}" cy="${f(vy)}" rx="3.6" ry="2.1" class="via"/>`);
    const [hx, hy] = P(t, s + o);
    board.push(`<ellipse cx="${f(hx)}" cy="${f(hy)}" rx="3.6" ry="2.1" class="via"/>`);
    if (rnd() > 0.5) {
      const c = s + 0.5 + rnd() * 0.3;
      const q = t + 0.3;
      board.push(poly([P(c, q), P(c + 0.25, q), P(c + 0.25, q + 0.12), P(c, q + 0.12)], 'class="smd"'));
      board.push(poly([P(c, q), P(c + 0.06, q), P(c + 0.06, q + 0.12), P(c, q + 0.12)], 'class="smd-end"'));
      board.push(poly([P(c + 0.19, q), P(c + 0.25, q), P(c + 0.25, q + 0.12), P(c + 0.19, q + 0.12)], 'class="smd-end"'));
    }
  }
}

// --- Buildings ---------------------------------------------------------
const lots = [];
const blocks = [0, 3, 6, 9];
for (const bx of blocks) {
  for (const by of blocks) {
    const x0 = bx + 0.55, y0 = by + 0.55, x1 = bx + 2.45, y1 = by + 2.45;
    const split = rnd();
    if (split < 0.4) {
      lots.push([x0, y0, x1, y1]);
    } else if (split < 0.7) {
      const m = x0 + (x1 - x0) * (0.45 + rnd() * 0.1);
      lots.push([x0, y0, m - 0.12, y1], [m + 0.12, y0, x1, y1]);
    } else {
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      lots.push([x0, y0, mx - 0.1, my - 0.1], [mx + 0.1, y0, x1, my - 0.1], [x0, my + 0.1, mx - 0.1, y1], [mx + 0.1, my + 0.1, x1, y1]);
    }
  }
}

const buildings = lots.map(([x0, y0, x1, y1]) => {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const dist = Math.hypot(cx - N * 0.42, cy - N * 0.38) / (N * 0.7);
  const core = Math.max(0, 1 - dist);
  const r = rnd();
  let h;
  if (core < 0.25 && r < 0.55) h = 16 + rnd() * 14;           // flat chip
  else h = 40 + Math.pow(core, 1.6) * 520 + rnd() * 70 * core + rnd() * 30;
  return { x0, y0, x1, y1, h, lit: rnd(), spire: h > 330 && rnd() > 0.35 };
});
buildings.sort((a, b) => a.x1 + a.y1 - (b.x1 + b.y1));

for (const b of buildings) {
  const { x0, y0, x1, y1, h } = b;
  const isChip = h < 40;

  // Pins around the base
  const pinLen = isChip ? 0.16 : 0.1;
  for (let x = x0 + 0.1; x < x1 - 0.04; x += isChip ? 0.14 : 0.2) city.push(line(P(x, y1), P(x, y1 + pinLen), 'class="pin"'));
  for (let y = y0 + 0.1; y < y1 - 0.04; y += isChip ? 0.14 : 0.2) city.push(line(P(x1, y), P(x1 + pinLen, y), 'class="pin"'));

  // Faces
  city.push(poly([P(x0, y1), P(x1, y1), P(x1, y1, h), P(x0, y1, h)], 'fill="url(#faceL)"'));
  city.push(poly([P(x1, y0), P(x1, y1), P(x1, y1, h), P(x1, y0, h)], 'fill="url(#faceR)"'));

  if (!isChip) {
    // Glass reflection band on the left face
    const g0 = x0 + (x1 - x0) * 0.62, g1 = x0 + (x1 - x0) * 0.78;
    city.push(poly([P(g0, y1, 0), P(g1, y1, 0), P(g1, y1, h), P(g0, y1, h)], 'class="sheen"'));

    // Window rows with some lit segments
    for (let z = 14; z < h - 10; z += 11) {
      city.push(line(P(x0 + 0.05, y1, z), P(x1 - 0.05, y1, z), 'class="row rowL"'));
      city.push(line(P(x1, y0 + 0.05, z), P(x1, y1 - 0.05, z), 'class="row rowR"'));
      if (rnd() < 0.18 + b.lit * 0.25) {
        const a = x0 + rnd() * (x1 - x0) * 0.6, len = 0.15 + rnd() * 0.5;
        city.push(line(P(a, y1, z), P(Math.min(a + len, x1 - 0.05), y1, z), 'class="window"'));
      }
      if (rnd() < 0.1 + b.lit * 0.2) {
        const a = y0 + rnd() * (y1 - y0) * 0.6, len = 0.15 + rnd() * 0.5;
        city.push(line(P(x1, a, z), P(x1, Math.min(a + len, y1 - 0.05), z), 'class="window window--dim"'));
      }
    }
  } else {
    // Die marking on top of flat chips
    const m = 0.28;
    city.push(poly([P(x0, y0, h), P(x1, y0, h), P(x1, y1, h), P(x0, y1, h)], 'fill="#2a3039"'));
    city.push(poly([P(x0 + m, y0 + m, h), P(x1 - m, y0 + m, h), P(x1 - m, y1 - m, h), P(x0 + m, y1 - m, h)], 'class="die"'));
    const [dx, dy] = P(x0 + m + 0.15, y0 + m + 0.15, h);
    city.push(`<ellipse cx="${f(dx)}" cy="${f(dy)}" rx="2.4" ry="1.4" fill="#7c8796"/>`);
  }

  if (!isChip) {
    city.push(poly([P(x0, y0, h), P(x1, y0, h), P(x1, y1, h), P(x0, y1, h)], 'fill="url(#roof)"'));
    // Rooftop equipment
    const ex = x0 + (x1 - x0) * 0.25, ey = y0 + (y1 - y0) * 0.25;
    const ew = (x1 - x0) * 0.35, ed = (y1 - y0) * 0.35, eh = 8;
    city.push(poly([P(ex, ey + ed, h), P(ex + ew, ey + ed, h), P(ex + ew, ey + ed, h + eh), P(ex, ey + ed, h + eh)], 'fill="#3a424e"'));
    city.push(poly([P(ex + ew, ey, h), P(ex + ew, ey + ed, h), P(ex + ew, ey + ed, h + eh), P(ex + ew, ey, h + eh)], 'fill="#252a32"'));
    city.push(poly([P(ex, ey, h + eh), P(ex + ew, ey, h + eh), P(ex + ew, ey + ed, h + eh), P(ex, ey + ed, h + eh)], 'fill="#565f6c"'));
  }

  // Lit edges
  city.push(`<polyline points="${[P(x0, y1, h), P(x1, y1, h), P(x1, y0, h)].map(pt).join(" ")}" class="edge"/>`);
  city.push(line(P(x1, y1, 0), P(x1, y1, h), 'class="edge edge--corner"'));

  if (b.spire) {
    const [sx, sy] = P((x0 + x1) / 2, (y0 + y1) / 2, h);
    city.push(`<line x1="${f(sx)}" y1="${f(sy)}" x2="${f(sx)}" y2="${f(sy - 80)}" class="spire"/>`);
    city.push(`<circle cx="${f(sx)}" cy="${f(sy - 82)}" r="3.2" class="beacon" style="animation-delay:-${f(rnd() * 3)}s"/>`);
  }
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEW}" preserveAspectRatio="xMidYMid slice">
<defs>
  <radialGradient id="sky" cx="50%" cy="10%" r="95%">
    <stop offset="0" stop-color="#4a5361"/>
    <stop offset=".45" stop-color="#1f242c"/>
    <stop offset="1" stop-color="#0b0d11"/>
  </radialGradient>
  <radialGradient id="haze" cx="50%" cy="0%" r="70%">
    <stop offset="0" stop-color="#f2f6fb" stop-opacity=".7"/>
    <stop offset=".6" stop-color="#f2f6fb" stop-opacity=".08"/>
    <stop offset="1" stop-color="#f2f6fb" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="bounce" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#6fc3ff" stop-opacity=".28"/>
    <stop offset="1" stop-color="#6fc3ff" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="board" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#262c35"/>
    <stop offset="1" stop-color="#171b21"/>
  </linearGradient>
  <linearGradient id="faceL" x1="0" y1="1" x2="0" y2="0">
    <stop offset="0" stop-color="#191d23"/>
    <stop offset=".6" stop-color="#3b4350"/>
    <stop offset="1" stop-color="#6b7686"/>
  </linearGradient>
  <linearGradient id="faceR" x1="0" y1="1" x2="0" y2="0">
    <stop offset="0" stop-color="#0f1115"/>
    <stop offset="1" stop-color="#2b313b"/>
  </linearGradient>
  <linearGradient id="roof" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#6d7888"/>
    <stop offset="1" stop-color="#3d4551"/>
  </linearGradient>
</defs>
<style>
  .grid { stroke: #2a313b; stroke-width: .6; }
  .trace { stroke: #3f4855; stroke-width: 1.6; }
  .via { fill: #14171c; stroke: #9aa6b6; stroke-width: 1.1; }
  .smd { fill: #2c323b; }
  .smd-end { fill: #a9b4c2; }
  .pin { stroke: #8a95a5; stroke-width: 1.4; }
  .sheen { fill: #ffffff; opacity: .06; }
  .row { stroke-width: 1; }
  .rowL { stroke: #11141a; opacity: .5; }
  .rowR { stroke: #07080b; opacity: .5; }
  .die { fill: #1d2229; stroke: #4c5562; stroke-width: 1; }
  .edge { fill: none; stroke: #dfe8f3; stroke-width: 1.2; opacity: .7; }
  .edge--corner { opacity: .22; }
  .spire { stroke: #9aa6b6; stroke-width: 1.6; }
  .pulse--halo { stroke: #6fc3ff; stroke-width: 9; opacity: .25; }
  .window { stroke: #8fd3ff; stroke-width: 1.6; opacity: .85; stroke-linecap: round; }
  .window--dim { opacity: .45; }
  .pulse { fill: none; stroke: #b7e3ff; stroke-width: 2.4; stroke-linecap: round; stroke-dasharray: 46 700; animation: run 7s linear infinite; }
  .beacon { fill: #b7e3ff; animation: blink 3s ease-in-out infinite; }
  @keyframes run { from { stroke-dashoffset: 746; } to { stroke-dashoffset: 0; } }
  @keyframes blink { 0%, 100% { opacity: .2; } 50% { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) {
    .pulse, .beacon { animation: none; }
  }
</style>
<rect x="0" y="0" width="800" height="1280" fill="url(#sky)"/>
<ellipse cx="${CX}" cy="${CY + N * B}" rx="360" ry="220" fill="url(#bounce)"/>
${board.join("\n")}
<g class="glow">
${glow.join("\n")}
</g>
${city.join("\n")}
<rect x="0" y="0" width="800" height="1280" fill="url(#haze)"/>
</svg>
`;

fs.writeFileSync(process.argv[2], svg);
console.log("buildings", buildings.length, "bytes", svg.length);
