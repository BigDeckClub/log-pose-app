/**
 * Check-in interface
 */
export interface Checkin {
  id: string;
  userId: string;
  barId: string;
  routeId?: string;

  // Location verification
  latitude: number;
  longitude: number;
  isVerified: boolean;
  verificationMethod?: 'geofence' | 'qr_code' | 'manual';

  // Rewards
  berriesEarned: number;
  bonusBerries: number;

  // Additional info
  notes?: string;
  photoUrl?: string;

  // Timestamps
  checkedInAt: Date;
}

/**
 * Check-in result from processing
 */
export interface CheckinResult {
  checkin: Checkin;
  berriesEarned: number;
  bonuses: CheckinBonus[];
  badgesUnlocked?: string[];
  rankUp?: boolean;
  newRank?: string;
}

/**
 * Bonus applied to a check-in
 */
export interface CheckinBonus {
  type: BonusType;
  amount: number;
  description: string;
}

export type BonusType =
  | 'first_checkin'
  | 'route_bonus'
  | 'consecutive_days'
  | 'time_bonus'
  | 'partner_bar'
  | 'crew_bonus'
  | 'special_event';

/**
 * Calculate total berries from a check-in
 */
export function calculateTotalBerries(checkin: Checkin): number {
  return checkin.berriesEarned + checkin.bonusBerries;
}

/**
 * Format check-in time
 */
export function formatCheckinTime(checkedInAt: Date): string {
  const now = new Date();
  const diff = now.getTime() - checkedInAt.getTime();
  
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  return checkedInAt.toLocaleDateString();
}

/**
 * Check if user can check in at a bar (4 hour cooldown)
 */
export function canCheckinAtBar(
  lastCheckin: Checkin | null,
  barId: string,
  cooldownHours: number = 4
): boolean {
  if (!lastCheckin || lastCheckin.barId !== barId) {
    return true;
  }

  const cooldownMs = cooldownHours * 60 * 60 * 1000;
  const timeSinceLastCheckin = Date.now() - lastCheckin.checkedInAt.getTime();

  return timeSinceLastCheckin >= cooldownMs;
}
