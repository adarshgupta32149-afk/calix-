/**
 * Every colour in Cali. Plain data, no React Native import, so the theme, the data files and
 * `node scripts/contrast.mjs` all read the same values.
 *
 * A template is a whole look: the ground (background, surfaces, text tint) and the colours that
 * go with it. DEFAULT_TEMPLATE is what ships; on the web `…#name` previews another. Every template keeps the same rules:
 * - `brand` means "tap this", "selected", "progress" and "you". The only filled button colour.
 * - `heart` means likes, unread counts and live. Nothing else.
 * - `learn` means learning: guides, videos, the Learn tab. Nothing else.
 * - `gold` means rank and Pro. `success` means done. `danger` means an error.
 * - Everything else is the ground and its text. No pastels, no violet, no rainbow per item.
 * Grounds are tinted darks, never pure black, and text is a warm or cool off-white, never pure
 * white: easier on the eyes over a long session. `scripts/contrast.mjs` checks every template.
 */

type Template = {
  label: string;
  /** One line on what the colours are and why they go together. */
  story: string;
  // The ground, darkest first.
  deep: string;
  bg: string;
  surface: string;
  surfaceRaised: string;
  surfaceHigh: string;
  border: string;
  /** The tab bar and other bars that float above content. */
  bar: string;
  /** Featured panel gradient, lit from the top left. */
  panelHi: string;
  panelMid: string;
  text: string;
  muted: string;
  faint: string;
  // The brand and its inks.
  brand: string;
  brandHi: string;
  brandLo: string;
  brandText: string;
  onBrand: string;
  onBrandMuted: string;
  // Meaning colours, chosen per template so none of them clash with the brand or the ground.
  heart: string;
  heartFill: string;
  learn: string;
  onLearn: string;
  gold: string;
  onGold: string;
  success: string;
  danger: string;
  /** A light poster surface and its ink. */
  light: string;
  onLight: string;
};

export const TEMPLATES = {
  /** The first look: navy with Rani pink. Kept for comparison. */
  midnight: {
    label: 'Midnight',
    story: 'Navy ground, Rani pink accent.',
    deep: '#03060D',
    bg: '#070B16',
    surface: '#0F1730',
    surfaceRaised: '#16203D',
    surfaceHigh: '#1E2A4C',
    border: '#26345A',
    bar: '#0B1324',
    panelHi: '#1C2950',
    panelMid: '#141E3C',
    text: '#F4F6FB',
    muted: '#B3BCD0',
    faint: '#929DB8',
    brand: '#FF2E88',
    brandHi: '#FF5FA3',
    brandLo: '#EE1C79',
    brandText: '#FF5FA3',
    onBrand: '#1A0010',
    onBrandMuted: '#5A0030',
    heart: '#FF4A4A',
    heartFill: '#D42020',
    learn: '#1FD1E0',
    onLearn: '#03181B',
    gold: '#FFC93D',
    onGold: '#1E1500',
    success: '#3DDC84',
    danger: '#FF7272',
    light: '#F2EEE8',
    onLight: '#170802',
  },
  /** Kesar: saffron on oxblood. */
  kesar: {
    label: 'Kesar',
    story: 'Saffron on a deep oxblood ground: the maroon and kesar of temple cloth and old Indian sports kits. Warm, loud and calm on the eyes at night.',
    deep: '#0F0405',
    bg: '#1C0B0D',
    surface: '#291315',
    surfaceRaised: '#351A1C',
    surfaceHigh: '#432325',
    border: '#5A3032',
    bar: '#220E10',
    panelHi: '#4A2321',
    panelMid: '#341917',
    text: '#FFF3EC',
    muted: '#DEC4BA',
    faint: '#C0A196',
    brand: '#FF9F1C',
    brandHi: '#FFB84D',
    brandLo: '#F08C00',
    brandText: '#FFB347',
    onBrand: '#1F1000',
    onBrandMuted: '#5C3400',
    heart: '#FF4D7D',
    heartFill: '#D61F57',
    learn: '#3DD6C6',
    onLearn: '#03191A',
    gold: '#FFE07A',
    onGold: '#211800',
    success: '#4FDB8F',
    danger: '#FF7B72',
    light: '#FBF0E4',
    onLight: '#1F0B06',
  },
  /** Chai: Rani pink on warm cocoa. */
  chai: {
    label: 'Chai',
    story: 'Rani pink on a warm cocoa ground, like a street-side chai stall at night: cosy brown, one hot neon sign.',
    deep: '#0A0706',
    bg: '#140F0D',
    surface: '#1E1714',
    surfaceRaised: '#28201C',
    surfaceHigh: '#342A25',
    border: '#46382F',
    bar: '#1A1411',
    panelHi: '#3A2B24',
    panelMid: '#28201C',
    text: '#FBF3EE',
    muted: '#D3C4BA',
    faint: '#B3A398',
    brand: '#FF2E88',
    brandHi: '#FF5FA3',
    brandLo: '#EE1C79',
    brandText: '#FF6BAA',
    onBrand: '#1A0010',
    onBrandMuted: '#5A0030',
    heart: '#FF5050',
    heartFill: '#D42424',
    learn: '#35D3C5',
    onLearn: '#03181A',
    gold: '#FFC93D',
    onGold: '#1E1500',
    success: '#4FDB8F',
    danger: '#FF7B72',
    light: '#F7EDE4',
    onLight: '#1A0E0A',
  },
  /** Monsoon: coral on deep teal ink. */
  monsoon: {
    label: 'Monsoon',
    story: 'Coral on a deep teal ink, like a rain-dark sea at dusk. Two opposite colours that sit calmly together.',
    deep: '#03120F',
    bg: '#071E22',
    surface: '#0C292E',
    surfaceRaised: '#13353B',
    surfaceHigh: '#1B4248',
    border: '#285459',
    bar: '#0A2428',
    panelHi: '#174149',
    panelMid: '#14383E',
    text: '#EEF7F5',
    muted: '#B4CDCA',
    faint: '#93B0AD',
    brand: '#FF6B4A',
    brandHi: '#FF8B70',
    brandLo: '#F2552F',
    brandText: '#FF9378',
    onBrand: '#1E0702',
    onBrandMuted: '#5E1D0B',
    heart: '#FF4D8D',
    heartFill: '#D61F64',
    learn: '#8FD6FF',
    onLearn: '#03141F',
    gold: '#FFD15C',
    onGold: '#1E1600',
    success: '#5BE0A0',
    danger: '#FF8080',
    light: '#F3EFE6',
    onLight: '#0B1A1C',
  },
  /** Jaipur: turquoise on terracotta. */
  jaipur: {
    label: 'Jaipur',
    story: 'Turquoise on a burnt terracotta ground: the blue-green doors of Rajasthan against its sun-baked walls. Opposite colours, so the turquoise glows.',
    deep: '#0E0604',
    bg: '#1A0D09',
    surface: '#26140E',
    surfaceRaised: '#311B14',
    surfaceHigh: '#3D231A',
    border: '#523126',
    bar: '#1F100B',
    panelHi: '#46281C',
    panelMid: '#321D15',
    text: '#FFF4EA',
    muted: '#DDC6B6',
    faint: '#BFA190',
    brand: '#1ED6C1',
    brandHi: '#5CE5D5',
    brandLo: '#13BFAA',
    brandText: '#3FE0CD',
    onBrand: '#02201C',
    onBrandMuted: '#07574D',
    heart: '#FF4D6A',
    heartFill: '#D61F40',
    learn: '#FF8FB8',
    onLearn: '#2A0414',
    gold: '#FFC94D',
    onGold: '#1E1500',
    success: '#A6E35F',
    danger: '#FF7B6B',
    light: '#FBEFE3',
    onLight: '#200E08',
  },
} satisfies Record<string, Template>;

