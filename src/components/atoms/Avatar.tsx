import { View } from "@/tw";
import { Image } from "@/tw/image";
import { Text } from "./Text";

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

type AvatarProps = {
  uri?: string | null;
  fallback?: string;
  size?: AvatarSize;
  className?: string;
};

const sizeClasses: Record<AvatarSize, string> = {
  xs: "w-[24px] h-[24px]",
  sm: "w-[32px] h-[32px]",
  md: "w-[40px] h-[40px]",
  lg: "w-[48px] h-[48px]",
  xl: "w-[64px] h-[64px]",
};

const textSizeClasses: Record<AvatarSize, string> = {
  xs: "text-[9px]",
  sm: "text-[11px]",
  md: "text-[13px]",
  lg: "text-[15px]",
  xl: "text-[20px]",
};

export function Avatar({ uri, fallback, size = "md", className = "" }: AvatarProps) {
  const initials = fallback
    ? fallback
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  if (uri) {
    return (
      <Image
        source={{ uri }}
        className={`rounded-full bg-bg-tertiary object-cover ${sizeClasses[size]} ${className}`}
      />
    );
  }

  return (
    <View
      className={`rounded-full bg-bg-brand items-center justify-center ${sizeClasses[size]} ${className}`}
    >
      <Text variant="bodyBold" className={`text-text-inverse ${textSizeClasses[size]}`}>
        {initials}
      </Text>
    </View>
  );
}
