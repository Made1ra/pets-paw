"use client";

import { useTheme } from "@/hooks";
import { Eye, ToggleButton } from "@/components";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const handleClick = () => {
    setTheme(!theme);
  };

  return (
    <div className="flex items-center">
      <Eye />
      <ToggleButton onClick={handleClick} />
    </div>
  );
}
