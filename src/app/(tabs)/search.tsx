import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, EmptyState } from '@/components';
import { colors } from '@/theme';

export default function SearchScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Search" />
      <EmptyState
        icon="search-outline"
        title="Search is coming soon"
        description="Browse and filter listings across Exeter. Wired up in Phase 4."
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
});
