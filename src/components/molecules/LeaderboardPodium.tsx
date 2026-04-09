import { View } from "@/tw";
import { Avatar } from "../atoms/Avatar";
import { Text } from "../atoms/Text";
import type { LeaderboardEntry } from "../../features/leaderboard/types";

type PodiumItemProps = {
  entry: LeaderboardEntry;
  variant: "gold" | "silver" | "bronze";
};

const podiumConfig = {
  gold: {
    avatarSize: "xl" as const,
    ringColor: "border-[#FFD700]",
    ringWidth: "border-[3px]",
    rankBg: "bg-[#FFD700]",
    pillarHeight: "h-[72px]",
    pillarColor: "bg-[#FFD700]",
    topOffset: "mt-[0px]",
    crown: true,
  },
  silver: {
    avatarSize: "lg" as const,
    ringColor: "border-[#A8A8A8]",
    ringWidth: "border-[2px]",
    rankBg: "bg-[#A8A8A8]",
    pillarHeight: "h-[52px]",
    pillarColor: "bg-[#A8A8A8]",
    topOffset: "mt-[24px]",
    crown: false,
  },
  bronze: {
    avatarSize: "lg" as const,
    ringColor: "border-[#CD7F32]",
    ringWidth: "border-[2px]",
    rankBg: "bg-[#CD7F32]",
    pillarHeight: "h-[40px]",
    pillarColor: "bg-[#CD7F32]",
    topOffset: "mt-[36px]",
    crown: false,
  },
};

function PodiumItem({ entry, variant }: PodiumItemProps) {
  const config = podiumConfig[variant];
  const rankNumber = variant === "gold" ? 1 : variant === "silver" ? 2 : 3;

  return (
    <View className={`items-center flex-1 ${config.topOffset}`}>
      {/* Crown for 1st */}
      {config.crown && (
        <Text variant="h2" className="mb-[-4px]">
          👑
        </Text>
      )}

      {/* Avatar with ring + rank badge */}
      <View className="relative">
        <View className={`rounded-full ${config.ringWidth} ${config.ringColor}`}>
          <Avatar uri={entry.avatarUri} fallback={entry.name} size={config.avatarSize} />
        </View>
        <View
          className={`absolute -bottom-[8px] left-1/2 -translate-x-1/2 w-[24px] h-[24px] rounded-full ${config.rankBg} items-center justify-center shadow-sm`}
        >
          <Text variant="label" className="text-white font-bold text-[12px]">
            {rankNumber}
          </Text>
        </View>
      </View>

      {/* Name */}
      <Text variant="bodyBold" className="text-center mt-[12px]" numberOfLines={1}>
        {entry.name}
      </Text>

      {/* Points */}
      <Text variant="caption" className="text-text-brand font-semibold mt-[2px]">
        {entry.points.toLocaleString()} pts
      </Text>

      {/* Streak */}
      <Text variant="label" className="mt-[2px]">
        🔥 {entry.streak} gün
      </Text>

      {/* Pillar */}
      <View
        className={`w-[90%] ${config.pillarHeight} rounded-t-[12px] mt-[10px] overflow-hidden`}
      >
        <View className={`flex-1 ${config.pillarColor} opacity-15`} />
        <View className={`h-[3px] ${config.pillarColor} opacity-30`} />
      </View>
    </View>
  );
}

type LeaderboardPodiumProps = {
  entries: [LeaderboardEntry, LeaderboardEntry, LeaderboardEntry];
};

export function LeaderboardPodium({ entries }: LeaderboardPodiumProps) {
  const [first, second, third] = entries;

  return (
    <View className="px-[12px] pt-[20px] pb-[8px] bg-bg-primary">
      <View className="flex-row items-end justify-center gap-[6px]">
        <PodiumItem entry={second} variant="silver" />
        <PodiumItem entry={first} variant="gold" />
        <PodiumItem entry={third} variant="bronze" />
      </View>
    </View>
  );
}
