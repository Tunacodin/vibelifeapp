import { View } from "@/tw";
import { LeaderboardList } from "../organisms/LeaderboardList";
import { mockLeaderboard } from "../../features/leaderboard/mock-data";

export function LeaderboardTemplate() {
  return (
    <View className="flex-1 bg-bg-primary">
      <LeaderboardList entries={mockLeaderboard} />
    </View>
  );
}
