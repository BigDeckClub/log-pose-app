/**
 * Log Pose Bar Crawl App - Cloud Functions
 *
 * Firebase Cloud Functions for server-side logic including:
 * - Authentication triggers
 * - Check-in verification and processing
 * - Leaderboard updates
 * - Push notifications
 */

import * as admin from 'firebase-admin';

// Initialize Firebase Admin
admin.initializeApp();

// Export auth functions
export { onUserCreate } from './auth/onCreate';

// Export checkin functions
export { verifyCheckin, processRewards } from './checkins/verify';

// Export leaderboard functions
export { updateRankings } from './leaderboards/updateRankings';

// Export notification functions
export { sendNotification } from './notifications/send';
