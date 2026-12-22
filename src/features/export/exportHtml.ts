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
import { SHARED_EXPORT_CSS, STANDALONE_PAGE_CSS } from "./exportStyles";
import { sanitizeFileName, saveTextFile } from "./saveFile";

export interface ExportOptions {
  includeAnswers?: boolean;
}

const RADIO_CHECKED_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#007FFF" stroke-width="2"/><circle cx="12" cy="12" r="5" fill="#007FFF"/></svg>`;
const RADIO_UNCHECKED_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#B2BAC2" stroke-width="2"/></svg>`;
const CHECKBOX_CHECKED_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="#007FFF"/><path d="M9.5 16.2L5.8 12.5l1.4-1.4 2.3 2.3 6.3-6.3 1.4 1.4-7.7 7.7z" fill="#FFF"/></svg>`;
const CHECKBOX_UNCHECKED_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="#B2BAC2" stroke-width="2"/></svg>`;

function normalizeRichHtml(html?: string | null): string {
  if (!html) return "";
  return rewriteImageUrls(html).replace(
    /<img\b(?![^>]*\breferrerpolicy=)/gi,
    '<img referrerpolicy="no-referrer"'
  );
}

function renderQuestionHeader(
  index: number,
  typeLabel: string,
  score?: number
): string {
  const scoreHtml =
    score != null ? `<span class="q-score">${score} 分</span>` : "";
  return `<div class="q-header"><span class="q-tag">${index}. ${typeLabel}</span>${scoreHtml}</div>`;
}

function renderAnalyse(analyse?: string | null): string {
  if (!analyse) return "";
  return (
    `<div class="q-callout q-callout-analyse">` +
    `<span class="q-callout-label">解析</span>` +
    `<div>${normalizeRichHtml(analyse)}</div>` +
    `</div>`
  );
}

function renderObjectiveQuestion(
  q: ObjectiveQuestion,
  index: number,
  includeAnswers: boolean
): string {
  const header = renderQuestionHeader(
    index,
    getQuestionTypeLabel(q.type),
    q.score
  );
  const title = `<div class="q-title">${normalizeRichHtml(q.title)}</div>`;
  const analyse = includeAnswers ? renderAnalyse(q.analyse) : "";

  if (q.type === QUESTION_TYPE.COMPLETION) {
    if (!includeAnswers) {
      return (
        `<div class="q-block">` +
        header +
        title +
        `<div class="q-blank-area"></div>` +
        `</div>`
      );
    }

    const answerHtml = normalizeRichHtml(formatCompletionAnswer(q.stdAnswer));
    return (
      `<div class="q-block">` +
      header +
      title +
      `<div class="q-callout">` +
      `<span class="q-callout-label">参考答案</span>` +
      `<div>${answerHtml || '<span class="q-empty">暂无标准答案</span>'}</div>` +
      `</div>` +
      analyse +
      `</div>`
    );
  }

  const isSingle =
    q.type === QUESTION_TYPE.SINGLE_CHOICE ||
    q.type === QUESTION_TYPE.TRUE_FALSE;

  const options = (q.optionDtos ?? [])
    .map((opt) => {
      const showCorrect = includeAnswers && Boolean(opt.answer);
      const icon = isSingle
        ? showCorrect
          ? RADIO_CHECKED_SVG
          : RADIO_UNCHECKED_SVG
        : showCorrect
          ? CHECKBOX_CHECKED_SVG
          : CHECKBOX_UNCHECKED_SVG;

      return (
        `<div class="q-option ${showCorrect ? "option-correct" : ""}">` +
        `<span class="q-indicator">${icon}</span>` +
        `<div class="q-option-content">${normalizeRichHtml(opt.content)}</div>` +
        `</div>`
      );
    })
    .join("");

  return (
    `<div class="q-block">` +
    header +
    title +
    `<div class="q-options">${options}</div>` +
    analyse +
    `</div>`
  );
}

