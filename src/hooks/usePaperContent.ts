import * as React from "react";
import { fetchHomeworkPaper, fetchTestPaper } from "@/services";
import { useAppStore } from "@/store/useAppStore";
import { EMPTY_PAPER, type MocPaperDto } from "@/types";
import { formatErrorMessage } from "@/utils";

const paperCache = new Map<string, MocPaperDto>();

export function clearPaperCache(): void {
  paperCache.clear();
}

export function usePaperContent() {
  const selectedCourse = useAppStore((s) => s.selectedCourse);
  const selectedContent = useAppStore((s) => s.selectedContent);
  const showMessage = useAppStore((s) => s.showMessage);

  const [paper, setPaper] = React.useState<MocPaperDto>(EMPTY_PAPER);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    setPaper(EMPTY_PAPER);
  }, [selectedCourse]);

  React.useEffect(() => {
    if (!selectedContent) {
      setPaper(EMPTY_PAPER);
      return;
    }

    const cacheKey = `${selectedContent.type}:${selectedContent.contentId}`;
    const cached = paperCache.get(cacheKey);
    if (cached) {
      setPaper(cached);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const fetcher =
      selectedContent.type === "homework" ? fetchHomeworkPaper : fetchTestPaper;

    setPaper(EMPTY_PAPER);
    setLoading(true);
    fetcher(selectedContent.contentId, controller.signal)
      .then(({ status, results }) => {
        if (controller.signal.aborted) return;
        if (status.code === 0) {
          const dto = results.mocPaperDto ?? EMPTY_PAPER;
          paperCache.set(cacheKey, dto);
          setPaper(dto);
        } else {
          showMessage(status.message || "获取题目失败", "error");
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
  }, [selectedContent, showMessage]);

  const hasQuestions =
    (paper.objectiveQList?.length ?? 0) > 0 ||
    (paper.subjectiveQList?.length ?? 0) > 0;

  return { paper, loading, hasQuestions };
}
