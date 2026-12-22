import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import LaunchRounded from "@mui/icons-material/LaunchRounded";
import { styled } from "@mui/material/styles";
import { EXTERNAL_URLS } from "@/config/constants";
import type { Course } from "@/types";
import { openExternal } from "@/utils";

const SchoolLabel = styled("span")(({ theme }) => ({
  fontSize: theme.typography.pxToRem(12),
  fontWeight: 700,
  lineHeight: "20px",
  border: `1px solid ${
    theme.palette.mode === "dark"
      ? theme.palette.primaryDark[500]
      : theme.palette.grey[200]
  }`,
  backgroundColor:
    theme.palette.mode === "dark" ? theme.palette.primaryDark[800] : "#FFF",
  padding: theme.spacing(0, 0.8),
  borderRadius: 5,
  whiteSpace: "nowrap",
}));

interface CourseCardProps {
  width?: number | string | Record<string, number | string>;
  course: Course;
  onClick: (course: Course) => void;
}

export function CourseCard({
  width = { xs: "calc(100% - 24px)", sm: 300 },
  course,
  onClick,
}: CourseCardProps) {
  const { id, name, imgUrl, schoolPanel } = course;

  return (
    <Paper
      variant="outlined"
      role="button"
      tabIndex={0}
      onClick={() => onClick(course)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick(course);
        }
      }}
      sx={{
        display: "flex",
        alignItems: "center",
        width,
        p: 2,
        m: 1.5,
        cursor: "pointer",
        transition: "box-shadow 0.2s, border-color 0.2s",
        "&:hover": {
          borderColor: "primary.main",
          boxShadow: (theme) =>
            `0px 4px 20px ${
              theme.palette.mode === "dark"
                ? "rgba(0, 0, 0, 0.5)"
                : "rgba(170, 180, 190, 0.3)"
            }`,
        },
      }}
    >
      <Avatar
        src={imgUrl}
        alt={name}
        slotProps={{ img: { referrerPolicy: "no-referrer" } }}
        sx={{ borderRadius: "4px", width: 106, height: 60, flexShrink: 0 }}
      />
      <Box sx={{ flex: 1, minWidth: 0, ml: 2, textAlign: "left" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Typography
            variant="body2"
            fontWeight="bold"
            title={name}
            sx={{
              flex: 1,
              minWidth: 0,
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
              overflow: "hidden",
            }}
          >
            {name}
          </Typography>
          <Tooltip title="在 MOOC 官网打开课程">
            <IconButton
              size="small"
              aria-label="在 MOOC 官网打开课程"
              onClick={(e) => {
                e.stopPropagation();
                void openExternal(EXTERNAL_URLS.courseLearn(id));
              }}
              sx={{ p: 0.25 }}
            >
              <LaunchRounded
                color="primary"
                sx={{
                  fontSize: 15,
                  transition: "0.2s",
                  "&:hover": {
                    transform: "translateY(-1px)",
                  },
                }}
              />
            </IconButton>
          </Tooltip>
        </Box>
        {schoolPanel?.name && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.8 }}>
            <SchoolLabel>{schoolPanel.name}</SchoolLabel>
          </Typography>
        )}
      </Box>
    </Paper>
  );
}
