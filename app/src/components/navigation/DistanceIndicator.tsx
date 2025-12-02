import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { colors } from '@/theme/colors';
import { calculateDistance, formatDistance } from '@/utils/geoUtils';

interface DistanceIndicatorProps {
  /** Current latitude */
  latitude?: number;
  /** Current longitude */
  longitude?: number;
  /** Target latitude */
  targetLatitude: number;
  /** Target longitude */
  targetLongitude: number;
}

/**
 * DistanceIndicator - Shows distance to target destination
 * 
 * Displays the distance in appropriate units (meters or kilometers)
 * with visual feedback on proximity.
 */
export function DistanceIndicator({
  latitude,
  longitude,
  targetLatitude,
  targetLongitude,
}: DistanceIndicatorProps) {
  const distance = useMemo(() => {
    if (latitude === undefined || longitude === undefined) {
      return null;
    }
    return calculateDistance(latitude, longitude, targetLatitude, targetLongitude);
  }, [latitude, longitude, targetLatitude, targetLongitude]);

  const formattedDistance = useMemo(() => {
    if (distance === null) return 'Calculating...';
    return formatDistance(distance);
  }, [distance]);

  const getProximityColor = (): string => {
    if (distance === null) return colors.textSecondary;
    if (distance <= 0.05) return '#4CAF50'; // Within 50m - Green
    if (distance <= 0.2) return '#FF9800'; // Within 200m - Orange
    return colors.text;
  };

  const getProximityMessage = (): string | null => {
    if (distance === null) return null;
    if (distance <= 0.05) return 'You\'re here! 🎉';
    if (distance <= 0.2) return 'Almost there!';
    return null;
  };

  return (
    <View style={styles.container}>
      <View style={styles.distanceContainer}>
        <Text style={styles.label}>Distance</Text>
        <Text style={[styles.distance, { color: getProximityColor() }]}>
          {formattedDistance}
        </Text>
      </View>

      {getProximityMessage() && (
        <View style={styles.messageContainer}>
          <Text style={[styles.message, { color: getProximityColor() }]}>
            {getProximityMessage()}
          </Text>
        </View>
      )}

      {/* Visual proximity indicator */}
      <View style={styles.indicatorBar}>
        <View
          style={[
            styles.indicatorFill,
            {
              width: distance !== null ? `${Math.max(5, 100 - distance * 100)}%` : '0%',
              backgroundColor: getProximityColor(),
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
  },
  distanceContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  distance: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  messageContainer: {
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    fontWeight: '600',
  },
  indicatorBar: {
    width: '80%',
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  indicatorFill: {
    height: '100%',
    borderRadius: 3,
  },
});
