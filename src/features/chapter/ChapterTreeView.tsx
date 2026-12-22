import * as React from "react";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import KeyboardArrowDownRounded from "@mui/icons-material/KeyboardArrowDownRounded";
import KeyboardArrowUpRounded from "@mui/icons-material/KeyboardArrowUpRounded";
import { fetchCourseChapters } from "@/services";
import { useAppStore } from "@/store/useAppStore";
import type { Chapter } from "@/types";
import { formatErrorMessage } from "@/utils";
import { collectChapterItems } from "./collectChapterItems";

export function ChapterTreeView() {
  const [expandedIds, setExpandedIds] = React.useState<Record<number, boolean>>(
    {}
  );
  const [chapters, setChapters] = React.useState<Chapter[]>([]);
  const [loading, setLoading] = React.useState(false);

  const selectedCourse = useAppStore((s) => s.selectedCourse);
  const selectedContent = useAppStore((s) => s.selectedContent);
  const setSelectedContent = useAppStore((s) => s.setSelectedContent);
  const showMessage = useAppStore((s) => s.showMessage);

  React.useEffect(() => {
    if (!selectedCourse) {
      setChapters([]);
      setExpandedIds({});
      return;
    }

    const controller = new AbortController();
    setChapters([]);
    setExpandedIds({});
    setLoading(true);

    fetchCourseChapters(
      selectedCourse.id,
      selectedCourse.termPanel.id,
      controller.signal
    )
      .then(({ status, results }) => {
        if (controller.signal.aborted) return;
        if (status.code === 0) {
          const list = results.termDto?.chapters ?? [];
          setChapters(list);

          const initialExpanded: Record<number, boolean> = {};
          for (const chapter of list) {
            if (collectChapterItems(chapter).length > 0) {
              initialExpanded[chapter.id] = true;
            }
          }
          setExpandedIds(initialExpanded);
        } else {
          showMessage(status.message || "获取章节失败", "error");
        }
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        showMessage(formatErrorMessage(error), "error");
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [selectedCourse, showMessage]);

  const chapterEntries = React.useMemo(
    () =>
      chapters.map((chapter) => ({
        chapter,
        items: collectChapterItems(chapter),
      })),
    [chapters]
  );

  const toggleChapter = (chapterId: number) => {
    setExpandedIds((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  if (!selectedCourse) return null;

  return (
    <Box sx={{ py: 1, px: 0.5 }}>
      <Typography
        variant="subtitle2"
        fontWeight={700}
        noWrap
        title={selectedCourse.name}
        sx={{ px: 1.5, py: 1, color: "text.primary" }}
      >
        {selectedCourse.name}
      </Typography>

      {loading ? (
        <Box sx={{ px: 1.5, py: 1 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Skeleton key={n} height={34} sx={{ my: 0.5 }} />
          ))}
        </Box>
      ) : chapterEntries.length === 0 ? (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ px: 1.5, py: 2 }}
        >
          暂无章节信息
        </Typography>
      ) : (
        <List dense disablePadding>
          {chapterEntries.map(({ chapter, items }) => {
            const hasItems = items.length > 0;
            const isOpen = hasItems && Boolean(expandedIds[chapter.id]);
            return (
              <React.Fragment key={chapter.id}>
                <ListItemButton
                  disabled={!hasItems}
                  onClick={() => hasItems && toggleChapter(chapter.id)}
                  sx={{
                    borderRadius: 1,
                    px: 1.5,
                    py: 0.6,
                    "&.Mui-disabled": {
                      opacity: 0.5,
                    },
                  }}
                >
                  <ListItemText
                    primary={chapter.name}
                    slotProps={{
                      primary: {
                        noWrap: true,
                        title: chapter.name,
                        fontWeight: hasItems ? 500 : 400,
                        fontSize: "0.875rem",
                      },
                    }}
                  />
                  {hasItems && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        ml: 0.5,
                        flexShrink: 0,
                      }}
                    >
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontSize: "0.7rem", fontWeight: 600 }}
                      >
                        {items.length}
                      </Typography>
                      {isOpen ? (
                        <KeyboardArrowUpRounded
                          sx={{ fontSize: 18, color: "primary.main" }}
                        />
                      ) : (
                        <KeyboardArrowDownRounded
                          sx={{ fontSize: 18, color: "grey.600" }}
                        />
                      )}
                    </Box>
                  )}
                </ListItemButton>

                {items.length > 0 && (
                  <Collapse in={isOpen} timeout="auto" unmountOnExit>
                    <List dense disablePadding sx={{ pl: 2 }}>
                      {items.map((item) => {
                        const isSelected =
                          selectedContent?.type === item.content.type &&
                          selectedContent?.contentId === item.content.contentId;

                        return (
                          <ListItemButton
                            key={item.id}
                            selected={isSelected}
                            onClick={() => setSelectedContent(item.content)}
                            sx={{ borderRadius: 1, py: 0.5, px: 1.2, my: 0.2 }}
                          >
                            <Box
                              sx={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                bgcolor: isSelected
                                  ? "primary.main"
                                  : "warning.main",
                                mr: 1.2,
                                flexShrink: 0,
                              }}
                            />
                            <ListItemText
                              primary={item.label}
                              slotProps={{
                                primary: {
                                  noWrap: true,
                                  title: item.label,
                                  fontSize: "0.825rem",
                                },
                              }}
                            />
                          </ListItemButton>
                        );
                      })}
                    </List>
                  </Collapse>
                )}
              </React.Fragment>
            );
          })}
        </List>
      )}
    </Box>
  );
}
