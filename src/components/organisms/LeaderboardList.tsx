import { View } from "@/tw";
import { FlatList } from "react-native";
import { LeaderboardRow } from "../molecules/LeaderboardRow";
import { LeaderboardPodium } from "../molecules/LeaderboardPodium";
import { Divider } from "../atoms/Divider";
import { Text } from "../atoms/Text";
import type { LeaderboardEntry } from "../../features/leaderboard/types";

type LeaderboardListProps = {
  entries: LeaderboardEntry[];
};

export function LeaderboardList({ entries }: LeaderboardListProps) {
  const topThree = entries.slice(0, 3) as [LeaderboardEntry, LeaderboardEntry, LeaderboardEntry];
  const rest = entries.slice(3);

  return (
    <View className="flex-1">
      <FlatList
        data={rest}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={Divider}
        ListHeaderComponent={
          <View>
            <LeaderboardPodium entries={topThree} />
            <Divider />
            <View className="px-[16px] py-[10px] bg-bg-secondary">
              <Text variant="caption" className="text-text-tertiary">
                Sıralama
              </Text>
            </View>
            <Divider />
          </View>
        }
        renderItem={({ item }) => (
          <LeaderboardRow
            rank={item.rank}
            name={item.name}
            avatarUri={item.avatarUri}
            points={item.points}
            streak={item.streak}
          />
        )}
      />
    </View>
  );
}
