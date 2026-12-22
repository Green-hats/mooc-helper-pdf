export const PAGE_SIZE = 5;

export const TAURI_STORE_PATH = "settings.json";

export const STORAGE_KEYS = {
  MOB_TOKEN: "mob-token",
  THEME_MODE: "mode",
} as const;

export const EXTERNAL_URLS = {
  GITHUB_REPO: "https://github.com/Green-hats/mooc-helper-pdf",
  PCAPDROID_GUIDE:
    "https://github.com/Green-hats/mooc-helper-pdf/blob/develop/docs/pcapdroid.md",
  CHARLES_GUIDE:
    "https://github.com/Green-hats/mooc-helper-pdf/blob/develop/docs/charles.md",
  ICOURSE_BASE: "https://www.icourse163.org",
  courseLearn: (courseId: number) =>
    `https://www.icourse163.org/learn/${courseId}`,
} as const;

export const MOOC_ANSWER_SEPARATOR = /##%_YZPRLFH_%##/g;
