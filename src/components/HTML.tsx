import type { HTMLReactParserOptions, Element, DOMNode } from "html-react-parser";
import parse, { domToReact } from "html-react-parser";
import { rewriteImageUrls } from "@/utils";

const parseStyles = (styles: string = ""): Record<string, string> => {
  return styles
    .split(";")
    .filter((style) => style.includes(":"))
    .reduce<Record<string, string>>((styleObj, style) => {
      const colonIdx = style.indexOf(":");
      const rawProp = style.slice(0, colonIdx).trim();
      const rawVal = style.slice(colonIdx + 1).trim();
      if (!rawProp || !rawVal) return styleObj;
      const camelProp = rawProp.replace(/-([a-z])/g, (_, c: string) =>
        c.toUpperCase()
      );
      styleObj[camelProp] = rawVal;
      return styleObj;
    }, {});
};

const options: HTMLReactParserOptions = {
  replace(domNode) {
    if (domNode.type === "tag") {
      const el = domNode as Element;
      if (el.tagName === "span") {
        return (
          <span style={parseStyles(el.attribs?.style)}>
            {domToReact(el.children as DOMNode[], options)}
          </span>
        );
      }
      if (el.tagName === "p") {
        return (
          <span style={{ display: "block", ...parseStyles(el.attribs?.style) }}>
            {domToReact(el.children as DOMNode[], options)}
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
              ...parseStyles(el.attribs?.style),
            }}
          />
        );
      }
    }
    return undefined;
  },
};

export default function HTML({ html }: { html?: string | null }) {
  if (!html) return null;
  const rewritten = rewriteImageUrls(html);
  return <>{parse(rewritten, options)}</>;
}
