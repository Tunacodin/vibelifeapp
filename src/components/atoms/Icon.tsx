import { Ionicons } from "@expo/vector-icons";

type IconSize = "sm" | "md" | "lg" | "xl";

type IconProps = {
  name: keyof typeof Ionicons.glyphMap;
  size?: IconSize;
  color?: string;
  className?: string;
};

const sizeMap: Record<IconSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
};

export function Icon({ name, size = "md", color, className }: IconProps) {
  return (
    <Ionicons
      name={name}
      size={sizeMap[size]}
      color={color}
      className={className}
    />
  );
}
