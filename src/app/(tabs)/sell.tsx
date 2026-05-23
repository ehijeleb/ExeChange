import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, EmptyState } from '@/components';
import { colors } from '@/theme';

// Phase 3 converts this into a modal create-listing flow (photos -> details ->
// price -> pickup -> review). For now it is a placeholder tab screen.
export default function SellScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Sell" />
      <EmptyState
        icon="add-circle-outline"
        title="List an item"
        description="The create-listing flow lands in Phase 3."
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
});
