import {
  getQuestionTypeLabel,
  QUESTION_TYPE,
  type MocPaperDto,
  type ObjectiveQuestion,
  type SubjectiveQuestion,
} from "@/types";
import {
  escapeHtml,
  formatCompletionAnswer,
  rewriteImageUrls,
} from "@/utils";
import { sanitizeFileName, saveTextFile } from "./saveFile";

export const SHARED_EXPORT_CSS = `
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

function renderObjectiveQuestion(
  q: ObjectiveQuestion,
  index: number
): string {
  const typeTag = `<span class="q-tag">${index}. ${getQuestionTypeLabel(q.type)}</span>`;
  const title = `<div class="q-title">${typeTag} ${rewriteImageUrls(q.title ?? "")}</div>`;
  const analyse = q.analyse
    ? `<div class="q-analyse"><span class="q-analyse-label">解析：</span>${rewriteImageUrls(q.analyse)}</div>`
    : "";

  if (q.type === QUESTION_TYPE.COMPLETION) {
    const answer = rewriteImageUrls(
      formatCompletionAnswer(q.stdAnswer) || "暂无标准答案"
    );
    return (
      `<div class="q-block">` +
      title +
      `<div class="q-answer"><span class="q-answer-label">答案：</span>${answer}</div>` +
      analyse +
      `</div>`
    );
  }

  const isSingle =
    q.type === QUESTION_TYPE.SINGLE_CHOICE ||
    q.type === QUESTION_TYPE.TRUE_FALSE;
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

function renderSubjectiveQuestion(
  q: SubjectiveQuestion,
  index: number
): string {
  const typeTag = `<span class="q-tag">${index}. 主观题</span>`;
  const title = `<div class="q-title">${typeTag} ${rewriteImageUrls(q.title ?? "")}</div>`;
  const judgeHtml = (q.judgeDtos ?? [])
    .map((j) => rewriteImageUrls(j.msg ?? ""))
    .join("<br>");

  return (
    `<div class="q-block">` +
    title +
    `<div class="q-answer"><span class="q-answer-label">参考答案：</span>${judgeHtml || "暂无参考答案"}</div>` +
    `</div>`
  );
}

export function buildQuestionsHtml(mocPaperDto: MocPaperDto): string {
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

function buildHtmlDocument(bodyHtml: string, title: string): string {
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
  ${bodyHtml}
</div>
</body>
</html>`;
}

export async function exportQuestionsToHtml(
  mocPaperDto: MocPaperDto,
  title: string
): Promise<boolean> {
  const html = buildHtmlDocument(buildQuestionsHtml(mocPaperDto), title);
  return saveTextFile(
    html,
    `${sanitizeFileName(title)}.html`,
    "html",
    "text/html;charset=utf-8"
  );
}
