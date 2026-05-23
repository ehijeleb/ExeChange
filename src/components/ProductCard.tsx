import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Text } from './Text';
import { Avatar } from './Avatar';
import { colors, radii, spacing } from '@/theme';
import { formatPrice, formatCount } from '@/lib/format';

export interface ProductCardProps {
  title: string;
  size?: string | null;
  /** Price in integer pence. */
  price: number;
  sellerHandle: string;
  sellerAvatarUrl?: string | null;
  likeCount: number;
  imageUrl?: string | null;
  saved?: boolean;
  onPress?: () => void;
  onToggleSave?: () => void;
  /** `large` = home feed hero card; `compact` = two-column search grid. */
  variant?: 'large' | 'compact';
  style?: StyleProp<ViewStyle>;
}

export function ProductCard(props: ProductCardProps) {
  return props.variant === 'compact' ? <CompactCard {...props} /> : <LargeCard {...props} />;
}

function LargeCard({
  title,
  size,
  price,
  sellerHandle,
  sellerAvatarUrl,
  likeCount,
  imageUrl,
  saved,
  onPress,
  onToggleSave,
  style,
}: ProductCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${formatPrice(price)}, sold by ${sellerHandle}`}
      onPress={onPress}
      style={({ pressed }) => [styles.largeCard, pressed && styles.pressed, style]}
    >
      <View style={styles.largeImageWrap}>
        <Image
          source={imageUrl ? { uri: imageUrl } : undefined}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={150}
        />
        <View style={styles.overlayRow}>
          <View style={styles.sellerRow}>
            <Avatar uri={sellerAvatarUrl} name={sellerHandle} size={38} ringColor={colors.accent} />
            <Text variant="bodyMedium" color="mintText">
              {sellerHandle}
            </Text>
          </View>
          <View style={styles.likePill}>
            <Ionicons name="heart" size={16} color={colors.danger} />
            <Text variant="label" color="ink">
              {formatCount(likeCount)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.largeFooter}>
        <View style={styles.footerText}>
          <Text variant="subheading" color="ink" numberOfLines={1}>
            {title}
          </Text>
          {size ? (
            <Text variant="body" color="ink">
              {size}
            </Text>
          ) : null}
          <Text variant="title" color="accent">
            {formatPrice(price)}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={saved ? 'Remove from saved' : 'Save for later'}
          hitSlop={8}
          onPress={onToggleSave}
        >
          <Ionicons
            name={saved ? 'bag-handle' : 'bag-handle-outline'}
            size={26}
            color={colors.primary}
          />
        </Pressable>
      </View>
    </Pressable>
  );
}

function CompactCard({
  title,
  size,
  price,
  likeCount,
  imageUrl,
  saved,
  onPress,
  onToggleSave,
  style,
}: ProductCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${formatPrice(price)}`}
      onPress={onPress}
      style={({ pressed }) => [styles.compactCard, pressed && styles.pressed, style]}
    >
      <View style={styles.compactImageWrap}>
        <Image
          source={imageUrl ? { uri: imageUrl } : undefined}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={150}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={saved ? 'Remove from saved' : 'Save for later'}
          hitSlop={8}
          onPress={onToggleSave}
          style={styles.compactSave}
        >
          <Ionicons name={saved ? 'bag-handle' : 'bag-handle-outline'} size={20} color={colors.primary} />
        </Pressable>
      </View>
      <View style={styles.compactFooter}>
        <Text variant="label" color="ink" numberOfLines={1}>
          {title}
        </Text>
        {size ? (
          <Text variant="caption" color="muted">
            {size}
          </Text>
        ) : null}
        <View style={styles.compactPriceRow}>
          <Text variant="title" color="accent">
            {formatPrice(price)}
          </Text>
          <View style={styles.compactLike}>
            <Ionicons name="heart-outline" size={14} color={colors.muted} />
            <Text variant="caption" color="muted">
              {formatCount(likeCount)}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.92,
  },
  // Large
  largeCard: {
    alignSelf: 'stretch',
    borderRadius: radii.card,
    backgroundColor: colors.mint,
    overflow: 'hidden',
  },
  largeImageWrap: {
    aspectRatio: 1,
    backgroundColor: colors.fieldFill,
    justifyContent: 'flex-end',
  },
  overlayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: spacing.lg,
  },
  sellerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  likePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surface,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  largeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  footerText: {
    flex: 1,
    gap: spacing.xs,
  },
  // Compact
  compactCard: {
    flex: 1,
    borderRadius: radii.card,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  compactImageWrap: {
    aspectRatio: 1,
    backgroundColor: colors.fieldFill,
  },
  compactSave: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radii.pill,
    padding: spacing.xs,
  },
  compactFooter: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    gap: 2,
  },
  compactPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  compactLike: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
});
