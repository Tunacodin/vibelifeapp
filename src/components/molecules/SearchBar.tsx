import { Input } from "../atoms/Input";

type SearchBarProps = {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  className?: string;
};

export function SearchBar({
  placeholder = "Ara...",
  value,
  onChangeText,
  className = "",
}: SearchBarProps) {
  return (
    <Input
      icon="search"
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      className={className}
    />
  );
}
