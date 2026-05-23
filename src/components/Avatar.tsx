import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { Text } from './Text';
import { colors } from '@/theme';

export interface AvatarProps {
  uri?: string | null;
  /** Used to derive initials when there is no image. */
  name?: string;
  size?: number;
  /** Optional ring colour (e.g. accent ring on the home card). */
  ringColor?: string;
}

function initials(name?: string): string {
  if (!name) return '?';
  const parts = name.replace(/[^\p{L}\p{N}\s.]/gu, '').split(/[\s.]+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function Avatar({ uri, name, size = 40, ringColor }: AvatarProps) {
  const dimension = { width: size, height: size, borderRadius: size / 2 };
  const ring = ringColor ? { borderWidth: 2, borderColor: ringColor } : null;

  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={[dimension, ring]}
        contentFit="cover"
        accessibilityLabel={name ? `${name}'s avatar` : 'avatar'}
        transition={150}
      />
    );
  }

  return (
    <View style={[styles.fallback, dimension, ring]} accessibilityLabel={name ? `${name}'s avatar` : 'avatar'}>
      <Text variant="label" color="surface">
        {initials(name)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
