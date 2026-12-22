import type { MocPaperDto } from "@/types";
import { buildPaperContentHtml, type ExportOptions } from "./exportHtml";
import { SHARED_EXPORT_CSS } from "./exportStyles";

const OVERLAY_ID = "pdf-export-overlay";
const IMAGE_LOAD_TIMEOUT_MS = 4_000;
const CLEANUP_TIMEOUT_MS = 120_000;

function waitForImages(container: HTMLElement): Promise<void> {
  const images = Array.from(container.querySelectorAll("img"));
  if (images.length === 0) return Promise.resolve();

  const waitAll = Promise.all(
    images.map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise<void>((resolve) => {
        const done = () => resolve();
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
      });
    })
  );

  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, IMAGE_LOAD_TIMEOUT_MS);
  });

  return Promise.race([waitAll.then(() => undefined), timeout]);
}

export async function printQuestionsToPdf(
  mocPaperDto: MocPaperDto,
  title: string,
  options: ExportOptions = {}
): Promise<void> {
  document.getElementById(OVERLAY_ID)?.remove();

  const overlay = document.createElement("div");
  overlay.id = OVERLAY_ID;
  overlay.style.cssText =
    "position:fixed;top:0;left:0;width:100%;height:100%;background:#fff;color:#1a2027;color-scheme:light;z-index:99999;overflow:auto;padding:28px 36px;box-sizing:border-box;";

  const printStyle = document.createElement("style");
  printStyle.textContent = `
    .pdf-overlay-close {
      position: fixed;
      top: 16px;
      right: 24px;
      z-index: 100000;
      appearance: none;
      border: 1px solid #cdd2d7;
      background: #ffffff;
      color: #1a2027;
      font-size: 13px;
      font-weight: 600;
      padding: 6px 14px;
      border-radius: 6px;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }
    .pdf-overlay-close:hover {
      background: #f3f6f9;
    }
    @media print {
      html, body {
        background: #ffffff !important;
        color: #1a2027 !important;
        color-scheme: light !important;
      }
      body > :not(#${OVERLAY_ID}) { display: none !important; }
      #${OVERLAY_ID} {
        position: static !important;
        padding: 0 !important;
        overflow: visible !important;
        background: #ffffff !important;
      }
      .pdf-overlay-close {
        display: none !important;
      }
    }
    ${SHARED_EXPORT_CSS}
  `;
  overlay.appendChild(printStyle);

  let timeoutId: number | null = null;
  const cleanup = () => {
    window.removeEventListener("afterprint", cleanup);
    window.removeEventListener("keydown", handleKeyDown);
    if (timeoutId !== null) {
      window.clearTimeout(timeoutId);
      timeoutId = null;
    }
    overlay.remove();
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      cleanup();
    }
  };

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "pdf-overlay-close";
  closeButton.textContent = "关闭预览 (Esc)";
  closeButton.addEventListener("click", cleanup);
  overlay.appendChild(closeButton);

  const content = document.createElement("div");
  content.className = "pdf-export-content";
  content.innerHTML = buildPaperContentHtml(mocPaperDto, title, options);
  overlay.appendChild(content);

  document.body.appendChild(overlay);

  window.addEventListener("afterprint", cleanup, { once: true });
  window.addEventListener("keydown", handleKeyDown);
  timeoutId = window.setTimeout(cleanup, CLEANUP_TIMEOUT_MS);

  await waitForImages(content);
  if (document.body.contains(overlay)) {
    window.print();
  }
}
