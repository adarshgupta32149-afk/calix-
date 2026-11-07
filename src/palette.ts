/**
 * Every colour in Cali. Plain data, no React Native import, so the theme, the data files and
 * `node scripts/contrast.mjs` all read the same values.
 *
 * Rules (keep to them; this is what stops the app looking generic):
 * - The brand colour means "tap this", "selected", "progress" and "you". It is the only filled
 *   button colour. Words in the brand colour use `brandText`.
 * - `heart` means likes, unread counts and live. Nothing else.
 * - `learn` (teal) means learning: guides, videos, the Learn tab. Nothing else.
 * - `gold` means rank and Pro. `success` means done. `danger` means an error.
 * - Everything else is navy surfaces and white text. No pastels, no violet, no rainbow per item.
 *
 * To try another brand colour, change ACTIVE_BRAND. Each brand also says which meaning colours it
 * has to move out of the way (pink brand: likes become plain red, and so on).
 */

type Brand = {
  label: string;
  brand: string;
  brandHi: string;
  brandLo: string;
  /** The brand colour as words on navy (lighter where the brand itself is too dark for text). */
  brandText: string;
  onBrand: string;
  onBrandMuted: string;
  /** Meaning colours that would clash with this brand. */
  heart?: string;
  heartFill?: string;
  gold?: string;
  onGold?: string;
};

export const BRANDS = {
  /** Rani pink: the pink of Indian textiles and truck art, and the race leader's jersey in cycling. */
  rani: {
    label: 'Rani pink',
    brand: '#FF2E88',
    brandHi: '#FF5FA3',
    brandLo: '#EE1C79',
    brandText: '#FF5FA3',
    onBrand: '#1A0010',
    onBrandMuted: '#5A0030',
    heart: '#FF4A4A',
    heartFill: '#D42020',
  },
  /** Haldi: turmeric yellow. */
  haldi: {
    label: 'Haldi yellow',
    brand: '#FFC21F',
    brandHi: '#FFD45C',
    brandLo: '#E6A800',
    brandText: '#FFC21F',
    onBrand: '#1C1300',
    onBrandMuted: '#5A4100',
    gold: '#E4DED0',
    onGold: '#1A1712',
  },
  /** Jade: a vivid green-teal. */
  jade: {
    label: 'Jade',
    brand: '#14E0A6',
    brandHi: '#5EF0C4',
    brandLo: '#00C28B',
    brandText: '#2FE8B4',
    onBrand: '#00170F',
    onBrandMuted: '#00553A',
  },
  orange: {
    label: 'Orange',
    brand: '#FF5A1F',
    brandHi: '#FF8547',
    brandLo: '#E0430B',
    brandText: '#FF7A3D',
    onBrand: '#170802',
    onBrandMuted: '#4A1704',
  },
} satisfies Record<string, Brand>;

export type BrandName = keyof typeof BRANDS;
export const ACTIVE_BRAND: BrandName = 'rani';

/** `#RRGGBB` at an opacity, as an rgba() string. */
export function alpha(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}

export function makeColors(name: BrandName) {
  const b: Brand = BRANDS[name];
  const heart = b.heart ?? '#FF3B6B';
  return {
    // Canvas and solid surfaces, lightest last. Elevation is a lighter navy, never a see-through panel.
    bg: '#070B16',
    surface: '#0F1730',
    surfaceRaised: '#16203D',
    surfaceHigh: '#1E2A4C',
    /** Older names for the surfaces, kept so every screen picks up the new values. */
    card: '#0F1730',
    cardRaised: '#16203D',
    border: '#26345A',
    navy: '#0B1324',
    navyPanel: '#0F1730',
    drawer: '#0B1324',

    // Text.
    text: '#F4F6FB',
    muted: '#B3BCD0',
    faint: '#929DB8',

    // Brand: action, selection, progress.
    brand: b.brand,
    brandHi: b.brandHi,
    brandLo: b.brandLo,
    brandText: b.brandText,
    brandSoft: alpha(b.brand, 0.16),
    brandGlow: alpha(b.brand, 0.22),
    brandLine: alpha(b.brand, 0.35),
    onBrand: b.onBrand,
    onBrandMuted: b.onBrandMuted,

    /** Older names: the first accent ("frost") and the warm accent ("ember") are now the brand. */
    frostHi: b.brandHi,
    frost: b.brand,
    frostLo: b.brandLo,
    onFrost: b.onBrand,
    onFrostMuted: b.onBrandMuted,
    accent: b.brand,
    accentInk: b.onBrand,
    ember: b.brandText,
    emberSoft: alpha(b.brand, 0.16),

    // A light surface for poster cards (dark ink on it).
    light: '#F2EEE8',
    onLight: '#170802',

    // Meaning colours.
    heart,
    heartFill: b.heartFill ?? '#D4114A',
    onHeart: '#FFFFFF',
    learn: '#1FD1E0',
    learnSoft: 'rgba(31,209,224,0.14)',
    onLearn: '#03181B',
    gold: b.gold ?? '#FFC93D',
    onGold: b.onGold ?? '#1E1500',
    success: '#3DDC84',
    live: '#3DDC84',
    danger: '#FF7272',
    dangerFill: 'rgba(255,114,114,0.12)',

    /** Older names for the old blue accents, now the learning teal. */
    glow: '#1FD1E0',
    glowSoft: 'rgba(31,209,224,0.14)',
    blue: '#1FD1E0',
    sky: '#1FD1E0',
    violet: '#1FD1E0',
  };
}

export const colors = makeColors(ACTIVE_BRAND);
