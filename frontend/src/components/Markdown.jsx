import React from "react";

/**
 * Lightweight markdown renderer.
 * Supports: ##/###/#### headings, **bold**, `code`, ---, ordered & unordered lists, paragraphs.
 * Output is wrapped in <div className="md"> so styling comes from index.css.
 */

function parseInline(text, keyBase) {
  // handle **bold** and `code`
  const nodes = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  const parts = text.split(regex);
  parts.forEach((part, i) => {
    if (!part) return;
    if (/^\*\*[^*]+\*\*$/.test(part)) {
      nodes.push(<strong key={`${keyBase}-b-${i}`}>{part.slice(2, -2)}</strong>);
    } else if (/^`[^`]+`$/.test(part)) {
      nodes.push(<code key={`${keyBase}-c-${i}`}>{part.slice(1, -1)}</code>);
    } else {
      nodes.push(<React.Fragment key={`${keyBase}-t-${i}`}>{part}</React.Fragment>);
    }
  });
  return nodes;
}

export function renderMarkdown(text) {
  if (!text) return null;
  const lines = String(text).split("\n");
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const t = raw.trim();

    if (t === "") {
      i++;
      continue;
    }

    if (/^(-{3,}|={3,})$/.test(t)) {
      out.push(<hr key={`hr-${i}`} />);
      i++;
      continue;
    }

    if (t.startsWith("#### ")) {
      out.push(<h4 key={`h4-${i}`}>{parseInline(t.replace(/^####\s+/, ""), `h4-${i}`)}</h4>);
      i++;
      continue;
    }
    if (t.startsWith("### ")) {
      out.push(<h3 key={`h3-${i}`}>{parseInline(t.replace(/^###\s+/, ""), `h3-${i}`)}</h3>);
      i++;
      continue;
    }
    if (t.startsWith("## ")) {
      out.push(<h2 key={`h2-${i}`}>{parseInline(t.replace(/^##\s+/, ""), `h2-${i}`)}</h2>);
      i++;
      continue;
    }

    if (/^\d+\.\s/.test(t)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        const body = lines[i].trim().replace(/^\d+\.\s+/, "");
        items.push(<li key={`li-${i}`}>{parseInline(body, `oli-${i}`)}</li>);
        i++;
      }
      out.push(<ol key={`ol-${i}`}>{items}</ol>);
      continue;
    }

    if (/^[-*]\s/.test(t)) {
      const items = [];
      while (i < lines.length && /^[-*]\s/.test(lines[i].trim())) {
        const body = lines[i].trim().replace(/^[-*]\s+/, "");
        items.push(<li key={`li-${i}`}>{parseInline(body, `uli-${i}`)}</li>);
        i++;
      }
      out.push(<ul key={`ul-${i}`}>{items}</ul>);
      continue;
    }

    out.push(<p key={`p-${i}`}>{parseInline(t, `p-${i}`)}</p>);
    i++;
  }

  return <div className="md">{out}</div>;
}

export default renderMarkdown;
