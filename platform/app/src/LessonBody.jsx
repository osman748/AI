import React from 'react';

// Small, dependency-free Markdown renderer for instructor-authored lesson bodies.
// Supports headings, paragraphs, ordered/unordered lists, fenced code and inline code/bold.
function inline(text) {
  const parts = String(text).split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>;
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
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
  const flushCode = () => {
    blocks.push(<pre className="lesson-code" key={blocks.length}><code data-language={codeLanguage}>{code.join('\n')}</code></pre>);
    code = [];
    codeLanguage = '';
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('```')) {
      if (inCode) { flushCode(); inCode = false; }
      else { flushParagraph(); flushList(); inCode = true; codeLanguage = trimmed.slice(3).trim(); }
      continue;
    }
    if (inCode) { code.push(line); continue; }
    if (!trimmed) { flushParagraph(); flushList(); continue; }
    const heading = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flushParagraph(); flushList();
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
  flushParagraph(); flushList();
  if (inCode) flushCode();
  return <div className="lesson-markdown">{blocks}</div>;
}
