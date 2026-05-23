// Spacing scale — multiples of 4 (section 3).
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

// Corner radii: 16 on cards and primary buttons, 12 on inputs/chips/secondary.
export const radii = {
  card: 16,
  button: 16,
  input: 12,
  chip: 12,
  pill: 999,
} as const;

export type Spacing = keyof typeof spacing;
