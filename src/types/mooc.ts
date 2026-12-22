export const QUESTION_TYPE = {
  SINGLE_CHOICE: 1,
  MULTIPLE_CHOICE: 2,
  COMPLETION: 3,
  TRUE_FALSE: 4,
} as const;

export type QuestionType = (typeof QUESTION_TYPE)[keyof typeof QUESTION_TYPE];

export function getQuestionTypeLabel(type: number): string {
  switch (type) {
    case QUESTION_TYPE.SINGLE_CHOICE:
      return "单选题";
    case QUESTION_TYPE.MULTIPLE_CHOICE:
      return "多选题";
    case QUESTION_TYPE.COMPLETION:
      return "填空题";
    case QUESTION_TYPE.TRUE_FALSE:
      return "判断题";
    default:
      return "题目";
  }
}

export interface ApiResult<T = unknown> {
  status: {
    code: number;
    message: string;
  };
  results: T;
}

export interface PaginationInfo {
  totlePageCount: number;
}

export interface SchoolPanel {
  name: string;
}

export interface Course {
  id: number;
  currentTermId: number;
  name: string;
  imgUrl: string;
  fromCourseId: number;
  schoolPanel?: SchoolPanel;
  termPanel: {
    id: number;
  };
}

export interface ChapterContentRef {
  contentId: number;
  name: string;
}

export interface ChapterExamTest {
  id: number;
  name: string;
}

export interface Chapter {
  id: number;
  name: string;
  homeworks?: ChapterContentRef[];
  quizs?: ChapterContentRef[];
  exam?: {
    objectTestVo?: ChapterExamTest;
    subjectTestVo?: ChapterExamTest;
  };
}

export interface SelectedContent {
  type: "homework" | "quiz";
  contentId: number;
  name: string;
}

export interface OptionDto {
  id: string | number;
  answer: boolean;
  content: string;
}

export interface ObjectiveQuestion {
  id: number;
  type: number;
  title: string;
  score?: number;
  optionDtos?: OptionDto[];
  stdAnswer?: string | null;
  analyse?: string | null;
}

export interface JudgeDto {
  id: number;
  msg: string;
}

export interface SubjectiveQuestion {
  id: number;
  type: number;
  title: string;
  score?: number;
  judgeDtos?: JudgeDto[];
  analyse?: string | null;
}

export interface MocPaperDto {
  objectiveQList?: ObjectiveQuestion[] | null;
  subjectiveQList?: SubjectiveQuestion[] | null;
}

export const EMPTY_PAPER: MocPaperDto = {
  objectiveQList: [],
  subjectiveQList: [],
};

export type ThemeMode = "light" | "dark" | "system";
export type MessageSeverity = "info" | "success" | "warning" | "error";

export interface MessageState {
  show: boolean;
  msg: string;
  severity: MessageSeverity;
}
