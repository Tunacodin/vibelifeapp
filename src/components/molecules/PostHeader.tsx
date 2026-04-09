import { View } from "@/tw";
import { Avatar } from "../atoms/Avatar";
import { Text } from "../atoms/Text";

type PostHeaderProps = {
  name: string;
  handle: string;
  avatarUri: string | null;
  timeAgo: string;
  location?: string;
};

export function PostHeader({ name, handle, avatarUri, timeAgo, location }: PostHeaderProps) {
  return (
    <View className="flex-row items-start gap-[12px]">
      <Avatar uri={avatarUri} fallback={name} size="md" />
      <View className="flex-1">
        <View className="flex-row items-center gap-[4px] flex-wrap">
          <Text variant="bodyBold">{name}</Text>
          <Text variant="caption">@{handle}</Text>
          <Text variant="caption">·</Text>
          <Text variant="caption">{timeAgo}</Text>
        </View>
        {location && (
          <View className="flex-row items-center gap-[4px] mt-[2px]">
            <Text variant="label" className="text-text-brand">
              📍 {location}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
