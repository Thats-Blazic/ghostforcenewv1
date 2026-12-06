/**
 * Generiše SVG placeholder slike u `public/works`, `public/messages` i `public/images`.
 *
 * Pokretanje:  npm run placeholders
 *
 * Ovo su samo privremene slike. Kada ubaciš svoje radove (JPG/PNG/WebP),
 * skripta ti više ne treba — samo promeni putanje u `data/works.ts`,
 * `data/reviews.ts` i `data/about.ts`.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "public");
const FONT = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const GHOST_PATH = "M4 10a8 8 0 0 1 16 0v11l-2.67-2-2.67 2L12 19l-2.67 2-2.66-2L4 21z";

const PALETTES = [
  ["#8b5cf6", "#ec4899"],
  ["#d946ef", "#f97316"],
  ["#6366f1", "#22d3ee"],
  ["#ec4899", "#f59e0b"],
  ["#7c3aed", "#38bdf8"],
  ["#c026d3", "#fb7185"],
];

const pad = (n) => String(n).padStart(2, "0");

function frame({ width, height, c1, c2, body, dull = false }) {
  const bgFrom = dull ? "#2b2b31" : "#170b28";
  const bgTo = dull ? "#151518" : "#07030d";
  const glow = dull ? 0.18 : 0.85;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${bgFrom}"/>
      <stop offset="1" stop-color="${bgTo}"/>
    </linearGradient>
    <radialGradient id="g1" cx="0.18" cy="0.12" r="0.85">
      <stop offset="0" stop-color="${c1}" stop-opacity="${glow}"/>
      <stop offset="1" stop-color="${c1}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="0.92" cy="0.95" r="0.8">
      <stop offset="0" stop-color="${c2}" stop-opacity="${glow * 0.9}"/>
      <stop offset="1" stop-color="${c2}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M64 0H0V64" fill="none" stroke="#fff" stroke-opacity="0.05"/>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <rect width="100%" height="100%" fill="url(#g1)"/>
  <rect width="100%" height="100%" fill="url(#g2)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>
${body}
</svg>
`;
}

function caption(text, x, y, size = 26) {
  return `  <text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="600" fill="#fff" fill-opacity="0.7">${text}</text>`;
}

/* ------------------------- 16:9 radovi (1280x720) ------------------------- */

const EMBLEMS = {
  thumb: `<g transform="translate(868 228) scale(11)"><path d="${GHOST_PATH}" fill="#fff" fill-opacity="0.92"/><circle cx="9.2" cy="10.2" r="1.5" fill="#12081f"/><circle cx="14.8" cy="10.2" r="1.5" fill="#12081f"/></g>`,
  video: `<path d="M955 262v196l170-98z" fill="#fff" fill-opacity="0.92"/>`,
  motion: `<g fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="12" stroke-linecap="round"><circle cx="1000" cy="360" r="46"/><path d="M1000 250a110 110 0 0 1 110 110"/><path d="M1000 470a110 110 0 0 1-110-110"/><path d="M1000 205a155 155 0 0 1 134 77" stroke-opacity="0.45"/><path d="M1000 515a155 155 0 0 1-134-77" stroke-opacity="0.45"/></g>`,
  brand: `<text x="1000" y="386" text-anchor="middle" font-family="${FONT}" font-size="78" font-weight="900" fill="#fff" fill-opacity="0.92" letter-spacing="4">LOGO</text>`,
};

function workSvg({ kind, label, index, file, palette }) {
  const [c1, c2] = palette;
  const body = `  <circle cx="1000" cy="360" r="212" fill="#fff" fill-opacity="0.06" stroke="url(#accent)" stroke-width="10"/>
  ${EMBLEMS[kind]}
  <text x="84" y="318" font-family="${FONT}" font-size="112" font-weight="900" fill="#fff" letter-spacing="-3">${label}</text>
  <text x="84" y="462" font-family="${FONT}" font-size="132" font-weight="900" fill="url(#accent)" letter-spacing="-3">#${pad(index)}</text>
  <rect x="84" y="508" width="150" height="10" rx="5" fill="url(#accent)"/>
${caption(`Placeholder · zameni fajlom u public/works/ (${file})`, 84, 640)}`;
  return frame({ width: 1280, height: 720, c1, c2, body });
}

