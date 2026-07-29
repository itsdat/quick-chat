import { useThemeStore } from "@/stores/useThemeStore";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggleButton() {
  const { themeName, toggleTheme } = useThemeStore();
  const isDark = themeName === "dark";

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className={`relative h-9 w-18 scale-[0.7] overflow-hidden rounded-full p-1 transition-colors duration-500 ease-out ${
        isDark
          ? "bg-linear-to-br from-indigo-950 to-violet-900"
          : "bg-linear-to-br from-sky-300 to-blue-100"
      }`}
    >
      {/* Sao lấp lánh — chỉ hiện khi dark */}
      <span
        className={`absolute left-3 top-2 h-0.75 w-0.75 rounded-full bg-white transition-opacity duration-700 ${
          isDark ? "opacity-80" : "opacity-0"
        }`}
      />
      <span
        className={`absolute left-8 top-4 h-0.5 w-0.5 rounded-full bg-white transition-opacity delay-100 duration-700 ${
          isDark ? "opacity-60" : "opacity-0"
        }`}
      />
      <span
        className={`absolute left-5 top-5.5 h-0.5 w-0.5 rounded-full bg-white transition-opacity delay-200 duration-700 ${
          isDark ? "opacity-70" : "opacity-0"
        }`}
      />

      {/* Mây — chỉ hiện khi light */}
      <span
        className={`absolute right-2.5 top-3 h-2 w-4 rounded-full bg-white/70 blur-[1px] transition-opacity duration-500 ${
          isDark ? "opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`absolute right-3 top-2 h-2 w-2 rounded-full bg-white/70 blur-[1px] transition-opacity duration-500 ${
          isDark ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Nút trượt */}
      <span
        className={`relative z-10 flex h-6.5 w-6.5 items-center justify-center rounded-full shadow-lg transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isDark
            ? "translate-x-9.5 bg-slate-100 shadow-violet-500/50"
            : "translate-x-0 bg-white shadow-amber-400/60"
        }`}
      >
        <Sun
          className={`absolute h-4 w-4 text-amber-500 transition-all duration-500 ${
            isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
          }`}
        />
        <Moon
          className={`absolute h-4 w-4 text-indigo-500 transition-all duration-500 ${
            isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
          }`}
        />
      </span>
    </button>
  );
}