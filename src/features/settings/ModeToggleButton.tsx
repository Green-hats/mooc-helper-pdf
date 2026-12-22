import * as React from "react";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import SettingsBrightnessIcon from "@mui/icons-material/SettingsBrightness";
import { styled } from "@mui/material/styles";
import store from "@/lib/store";
import { useAppStore, type ThemeMode } from "@/store/useAppStore";

const IconToggleButton = styled(ToggleButton)({
  display: "flex",
  justifyContent: "center",
  width: "100%",
  "& > *": {
    marginRight: "8px",
  },
});

export default function ModeToggleButton() {
  const mode = useAppStore((s) => s.mode);
  const setMode = useAppStore((s) => s.setMode);

  const changeMode = (
    _: React.MouseEvent<HTMLElement>,
    value: ThemeMode | null
  ) => {
    if (!value) return;
    setMode(value);
    store.set("mode", value);
  };

  return (
    <ToggleButtonGroup
      exclusive
      value={mode}
      color="primary"
      onChange={changeMode}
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
