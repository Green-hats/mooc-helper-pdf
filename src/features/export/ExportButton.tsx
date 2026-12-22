import * as React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import Tooltip from "@mui/material/Tooltip";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import CodeIcon from "@mui/icons-material/Code";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import { useAppStore } from "@/store/useAppStore";
import {
  printQuestionsToPdf,
  exportQuestionsToHtml,
  exportQuestionsToMarkdown,
} from "./exportPdf";

interface ExportButtonProps {
  title: string;
  mocPaperDto: MocPaperDto;
}

export default function ExportButton({ title, mocPaperDto }: ExportButtonProps) {
  const [loading, setLoading] = React.useState(false);
  const showMessage = useAppStore((s) => s.showMessage);

  const handlePrintPdf = () => {
    try {
      printQuestionsToPdf(mocPaperDto, title);
    } catch (e) {
      showMessage(String(e), "error");
    }
  };

  const handleExportHtml = async () => {
    setLoading(true);
    try {
      const saved = await exportQuestionsToHtml(mocPaperDto, title);
      if (saved) showMessage("HTML 文件已导出", "success");
    } catch (e) {
      showMessage(String(e), "error");
    } finally {
      setLoading(false);
    }
  };

  const handleExportMd = async () => {
    setLoading(true);
    try {
      const saved = await exportQuestionsToMarkdown(mocPaperDto, title);
      if (saved) showMessage("Markdown 文件已导出", "success");
    } catch (e) {
      showMessage(String(e), "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 2,
        py: 1,
        borderBottom: 1,
        borderColor: "divider",
        position: "sticky",
        top: 0,
        zIndex: 1,
        bgcolor: "background.default",
      }}
    >
      <Typography variant="subtitle2" color="text.secondary" noWrap sx={{ mr: 2 }}>
        {title}
      </Typography>
      <Stack direction="row" spacing={0.5} alignItems="center">
        {loading && <CircularProgress size={16} sx={{ mr: 0.5 }} />}
        <Tooltip title="打印 / 另存为 PDF">
          <IconButton size="small" onClick={handlePrintPdf} disabled={loading} aria-label="打印或另存为 PDF">
            <PictureAsPdfIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="导出为 HTML 文件">
          <IconButton size="small" onClick={handleExportHtml} disabled={loading} aria-label="导出为 HTML">
            <CodeIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="导出为 Markdown 文件">
          <IconButton size="small" onClick={handleExportMd} disabled={loading} aria-label="导出为 Markdown">
            <DescriptionOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
    </Box>
  );
}
