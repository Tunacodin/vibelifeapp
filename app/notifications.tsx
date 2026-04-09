import { View } from "@/tw";
import { Stack } from "expo-router";
import { NotificationList } from "@/components/organisms/NotificationList";
import { mockNotifications } from "@features/notifications/mock-data";

export default function NotificationsScreen() {
  return (
    <View className="flex-1 bg-bg-primary">
      <Stack.Screen
        options={{
          title: "Bildirimler",
          headerStyle: { backgroundColor: "#FFFFFF" },
          headerTitleStyle: { fontWeight: "700", fontSize: 20 },
          headerShadowVisible: false,
        }}
      />
      <NotificationList notifications={mockNotifications} />
    </View>
  );
}
