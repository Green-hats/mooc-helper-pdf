import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { EXTERNAL_URLS, STORAGE_KEYS } from "@/config/constants";
import { clearPaperCache, useCourseLoader } from "@/hooks";
import { storage } from "@/services";
import { useAppStore } from "@/store/useAppStore";
import { openExternal } from "@/utils";

export function MobTokenForm() {
  const [value, setValue] = React.useState("");
  const [showToken, setShowToken] = React.useState(false);

  const hasToken = useAppStore((s) => s.hasToken);
  const setHasToken = useAppStore((s) => s.setHasToken);
  const setSelectedCourse = useAppStore((s) => s.setSelectedCourse);
  const resetSession = useAppStore((s) => s.resetSession);
  const setSettingsOpen = useAppStore((s) => s.setSettingsOpen);
  const showMessage = useAppStore((s) => s.showMessage);
  const { loading: saving, loadCourses } = useCourseLoader();

  React.useEffect(() => {
    storage.get(STORAGE_KEYS.MOB_TOKEN).then((storedMobToken) => {
      setValue(storedMobToken ?? "");
    });
  }, []);

  const handleSave = async () => {
    const trimmed = value.trim();
    if (!trimmed) {
      showMessage("请输入有效的 mob-token", "warning");
      return;
    }

    const ok = await loadCourses({
      page: 1,
      updateRecent: true,
      errorFallback: "Token 验证失败",
      tokenOverride: trimmed,
    });

    if (ok) {
      await storage.set(STORAGE_KEYS.MOB_TOKEN, trimmed);
      clearPaperCache();
      setHasToken(true);
      setSelectedCourse(null);
      showMessage("mob-token 保存成功，已加载课程列表", "success");
      setSettingsOpen(false);
    }
  };

  const handleClear = async () => {
    await storage.remove(STORAGE_KEYS.MOB_TOKEN);
    clearPaperCache();
    resetSession();
    setValue("");
    showMessage("已清除 mob-token", "info");
  };

  return (
    <Box
      component="form"
      onSubmit={(e) => {
        e.preventDefault();
        void handleSave();
      }}
      sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
    >
      <TextField
        size="small"
        fullWidth
        type={showToken ? "text" : "password"}
        placeholder="粘贴抓包获取的 mob-token"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-labelledby="settings-mob-token"
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  edge="end"
                  aria-label={showToken ? "隐藏 token" : "显示 token"}
                  onClick={() => setShowToken((prev) => !prev)}
                >
                  {showToken ? (
                    <VisibilityOff fontSize="small" />
                  ) : (
                    <Visibility fontSize="small" />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />
      <Stack direction="row" spacing={1}>
        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={saving}
          startIcon={
            saving ? <CircularProgress size={16} color="inherit" /> : null
          }
        >
          {saving ? "验证并加载课程..." : "保存并加载课程"}
        </Button>
        {hasToken && (
          <Button
            type="button"
            variant="outlined"
            color="error"
            disabled={saving}
            onClick={() => void handleClear()}
            sx={{ flexShrink: 0 }}
          >
            清除
          </Button>
        )}
      </Stack>
      <Typography variant="caption" color="text.secondary" fontWeight={400}>
        如何获取？查看{" "}
        <Link
          component="button"
          type="button"
          variant="caption"
          onClick={() => void openExternal(EXTERNAL_URLS.PCAPDROID_GUIDE)}
        >
          PCAPdroid
        </Link>{" "}
        或{" "}
        <Link
          component="button"
          type="button"
          variant="caption"
          onClick={() => void openExternal(EXTERNAL_URLS.CHARLES_GUIDE)}
        >
          Charles
        </Link>{" "}
        抓包教程
      </Typography>
    </Box>
  );
}
