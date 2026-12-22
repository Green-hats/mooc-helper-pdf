interface Result<T = unknown> {
  status: { code: number; message: string };
  results: T;
}

interface Pagination {
  totlePageCount: number;
}

interface SchoolPanel {
  name: string;
}

interface Course {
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

interface Chapter {
  id: number;
  name: string;
  homeworks?: {
    contentId: number;
    name: string;
  }[];
  quizs?: {
    contentId: number;
    name: string;
  }[];
  exam?: {
    objectTestVo?: {
      id: number;
      name: string;
    };
    subjectTestVo?: {
      id: number;
      name: string;
    };
  };
}

interface SelectedContent {
  type: "homework" | "quiz";
  contentId: number;
  name: string;
}

interface OptionDto {
  id: string | number;
  answer: boolean;
  content: string;
}

interface ObjectiveQ {
  id: number;
  type: number;
  title: string;
  score?: number;
  optionDtos?: OptionDto[];
  stdAnswer?: string | null;
  analyse?: string | null;
}

interface JudgeDto {
  id: number;
  msg: string;
}

interface SubjectiveQ {
  id: number;
  type: number;
  title: string;
  score?: number;
  judgeDtos?: JudgeDto[];
  analyse?: string | null;
}

interface MocPaperDto {
  objectiveQList?: ObjectiveQ[] | null;
  subjectiveQList?: SubjectiveQ[] | null;
}
