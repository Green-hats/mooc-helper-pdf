import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import BookIcon from "@mui/icons-material/Book";
import SearchIcon from "@mui/icons-material/Search";
import Pagination from "@mui/material/Pagination";
import CourseCard from "@/features/course/CourseCard";
import { courseList as getCourseList } from "@/api";
import { PAGE_SIZE } from "@/constants";
import { useAppStore } from "@/store/useAppStore";

export default function CourseDrawer() {
  const [open, setOpen] = React.useState(false);
  const [keyword, setKeyword] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const courseList = useAppStore((s) => s.courseList);
  const setCourseList = useAppStore((s) => s.setCourseList);
  const pageCount = useAppStore((s) => s.pageCount);
  const currentPage = useAppStore((s) => s.currentPage);
  const setCurrentPage = useAppStore((s) => s.setCurrentPage);
  const setSelectedCourse = useAppStore((s) => s.setSelectedCourse);
  const showMessage = useAppStore((s) => s.showMessage);

  const changeCourseList = React.useCallback(
    async (_: React.ChangeEvent<unknown>, page: number) => {
      setLoading(true);
      try {
        const { status, results } = await getCourseList(page, PAGE_SIZE);
        if (status.code === 0) {
          setCurrentPage(page);
          setCourseList(results.result ?? []);
        } else {
          showMessage(status.message || "获取课程列表失败", "error");
        }
      } catch (error) {
        showMessage(String(error), "error");
      } finally {
        setLoading(false);
      }
    },
    [setCourseList, setCurrentPage, showMessage]
  );

  const filteredCourses = React.useMemo(() => {
    const q = keyword.trim().toLowerCase();
    if (!q) return courseList;
    return courseList.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        (c.schoolPanel?.name ?? "").toLowerCase().includes(q)
    );
  }, [courseList, keyword]);

  const selectCourse = (course: Course) => {
    setSelectedCourse(course);
    setOpen(false);
  };

  return (
    <>
      <Tooltip title="课程" enterDelay={300}>
        <IconButton color="primary" onClick={() => setOpen(true)} aria-label="打开课程列表">
          <BookIcon color="primary" fontSize="small" />
        </IconButton>
      </Tooltip>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box
          sx={(theme) => ({
            width: 340,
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
                {courseList.length === 0 ? "暂无课程，请先配置 mob-token" : "未匹配到相关课程"}
              </Typography>
            ) : (
              filteredCourses.map((course) => (
                <CourseCard
                  width={300}
                  key={course.id}
                  course={course}
                  onClick={selectCourse}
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
                onChange={changeCourseList}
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
