import { Animated, Platform, StatusBar } from "react-native";
import { View } from "@/tw";
import { Image } from "@/tw/image";
import { Avatar } from "../atoms/Avatar";
import { Text } from "../atoms/Text";
import { Button } from "../atoms/Button";
import type { UserProfile } from "../../features/profile/types";

const STATUS_BAR_HEIGHT = Platform.OS === "ios" ? 54 : (StatusBar.currentHeight ?? 0);
const BANNER_HEIGHT = 220;
export const HEADER_EXPANDED_HEIGHT = BANNER_HEIGHT + 180;

type ProfileHeaderProps = {
  profile: UserProfile;
  scrollY: Animated.Value;
  onEditProfile?: () => void;
};

export function ProfileHeader({ profile, scrollY, onEditProfile }: ProfileHeaderProps) {
  // === STYLE 3: Overlay Darken ===
  // Banner sabit durur, sadece kararır
  const bannerScale = scrollY.interpolate({
    inputRange: [-BANNER_HEIGHT, 0],
    outputRange: [2, 1],
    extrapolate: "clamp",
  });

  const bannerTranslateY = scrollY.interpolate({
    inputRange: [-BANNER_HEIGHT, 0],
    outputRange: [-BANNER_HEIGHT / 2, 0],
    extrapolate: "clamp",
  });

  const overlayOpacity = scrollY.interpolate({
    inputRange: [0, BANNER_HEIGHT],
    outputRange: [0, 0.8],
    extrapolate: "clamp",
  });

  // Profile info fade out — daha geç başlar, header tamamen geçene kadar görünür
  const infoOpacity = scrollY.interpolate({
    inputRange: [BANNER_HEIGHT * 0.8, HEADER_EXPANDED_HEIGHT],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  const infoTranslateY = scrollY.interpolate({
    inputRange: [0, HEADER_EXPANDED_HEIGHT],
    outputRange: [0, -20],
    extrapolate: "clamp",
  });

  return (
    <View>
      {/* Banner */}
      <Animated.View
        style={{
          height: BANNER_HEIGHT,
          overflow: "hidden",
          transform: [{ translateY: bannerTranslateY }, { scale: bannerScale }],
        }}
      >
        <View className="w-full h-full bg-bg-tertiary">
          {profile.coverUri && (
            <Image
              source={{ uri: profile.coverUri }}
              className="w-full h-full object-cover"
            />
          )}
        </View>

        {/* Dark overlay */}
        <Animated.View
          style={{
            position: "absolute",
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "#000",
            opacity: overlayOpacity,
          }}
        />
      </Animated.View>

      {/* Profile info */}
      <View className="px-[16px]">
        {/* Avatar + Button row — bu kısım fade olur */}
        <Animated.View
          style={{
            opacity: infoOpacity,
            transform: [{ translateY: infoTranslateY }],
          }}
        >
          <View className="mt-[-28px] mb-[8px] flex-row justify-between items-end">
            <View className="border-[3px] border-bg-primary rounded-full">
              <Avatar uri={profile.avatarUri} fallback={profile.name} size="xl" />
            </View>
            <Button
              variant="outline"
              size="sm"
              label="Profili Düzenle"
              onPress={onEditProfile}
            />
          </View>
        </Animated.View>

        {/* Text content — opacity değişmez */}
        <Text variant="h3">{profile.name}</Text>
        <Text variant="caption" className="mt-[1px]">@{profile.handle}</Text>
        <Text variant="body" className="mt-[6px]">{profile.bio}</Text>

        <View className="flex-row gap-[16px] mt-[10px] mb-[8px]">
          <View className="flex-row items-baseline gap-[4px]">
            <Text variant="h3">{profile.followingCount}</Text>
            <Text variant="body" className="text-text-secondary">Takip</Text>
          </View>
          <View className="flex-row items-baseline gap-[4px]">
            <Text variant="h3">{profile.followerCount}</Text>
            <Text variant="body" className="text-text-secondary">Takipçi</Text>
          </View>
          <View className="flex-row items-baseline gap-[4px]">
            <Text variant="h3">{profile.postCount}</Text>
            <Text variant="body" className="text-text-secondary">Paylaşım</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
