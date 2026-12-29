import Notification from '../models/Notification.js';

export async function createNotification({ userId, title, message, type = 'system', actionUrl = '' }) {
  if (!userId) return null;
  return Notification.create({
    user: userId,
    title,
    message,
    type,
    actionUrl,
  });
}

export async function markNotificationRead(notificationId, userId) {
  return Notification.findOneAndUpdate(
    { _id: notificationId, user: userId },
    { isRead: true },
    { new: true }
  );
}
