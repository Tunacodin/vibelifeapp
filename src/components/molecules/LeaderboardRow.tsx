import { View } from "@/tw";
import { Avatar } from "../atoms/Avatar";
import { Text } from "../atoms/Text";

type LeaderboardRowProps = {
  rank: number;
  name: string;
  avatarUri: string | null;
  points: number;
  streak: number;
};

export function LeaderboardRow({
  rank,
  name,
  avatarUri,
  points,
  streak,
}: LeaderboardRowProps) {
  return (
    <View className="flex-row items-center px-[16px] py-[12px] gap-[12px] bg-bg-primary">
      <View className="w-[28px] items-center">
        <Text variant="bodyBold" className="text-text-secondary">
          {rank}
        </Text>
      </View>

      <Avatar uri={avatarUri} fallback={name} size="md" />

      <View className="flex-1">
        <Text variant="bodyBold">{name}</Text>
        <Text variant="caption">🔥 {streak} gün</Text>
      </View>

      <Text variant="bodyBold" className="text-text-brand">
        {points.toLocaleString()} pts
      </Text>
    </View>
  );
}
