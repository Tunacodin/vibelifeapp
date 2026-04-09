import { View } from "@/tw";
import { FlatList } from "react-native";
import { NotificationRow } from "../molecules/NotificationRow";
import { Divider } from "../atoms/Divider";
import { Text } from "../atoms/Text";
import type { Notification } from "../../features/notifications/types";

type NotificationListProps = {
  notifications: Notification[];
};

export function NotificationList({ notifications }: NotificationListProps) {
  if (notifications.length === 0) {
    return (
      <View className="flex-1 items-center justify-center py-[48px]">
        <Text variant="h3">🔔</Text>
        <Text variant="body" className="text-text-secondary mt-[8px]">
          Henüz bildirim yok
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={notifications}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={Divider}
      renderItem={({ item }) => <NotificationRow notification={item} />}
    />
  );
}
