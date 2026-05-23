import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Text } from './Text';
import { colors, spacing } from '@/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

// Derive the custom-tabBar prop type from Tabs itself. Expo Router SDK 56
// vendors React Navigation internally (there is no @react-navigation/bottom-tabs
// package to import), so we read the type off the public component instead.
type TabBarRenderer = NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>;
type BottomTabBarProps = Parameters<TabBarRenderer>[0];

// Per-route presentation. Keys must match the route file names in app/(tabs).
const TAB_META: Record<string, { label: string; icon: IconName; activeIcon: IconName }> = {
  index: { label: 'Home', icon: 'home-outline', activeIcon: 'home' },
  search: { label: 'Search', icon: 'search-outline', activeIcon: 'search' },
  sell: { label: 'Sell', icon: 'add-circle-outline', activeIcon: 'add-circle' },
  messages: { label: 'Messages', icon: 'chatbubble-outline', activeIcon: 'chatbubble' },
  profile: { label: 'Profile', icon: 'person-circle-outline', activeIcon: 'person-circle' },
};

/** Fixed five-tab bottom bar. Active tab uses `primary`, inactive uses `muted`. */
export function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + spacing.sm }]}>
      {state.routes.map((route, index) => {
        const meta = TAB_META[route.name];
        if (!meta) return null;
        const focused = state.index === index;
        const color = focused ? colors.primary : colors.muted;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={meta.label}
            onPress={onPress}
            style={styles.tab}
          >
            <Ionicons name={focused ? meta.activeIcon : meta.icon} size={24} color={color} />
            <Text
              variant="caption"
              align="center"
              style={[styles.label, { color }]}
            >
              {meta.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.fieldFill,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    minHeight: 48,
  },
  label: {
    marginTop: 2,
  },
});
