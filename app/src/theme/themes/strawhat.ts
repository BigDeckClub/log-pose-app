/**
 * Straw Hat theme - Default theme inspired by the Straw Hat Pirates
 */
export const strawhatTheme = {
  name: 'strawhat',
  displayName: 'Straw Hat Pirates',

  colors: {
    // Primary colors
    primary: '#D32F2F', // Luffy's red
    secondary: '#F5DEB3', // Straw yellow
    accent: '#1976D2', // Ocean blue

    // Background colors
    background: '#FFF8E7', // Parchment
    surface: '#FFFFFF',
    surfaceVariant: '#FFF0D9',

    // Text colors
    text: '#2C1810', // Dark brown
    textSecondary: '#5C4033', // Medium brown
    textOnPrimary: '#FFFFFF',
    textOnAccent: '#FFFFFF',

    // Status colors
    success: '#4CAF50',
    warning: '#FF9800',
    error: '#F44336',

    // UI colors
    border: '#E0D6C8',
    divider: '#E0D6C8',

    // Special elements
    compassFrame: '#8B4513', // Wood brown
    compassBrass: '#D4A574',
    needle: '#D32F2F',
    needleActive: '#FF6B6B',
  },

  // Theme-specific imagery and icons
  assets: {
    logo: 'strawhat-logo.png',
    background: 'strawhat-bg.png',
    compassStyle: 'classic',
  },

  // Font customizations
  fonts: {
    heading: 'System',
    body: 'System',
  },
};

export default strawhatTheme;
