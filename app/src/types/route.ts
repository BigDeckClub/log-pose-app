/**
 * Route difficulty levels
 */
export type RouteDifficulty = 'Easy' | 'Normal' | 'Hard' | 'Legendary';

/**
 * Bar crawl route interface
 */
export interface Route {
  id: string;
  regionId?: string;
  creatorId?: string;

  // Basic info
  name: string;
  description?: string;

  // One Piece theming
  opName?: string;
  opDescription?: string;

  // Route details
  difficulty: RouteDifficulty;
  estimatedDurationMinutes: number;
  totalDistanceKm?: number;
  totalBars: number;

  // Rewards
  completionBerries: number;

  // Media
  imageUrl?: string;

  // Stats
  timesCompleted?: number;
  averageRating?: number;

  // Status
  isOfficial: boolean;
  isActive: boolean;

  // Metadata
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Bar in a route
 */
export interface RouteBar {
  id: string;
  routeId: string;
  barId: string;
  sequenceOrder: number;
  isRequired: boolean;
  bonusBerries: number;
  recommendedArrivalTime?: string;
  timeLimitMinutes?: number;
}

/**
 * User's progress on a route
 */
export interface UserRouteProgress {
  id: string;
  userId: string;
  routeId: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'abandoned';
  barsCompleted: number;
  currentBarOrder: number;
  startedAt?: Date;
  completedAt?: Date;
  totalTimeMinutes?: number;
  totalBerriesEarned: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Get difficulty color
 */
export function getDifficultyColor(difficulty: RouteDifficulty): string {
  switch (difficulty) {
    case 'Easy':
      return '#4CAF50'; // Green
    case 'Normal':
      return '#2196F3'; // Blue
    case 'Hard':
      return '#FF9800'; // Orange
    case 'Legendary':
      return '#9C27B0'; // Purple
    default:
      return '#9E9E9E'; // Grey
  }
}

/**
 * Get difficulty emoji
 */
export function getDifficultyEmoji(difficulty: RouteDifficulty): string {
  switch (difficulty) {
    case 'Easy':
      return '⭐';
    case 'Normal':
      return '⭐⭐';
    case 'Hard':
      return '⭐⭐⭐';
    case 'Legendary':
      return '👑';
    default:
      return '';
  }
}

/**
 * Format duration
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (remainingMinutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${remainingMinutes}min`;
}
