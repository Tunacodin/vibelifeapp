import { View } from "@/tw";
import { Avatar } from "../atoms/Avatar";
import { Text } from "../atoms/Text";
import { Icon } from "../atoms/Icon";
import type { Notification, NotificationType } from "../../features/notifications/types";

const typeConfig: Record<NotificationType, { icon: string; color: string }> = {
  like: { icon: "heart", color: "#F4212E" },
  comment: { icon: "chatbubble", color: "#1D9BF0" },
  repost: { icon: "repeat", color: "#00BA7C" },
  follow: { icon: "person-add", color: "#7856FF" },
  mention: { icon: "at", color: "#FFD400" },
};

type NotificationRowProps = {
  notification: Notification;
};

export function NotificationRow({ notification }: NotificationRowProps) {
  const config = typeConfig[notification.type];

  return (
    <View
      className={`flex-row px-[16px] py-[12px] gap-[12px] ${
        notification.isRead ? "bg-bg-primary" : "bg-bg-secondary"
      }`}
    >
      {/* Type icon */}
      <View className="w-[32px] items-center pt-[4px]">
        <Icon name={config.icon as any} size="md" color={config.color} />
      </View>

      {/* Content */}
      <View className="flex-1 gap-[6px]">
        <View className="flex-row items-center gap-[8px]">
          <Avatar uri={notification.actor.avatarUri} fallback={notification.actor.name} size="sm" />
          <View className="flex-1">
            <Text variant="body">
              <Text variant="bodyBold">{notification.actor.name}</Text>
              {"  "}
              {notification.message}
            </Text>
          </View>
        </View>

        {notification.postPreview && (
          <Text variant="caption" numberOfLines={1} className="text-text-tertiary ml-[40px]">
            {notification.postPreview}
          </Text>
        )}
      </View>
    </View>
  );
}
