import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';

import { Card } from '@/components/common/Card';
import { Loading } from '@/components/common/Loading';
import { useRouteStore } from '@/store/routeStore';
import { colors } from '@/theme/colors';
import type { Route } from '@/types/route';

export default function RoutesScreen() {
  const { routes, activeRoute, fetchRoutes, setActiveRoute, isLoading } = useRouteStore();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchRoutes();
  }, [fetchRoutes]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchRoutes();
    setRefreshing(false);
  };

  const handleSelectRoute = (route: Route) => {
    setActiveRoute(route);
    router.push('/(tabs)/navigate');
  };

  const getDifficultyColor = (difficulty: string): string => {
    switch (difficulty) {
      case 'Easy':
        return '#4CAF50';
      case 'Normal':
        return '#2196F3';
      case 'Hard':
        return '#FF9800';
      case 'Legendary':
        return '#9C27B0';
      default:
        return colors.textSecondary;
    }
  };

  const renderRoute = ({ item }: { item: Route }) => (
    <TouchableOpacity onPress={() => handleSelectRoute(item)}>
      <Card style={styles.routeCard}>
        <View style={styles.routeHeader}>
          <View style={styles.routeInfo}>
            <Text style={styles.routeName}>{item.name}</Text>
            {item.opName && (
              <Text style={styles.routeOpName}>{item.opName}</Text>
            )}
          </View>
          <View
            style={[
              styles.difficultyBadge,
              { backgroundColor: getDifficultyColor(item.difficulty) },
            ]}
          >
            <Text style={styles.difficultyText}>{item.difficulty}</Text>
          </View>
        </View>

        <Text style={styles.routeDescription} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.routeStats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{item.totalBars}</Text>
            <Text style={styles.statLabel}>Bars</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{item.estimatedDurationMinutes}m</Text>
            <Text style={styles.statLabel}>Duration</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{item.completionBerries}🪙</Text>
            <Text style={styles.statLabel}>Reward</Text>
          </View>
        </View>

        {activeRoute?.id === item.id && (
          <View style={styles.activeBadge}>
            <Text style={styles.activeText}>Active Route</Text>
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );

  if (isLoading && !refreshing) {
    return <Loading message="Loading routes..." />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Bar Crawl Routes</Text>
        <Text style={styles.subtitle}>
          Choose your adventure on the Grand Line
        </Text>
      </View>

      {activeRoute && (
        <Card style={styles.activeRouteCard}>
          <Text style={styles.activeRouteLabel}>Currently Navigating</Text>
          <Text style={styles.activeRouteName}>{activeRoute.name}</Text>
        </Card>
      )}

      <FlatList
        data={routes}
        renderItem={renderRoute}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🗺️</Text>
            <Text style={styles.emptyTitle}>No Routes Available</Text>
            <Text style={styles.emptyText}>
              Routes will appear here once they're created for your region.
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
  activeRouteCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    backgroundColor: colors.primary,
  },
  activeRouteLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  activeRouteName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.surface,
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
  },
  routeCard: {
    marginBottom: 16,
    padding: 16,
  },
  routeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  routeInfo: {
    flex: 1,
    marginRight: 12,
  },
  routeName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  routeOpName: {
    fontSize: 14,
    color: colors.primary,
    fontStyle: 'italic',
    marginTop: 2,
  },
  difficultyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.surface,
  },
  routeDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  routeStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  activeBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderBottomLeftRadius: 8,
    borderTopRightRadius: 12,
  },
  activeText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.surface,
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
