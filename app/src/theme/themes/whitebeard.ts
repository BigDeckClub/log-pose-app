/**
 * Whitebeard theme - Inspired by the Whitebeard Pirates
 */
export const whitebeardTheme = {
  name: 'whitebeard',
  displayName: 'Whitebeard Pirates',

  colors: {
    // Primary colors
    primary: '#7B1FA2', // Whitebeard purple
    secondary: '#FFFFFF', // White like Whitebeard's mustache
    accent: '#FFD700', // Gold/treasure

    // Background colors
    background: '#F3E5F5', // Light purple
    surface: '#FFFFFF',
    surfaceVariant: '#E1BEE7',

    // Text colors
    text: '#4A148C', // Dark purple
    textSecondary: '#7B1FA2', // Medium purple
    textOnPrimary: '#FFFFFF',
    textOnAccent: '#4A148C',

    // Status colors
    success: '#388E3C',
    warning: '#FF8F00',
    error: '#C62828',

    // UI colors
    border: '#CE93D8',
    divider: '#CE93D8',

    // Special elements
    compassFrame: '#311B92', // Deep purple
    compassBrass: '#FFD700', // Gold
    needle: '#7B1FA2',
    needleActive: '#AB47BC',
  },

  // Theme-specific imagery and icons
  assets: {
    logo: 'whitebeard-logo.png',
    background: 'whitebeard-bg.png',
    compassStyle: 'ornate',
  },

  // Font customizations
  fonts: {
    heading: 'System',
    body: 'System',
  },
};

export default whitebeardTheme;
