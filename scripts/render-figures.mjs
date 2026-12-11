import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import engine from 'node-tikzjax';
import { figures } from './figures.mjs';

const require = createRequire(import.meta.url);
const packageRoot = dirname(require.resolve('node-tikzjax/package.json'));
const out = fileURLToPath(new URL('../dist/figures/tikz/', import.meta.url));
mkdirSync(out, { recursive: true });

const options = { tikzLibraries: 'calc,angles,intersections' };
const styles = String.raw`
  line join=round, line cap=round,
  edge/.style={line width=.8pt}, guide/.style={black!62,line width=.55pt},
  dot/.style={circle,fill=black,minimum size=3.5pt,inner sep=0pt}
`;

function embedFonts(svg) {
  const families = new Set(Array.from(svg.matchAll(/\bfont-family="([a-z0-9]+)"/g), match => match[1]));
  if (!families.size) return svg;
  const css = Array.from(families, family => {
    const font = readFileSync(join(packageRoot, 'css', 'bakoma', 'ttf', `${family}.ttf`)).toString('base64');
    return `@font-face{font-family:${family};src:url(data:font/ttf;base64,${font}) format('truetype')}`;
  }).join('');
  return svg.replace(/^(<svg\b[^>]*>)/, `$1<defs><style>${css}</style></defs>`);
}

for (const { name, tikz } of figures) {
  const input = `\\begin{document}\n\\begin{tikzpicture}[${styles}]\n${tikz}\n\\end{tikzpicture}\n\\end{document}`;
  const svg = await engine.default(input, options);
  if (!svg.includes('<path') || !svg.includes('<text') || /<script|<foreignObject|https?:\/\/[^" ]+\.(?:ttf|woff2?)/i.test(svg)) {
    throw new Error(`Invalid TikZ output for ${name}`);
  }
  writeFileSync(join(out, `${name}.svg`), embedFonts(svg) + '\n');
  console.log(`Rendered ${name}`);
}