function webSvg({ index, file, palette }) {
  const [c1, c2] = palette;
  const body = `  <rect x="130" y="70" width="1020" height="580" rx="26" fill="#0d0817" stroke="#fff" stroke-opacity="0.14" stroke-width="2"/>
  <rect x="130" y="70" width="1020" height="62" rx="26" fill="#fff" fill-opacity="0.05"/>
  <circle cx="170" cy="101" r="9" fill="#fb7185"/><circle cx="200" cy="101" r="9" fill="#fbbf24"/><circle cx="230" cy="101" r="9" fill="#34d399"/>
  <rect x="330" y="85" width="620" height="32" rx="16" fill="#fff" fill-opacity="0.07"/>
  <rect x="190" y="200" width="330" height="34" rx="17" fill="url(#accent)"/>
  <rect x="190" y="254" width="430" height="34" rx="17" fill="#fff" fill-opacity="0.85"/>
  <rect x="190" y="326" width="380" height="14" rx="7" fill="#fff" fill-opacity="0.25"/>
  <rect x="190" y="354" width="320" height="14" rx="7" fill="#fff" fill-opacity="0.25"/>
  <rect x="190" y="412" width="170" height="52" rx="26" fill="url(#accent)"/>
  <rect x="376" y="412" width="170" height="52" rx="26" fill="none" stroke="#fff" stroke-opacity="0.3" stroke-width="2"/>
  <rect x="700" y="180" width="390" height="300" rx="20" fill="url(#accent)" fill-opacity="0.35" stroke="#fff" stroke-opacity="0.15"/>
  <text x="895" y="350" text-anchor="middle" font-family="${FONT}" font-size="58" font-weight="900" fill="#fff">WEB #${pad(index)}</text>
  <rect x="190" y="530" width="270" height="80" rx="16" fill="#fff" fill-opacity="0.05"/>
  <rect x="505" y="530" width="270" height="80" rx="16" fill="#fff" fill-opacity="0.05"/>
  <rect x="820" y="530" width="270" height="80" rx="16" fill="#fff" fill-opacity="0.05"/>
${caption(`Placeholder · zameni mockup-om u public/works/ (${file})`, 130, 694, 24)}`;
  return frame({ width: 1280, height: 720, c1, c2, body });
}

function beforeAfterSvg({ after }) {
  if (after) {
    const body = `  <circle cx="1000" cy="360" r="212" fill="#fff" fill-opacity="0.08" stroke="url(#accent)" stroke-width="12"/>
  ${EMBLEMS.thumb}
  <text x="84" y="300" font-family="${FONT}" font-size="128" font-weight="900" fill="#fff" letter-spacing="-4">NOVI</text>
  <text x="84" y="440" font-family="${FONT}" font-size="128" font-weight="900" fill="url(#accent)" letter-spacing="-4">THUMBNAIL</text>
  <rect x="84" y="492" width="300" height="74" rx="37" fill="url(#accent)"/>
  <text x="234" y="542" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="900" fill="#fff">CTR 9,1%</text>
${caption("Placeholder · public/works/after.svg", 84, 660)}`;
    return frame({ width: 1280, height: 720, c1: "#8b5cf6", c2: "#ec4899", body });
  }
  const body = `  <circle cx="1000" cy="360" r="150" fill="#fff" fill-opacity="0.04" stroke="#8a8a94" stroke-opacity="0.5" stroke-width="4"/>
  <g transform="translate(906 262) scale(7.8)"><path d="${GHOST_PATH}" fill="#8a8a94" fill-opacity="0.55"/></g>
  <text x="84" y="330" font-family="${FONT}" font-size="64" font-weight="400" fill="#b4b4bd" fill-opacity="0.8">stari thumbnail</text>
  <text x="84" y="400" font-family="${FONT}" font-size="40" font-weight="400" fill="#b4b4bd" fill-opacity="0.55">sitan tekst, bez kontrasta, bez priče</text>
  <text x="84" y="520" font-family="${FONT}" font-size="34" font-weight="600" fill="#b4b4bd" fill-opacity="0.6">CTR 3,8%</text>
${caption("Placeholder · public/works/before.svg", 84, 660)}`;
  return frame({ width: 1280, height: 720, c1: "#6b6b76", c2: "#4a4a55", body, dull: true });
}

/* ------------------------------ Portret ------------------------------ */

