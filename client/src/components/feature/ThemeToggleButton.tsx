import { useThemeStore } from "@/stores/useThemeStore";

export default function ThemeToggleButton() {
  const { themeName, toggleTheme } = useThemeStore();

  return (
    <button
      onClick={toggleTheme}
      className="text-sm text-black dark:text-white"
    >
      {themeName === "dark" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
