import * as React from "react";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Pagination from "@mui/material/Pagination";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import BookIcon from "@mui/icons-material/Book";
import ClearIcon from "@mui/icons-material/Clear";
import SearchIcon from "@mui/icons-material/Search";
import { useCourseLoader } from "@/hooks";
import { useAppStore } from "@/store/useAppStore";
import type { Course } from "@/types";
import { CourseCard } from "./CourseCard";

export function CourseDrawer() {
  const [open, setOpen] = React.useState(false);
  const [keyword, setKeyword] = React.useState("");
  const abortRef = React.useRef<AbortController | null>(null);

  const courseList = useAppStore((s) => s.courseList);
  const pageCount = useAppStore((s) => s.pageCount);
  const currentPage = useAppStore((s) => s.currentPage);
  const setSelectedCourse = useAppStore((s) => s.setSelectedCourse);
  const { loading, loadCourses } = useCourseLoader();

  React.useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const handlePageChange = React.useCallback(
    (_: React.ChangeEvent<unknown>, page: number) => {
      setKeyword("");
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      void loadCourses({ page, signal: controller.signal });
    },
    [loadCourses]
  );

  const filteredCourses = React.useMemo(() => {
    const query = keyword.trim().toLowerCase();
    if (!query) return courseList;
    return courseList.filter(
      (course) =>
        course.name.toLowerCase().includes(query) ||
        (course.schoolPanel?.name ?? "").toLowerCase().includes(query)
    );
  }, [courseList, keyword]);

  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
    setOpen(false);
  };

  return (
    <>
      <Tooltip title="课程" enterDelay={300}>
        <IconButton
          color="primary"
          onClick={() => setOpen(true)}
          aria-label="打开课程列表"
        >
          <BookIcon color="primary" fontSize="small" />
        </IconButton>
      </Tooltip>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box
          sx={(theme) => ({
            width: { xs: "85vw", sm: 340 },
            maxWidth: 340,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            "&::-webkit-scrollbar-thumb": {
              border: `3px solid ${theme.palette.primaryDark[900]}`,
              borderRadius: 20,
              backgroundColor: theme.palette.primaryDark[700],
            },
            "&::-webkit-scrollbar": {
              width: 12,
            },
          })}
        >
          <Box sx={{ p: 2, pb: 1 }}>
            <TextField
              size="small"
              fullWidth
              placeholder="筛选当前页课程或学校..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                  endAdornment: keyword ? (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        edge="end"
                        aria-label="清空筛选"
                        onClick={() => setKeyword("")}
                      >
                        <ClearIcon fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                },
              }}
            />
          </Box>

          <Box sx={{ flex: 1, overflow: "auto", px: 0.5 }}>
            {loading ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
                <CircularProgress size={28} />
              </Box>
            ) : filteredCourses.length === 0 ? (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ textAlign: "center", py: 6 }}
              >
                {courseList.length === 0
                  ? "暂无课程，请先配置 mob-token"
                  : "未匹配到相关课程"}
              </Typography>
            ) : (
              filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  width="auto"
                  course={course}
                  onClick={handleSelectCourse}
                />
              ))
            )}
          </Box>

          {pageCount > 1 && (
            <Box
              sx={{
                py: 1.5,
                display: "flex",
                justifyContent: "center",
                borderTop: 1,
                borderColor: "divider",
              }}
            >
              <Pagination
                count={pageCount}
                page={currentPage}
                onChange={handlePageChange}
                disabled={loading}
                size="small"
              />
            </Box>
          )}
        </Box>
      </Drawer>
    </>
  );
}
