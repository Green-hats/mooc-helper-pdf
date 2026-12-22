import type { MocPaperDto } from "@/types";
import { escapeHtml } from "@/utils";
import { buildQuestionsHtml, SHARED_EXPORT_CSS } from "./exportHtml";

const OVERLAY_ID = "pdf-export-overlay";
const CLEANUP_TIMEOUT_MS = 120_000;

export function printQuestionsToPdf(
  mocPaperDto: MocPaperDto,
  title: string
): void {
  const bodyHtml = buildQuestionsHtml(mocPaperDto);
  document.getElementById(OVERLAY_ID)?.remove();

  const overlay = document.createElement("div");
  overlay.id = OVERLAY_ID;
  overlay.style.cssText =
    "position:fixed;top:0;left:0;width:100%;height:100%;background:#fff;z-index:99999;overflow:auto;padding:24px 32px;box-sizing:border-box;";

  const printStyle = document.createElement("style");
  printStyle.textContent = `
    @media print {
      body > :not(#${OVERLAY_ID}) { display: none !important; }
      #${OVERLAY_ID} {
        position: static !important;
        padding: 0 !important;
        overflow: visible !important;
      }
    }
    ${SHARED_EXPORT_CSS}
  `;
  overlay.appendChild(printStyle);

  const content = document.createElement("div");
  content.className = "pdf-export-content";
  content.innerHTML = `<div class="pdf-title">${escapeHtml(title)}</div>${bodyHtml}`;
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

  window.print();
}
