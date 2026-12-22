import {
  getQuestionTypeLabel,
  QUESTION_TYPE,
  type MocPaperDto,
} from "@/types";
import { formatCompletionAnswer, stripHtmlToMarkdown } from "@/utils";
import { sanitizeFileName, saveTextFile } from "./saveFile";

function buildMarkdownDocument(
  mocPaperDto: MocPaperDto,
  title: string
): string {
  const lines: string[] = [`# ${title}`, ""];
  let idx = 1;

  for (const q of mocPaperDto.objectiveQList ?? []) {
    lines.push(
      `### ${idx++}. [${getQuestionTypeLabel(q.type)}] ${stripHtmlToMarkdown(q.title ?? "")}`
    );
    lines.push("");

    if (q.type === QUESTION_TYPE.COMPLETION) {
      const answer = stripHtmlToMarkdown(
        formatCompletionAnswer(q.stdAnswer) || "暂无标准答案"
      );
      lines.push(`> **答案**：${answer}`);
    } else {
      for (const opt of q.optionDtos ?? []) {
        const mark = opt.answer ? "[x]" : "[ ]";
        lines.push(`- ${mark} ${stripHtmlToMarkdown(opt.content ?? "")}`);
      }
    }

    if (q.analyse) {
      lines.push("");
      lines.push(`> **解析**：${stripHtmlToMarkdown(q.analyse)}`);
    }
    lines.push("");
  }

  for (const q of mocPaperDto.subjectiveQList ?? []) {
    lines.push(`### ${idx++}. [主观题] ${stripHtmlToMarkdown(q.title ?? "")}`);
    lines.push("");
    const judges = (q.judgeDtos ?? []).map((j) =>
      stripHtmlToMarkdown(j.msg ?? "")
    );
    lines.push(`> **参考答案**：${judges.join(" / ") || "暂无参考答案"}`);
    lines.push("");
  }

  return lines.join("\n");
}

export async function exportQuestionsToMarkdown(
  mocPaperDto: MocPaperDto,
  title: string
): Promise<boolean> {
  const markdown = buildMarkdownDocument(mocPaperDto, title);
  return saveTextFile(
    markdown,
    `${sanitizeFileName(title)}.md`,
    "md",
    "text/markdown;charset=utf-8"
  );
}
