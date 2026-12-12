import { readFileSync, writeFileSync } from 'node:fs';
import { escapeHtml, plain, renderTex } from './tex.mjs';

const input = readFileSync(new URL('./olympiad-problems.tex', import.meta.url), 'utf8');
const corpus = readFileSync(new URL('../dist/corpus.js', import.meta.url), 'utf8');
const { parts, entries } = JSON.parse(corpus.trim().replace(/^window\.VMO = |;$/g, ''));
const topics = new Map([...parts, ...entries.filter(entry => entry.kind === 'chapter')].map(item => [item.id, item]));
const expectedParts = {
  'Đại số': ['p2', 'p3', 'p4', 'p5'],
  'Số học': ['p6'],
  'Tổ hợp': ['p7'],
  'Hình học': ['p8']
};
const contestNames = {
  'IMO Shortlist': 'Danh sách rút gọn IMO',
  'Vietnam TST': 'TST Việt Nam',
  'Taiwan TST': 'TST Đài Loan',
  'Korea MO': 'Olympiad Toán Hàn Quốc',
  'Japan MO': 'Olympiad Toán Nhật Bản',
  USAMO: 'USAMO'
};
const archives = new Map(Array.from(
  input.matchAll(/^\\item ([^:\r\n]+): \\url\{(https:\/\/[^}\s]+)\}/gm),
  ([, contest, url]) => [contest, url]
));
const problems = [];
const ids = new Set();
const sections = new Set();
const unknown = new Set();

for (const [, subject, expectedCount, list] of input.matchAll(/^\\section\*\{([^}\r\n]+) \((\d+)\)\}\s*\\begin\{enumerate\}([\s\S]*?)\\end\{enumerate\}/gm)) {
  if (!Object.hasOwn(expectedParts, subject) || sections.has(subject)) throw new Error('Unexpected subject ' + subject);
  sections.add(subject);
  const lines = list.trim().split(/\r?\n/).filter(line => line.trim());
  if (lines.length !== Number(expectedCount)) throw new Error('Wrong problem count for ' + subject);

  for (const line of lines) {
    const match = /^\\item \\textbf\{([^}]+)\}\. \\textit\{([^}]+)\}\.?\s+(.+?) % wiki: ([pc]\d+)$/.exec(line);
    if (!match) throw new Error('Malformed problem: ' + line);
    const [, originalTitle, techniques, statement, parent] = match;
    const topic = topics.get(parent);
    const part = topic?.part ?? topic?.id;
    if (!expectedParts[subject].includes(part)) throw new Error('Wrong topic for ' + originalTitle);

    const contest = originalTitle.startsWith('ISL ') ? 'IMO Shortlist' :
      originalTitle.startsWith('Korea Final MO ') ? 'Korea MO' : [...archives.keys()].find(name => originalTitle.startsWith(name + ' '));
    const source = archives.get(contest);
    if (!source) throw new Error('Missing source archive for ' + originalTitle);

    const id = 'olympiad/' + originalTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
    if (ids.has(id)) throw new Error('Duplicate problem ' + originalTitle);
    ids.add(id);
    const title = originalTitle.replace(/^[^\d]+/, contestNames[contest] + ' ')
      .replace(/(^Olympiad Toán Hàn Quốc \d+)(?= P)/, '$1 · Chung kết')
      .replace(' senior round 2', ' · Bảng cao cấp, vòng 2')
      .replace(' final', ' · Chung kết')
      .replace(/ R(\d+)/, ' · Vòng $1')
      .replace(/ Quiz (\d+)/, ', bài kiểm tra $1')
      .replace(/ Mock IMO D(\d+)/, ', thi thử IMO ngày $1')
      .replace(/ P(\d+)$/, ' · Bài $1')
      .replace('(iteration)', '(Phép lặp)')
      .replace('(exponential equation)', '(Phương trình mũ)')
      .replace('(game)', '(Trò chơi)')
      .replace('(circumcenter)', '(Tâm đường tròn ngoại tiếp)');
    const synopsis = plain(statement);
    const notation = subject === 'Hình học'
      ? 'Ký hiệu $(XYZ)$ là đường tròn ngoại tiếp tam giác $XYZ$. Giả sử các giao điểm và đường tròn được nêu đều xác định.'
      : /\[(?:\d+|\d*n)\]/.test(statement) ? 'Quy ước $[m]=\\{1,\\ldots,m\\}$.' : '';
    problems.push({
      id, title, originalTitle, heading: escapeHtml(title), kind: 'olympiad', label: 'Bài Olympic',
      parent, part, chapter: topic.chapter, children: [], source, techniques,
      body: renderTex(statement, { unknown }),
      notation: renderTex(notation, { unknown }),
      searchText: techniques + ' ' + synopsis,
      snippet: synopsis.length > 150 ? synopsis.slice(0, 150).replace(/\s+\S*$/, '') + '…' : synopsis
    });
  }
}

if (sections.size !== Object.keys(expectedParts).length) throw new Error('Missing subject section');
if (unknown.size) throw new Error('Unrecognized TeX commands: ' + [...unknown].join(', '));
const output = problems.map(problem => '  ' + JSON.stringify(problem)).join(',\n');
writeFileSync(new URL('../dist/olympiad-problems.js', import.meta.url), 'window.VMO_OLYMPIAD = [\n' + output + '\n];\n');
console.log('Indexed ' + problems.length + ' Olympiad problems.');
