import React from 'react';

function renderScriptRuns(value, keyPrefix) {
  const parts = String(value).split(/([\\p{Script=Arabic}\\p{M}\\u200c\\u200d]+|[\\p{Script=Han}]+)/gu);
  return parts.map((part, index) => {
    if (/[\\p{Script=Arabic}]/u.test(part)) return <bdi key={keyPrefix + '-ar-' + index} dir="rtl" lang="ar">{part}</bdi>;
    if (/[\\p{Script=Han}]/u.test(part)) return <span key={keyPrefix + '-zh-' + index} lang="zh-Hans">{part}</span>;
    return renderScriptRuns(part, 'text-' + index);
  });
}

// Small, dependency-free Markdown renderer for instructor-authored lesson bodies.
// Supports headings, paragraphs, ordered/unordered lists, fenced code and inline code/bold.
function inline(text) {
  const pattern = /(`[^`]+`|\[[^\]]+\]\(https?:\/\/[^\s)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s)]+)/g;
  const parts = String(text).split(pattern);
  return parts.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>;
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>;
    const markdownLink = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (markdownLink) return <a key={index} href={markdownLink[2]} target="_blank" rel="noopener noreferrer">{renderScriptRuns(markdownLink[1], 'link-' + index)}</a>;
    if (/^https?:\/\//.test(part)) return <a key={index} href={part} target="_blank" rel="noopener noreferrer">{part}</a>;
    return part;
  });
}

export default function LessonBody({ content = '' }) {
  const lines = String(content).replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let paragraph = [];
  let list = [];
  let listType = null;
  let code = [];
  let inCode = false;
  let codeLanguage = '';
  let tableRows = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push(<p key={blocks.length}>{inline(paragraph.join(' '))}</p>);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      const Tag = listType === 'ol' ? 'ol' : 'ul';
      blocks.push(<Tag key={blocks.length}>{list.map((item, i) => <li key={i}>{inline(item)}</li>)}</Tag>);
      list = [];
      listType = null;
    }
  };
  const flushTable = () => {
    if (!tableRows.length) return;
    const cells = row => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim());
    const rows = tableRows.filter(row => !/^\|?\s*:?-{3,}/.test(row));
    const parsed = rows.map(cells);
    const headers = parsed[0] || [];
    blocks.push(<div className="lesson-table-wrap" key={blocks.length}><table className="lesson-table"><thead><tr>{headers.map((cell, i) => <th key={i}>{inline(cell)}</th>)}</tr></thead><tbody>{parsed.slice(1).map((row, ri) => <tr key={ri}>{headers.map((_, ci) => <td key={ci}>{inline(row[ci] || '')}</td>)}</tr>)}</tbody></table></div>);
    tableRows = [];
  };
  const flushCode = () => {
    blocks.push(<pre className="lesson-code" key={blocks.length}><code data-language={codeLanguage}>{code.join('\n')}</code></pre>);
    code = [];
    codeLanguage = '';
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('```')) {
      if (inCode) { flushCode(); inCode = false; }
      else { flushParagraph(); flushList(); flushTable(); inCode = true; codeLanguage = trimmed.slice(3).trim(); }
      continue;
    }
    if (inCode) { code.push(line); continue; }
    if (trimmed.startsWith('|')) { flushParagraph(); flushList(); tableRows.push(trimmed); continue; }
    if (tableRows.length) flushTable();
    if (!trimmed) { flushParagraph(); flushList(); continue; }
    const heading = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flushParagraph(); flushList(); flushTable();
      const level = Math.min(4, heading[1].length + 1);
      const Tag = `h${level}`;
      blocks.push(<Tag key={blocks.length}>{inline(heading[2])}</Tag>);
      continue;
    }
    const bullet = trimmed.match(/^[-*]\s+(.+)$/);
    const numbered = trimmed.match(/^\d+[.)]\s+(.+)$/);
    if (bullet || numbered) {
      flushParagraph();
      const nextType = numbered ? 'ol' : 'ul';
      if (listType && listType !== nextType) flushList();
      listType = nextType;
      list.push((bullet || numbered)[1]);
      continue;
    }
    flushList();
    paragraph.push(trimmed);
  }
  flushParagraph(); flushList(); flushTable();
  if (inCode) flushCode();
  return <div className="lesson-markdown" dir="auto">{blocks}</div>;
}
