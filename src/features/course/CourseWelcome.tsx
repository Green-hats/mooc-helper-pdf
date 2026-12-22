import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { styled } from "@mui/material/styles";
import { useAppStore } from "@/store/useAppStore";

const GradientText = styled("span")<{
  color?: "primary" | "error" | "success" | "warning";
}>(({ theme, color = "primary" }) => ({
  background:
    theme.palette.mode === "dark"
      ? theme.palette.primary.main
      : `linear-gradient(to right, ${theme.palette[color].main}, ${theme.palette[color][700]})`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
}));

export function CourseWelcome() {
  const hasToken = useAppStore((s) => s.hasToken);
  const setSettingsOpen = useAppStore((s) => s.setSettingsOpen);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        textAlign: "center",
        py: 6,
      }}
    >
      <Box>
        <Typography variant="h1" sx={{ my: 2, maxWidth: 520 }}>
          The MOOC <GradientText>&nbsp;Helper</GradientText> you always wanted
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3, maxWidth: 520 }}>
          查询中国大学MOOC(慕课)单元测验、单元作业、期中/期末测试答案，支持导出复习资料
        </Typography>
        {!hasToken && (
          <Button
            variant="contained"
            size="large"
            startIcon={<SettingsOutlinedIcon />}
            onClick={() => setSettingsOpen(true)}
          >
            配置 mob-token 开始使用
          </Button>
        )}
      </Box>
    </Box>
  );
}
