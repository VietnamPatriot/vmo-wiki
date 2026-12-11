import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';
import { inflateRawSync } from 'node:zlib';
import { argument, escapeHtml, plain, renderTex, stripComments } from './tex.mjs';
import { figures as tikzFigures } from './figures.mjs';
import { assembleExams } from './vmo-exams.mjs';
import { proofs } from './vmo-proofs.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = resolve(process.argv[2] ?? join(root, '../LT-VMO-2027/LT-VMO-2027'));
const dist = join(root, 'dist');
const read = file => stripComments(readFileSync(join(source, file), 'utf8'));
const main = read('LT-VMO-2027.tex');
const toc = read('LT-VMO-2027.toc');
const aux = read('LT-VMO-2027.aux');

const labels = { tomtat: 'Tóm tắt', dinhly: 'Định lý', bode: 'Bổ đề', phuongphap: 'Phương pháp', luuy: 'Lưu ý', dangbai: 'Dạng bài', vd: 'Ví dụ', text: 'Ghi chú' };
const shortNames = ['Nền tảng THPT', 'Dãy số và Giải tích', 'Phương trình hàm', 'Đa thức', 'Bất đẳng thức', 'Số học', 'Tổ hợp', 'Hình học'];

const pageByAnchor = new Map();
for (const match of toc.matchAll(/\\contentsline\s*\{[^}]+\}/g)) {
  const [, titleEnd] = argument(toc, match.index + match[0].length);
  const [page, pageEnd] = argument(toc, titleEnd);
  const [anchor] = argument(toc, pageEnd);
  pageByAnchor.set(anchor, page);
}
const references = new Map();
for (const match of aux.matchAll(/\\newlabel\{([^}]+)\}\{/g)) {
  const [number, numberEnd] = argument(aux, match.index + match[0].length);
  const [page, pageEnd] = argument(aux, numberEnd);
  const [, titleEnd] = argument(aux, pageEnd);
  const [anchor] = argument(aux, titleEnd);
  references.set(match[1], { number, page, anchor });
}

// The companion DOCX embeds the book's TikZ figures in reading order.
// Read only the document XML and its linked PNG entries from the ZIP archive.
function extractFigures() {
  const zip = readFileSync(join(source, 'LT-VMO-2027.docx'));
  const directory = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (directory < 0) throw new Error('Invalid LT-VMO-2027.docx archive');
  const entries = new Map();
  let cursor = zip.readUInt32LE(directory + 16);
  for (let i = 0; i < zip.readUInt16LE(directory + 10); i++) {
    const length = zip.readUInt16LE(cursor + 28);
    const name = zip.toString('utf8', cursor + 46, cursor + 46 + length);
    entries.set(name, {
      method: zip.readUInt16LE(cursor + 10),
      size: zip.readUInt32LE(cursor + 20),
      local: zip.readUInt32LE(cursor + 42)
    });
    cursor += 46 + length + zip.readUInt16LE(cursor + 30) + zip.readUInt16LE(cursor + 32);
  }

  function entry(name) {
    const { method, size, local } = entries.get(name);
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
    const bytes = zip.subarray(start, start + size);
    if (method === 0) return bytes;
    if (method === 8) return inflateRawSync(bytes);
    throw new Error(`Unsupported ZIP compression method ${method}`);
  }

  const relations = new Map();
  for (const [record] of entry('word/_rels/document.xml.rels').toString().matchAll(/<Relationship\s[^>]+>/g)) {
    const id = /\bId="([^"]+)"/.exec(record)?.[1];
    const path = /\bTarget="(media\/[^"/]+\.png)"/.exec(record)?.[1];
    if (id && path) relations.set(id, `word/${path}`);
  }
  mkdirSync(join(dist, 'figures'), { recursive: true });
  return Array.from(entry('word/document.xml').toString().matchAll(/r:embed="([^"]+)"/g), ([, id], index) => {
    const name = `figures/figure-${index + 1}.png`;
    writeFileSync(join(dist, name), entry(relations.get(id)));
    return name;
  });
}

