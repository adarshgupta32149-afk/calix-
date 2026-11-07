/**
 * Every colour in Cali. Plain data and maths, no React Native import, so the theme, the data files
 * and `node scripts/contrast.mjs` all read the same values.
 *
 * A template is a whole look. Its ground (background, panels, borders, bars, text) is generated
 * from one hue in OKLCH at evenly spaced lightness steps, so every panel is visibly related to the
 * next and the steps feel even to the eye. Then come an accent and meaning colours picked to sit
 * with that ground. DEFAULT_TEMPLATE is what ships; on the web `…#name` previews another.
 *
 * The rules are the same in every template:
 * - `brand` means "tap this", "selected", "progress" and "you". The only filled button colour.
 * - `heart` means likes, unread counts and live. Nothing else.
 * - `learn` means learning: guides, videos, the Learn tab. Nothing else.
 * - `gold` means rank and Pro. `success` means done. `danger` means an error.
 * - Everything else is the ground and its text. No pastels, no violet, no rainbow per item.
 * Grounds are never pure black or pure white, and text is never pure white or pure black, which is
 * easier on the eyes over a long session. `scripts/contrast.mjs` checks every template.
 */

// ---- OKLCH to sRGB --------------------------------------------------------------------------

function oklch(L: number, C: number, hueDeg: number): string {
  const h = (hueDeg * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return (
    '#' +
    lin
      .map((c) => {
        const v = c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
        return Math.round(Math.min(1, Math.max(0, v)) * 255)
          .toString(16)
          .padStart(2, '0');
      })
      .join('')
      .toUpperCase()
  );
}

/** `#RRGGBB` at an opacity, as an rgba() string. */
export function alpha(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}

// ---- Grounds ---------------------------------------------------------------------------------

type GroundSpec = { mode: 'dark' | 'light'; hue: number; chroma: number; lightness: number };

/**
 * One hue, fixed lightness steps. Dark grounds rise in even steps from the background; chroma eases
 * off as panels get lighter so they never turn muddy. Light grounds put white-ish cards on a
 * slightly darker floor.
 */
function ground({ mode, hue, chroma: C, lightness: L }: GroundSpec) {
  if (mode === 'dark') {
    const step = 0.04;
    return {
      deep: oklch(L - 0.05, C, hue),
      bg: oklch(L, C, hue),
      bar: oklch(L + 0.025, C, hue),
      surface: oklch(L + step, C * 0.95, hue),
      surfaceRaised: oklch(L + step * 2, C * 0.9, hue),
      surfaceHigh: oklch(L + step * 3, C * 0.85, hue),
      border: oklch(L + step * 4, C * 0.8, hue),
      panelHi: oklch(L + step * 3, C * 1.15, hue),
      panelMid: oklch(L + step * 1.5, C * 1.1, hue),
      text: oklch(0.97, Math.min(C, 0.012), hue),
      muted: oklch(0.84, Math.min(C, 0.03), hue),
      faint: oklch(0.76, Math.min(C, 0.035), hue),
    };
  }
  return {
    deep: oklch(L - 0.06, C, hue),
    bg: oklch(L, C, hue),
    bar: oklch(0.995, C * 0.5, hue),
    surface: oklch(0.995, C * 0.4, hue),
    surfaceRaised: oklch(L - 0.022, C, hue),
    surfaceHigh: oklch(L - 0.045, C, hue),
    border: oklch(L - 0.11, C * 1.2, hue),
    panelHi: oklch(L - 0.05, C * 1.6, hue),
    panelMid: oklch(L - 0.025, C * 1.4, hue),
    text: oklch(0.22, Math.min(C * 2, 0.02), hue),
    muted: oklch(0.42, Math.min(C * 2, 0.03), hue),
    faint: oklch(0.49, Math.min(C * 2, 0.03), hue),
  };
}

// ---- Templates -------------------------------------------------------------------------------

type Accents = {
  brand: string;
  brandHi: string;
  brandLo: string;
  /** The brand as words on the ground (lighter on dark, deeper on light, where needed). */
  brandText: string;
  onBrand: string;
  onBrandMuted: string;
  heart: string;
  heartFill: string;
  onHeart: string;
  learn: string;
  onLearn: string;
  gold: string;
  onGold: string;
  success: string;
  danger: string;
  /** Poster surfaces: a light card and its ink. */
  light: string;
  onLight: string;
};

type Template = { label: string; story: string; ground: GroundSpec; accents: Accents };

export const TEMPLATES = {
  tide: {
    label: 'Tide',
    story: 'Coral on a dim teal, like a beach session at dusk. Opposite colours, so the coral glows without shouting.',
    ground: { mode: 'dark', hue: 205, chroma: 0.04, lightness: 0.25 },
    accents: {
      brand: '#FF6B4A',
      brandHi: '#FF8B70',
      brandLo: '#F2552F',
      brandText: '#FFA48E',
      onBrand: '#1E0702',
      onBrandMuted: '#5E1D0B',
      heart: '#FF6FA0',
      heartFill: '#D61F64',
      onHeart: '#FFFFFF',
      learn: '#93D8FF',
      onLearn: '#03141F',
      gold: '#FFD66B',
      onGold: '#1E1600',
      success: '#6BE4A8',
      danger: '#FFA3A3',
      light: '#F3EFE6',
      onLight: '#0B1A1C',
    },
  },
  concrete: {
    label: 'Concrete',
    story: 'Bumper-plate red on warm concrete grey: the park, the bars and the plates. Neutral ground, so the one red does all the talking.',
    ground: { mode: 'dark', hue: 70, chroma: 0.008, lightness: 0.25 },
    accents: {
      brand: '#FF5545',
      brandHi: '#FF7366',
      brandLo: '#F2382A',
      brandText: '#FFA49A',
      onBrand: '#1F0300',
      onBrandMuted: '#5E1209',
      heart: '#FF6FB1',
      heartFill: '#C2185B',
      onHeart: '#FFFFFF',
      learn: '#7FD6FF',
      onLearn: '#03141F',
      gold: '#FFD34D',
      onGold: '#1E1600',
      success: '#6BE49B',
      danger: '#FFA8A8',
      light: '#F2F0EC',
      onLight: '#1A1917',
    },
  },
  chalk: {
    label: 'Chalk',
    story: 'Cobalt on chalk white: bright and crisp for daytime, like a lined track on a clear morning.',
    ground: { mode: 'light', hue: 250, chroma: 0.006, lightness: 0.955 },
    accents: {
      brand: '#1F4FE0',
      brandHi: '#3D6BF0',
      brandLo: '#1843C4',
      brandText: '#1A46CC',
      onBrand: '#FFFFFF',
      onBrandMuted: '#D3DEFF',
      heart: '#D81B4F',
      heartFill: '#D81B4F',
      onHeart: '#FFFFFF',
      learn: '#00636B',
      onLearn: '#FFFFFF',
      gold: '#774E00',
      onGold: '#FFFFFF',
      success: '#0D6636',
      danger: '#B3261E',
      light: '#FFFFFF',
      onLight: '#14161C',
    },
  },
  oxblood: {
    label: 'Oxblood',
    story: 'Saffron on a dim oxblood: the old-school boxing-gym look, warm and loud, still calm at night.',
    ground: { mode: 'dark', hue: 20, chroma: 0.045, lightness: 0.24 },
    accents: {
      brand: '#FF9F1C',
      brandHi: '#FFB84D',
      brandLo: '#F08C00',
      brandText: '#FFBE5C',
      onBrand: '#1F1000',
      onBrandMuted: '#5C3400',
      heart: '#FF6E96',
      heartFill: '#D61F57',
      onHeart: '#FFFFFF',
      learn: '#5DE0D2',
      onLearn: '#03191A',
      gold: '#FFE38F',
      onGold: '#211800',
      success: '#6BE4A0',
      danger: '#FF9187',
      light: '#FBF0E4',
      onLight: '#1F0B06',
    },
  },
  cocoa: {
    label: 'Cocoa',
    story: 'Hot pink on warm cocoa, like one neon sign in a late-night café. Cosy ground, one loud colour.',
    ground: { mode: 'dark', hue: 50, chroma: 0.025, lightness: 0.24 },
    accents: {
      brand: '#FF2E88',
      brandHi: '#FF5FA3',
      brandLo: '#EE1C79',
      brandText: '#FFA0CB',
      onBrand: '#1A0010',
      onBrandMuted: '#5A0030',
      heart: '#FF6A6A',
      heartFill: '#C62828',
      onHeart: '#FFFFFF',
      learn: '#5ADBCF',
      onLearn: '#03181A',
      gold: '#FFD15C',
      onGold: '#1E1500',
      success: '#6BE4A0',
      danger: '#FF9187',
      light: '#F7EDE4',
      onLight: '#1A0E0A',
    },
  },
} satisfies Record<string, Template>;

export type TemplateName = keyof typeof TEMPLATES;

/** The template the app ships with. */
export const DEFAULT_TEMPLATE: TemplateName = 'tide';

/**
 * The template in use. On the web a link can pick one for previewing (`…#chalk`), and the choice is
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

export function makeColors(name: TemplateName) {
  const t: Template = TEMPLATES[name];
  const g = ground(t.ground);
  const a = t.accents;
  const isLight = t.ground.mode === 'light';
  return {
    isLight,
    deep: g.deep,
    bg: g.bg,
    surface: g.surface,
    surfaceRaised: g.surfaceRaised,
    surfaceHigh: g.surfaceHigh,
    border: g.border,
    panelHi: g.panelHi,
    panelMid: g.panelMid,
    /** Older names for the surfaces, kept so every screen picks up the template. */
    card: g.surface,
    cardRaised: g.surfaceRaised,
    navy: g.bar,
    navyPanel: g.surface,
    drawer: g.bar,

    text: g.text,
    muted: g.muted,
    faint: g.faint,
    /** Text and icons laid over photos and video: always light, whatever the template. */
    onImage: '#FFFFFF',

    brand: a.brand,
    brandHi: a.brandHi,
    brandLo: a.brandLo,
    brandText: a.brandText,
    brandSoft: alpha(a.brand, isLight ? 0.1 : 0.16),
    brandGlow: alpha(a.brand, 0.22),
    brandLine: alpha(a.brand, 0.35),
    onBrand: a.onBrand,
    onBrandMuted: a.onBrandMuted,

    /** Older names: the first accent ("frost") and the warm accent ("ember") are now the brand. */
    frostHi: a.brandHi,
    frost: a.brand,
    frostLo: a.brandLo,
    onFrost: a.onBrand,
    onFrostMuted: a.onBrandMuted,
    accent: a.brand,
    accentInk: a.onBrand,
    ember: a.brandText,
    emberSoft: alpha(a.brand, 0.16),

    light: a.light,
    onLight: a.onLight,

    heart: a.heart,
    heartFill: a.heartFill,
    onHeart: a.onHeart,
    learn: a.learn,
    learnSoft: alpha(a.learn, 0.14),
    onLearn: a.onLearn,
    gold: a.gold,
    onGold: a.onGold,
    success: a.success,
    live: a.success,
    danger: a.danger,
    dangerFill: alpha(a.danger, 0.12),

    /** Older names for the old blue accents, now the learning colour. */
    glow: a.learn,
    glowSoft: alpha(a.learn, 0.14),
    blue: a.learn,
    sky: a.learn,
    violet: a.learn,
  };
}

export const colors = makeColors(ACTIVE_TEMPLATE);
