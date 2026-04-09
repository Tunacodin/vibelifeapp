import { Text as TWText } from "@/tw";
import type { TextProps as TWTextProps } from "@/tw";
import type { TextStyle } from "react-native";

type TextVariant = "h1" | "h2" | "h3" | "body" | "bodyBold" | "caption" | "label" | "link";

type TextProps = TWTextProps & {
  variant?: TextVariant;
};

const variantStyles: Record<TextVariant, TextStyle> = {
  h1: { fontSize: 28, fontWeight: "700", lineHeight: 34 },
  h2: { fontSize: 23, fontWeight: "700", lineHeight: 28 },
  h3: { fontSize: 20, fontWeight: "600", lineHeight: 24 },
  body: { fontSize: 15, fontWeight: "400", lineHeight: 21 },
  bodyBold: { fontSize: 15, fontWeight: "700", lineHeight: 21 },
  caption: { fontSize: 13, fontWeight: "400", lineHeight: 18 },
  label: { fontSize: 11, fontWeight: "500", lineHeight: 14 },
  link: { fontSize: 15, fontWeight: "400", lineHeight: 21 },
};

const variantClasses: Record<TextVariant, string> = {
  h1: "text-text-primary",
  h2: "text-text-primary",
  h3: "text-text-primary",
  body: "text-text-primary",
  bodyBold: "text-text-primary",
  caption: "text-text-secondary",
  label: "text-text-tertiary",
  link: "text-text-link",
};

export function Text({ variant = "body", className = "", style, ...props }: TextProps) {
  return (
    <TWText
      className={`${variantClasses[variant]} ${className}`}
      style={[variantStyles[variant], style]}
      {...props}
    />
  );
}
