import { View, Pressable } from "@/tw";
import { Icon } from "../atoms/Icon";
import { Text } from "../atoms/Text";

type PostActionsProps = {
  likeCount: number;
  commentCount: number;
  repostCount: number;
  isLiked: boolean;
  isBookmarked: boolean;
  onLike?: () => void;
  onComment?: () => void;
  onRepost?: () => void;
  onBookmark?: () => void;
};

function formatCount(count: number): string {
  if (count === 0) return "";
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return String(count);
}

export function PostActions({
  likeCount,
  commentCount,
  repostCount,
  isLiked,
  isBookmarked,
  onLike,
  onComment,
  onRepost,
  onBookmark,
}: PostActionsProps) {
  return (
    <View className="flex-row items-center justify-between mt-[12px]">
      <Pressable onPress={onComment} className="flex-row items-center gap-[4px] active:opacity-60">
        <Icon name="chatbubble-outline" size="md" color="#536471" />
        <Text variant="caption">{formatCount(commentCount)}</Text>
      </Pressable>

      <Pressable onPress={onRepost} className="flex-row items-center gap-[4px] active:opacity-60">
        <Icon name="repeat-outline" size="md" color="#536471" />
        <Text variant="caption">{formatCount(repostCount)}</Text>
      </Pressable>

      <Pressable onPress={onLike} className="flex-row items-center gap-[4px] active:opacity-60">
        <Icon
          name={isLiked ? "heart" : "heart-outline"}
          size="md"
          color={isLiked ? "#F4212E" : "#536471"}
        />
        <Text variant="caption" className={isLiked ? "text-bg-danger" : ""}>
          {formatCount(likeCount)}
        </Text>
      </Pressable>

      <Pressable onPress={onBookmark} className="active:opacity-60">
        <Icon
          name={isBookmarked ? "bookmark" : "bookmark-outline"}
          size="md"
          color={isBookmarked ? "#1D9BF0" : "#536471"}
        />
      </Pressable>
    </View>
  );
}
