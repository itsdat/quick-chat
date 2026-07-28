// src/components/common/ThemeSync.tsx
import { useEffect } from "react";
import { useThemeStore } from "@/stores/useThemeStore";

export default function ThemeSync() {
  const themeName = useThemeStore((state) => state.themeName);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", themeName === "dark");
  }, [themeName]);

  return null;
}