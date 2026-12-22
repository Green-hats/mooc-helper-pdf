import * as React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Skeleton from "@mui/material/Skeleton";
import GitHubIcon from "@mui/icons-material/GitHub";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { styled } from "@mui/material/styles";
import Logo from "@/components/Logo";
import { Banner, AppHeader } from "@/features/layout";
import Settings from "@/features/settings";
import { CourseCard, CourseDrawer } from "@/features/course";
import { Message } from "@/features/message";
import { ChapterTreeView } from "@/features/chapter-tree-view";
import Homework from "@/features/homework";
import Paper from "@/features/paper";
import { ExportButton } from "@/features/export";
import { courseList as getCourseList, homework, test } from "@/api";
import { PAGE_SIZE } from "@/constants";
import { openExternal } from "@/utils";
import { isTauriEnv } from "@/lib/env";
import store from "@/lib/store";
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

const EMPTY_PAPER: MocPaperDto = {
  objectiveQList: [],
  subjectiveQList: [],
};

export default function App() {
  const courseList = useAppStore((s) => s.courseList);
  const setCourseList = useAppStore((s) => s.setCourseList);
  const recentCourseList = useAppStore((s) => s.recentCourseList);
  const setRecentCourseList = useAppStore((s) => s.setRecentCourseList);
  const selectedCourse = useAppStore((s) => s.selectedCourse);
  const setSelectedCourse = useAppStore((s) => s.setSelectedCourse);
  const selectedContent = useAppStore((s) => s.selectedContent);
  const setPageCount = useAppStore((s) => s.setPageCount);
  const setCurrentPage = useAppStore((s) => s.setCurrentPage);
  const hasToken = useAppStore((s) => s.hasToken);
  const setHasToken = useAppStore((s) => s.setHasToken);
  const setSettingsOpen = useAppStore((s) => s.setSettingsOpen);
  const showMessage = useAppStore((s) => s.showMessage);

  const [mocPaperDto, setMocPaperDto] = React.useState<MocPaperDto>(EMPTY_PAPER);
  const [loadingCourses, setLoadingCourses] = React.useState(false);
  const [loadingPaper, setLoadingPaper] = React.useState(false);

  const paperRef = React.useRef<HTMLDivElement>(null);

  const pdfTitle =
    selectedCourse && selectedContent
      ? `${selectedCourse.name} - ${selectedContent.name}`
      : "";

  const hasQuestions =
    (mocPaperDto.objectiveQList?.length ?? 0) > 0 ||
    (mocPaperDto.subjectiveQList?.length ?? 0) > 0;

  React.useEffect(() => {
    if (!selectedContent) {
      setMocPaperDto(EMPTY_PAPER);
      return;
    }

    const controller = new AbortController();
    const fetcher = selectedContent.type === "homework" ? homework : test;
    setLoadingPaper(true);

    fetcher(selectedContent.contentId, controller.signal)
      .then(({ status, results }) => {
        if (controller.signal.aborted) return;
        if (paperRef.current) {
          paperRef.current.scrollTop = 0;
        }
        if (status.code === 0) {
          setMocPaperDto(results.mocPaperDto ?? EMPTY_PAPER);
        } else {
          showMessage(status.message || "获取题目失败", "error");
        }
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        showMessage(String(error), "error");
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoadingPaper(false);
        }
      });

    return () => controller.abort();
  }, [selectedContent, showMessage]);

  React.useEffect(() => {
    setMocPaperDto(EMPTY_PAPER);
  }, [selectedCourse]);

  React.useEffect(() => {
    const controller = new AbortController();

    store.get("mob-token").then(async (storedMobToken) => {
      if (controller.signal.aborted) return;
      if (!storedMobToken) {
        setHasToken(false);
        return;
      }

      setHasToken(true);
      if (courseList.length !== 0) return;

      setLoadingCourses(true);
      try {
        const { status, results } = await getCourseList(
          1,
          PAGE_SIZE,
          controller.signal
        );
        if (controller.signal.aborted) return;
        if (status.code === 0) {
          setPageCount(results.pagination.totlePageCount);
          setCurrentPage(1);
          setCourseList(results.result ?? []);
          setRecentCourseList(results.result ?? []);
        } else {
          showMessage(status.message || "获取课程列表失败", "error");
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        showMessage(String(error), "error");
      } finally {
        if (!controller.signal.aborted) {
          setLoadingCourses(false);
        }
      }
    });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showBanner = !isTauriEnv();

  return (
    <>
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
              onClick={() =>
                openExternal("https://github.com/Green-hats/mooc-helper-pdf")
              }
            >
              <GitHubIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Settings />
        </Stack>
      </AppHeader>

      <Container>
        {loadingCourses && selectedCourse === null && (
          <Box sx={{ py: 4 }}>
            <Skeleton width={120} height={28} sx={{ mb: 2 }} />
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
              {[1, 2, 3].map((n) => (
                <Skeleton key={n} variant="rounded" width={300} height={92} />
              ))}
            </Box>
          </Box>
        )}

        {!loadingCourses && recentCourseList.length === 0 && (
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
                The MOOC <GradientText>&nbsp;Helper</GradientText> you always
                wanted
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
        )}

        {!loadingCourses &&
          recentCourseList.length > 0 &&
          selectedCourse === null && (
            <>
              <Typography sx={{ px: 1.5, pt: 2, fontWeight: 600 }}>
                最近查看
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap" }}>
                {recentCourseList.map((course) => (
                  <CourseCard
                    key={course.id}
                    width={300}
                    course={course}
                    onClick={setSelectedCourse}
                  />
                ))}
              </Box>
            </>
          )}

        {selectedCourse !== null && (
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", lg: "row" },
              height: "calc(100vh - 56px)",
            }}
          >
            <Box
              sx={(theme) => ({
                width: { xs: "100%", lg: 300 },
                maxHeight: { xs: "35vh", lg: "100%" },
                overflow: "auto",
                zIndex: 1,
                borderRight: { lg: 1 },
                borderBottom: { xs: 1, lg: 0 },
                borderColor: "divider",
                backgroundColor:
                  theme.palette.mode === "dark"
                    ? theme.palette.primaryDark[900]
                    : "#fff",
              })}
            >
              <ChapterTreeView />
            </Box>
            <Box
              ref={paperRef}
              sx={{ flex: 1, height: "100%", overflow: "auto" }}
            >
              {loadingPaper ? (
                <Box sx={{ p: 3 }}>
                  {[1, 2, 3].map((n) => (
                    <Box key={n} sx={{ mb: 3 }}>
                      <Skeleton width="60%" height={28} />
                      <Skeleton width="90%" height={22} sx={{ mt: 1 }} />
                      <Skeleton width="80%" height={22} />
                      <Skeleton width="75%" height={22} />
                    </Box>
                  ))}
                </Box>
              ) : (
                <>
                  {hasQuestions && (
                    <ExportButton title={pdfTitle} mocPaperDto={mocPaperDto} />
                  )}
                  {!hasQuestions && !selectedContent && (
                    <Typography
                      color="text.secondary"
                      sx={{ textAlign: "center", py: 8 }}
                    >
                      请从左侧选择测验、作业或考试查看答案
                    </Typography>
                  )}
                  {!hasQuestions && selectedContent && (
                    <Typography
                      color="text.secondary"
                      sx={{ textAlign: "center", py: 8 }}
                    >
                      该测验/作业暂无题目数据
                    </Typography>
                  )}
                  <Paper mocPaperDto={mocPaperDto} />
                  <Homework mocPaperDto={mocPaperDto} />
                </>
              )}
            </Box>
          </Box>
        )}
      </Container>
      <Message />
    </>
  );
}
