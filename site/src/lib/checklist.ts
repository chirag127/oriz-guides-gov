// Build-time checklist extraction: the list items under a heading that names a checklist or a
// document list. Nothing is invented; a post without such a list section gets no checklist.

function plain(markdown: string): string {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const HEADING = /^(#{2,3})\s+(.+?)\s*$/;
const WANTED = /checklist|documents (?:you )?need|documents needed|what you need/i;
const ITEM = /^(?:[-*]|\d+\.)\s+(.+)$/;

export function extractChecklist(body: string, limit = 12): string[] {
  const lines = body.replace(/```[\s\S]*?```/g, '').split(/\r?\n/);
  const items: string[] = [];
  for (let i = 0; i < lines.length; i += 1) {
    const heading = HEADING.exec(lines[i] ?? '');
    if (!heading?.[1] || !heading[2] || !WANTED.test(heading[2])) continue;
    const depth = heading[1].length;
    const found: string[] = [];
    for (let j = i + 1; j < lines.length; j += 1) {
      const line = (lines[j] ?? '').trim();
      const next = HEADING.exec(line);
      if (next?.[1] && next[1].length <= depth) break;
      const item = ITEM.exec(line);
      if (!item?.[1] || item[1].startsWith('<')) continue;
      const text = plain(item[1]);
      if (text.length >= 3 && text.length <= 220) found.push(text);
    }
    if (found.length > 0) {
      items.push(...found);
      break;
    }
  }
  return items.slice(0, limit);
}
