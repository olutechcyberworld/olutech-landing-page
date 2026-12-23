// The legal texts are bundled at build time (see next.config.ts), because
// Cloudflare Workers cannot read project files while serving a request.
import privacy from "../content/privacy.md";
import terms from "../content/terms.md";

const documents = { privacy, terms };

/**
 * Minimal Markdown renderer for the two reviewed legal documents.
 * Supports headings, paragraphs, bullet lists, pipe tables, bold, italics and links.
 * All text is HTML-escaped first, so the output is safe to inject.
 */

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(raw: string): string {
  let text = escapeHtml(raw);
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  text = text.replace(
    /\b([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})\b(?![^<]*<\/a>)/g,
    '<a href="mailto:$1">$1</a>'
  );
  text = text.replace(/\b(ndpc\.gov\.ng)\b(?![^<]*<\/a>)/g, '<a href="https://ndpc.gov.ng" rel="noreferrer">$1</a>');
  return text;
}

function splitRow(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

export function renderMarkdown(source: string): { title: string; html: string } {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let title = "";
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    const heading = /^(#{1,3})\s+(.*)$/.exec(line);
    if (heading) {
      // Headings are already bold, so drop any ** around them. Only the first
      // "#" is the page title; later "#" lines are treated as section headings.
      const text = heading[2].replace(/\*\*/g, "").trim();
      let level = heading[1].length;
      if (level === 1) {
        if (title) level = 2;
        else title = text;
      }
      out.push(`<h${level}>${inline(text)}</h${level}>`);
      i += 1;
      continue;
    }

    if (line.trim().startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      const [head, , ...body] = rows;
      const th = head.map((cell) => `<th>${inline(cell)}</th>`).join("");
      const tr = body
        .map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join("")}</tr>`)
        .join("");
      out.push(`<div class="table-wrap"><table><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`);
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(`<li>${inline(lines[i].replace(/^[-*]\s+/, ""))}</li>`);
        i += 1;
      }
      out.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    const paragraph: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,3})\s+/.test(lines[i]) &&
      !lines[i].trim().startsWith("|") &&
      !/^[-*]\s+/.test(lines[i])
    ) {
      paragraph.push(lines[i].trim());
      i += 1;
    }
    out.push(`<p>${inline(paragraph.join(" "))}</p>`);
  }

  return { title, html: out.join("\n") };
}

export function loadLegalDocument(name: "privacy" | "terms") {
  return renderMarkdown(documents[name]);
}
