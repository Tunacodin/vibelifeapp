import { View } from "@/tw";

type DividerProps = {
  className?: string;
};

export function Divider({ className = "" }: DividerProps) {
  return <View className={`h-[1px] bg-border-primary ${className}`} />;
}
