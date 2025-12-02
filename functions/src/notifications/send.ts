import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const db = admin.firestore();

interface NotificationRequest {
  userId: string;
  title: string;
  body: string;
  data?: Record<string, string>;
}

/**
 * Send a push notification to a user
 */
export const sendNotification = functions.https.onCall(
  async (data: NotificationRequest, context) => {
    // Verify admin or system call
    // In production, this would have proper authorization
    
    const { userId, title, body, data: notificationData } = data;

    if (!userId || !title || !body) {
      throw new functions.https.HttpsError(
        'invalid-argument',
        'Missing required fields'
      );
    }

    try {
      // Get user's push tokens
      const settingsDoc = await db
        .collection('users')
        .doc(userId)
        .collection('private')
        .doc('settings')
        .get();

      if (!settingsDoc.exists) {
        throw new functions.https.HttpsError('not-found', 'User settings not found');
      }

      const settings = settingsDoc.data()!;

      if (!settings.notificationsEnabled) {
        functions.logger.info(`Notifications disabled for user ${userId}`);
        return { success: false, reason: 'notifications_disabled' };
      }

      const pushTokens: string[] = settings.pushTokens || [];

      if (pushTokens.length === 0) {
        functions.logger.info(`No push tokens for user ${userId}`);
        return { success: false, reason: 'no_tokens' };
      }

      // Send notification to all devices
      const messages = pushTokens.map((token) => ({
        token,
        notification: {
          title,
          body,
        },
        data: notificationData || {},
        android: {
          priority: 'high' as const,
          notification: {
            sound: 'default',
            clickAction: 'FLUTTER_NOTIFICATION_CLICK',
          },
        },
        apns: {
          payload: {
            aps: {
              sound: 'default',
              badge: 1,
            },
          },
        },
      }));

      const response = await admin.messaging().sendEach(messages);

      // Store notification in database
      await db.collection('notifications').add({
        userId,
        type: 'system',
        title,
        body,
        data: notificationData || {},
        isRead: false,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      functions.logger.info(
        `Notification sent to user ${userId}: ${response.successCount} success, ${response.failureCount} failed`
      );

      // Clean up failed tokens
      const failedTokens: string[] = [];
      response.responses.forEach((resp, idx) => {
        if (!resp.success) {
          failedTokens.push(pushTokens[idx]);
        }
      });

      if (failedTokens.length > 0) {
        const updatedTokens = pushTokens.filter(
          (token) => !failedTokens.includes(token)
        );
        await db
          .collection('users')
          .doc(userId)
          .collection('private')
          .doc('settings')
          .update({
            pushTokens: updatedTokens,
          });
      }

      return {
        success: true,
        successCount: response.successCount,
        failureCount: response.failureCount,
      };
    } catch (error) {
      functions.logger.error('Error sending notification:', error);
      throw new functions.https.HttpsError('internal', 'Failed to send notification');
    }
  }
);

/**
 * Send check-in notification
 */
export async function sendCheckinNotification(
  userId: string,
  barName: string,
  berriesEarned: number
): Promise<void> {
  await sendNotificationInternal({
    userId,
    title: '🍺 Check-in Successful!',
    body: `You earned ${berriesEarned} berries at ${barName}!`,
    data: {
      type: 'checkin',
    },
  });
}

/**
 * Send rank up notification
 */
export async function sendRankUpNotification(
  userId: string,
  newRank: string
): Promise<void> {
  await sendNotificationInternal({
    userId,
    title: '🎉 Rank Up!',
    body: `Congratulations! You are now a ${newRank}!`,
    data: {
      type: 'rank_up',
      newRank,
    },
  });
}

/**
 * Send badge earned notification
 */
export async function sendBadgeNotification(
  userId: string,
  badgeName: string
): Promise<void> {
  await sendNotificationInternal({
    userId,
    title: '🏅 New Badge Earned!',
    body: `You earned the "${badgeName}" badge!`,
    data: {
      type: 'badge',
      badgeName,
    },
  });
}

/**
 * Internal function to send notifications
 */
async function sendNotificationInternal(
  notification: NotificationRequest
): Promise<void> {
  try {
    // Get user's push tokens
    const settingsDoc = await db
      .collection('users')
      .doc(notification.userId)
      .collection('private')
      .doc('settings')
      .get();

    if (!settingsDoc.exists) return;

    const settings = settingsDoc.data()!;
    if (!settings.notificationsEnabled) return;

    const pushTokens: string[] = settings.pushTokens || [];
    if (pushTokens.length === 0) return;

    // Send to all tokens
    const messages = pushTokens.map((token) => ({
      token,
      notification: {
        title: notification.title,
        body: notification.body,
      },
      data: notification.data || {},
    }));

    await admin.messaging().sendEach(messages);

    // Store notification
    await db.collection('notifications').add({
      userId: notification.userId,
      type: notification.data?.type || 'system',
      title: notification.title,
      body: notification.body,
      data: notification.data || {},
      isRead: false,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
  } catch (error) {
    functions.logger.error('Error in sendNotificationInternal:', error);
  }
}
