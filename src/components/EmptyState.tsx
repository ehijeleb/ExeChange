import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from './Text';
import { Button } from './Button';
import { colors, spacing } from '@/theme';

export interface EmptyStateProps {
  /** Ionicons glyph name. */
  icon?: React.ComponentProps<typeof Ionicons>['name'];
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  /** Tints the state for error vs. empty (defaults to muted/empty). */
  tone?: 'empty' | 'error';
  style?: StyleProp<ViewStyle>;
}

/** Shared placeholder for empty and error states (section 9). */
export function EmptyState({
  icon = 'cube-outline',
  title,
  description,
  actionLabel,
  onAction,
  tone = 'empty',
  style,
}: EmptyStateProps) {
  return (
    <View style={[styles.container, style]} accessibilityRole="summary">
      <View style={styles.iconWrap}>
        <Ionicons
          name={tone === 'error' ? 'alert-circle-outline' : icon}
          size={40}
          color={tone === 'error' ? colors.danger : colors.muted}
        />
      </View>
      <Text variant="subheading" color="ink" align="center">
        {title}
      </Text>
      {description ? (
        <Text variant="body" color="muted" align="center">
          {description}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} fullWidth={false} style={styles.action} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  action: {
    marginTop: spacing.lg,
  },
});
