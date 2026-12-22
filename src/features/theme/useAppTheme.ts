import * as React from "react";
import { STORAGE_KEYS } from "@/config/constants";
import { storage } from "@/services";
import { useAppStore } from "@/store/useAppStore";
import type { ThemeMode } from "@/types";
import { buildAppTheme } from "./theme";

function isThemeMode(value: string | null): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

function getSystemThemeMode(): "light" | "dark" {
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return "light";
}

export function useAppTheme() {
  const mode = useAppStore((s) => s.mode);
  const setMode = useAppStore((s) => s.setMode);
  const [resolvedMode, setResolvedMode] = React.useState<"light" | "dark">(
    getSystemThemeMode
  );

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const syncMode = () => {
      if (mode === "system") {
        setResolvedMode(mediaQuery.matches ? "dark" : "light");
      } else {
        setResolvedMode(mode);
      }
    };

    syncMode();
    mediaQuery.addEventListener("change", syncMode);
    return () => mediaQuery.removeEventListener("change", syncMode);
  }, [mode]);

  React.useEffect(() => {
    storage.get(STORAGE_KEYS.THEME_MODE).then((stored) => {
      if (isThemeMode(stored)) {
        setMode(stored);
      }
    });
  }, [setMode]);

  return React.useMemo(() => buildAppTheme(resolvedMode), [resolvedMode]);
}
