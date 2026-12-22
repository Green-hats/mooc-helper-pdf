import * as React from "react";
import { PAGE_SIZE } from "@/config/constants";
import { fetchCourseList } from "@/services";
import { useAppStore } from "@/store/useAppStore";
import { formatErrorMessage } from "@/utils";

interface LoadCoursesOptions {
  page?: number;
  updateRecent?: boolean;
  errorFallback?: string;
  signal?: AbortSignal;
  tokenOverride?: string;
}

export function useCourseLoader() {
  const [loading, setLoading] = React.useState(false);
  const applyCoursePage = useAppStore((s) => s.applyCoursePage);
  const showMessage = useAppStore((s) => s.showMessage);

  const loadCourses = React.useCallback(
    async ({
      page = 1,
      updateRecent = false,
      errorFallback = "获取课程列表失败",
      signal,
      tokenOverride,
    }: LoadCoursesOptions = {}): Promise<boolean> => {
      setLoading(true);
      try {
        const { status, results } = await fetchCourseList(
          page,
          PAGE_SIZE,
          signal,
          tokenOverride
        );
        if (signal?.aborted) return false;

        if (status.code === 0) {
          applyCoursePage({
            courses: results.result ?? [],
            page,
            pageCount: results.pagination?.totlePageCount,
            updateRecent,
          });
          return true;
        }

        showMessage(status.message || errorFallback, "error");
        return false;
      } catch (error) {
        if (signal?.aborted) return false;
        showMessage(formatErrorMessage(error), "error");
        return false;
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [applyCoursePage, showMessage]
  );

  return { loading, loadCourses };
}
