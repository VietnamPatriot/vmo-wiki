# VMO 2027 · Thư viện Toán

A Vietnamese revision wiki for the eight parts of the LT-VMO-2027 book. It indexes chapters, sections, theorems, lemmas, methods, notes, and worked examples. **Luyện tập** includes the book’s worked examples and Vietnamese translations of Olympiad problems, with a subject filter.

## Run locally

Open `dist/index.html` in a browser. Search, diagrams, the PDF, both themes, and KaTeX are bundled and work offline. Use **Ctrl+K** or **/** to focus search. Search accepts Vietnamese with or without accents.

On a phone, tap the menu to browse chapters or the search icon to search from any page. Tap a figure to open it, then use **+** to enlarge it and drag to see the rest. Wide formulas and tables scroll within the article.

## Update the Olympiad problems

Edit the statements in `scripts/olympiad-problems.tex`. Each `% wiki:` comment identifies the wiki chapter or part where the problem appears. Run the command below to regenerate `dist/olympiad-problems.js` from the TeX and the bundled book index.

~~~sh
npm run olympiad
~~~

## VMO past papers

**Đề VMO** lists the 69 problems from the 20 sessions of VMO 2017–2026. The year is the ending year of the corresponding school year. Each problem points to the original Ministry paper so the Vietnamese wording, notation, and figures can be read exactly as issued. Opening the scans and published solutions requires internet access. The archive, navigation, and its inline LaTeX proofs also work offline.

The problem-to-paper and solution references live in `scripts/vmo-exams.mjs`. Selected short proofs live in `scripts/vmo-proofs.mjs`. Run `node scripts/build.mjs` after changing either file.

## Rebuild the book index

With Node.js 20 or newer, run this from the project directory:

```sh
node scripts/build.mjs
```

The script reads `../LT-VMO-2027/LT-VMO-2027` by default. Pass your LT-VMO-2027 directory as the first argument if it lives elsewhere. It follows the main `.tex` file’s eight data inputs, uses the `.toc` and `.aux` for numbering and PDF pages, and extracts the illustrations from the companion `.docx`. Commit the updated files in `dist/` along with any script changes.

## Regenerate the TikZ illustrations

The figures in `scripts/figures.mjs` are paired with source book labels or worked-example numbers. To compile them into bundled SVGs and refresh the index, run:

```sh
npm ci
npm run figures
node scripts/build.mjs
```

The build uses [Node-TikZJax](https://github.com/prinsss/node-tikzjax). The site loads the compiled assets locally.

## GitHub Pages

The workflow deploys `dist/` on pushes to `main`. For a new repository, select **GitHub Actions** under **Settings → Pages → Build and deployment**. All web assets use relative paths so the site works under the repository’s URL prefix.
