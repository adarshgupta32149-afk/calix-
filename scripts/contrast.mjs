// Checks every text/background pair the design rules allow, using WCAG 2 contrast.
// Run: node scripts/contrast.mjs   (exits 1 if any pair fails)
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../src/theme.ts', import.meta.url), 'utf8');
const hex = (key) => {
  const m = src.match(new RegExp(`\\b${key}: '(#[0-9A-Fa-f]{6})'`));
  if (!m) throw new Error(`theme.ts has no hex colour for ${key}`);
  return m[1];
};
const lin = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (h) => { const n = parseInt(h.slice(1), 16); return 0.2126 * lin(n >> 16) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const surfaces = ['bg', 'surface', 'surfaceRaised', 'surfaceHigh'];
const rules = [
  // [foreground, backgrounds, minimum, what it is]
  ['text', surfaces, 7, 'body text'],
  ['muted', surfaces, 4.5, 'secondary text'],
  ['faint', surfaces, 4.5, 'labels and meta'],
  ['brandText', surfaces, 4.5, 'orange words and links'],
  ['brand', surfaces, 3, 'orange icons and large text'],
  ['learn', surfaces, 4.5, 'teal learning labels'],
  ['heart', surfaces, 3, 'like icon'],
  ['gold', surfaces, 4.5, 'rank and Pro'],
  ['success', surfaces, 4.5, 'done state'],
  ['danger', surfaces, 4.5, 'errors'],
  ['onBrand', ['brand'], 4.5, 'label on orange button'],
  ['onHeart', ['heartFill'], 4.5, 'count on red badge'],
  ['onGold', ['gold'], 4.5, 'label on gold'],
  ['onLearn', ['learn'], 4.5, 'label on teal'],
  ['onLight', ['light'], 7, 'text on light poster'],
];
let fails = 0;
for (const [fg, bgs, min, what] of rules) {
  for (const bg of bgs) {
    const r = ratio(hex(fg), hex(bg));
    const ok = r >= min;
    if (!ok) fails++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${r.toFixed(2).padStart(5)}:1 (need ${min}) ${fg} on ${bg}  ${what}`);
  }
}
console.log(fails ? `\n${fails} pair(s) fail` : '\nall pairs pass');
process.exit(fails ? 1 : 0);
