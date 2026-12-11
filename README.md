# VMO 2027 · Thư viện Toán

A Vietnamese revision wiki for the eight parts of the LT-VMO-2027 book. It indexes chapters, sections, theorems, lemmas, methods, notes, and worked examples. The practice view lists the book’s worked examples with solutions collapsed.

## Run locally

Open `dist/index.html` in a browser. Search, diagrams, the PDF, both themes, and KaTeX are bundled and work offline. Use **Ctrl+K** or **/** to focus search. Search accepts Vietnamese with or without accents.

## Rebuild the book index

With Node.js 20 or newer, run this from the project directory:

```sh
node scripts/build.mjs
```

The script reads `../LT-VMO-2027/LT-VMO-2027` by default. Pass your LT-VMO-2027 directory as the first argument if it lives elsewhere. It follows the main `.tex` file’s eight data inputs, uses the `.toc` and `.aux` for numbering and PDF pages, and extracts the illustrations from the companion `.docx`. Commit the updated files in `dist/` along with any script changes.

## GitHub Pages

The workflow deploys `dist/` on pushes to `main`. For a new repository, select **GitHub Actions** under **Settings → Pages → Build and deployment**. All web assets use relative paths so the site works under the repository’s URL prefix.
