import * as Location from 'expo-location';
import { createCheckin, getUserCheckins } from '@/services/firebase/firestore';
import { getCurrentUserId } from '@/services/firebase/auth';
import type { Checkin } from '@/types/checkin';

/**
 * Process a check-in at a bar
 */
export async function processCheckin(barId: string): Promise<{
  checkin: Checkin;
  berriesEarned: number;
  bonuses: string[];
}> {
  const userId = getCurrentUserId();
  if (!userId) {
    throw new Error('User not authenticated');
  }

  // Get current location
  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  // Create check-in record
  const checkin = await createCheckin(
    userId,
    barId,
    location.coords.latitude,
    location.coords.longitude
  );

  // In production, this would call a Cloud Function to:
  // 1. Verify location against bar's geofence
  // 2. Calculate rewards based on various factors
  // 3. Update user stats
  // 4. Check for badge unlocks
  // 5. Update leaderboards

  // For now, return mock rewards
  const berriesEarned = 100;
  const bonuses: string[] = [];

  return {
    checkin: {
      ...checkin,
      berriesEarned,
      isVerified: true,
    },
    berriesEarned,
    bonuses,
  };
}

/**
 * Get user's check-in history
 */
export async function getCheckinHistory(limit: number = 20): Promise<Checkin[]> {
  const userId = getCurrentUserId();
  if (!userId) {
    throw new Error('User not authenticated');
  }

  return getUserCheckins(userId, limit);
}

/**
 * Verify if user is within check-in range of a bar
 */
export async function verifyCheckinLocation(
  barLatitude: number,
  barLongitude: number,
  geofenceRadius: number = 50 // meters
): Promise<boolean> {
  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  const distance = calculateDistance(
    location.coords.latitude,
    location.coords.longitude,
    barLatitude,
    barLongitude
  );

  // Distance in meters
  return distance * 1000 <= geofenceRadius;
}

/**
 * Calculate distance between two points using Haversine formula
 */
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}
