import * as React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import CircularProgress from "@mui/material/CircularProgress";
import { courseList as getCourseList } from "@/api";
import { PAGE_SIZE } from "@/constants";
import store from "@/lib/store";
import { useAppStore } from "@/store/useAppStore";

export default function MobToken() {
  const [value, setValue] = React.useState("");
  const [showToken, setShowToken] = React.useState(false);
  const [saving, setSaving] = React.useState(false);

  const setPageCount = useAppStore((s) => s.setPageCount);
  const setCurrentPage = useAppStore((s) => s.setCurrentPage);
  const setCourseList = useAppStore((s) => s.setCourseList);
  const setRecentCourseList = useAppStore((s) => s.setRecentCourseList);
  const setHasToken = useAppStore((s) => s.setHasToken);
  const setSettingsOpen = useAppStore((s) => s.setSettingsOpen);
  const showMessage = useAppStore((s) => s.showMessage);

  React.useEffect(() => {
    store.get("mob-token").then((storedMobToken) => {
      setValue(storedMobToken ?? "");
    });
  }, []);

  const handleSave = async () => {
    const trimmed = value.trim();
    if (!trimmed) {
      showMessage("请输入有效的 mob-token", "warning");
      return;
    }

    setSaving(true);
    try {
      await store.set("mob-token", trimmed);
      setHasToken(true);
      const { status, results } = await getCourseList(1, PAGE_SIZE);
      if (status.code === 0) {
        setPageCount(results.pagination.totlePageCount);
        setCurrentPage(1);
        setCourseList(results.result ?? []);
        setRecentCourseList(results.result ?? []);
        showMessage("mob-token 保存成功，已加载课程列表", "success");
        setSettingsOpen(false);
      } else {
        showMessage(status.message || "Token 验证失败", "error");
      }
    } catch (error) {
      showMessage(String(error), "error");
    } finally {
      setSaving(false);
    }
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
      <Button
        type="submit"
        variant="contained"
        disabled={saving}
        startIcon={saving ? <CircularProgress size={16} color="inherit" /> : null}
      >
        {saving ? "验证并加载课程..." : "保存并加载课程"}
      </Button>
    </Box>
  );
}
