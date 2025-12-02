import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';

import { Card } from '@/components/common/Card';
import { Loading } from '@/components/common/Loading';
import { colors } from '@/theme/colors';
import type { Bar } from '@/types/bar';

// Mock data for now
const mockBars: Bar[] = [
  {
    id: '1',
    name: 'The Baratie',
    opName: 'Baratie Restaurant',
    description: 'A floating restaurant with amazing seafood cocktails',
    address: '123 Ocean Drive',
    city: 'Miami Beach',
    state: 'FL',
    latitude: 25.7617,
    longitude: -80.1918,
    averageRating: 4.8,
    totalReviews: 124,
    berriesReward: 150,
    averagePriceRange: '$$',
    isActive: true,
    isPartner: true,
  },
  {
    id: '2',
    name: "Party's Bar",
    opName: 'Makino\'s Bar',
    description: 'A cozy village bar with great atmosphere',
    address: '456 Main Street',
    city: 'Miami',
    state: 'FL',
    latitude: 25.7617,
    longitude: -80.1918,
    averageRating: 4.5,
    totalReviews: 89,
    berriesReward: 100,
    averagePriceRange: '$',
    isActive: true,
    isPartner: false,
  },
];

export default function DiscoverScreen() {
  const [bars, setBars] = useState<Bar[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadBars();
  }, []);

  const loadBars = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setBars(mockBars);
    setIsLoading(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadBars();
    setRefreshing(false);
  };

  const filteredBars = bars.filter(
    (bar) =>
      bar.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bar.opName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bar.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderBar = ({ item }: { item: Bar }) => (
    <TouchableOpacity>
      <Card style={styles.barCard}>
        <View style={styles.barHeader}>
          <View style={styles.barInfo}>
            <Text style={styles.barName}>{item.name}</Text>
            {item.opName && (
              <Text style={styles.barOpName}>{item.opName}</Text>
            )}
          </View>
          {item.isPartner && (
            <View style={styles.partnerBadge}>
              <Text style={styles.partnerText}>Partner</Text>
            </View>
          )}
        </View>

        <Text style={styles.barDescription} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.barDetails}>
          <Text style={styles.barLocation}>
            📍 {item.city}, {item.state}
          </Text>
          <Text style={styles.barPrice}>{item.averagePriceRange}</Text>
        </View>

        <View style={styles.barStats}>
          <View style={styles.rating}>
            <Text style={styles.ratingText}>⭐ {item.averageRating}</Text>
            <Text style={styles.reviewCount}>({item.totalReviews})</Text>
          </View>
          <Text style={styles.berries}>{item.berriesReward}🪙</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  if (isLoading && !refreshing) {
    return <Loading message="Discovering bars..." />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Discover</Text>
        <Text style={styles.subtitle}>Find your next destination</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search bars, cities..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.filterRow}>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Near Me</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Top Rated</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Partners</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredBars}
        renderItem={renderBar}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTitle}>No Bars Found</Text>
            <Text style={styles.emptyText}>
              Try adjusting your search or explore a different area.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 4,
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterText: {
    fontSize: 14,
    color: colors.text,
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
  },
  barCard: {
    marginBottom: 16,
    padding: 16,
  },
  barHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  barInfo: {
    flex: 1,
  },
  barName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  barOpName: {
    fontSize: 14,
    color: colors.primary,
    fontStyle: 'italic',
    marginTop: 2,
  },
  partnerBadge: {
    backgroundColor: colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  partnerText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.surface,
  },
  barDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 8,
  },
  barDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  barLocation: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  barPrice: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
  },
  barStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  reviewCount: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 4,
  },
  berries: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
