import { View } from "@/tw";
import { Text } from "./Text";

type BadgeProps = {
  count: number;
  variant?: "danger" | "brand" | "success";
  className?: string;
};

const variantClasses: Record<string, string> = {
  danger: "bg-bg-danger",
  brand: "bg-bg-brand",
  success: "bg-bg-success",
};

export function Badge({ count, variant = "danger", className = "" }: BadgeProps) {
  if (count <= 0) return null;

  const display = count > 99 ? "99+" : String(count);

  return (
    <View
      className={`min-w-[18px] h-[18px] rounded-full items-center justify-center px-[4px] ${variantClasses[variant]} ${className}`}
    >
      <Text variant="label" className="text-text-inverse text-[11px] font-bold">
        {display}
      </Text>
    </View>
  );
}
