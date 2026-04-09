import { View } from "@/tw";
import { Image } from "@/tw/image";
import { PostHeader } from "../molecules/PostHeader";
import { PostActions } from "../molecules/PostActions";
import { GroupAvatars } from "../molecules/GroupAvatars";
import { Text } from "../atoms/Text";
import { Divider } from "../atoms/Divider";
import type { Post } from "../../features/feed/types";

type PostCardProps = {
  post: Post;
  onLike?: () => void;
  onComment?: () => void;
  onRepost?: () => void;
  onBookmark?: () => void;
};

function getTimeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "az once";
  if (diffMin < 60) return `${diffMin}dk`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}sa`;
  const diffDay = Math.floor(diffHour / 24);
  return `${diffDay}g`;
}

export function PostCard({ post, onLike, onComment, onRepost, onBookmark }: PostCardProps) {
  return (
    <View>
      <View className="px-[16px] py-[12px]">
        <PostHeader
          name={post.author.name}
          handle={post.author.handle}
          avatarUri={post.author.avatarUri}
          timeAgo={getTimeAgo(post.createdAt)}
          location={post.location}
        />

        <View className="ml-[52px] mt-[4px]">
          <Text variant="body">{post.content}</Text>

          {post.images.length > 0 && (
            <View className="mt-[12px] rounded-[16px] overflow-hidden">
              <Image
                source={{ uri: post.images[0].uri }}
                style={{
                  width: "100%",
                  aspectRatio: post.images[0].width / post.images[0].height,
                }}
                className="bg-bg-tertiary object-cover"
              />
            </View>
          )}

          {post.companions.length > 0 && (
            <GroupAvatars companions={post.companions} />
          )}

          <PostActions
            likeCount={post.likeCount}
            commentCount={post.commentCount}
            repostCount={post.repostCount}
            isLiked={post.isLiked}
            isBookmarked={post.isBookmarked}
            onLike={onLike}
            onComment={onComment}
            onRepost={onRepost}
            onBookmark={onBookmark}
          />
        </View>
      </View>
      <Divider />
    </View>
  );
}
