import type { User } from "../feed/types";

export type NotificationType = "like" | "comment" | "repost" | "follow" | "mention";

export type Notification = {
  id: string;
  type: NotificationType;
  actor: User;
  message: string;
  postPreview?: string;
  isRead: boolean;
  createdAt: string;
};
