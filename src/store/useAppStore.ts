import { create } from "zustand";

export type ThemeMode = "light" | "dark" | "system";
export type MessageSeverity = "info" | "success" | "warning" | "error";

interface MessageState {
  show: boolean;
  msg: string;
  severity: MessageSeverity;
}

interface AppStoreState {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;

  courseList: Course[];
  setCourseList: (courses: Course[]) => void;

  recentCourseList: Course[];
  setRecentCourseList: (courses: Course[]) => void;

  selectedCourse: Course | null;
  setSelectedCourse: (course: Course | null) => void;

  selectedContent: SelectedContent | null;
  setSelectedContent: (content: SelectedContent | null) => void;

  pageCount: number;
  setPageCount: (count: number) => void;

  currentPage: number;
  setCurrentPage: (page: number) => void;

  hasToken: boolean;
  setHasToken: (hasToken: boolean) => void;

  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;

  message: MessageState;
  showMessage: (msg: string, severity?: MessageSeverity) => void;
  closeMessage: () => void;
}

export const useAppStore = create<AppStoreState>((set) => ({
  mode: "system",
  setMode: (mode) => set({ mode }),

  courseList: [],
  setCourseList: (courseList) => set({ courseList }),

  recentCourseList: [],
  setRecentCourseList: (recentCourseList) => set({ recentCourseList }),

  selectedCourse: null,
  setSelectedCourse: (selectedCourse) =>
    set({ selectedCourse, selectedContent: null }),

  selectedContent: null,
  setSelectedContent: (selectedContent) => set({ selectedContent }),

  pageCount: 0,
  setPageCount: (pageCount) => set({ pageCount }),

  currentPage: 1,
  setCurrentPage: (currentPage) => set({ currentPage }),

  hasToken: false,
  setHasToken: (hasToken) => set({ hasToken }),

  settingsOpen: false,
  setSettingsOpen: (settingsOpen) => set({ settingsOpen }),

  message: { show: false, msg: "", severity: "info" },
  showMessage: (msg, severity = "info") =>
    set({ message: { show: true, msg, severity } }),
  closeMessage: () =>
    set((state) => ({ message: { ...state.message, show: false } })),
}));
