import { View, Pressable } from "@/tw";
import { Text } from "../atoms/Text";

type LocationPinProps = {
  name: string;
  totalPeople: number;
  totalPosts: number;
  onPress?: () => void;
};

export function LocationPin({ name, totalPeople, totalPosts, onPress }: LocationPinProps) {
  return (
    <Pressable onPress={onPress} className="items-center">
      <View className="bg-bg-brand rounded-[12px] px-[10px] py-[6px] items-center">
        <Text variant="label" className="text-text-inverse font-semibold text-[11px]">
          {name}
        </Text>
        <View className="flex-row gap-[8px] mt-[2px]">
          <Text variant="label" className="text-text-inverse text-[10px]">
            👤 {totalPeople}
          </Text>
          <Text variant="label" className="text-text-inverse text-[10px]">
            📝 {totalPosts}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
