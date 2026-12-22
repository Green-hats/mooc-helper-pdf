import * as React from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import { openExternal } from "@/utils";

const BANNER_DISMISSED_KEY = "mooc-helper:banner-dismissed";

interface BannerProps {
  message: string | null;
  link: string | null;
  linkDescription: string | null;
}

function isDismissedFor(message: string): boolean {
  try {
    return sessionStorage.getItem(BANNER_DISMISSED_KEY) === message;
  } catch {
    return false;
  }
}

export function Banner({ message, link, linkDescription }: BannerProps) {
  const [dismissed, setDismissed] = React.useState(() =>
    message ? isDismissedFor(message) : true
  );

  if (!message || dismissed) return null;

  const handleClose = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(BANNER_DISMISSED_KEY, message);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  return (
    <Box
      role="region"
      aria-label="公告横幅"
      sx={{
        position: "relative",
        color: "#fff",
        py: 1.1,
        pl: { xs: 2, sm: 5 },
        pr: 5,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: (theme) =>
          theme.palette.mode === "dark"
            ? `linear-gradient(90deg, ${theme.palette.primary[900]}, ${theme.palette.primary[600]} 120%)`
            : `linear-gradient(-90deg, ${theme.palette.primary[700]}, ${theme.palette.primary[500]} 120%)`,
      }}
    >
      <Typography
        component="div"
        fontWeight="medium"
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "center",
          gap: 0.5,
          fontSize: (theme) => theme.typography.pxToRem(13),
        }}
      >
        <span>{message}</span>
        {link && (
          <Link
            component="button"
            type="button"
            onClick={() => void openExternal(link)}
            sx={{
              fontWeight: 600,
              textDecoration: "underline",
              color: "#fff",
              "&:hover": { color: "grey.200" },
            }}
          >
            {linkDescription ?? "查看详情"} →
          </Link>
        )}
      </Typography>

      <IconButton
        size="small"
        aria-label="关闭通知"
        onClick={handleClose}
        sx={{
          position: "absolute",
          right: 8,
          top: "50%",
          transform: "translateY(-50%)",
          color: "rgba(255, 255, 255, 0.85)",
          "&:hover": {
            color: "#fff",
            bgcolor: "rgba(255, 255, 255, 0.16)",
          },
        }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}