export type TemplateName = keyof typeof TEMPLATES;
/** The template the app ships with. */
export const DEFAULT_TEMPLATE: TemplateName = 'monsoon';

/**
 * The template in use. On the web a link can pick one for previewing (`…#kesar`), and the choice is
 * remembered in this browser. Phones always use DEFAULT_TEMPLATE.
 */
function pickTemplate(): TemplateName {
  const isName = (v: unknown): v is TemplateName => typeof v === 'string' && Object.prototype.hasOwnProperty.call(TEMPLATES, v);
  try {
    const g = globalThis as { location?: { hash?: string }; localStorage?: { getItem(k: string): string | null; setItem(k: string, v: string): void } };
    const fromLink = g.location?.hash?.replace(/^#/, '');
    if (isName(fromLink)) {
      g.localStorage?.setItem('cali.template', fromLink);
      return fromLink;
    }
    const saved = g.localStorage?.getItem('cali.template');
    if (isName(saved)) return saved;
  } catch {
    // Storage can be blocked (private windows); the default is fine.
  }
  return DEFAULT_TEMPLATE;
}

export const ACTIVE_TEMPLATE: TemplateName = pickTemplate();

/** `#RRGGBB` at an opacity, as an rgba() string. */
export function alpha(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}

export function makeColors(name: TemplateName) {
  const t: Template = TEMPLATES[name];
  return {
    deep: t.deep,
    bg: t.bg,
    surface: t.surface,
    surfaceRaised: t.surfaceRaised,
    surfaceHigh: t.surfaceHigh,
    border: t.border,
    panelHi: t.panelHi,
    panelMid: t.panelMid,
    /** Older names for the surfaces, kept so every screen picks up the template. */
    card: t.surface,
    cardRaised: t.surfaceRaised,
    navy: t.bar,
    navyPanel: t.surface,
    drawer: t.bar,

    text: t.text,
    muted: t.muted,
    faint: t.faint,

    brand: t.brand,
    brandHi: t.brandHi,
    brandLo: t.brandLo,
    brandText: t.brandText,
    brandSoft: alpha(t.brand, 0.16),
    brandGlow: alpha(t.brand, 0.22),
    brandLine: alpha(t.brand, 0.35),
    onBrand: t.onBrand,
    onBrandMuted: t.onBrandMuted,

    /** Older names: the first accent ("frost") and the warm accent ("ember") are now the brand. */
    frostHi: t.brandHi,
    frost: t.brand,
    frostLo: t.brandLo,
    onFrost: t.onBrand,
    onFrostMuted: t.onBrandMuted,
    accent: t.brand,
    accentInk: t.onBrand,
    ember: t.brandText,
    emberSoft: alpha(t.brand, 0.16),

    light: t.light,
    onLight: t.onLight,

    heart: t.heart,
    heartFill: t.heartFill,
    onHeart: '#FFFFFF',
    learn: t.learn,
    learnSoft: alpha(t.learn, 0.14),
    onLearn: t.onLearn,
    gold: t.gold,
    onGold: t.onGold,
    success: t.success,
    live: t.success,
    danger: t.danger,
    dangerFill: alpha(t.danger, 0.12),

    /** Older names for the old blue accents, now the learning colour. */
    glow: t.learn,
    glowSoft: alpha(t.learn, 0.14),
    blue: t.learn,
    sky: t.learn,
    violet: t.learn,
  };
}

export const colors = makeColors(ACTIVE_TEMPLATE);
