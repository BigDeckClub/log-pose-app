/**
 * Crew (social group) interface
 */
export interface Crew {
  id: string;
  name: string;
  description?: string;

  // One Piece theming
  opName?: string;
  jollyRogerUrl?: string;

  // Captain
  captainId: string;
  captainDisplayName: string;

  // Stats
  totalMembers: number;
  totalBerries: number;
  totalRoutesCompleted: number;

  // Settings
  isPublic: boolean;
  maxMembers: number;

  // Status
  isActive: boolean;

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Crew member roles
 */
export type CrewRole = 'Captain' | 'First Mate' | 'Officer' | 'Member';

/**
 * Crew member interface
 */
export interface CrewMember {
  id?: string;
  crewId?: string;
  userId: string;
  displayName: string;
  avatarUrl?: string;
  role: CrewRole;
  berriesContributed: number;
  joinedAt: Date;
}

/**
 * Crew session (scheduled bar crawl)
 */
export interface CrewSession {
  id: string;
  crewId: string;
  routeId?: string;
  name?: string;
  scheduledDate: Date;
  scheduledTime?: string;
  status: 'planned' | 'active' | 'completed' | 'cancelled';
  participants: string[]; // User IDs
  totalCheckins: number;
  totalBerriesEarned: number;
  startedAt?: Date;
  endedAt?: Date;
  createdAt: Date;
}

/**
 * Crew invite
 */
export interface CrewInvite {
  id: string;
  crewId: string;
  crewName: string;
  inviterId: string;
  inviterName: string;
  inviteeId: string;
  status: 'pending' | 'accepted' | 'declined' | 'expired';
  expiresAt: Date;
  createdAt: Date;
}

/**
 * Get role color
 */
export function getRoleColor(role: CrewRole): string {
  switch (role) {
    case 'Captain':
      return '#FFD700'; // Gold
    case 'First Mate':
      return '#C0C0C0'; // Silver
    case 'Officer':
      return '#CD7F32'; // Bronze
    case 'Member':
    default:
      return '#9E9E9E'; // Grey
  }
}

/**
 * Get role priority (for sorting)
 */
export function getRolePriority(role: CrewRole): number {
  switch (role) {
    case 'Captain':
      return 0;
    case 'First Mate':
      return 1;
    case 'Officer':
      return 2;
    case 'Member':
    default:
      return 3;
  }
}

/**
 * Check if user can manage crew
 */
export function canManageCrew(role: CrewRole): boolean {
  return role === 'Captain' || role === 'First Mate';
}

/**
 * Check if user can invite members
 */
export function canInviteMembers(role: CrewRole): boolean {
  return role === 'Captain' || role === 'First Mate' || role === 'Officer';
}
