import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';

import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { BountyPoster } from '@/components/gamification/BountyPoster';
import { BerriesDisplay } from '@/components/gamification/BerriesDisplay';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/theme/colors';

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    Alert.alert(
      'Abandon Ship?',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/');
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Bounty Poster */}
      <BountyPoster
        displayName={user?.displayName || 'Pirate'}
        username={user?.username || 'unknown'}
        pirateRank={user?.pirateRank || 'Cabin Boy'}
        totalBerries={user?.totalBerries || 0}
        avatarUrl={user?.avatarUrl}
      />

      {/* Berries Display */}
      <BerriesDisplay berries={user?.totalBerries || 0} />

      {/* Stats Card */}
      <Card style={styles.statsCard}>
        <Text style={styles.sectionTitle}>Pirate Stats</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user?.totalCheckins || 0}</Text>
            <Text style={styles.statLabel}>Check-ins</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user?.totalBarsVisited || 0}</Text>
            <Text style={styles.statLabel}>Bars Visited</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user?.totalRoutesCompleted || 0}</Text>
            <Text style={styles.statLabel}>Routes</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user?.totalChallengesCompleted || 0}</Text>
            <Text style={styles.statLabel}>Challenges</Text>
          </View>
        </View>
      </Card>

      {/* Menu Items */}
      <Card style={styles.menuCard}>
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('Coming Soon', 'Badges coming soon!')}
        >
          <Text style={styles.menuIcon}>🏅</Text>
          <Text style={styles.menuText}>My Badges</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('Coming Soon', 'History coming soon!')}
        >
          <Text style={styles.menuIcon}>📜</Text>
          <Text style={styles.menuText}>Check-in History</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('Coming Soon', 'Leaderboard coming soon!')}
        >
          <Text style={styles.menuIcon}>🏆</Text>
          <Text style={styles.menuText}>Leaderboards</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('Coming Soon', 'Settings coming soon!')}
        >
          <Text style={styles.menuIcon}>⚙️</Text>
          <Text style={styles.menuText}>Settings</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => Alert.alert('Coming Soon', 'Safety features coming soon!')}
        >
          <Text style={styles.menuIcon}>🚕</Text>
          <Text style={styles.menuText}>Safe Ride Home</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
      </Card>

      {/* Logout Button */}
      <Button
        title="Abandon Ship"
        onPress={handleLogout}
        variant="secondary"
      />

      {/* App Info */}
      <View style={styles.appInfo}>
        <Text style={styles.appVersion}>Log Pose v1.0.0</Text>
        <Text style={styles.appTagline}>Navigate Your Bar Crawl Adventure</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  statsCard: {
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    alignItems: 'center',
    padding: 12,
    marginBottom: 12,
    backgroundColor: colors.background,
    borderRadius: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  menuCard: {
    marginBottom: 24,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  menuArrow: {
    fontSize: 20,
    color: colors.textSecondary,
  },
  appInfo: {
    alignItems: 'center',
    marginTop: 24,
  },
  appVersion: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  appTagline: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
    fontStyle: 'italic',
  },
});
