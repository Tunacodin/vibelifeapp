import { Animated, Platform, StatusBar } from "react-native";
import { View } from "@/tw";
import { Image } from "@/tw/image";
import { Text } from "../atoms/Text";
import { Button } from "../atoms/Button";
import type { UserProfile } from "../../features/profile/types";

const STATUS_BAR_HEIGHT = Platform.OS === "ios" ? 54 : (StatusBar.currentHeight ?? 0);
const STICKY_HEIGHT = 56;
const TOTAL_STICKY = STATUS_BAR_HEIGHT + STICKY_HEIGHT;
const SCROLL_THRESHOLD = 340;

type ProfileStickyHeaderProps = {
  profile: UserProfile;
  scrollY: Animated.Value;
  onEditProfile?: () => void;
};

export function ProfileStickyHeader({ profile, scrollY, onEditProfile }: ProfileStickyHeaderProps) {
  // Sticky header'ın translateY ile yukarıdan gelmesi
  const translateY = scrollY.interpolate({
    inputRange: [SCROLL_THRESHOLD - 30, SCROLL_THRESHOLD],
    outputRange: [-TOTAL_STICKY, 0],
    extrapolate: "clamp",
  });

  const opacity = scrollY.interpolate({
    inputRange: [SCROLL_THRESHOLD - 30, SCROLL_THRESHOLD],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Animated.View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transform: [{ translateY }],
        opacity,
      }}
    >
      {/* Blur background */}
      <View
        className="bg-bg-primary/95 border-b border-border-default"
        style={{ paddingTop: STATUS_BAR_HEIGHT, height: TOTAL_STICKY }}
      >
        <View className="flex-1 flex-row items-center px-[12px] gap-[10px]">
          {/* Mini avatar */}
          {profile.avatarUri ? (
            <Image
              source={{ uri: profile.avatarUri }}
              className="w-[32px] h-[32px] rounded-full bg-bg-tertiary object-cover"
            />
          ) : (
            <View className="w-[32px] h-[32px] rounded-full bg-bg-brand items-center justify-center">
              <Text variant="bodyBold" className="text-text-inverse text-[11px]">
                {initials}
              </Text>
            </View>
          )}

          {/* Name + stats */}
          <View className="flex-1">
            <Text variant="bodyBold" numberOfLines={1}>{profile.name}</Text>
            <View className="flex-row gap-[8px]">
              <Text variant="caption" className="text-[11px]">
                {profile.followerCount} takipçi
              </Text>
              <Text variant="caption" className="text-[11px]">
                {profile.postCount} paylaşım
              </Text>
            </View>
          </View>

          {/* Edit button */}
          <Button
            variant="outline"
            size="sm"
            label="Düzenle"
            onPress={onEditProfile}
          />
        </View>
      </View>
    </Animated.View>
  );
}
