import { forwardRef } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  type TextInputProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { Text } from './Text';
import { colors, radii, spacing, typography, MIN_TAP_TARGET } from '@/theme';

export interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  /** Optional helper text shown below when there is no error. */
  hint?: string;
  containerStyle?: StyleProp<ViewStyle>;
}

/** Labelled text input. Fill `fieldFill`, 12px radius, danger border on error. */
export const TextField = forwardRef<TextInput, TextFieldProps>(function TextField(
  { label, error, hint, containerStyle, style, ...rest },
  ref
) {
  const hasError = !!error;
  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <Text variant="label" color="ink" style={styles.label}>
          {label}
        </Text>
      ) : null}
      <TextInput
        ref={ref}
        placeholderTextColor={colors.muted}
        accessibilityLabel={label}
        style={[styles.input, hasError && styles.inputError, style]}
        {...rest}
      />
      {hasError ? (
        <Text variant="caption" color="danger" style={styles.message}>
          {error}
        </Text>
      ) : hint ? (
        <Text variant="caption" color="muted" style={styles.message}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
    gap: spacing.xs,
  },
  label: {
    marginBottom: spacing.xs,
  },
  input: {
    minHeight: MIN_TAP_TARGET,
    backgroundColor: colors.fieldFill,
    borderRadius: radii.input,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    color: colors.ink,
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
  },
  inputError: {
    borderColor: colors.danger,
  },
  message: {
    marginTop: spacing.xs,
  },
});
