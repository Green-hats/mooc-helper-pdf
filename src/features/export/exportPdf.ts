import { isTauriEnv } from "@/lib/env";
import { rewriteImageUrls } from "@/utils";

function sanitizeFileName(name: string): string {
  return name.replace(/[/\\:*?"<>|]/g, "_").trim() || "mooc-export";
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function questionTypeLabel(type: number): string {
  switch (type) {
    case 1:
      return "单选题";
    case 2:
      return "多选题";
    case 3:
      return "填空题";
    case 4:
      return "判断题";
    default:
      return "题目";
  }
}

function renderObjectiveQuestion(q: ObjectiveQ, index: number): string {
  const typeTag = `<span class="q-tag">${index}. ${questionTypeLabel(q.type)}</span>`;
  const title = `<div class="q-title">${typeTag} ${rewriteImageUrls(q.title ?? "")}</div>`;
  const analyse = q.analyse
    ? `<div class="q-analyse"><span class="q-analyse-label">解析：</span>${rewriteImageUrls(q.analyse)}</div>`
    : "";

  if (q.type === 3) {
    const answer = rewriteImageUrls(q.stdAnswer ?? "暂无标准答案").replace(
      /##%_YZPRLFH_%##/g,
      " 或者 "
    );
    return (
      `<div class="q-block">` +
      title +
      `<div class="q-answer"><span class="q-answer-label">答案：</span>${answer}</div>` +
      analyse +
      `</div>`
    );
  }

  const isSingle = q.type === 1 || q.type === 4;
  const indicator = isSingle ? ["●", "○"] : ["☑", "☐"];

  const options = (q.optionDtos ?? [])
    .map((opt) => {
      const correct = Boolean(opt.answer);
      return (
        `<div class="q-option ${correct ? "option-correct" : ""}">` +
        `<span class="q-indicator ${correct ? "indicator-correct" : "indicator-wrong"}">${indicator[correct ? 0 : 1]}</span>` +
        `<span>${rewriteImageUrls(opt.content ?? "")}</span>` +
        `</div>`
      );
    })
    .join("");

  return `<div class="q-block">${title}${options}${analyse}</div>`;
}

function renderSubjectiveQuestion(q: SubjectiveQ, index: number): string {
  const typeTag = `<span class="q-tag">${index}. 主观题</span>`;
  const title = `<div class="q-title">${typeTag} ${rewriteImageUrls(q.title ?? "")}</div>`;
  const judgeHTML = (q.judgeDtos ?? [])
    .map((j) => rewriteImageUrls(j.msg ?? ""))
    .join("<br>");

  return (
    `<div class="q-block">` +
    title +
    `<div class="q-answer"><span class="q-answer-label">参考答案：</span>${judgeHTML || "暂无参考答案"}</div>` +
    `</div>`
  );
}

function buildQuestionsHTML(mocPaperDto: MocPaperDto): string {
  const rows: string[] = [];
  let idx = 1;

  for (const q of mocPaperDto.objectiveQList ?? []) {
    rows.push(renderObjectiveQuestion(q, idx++));
  }
  for (const q of mocPaperDto.subjectiveQList ?? []) {
    rows.push(renderSubjectiveQuestion(q, idx++));
  }

  return rows.join("");
}

const SHARED_EXPORT_CSS = `
  @media print {
    @page { size: A4; margin: 12mm; }
  }
  .pdf-export-content {
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
    font-size: 14px;
    color: #111;
    background: #fff;
    line-height: 1.7;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .pdf-title { font-size: 20px; font-weight: bold; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid #1976d2; }
  .q-block { padding: 12px 0; border-bottom: 1px solid #eee; break-inside: avoid; }
  .q-tag { display: inline-block; font-size: 12px; font-weight: 600; color: #1976d2; border: 1px solid #1976d2; border-radius: 4px; padding: 0 6px; margin-right: 6px; vertical-align: middle; }
  .q-title { font-size: 15px; font-weight: bold; margin-bottom: 8px; }
  .q-option { display: flex; align-items: flex-start; margin: 4px 0; padding-left: 8px; }
  .option-correct { color: #0d47a1; font-weight: 600; }
  .q-indicator { font-size: 16px; line-height: 1.4; margin-right: 8px; flex-shrink: 0; width: 20px; text-align: center; }
  .indicator-correct { color: #1976d2; }
  .indicator-wrong { color: #bbb; }
  .q-answer { margin: 8px 0 4px 8px; padding: 8px 12px; border-left: 3px solid #1976d2; background: #f5f9ff; }
  .q-answer-label { color: #1976d2; font-weight: bold; }
  .q-analyse { margin: 8px 0 4px 8px; padding: 8px 12px; border-left: 3px solid #0288d1; background: #f5faff; color: #444; font-size: 13px; }
  .q-analyse-label { color: #0288d1; font-weight: bold; }
  .pdf-export-content img { max-width: 100%; height: auto; }
`;

function buildHtmlDocument(bodyHTML: string, title: string): string {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="referrer" content="no-referrer">
<title>${escapeHtml(title)}</title>
<style>
  body { margin: 24px 32px; background: #fff; }
  ${SHARED_EXPORT_CSS}
</style>
</head>
<body>
<div class="pdf-export-content">
  <div class="pdf-title">${escapeHtml(title)}</div>
  ${bodyHTML}
</div>
</body>
</html>`;
}

function stripHtmlToText(html: string): string {
  const div = document.createElement("div");
  div.innerHTML = rewriteImageUrls(html);
  // Convert <img> to Markdown image syntax
  div.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src") ?? "";
    const alt = img.getAttribute("alt") ?? "";
    img.replaceWith(`![${alt}](${src})`);
  });
  return (div.textContent ?? "").replace(/\s+/g, " ").trim();
}

function buildMarkdownDocument(mocPaperDto: MocPaperDto, title: string): string {
  const lines: string[] = [`# ${title}`, ""];
  let idx = 1;

  for (const q of mocPaperDto.objectiveQList ?? []) {
    lines.push(`### ${idx++}. [${questionTypeLabel(q.type)}] ${stripHtmlToText(q.title ?? "")}`);
    lines.push("");

    if (q.type === 3) {
      const answer = stripHtmlToText(
        (q.stdAnswer ?? "暂无标准答案").replace(/##%_YZPRLFH_%##/g, " 或者 ")
      );
      lines.push(`> **答案**：${answer}`);
    } else {
      for (const opt of q.optionDtos ?? []) {
        const mark = opt.answer ? "[x]" : "[ ]";
        lines.push(`- ${mark} ${stripHtmlToText(opt.content ?? "")}`);
      }
    }

    if (q.analyse) {
      lines.push("");
      lines.push(`> **解析**：${stripHtmlToText(q.analyse)}`);
    }
    lines.push("");
  }

  for (const q of mocPaperDto.subjectiveQList ?? []) {
    lines.push(`### ${idx++}. [主观题] ${stripHtmlToText(q.title ?? "")}`);
    lines.push("");
    const judges = (q.judgeDtos ?? []).map((j) => stripHtmlToText(j.msg ?? ""));
    lines.push(`> **参考答案**：${judges.join(" / ") || "暂无参考答案"}`);
    lines.push("");
  }

  return lines.join("\n");
}

export function printQuestionsToPdf(mocPaperDto: MocPaperDto, title: string): void {
  const bodyHTML = buildQuestionsHTML(mocPaperDto);
  const existing = document.getElementById("pdf-export-overlay");
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = "pdf-export-overlay";
  overlay.style.cssText =
    "position:fixed;top:0;left:0;width:100%;height:100%;background:#fff;z-index:99999;overflow:auto;padding:24px 32px;box-sizing:border-box;";

  const printCss = document.createElement("style");
  printCss.textContent = `
    @media print {
      body > :not(#pdf-export-overlay) { display: none !important; }
      #pdf-export-overlay {
        position: static !important;
        padding: 0 !important;
        overflow: visible !important;
      }
    }
    ${SHARED_EXPORT_CSS}
  `;
  overlay.appendChild(printCss);

  const content = document.createElement("div");
  content.className = "pdf-export-content";
  content.innerHTML = `<div class="pdf-title">${escapeHtml(title)}</div>${bodyHTML}`;
  overlay.appendChild(content);

  document.body.appendChild(overlay);

  const cleanup = () => {
    if (document.body.contains(overlay)) {
      document.body.removeChild(overlay);
    }
  };

  window.addEventListener("afterprint", cleanup, { once: true });
  setTimeout(() => {
    window.removeEventListener("afterprint", cleanup);
    cleanup();
  }, 120000);

  window.print();
}

async function saveTextFile(
  content: string,
  defaultFileName: string,
  extension: string,
  mimeType: string
): Promise<boolean> {
  if (isTauriEnv()) {
    const { save } = await import("@tauri-apps/plugin-dialog");
    const { writeTextFile } = await import("@tauri-apps/plugin-fs");
    const filePath = await save({
      defaultPath: defaultFileName,
      filters: [{ name: extension.toUpperCase(), extensions: [extension] }],
    });
    if (!filePath) return false;
    await writeTextFile(filePath, content);
    return true;
  }

  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = defaultFileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return true;
}

export async function exportQuestionsToHtml(
  mocPaperDto: MocPaperDto,
  title: string
): Promise<boolean> {
  const html = buildHtmlDocument(buildQuestionsHTML(mocPaperDto), title);
  return saveTextFile(
    html,
    `${sanitizeFileName(title)}.html`,
    "html",
    "text/html;charset=utf-8"
  );
}

export async function exportQuestionsToMarkdown(
  mocPaperDto: MocPaperDto,
  title: string
): Promise<boolean> {
  const md = buildMarkdownDocument(mocPaperDto, title);
  return saveTextFile(
    md,
    `${sanitizeFileName(title)}.md`,
    "md",
    "text/markdown;charset=utf-8"
  );
}
