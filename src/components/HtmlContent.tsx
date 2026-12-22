import type {
  DOMNode,
  Element,
  HTMLReactParserOptions,
} from "html-react-parser";
import parse, { domToReact } from "html-react-parser";
import { rewriteImageUrls } from "@/utils";

function parseInlineStyles(styles = ""): Record<string, string> {
  return styles
    .split(";")
    .filter((style) => style.includes(":"))
    .reduce<Record<string, string>>((acc, style) => {
      const colonIdx = style.indexOf(":");
      const rawProp = style.slice(0, colonIdx).trim();
      const rawVal = style.slice(colonIdx + 1).trim();
      if (!rawProp || !rawVal) return acc;
      const camelProp = rawProp.replace(/-([a-z])/g, (_, char: string) =>
        char.toUpperCase()
      );
      acc[camelProp] = rawVal;
      return acc;
    }, {});
}

const BLOCKED_TAGS = new Set(["script", "iframe", "object", "embed", "style"]);

const parserOptions: HTMLReactParserOptions = {
  replace(domNode) {
    if (domNode.type !== "tag" && domNode.type !== "script" && domNode.type !== "style") {
      return undefined;
    }

    const el = domNode as Element;
    if (BLOCKED_TAGS.has(el.tagName?.toLowerCase())) {
      return <></>;
    }
    if (el.tagName === "span") {
      return (
        <span style={parseInlineStyles(el.attribs?.style)}>
          {domToReact(el.children as DOMNode[], parserOptions)}
        </span>
      );
    }

    if (el.tagName === "p") {
      return (
        <span
          style={{ display: "block", ...parseInlineStyles(el.attribs?.style) }}
        >
          {domToReact(el.children as DOMNode[], parserOptions)}
        </span>
      );
    }

    if (el.tagName === "img") {
      return (
        <img
          src={el.attribs?.src}
          alt={el.attribs?.alt ?? ""}
          referrerPolicy="no-referrer"
          style={{
            maxWidth: "100%",
            height: "auto",
            verticalAlign: "middle",
            ...parseInlineStyles(el.attribs?.style),
          }}
        />
      );
    }

    return undefined;
  },
};

export function HtmlContent({ html }: { html?: string | null }) {
  if (!html) return null;
  return <>{parse(rewriteImageUrls(html), parserOptions)}</>;
}
