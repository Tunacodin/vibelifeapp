import { FlatList } from "react-native";
import { PostCard } from "../organisms/PostCard";
import { mockPosts } from "../../features/feed/mock-data";

export function HomeTemplate() {
  return (
    <FlatList
      data={mockPosts}
      keyExtractor={(item) => item.id}
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      renderItem={({ item }) => <PostCard post={item} />}
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="automatic"
    />
  );
}
