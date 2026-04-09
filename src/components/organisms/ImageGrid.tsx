import { View } from "@/tw";
import { useWindowDimensions } from "react-native";
import { ImageCard } from "../atoms/ImageCard";
import type { ProfilePost } from "../../features/profile/types";

type ImageGridProps = {
  posts: ProfilePost[];
  onPostPress?: (post: ProfilePost) => void;
};

export function ImageGrid({ posts, onPostPress }: ImageGridProps) {
  const { width } = useWindowDimensions();
  const numColumns = 2;
  const gap = 4;
  const columnWidth = (width - gap * (numColumns + 1)) / numColumns;

  const columns: ProfilePost[][] = Array.from({ length: numColumns }, () => []);
  const columnHeights = new Array(numColumns).fill(0);

  for (const post of posts) {
    const shortestCol = columnHeights.indexOf(Math.min(...columnHeights));
    columns[shortestCol].push(post);
    columnHeights[shortestCol] += columnWidth / post.aspectRatio;
  }

  return (
    <View className="flex-row px-[4px] pt-[4px]">
      {columns.map((column, colIndex) => (
        <View key={colIndex} className="flex-1" style={{ marginHorizontal: gap / 2 }}>
          {column.map((item) => (
            <View key={item.id} style={{ marginBottom: gap }}>
              <ImageCard
                uri={item.imageUri}
                aspectRatio={item.aspectRatio}
                locationName={item.locationName}
                caption={item.caption}
                likeCount={item.likeCount}
                commentCount={item.commentCount}
                taggedUsers={item.taggedUsers}
                onPress={() => onPostPress?.(item)}
              />
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}
