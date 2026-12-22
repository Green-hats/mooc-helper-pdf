import type {
  ApiResult,
  Chapter,
  Course,
  MocPaperDto,
  PaginationInfo,
} from "@/types";
import { request } from "./http";

export const fetchCourseList = (
  page: number,
  pageSize: number,
  signal?: AbortSignal,
  tokenOverride?: string
) =>
  request<ApiResult<{ pagination: PaginationInfo; result: Course[] }>>({
    url: "mob/course/getAllMyCourseList/v2",
    method: "POST",
    query: {
      p: page,
      psize: pageSize,
      type: 30,
    },
    signal,
    tokenOverride,
  });

export const fetchCourseChapters = (
  courseId: number,
  currentTermId: number,
  signal?: AbortSignal
) =>
  request<ApiResult<{ termDto: { chapters: Chapter[] } }>>({
    url: "mob/course/courseLearn/v1",
    method: "POST",
    query: {
      cid: courseId,
      tid: currentTermId,
    },
    signal,
  });

export const fetchHomeworkPaper = (
  currentTermId: number,
  signal?: AbortSignal
) =>
  request<ApiResult<{ mocPaperDto: MocPaperDto }>>({
    url: "mob/course/homeworkPaperDto/v1",
    method: "POST",
    query: {
      tid: currentTermId,
    },
    signal,
  });

export const fetchTestPaper = (testId: number, signal?: AbortSignal) =>
  request<ApiResult<{ mocPaperDto: MocPaperDto }>>({
    url: "mob/course/paperDetail/v1",
    method: "POST",
    query: {
      testId,
      isExercise: true,
      withStdAnswerAndAnalyse: true,
    },
    signal,
  });
