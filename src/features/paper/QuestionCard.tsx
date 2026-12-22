import * as React from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { HtmlContent } from "@/components";

interface QuestionCalloutProps {
  label: string;
  accentColor: "primary.main" | "info.main";
  dataAnswer?: boolean;
  children: React.ReactNode;
}

export function QuestionCallout({
  label,
  accentColor,
  dataAnswer,
  children,
}: QuestionCalloutProps) {
  return (
    <Box
      data-answer={dataAnswer ? "true" : undefined}
      sx={{
        mt: 1.5,
        p: 1.25,
        borderRadius: 1,
        borderLeft: 3,
        borderColor: accentColor,
        bgcolor: (theme) =>
          theme.palette.mode === "dark"
            ? "rgba(255,255,255,0.04)"
            : "rgba(0,127,255,0.05)",
      }}
    >
      <Typography
        variant="caption"
        color={accentColor}
        display="block"
        sx={{ mb: 0.5 }}
      >
        {label}
      </Typography>
      {children}
    </Box>
  );
}

interface QuestionCardProps {
  index: number;
  typeLabel: string;
  score?: number;
  title: string;
  analyse?: string | null;
  titleSpacing?: number;
  children: React.ReactNode;
}

export function QuestionCard({
  index,
  typeLabel,
  score,
  title,
  analyse,
  titleSpacing = 0,
  children,
}: QuestionCardProps) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        p: 2,
        my: 1,
        borderRadius: 1,
        transitionProperty: "background-color",
        transitionDuration: "150ms",
        "&:hover, &:focus": {
          bgcolor: (theme) =>
            theme.palette.mode === "dark" ? "primaryDark.700" : "grey.100",
          "@media (hover: none)": {
            bgcolor: "transparent",
          },
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75 }}>
        <Chip
          label={`${index}. ${typeLabel}`}
          size="small"
          color="primary"
          variant="outlined"
        />
        {score != null && (
          <Typography variant="caption" color="text.secondary">
            {score} 分
          </Typography>
        )}
      </Box>

      <Typography
        color="text.primary"
        variant="h6"
        fontWeight="bold"
        component="div"
        sx={{ mb: titleSpacing }}
      >
        <HtmlContent html={title} />
      </Typography>

      {children}

      {analyse && (
        <QuestionCallout label="解析" accentColor="info.main">
          <Typography variant="body2" component="div" color="text.secondary">
            <HtmlContent html={analyse} />
          </Typography>
        </QuestionCallout>
      )}
    </Box>
  );
}