const figures = extractFigures();
const tikzByTarget = new Map(tikzFigures.map(figure => [figure.target, figure]));
const unknown = new Set();
const parts = [];
const entries = [];
const blocks = [];
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
let chapterNumber = 0;
let figureNumber = 0;

function addBody(section, body, counters) {
  const markers = /\\begin\{(tomtat|dinhly|bode|phuongphap|luuy|vd)\}|\\dangbai(?=\s*\{)/g;
  let cursor = 0;
  let problemType = '';
  let marker;
  function add(kind, title, tex, number = '', label = '') {
    if (kind === 'text' && !tex.trim()) return;
    const id = `${section.id}-m${section.children.length + 1}`;
    const ref = references.get(label);
    if (ref) ref.id = id;
    const page = ref?.page ?? section.page;
    const statement = tex.split(/\\loigiai\s*\{/)[0];
    const cleaned = plain(statement.replace(/\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g, ''));
    const snippet = cleaned.length > 220 ? cleaned.slice(0, 217).replace(/\s+\S*$/, '') + '…' : cleaned;
    const entry = {
      id, kind, label: labels[kind], title, number, page, parent: section.id,
      part: section.part, chapter: section.chapter, file: section.file, children: [], snippet,
      hasSolution: /\\loigiai\s*\{/.test(tex), searchText: plain(tex),
      anchor: ref?.anchor || section.anchor,
      exactSource: Boolean(ref?.anchor)
    };
    section.children.push(id);
    entries.push(entry);
    const figureKey = label || (kind === 'vd' ? `ex:${number}` : `${kind}:${chapterNumber}`);
    blocks.push({ entry, tex, figureKey });
  }
  while ((marker = markers.exec(body))) {
    add('text', '', body.slice(cursor, marker.index));
    const kind = marker[1] ?? 'dangbai';
    let offset = markers.lastIndex;
    let title = '';
    let label = '';
    let number = '';
    if (kind === 'dangbai') {
      [title, offset] = argument(body, offset);
      problemType = title;
      add(kind, title, '', String(++counters.dangbai));
      cursor = markers.lastIndex = offset;
      continue;
    }
    if (kind === 'dinhly' || kind === 'bode') {
      [title, offset] = argument(body, offset);
      [label, offset] = argument(body, offset);
      label = `${kind === 'dinhly' ? 'dl' : 'bd'}:${label}`;
      number = references.get(label)?.number ?? `${chapterNumber}.${++counters[kind]}`;
    } else if (kind === 'tomtat' || kind === 'phuongphap') {
      [title, offset] = argument(body, offset, '[', ']');
    } else if (kind === 'vd') {
      number = `${chapterNumber}.${++counters.vd}`;
      title = problemType;
    }
    const closing = `\\end{${kind}}`;
    const end = body.indexOf(closing, offset);
    if (end < 0) throw new Error(`Missing ${closing} in ${section.file}, ${section.number}`);
    add(kind, title, body.slice(offset, end), number, label);
    cursor = markers.lastIndex = end + closing.length;
  }
  add('text', '', body.slice(cursor));
}

for (const match of main.matchAll(/^\\part(?=\{)/gm)) {
  const [title, end] = argument(main, match.index + match[0].length);
  const input = /^\s*\\input\{([^}]+)\}/.exec(main.slice(end));
  if (!input) throw new Error(`No source file for ${title}`);
  const file = `${input[1]}.tex`;
  const content = read(file);
  const id = `p${parts.length + 1}`;
  const part = { id, title, short: shortNames[parts.length], number: roman[parts.length], children: [] };
  parts.push(part);
  const headings = Array.from(content.matchAll(/^\s*\\(chapter|section|subsection|subsubsection)(?=\{)/gm));
  const hierarchy = [];
  let chapter;
  let counters;
  for (const [index, heading] of headings.entries()) {
    const kind = heading[1];
    const level = ['chapter', 'section', 'subsection', 'subsubsection'].indexOf(kind);
    const [title, end] = argument(content, heading.index + heading[0].length);
    if (level === 0) {
      chapterNumber++;
      counters = { vd: 0, dinhly: 0, bode: 0, dangbai: 0 };
    }
    hierarchy.length = level;
    const parent = hierarchy.at(-1) ?? part;
    const number = level === 0 ? String(chapterNumber) : `${parent.number}.${parent.children.filter(child => /^s[\d-]+$/.test(child)).length + 1}`;
    const id = level === 0 ? `c${number}` : `s${number.replaceAll('.', '-')}`;
    const anchor = `${kind}.${number}`;
    const entry = {
      id, title, number, kind, label: level === 0 ? 'Chương' : 'Mục', page: pageByAnchor.get(anchor), anchor,
      part: part.id, chapter: level === 0 ? id : chapter.id, parent: parent.id, file, children: []
    };
    if (level === 0) chapter = entry;
    hierarchy.push(entry);
    entries.push(entry);
    parent.children.push(id);
    addBody(entry, content.slice(end, headings[index + 1]?.index ?? content.length), counters);
  }
}

function diagramHtml(path, description, caption = '') {
  return `<figure class="book-figure"><button type="button" class="figure-button" data-figure aria-label="Phóng to hình: ${escapeHtml(description)}"><img src="${path}" loading="lazy" alt="${escapeHtml(description)}"></button>${caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ''}</figure>`;
}

for (const { entry, tex, figureKey } of blocks) {
  entry.body = renderTex(tex, {
    references, unknown,
    diagram() {
      const path = figures[figureNumber++];
      if (!path) throw new Error('A TikZ figure has no matching DOCX image');
      return diagramHtml(path, plain(entry.title || entry.label));
    }
  });
  const figure = tikzByTarget.get(figureKey);
  if (figure) {
    const path = `figures/tikz/${figure.name}.svg`;
    if (!existsSync(join(dist, path))) throw new Error(`Run npm run figures to create ${path}`);
    const html = diagramHtml(path, figure.caption, figure.caption);
    const solution = '<details class="solution">';
    entry.hasTikz = true;
    entry.body = entry.kind === 'vd' && entry.body.includes(solution)
      ? entry.body.replace(solution, `${html}${solution}`)
      : `${html}${entry.body}`;
    tikzByTarget.delete(figureKey);
  }
}
if (tikzByTarget.size) throw new Error(`Unmatched TikZ targets: ${[...tikzByTarget.keys()].join(', ')}`);
if (figureNumber !== figures.length) throw new Error('The number of DOCX figures does not match the TeX sources');
if (entries.some(entry => !entry.page)) throw new Error('Missing table-of-contents page');

for (const item of [...parts, ...entries]) item.heading = renderTex(item.title, { references, unknown });
const titleWords = ['chapter', 'section', 'subsection', 'subsubsection'];
const stats = {
  chapters: chapterNumber,
  sections: entries.filter(item => titleWords.includes(item.kind) && item.kind !== 'chapter').length,
  theory: entries.filter(item => ['dinhly', 'bode'].includes(item.kind)).length,
  examples: entries.filter(item => item.kind === 'vd').length,
  problems: entries.filter(item => item.hasSolution).length
};

copyFileSync(join(source, 'LT-VMO-2027.pdf'), join(dist, 'LT-VMO-2027.pdf'));
writeFileSync(join(dist, 'corpus.js'), `window.VMO = ${JSON.stringify({ parts, entries, stats })};\n`);
writeFileSync(join(dist, 'vmo-exams.js'), `window.VMO_EXAMS = ${JSON.stringify(assembleExams(proofs, renderTex))};\n`);
console.log(`Indexed ${entries.length} entries in ${parts.length} parts, with ${figures.length} source figures and ${tikzFigures.length} new TikZ illustrations.`, stats);
if (unknown.size) console.log('Other TeX commands preserved:', [...unknown].join(', '));
