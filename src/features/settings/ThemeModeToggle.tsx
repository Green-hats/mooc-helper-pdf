import * as React from "react";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeIcon from "@mui/icons-material/LightMode";
import SettingsBrightnessIcon from "@mui/icons-material/SettingsBrightness";
import { styled } from "@mui/material/styles";
import { STORAGE_KEYS } from "@/config/constants";
import { storage } from "@/services";
import { useAppStore } from "@/store/useAppStore";
import type { ThemeMode } from "@/types";

const IconToggleButton = styled(ToggleButton)({
  display: "flex",
  justifyContent: "center",
  width: "100%",
  "& > *": {
    marginRight: "8px",
  },
});

export function ThemeModeToggle() {
  const mode = useAppStore((s) => s.mode);
  const setMode = useAppStore((s) => s.setMode);

  const handleChange = (
    _: React.MouseEvent<HTMLElement>,
    value: ThemeMode | null
  ) => {
    if (!value) return;
    setMode(value);
    void storage.set(STORAGE_KEYS.THEME_MODE, value);
  };

  return (
    <ToggleButtonGroup
      exclusive
      value={mode}
      color="primary"
      onChange={handleChange}
      aria-labelledby="settings-mode"
      fullWidth
    >
      <IconToggleButton value="light" aria-label="浅色模式">
        <LightModeIcon fontSize="small" />
        Light
      </IconToggleButton>
      <IconToggleButton value="system" aria-label="跟随系统">
        <SettingsBrightnessIcon fontSize="small" />
        System
      </IconToggleButton>
      <IconToggleButton value="dark" aria-label="深色模式">
        <DarkModeOutlinedIcon fontSize="small" />
        Dark
      </IconToggleButton>
    </ToggleButtonGroup>
  );
}
