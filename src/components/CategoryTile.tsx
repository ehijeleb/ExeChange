import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { Text } from './Text';
import { colors, radii, spacing } from '@/theme';

export interface CategoryTileProps {
  name: string;
  imageUrl?: string | null;
  onPress?: () => void;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/** Square category thumbnail with the name labelled top-left (see homescreen1). */
export function CategoryTile({ name, imageUrl, onPress, size = 90, style }: CategoryTileProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={name}
      onPress={onPress}
      style={({ pressed }) => [
        styles.tile,
        { width: size, height: size },
        pressed && styles.pressed,
        style,
      ]}
    >
      {imageUrl ? (
        <Image source={{ uri: imageUrl }} style={StyleSheet.absoluteFill} contentFit="cover" transition={150} />
      ) : (
        <View style={[StyleSheet.absoluteFill, styles.placeholder]} />
      )}
      <View style={styles.labelWrap}>
        <Text variant="label" color="ink" numberOfLines={1}>
          {name}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    borderRadius: radii.chip,
    overflow: 'hidden',
    backgroundColor: colors.mint,
  },
  placeholder: {
    backgroundColor: colors.mint,
  },
  pressed: {
    opacity: 0.85,
  },
  labelWrap: {
    margin: spacing.sm,
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radii.chip,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
  },
});
