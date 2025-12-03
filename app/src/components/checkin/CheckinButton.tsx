import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { useCheckin } from '@/hooks/useCheckin';
import { colors } from '@/theme/colors';

interface CheckinButtonProps {
  barId: string;
  barName: string;
  isWithinRange: boolean;
}

/**
 * CheckinButton - Button to check in at a bar
 * 
 * Enabled only when user is within range of the bar.
 * Shows loading state during check-in process.
 */
export function CheckinButton({ barId, barName, isWithinRange }: CheckinButtonProps) {
  const { performCheckin, isLoading } = useCheckin();
  const [isCheckedIn, setIsCheckedIn] = useState(false);

  const handleCheckin = async () => {
    if (!isWithinRange) {
      Alert.alert(
        'Too Far Away',
        'You need to be closer to the bar to check in. Keep navigating!',
        [{ text: 'OK' }]
      );
      return;
    }

    try {
      const result = await performCheckin(barId);
      setIsCheckedIn(true);
      Alert.alert(
        '🎉 Check-in Successful!',
        `You earned ${result.berriesEarned} berries at ${barName}!`,
        [{ text: 'Awesome!' }]
      );
    } catch (error) {
      Alert.alert(
        'Check-in Failed',
        'Could not complete check-in. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  if (isCheckedIn) {
    return (
      <View style={[styles.button, styles.buttonCheckedIn]}>
        <Text style={styles.checkedInIcon}>✓</Text>
        <Text style={styles.checkedInText}>Checked In!</Text>
      </View>
    );
  }

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isWithinRange ? styles.buttonActive : styles.buttonDisabled,
      ]}
      onPress={handleCheckin}
      disabled={isLoading || !isWithinRange}
      activeOpacity={0.8}
    >
      {isLoading ? (
        <ActivityIndicator color={colors.surface} size="small" />
      ) : (
        <>
          <Text style={styles.buttonIcon}>📍</Text>
          <Text
            style={[
              styles.buttonText,
              !isWithinRange && styles.buttonTextDisabled,
            ]}
          >
            {isWithinRange ? 'Check In' : 'Get Closer to Check In'}
          </Text>
        </>
      )}

      {!isWithinRange && (
        <View style={styles.rangeIndicator}>
          <Text style={styles.rangeText}>
            Move closer to enable check-in
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonActive: {
    backgroundColor: colors.primary,
  },
  buttonDisabled: {
    backgroundColor: colors.textSecondary,
    opacity: 0.6,
  },
  buttonCheckedIn: {
    backgroundColor: '#4CAF50',
  },
  buttonIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.surface,
  },
  buttonTextDisabled: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  checkedInIcon: {
    fontSize: 24,
    marginRight: 8,
    color: colors.surface,
  },
  checkedInText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.surface,
  },
  rangeIndicator: {
    position: 'absolute',
    bottom: -24,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  rangeText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
