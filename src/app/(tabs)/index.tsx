import { ScrollView, StyleSheet, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text, Button, CategoryTile, ProductCard, Wordmark } from '@/components';
import { colors, spacing } from '@/theme';

// NOTE: Phase 0 placeholder data. The personalised feed, real categories, and
// listings are wired up in Phases 4–5. This screen exists to exercise the
// design system and confirm navigation works.
const MOCK_CATEGORIES = ['Phones', 'Shoes', 'Controllers', 'Laptops', 'Books'];
const MOCK_LISTINGS = [
  { id: '1', title: 'Primark Bomber', size: 'Large', price: 999, seller: 'mizu.f', likes: 71 },
  { id: '2', title: 'Nike Air Force', size: 'UK 11.5', price: 3500, seller: 'sheena.g', likes: 23 },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Wordmark width={132} />
        <View style={styles.headerIcons}>
          <Ionicons name="heart-outline" size={26} color={colors.ink} />
          <Ionicons name="bag-outline" size={26} color={colors.ink} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.banner}>
          <Text variant="heading" color="ink">
            Find what you like
          </Text>
          <Text variant="body" color="ink">
            Tell us what you like to personalize your feed
          </Text>
          <Button label="Personalize" variant="secondary" onPress={() => {}} />
        </View>

        <View style={styles.section}>
          <Text variant="title" color="ink">
            Top Categories
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryRow}
          >
            {MOCK_CATEGORIES.map((name) => (
              <CategoryTile key={name} name={name} onPress={() => {}} />
            ))}
          </ScrollView>
        </View>

        <View style={styles.feed}>
          {MOCK_LISTINGS.map((item) => (
            <ProductCard
              key={item.id}
              title={item.title}
              size={item.size}
              price={item.price}
              sellerHandle={item.seller}
              likeCount={item.likes}
              onPress={() => {}}
              onToggleSave={() => {}}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  content: {
    paddingBottom: spacing.xxl,
  },
  banner: {
    backgroundColor: colors.mint,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.sm,
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    gap: spacing.md,
  },
  categoryRow: {
    gap: spacing.md,
    paddingRight: spacing.lg,
  },
  feed: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    gap: spacing.lg,
  },
});
