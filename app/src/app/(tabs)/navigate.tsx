import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';

import { LogPose } from '@/components/navigation/LogPose';
import { DistanceIndicator } from '@/components/navigation/DistanceIndicator';
import { CheckinButton } from '@/components/checkin/CheckinButton';
import { Card } from '@/components/common/Card';
import { useNavigationStore } from '@/store/navigationStore';
import { useLocation } from '@/hooks/useLocation';
import { useCompass } from '@/hooks/useCompass';
import { colors } from '@/theme/colors';

export default function NavigateScreen() {
  const { currentDestination, setCurrentLocation } = useNavigationStore();
  const { location, error: locationError } = useLocation();
  const { heading } = useCompass();
  const [isWithinRange, setIsWithinRange] = useState(false);

  useEffect(() => {
    if (location) {
      setCurrentLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    }
  }, [location, setCurrentLocation]);

  useEffect(() => {
    if (locationError) {
      Alert.alert('Location Error', locationError);
    }
  }, [locationError]);

  // Check if within check-in range (50 meters)
  useEffect(() => {
    if (location && currentDestination) {
      const distance = calculateDistance(
        location.coords.latitude,
        location.coords.longitude,
        currentDestination.latitude,
        currentDestination.longitude
      );
      setIsWithinRange(distance <= 0.05); // 50 meters in km
    }
  }, [location, currentDestination]);

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  return (
    <View style={styles.container}>
      {/* Log Pose Compass */}
      <View style={styles.compassContainer}>
        <LogPose
          heading={heading}
          targetBearing={currentDestination?.bearing}
        />
      </View>

      {/* Destination Info */}
      {currentDestination ? (
        <Card style={styles.destinationCard}>
          <Text style={styles.destinationLabel}>Next Destination</Text>
          <Text style={styles.destinationName}>{currentDestination.name}</Text>
          <DistanceIndicator
            latitude={location?.coords.latitude}
            longitude={location?.coords.longitude}
            targetLatitude={currentDestination.latitude}
            targetLongitude={currentDestination.longitude}
          />
        </Card>
      ) : (
        <Card style={styles.noDestinationCard}>
          <Text style={styles.noDestinationIcon}>🧭</Text>
          <Text style={styles.noDestinationTitle}>No Destination Set</Text>
          <Text style={styles.noDestinationText}>
            Select a bar or start a route to begin navigating!
          </Text>
        </Card>
      )}

      {/* Check-in Button */}
      {currentDestination && (
        <View style={styles.checkinContainer}>
          <CheckinButton
            barId={currentDestination.id}
            barName={currentDestination.name}
            isWithinRange={isWithinRange}
          />
        </View>
      )}

      {/* Current Location Debug Info */}
      {location && (
        <View style={styles.locationInfo}>
          <Text style={styles.locationText}>
            📍 {location.coords.latitude.toFixed(4)}, {location.coords.longitude.toFixed(4)}
          </Text>
          {heading !== null && (
            <Text style={styles.locationText}>
              🧭 Heading: {Math.round(heading)}°
            </Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  compassContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 32,
  },
  destinationCard: {
    padding: 20,
    alignItems: 'center',
  },
  destinationLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  destinationName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
  noDestinationCard: {
    padding: 32,
    alignItems: 'center',
  },
  noDestinationIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  noDestinationTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  noDestinationText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  checkinContainer: {
    marginTop: 24,
  },
  locationInfo: {
    marginTop: 'auto',
    padding: 12,
    backgroundColor: colors.surface,
    borderRadius: 8,
    alignItems: 'center',
  },
  locationText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
