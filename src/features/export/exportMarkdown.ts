import {
  getQuestionTypeLabel,
  QUESTION_TYPE,
  type MocPaperDto,
} from "@/types";
import { formatCompletionAnswer, stripHtmlToMarkdown } from "@/utils";
import type { ExportOptions } from "./exportHtml";
import { sanitizeFileName, saveTextFile } from "./saveFile";

function buildMarkdownDocument(
  mocPaperDto: MocPaperDto,
  title: string,
  includeAnswers: boolean
): string {
  const heading = includeAnswers ? `# ${title}` : `# ${title}（无答案版）`;
  const lines: string[] = [heading, ""];
  let idx = 1;

  for (const q of mocPaperDto.objectiveQList ?? []) {
    const score = q.score != null ? `（${q.score} 分）` : "";
    lines.push(
      `### ${idx++}. [${getQuestionTypeLabel(q.type)}]${score} ${stripHtmlToMarkdown(q.title ?? "")}`
    );
    lines.push("");

    if (q.type === QUESTION_TYPE.COMPLETION) {
      if (includeAnswers) {
        const answer = stripHtmlToMarkdown(
          formatCompletionAnswer(q.stdAnswer) || "暂无标准答案"
        );
        lines.push(`> **答案**：${answer}`);
      } else {
        lines.push(`> **作答**：______`);
      }
    } else {
      for (const opt of q.optionDtos ?? []) {
        const mark = includeAnswers && opt.answer ? "[x]" : "[ ]";
        lines.push(`- ${mark} ${stripHtmlToMarkdown(opt.content ?? "")}`);
      }
    }

    if (includeAnswers && q.analyse) {
      lines.push("");
      lines.push(`> **解析**：${stripHtmlToMarkdown(q.analyse)}`);
    }
    lines.push("");
  }

  for (const q of mocPaperDto.subjectiveQList ?? []) {
    const score = q.score != null ? `（${q.score} 分）` : "";
    lines.push(
      `### ${idx++}. [主观题]${score} ${stripHtmlToMarkdown(q.title ?? "")}`
    );
    lines.push("");
    if (includeAnswers) {
      const judges = (q.judgeDtos ?? []).map((j) =>
        stripHtmlToMarkdown(j.msg ?? "")
      );
      lines.push(`> **参考答案**：${judges.join(" / ") || "暂无参考答案"}`);
      if (q.analyse) {
        lines.push("");
        lines.push(`> **解析**：${stripHtmlToMarkdown(q.analyse)}`);
      }
    } else {
      lines.push(`> **作答**：`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

export async function exportQuestionsToMarkdown(
  mocPaperDto: MocPaperDto,
  title: string,
  options: ExportOptions = {}
): Promise<boolean> {
  const includeAnswers = options.includeAnswers ?? true;
  const suffix = includeAnswers ? "" : "（无答案）";
  const markdown = buildMarkdownDocument(mocPaperDto, title, includeAnswers);
  return saveTextFile(
    markdown,
    `${sanitizeFileName(title)}${suffix}.md`,
    "md",
    "text/markdown;charset=utf-8"
  );
}
