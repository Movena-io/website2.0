import { Fragment, type ReactNode } from "react";
import { Link } from "./router";
import { routing } from "@/i18n/routing";

/*
  A small Markdown renderer for blog posts, so no extra dependency is needed.
  It builds React elements (never raw HTML): headings, paragraphs, lists, quotes,
  images, rules, **bold**, *italic*, `code`, [links](url) and [Mangler …] placeholders.
*/

/*
  Link (next-intl) adds the locale prefix itself, so an article link written as
  "/da/blog/x" would render as "/da/da/blog/x" and 404. Strip the prefix here so
  both "/blog/x" and "/da/blog/x" work in Markdown.
*/
const LOCALE_PREFIX = new RegExp(`^/(?:${routing.locales.join("|")})(?=/|$|[?#])`);
function withoutLocale(href: string): string {
  return href.replace(LOCALE_PREFIX, "") || "/";
}

function inline(text: string, key = 0): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /(!?\[([^\]]*)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*]+)\*|_([^_]+)_|`([^`]+)`|\[Mangler [^\]]*\])/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let n = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index));
    const id = `${key}-${n++}`;
    const [whole, , label, href, bold, bold2, italic, italic2, code] = match;
    if (whole.startsWith("[Mangler ")) {
      // A placeholder for missing copy or pictures: marked so it can't go live unnoticed.
      out.push(
        <mark key={id} className="ig-missing">
          {whole}
        </mark>,
      );
    } else if (whole.startsWith("![")) {
      out.push(<img key={id} src={href} alt={label} loading="lazy" />);
    } else if (href !== undefined) {
      const safe = /^(https?:|mailto:|tel:|\/|#)/.test(href) ? href : "#";
      out.push(
        safe.startsWith("/") ? (
          <Link key={id} to={withoutLocale(safe)}>
            {inline(label, n)}
          </Link>
        ) : (
          <a key={id} href={safe} {...(safe.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
            {inline(label, n)}
          </a>
        ),
      );
    } else if (bold ?? bold2) {
      out.push(<strong key={id}>{inline(bold ?? bold2, n)}</strong>);
    } else if (italic ?? italic2) {
      out.push(<em key={id}>{inline(italic ?? italic2, n)}</em>);
    } else if (code) {
      out.push(<code key={id}>{code}</code>);
    }
    last = match.index + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const key = blocks.length;
    if (!line.trim()) {
      i++;
      continue;
    }
    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      // A post's own "# Title" becomes h2, since the page already has the h1.
      const level = Math.min(Math.max(heading[1].length, 2), 4);
      const Tag = `h${level}` as "h2" | "h3" | "h4";
      blocks.push(<Tag key={key}>{inline(heading[2], key)}</Tag>);
      i++;
      continue;
    }
    if (/^(-{3,}|\*{3,})\s*$/.test(line)) {
      blocks.push(<hr key={key} />);
      i++;
      continue;
    }
    if (/^>\s?/.test(line)) {
      const quote: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) quote.push(lines[i++].replace(/^>\s?/, ""));
      blocks.push(<blockquote key={key}>{inline(quote.join(" "), key)}</blockquote>);
      continue;
    }
    if (/^\s*([-*+]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items: string[] = [];
      while (i < lines.length && /^\s*([-*+]|\d+\.)\s+/.test(lines[i])) {
        items.push(lines[i++].replace(/^\s*([-*+]|\d+\.)\s+/, ""));
      }
      const List = ordered ? "ol" : "ul";
      blocks.push(
        <List key={key}>
          {items.map((item, index) => (
            <li key={index}>{inline(item, key * 100 + index)}</li>
          ))}
        </List>,
      );
      continue;
    }
    const image = line.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (image) {
      blocks.push(
        <figure key={key}>
          <img src={image[2]} alt={image[1]} loading="lazy" />
        </figure>,
      );
      i++;
      continue;
    }
    const paragraph: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4}\s|>|\s*([-*+]|\d+\.)\s+|-{3,}\s*$)/.test(lines[i])
    ) {
      paragraph.push(lines[i++].trim());
    }
    blocks.push(<p key={key}>{inline(paragraph.join(" "), key)}</p>);
  }
  return <Fragment>{blocks}</Fragment>;
}
