import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/theme/colors';
import type { CrewMember } from '@/types/crew';

// Mock data
const mockMembers: CrewMember[] = [
  {
    userId: '1',
    displayName: 'Captain Morgan',
    role: 'Captain',
    berriesContributed: 5000,
    joinedAt: new Date(),
  },
  {
    userId: '2',
    displayName: 'First Mate Frank',
    role: 'First Mate',
    berriesContributed: 3500,
    joinedAt: new Date(),
  },
  {
    userId: '3',
    displayName: 'Navigator Nami',
    role: 'Officer',
    berriesContributed: 2800,
    joinedAt: new Date(),
  },
];

export default function CrewScreen() {
  const { user } = useAuthStore();
  const [hasCrew] = useState(true); // Mock state
  const [members] = useState<CrewMember[]>(mockMembers);

  const getRoleColor = (role: string): string => {
    switch (role) {
      case 'Captain':
        return '#FFD700';
      case 'First Mate':
        return '#C0C0C0';
      case 'Officer':
        return '#CD7F32';
      default:
        return colors.textSecondary;
    }
  };

  const renderMember = ({ item }: { item: CrewMember }) => (
    <View style={styles.memberItem}>
      <View style={styles.memberAvatar}>
        <Text style={styles.avatarText}>
          {item.displayName.charAt(0).toUpperCase()}
        </Text>
      </View>
      <View style={styles.memberInfo}>
        <Text style={styles.memberName}>{item.displayName}</Text>
        <Text style={[styles.memberRole, { color: getRoleColor(item.role) }]}>
          {item.role}
        </Text>
      </View>
      <Text style={styles.memberBerries}>{item.berriesContributed}🪙</Text>
    </View>
  );

  if (!hasCrew) {
    return (
      <View style={styles.container}>
        <View style={styles.noCrew}>
          <Text style={styles.noCrewIcon}>🏴‍☠️</Text>
          <Text style={styles.noCrewTitle}>No Crew Yet</Text>
          <Text style={styles.noCrewText}>
            Create your own pirate crew or join an existing one to conquer the
            Grand Line together!
          </Text>
          <View style={styles.noCrewButtons}>
            <Button
              title="Create a Crew"
              onPress={() => Alert.alert('Coming Soon', 'Crew creation coming soon!')}
              variant="primary"
            />
            <Button
              title="Find a Crew"
              onPress={() => Alert.alert('Coming Soon', 'Crew search coming soon!')}
              variant="secondary"
            />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Crew Header */}
      <Card style={styles.crewCard}>
        <View style={styles.crewHeader}>
          <Text style={styles.jollyRoger}>🏴‍☠️</Text>
          <View style={styles.crewInfo}>
            <Text style={styles.crewName}>Straw Hat Pirates</Text>
            <Text style={styles.crewOpName}>The Future Pirate King's Crew</Text>
          </View>
        </View>

        <View style={styles.crewStats}>
          <View style={styles.crewStat}>
            <Text style={styles.crewStatValue}>{members.length}</Text>
            <Text style={styles.crewStatLabel}>Members</Text>
          </View>
          <View style={styles.crewStat}>
            <Text style={styles.crewStatValue}>12,500</Text>
            <Text style={styles.crewStatLabel}>Total Berries</Text>
          </View>
          <View style={styles.crewStat}>
            <Text style={styles.crewStatValue}>8</Text>
            <Text style={styles.crewStatLabel}>Routes</Text>
          </View>
        </View>
      </Card>

      {/* Quick Actions */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => Alert.alert('Coming Soon', 'Crew sessions coming soon!')}
        >
          <Text style={styles.actionIcon}>📅</Text>
          <Text style={styles.actionText}>Plan Session</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => Alert.alert('Coming Soon', 'Invite coming soon!')}
        >
          <Text style={styles.actionIcon}>✉️</Text>
          <Text style={styles.actionText}>Invite</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => Alert.alert('Coming Soon', 'Chat coming soon!')}
        >
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionText}>Chat</Text>
        </TouchableOpacity>
      </View>

      {/* Members List */}
      <View style={styles.membersSection}>
        <Text style={styles.sectionTitle}>Crew Members</Text>
        <FlatList
          data={members}
          renderItem={renderMember}
          keyExtractor={(item) => item.userId}
          contentContainerStyle={styles.membersList}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  noCrew: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  noCrewIcon: {
    fontSize: 80,
    marginBottom: 24,
  },
  noCrewTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
  noCrewText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  noCrewButtons: {
    width: '100%',
    gap: 12,
  },
  crewCard: {
    padding: 20,
    marginBottom: 16,
  },
  crewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  jollyRoger: {
    fontSize: 48,
    marginRight: 16,
  },
  crewInfo: {
    flex: 1,
  },
  crewName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  crewOpName: {
    fontSize: 14,
    color: colors.primary,
    fontStyle: 'italic',
    marginTop: 4,
  },
  crewStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 16,
  },
  crewStat: {
    alignItems: 'center',
  },
  crewStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  crewStatLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  actionButton: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 12,
    width: '30%',
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    color: colors.text,
    fontWeight: '500',
  },
  membersSection: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  membersList: {
    gap: 8,
  },
  memberItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 12,
    borderRadius: 12,
  },
  memberAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.surface,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
  },
  memberRole: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  memberBerries: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },
});
