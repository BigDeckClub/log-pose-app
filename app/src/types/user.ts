/**
 * Pirate ranks from lowest to highest
 */
export type PirateRank =
  | 'Cabin Boy'
  | 'Deckhand'
  | 'Sailor'
  | 'Navigator'
  | 'First Mate'
  | 'Captain'
  | 'Super Rookie'
  | 'Warlord'
  | 'Yonko Commander'
  | 'Yonko'
  | 'Pirate King';

/**
 * User profile interface
 */
export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  phoneNumber?: string;
  dateOfBirth?: Date;
  isAgeVerified: boolean;

  // Gamification
  pirateRank: PirateRank;
  totalBerries: number;
  level: number;
  experiencePoints: number;

  // Stats
  totalCheckins: number;
  totalBarsVisited: number;
  totalRoutesCompleted: number;
  totalChallengesCompleted: number;

  // Settings
  theme?: 'strawhat' | 'marine' | 'whitebeard';
  notificationsEnabled?: boolean;
  locationSharingEnabled?: boolean;

  // Social
  friendCount?: number;
  crewId?: string;

  // Metadata
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date;
  isActive?: boolean;
}

/**
 * User settings (private data)
 */
export interface UserSettings {
  notificationsEnabled: boolean;
  locationSharingEnabled: boolean;
  friendRequestsEnabled: boolean;
  pushTokens: string[];
  emergencyContacts: EmergencyContact[];
}

/**
 * Emergency contact
 */
export interface EmergencyContact {
  name: string;
  phoneNumber: string;
  relationship?: string;
  isPrimary: boolean;
}

/**
 * User badge earned
 */
export interface UserBadge {
  badgeId: string;
  earnedAt: Date;
  sourceType?: string;
  sourceId?: string;
}

/**
 * Get rank level (for progression)
 */
export function getRankLevel(rank: PirateRank): number {
  const ranks: PirateRank[] = [
    'Cabin Boy',
    'Deckhand',
    'Sailor',
    'Navigator',
    'First Mate',
    'Captain',
    'Super Rookie',
    'Warlord',
    'Yonko Commander',
    'Yonko',
    'Pirate King',
  ];
  return ranks.indexOf(rank);
}

/**
 * Get next rank
 */
export function getNextRank(currentRank: PirateRank): PirateRank | null {
  const ranks: PirateRank[] = [
    'Cabin Boy',
    'Deckhand',
    'Sailor',
    'Navigator',
    'First Mate',
    'Captain',
    'Super Rookie',
    'Warlord',
    'Yonko Commander',
    'Yonko',
    'Pirate King',
  ];
  
  const currentIndex = ranks.indexOf(currentRank);
  if (currentIndex === -1 || currentIndex === ranks.length - 1) {
    return null;
  }
  return ranks[currentIndex + 1];
}

/**
 * Experience required for each level
 */
export function getExperienceForLevel(level: number): number {
  // Exponential growth: 100 * 1.5^(level-1)
  return Math.floor(100 * Math.pow(1.5, level - 1));
}
