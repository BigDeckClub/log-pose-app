/**
 * App constants
 */

/**
 * App info
 */
export const APP_NAME = 'Log Pose';
export const APP_VERSION = '1.0.0';
export const APP_TAGLINE = 'Navigate Your Bar Crawl Adventure';

/**
 * API endpoints
 */
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.logpose.app';

/**
 * Storage keys
 */
export const STORAGE_KEYS = {
  AUTH_TOKEN: '@logpose:auth_token',
  USER_PREFERENCES: '@logpose:user_preferences',
  THEME: '@logpose:theme',
  ONBOARDING_COMPLETE: '@logpose:onboarding_complete',
  LAST_LOCATION: '@logpose:last_location',
} as const;

/**
 * Geofence settings
 */
export const GEOFENCE = {
  DEFAULT_RADIUS_METERS: 50,
  MIN_RADIUS_METERS: 20,
  MAX_RADIUS_METERS: 200,
} as const;

/**
 * Check-in settings
 */
export const CHECKIN = {
  COOLDOWN_HOURS: 4, // Hours between check-ins at same bar
  MIN_ACCURACY_METERS: 100, // Minimum GPS accuracy for check-in
  BASE_BERRIES: 100, // Base berries for check-in
} as const;

/**
 * Gamification settings
 */
export const GAMIFICATION = {
  // Experience required for each level (level 1 = 100, exponential growth)
  XP_BASE: 100,
  XP_MULTIPLIER: 1.5,
  
  // Berry rewards
  BERRIES_CHECKIN: 100,
  BERRIES_ROUTE_COMPLETION: 500,
  BERRIES_FIRST_CHECKIN_DAY: 50,
  BERRIES_PARTNER_BAR: 25,
  
  // Rank thresholds (berries required)
  RANK_THRESHOLDS: {
    'Cabin Boy': 0,
    'Deckhand': 500,
    'Sailor': 1500,
    'Navigator': 3500,
    'First Mate': 7500,
    'Captain': 15000,
    'Super Rookie': 35000,
    'Warlord': 75000,
    'Yonko Commander': 150000,
    'Yonko': 350000,
    'Pirate King': 1000000,
  } as const,
} as const;

/**
 * Animation durations (ms)
 */
export const ANIMATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
  VERY_SLOW: 1000,
} as const;

/**
 * Map settings
 */
export const MAP = {
  DEFAULT_ZOOM: 15,
  MIN_ZOOM: 10,
  MAX_ZOOM: 20,
  CLUSTER_RADIUS: 50,
} as const;

/**
 * Pagination
 */
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const;

/**
 * Rate limits
 */
export const RATE_LIMITS = {
  LOCATION_UPDATE_MS: 5000, // 5 seconds
  COMPASS_UPDATE_MS: 100, // 100ms
  API_RETRY_DELAY_MS: 1000, // 1 second
  MAX_API_RETRIES: 3,
} as const;

/**
 * One Piece themed messages
 */
export const MESSAGES = {
  WELCOME: 'Set sail on the Grand Line of nightlife!',
  CHECKIN_SUCCESS: 'Berries earned! The treasure is yours!',
  RANK_UP: 'Your bounty has increased!',
  ROUTE_COMPLETE: 'You\'ve conquered this sea!',
  LOADING: 'Consulting the Log Pose...',
  ERROR_GENERIC: 'The sea is rough today. Try again.',
  NO_LOCATION: 'We\'ve lost our bearing. Enable location services.',
  AGE_VERIFICATION: 'Only seasoned pirates (21+) may enter.',
} as const;
