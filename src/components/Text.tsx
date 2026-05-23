import { Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { colors, typography, type ColorToken, type TypographyVariant } from '@/theme';

export interface TextProps extends RNTextProps {
  /** Type-scale variant from the design system. Defaults to `body`. */
  variant?: TypographyVariant;
  /** Colour token. Defaults to `ink`. */
  color?: ColorToken;
  /** Convenience text-align. */
  align?: 'left' | 'center' | 'right';
}

/**
 * App-wide text primitive. Applies the Cabinet Grotesk type scale and a colour
 * token so screens never reach for raw font sizes or hex codes.
 */
export function Text({
  variant = 'body',
  color = 'ink',
  align,
  style,
  ...rest
}: TextProps) {
  return (
    <RNText
      style={[typography[variant], { color: colors[color] }, align ? { textAlign: align } : null, style]}
      {...rest}
    />
  );
}
