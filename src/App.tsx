import * as React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import GitHubIcon from "@mui/icons-material/GitHub";
import { FeedbackSnackbar, Logo, ScrollToTopButton } from "@/components";
import { EXTERNAL_URLS, STORAGE_KEYS } from "@/config/constants";
import { ChapterTreeView } from "@/features/chapter";
import {
  CourseDrawer,
  CourseWelcome,
  RecentCourses,
} from "@/features/course";
import { AppHeader, Banner } from "@/features/layout";
import { PaperViewer } from "@/features/paper";
import { SettingsDrawer } from "@/features/settings";
import { useCourseLoader } from "@/hooks";
import { storage } from "@/services";
import { useAppStore } from "@/store/useAppStore";
import { isTauriEnv, openExternal } from "@/utils";

export default function App() {
  const recentCourseList = useAppStore((s) => s.recentCourseList);
  const selectedCourse = useAppStore((s) => s.selectedCourse);
  const setHasToken = useAppStore((s) => s.setHasToken);
  const { loading: loadingCourses, loadCourses } = useCourseLoader();

  React.useEffect(() => {
    const controller = new AbortController();

    storage.get(STORAGE_KEYS.MOB_TOKEN).then(async (storedToken) => {
      if (controller.signal.aborted) return;
      if (!storedToken) {
        setHasToken(false);
        return;
      }

      setHasToken(true);
      if (useAppStore.getState().courseList.length === 0) {
        await loadCourses({
          page: 1,
          updateRecent: true,
          signal: controller.signal,
        });
      }
    });

    return () => controller.abort();
  }, [loadCourses, setHasToken]);

  const showBanner = !isTauriEnv();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
      }}
    >
      {showBanner && (
        <Banner
          message={import.meta.env.VITE_BANNER ?? null}
          link={import.meta.env.VITE_BANNER_LINK ?? null}
          linkDescription={import.meta.env.VITE_BANNER_LINK_DESCRIPTION ?? null}
        />
      )}

      <AppHeader>
        <Logo />
        <Box sx={{ ml: "auto" }} />
        <Stack direction="row" spacing={1}>
          <CourseDrawer />
          <Tooltip title="GitHub 存储库" enterDelay={300}>
            <IconButton
              color="primary"
              aria-label="打开 GitHub 仓库"
              onClick={() => void openExternal(EXTERNAL_URLS.GITHUB_REPO)}
            >
              <GitHubIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <SettingsDrawer />
        </Stack>
      </AppHeader>

      <Container sx={{ flex: 1 }}>
        {selectedCourse !== null ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", lg: "row" },
              alignItems: { lg: "flex-start" },
            }}
          >
            <Box
              component="aside"
              sx={(theme) => ({
                width: { xs: "100%", lg: 280 },
                flexShrink: 0,
                position: { xs: "static", lg: "sticky" },
                top: { lg: 56 },
                maxHeight: { xs: "35vh", lg: "calc(100vh - 56px)" },
                overflowY: "auto",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                "&::-webkit-scrollbar": { display: "none" },
                borderRight: { lg: `1px solid ${theme.palette.divider}` },
                borderBottom: {
                  xs: `1px solid ${theme.palette.divider}`,
                  lg: "none",
                },
                pr: { lg: 1 },
              })}
            >
              <ChapterTreeView />
            </Box>
            <PaperViewer />
          </Box>
        ) : loadingCourses || recentCourseList.length > 0 ? (
          <RecentCourses loading={loadingCourses} />
        ) : (
          <CourseWelcome />
        )}
      </Container>

      <ScrollToTopButton />
      <FeedbackSnackbar />
    </Box>
  );
}
