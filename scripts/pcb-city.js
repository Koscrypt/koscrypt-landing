// Generates an isometric "PCB city" SVG: chips as towers, circuit traces as streets.
// Usage: node scripts/pcb-city.js public/img/about/pcb-city.svg
const fs = require("fs");

const W = 800, H = 1280;
const N = 10;               // board cells per side
const S = 48;               // cell size
const A = S * 0.866, B = S * 0.5;
const CX = W / 2, CY = 600;

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const P = (x, y, z = 0) => [CX + (x - y) * A, CY + (x + y) * B - z];
const pt = (p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
const poly = (pts, attrs) => `<polygon points="${pts.map(pt).join(" ")}" ${attrs}/>`;
const line = (p, q, attrs) => `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" ${attrs}/>`;

const out = [];

// Board slab
const T = 16;
out.push(poly([P(0, N), P(N, N), [P(N, N)[0], P(N, N)[1] + T], [P(0, N)[0], P(0, N)[1] + T]], 'fill="#151920"'));
out.push(poly([P(N, 0), P(N, N), [P(N, N)[0], P(N, N)[1] + T], [P(N, 0)[0], P(N, 0)[1] + T]], 'fill="#0f1217"'));
out.push(poly([P(0, 0), P(N, 0), P(N, N), P(0, N)], 'fill="url(#board)"'));

// Fine grid on the board
for (let i = 1; i < N; i++) {
  out.push(line(P(i, 0), P(i, N), 'class="grid"'));
  out.push(line(P(0, i), P(N, i), 'class="grid"'));
}

// Towers (chips) on a sparse layout
const towers = [];
const taken = new Set();
const layout = [
  [1, 1, 1.4, 1.2], [3.2, 0.8, 1.2, 1.6], [5.6, 1, 1.6, 1.2], [7.8, 1.2, 1.2, 1.2],
  [1.2, 3.4, 1.2, 1.4], [3.4, 3.2, 1.8, 1.8], [6, 3.4, 1.2, 1.2], [7.8, 3.6, 1.4, 1.6],
  [1, 6, 1.6, 1.2], [3.6, 6, 1.2, 1.4], [5.6, 5.8, 1.4, 1.8], [8, 6.4, 1.2, 1.2],
  [1.6, 8.2, 1.2, 1], [4, 8.2, 1.4, 1], [6.4, 8.4, 1, 1], [8.2, 8.4, 1, 0.9],
];
for (const [x, y, w, d] of layout) {
  const cx = x + w / 2, cy = y + d / 2;
  const centrality = 1 - Math.hypot(cx - N * 0.45, cy - N * 0.4) / (N * 0.75);
  const back = 1 - (cx + cy) / (2 * N);
  const r = rnd();
  const c = Math.max(0, centrality);
  const h = r < 0.4
    ? 22 + rnd() * 26                        // flat chip
    : r < 0.8
      ? 70 + c * 70 + back * 40 + rnd() * 40 // mid-rise
      : 190 + c * 110 + back * 50 + rnd() * 40; // tower
  towers.push({ x0: x, y0: y, x1: x + w, y1: y + d, h, spire: h > 220 && rnd() > 0.3 });
  taken.add(`${Math.round(cx)},${Math.round(cy)}`);
}

// Traces: axis-aligned routes on half-cell lanes between towers
const traces = [];
const lanes = [0.5, 2.6, 4.9, 7.3, 9.5];
for (let k = 0; k < 20; k++) {
  const horizontal = k % 2 === 0;
  const lane = lanes[Math.floor(rnd() * lanes.length)] + (rnd() > 0.5 ? 0.15 : -0.15);
  const start = rnd() * 3, end = N - rnd() * 3;
  const jog = start + (end - start) * (0.3 + rnd() * 0.4);
  const shift = (rnd() > 0.5 ? 1 : -1) * (0.4 + rnd() * 0.5);
  const pts = horizontal
    ? [[start, lane], [jog, lane], [jog + Math.abs(shift), lane + shift], [end, lane + shift]]
    : [[lane, start], [lane, jog], [lane + shift, jog + Math.abs(shift)], [lane + shift, end]];
  traces.push(pts.map(([x, y]) => [Math.min(Math.max(x, 0.15), N - 0.15), Math.min(Math.max(y, 0.15), N - 0.15)]));
}
traces.forEach((t, i) => {
  const d = "M" + t.map((p) => pt(P(p[0], p[1]))).join(" L");
  out.push(`<path d="${d}" class="trace"/>`);
  if (i % 2 === 0) out.push(`<path d="${d}" class="pulse" style="animation-delay:${(i * 0.7).toFixed(1)}s"/>`);
  for (const p of [t[0], t[t.length - 1]]) {
    const [vx, vy] = P(p[0], p[1]);
    out.push(`<ellipse cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" rx="5" ry="2.9" class="via"/>`);
  }
});

// Draw towers back to front
towers.sort((a, b) => a.x1 + a.y1 - (b.x1 + b.y1));
for (const t of towers) {
  const { x0, y0, x1, y1, h } = t;

  // Chip pins on the board around the base
  for (let x = x0 + 0.15; x < x1 - 0.05; x += 0.2) {
    out.push(line(P(x, y1), P(x, y1 + 0.18), 'class="pin"'));
  }
  for (let y = y0 + 0.15; y < y1 - 0.05; y += 0.2) {
    out.push(line(P(x1, y), P(x1 + 0.18, y), 'class="pin"'));
  }

  // Faces: left-front (y = y1), right-front (x = x1), top
  out.push(poly([P(x0, y1), P(x1, y1), P(x1, y1, h), P(x0, y1, h)], 'fill="url(#faceL)"'));
  out.push(poly([P(x1, y0), P(x1, y1), P(x1, y1, h), P(x1, y0, h)], 'fill="url(#faceR)"'));

  // Vertical fins
  for (let x = x0 + 0.12; x < x1; x += 0.12) out.push(line(P(x, y1, 4), P(x, y1, h - 4), 'class="finL"'));
  for (let y = y0 + 0.12; y < y1; y += 0.12) out.push(line(P(x1, y, 4), P(x1, y, h - 4), 'class="finR"'));

  // Floor bands
  for (let z = 40; z < h - 20; z += 46) {
    out.push(`<polyline points="${[P(x0, y1, z), P(x1, y1, z), P(x1, y0, z)].map(pt).join(" ")}" class="band"/>`);
  }

  out.push(poly([P(x0, y0, h), P(x1, y0, h), P(x1, y1, h), P(x0, y1, h)], 'fill="#3a424f"'));
  // Heat spreader on top
  const m = 0.2;
  out.push(poly([P(x0 + m, y0 + m, h), P(x1 - m, y0 + m, h), P(x1 - m, y1 - m, h), P(x0 + m, y1 - m, h)], 'class="spreader"'));
  // Lit edges
  out.push(`<polyline points="${[P(x0, y1, h), P(x1, y1, h), P(x1, y0, h)].map(pt).join(" ")}" class="edge"/>`);
  out.push(line(P(x1, y1, 0), P(x1, y1, h), 'class="edge edge--soft"'));

  if (t.spire) {
    const [sx, sy] = P((x0 + x1) / 2, (y0 + y1) / 2, h);
    out.push(`<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${sx.toFixed(1)}" y2="${(sy - 70).toFixed(1)}" class="spire"/>`);
    out.push(`<circle cx="${sx.toFixed(1)}" cy="${(sy - 72).toFixed(1)}" r="3" class="beacon"/>`);
  }
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="120 200 560 896" preserveAspectRatio="xMidYMid slice">
<defs>
  <radialGradient id="sky" cx="50%" cy="22%" r="85%">
    <stop offset="0" stop-color="#3b4350"/>
    <stop offset=".55" stop-color="#1d2128"/>
    <stop offset="1" stop-color="#101318"/>
  </radialGradient>
  <radialGradient id="haze" cx="50%" cy="8%" r="55%">
    <stop offset="0" stop-color="#e9eef6" stop-opacity=".55"/>
    <stop offset="1" stop-color="#e9eef6" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="board" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#262c35"/>
    <stop offset="1" stop-color="#1b2027"/>
  </linearGradient>
  <linearGradient id="faceL" x1="0" y1="1" x2="0" y2="0">
    <stop offset="0" stop-color="#232830"/>
    <stop offset="1" stop-color="#4a5361"/>
  </linearGradient>
  <linearGradient id="faceR" x1="0" y1="1" x2="0" y2="0">
    <stop offset="0" stop-color="#16191f"/>
    <stop offset="1" stop-color="#2c323c"/>
  </linearGradient>
</defs>
<style>
  .grid { stroke: #2f3641; stroke-width: 1; }
  .trace { fill: none; stroke: #47505e; stroke-width: 2.2; stroke-linejoin: round; }
  .pulse { fill: none; stroke: #a8dcff; stroke-width: 3; stroke-linecap: round; stroke-dasharray: 60 480; animation: run 6s linear infinite; filter: drop-shadow(0 0 6px #7cc4ff); }
  .via { fill: #1b2027; stroke: #8a95a6; stroke-width: 1.4; }
  .pin { stroke: #6b7584; stroke-width: 1.6; }
  .finL { stroke: #5b6574; stroke-width: 1; opacity: .55; }
  .finR { stroke: #3a414c; stroke-width: 1; opacity: .7; }
  .band { fill: none; stroke: #0f1216; stroke-width: 1.4; opacity: .55; }
  .spreader { fill: #2a3039; stroke: #59626f; stroke-width: 1; }
  .edge { fill: none; stroke: #c9d6e6; stroke-width: 1.4; opacity: .75; }
  .edge--soft { opacity: .3; }
  .spire { stroke: #8a95a6; stroke-width: 2; }
  .beacon { fill: #a8dcff; animation: blink 3s ease-in-out infinite; }
  @keyframes run { from { stroke-dashoffset: 546; } to { stroke-dashoffset: 0; } }
  @keyframes blink { 0%, 100% { opacity: .25; } 50% { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) {
    .pulse, .beacon { animation: none; }
  }
</style>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
${out.join("\n")}
<rect width="${W}" height="${H}" fill="url(#haze)"/>
</svg>
`;

fs.writeFileSync(process.argv[2], svg);
console.log("towers", towers.length, "traces", traces.length, "bytes", svg.length);
