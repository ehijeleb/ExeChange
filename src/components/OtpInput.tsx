import { useRef, useState } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  type NativeSyntheticEvent,
  type TextInputKeyPressEventData,
} from 'react-native';
import { colors, radii, spacing, typography } from '@/theme';

export interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  /** When true, all box borders turn `danger` (e.g. expired / wrong code). */
  error?: boolean;
  autoFocus?: boolean;
  onComplete?: (value: string) => void;
}

/**
 * Five-box one-time-code entry. Auto-advances on input, steps back on
 * backspace, and turns every border `danger` in the error state — matching the
 * `verification-fail1` design.
 */
export function OtpInput({
  length = 5,
  value,
  onChange,
  error = false,
  autoFocus = true,
  onComplete,
}: OtpInputProps) {
  const inputs = useRef<(TextInput | null)[]>([]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(autoFocus ? 0 : null);

  const digits = Array.from({ length }, (_, i) => value[i] ?? '');

  const setChar = (index: number, char: string) => {
    // Strip non-digits; if a paste delivers multiple chars, spread them.
    const cleaned = char.replace(/\D/g, '');
    if (cleaned.length === 0 && char.length > 0) return;

    const next = digits.slice();
    if (cleaned.length <= 1) {
      next[index] = cleaned;
    } else {
      for (let i = 0; i < cleaned.length && index + i < length; i++) {
        next[index + i] = cleaned[i];
      }
    }
    const joined = next.join('').slice(0, length);
    onChange(joined);

    const nextIndex = Math.min(index + Math.max(cleaned.length, 1), length - 1);
    if (cleaned.length > 0) inputs.current[nextIndex]?.focus();
    if (joined.length === length) onComplete?.(joined);
  };

  const handleKeyPress = (
    index: number,
    e: NativeSyntheticEvent<TextInputKeyPressEventData>
  ) => {
    if (e.nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
      const next = digits.slice();
      next[index - 1] = '';
      onChange(next.join(''));
    }
  };

  return (
    <View style={styles.row}>
      {digits.map((digit, index) => {
        const focused = focusedIndex === index;
        return (
          <TextInput
            key={index}
            ref={(el) => {
              inputs.current[index] = el;
            }}
            value={digit}
            onChangeText={(text) => setChar(index, text)}
            onKeyPress={(e) => handleKeyPress(index, e)}
            onFocus={() => setFocusedIndex(index)}
            onBlur={() => setFocusedIndex(null)}
            keyboardType="number-pad"
            maxLength={index === 0 ? length : 1}
            autoFocus={autoFocus && index === 0}
            textContentType="oneTimeCode"
            accessibilityLabel={`Digit ${index + 1} of ${length}`}
            style={[
              styles.box,
              focused && styles.boxFocused,
              error && styles.boxError,
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  box: {
    width: 56,
    height: 56,
    borderRadius: radii.input,
    backgroundColor: colors.fieldFill,
    borderWidth: 1,
    borderColor: 'transparent',
    textAlign: 'center',
    color: colors.ink,
    fontFamily: typography.subheading.fontFamily,
    fontSize: typography.subheading.fontSize,
  },
  boxFocused: {
    borderColor: colors.primary,
  },
  boxError: {
    borderColor: colors.danger,
  },
});
