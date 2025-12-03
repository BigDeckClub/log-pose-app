/**
 * Core color palette for Log Pose app
 */
export const colors = {
  // Primary colors
  primary: '#D32F2F', // Luffy's red
  secondary: '#F5DEB3', // Straw yellow/parchment
  accent: '#1976D2', // Ocean blue

  // Background colors
  background: '#FFF8E7', // Parchment background
  surface: '#FFFFFF',
  surfaceVariant: '#F5F5F5',

  // Text colors
  text: '#2C1810', // Dark brown
  textSecondary: '#5C4033', // Medium brown
  textLight: '#8B7355', // Light brown
  textOnPrimary: '#FFFFFF',
  textOnAccent: '#FFFFFF',

  // Status colors
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',

  // UI colors
  border: '#E0D6C8',
  divider: '#E0D6C8',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.5)',

  // Special colors
  gold: '#FFD700',
  silver: '#C0C0C0',
  bronze: '#CD7F32',
  berry: '#D32F2F', // Berry currency color

  // Pirate rank colors
  rankCabinBoy: '#9E9E9E',
  rankDeckhand: '#795548',
  rankSailor: '#607D8B',
  rankNavigator: '#3F51B5',
  rankFirstMate: '#009688',
  rankCaptain: '#FF5722',
  rankSuperRookie: '#E91E63',
  rankWarlord: '#9C27B0',
  rankYonkoCommander: '#673AB7',
  rankYonko: '#FFD700',
  rankPirateKing: '#FF1744',
};

/**
 * Get color for pirate rank
 */
export function getRankColor(rank: string): string {
  const rankColors: Record<string, string> = {
    'Cabin Boy': colors.rankCabinBoy,
    'Deckhand': colors.rankDeckhand,
    'Sailor': colors.rankSailor,
    'Navigator': colors.rankNavigator,
    'First Mate': colors.rankFirstMate,
    'Captain': colors.rankCaptain,
    'Super Rookie': colors.rankSuperRookie,
    'Warlord': colors.rankWarlord,
    'Yonko Commander': colors.rankYonkoCommander,
    'Yonko': colors.rankYonko,
    'Pirate King': colors.rankPirateKing,
  };
  return rankColors[rank] || colors.textSecondary;
}

export default colors;
