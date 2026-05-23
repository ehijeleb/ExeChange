import { Tabs } from 'expo-router';
import { BottomTabBar } from '@/components';

// Five fixed tabs. The Sell tab is a placeholder screen for now; Phase 3 will
// convert it into a modal create-listing stack (intercepting its tabPress).
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <BottomTabBar {...props} />}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="search" />
      <Tabs.Screen name="sell" />
      <Tabs.Screen name="messages" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
