import * as React from "react";
import { createTheme } from "@mui/material/styles";
import { deepmerge } from "@mui/utils";
import { getDesignTokens, getThemedComponents } from "./brandingTheme";
import store from "@/lib/store";
import { useAppStore, type ThemeMode } from "@/store/useAppStore";

export function useTheme() {
  const [themeMode, setThemeMode] = React.useState<"light" | "dark">("light");
  const mode = useAppStore((s) => s.mode);
  const setMode = useAppStore((s) => s.setMode);

  React.useEffect(() => {
    if (mode === "system") {
      const mediaQueryList = window.matchMedia("(prefers-color-scheme: dark)");
      setThemeMode(mediaQueryList.matches ? "dark" : "light");
    } else {
      setThemeMode(mode);
    }
  }, [mode]);

  React.useEffect(() => {
    const mediaQueryList = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = (ev: MediaQueryListEvent) => {
      if (mode === "system") {
        setThemeMode(ev.matches ? "dark" : "light");
      }
    };
    mediaQueryList.addEventListener("change", listener);
    return () => {
      mediaQueryList.removeEventListener("change", listener);
    };
  }, [mode]);

  React.useEffect(() => {
    store.get("mode").then((storedMode) => {
      if (
        storedMode === "light" ||
        storedMode === "dark" ||
        storedMode === "system"
      ) {
        setMode(storedMode as ThemeMode);
      }
    });
  }, [setMode]);

  const theme = React.useMemo(() => {
    const designTokens = getDesignTokens(themeMode);
    let newTheme = createTheme(designTokens);
    newTheme = deepmerge(newTheme, getThemedComponents(newTheme));
    return newTheme;
  }, [themeMode]);

  return theme;
}
