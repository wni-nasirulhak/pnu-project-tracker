// Notification helpers. Best-effort: callers wrap these in try/catch so a
// failed notification never breaks the main action (transition, comment, ...).
import { prisma } from "./prisma.js";

export async function createNotification({ userId, message, link = null }) {
  return prisma.notification.create({ data: { userId, message, link } });
}

// Create the same notification for many users in one query.
export async function notifyUsers(userIds, message, link = null) {
  const ids = [...new Set(userIds)].filter(Boolean);
  if (ids.length === 0) return;
  await prisma.notification.createMany({
    data: ids.map((userId) => ({ userId, message, link })),
  });
}
