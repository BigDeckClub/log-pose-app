import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const db = admin.firestore();

interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  score: number;
  pirateRank: string;
}

/**
 * Update leaderboard rankings
 * Runs on a schedule (every hour)
 */
export const updateRankings = functions.pubsub
  .schedule('every 1 hours')
  .onRun(async () => {
    try {
      const now = new Date();

      // Update weekly leaderboard
      await updateLeaderboard('weekly', getWeekStart(now), getWeekEnd(now));

      // Update monthly leaderboard
      await updateLeaderboard('monthly', getMonthStart(now), getMonthEnd(now));

      // Update all-time leaderboard
      await updateAllTimeLeaderboard();

      functions.logger.info('Leaderboard rankings updated');
    } catch (error) {
      functions.logger.error('Error updating rankings:', error);
    }
  });

/**
 * Update a specific leaderboard
 */
async function updateLeaderboard(
  period: 'weekly' | 'monthly',
  periodStart: Date,
  periodEnd: Date
): Promise<void> {
  // Get check-ins for the period
  const checkinsSnap = await db
    .collection('checkins')
    .where('checkedInAt', '>=', admin.firestore.Timestamp.fromDate(periodStart))
    .where('checkedInAt', '<=', admin.firestore.Timestamp.fromDate(periodEnd))
    .get();

  // Aggregate berries by user
  const userBerries: Record<string, number> = {};
  checkinsSnap.docs.forEach((doc) => {
    const checkin = doc.data();
    const userId = checkin.userId;
    const berries = checkin.berriesEarned + (checkin.bonusBerries || 0);
    userBerries[userId] = (userBerries[userId] || 0) + berries;
  });

  // Sort and get top 100
  const sortedUsers = Object.entries(userBerries)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 100);

  // Get user details
  const rankings: LeaderboardEntry[] = [];
  for (let i = 0; i < sortedUsers.length; i++) {
    const [userId, score] = sortedUsers[i];
    const userDoc = await db.collection('users').doc(userId).get();
    
    if (userDoc.exists) {
      const user = userDoc.data()!;
      rankings.push({
        rank: i + 1,
        userId,
        displayName: user.displayName,
        avatarUrl: user.avatarUrl || null,
        score,
        pirateRank: user.pirateRank,
      });
    }
  }

  // Save leaderboard
  const leaderboardId = `${period}_berries_${periodStart.toISOString().split('T')[0]}`;
  await db.collection('leaderboards').doc(leaderboardId).set({
    type: 'berries',
    period,
    periodStart: admin.firestore.Timestamp.fromDate(periodStart),
    periodEnd: admin.firestore.Timestamp.fromDate(periodEnd),
    rankings,
    calculatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
}

/**
 * Update all-time leaderboard
 */
async function updateAllTimeLeaderboard(): Promise<void> {
  // Get top users by total berries
  const usersSnap = await db
    .collection('users')
    .where('isActive', '==', true)
    .orderBy('totalBerries', 'desc')
    .limit(100)
    .get();

  const rankings: LeaderboardEntry[] = usersSnap.docs.map((doc, index) => {
    const user = doc.data();
    return {
      rank: index + 1,
      userId: doc.id,
      displayName: user.displayName,
      avatarUrl: user.avatarUrl || null,
      score: user.totalBerries,
      pirateRank: user.pirateRank,
    };
  });

  // Save all-time leaderboard
  await db.collection('leaderboards').doc('all_time_berries').set({
    type: 'berries',
    period: 'all_time',
    periodStart: null,
    periodEnd: null,
    rankings,
    calculatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
}

/**
 * Get start of current week (Sunday)
 */
function getWeekStart(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  d.setDate(d.getDate() - day);
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * Get end of current week (Saturday)
 */
function getWeekEnd(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  d.setDate(d.getDate() + (6 - day));
  d.setHours(23, 59, 59, 999);
  return d;
}

/**
 * Get start of current month
 */
function getMonthStart(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1, 0, 0, 0, 0);
}

/**
 * Get end of current month
 */
function getMonthEnd(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
}
