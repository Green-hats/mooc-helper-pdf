import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { styled } from "@mui/material/styles";
import { useAppStore } from "@/store/useAppStore";
import { MobTokenForm } from "./MobTokenForm";
import { ThemeModeToggle } from "./ThemeModeToggle";

const SectionHeading = styled(Typography)(({ theme }) => ({
  margin: "20px 0 10px",
  color: theme.palette.grey[600],
  fontWeight: 700,
  fontSize: theme.typography.pxToRem(11),
  textTransform: "uppercase",
  letterSpacing: ".08rem",
}));

export function SettingsDrawer() {
  const open = useAppStore((s) => s.settingsOpen);
  const setSettingsOpen = useAppStore((s) => s.setSettingsOpen);

  const handleClose = () => setSettingsOpen(false);
  const handleOpen = () => setSettingsOpen(true);

  return (
    <>
      <Tooltip title="设置" enterDelay={300}>
        <IconButton
          color="primary"
          aria-label="打开设置"
          disableTouchRipple
          onClick={handleOpen}
        >
          <SettingsOutlinedIcon />
        </IconButton>
      </Tooltip>
      <Drawer
        anchor="right"
        onClose={handleClose}
        open={open}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              width: { xs: 310, sm: 360 },
              borderRadius: "10px 0px 0px 10px",
            },
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 2,
          }}
        >
          <Typography variant="body1" fontWeight="500">
            设置
          </Typography>
          <IconButton
            color="inherit"
            onClick={handleClose}
            edge="end"
            aria-label="关闭设置"
          >
            <CloseIcon color="primary" fontSize="small" />
          </IconButton>
        </Box>
        <Divider />
        <Box sx={{ px: 2, pb: 3 }}>
          <SectionHeading gutterBottom id="settings-mode">
            主题
          </SectionHeading>
          <ThemeModeToggle />
          <SectionHeading gutterBottom id="settings-mob-token">
            mob-token
          </SectionHeading>
          <MobTokenForm />
        </Box>
      </Drawer>
    </>
  );
}
