import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { sendRankUpNotification } from '../notifications/send';

const db = admin.firestore();

interface CheckinRequest {
  barId: string;
  latitude: number;
  longitude: number;
  timestamp: string;
}

interface CheckinResult {
  success: boolean;
  checkinId: string;
  berries: number;
  bonuses: string[];
}

/**
 * Verify and process a check-in request
 */
export const verifyCheckin = functions.https.onCall(
  async (data: CheckinRequest, context): Promise<CheckinResult> => {
    // Verify authentication
    if (!context.auth) {
      throw new functions.https.HttpsError(
        'unauthenticated',
        'Must be authenticated to check in'
      );
    }

    const userId = context.auth.uid;
    const { barId, latitude, longitude } = data;

    // Validate input
    if (!barId || latitude === undefined || longitude === undefined) {
      throw new functions.https.HttpsError(
        'invalid-argument',
        'Missing required fields'
      );
    }

    try {
      // Get bar information
      const barDoc = await db.collection('bars').doc(barId).get();
      if (!barDoc.exists) {
        throw new functions.https.HttpsError('not-found', 'Bar not found');
      }

      const bar = barDoc.data()!;

      // Verify location (within geofence)
      const distance = calculateDistance(
        latitude,
        longitude,
        bar.latitude,
        bar.longitude
      );
      const geofenceRadius = bar.geofenceRadiusMeters || 50;

      if (distance * 1000 > geofenceRadius) {
        throw new functions.https.HttpsError(
          'permission-denied',
          'Not within check-in range'
        );
      }

      // Check for recent check-in at same bar (4 hour cooldown)
      const recentCheckins = await db
        .collection('checkins')
        .where('userId', '==', userId)
        .where('barId', '==', barId)
        .where(
          'checkedInAt',
          '>',
          admin.firestore.Timestamp.fromMillis(Date.now() - 4 * 60 * 60 * 1000)
        )
        .limit(1)
        .get();

      if (!recentCheckins.empty) {
        throw new functions.https.HttpsError(
          'resource-exhausted',
          'Already checked in at this bar recently'
        );
      }

      // Calculate rewards
      const baseReward = bar.berriesReward || 100;
      const bonuses: string[] = [];
      let totalBerries = baseReward;

      // Partner bar bonus
      if (bar.isPartner) {
        totalBerries += 25;
        bonuses.push('Partner Bar Bonus: +25 berries');
      }

      // Create check-in record
      const checkinRef = db.collection('checkins').doc();
      const checkinData = {
        userId,
        barId,
        latitude,
        longitude,
        isVerified: true,
        verificationMethod: 'geofence',
        berriesEarned: totalBerries,
        bonusBerries: totalBerries - baseReward,
        checkedInAt: admin.firestore.FieldValue.serverTimestamp(),
      };

      await checkinRef.set(checkinData);

      // Update user stats
      await db
        .collection('users')
        .doc(userId)
        .update({
          totalBerries: admin.firestore.FieldValue.increment(totalBerries),
          totalCheckins: admin.firestore.FieldValue.increment(1),
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        });

      // Update bar stats
      await db
        .collection('bars')
        .doc(barId)
        .update({
          totalCheckins: admin.firestore.FieldValue.increment(1),
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        });

      functions.logger.info(`Check-in processed: ${userId} at ${barId}`);

      return {
        success: true,
        checkinId: checkinRef.id,
        berries: totalBerries,
        bonuses,
      };
    } catch (error) {
      if (error instanceof functions.https.HttpsError) {
        throw error;
      }
      functions.logger.error('Check-in error:', error);
      throw new functions.https.HttpsError('internal', 'Failed to process check-in');
    }
  }
);

/**
 * Process rewards after check-in (Firestore trigger)
 */
export const processRewards = functions.firestore
  .document('checkins/{checkinId}')
  .onCreate(async (snap, context) => {
    const checkin = snap.data();
    const { userId, berriesEarned } = checkin;

    try {
      // Check for rank up
      const userDoc = await db.collection('users').doc(userId).get();
      const user = userDoc.data()!;
      const newTotalBerries = user.totalBerries;

      const newRank = calculateRank(newTotalBerries);
      if (newRank !== user.pirateRank) {
        // Update rank
        await db.collection('users').doc(userId).update({
          pirateRank: newRank,
        });

        // Send rank up notification
        await sendRankUpNotification(userId, newRank);
        functions.logger.info(`User ${userId} ranked up to ${newRank}`);
      }

      // Check for badge unlocks
      // TODO: Implement badge checking logic

      functions.logger.info(`Rewards processed for checkin ${context.params.checkinId}`);
    } catch (error) {
      functions.logger.error('Error processing rewards:', error);
    }
  });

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

/**
 * Calculate pirate rank based on total berries
 */
function calculateRank(berries: number): string {
  if (berries >= 1000000) return 'Pirate King';
  if (berries >= 350000) return 'Yonko';
  if (berries >= 150000) return 'Yonko Commander';
  if (berries >= 75000) return 'Warlord';
  if (berries >= 35000) return 'Super Rookie';
  if (berries >= 15000) return 'Captain';
  if (berries >= 7500) return 'First Mate';
  if (berries >= 3500) return 'Navigator';
  if (berries >= 1500) return 'Sailor';
  if (berries >= 500) return 'Deckhand';
  return 'Cabin Boy';
}
