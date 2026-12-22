import { isTauri } from "@tauri-apps/api/core";

export function isTauriEnv(): boolean {
  try {
    return isTauri();
  } catch {
    return false;
  }
}
