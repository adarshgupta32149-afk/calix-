import { Platform } from 'react-native';

import { colors } from './palette';

/** All colour values and the rules for using them live in ./palette. */
export { ACTIVE_TEMPLATE, TEMPLATES, alpha, colors } from './palette';

/** A featured panel: navy, lit from the top left. */
export const panelGradient = [colors.panelHi, colors.panelMid, colors.surface] as const;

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