function renderSubjectiveQuestion(
  q: SubjectiveQuestion,
  index: number,
  includeAnswers: boolean
): string {
  const header = renderQuestionHeader(index, "主观题", q.score);
  const title = `<div class="q-title">${normalizeRichHtml(q.title)}</div>`;

  if (!includeAnswers) {
    return (
      `<div class="q-block">` +
      header +
      title +
      `<div class="q-blank-area q-blank-area-lg"></div>` +
      `</div>`
    );
  }

  const judges = q.judgeDtos ?? [];
  const judgeHtml =
    judges.length === 0
      ? '<span class="q-empty">暂无参考答案</span>'
      : judges
          .map(
            (j) => `<div class="q-judge-item">${normalizeRichHtml(j.msg)}</div>`
          )
          .join("");

  return (
    `<div class="q-block">` +
    header +
    title +
    `<div class="q-callout">` +
    `<span class="q-callout-label">评分标准 / 参考答案</span>` +
    `<div>${judgeHtml}</div>` +
    `</div>` +
    renderAnalyse(q.analyse) +
    `</div>`
  );
}

function buildMetaLine(
  mocPaperDto: MocPaperDto,
  includeAnswers: boolean
): string {
  const objective = mocPaperDto.objectiveQList ?? [];
  const subjective = mocPaperDto.subjectiveQList ?? [];
  const totalCount = objective.length + subjective.length;

  let totalScore = 0;
  let hasScore = false;
  for (const q of [...objective, ...subjective]) {
    if (typeof q.score === "number") {
      totalScore += q.score;
      hasScore = true;
    }
  }

  const parts = [`共 ${totalCount} 题`];
  if (hasScore && totalScore > 0) {
    parts.push(`总分 ${Number(totalScore.toFixed(1))} 分`);
  }
  if (!includeAnswers) {
    parts.push("无答案版");
  }
  return parts.join(" · ");
}

export function buildPaperContentHtml(
  mocPaperDto: MocPaperDto,
  title: string,
  options: ExportOptions & { showPrintButton?: boolean } = {}
): string {
  const includeAnswers = options.includeAnswers ?? true;
  const rows: string[] = [];
  let idx = 1;

  for (const q of mocPaperDto.objectiveQList ?? []) {
    rows.push(renderObjectiveQuestion(q, idx++, includeAnswers));
  }
  for (const q of mocPaperDto.subjectiveQList ?? []) {
    rows.push(renderSubjectiveQuestion(q, idx++, includeAnswers));
  }

  const meta = buildMetaLine(mocPaperDto, includeAnswers);
  const printBtn = options.showPrintButton
    ? `<button type="button" class="pdf-print-btn" onclick="window.print()">打印 / 另存为 PDF</button>`
    : "";

  return (
    `<div class="pdf-header">` +
    `<div>` +
    `<h1 class="pdf-title">${escapeHtml(title)}</h1>` +
    `<div class="pdf-meta">${escapeHtml(meta)}</div>` +
    `</div>` +
    printBtn +
    `</div>` +
    rows.join("")
  );
}

function buildHtmlDocument(
  mocPaperDto: MocPaperDto,
  title: string,
  options: ExportOptions = {}
): string {
  const contentHtml = buildPaperContentHtml(mocPaperDto, title, {
    ...options,
    showPrintButton: true,
  });

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="referrer" content="no-referrer">
<title>${escapeHtml(title)}</title>
<style>
${SHARED_EXPORT_CSS}
${STANDALONE_PAGE_CSS}
</style>
</head>
<body>
<main class="pdf-page-shell">
  <div class="pdf-export-content">
    ${contentHtml}
  </div>
</main>
</body>
</html>`;
}

export async function exportQuestionsToHtml(
  mocPaperDto: MocPaperDto,
  title: string,
  options: ExportOptions = {}
): Promise<boolean> {
  const includeAnswers = options.includeAnswers ?? true;
  const suffix = includeAnswers ? "" : "（无答案）";
  const html = buildHtmlDocument(mocPaperDto, title, options);
  return saveTextFile(
    html,
    `${sanitizeFileName(title)}${suffix}.html`,
    "html",
    "text/html;charset=utf-8"
  );
}
