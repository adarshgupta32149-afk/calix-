import { Platform } from 'react-native';

/**
 * Cali colour system: a deep navy canvas, one loud brand orange, and a few colours that each mean
 * exactly one thing. Every text pair is checked by `node scripts/contrast.mjs`.
 *
 * Rules (keep to them; this is what stops the app looking generic):
 * - Orange (`brand`) means "tap this", "selected", "progress" and "you". It is the only filled
 *   button colour. Words in orange use `brandText`.
 * - Red-pink (`heart`) means likes, unread counts and live. Nothing else.
 * - Teal (`learn`) means learning: guides, videos, the Learn tab. Nothing else.
 * - Gold means rank and Pro. Green (`success`) means done. Red (`danger`) means an error.
 * - Everything else is navy surfaces and white text. No pastels, no violet, no rainbow per item;
 *   colour comes from photos and from the one orange.
 */
export const colors = {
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

  // Brand orange: action, selection, progress.
  brand: '#FF5A1F',
  brandHi: '#FF8547',
  brandLo: '#E0430B',
  /** Orange for words (links, kickers, numbers) on navy. */
  brandText: '#FF7A3D',
  brandSoft: 'rgba(255,90,31,0.16)',
  /** Ink on orange. */
  onBrand: '#170802',
  onBrandMuted: '#4A1704',

  /** Older names: the old pale-grey accent ("frost") is now the orange. */
  frostHi: '#FF8547',
  frost: '#FF5A1F',
  frostLo: '#E0430B',
  onFrost: '#170802',
  onFrostMuted: '#4A1704',
  accent: '#FF5A1F',
  accentInk: '#170802',
  ember: '#FF7A3D',
  emberSoft: 'rgba(255,90,31,0.16)',

  // A light surface for poster cards (dark ink on it).
  light: '#F2EEE8',
  onLight: '#170802',

  // Meaning colours.
  heart: '#FF3B6B',
  heartFill: '#D4114A',
  onHeart: '#FFFFFF',
  learn: '#1FD1E0',
  learnSoft: 'rgba(31,209,224,0.14)',
  onLearn: '#03181B',
  gold: '#FFC93D',
  onGold: '#1E1500',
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

/** A featured panel: navy, lit from the top left. */
export const panelGradient = ['#1C2950', '#141E3C', '#0E1730'] as const;

/** The brand fill. Solid on purpose: buttons and active states are never a gradient. */
export const frostGradient = [colors.brand, colors.brand] as const;

/** Body text: Manrope. Display (titles, numbers): Barlow Condensed. */
export const font = 'Manrope';
/**
 * `displayFace` is the name the font file is registered under; `display` is what text uses.
 * Barlow Condensed only covers Latin. On the web a fallback stack keeps Cyrillic, Greek and other
 * scripts in a bold condensed sans instead of the browser's default serif.
 */
export const displayFace = 'BarlowCondensed';
export const display = Platform.OS === 'web' ? `${displayFace}, "Arial Narrow", "Roboto Condensed", "Noto Sans", system-ui, sans-serif` : displayFace;

export const radius = { sm: 12, md: 18, lg: 24, pill: 999 };
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

/** Room to leave at the bottom of tab screens so content clears the floating tab bar. */
export const TAB_BAR_SPACE = 120;
