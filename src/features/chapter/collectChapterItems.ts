import type { Chapter, SelectedContent } from "@/types";

export interface ChapterItem {
  id: string;
  label: string;
  content: SelectedContent;
}

export function collectChapterItems(chapter: Chapter): ChapterItem[] {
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
