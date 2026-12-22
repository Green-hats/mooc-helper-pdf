import { create } from "zustand";
import type {
  Course,
  MessageSeverity,
  MessageState,
  SelectedContent,
  ThemeMode,
} from "@/types";

interface AppStoreState {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;

  courseList: Course[];
  recentCourseList: Course[];
  pageCount: number;
  currentPage: number;
  applyCoursePage: (params: {
    courses: Course[];
    page: number;
    pageCount?: number;
    updateRecent?: boolean;
  }) => void;

  selectedCourse: Course | null;
  setSelectedCourse: (course: Course | null) => void;

  selectedContent: SelectedContent | null;
  setSelectedContent: (content: SelectedContent | null) => void;

  hasToken: boolean;
  setHasToken: (hasToken: boolean) => void;
  resetSession: () => void;

  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;

  exportIncludeAnswers: boolean;
  setExportIncludeAnswers: (include: boolean) => void;

  message: MessageState;
  showMessage: (msg: string, severity?: MessageSeverity) => void;
  closeMessage: () => void;
}

export const useAppStore = create<AppStoreState>((set) => ({
  mode: "system",
  setMode: (mode) => set({ mode }),

  courseList: [],
  recentCourseList: [],
  pageCount: 0,
  currentPage: 1,
  applyCoursePage: ({ courses, page, pageCount, updateRecent = false }) =>
    set((state) => ({
      courseList: courses,
      currentPage: page,
      pageCount: pageCount ?? state.pageCount,
      recentCourseList: updateRecent ? courses : state.recentCourseList,
    })),

  selectedCourse: null,
  setSelectedCourse: (selectedCourse) =>
    set({ selectedCourse, selectedContent: null }),

  selectedContent: null,
  setSelectedContent: (selectedContent) =>
    set((state) => {
      if (
        selectedContent &&
        state.selectedContent &&
        selectedContent.type === state.selectedContent.type &&
        selectedContent.contentId === state.selectedContent.contentId
      ) {
        return state;
      }
      return { selectedContent };
    }),

  hasToken: false,
  setHasToken: (hasToken) => set({ hasToken }),
  resetSession: () =>
    set({
      hasToken: false,
      courseList: [],
      recentCourseList: [],
      selectedCourse: null,
      selectedContent: null,
      pageCount: 0,
      currentPage: 1,
    }),

  settingsOpen: false,
  setSettingsOpen: (settingsOpen) => set({ settingsOpen }),

  exportIncludeAnswers: true,
  setExportIncludeAnswers: (exportIncludeAnswers) =>
    set({ exportIncludeAnswers }),

  message: { show: false, msg: "", severity: "info" },
  showMessage: (msg, severity = "info") =>
    set({ message: { show: true, msg, severity } }),
  closeMessage: () =>
    set((state) => ({ message: { ...state.message, show: false } })),
}));