function portraitSvg() {
  const body = `  <circle cx="400" cy="390" r="140" fill="#fff" fill-opacity="0.14"/>
  <path d="M110 1000C110 760 240 640 400 640s290 120 290 360z" fill="#fff" fill-opacity="0.14"/>
  <text x="400" y="120" text-anchor="middle" font-family="${FONT}" font-size="44" font-weight="900" fill="#fff" letter-spacing="2">OGNJEN BLAŽIĆ</text>
  <text x="400" y="168" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="600" fill="#fff" fill-opacity="0.7">Ovde ide fotografija</text>
  <text x="400" y="950" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="600" fill="#fff" fill-opacity="0.75">Zameni: public/images/ognjen.svg</text>`;
  return frame({ width: 800, height: 1000, c1: "#8b5cf6", c2: "#ec4899", body });
}

/* ------------------------- Screenshot poruka ------------------------- */

function messageSvg({ index, height, palette }) {
  const [c1, c2] = palette;
  const rows = Math.max(2, Math.floor((height - 210) / 78));
  const widths = [380, 300, 440, 260, 400, 340];
  let bubbles = "";
  for (let i = 0; i < rows; i += 1) {
    const w = widths[(i + index) % widths.length];
    const mine = i === rows - 1;
    const x = mine ? 720 - 40 - w : 40;
    const y = 120 + i * 78;
    bubbles += `  <rect x="${x}" y="${y}" width="${w}" height="58" rx="22" fill="${mine ? "url(#accent)" : "#fff"}" fill-opacity="${mine ? 0.85 : 0.08}"/>
  <rect x="${x + 22}" y="${y + 23}" width="${w - 80}" height="12" rx="6" fill="#fff" fill-opacity="${mine ? 0.85 : 0.35}"/>
`;
  }
  const body = `  <rect width="720" height="92" fill="#fff" fill-opacity="0.05"/>
  <circle cx="64" cy="46" r="24" fill="url(#accent)"/>
  <rect x="104" y="28" width="180" height="14" rx="7" fill="#fff" fill-opacity="0.75"/>
  <rect x="104" y="52" width="110" height="10" rx="5" fill="#fff" fill-opacity="0.3"/>
${bubbles}  <text x="360" y="${height - 34}" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="600" fill="#fff" fill-opacity="0.7">Screenshot poruke #${pad(index)} · public/messages/msg-${pad(index)}.svg</text>`;
  return frame({ width: 720, height, c1, c2, body });
}

/* ------------------------------ Glavni deo ----------------------------- */

const files = [];

const groups = [
  { kind: "thumb", prefix: "thumb", label: "THUMBNAIL", count: 6 },
  { kind: "video", prefix: "video", label: "VIDEO EDIT", count: 3 },
  { kind: "motion", prefix: "motion", label: "MOTION", count: 3 },
  { kind: "brand", prefix: "brand", label: "BRANDING", count: 3 },
];

let paletteIndex = 0;
for (const group of groups) {
  for (let i = 1; i <= group.count; i += 1) {
    const file = `${group.prefix}-${pad(i)}.svg`;
    const palette = PALETTES[paletteIndex % PALETTES.length];
    paletteIndex += 1;
    files.push([
      `works/${file}`,
      workSvg({ kind: group.kind, label: group.label, index: i, file, palette }),
    ]);
  }
}

for (let i = 1; i <= 3; i += 1) {
  const file = `web-${pad(i)}.svg`;
  files.push([`works/${file}`, webSvg({ index: i, file, palette: PALETTES[(i + 1) % PALETTES.length] })]);
}

files.push(["works/before.svg", beforeAfterSvg({ after: false })]);
files.push(["works/after.svg", beforeAfterSvg({ after: true })]);
files.push(["images/ognjen.svg", portraitSvg()]);

const messageHeights = [440, 520, 400, 480, 440, 520];
messageHeights.forEach((height, i) => {
  files.push([
    `messages/msg-${pad(i + 1)}.svg`,
    messageSvg({ index: i + 1, height, palette: PALETTES[i % PALETTES.length] }),
  ]);
});

for (const [relative, content] of files) {
  const target = path.join(publicDir, relative);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content, "utf8");
}

console.log(`Generisano ${files.length} placeholder slika u ${publicDir}`);
