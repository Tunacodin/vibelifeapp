import { View, TextInput } from "@/tw";
import { Icon } from "./Icon";
import type { Ionicons } from "@expo/vector-icons";

type InputProps = {
  icon?: keyof typeof Ionicons.glyphMap;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  className?: string;
};

export function Input({ icon, className = "", ...props }: InputProps) {
  return (
    <View
      className={`flex-row items-center bg-bg-tertiary rounded-full ${className}`}
      style={{ paddingHorizontal: 12, paddingVertical: 8, gap: 8 }}
    >
      {icon && <Icon name={icon} size="md" color="#536471" />}
      <TextInput
        className="flex-1 text-text-primary"
        style={{ fontSize: 15 }}
        placeholderTextColor="#8B98A5"
        {...props}
      />
    </View>
  );
}
