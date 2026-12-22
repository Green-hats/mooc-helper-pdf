import * as React from "react";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Collapse from "@mui/material/Collapse";
import Typography from "@mui/material/Typography";
import Skeleton from "@mui/material/Skeleton";
import KeyboardArrowDownRounded from "@mui/icons-material/KeyboardArrowDownRounded";
import KeyboardArrowUpRounded from "@mui/icons-material/KeyboardArrowUpRounded";
import { courseInfo } from "@/api";
import { useAppStore } from "@/store/useAppStore";

interface ChapterItem {
  id: string;
  label: string;
  content: SelectedContent;
}

function collectChapterItems(chapter: Chapter): ChapterItem[] {
  const items: ChapterItem[] = [];

  for (const hw of chapter.homeworks ?? []) {
    items.push({
      id: `hw-${hw.contentId}`,
      label: hw.name,
      content: { type: "homework", contentId: hw.contentId, name: hw.name },
    });
  }

  for (const quiz of chapter.quizs ?? []) {
    items.push({
      id: `qz-${quiz.contentId}`,
      label: quiz.name,
      content: { type: "quiz", contentId: quiz.contentId, name: quiz.name },
    });
  }

  if (chapter.exam?.objectTestVo) {
    const obj = chapter.exam.objectTestVo;
    items.push({
      id: `exam-obj-${obj.id}`,
      label: obj.name,
      content: { type: "quiz", contentId: obj.id, name: obj.name },
    });
  }

  if (chapter.exam?.subjectTestVo) {
    const sub = chapter.exam.subjectTestVo;
    items.push({
      id: `exam-sub-${sub.id}`,
      label: sub.name,
      content: { type: "homework", contentId: sub.id, name: sub.name },
    });
  }

  return items;
}

export default function ChapterTreeView() {
  const [expandedIds, setExpandedIds] = React.useState<Record<number, boolean>>({});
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

    courseInfo(selectedCourse.id, selectedCourse.termPanel.id, controller.signal)
      .then(({ status, results }) => {
        if (controller.signal.aborted) return;
        if (status.code === 0) {
          const list = results.termDto?.chapters ?? [];
          setChapters(list);
          // Auto-expand chapters that contain quizzes/homeworks
          const initialExpanded: Record<number, boolean> = {};
          for (const ch of list) {
            if (collectChapterItems(ch).length > 0) {
              initialExpanded[ch.id] = true;
            }
          }
          setExpandedIds(initialExpanded);
        } else {
          showMessage(status.message || "获取章节失败", "error");
        }
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        showMessage(String(error), "error");
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [selectedCourse, showMessage]);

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
      ) : chapters.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ px: 1.5, py: 2 }}>
          暂无章节信息
        </Typography>
      ) : (
        <List dense disablePadding>
          {chapters.map((chapter) => {
            const items = collectChapterItems(chapter);
            const isOpen = Boolean(expandedIds[chapter.id]);
            return (
              <React.Fragment key={chapter.id}>
                <ListItemButton
                  onClick={() => toggleChapter(chapter.id)}
                  sx={{ borderRadius: 1, px: 1.5, py: 0.6 }}
                >
                  <ListItemText
                    primary={chapter.name}
                    slotProps={{
                      primary: {
                        noWrap: true,
                        title: chapter.name,
                        fontWeight: 500,
                        fontSize: "0.875rem",
                      },
                    }}
                  />
                  {items.length > 0 &&
                    (isOpen ? (
                      <KeyboardArrowUpRounded
                        sx={{ fontSize: 18, color: "primary.main", flexShrink: 0 }}
                      />
                    ) : (
                      <KeyboardArrowDownRounded
                        sx={{ fontSize: 18, color: "grey.600", flexShrink: 0 }}
                      />
                    ))}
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
                                bgcolor: isSelected ? "primary.main" : "warning.main",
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
