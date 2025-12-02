import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { colors } from '@/theme/colors';

interface BerriesDisplayProps {
  berries: number;
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
}

/**
 * BerriesDisplay - Shows the user's berry count
 * 
 * Berries are the in-app currency earned through check-ins and challenges.
 */
export function BerriesDisplay({
  berries,
  size = 'medium',
  showLabel = true,
}: BerriesDisplayProps) {
  const formatBerries = (amount: number): string => {
    if (amount >= 1000000) {
      return `${(amount / 1000000).toFixed(1)}M`;
    }
    if (amount >= 1000) {
      return `${(amount / 1000).toFixed(1)}K`;
    }
    return amount.toLocaleString();
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          container: styles.containerSmall,
          icon: styles.iconSmall,
          amount: styles.amountSmall,
          label: styles.labelSmall,
        };
      case 'large':
        return {
          container: styles.containerLarge,
          icon: styles.iconLarge,
          amount: styles.amountLarge,
          label: styles.labelLarge,
        };
      default:
        return {
          container: styles.containerMedium,
          icon: styles.iconMedium,
          amount: styles.amountMedium,
          label: styles.labelMedium,
        };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <View style={[styles.container, sizeStyles.container]}>
      <View style={styles.berryRow}>
        <Text style={sizeStyles.icon}>🪙</Text>
        <Text style={sizeStyles.amount}>{formatBerries(berries)}</Text>
      </View>
      {showLabel && (
        <Text style={sizeStyles.label}>Berries</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 16,
  },
  berryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  // Small size
  containerSmall: {
    padding: 8,
  },
  iconSmall: {
    fontSize: 16,
    marginRight: 4,
  },
  amountSmall: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  labelSmall: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
  // Medium size
  containerMedium: {
    padding: 16,
  },
  iconMedium: {
    fontSize: 28,
    marginRight: 8,
  },
  amountMedium: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
  },
  labelMedium: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  // Large size
  containerLarge: {
    padding: 24,
  },
  iconLarge: {
    fontSize: 40,
    marginRight: 12,
  },
  amountLarge: {
    fontSize: 40,
    fontWeight: 'bold',
    color: colors.primary,
  },
  labelLarge: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 8,
  },
});
