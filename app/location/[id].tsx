import { View, Pressable, ScrollView } from "@/tw";
import { Image } from "@/tw/image";
import { Text } from "@/components/atoms/Text";
import { Avatar } from "@/components/atoms/Avatar";
import { Divider } from "@/components/atoms/Divider";
import { PostActions } from "@/components/molecules/PostActions";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, Stack } from "expo-router";
import { FlatList } from "react-native";
import { mockLocations } from "@/features/explore/mock-data";
import type { LocationPost } from "@/features/explore/types";

function getTimeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "az önce";
  if (diffMin < 60) return `${diffMin}dk`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}sa`;
  const diffDay = Math.floor(diffHour / 24);
  return `${diffDay}g`;
}

function LocationPostCard({ post, locationName }: { post: LocationPost; locationName: string }) {
  return (
    <View>
      <View style={{ padding: 16 }}>
        {/* Header — same as Home feed */}
        <View className="flex-row items-start" style={{ gap: 12 }}>
          <Avatar uri={post.authorAvatar} fallback={post.authorName} size="md" />
          <View className="flex-1">
            <View className="flex-row items-center flex-wrap" style={{ gap: 4 }}>
              <Text variant="bodyBold">{post.authorName}</Text>
              <Text variant="caption">@{post.authorHandle}</Text>
              <Text variant="caption">·</Text>
              <Text variant="caption">{getTimeAgo(post.createdAt)}</Text>
            </View>
            <View className="flex-row items-center" style={{ gap: 4, marginTop: 2 }}>
              <Ionicons name="location-outline" size={12} color="#1D9BF0" />
              <Text variant="label" style={{ color: "#1D9BF0", fontSize: 11 }}>
                {locationName}
              </Text>
            </View>
          </View>
        </View>

        {/* Content — indented like Twitter */}
        <View style={{ marginLeft: 52, marginTop: 4 }}>
          <Text variant="body">{post.content}</Text>

          {/* Post image */}
          <View
            style={{
              marginTop: 12,
              borderRadius: 16,
              overflow: "hidden",
              borderCurve: "continuous",
            }}
          >
            <Image
              source={{ uri: post.imageUri }}
              style={{ width: "100%", aspectRatio: 4 / 3 }}
              className="bg-bg-tertiary object-cover"
            />
          </View>

          {/* Actions */}
          <PostActions
            likeCount={post.likeCount}
            commentCount={post.commentCount}
            repostCount={post.repostCount}
            isLiked={false}
            isBookmarked={false}
          />
        </View>
      </View>
      <Divider />
    </View>
  );
}

export default function LocationFeedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const location = mockLocations.find((l) => l.id === id);

  if (!location) {
    return (
      <View className="flex-1 items-center justify-center bg-bg-primary">
        <Text variant="body">Konum bulunamadı</Text>
      </View>
    );
  }

  const maxVisible = 3;

  return (
    <>
      <Stack.Screen
        options={{
          title: location.name,
          headerBackTitle: "Geri",
        }}
      />
      <FlatList
        data={location.recentPosts}
        keyExtractor={(item) => item.id}
        style={{ flex: 1, backgroundColor: "#FFFFFF" }}
        contentInsetAdjustmentBehavior="automatic"
        ListHeaderComponent={
          <View>
            {/* Location info header */}
            <View style={{ padding: 16, gap: 14 }}>
              <View className="flex-row items-center" style={{ gap: 12 }}>
                <View
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    overflow: "hidden",
                    borderCurve: "continuous",
                  }}
                >
                  <Image
                    source={{ uri: location.imageUri }}
                    className="w-full h-full object-cover"
                  />
                </View>
                <View className="flex-1">
                  <Text variant="h3">{location.name}</Text>
                  <View className="flex-row items-center" style={{ gap: 14, marginTop: 4 }}>
                    <View className="flex-row items-center" style={{ gap: 4 }}>
                      <Ionicons name="people-outline" size={14} color="#536471" />
                      <Text variant="caption">{location.totalPeople} kişi</Text>
                    </View>
                    <View className="flex-row items-center" style={{ gap: 4 }}>
                      <Ionicons name="images-outline" size={14} color="#536471" />
                      <Text variant="caption">{location.totalPosts} gönderi</Text>
                    </View>
                  </View>
                </View>
              </View>

              {/* Overlapping avatars */}
              <View className="flex-row items-center" style={{ gap: 8 }}>
                <View className="flex-row">
                  {location.recentUsers.slice(0, maxVisible).map((user, index) => (
                    <View
                      key={user.id}
                      style={{
                        marginLeft: index === 0 ? 0 : -10,
                        borderWidth: 2,
                        borderColor: "#FFFFFF",
                        borderRadius: 16,
                        zIndex: maxVisible - index,
                      }}
                    >
                      <Avatar uri={user.avatarUri} fallback={user.name} size="sm" />
                    </View>
                  ))}
                </View>
                <Text variant="caption" style={{ fontSize: 13 }}>
                  {location.recentUsers[0]?.name}
                  {location.totalPeople > 1 && (
                    <Text variant="bodyBold" style={{ fontSize: 13 }}>
                      {" "}+ {location.totalPeople - 1} kişi daha
                    </Text>
                  )}
                </Text>
              </View>
            </View>
            <Divider />
          </View>
        }
        renderItem={({ item }) => (
          <LocationPostCard post={item} locationName={location.name} />
        )}
      />
    </>
  );
}
