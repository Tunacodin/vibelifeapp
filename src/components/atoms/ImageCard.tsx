import { View, Pressable } from "@/tw";
import { Image } from "@/tw/image";
import { Text } from "./Text";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import type { TaggedUser } from "../../features/profile/types";

type ImageCardProps = {
  uri: string;
  aspectRatio?: number;
  locationName?: string;
  caption?: string;
  likeCount?: number;
  commentCount?: number;
  taggedUsers?: TaggedUser[];
  className?: string;
  onPress?: () => void;
};

export function ImageCard({
  uri,
  aspectRatio = 1,
  locationName,
  caption,
  likeCount,
  commentCount,
  taggedUsers = [],
  className = "",
  onPress,
}: ImageCardProps) {
  return (
    <Pressable
      className={`overflow-hidden active:opacity-90 ${className}`}
      style={{ borderRadius: 14, borderCurve: "continuous" }}
      onPress={onPress}
    >
      <Image
        source={{ uri }}
        style={{ aspectRatio, width: "100%" }}
        className="bg-bg-tertiary object-cover"
      />

      {/* Tagged users — sağ üst */}
      {taggedUsers.length > 0 && (
        <View
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            flexDirection: "row",
          }}
        >
          {taggedUsers.slice(0, 3).map((user, index) => (
            <View
              key={user.id}
              style={{
                marginLeft: index === 0 ? 0 : -8,
                borderWidth: 1.5,
                borderColor: "rgba(255,255,255,0.9)",
                borderRadius: 11,
                zIndex: 3 - index,
              }}
            >
              <Image
                source={{ uri: user.avatarUri }}
                style={{ width: 22, height: 22, borderRadius: 11 }}
                className="object-cover"
              />
            </View>
          ))}
          {taggedUsers.length > 3 && (
            <View
              style={{
                marginLeft: -8,
                width: 22,
                height: 22,
                borderRadius: 11,
                backgroundColor: "rgba(0,0,0,0.6)",
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 1.5,
                borderColor: "rgba(255,255,255,0.9)",
              }}
            >
              <Text variant="label" className="text-text-inverse" style={{ fontSize: 8, fontWeight: "700" }}>
                +{taggedUsers.length - 3}
              </Text>
            </View>
          )}
        </View>
      )}

      {/* Blur footer */}
      {(locationName || caption) && (
        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            overflow: "hidden",
            borderBottomLeftRadius: 14,
            borderBottomRightRadius: 14,
          }}
        >
          <BlurView
            intensity={90}
            tint="dark"
            style={{
              paddingHorizontal: 10,
              paddingVertical: 8,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            {/* Sol: mekan + caption */}
            <View className="flex-1" style={{ marginRight: 8 }}>
              {locationName && (
                <Text
                  variant="label"
                  style={{ fontSize: 11, fontWeight: "700", color: "#FFFFFF" }}
                  numberOfLines={1}
                >
                  {locationName}
                </Text>
              )}
              {caption && (
                <Text
                  variant="label"
                  style={{ fontSize: 10, color: "rgba(255,255,255,0.85)", marginTop: 2 }}
                  numberOfLines={1}
                >
                  {caption}
                </Text>
              )}
            </View>

            {/* Sağ: beğeni + yorum */}
            <View className="flex-row items-center" style={{ gap: 8 }}>
              {likeCount != null && (
                <View className="flex-row items-center" style={{ gap: 3 }}>
                  <Ionicons name="heart" size={11} color="#FFFFFF" />
                  <Text variant="label" style={{ fontSize: 10, color: "#FFFFFF", fontWeight: "600" }}>
                    {likeCount}
                  </Text>
                </View>
              )}
              {commentCount != null && (
                <View className="flex-row items-center" style={{ gap: 3 }}>
                  <Ionicons name="chatbubble" size={10} color="#FFFFFF" />
                  <Text variant="label" style={{ fontSize: 10, color: "#FFFFFF", fontWeight: "600" }}>
                    {commentCount}
                  </Text>
                </View>
              )}
            </View>
          </BlurView>
        </View>
      )}
    </Pressable>
  );
}
