import { Pressable } from "@/tw";
import { Text } from "./Text";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  label: string;
  onPress?: () => void;
  className?: string;
  disabled?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-bg-brand active:bg-bg-brand-hover",
  secondary: "bg-bg-tertiary active:bg-border-secondary",
  outline: "border border-border-secondary bg-transparent active:bg-bg-tertiary",
  ghost: "bg-transparent active:bg-bg-tertiary",
};

const sizeStyles: Record<ButtonSize, { paddingHorizontal: number; paddingVertical: number }> = {
  sm: { paddingHorizontal: 12, paddingVertical: 6 },
  md: { paddingHorizontal: 16, paddingVertical: 8 },
  lg: { paddingHorizontal: 20, paddingVertical: 12 },
};

const textVariantClasses: Record<ButtonVariant, string> = {
  primary: "text-text-inverse",
  secondary: "text-text-primary",
  outline: "text-text-primary",
  ghost: "text-text-brand",
};

const textSizeStyles: Record<ButtonSize, { fontSize: number }> = {
  sm: { fontSize: 13 },
  md: { fontSize: 15 },
  lg: { fontSize: 17 },
};

export function Button({
  variant = "primary",
  size = "md",
  label,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <Pressable
      className={`items-center justify-center rounded-full ${variantClasses[variant]} ${className}`}
      style={sizeStyles[size]}
      {...props}
    >
      <Text
        variant="bodyBold"
        className={textVariantClasses[variant]}
        style={textSizeStyles[size]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
