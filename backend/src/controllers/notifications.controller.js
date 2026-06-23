import { prisma } from "../lib/prisma.js";
import { HttpError } from "../lib/http.js";

// GET /api/notifications  -> the current user's notifications (newest first)
export async function listMyNotifications(req, res) {
  const notifications = await prisma.notification.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  res.json({ notifications });
}

// PATCH /api/notifications/read-all  -> mark every unread one as read
export async function markAllRead(req, res) {
  const result = await prisma.notification.updateMany({
    where: { userId: req.user.id, isRead: false },
    data: { isRead: true },
  });
  res.json({ updated: result.count });
}

// PATCH /api/notifications/:id  -> mark one as read (owner only)
export async function markRead(req, res) {
  const id = Number(req.params.id);

  const existing = await prisma.notification.findUnique({ where: { id } });
  if (!existing) throw new HttpError(404, "Notification not found");
  if (existing.userId !== req.user.id) {
    throw new HttpError(403, "Not your notification");
  }

  const notification = await prisma.notification.update({
    where: { id },
    data: { isRead: true },
  });
  res.json({ notification });
}
