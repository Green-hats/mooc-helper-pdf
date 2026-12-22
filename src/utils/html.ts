import { MOOC_ANSWER_SEPARATOR } from "@/config/constants";

export function rewriteImageUrls(html: string): string {
  return html.replace(/img[0-2]\.ph\.126\.net/g, "img-ph-mirror.nosdn.127.net");
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatCompletionAnswer(stdAnswer?: string | null): string {
  if (!stdAnswer) return "";
  return stdAnswer.replace(MOOC_ANSWER_SEPARATOR, " 或者 ");
}

export function stripHtmlToMarkdown(html: string): string {
  const div = document.createElement("div");
  div.innerHTML = rewriteImageUrls(html);
  div.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src") ?? "";
    const alt = img.getAttribute("alt") ?? "";
    img.replaceWith(`![${alt}](${src})`);
  });
  return (div.textContent ?? "").replace(/\s+/g, " ").trim();
}
