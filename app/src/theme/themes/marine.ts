/**
 * Marine theme - Inspired by the Navy/Marines
 */
export const marineTheme = {
  name: 'marine',
  displayName: 'Marine Justice',

  colors: {
    // Primary colors
    primary: '#1565C0', // Marine blue
    secondary: '#FFFFFF', // White uniform
    accent: '#FFD700', // Gold accents

    // Background colors
    background: '#E3F2FD', // Light blue
    surface: '#FFFFFF',
    surfaceVariant: '#BBDEFB',

    // Text colors
    text: '#0D47A1', // Dark blue
    textSecondary: '#1976D2', // Medium blue
    textOnPrimary: '#FFFFFF',
    textOnAccent: '#0D47A1',

    // Status colors
    success: '#388E3C',
    warning: '#F57C00',
    error: '#D32F2F',

    // UI colors
    border: '#90CAF9',
    divider: '#90CAF9',

    // Special elements
    compassFrame: '#263238', // Dark steel
    compassBrass: '#B0BEC5', // Silver
    needle: '#1565C0',
    needleActive: '#42A5F5',
  },

  // Theme-specific imagery and icons
  assets: {
    logo: 'marine-logo.png',
    background: 'marine-bg.png',
    compassStyle: 'modern',
  },

  // Font customizations
  fonts: {
    heading: 'System',
    body: 'System',
  },
};

export default marineTheme;
