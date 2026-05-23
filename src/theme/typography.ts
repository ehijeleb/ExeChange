import type { TextStyle } from 'react-native';

// Font family keys. These match the names the fonts are registered under in the
// root layout's `useFonts` call (and the expo-font config plugin). Each weight
// is its own file, so we set `fontFamily` and deliberately omit `fontWeight` —
// mixing the two causes faux-bold / fallback glitches on Android.
export const fonts = {
  regular: 'CabinetGrotesk-Regular',
  medium: 'CabinetGrotesk-Medium',
  bold: 'CabinetGrotesk-Bold',
} as const;

// Type scale from the design system (section 3):
// display 32 / heading 24 / subheading 20 / title 16 bold / body 16 /
// label 14 / caption 12. Headings use weight 700, medium emphasis 500, body 400.
export const typography = {
  display: {
    fontFamily: fonts.bold,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -1,
  },
  heading: {
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 30,
  },
  subheading: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 26,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 22,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 22,
  },
  bodyMedium: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 22,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 20,
  },
  caption: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
  },
} satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;
