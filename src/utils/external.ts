import { isTauriEnv } from "./env";

export async function openExternal(url: string): Promise<void> {
  if (isTauriEnv()) {
    const { open } = await import("@tauri-apps/plugin-shell");
    await open(url);
  } else {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}
