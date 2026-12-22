import { isTauriEnv } from "@/lib/env";

export async function openExternal(url: string): Promise<void> {
  if (isTauriEnv()) {
    const { open } = await import("@tauri-apps/plugin-shell");
    await open(url);
  } else {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

export function rewriteImageUrls(html: string): string {
  return html.replace(/img[0-2]\.ph\.126\.net/g, "img-ph-mirror.nosdn.127.net");
}
