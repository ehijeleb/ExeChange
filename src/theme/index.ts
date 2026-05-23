export { colors } from './colors';
export type { ColorToken } from './colors';
export { fonts, typography } from './typography';
export type { TypographyVariant } from './typography';
export { spacing, radii } from './spacing';
export type { Spacing } from './spacing';

import { colors } from './colors';
import { fonts, typography } from './typography';
import { spacing, radii } from './spacing';

// Convenience aggregate for ergonomic `theme.colors.primary` access.
export const theme = {
  colors,
  fonts,
  typography,
  spacing,
  radii,
} as const;

// Minimum tap target per the accessibility bar (section 9).
export const MIN_TAP_TARGET = 44;
