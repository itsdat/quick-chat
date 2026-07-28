// ToastProvider.tsx
import { useThemeStore } from "@/stores/useThemeStore";
import { GooeyToaster } from "goey-toast";
import type { ReactNode } from "react";

export default function ToastProvider({ children }: { children: ReactNode }) {
  const themeName = useThemeStore((state) => state.themeName);
  const hasHydrated = useThemeStore((state) => state.hasHydrated);

  return (
    <>
      {hasHydrated && (
        <GooeyToaster position="top-center" theme={themeName} />
      )}
      {children}
    </>
  );
}