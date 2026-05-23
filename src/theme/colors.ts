// Colour tokens — the single source of truth for the app palette.
// Do not use raw hex codes in screens or components; reference these instead.
export const colors = {
  /** Primary buttons, headings, active nav, brand. */
  primary: '#00523d',
  /** Prices, highlights, success states. */
  accent: '#00c897',
  /** Section backgrounds, banner blocks, chips. */
  mint: '#e0fff7',
  /** Light text on dark / photo overlays. */
  mintText: '#d1feff',
  /** Primary text. */
  ink: '#001919',
  /** Body copy. */
  inkSoft: '#000505',
  /** Inactive nav labels, secondary text. */
  muted: '#738c88',
  /** Errors, expired states, destructive actions. */
  danger: '#ff3e41',
  /** Input / code-box fill. */
  fieldFill: '#f4f6f5',
  /** Screen and card background. */
  surface: '#ffffff',
} as const;

export type ColorToken = keyof typeof colors;
