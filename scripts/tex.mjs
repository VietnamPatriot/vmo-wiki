export function stripComments(source) {
  return source.replace(/(?<!\\)%[^\r\n]*/g, '').replace(/\r\n?/g, '\n');
}

export function argument(source, offset, open = '{', close = '}') {
  while (/\s/.test(source[offset] ?? '')) offset++;
  if (source[offset] !== open) return ['', offset];
  let depth = 1;
  for (let i = offset + 1; i < source.length; i++) {
    if (source[i] === '\\' && /[{}\[\]\\]/.test(source[i + 1] ?? '')) {
      i++;
    } else if (source[i] === open) {
      depth++;
    } else if (source[i] === close && --depth === 0) {
      return [source.slice(offset + 1, i), i + 1];
    }
  }
  throw new Error(`Unclosed ${open} near ${source.slice(offset, offset + 100)}`);
}

export function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function removePdfAlternatives(value) {
  return value.replace(/\\texorpdfstring\b[\s\S]*/g, (suffix) => {
    const [tex, end] = argument(suffix, '\\texorpdfstring'.length);
    const [, next] = argument(suffix, end);
    return tex + removePdfAlternatives(suffix.slice(next));
  });
}

export function plain(value) {
  return removePdfAlternatives(value).replace(/\\(?:begin|end|label|ref|eqref)\{[^}]*\}/g, ' ')
    .replace(/\\(?:textbf|emph|textit|text|mathrm|mathbb|mathcal|mathbf)\b/g, '')
    .replace(/\\([&%$#_])/g, '$1').replace(/\\+([a-zA-Z]+)/g, ' $1 ')
    .replace(/[{}$~\\]/g, ' ').replace(/-{2,3}/g, '–').replace(/\s+/g, ' ').trim();
}

const token = /\$\$|\$|\\\[|\\\(|\\begin\{[^}]+\}|\\end\{[^}]+\}|\\[a-zA-Z]+\*?|\\[^\n]|\n\s*\n|[{}]|~+/g;
const mathEnvironments = new Set(['align*', 'gather*', 'align', 'gather', 'equation', 'equation*']);
const formatTags = { textbf: 'strong', emph: 'em', textit: 'em', texttt: 'code', underline: 'u', textsc: 'span' };
const spacingCommands = new Set(['small', 'footnotesize', 'scriptsize', 'normalsize', 'noindent', 'centering', 'hline', 'toprule', 'midrule', 'bottomrule', 'quad', 'qquad', 'relax', 'medskip', 'bigskip', 'smallskip', 'hfill']);

function math(tex, display = false) {
  const tag = display ? 'div' : 'span';
  const value = escapeHtml(tex.trim());
  return `<${tag} class="${display ? 'display-math' : 'inline-math'} math" data-tex="${value}">${value}</${tag}>`;
}

function indexOfDelimiter(source, delimiter, start) {
  let index = source.indexOf(delimiter, start);
  while (index >= 0 && source[index - 1] === '\\') index = source.indexOf(delimiter, index + delimiter.length);
  return index;
}

function table(source, context) {
  const rows = source.replace(/\\(?:hline|toprule|midrule|bottomrule)\b/g, '')
    .split(/\\\\(?:\[[^\]]*\])?/).map(row => row.trim()).filter(Boolean);
  return `<div class="table-scroll" role="region" aria-label="Bảng kiến thức" tabindex="0"><table>${rows.map((row, index) => {
    const tag = index === 0 ? 'th' : 'td';
    const scope = index === 0 ? ' scope="col"' : '';
    return `<tr>${row.split(/(?<!\\)&/).map(cell => `<${tag}${scope}>${renderTex(cell, context)}</${tag}>`).join('')}</tr>`;
  }).join('')}</table></div>`;
}

export function renderTex(source, context = {}) {
  source = removePdfAlternatives(source);
  const tokens = new RegExp(token);
  const listStack = [];
  let cursor = 0;
  let html = '';
  let match;
  while ((match = tokens.exec(source))) {
    const value = match[0];
    html += escapeHtml(source.slice(cursor, match.index).replace(/---/g, '—').replace(/--/g, '–'));
    cursor = tokens.lastIndex;

    if (['$', '$$', '\\[', '\\('].includes(value)) {
      const close = { '\\[': '\\]', '\\(': '\\)' }[value] ?? value;
      const end = indexOfDelimiter(source, close, cursor);
      if (end >= 0) {
        html += math(source.slice(cursor, end), value === '$$' || value === '\\[');
        cursor = end + close.length;
      } else {
        html += escapeHtml(value);
      }
    } else if (value.startsWith('\\begin{')) {
      const env = value.slice(7, -1);
      const close = `\\end{${env}}`;
      const end = source.indexOf(close, cursor);
      if (mathEnvironments.has(env) && end >= 0) {
        html += math(source.slice(match.index, end + close.length), true);
        cursor = end + close.length;
      } else if (env === 'tikzpicture' && end >= 0) {
        html += context.diagram?.(source.slice(cursor, end)) ?? '';
        cursor = end + close.length;
      } else if (env === 'tabular' && end >= 0) {
        const [, columnsEnd] = argument(source, cursor);
        html += table(source.slice(columnsEnd, end), context);
        cursor = end + close.length;
      } else if (env === 'itemize' || env === 'enumerate') {
        [, cursor] = argument(source, cursor, '[', ']');
        const tag = env === 'itemize' ? 'ul' : 'ol';
        listStack.push({ tag, itemOpen: false });
        html += `<${tag}>`;
      } else if (env === 'center') {
        html += '<div class="centered">';
      } else {
        html += escapeHtml(value);
      }
    } else if (value.startsWith('\\end{')) {
      const env = value.slice(5, -1);
      if (env === 'itemize' || env === 'enumerate') {
        const list = listStack.pop();
        if (list) html += `${list.itemOpen ? '</li>' : ''}</${list.tag}>`;
      } else {
        html += env === 'center' ? '</div>' : escapeHtml(value);
      }
    } else if (value === '\\item') {
      let label;
      [label, cursor] = argument(source, cursor, '[', ']');
      const list = listStack.at(-1);
      if (list) {
        html += `${list.itemOpen ? '</li>' : ''}<li>${label ? `${renderTex(label, context)} ` : ''}`;
        list.itemOpen = true;
      }
    } else if (value.startsWith('\\')) {
      const command = value.slice(1);
      if (formatTags[command] || ['ref', 'eqref', 'label', 'loigiai', 'vspace', 'hspace'].includes(command)) {
        let content;
        [content, cursor] = argument(source, cursor);
        if (formatTags[command]) {
          const tag = formatTags[command];
          html += `<${tag}>${renderTex(content, context)}</${tag}>`;
        } else if (command === 'loigiai') {
          html += `<details class="solution"><summary>Lời giải</summary><div>${renderTex(content, context)}</div></details>`;
        } else if (command === 'ref' || command === 'eqref') {
          const ref = context.references?.get(content);
          const text = ref?.number ?? content;
          const label = escapeHtml(command === 'eqref' ? `(${text})` : text);
          html += ref?.id ? `<a class="reference" href="#${ref.id}">${label}</a>` : label;
        }
      } else if (command === 'setlength' || command === 'renewcommand') {
        [, cursor] = argument(source, cursor);
        [, cursor] = argument(source, cursor);
      } else if (command === '\\' || command === 'newline' || command === 'linebreak' || command === 'par') {
        [, cursor] = argument(source, cursor, '[', ']');
        html += '<br>';
      } else if (/^[&%$#_{}]$/.test(command)) {
        html += escapeHtml(command);
      } else if (command === 'dots' || command === 'ldots') {
        html += '…';
      } else if (!spacingCommands.has(command) && !/^[,;!: ]$/.test(command)) {
        context.unknown?.add(command);
        html += escapeHtml(value);
      }
    } else if (value[0] === '\n') {
      if (source.slice(0, match.index).trim() && !/^\s*\\(?:end|item)/.test(source.slice(cursor))) html += '<br class="paragraph-break">';
    } else if (value[0] === '~') {
      html += '&nbsp;';
    }
    tokens.lastIndex = cursor;
  }
  return html + escapeHtml(source.slice(cursor).replace(/---/g, '—').replace(/--/g, '–'));
}
