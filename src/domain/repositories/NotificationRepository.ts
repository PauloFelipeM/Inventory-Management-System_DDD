import { Notification } from "../entities/Notification.js";

export interface NotificationRepository {
  create(notification: Notification): Promise<void>;
  findByRecipient(recipient: string): Promise<Notification[]>;
  findUnread(recipient: string): Promise<Notification[]>;
  markAsRead(id: string): Promise<void>;
}
