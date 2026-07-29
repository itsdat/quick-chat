// src/stores/useThemeStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "dark" | "light";

interface ThemeStore {
  themeName: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      themeName: "light",
      toggleTheme: () =>
        set((state) => ({
          themeName: state.themeName === "dark" ? "light" : "dark",
        })),
      setTheme: (theme) => set({ themeName: theme }),
      hasHydrated: false,
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "theme-storage",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
