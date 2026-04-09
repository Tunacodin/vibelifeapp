import { View } from "@/tw";
import { Avatar } from "../atoms/Avatar";
import { Text } from "../atoms/Text";

type Companion = {
  id: string;
  name: string;
  avatarUri: string | null;
};

type GroupAvatarsProps = {
  companions: Companion[];
  maxVisible?: number;
  className?: string;
};

export function GroupAvatars({ companions, maxVisible = 3, className = "" }: GroupAvatarsProps) {
  if (companions.length === 0) return null;

  const visible = companions.slice(0, maxVisible);
  const firstName = companions[0].name.split(" ")[0];

  return (
    <View className={`flex-row items-center gap-[8px] mt-[8px] ${className}`}>
      <View className="flex-row">
        {visible.map((companion, index) => (
          <View
            key={companion.id}
            style={{ marginLeft: index === 0 ? 0 : -8 }}
            className="border-2 border-bg-primary rounded-full"
          >
            <Avatar uri={companion.avatarUri} fallback={companion.name} size="xs" />
          </View>
        ))}
      </View>
      <Text variant="caption">
        {companions.length === 1
          ? `${firstName} ile birlikte`
          : `${firstName} + ${companions.length - 1} kişi ile birlikte`}
      </Text>
    </View>
  );
}
