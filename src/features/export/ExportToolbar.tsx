import * as React from "react";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import FormControlLabel from "@mui/material/FormControlLabel";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import CodeIcon from "@mui/icons-material/Code";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { useAppStore } from "@/store/useAppStore";
import type { MocPaperDto } from "@/types";
import { formatErrorMessage } from "@/utils";
import { exportQuestionsToHtml, type ExportOptions } from "./exportHtml";
import { exportQuestionsToMarkdown } from "./exportMarkdown";
import { printQuestionsToPdf } from "./printPdf";

interface ExportToolbarProps {
  title: string;
  mocPaperDto: MocPaperDto;
}

export function ExportToolbar({ title, mocPaperDto }: ExportToolbarProps) {
  const [loading, setLoading] = React.useState(false);
  const includeAnswers = useAppStore((s) => s.exportIncludeAnswers);
  const setIncludeAnswers = useAppStore((s) => s.setExportIncludeAnswers);
  const showMessage = useAppStore((s) => s.showMessage);

  const exportOptions: ExportOptions = { includeAnswers };

  const handlePrintPdf = async () => {
    setLoading(true);
    try {
      await printQuestionsToPdf(mocPaperDto, title, exportOptions);
    } catch (error) {
      showMessage(formatErrorMessage(error), "error");
    } finally {
      setLoading(false);
    }
  };

  const runAsyncExport = async (
    exporter: (
      dto: MocPaperDto,
      docTitle: string,
      options?: ExportOptions
    ) => Promise<boolean>,
    successMsg: string
  ) => {
    setLoading(true);
    try {
      const saved = await exporter(mocPaperDto, title, exportOptions);
      if (saved) showMessage(successMsg, "success");
    } catch (error) {
      showMessage(formatErrorMessage(error), "error");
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
        flexWrap: "wrap",
        gap: 1.5,
        px: 2,
        py: 1,
        borderBottom: 1,
        borderColor: "divider",
        position: "sticky",
        top: 56,
        zIndex: 1,
        bgcolor: "background.default",
      }}
    >
      <Typography variant="subtitle2" color="text.secondary" noWrap>
        {title}
      </Typography>

      <Stack
        direction="row"
        spacing={0.5}
        alignItems="center"
        flexShrink={0}
        sx={(theme) => ({
          px: 1.25,
          py: 0.25,
          borderRadius: 1.5,
          border: `1px solid ${theme.palette.divider}`,
          bgcolor:
            theme.palette.mode === "dark"
              ? "rgba(255, 255, 255, 0.03)"
              : theme.palette.grey[50],
        })}
      >
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ userSelect: "none", whiteSpace: "nowrap", mr: 0.25 }}
        >
          导出：
        </Typography>
        {loading && <CircularProgress size={14} sx={{ mr: 0.25 }} />}
        <Tooltip title="打印 / 另存为 PDF">
          <IconButton
            size="small"
            onClick={() => void handlePrintPdf()}
            disabled={loading}
            aria-label="打印或另存为 PDF"
          >
            <PictureAsPdfIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="导出为 HTML 文件">
          <IconButton
            size="small"
            onClick={() =>
              void runAsyncExport(exportQuestionsToHtml, "HTML 文件已导出")
            }
            disabled={loading}
            aria-label="导出为 HTML"
          >
            <CodeIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="导出为 Markdown 文件">
          <IconButton
            size="small"
            onClick={() =>
              void runAsyncExport(
                exportQuestionsToMarkdown,
                "Markdown 文件已导出"
              )
            }
            disabled={loading}
            aria-label="导出为 Markdown"
          >
            <DescriptionOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Divider orientation="vertical" flexItem sx={{ my: 0.6, mx: 0.25 }} />
        <Tooltip title="控制导出文件（PDF / HTML / Markdown）是否包含答案与解析">
          <FormControlLabel
            control={
              <Switch
                size="small"
                checked={includeAnswers}
                onChange={(_, checked) => setIncludeAnswers(checked)}
                disabled={loading}
              />
            }
            label="含答案"
            slotProps={{
              typography: {
                variant: "caption",
                color: "text.secondary",
                sx: { userSelect: "none", whiteSpace: "nowrap" },
              },
            }}
            sx={{ m: 0 }}
          />
        </Tooltip>
      </Stack>
    </Box>
  );
}
