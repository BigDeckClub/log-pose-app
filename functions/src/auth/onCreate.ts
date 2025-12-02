import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const db = admin.firestore();

/**
 * Triggered when a new user is created in Firebase Auth
 * Creates the user's profile document in Firestore
 */
export const onUserCreate = functions.auth.user().onCreate(async (user) => {
  const { uid, email, displayName } = user;

  try {
    // Create user profile in Firestore
    const userProfile = {
      email: email || '',
      username: '', // Will be set during onboarding
      displayName: displayName || 'New Pirate',
      avatarUrl: null,

      // Gamification
      pirateRank: 'Cabin Boy',
      totalBerries: 0,
      level: 1,
      experiencePoints: 0,

      // Stats
      totalCheckins: 0,
      totalBarsVisited: 0,
      totalRoutesCompleted: 0,
      totalChallengesCompleted: 0,

      // Settings
      theme: 'strawhat',
      notificationsEnabled: true,
      locationSharingEnabled: true,
      isAgeVerified: false,

      // Metadata
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      lastLoginAt: admin.firestore.FieldValue.serverTimestamp(),
      isActive: true,
    };

    await db.collection('users').doc(uid).set(userProfile);

    // Create private settings subcollection
    await db.collection('users').doc(uid).collection('private').doc('settings').set({
      notificationsEnabled: true,
      locationSharingEnabled: true,
      friendRequestsEnabled: true,
      pushTokens: [],
      emergencyContacts: [],
    });

    // Send welcome notification
    // This would be implemented when push notifications are set up
    functions.logger.info(`Created profile for user ${uid}`);

    return { success: true };
  } catch (error) {
    functions.logger.error(`Error creating profile for user ${uid}:`, error);
    throw new functions.https.HttpsError('internal', 'Failed to create user profile');
  }
});
