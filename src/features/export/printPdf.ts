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
    }
    ${SHARED_EXPORT_CSS}
  `;
  overlay.appendChild(printStyle);

  const content = document.createElement("div");
  content.className = "pdf-export-content";
  content.innerHTML = buildPaperContentHtml(mocPaperDto, title, options);
  overlay.appendChild(content);

  document.body.appendChild(overlay);

  const cleanup = () => {
    overlay.remove();
  };

  window.addEventListener("afterprint", cleanup, { once: true });
  window.setTimeout(() => {
    window.removeEventListener("afterprint", cleanup);
    cleanup();
  }, CLEANUP_TIMEOUT_MS);

  await waitForImages(content);
  window.print();
}
