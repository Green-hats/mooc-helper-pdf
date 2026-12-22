import request from "@/lib/request";

export const courseList = async (
  page: number,
  pageSize: number,
  signal?: AbortSignal
) =>
  request<Result<{ pagination: Pagination; result: Course[] }>>({
    url: "mob/course/getAllMyCourseList/v2",
    method: "POST",
    query: {
      p: page,
      psize: pageSize,
      type: 30,
    },
    signal,
  });

export const courseInfo = async (
  courseId: number,
  currentTermId: number,
  signal?: AbortSignal
) =>
  request<Result<{ termDto: { chapters: Chapter[] } }>>({
    url: "mob/course/courseLearn/v1",
    method: "POST",
    query: {
      cid: courseId,
      tid: currentTermId,
    },
    signal,
  });

export const homework = async (currentTermId: number, signal?: AbortSignal) =>
  request<Result<{ mocPaperDto: MocPaperDto }>>({
    url: "mob/course/homeworkPaperDto/v1",
    method: "POST",
    query: {
      tid: currentTermId,
    },
    signal,
  });

export const test = async (testId: number, signal?: AbortSignal) =>
  request<Result<{ mocPaperDto: MocPaperDto }>>({
    url: "mob/course/paperDetail/v1",
    method: "POST",
    query: {
      testId,
      isExercise: true,
      withStdAnswerAndAnalyse: true,
    },
    signal,
  });
