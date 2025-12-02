/**
 * Bar/venue interface
 */
export interface Bar {
  id: string;
  regionId?: string;

  // Basic info
  name: string;
  description?: string;
  address: string;
  city: string;
  state?: string;
  postalCode?: string;
  country?: string;
  phoneNumber?: string;
  websiteUrl?: string;

  // Location
  latitude: number;
  longitude: number;
  geofenceRadiusMeters?: number;

  // One Piece theming
  opName?: string;
  opDescription?: string;

  // Business
  averagePriceRange: '$' | '$$' | '$$$' | '$$$$';

  // Media
  imageUrl?: string;
  images?: string[];

  // Stats
  averageRating: number;
  totalReviews: number;
  totalCheckins?: number;
  berriesReward: number;

  // Hours
  hours?: BarHours;

  // Status
  isActive: boolean;
  isPartner: boolean;

  // Metadata
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Bar operating hours
 */
export interface BarHours {
  monday?: DayHours;
  tuesday?: DayHours;
  wednesday?: DayHours;
  thursday?: DayHours;
  friday?: DayHours;
  saturday?: DayHours;
  sunday?: DayHours;
}

export interface DayHours {
  open: string; // 24-hour format "HH:MM"
  close: string;
  isClosed?: boolean;
}

/**
 * Drink at a bar
 */
export interface BarDrink {
  id: string;
  barId: string;
  name: string;
  description?: string;
  price?: number;
  opName?: string;
  isSignature: boolean;
  imageUrl?: string;
  isAvailable: boolean;
  createdAt?: Date;
}

/**
 * Bar review
 */
export interface BarReview {
  id: string;
  barId: string;
  userId: string;
  userDisplayName: string;
  userAvatarUrl?: string;
  rating: number;
  title?: string;
  content?: string;
  photos?: string[];
  createdAt: Date;
  updatedAt?: Date;
}

/**
 * Get formatted address
 */
export function getFormattedAddress(bar: Bar): string {
  const parts = [bar.address, bar.city];
  if (bar.state) parts.push(bar.state);
  if (bar.postalCode) parts.push(bar.postalCode);
  return parts.join(', ');
}

/**
 * Check if bar is currently open
 */
export function isBarOpen(bar: Bar): boolean {
  if (!bar.hours) return true; // Assume open if no hours specified

  const now = new Date();
  const days: (keyof BarHours)[] = [
    'sunday',
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
  ];
  const today = days[now.getDay()];
  const todayHours = bar.hours[today];

  if (!todayHours || todayHours.isClosed) return false;

  const currentTime = now.getHours() * 100 + now.getMinutes();
  const openTime = parseInt(todayHours.open.replace(':', ''), 10);
  const closeTime = parseInt(todayHours.close.replace(':', ''), 10);

  // Handle overnight hours (e.g., 10:00 PM - 2:00 AM)
  if (closeTime < openTime) {
    return currentTime >= openTime || currentTime < closeTime;
  }

  return currentTime >= openTime && currentTime < closeTime;
}
