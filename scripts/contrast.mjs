// Checks every text/background pair the colour rules allow, for every template in src/palette.ts,
// using WCAG 2 contrast. Run: node scripts/contrast.mjs   (exits 1 if any pair fails)
// Needs Node 22.18+ (it imports the TypeScript palette directly).
import { TEMPLATES, ACTIVE_TEMPLATE, makeColors } from '../src/palette.ts';

const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (h) => { const n = parseInt(h.slice(1), 16); return 0.2126 * lin(n >> 16) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const surfaces = ['bg', 'surface', 'surfaceRaised', 'surfaceHigh'];
const rules = [
  // [foreground, backgrounds, minimum, what it is]
  ['text', surfaces, 7, 'body text'],
  ['muted', surfaces, 4.5, 'secondary text'],
  ['faint', surfaces, 4.5, 'labels and meta'],
  ['brandText', surfaces, 4.5, 'brand-coloured words and links'],
  ['brand', surfaces, 3, 'brand icons and large text'],
  ['learn', surfaces, 4.5, 'teal learning labels'],
  ['heart', surfaces, 3, 'like icon'],
  ['gold', surfaces, 4.5, 'rank and Pro'],
  ['success', surfaces, 4.5, 'done state'],
  ['danger', surfaces, 4.5, 'errors'],
  ['onBrand', ['brand', 'brandHi', 'brandLo'], 4.5, 'label on a brand button'],
  ['onBrandMuted', ['brand'], 3, 'quiet label on a brand card'],
  ['onHeart', ['heartFill'], 4.5, 'count on a red badge'],
  ['onGold', ['gold'], 4.5, 'label on gold'],
  ['onLearn', ['learn'], 4.5, 'label on teal'],
  ['onLight', ['light'], 7, 'text on a light poster'],
  ['text', ['panelHi', 'panelMid'], 7, 'text on a featured panel'],
  ['muted', ['panelHi', 'panelMid'], 4.5, 'secondary text on a featured panel'],
  ['brandText', ['panelHi', 'panelMid'], 4.5, 'brand words on a featured panel'],
];

let fails = 0;
for (const name of Object.keys(TEMPLATES)) {
  const c = makeColors(name);
  let brandFails = 0;
  const lines = [];
  for (const [fg, bgs, min, what] of rules) {
    for (const bg of bgs) {
      if (!c[fg]?.startsWith('#') || !c[bg]?.startsWith('#')) throw new Error(`${fg} or ${bg} is not a #RRGGBB colour`);
      const r = ratio(c[fg], c[bg]);
      if (r < min) { brandFails++; lines.push(`  FAIL ${r.toFixed(2)}:1 (need ${min}) ${fg} on ${bg}  ${what}`); }
    }
  }
  fails += brandFails;
  console.log(`${name === ACTIVE_TEMPLATE ? '*' : ' '} ${TEMPLATES[name].label.padEnd(13)} ${brandFails ? `${brandFails} pair(s) fail` : 'all pairs pass'}`);
  lines.forEach((l) => console.log(l));
}
console.log(fails ? `\n${fails} pair(s) fail` : '\nall pairs pass for every template (* = in use)');
process.exit(fails ? 1 : 0);
