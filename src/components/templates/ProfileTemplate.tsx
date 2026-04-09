import { useRef } from "react";
import { Animated } from "react-native";
import { View } from "@/tw";
import { ProfileHeader, HEADER_EXPANDED_HEIGHT } from "../organisms/ProfileHeader";
import { ProfileStickyHeader } from "../organisms/ProfileStickyHeader";
import { ImageGrid } from "../organisms/ImageGrid";
import { mockProfile, mockProfilePosts } from "../../features/profile/mock-data";

export function ProfileTemplate() {
  const scrollY = useRef(new Animated.Value(0)).current;

  return (
    <View className="flex-1 bg-bg-primary">
      <ProfileStickyHeader profile={mockProfile} scrollY={scrollY} />

      <Animated.ScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        <ProfileHeader profile={mockProfile} scrollY={scrollY} />
        <ImageGrid posts={mockProfilePosts} />
      </Animated.ScrollView>
    </View>
  );
}
