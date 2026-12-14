(() => {
  'use strict';

  const { parts, entries, stats } = window.VMO;
  const practice = window.VMOPractice;
  const olympiad = window.VMO_OLYMPIAD;
  const items = new Map([...parts, ...entries, ...olympiad].map(item => [item.id, item]));
  const main = document.querySelector('main');
  const sidebar = document.querySelector('#sidebar');
  const themeButton = document.querySelector('#theme-button');
  const menuButton = document.querySelector('#menu-button');
  const sidebarOverlay = document.querySelector('#sidebar-overlay');
  const mobileLayout = matchMedia('(max-width: 760px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const pageTransition = document.querySelector('.page-transition');
  const figureViewer = document.querySelector('#figure-viewer');
  const figureStage = figureViewer.querySelector('.figure-stage');
  const figureZoom = document.querySelector('#figure-zoom');
  const sectionKinds = ['chapter', 'section', 'subsection', 'subsubsection'];
  const filters = {
    all: 'Tất cả', chapter: 'Chương', section: 'Mục', dinhly: 'Định lý', bode: 'Bổ đề',
    theory: 'Định lý và bổ đề', vd: 'Ví dụ', problem: 'Bài tập', olympiad: 'Bài Olympic', geometry: 'Hình học có hình', method: 'Phương pháp', notes: 'Ghi chú'
  };
  const isPractice = type => type === 'problem' || type === 'olympiad';
  const pageSize = 24;
  let resultsLimit = pageSize;
  let activeTransition;

  function escape(value) {
    return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }

  const fold = value => String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/đ/g, 'd').replace(/\s+/g, ' ').trim();
  const plainTitle = value => String(value ?? '').replace(/\\(?:mathbb|text|mathrm)\b/g, '').replace(/[$\\{}]/g, '');
  const label = item => item.label + (item.number ? ' ' + item.number : '');
  const searchIndex = [...entries, ...olympiad].filter(item => item.kind !== 'text').map(item => ({
    item,
    title: fold(`${(item.title ?? '').replaceAll(' · ', ' ')} ${item.originalTitle ?? ''} ${label(item)}${item.hasSolution || item.kind === 'olympiad' ? ' bài tập bài toán' : ''}`),
    context: fold(`${items.get(item.chapter)?.title ?? ''} ${items.get(item.part).title} ${item.file ?? ''}`),
    detail: fold(item.searchText)
  }));

  function searchHref(type = 'all', query = '', topic = '') {
    const params = new URLSearchParams();
    if (type !== 'all') params.set('type', type);
    if (query) params.set('q', query);
    if (isPractice(type) && topic) params.set('topic', topic);
    return params.size ? `#search?${params}` : '#search';
  }

  function currentRoute() {
    const [id = 'home', query = ''] = location.hash.slice(1).split('?');
    const params = new URLSearchParams(query);
    const requestedType = params.get('type');
    const type = Object.hasOwn(filters, requestedType) ? requestedType : 'all';
    const topic = params.get('topic');
    return { id: id || 'home', query: params.get('q') ?? '', type, topic: isPractice(type) && items.get(topic)?.short ? topic : '' };
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const dark = theme === 'dark';
    themeButton.firstElementChild.textContent = dark ? '☀' : '☾';
    themeButton.setAttribute('aria-label', dark ? 'Bật giao diện sáng' : 'Bật giao diện tối');
    drawHero();
  }

  function initialTheme() {
    let theme = document.documentElement.dataset.theme;
    if (!theme) {
      try { theme = localStorage.getItem('vmo-theme'); } catch {}
    }
    return theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }

  setTheme(initialTheme());
  themeButton.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('vmo-theme', theme); } catch { /* The current page still changes theme. */ }
    setTheme(theme);
  });

  function closeMenu() {
    sidebar.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Mở mục lục');
    sidebarOverlay.hidden = true;
    main.inert = false;
    document.body.classList.remove('menu-open');
  }

  menuButton.addEventListener('click', () => {
    if (sidebar.classList.contains('is-open')) {
      closeMenu();
    } else {
      sidebar.classList.add('is-open');
      menuButton.setAttribute('aria-expanded', 'true');
      menuButton.setAttribute('aria-label', 'Đóng mục lục');
      sidebarOverlay.hidden = false;
      main.inert = true;
      document.body.classList.add('menu-open');
      (sidebar.querySelector('[aria-current]') || sidebar.querySelector('a'))?.focus();
    }
  });
  sidebarOverlay.addEventListener('click', () => {
    closeMenu();
    menuButton.focus();
  });
  mobileLayout.addEventListener('change', closeMenu);

  function setFigureZoom(zoomed) {
    figureStage.classList.toggle('zoomed', zoomed);
    figureZoom.setAttribute('aria-pressed', String(zoomed));
    figureZoom.setAttribute('aria-label', zoomed ? 'Thu nhỏ' : 'Phóng to');
    figureZoom.textContent = zoomed ? '−' : '+';
    figureStage.scrollTo(0, 0);
  }

  figureZoom.addEventListener('click', () => setFigureZoom(!figureStage.classList.contains('zoomed')));
  figureViewer.addEventListener('click', event => {
    if (event.target === figureViewer) figureViewer.close();
  });

  function drawHero() {
    const canvas = document.querySelector('.hero-graphic');
    if (!canvas || !canvas.clientWidth) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const context = canvas.getContext('2d');
    context.scale(ratio, ratio);
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue('--ink').trim();
    const gray = css.getPropertyValue('--strong-line').trim();
    const cx = width * .52;
    const cy = height * .49;
    const radius = Math.min(width * .3, height * .3);
    const theta = Math.PI * .24;
    const x = cx + radius * Math.cos(theta);
    const y = cy - radius * Math.sin(theta);

    function line(x1, y1, x2, y2) {
      context.beginPath();
      context.moveTo(x1, y1);
      context.lineTo(x2, y2);
      context.stroke();
    }

    context.strokeStyle = css.getPropertyValue('--line').trim();
    context.lineWidth = 0.7;
    for (let dx = cx % 19; dx < width; dx += 19) line(dx, 0, dx, height);
    for (let dy = cy % 19; dy < height; dy += 19) line(0, dy, width, dy);
    context.strokeStyle = gray;
    context.lineWidth = 1;
    line(cx - radius * 1.36, cy, cx + radius * 1.38, cy);
    line(cx, cy - radius * 1.38, cx, cy + radius * 1.32);

    context.strokeStyle = ink;
    context.lineWidth = 1.7;
    context.beginPath();
    context.arc(cx, cy, radius, 0, 2 * Math.PI);
    context.stroke();
    context.fillStyle = ink;
    context.globalAlpha = .1;
    context.beginPath();
    context.moveTo(cx, cy);
    context.lineTo(x, y);
    context.lineTo(x, cy);
    context.closePath();
    context.fill();
    context.globalAlpha = 1;
    line(cx, cy, x, y);
    context.setLineDash([4, 4]);
    context.lineWidth = 1;
    line(x, y, x, cy);
    line(cx, y, x, y);
    context.setLineDash([]);
    context.beginPath();
    context.arc(cx, cy, radius * .24, -theta, 0);
    context.stroke();
    context.beginPath();
    context.arc(x, y, 3.5, 0, 2 * Math.PI);
    context.fill();
    context.font = 'italic 15px Georgia';
    context.fillText('θ', cx + radius * .31, cy - 4);
    context.fillText('x', cx + radius * 1.23, cy + 16);
    context.fillText('y', cx - 15, cy - radius * 1.22);
    context.fillText('O', cx - 17, cy + 17);
    context.fillText('M', x + 7, y - 5);
    context.font = '12px Consolas, monospace';
    context.textAlign = 'center';
    context.fillText('x² + y² = 1', cx, cy + radius * 1.54);
  }

  function fitInlineMath(root = main) {
    for (const element of root.querySelectorAll('.inline-math')) {
      if (!element.clientWidth) continue;
      let scrollable = false;
      if (element.scrollWidth > element.clientWidth + 1) {
        // A glyph can extend past its box even when the formula fits.
        const right = element.getBoundingClientRect().right - element.scrollLeft;
        scrollable = Array.from(element.querySelectorAll('.katex-html > .katex-base'))
          .some(base => base.getBoundingClientRect().right > right + 1);
      }
      element.classList.toggle('scrollable-math', scrollable);
      if (scrollable) element.tabIndex = 0;
      else element.removeAttribute('tabindex');
    }
  }

  addEventListener('resize', () => {
    drawHero();
    fitInlineMath();
  });
  document.fonts.addEventListener('loadingdone', () => fitInlineMath());

  function renderMath(root) {
    if (!window.katex) return;
    for (const element of root.querySelectorAll('[data-tex]')) {
      window.katex.render(element.dataset.tex, element, {
        displayMode: element.classList.contains('display-math'),
        throwOnError: false,
        strict: false,
        macros: {
          '\\hoac': '\\left[\\begin{aligned}#1\\end{aligned}\\right.',
          '\\heva': '\\left\\{\\begin{aligned}#1\\end{aligned}\\right.',
          '\\wideparen': '\\overparen'
        }
      });
      element.removeAttribute('data-tex');
    }
    fitInlineMath(root);
  }

  function searchForm(query = '', type = 'all') {
    return `<form class="search-form" role="search" data-type="${type}">
      <span class="search-symbol" aria-hidden="true"></span>
      <input type="search" name="q" id="search-input" aria-label="Tìm trong tài liệu" enterkeyhint="search" autocomplete="off" value="${escape(query)}" placeholder="Tìm trong tài liệu…">
      <kbd aria-hidden="true">Ctrl K</kbd><button class="search-button" type="submit">Tìm kiếm</button>
    </form>`;
  }

  function footer() {
    return '<footer class="site-footer">Nguồn nội dung <a href="LT-VMO-2027.pdf" target="_blank" rel="noopener">LT-VMO-2027</a></footer>';
  }

  function sidebarHtml(route, item) {
    const activePart = item?.part ?? item?.id;
    sidebar.innerHTML = `
      <p class="side-label">Thư viện</p>
      <nav aria-label="Thư viện"><a href="#home"${route.id === 'home' ? ' aria-current="page"' : ''}><span class="side-num" aria-hidden="true">◫</span>Tổng quan</a></nav>
      <p class="side-label">Chuyên đề</p>
      <nav aria-label="Chuyên đề">${parts.map(part => `<a href="#${part.id}"${part.id === activePart ? ' aria-current="location"' : ''}><span class="side-num">${part.number}</span>${escape(part.short)}</a>`).join('')}</nav>
      <hr class="side-divider">
      <a class="source-link" href="#vmo"${route.id === 'vmo' || route.id.startsWith('vmo/') ? ' aria-current="location"' : ''}><span class="side-num" aria-hidden="true">VMO</span>Đề thi VMO</a>
      <a class="source-link" href="#search?type=problem"${route.id === 'search' && isPractice(route.type) ? ' aria-current="page"' : ''}><span class="side-num" aria-hidden="true">≡</span>Luyện tập</a>
      <a class="source-link" href="LT-VMO-2027.pdf" target="_blank" rel="noopener"><span class="side-num" aria-hidden="true">PDF</span>Tài liệu gốc</a>`;
  }

  function renderHome() {
    const suggestions = ['Lagrange', 'Cauchy', 'IMO 2001', 'Hệ thức lượng'];
    return `<section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">Thư viện Toán Olympic</p>
        <h1 id="hero-title">Ôn luyện Toán <span>VMO 2027</span></h1>
        <p>Tra cứu lý thuyết, định lý và bài toán có lời giải từ tài liệu LT-VMO-2027.</p>
        ${searchForm()}
        <div class="suggestions"><span>Tìm nhanh</span>${suggestions.map(suggestion => `<a href="${searchHref('all', suggestion)}">${escape(suggestion)}</a>`).join('')}</div>
      </div>
      <canvas class="hero-graphic" aria-hidden="true"></canvas>
    </section>
    <section aria-labelledby="topics-title">
      <div class="section-heading"><h2 id="topics-title">Khám phá chuyên đề</h2><span>${parts.length} phần · ${stats.chapters} chương</span></div>
      <div class="topic-grid">${parts.map(part => `<a class="topic-card" href="#${part.id}"><span class="topic-index">Phần ${part.number}</span><strong>${escape(part.short)}</strong><span class="topic-count">${part.children.length} chương</span></a>`).join('')}</div>
    </section>
    <nav class="quick-links" aria-label="Tra cứu theo loại nội dung">
      <a href="${searchHref('section')}"><strong>Mục lục kiến thức</strong><span>${stats.sections} mục và tiểu mục</span></a>
      <a href="${searchHref('theory')}"><strong>Định lý và bổ đề</strong><span>${stats.theory} định lý và bổ đề trong sách</span></a>
      <a href="${searchHref('problem')}"><strong>Luyện tập</strong><span>${stats.problems + olympiad.length} bài toán để tự luyện</span></a>
    </nav>${footer()}`;
  }

  function breadcrumbs(item) {
    const links = [];
    let parent = items.get(item.parent);
    while (parent) {
      links.unshift(`<a href="#${parent.id}">${escape(parent.short ?? (sectionKinds.includes(parent.kind) ? label(parent) : plainTitle(parent.title)))}</a>`);
      parent = items.get(parent.parent);
    }
    links.unshift('<a href="#home">Thư viện</a>');
    return `<nav class="breadcrumbs" aria-label="Vị trí">${links.join('<span aria-hidden="true">/</span>')}</nav>`;
  }

  function directory(entries) {
    return `<div class="directory">${entries.map(item => `<a class="directory-row" href="#${item.id}"><span class="directory-label">${escape(label(item))}</span><strong>${item.heading || escape(item.label)}</strong></a>`).join('')}</div>`;
  }

  function pdfLink(item) {
    const location = `#nameddest=${encodeURIComponent(item.anchor)}`;
    const source = item.exactSource === false ? 'mục gốc' : `trang ${item.page}`;
    return `<p class="source-meta"><a href="LT-VMO-2027.pdf${location}" target="_blank" rel="noopener">LT-VMO-2027 · ${source}</a></p>`;
  }

  function renderPart(part) {
    return `${breadcrumbs(part)}
      <section class="page-intro"><p class="eyebrow">Phần ${part.number} · ${part.children.length} chương</p><h1 class="page-title">${part.heading}</h1>
      <div class="topic-actions"><a class="pdf-button" href="${searchHref('problem', '', part.id)}">Luyện tập chuyên đề</a>
      ${part.id === 'p8' ? `<a class="pdf-button" href="${searchHref('geometry')}">Xem các cấu hình có hình TikZ</a>` : ''}</div></section>
      ${directory(part.children.map(id => items.get(id)))}${footer()}`;
  }

  function renderEntry(item) {
    const children = item.children.map(id => items.get(id));
    const headings = children.filter(child => sectionKinds.includes(child.kind));
    const blocks = children.filter(child => !sectionKinds.includes(child.kind));
    const isStructure = sectionKinds.includes(item.kind);
    const related = item.kind === 'chapter' ? olympiad.filter(problem => problem.parent === item.id) : [];
    return `<article class="reader">
      ${breadcrumbs(item)}
      <div class="page-intro"><p class="eyebrow">${escape(label(item))}</p><h1 class="page-title">${item.heading || escape(label(item))}</h1>${pdfLink(item)}</div>
      ${headings.length ? `<section aria-label="Mục lục">${directory(headings)}</section>` : ''}
      ${isStructure ? blocks.map(block => block.kind === 'text' ? `<div class="entry-body">${block.body}</div>` : `
        <section class="reader-block ${block.kind}" aria-labelledby="${block.id}">
          <div class="eyebrow">${escape(label(block))}</div>
          <h2 id="${block.id}"><a href="#${block.id}">${block.heading || escape(block.label)}</a></h2>
          ${block.body ? `<div class="entry-body">${block.body}</div>` : ''}
        </section>`).join('') : (item.body ? `<div class="entry-body reader-block">${item.body}</div>` : `<p class="source-meta"><a href="#${item.parent}">Xem ví dụ trong mục này</a></p>`)}
      ${related.length ? `<section aria-labelledby="related-problems"><div class="section-heading"><h2 id="related-problems">Bài tập Olympic</h2></div>${directory(related)}</section>` : ''}
    </article>${footer()}`;
  }

  function renderOlympiad(item) {
    return `<article class="reader">
      ${breadcrumbs(item)}
      <div class="page-intro"><p class="eyebrow">${item.label} · ${escape(items.get(item.part).short)}</p><h1 class="page-title">${item.heading}</h1>
      <p class="source-meta"><a href="${escape(item.source)}" target="_blank" rel="noopener">Kho đề gốc</a></p></div>
      <section class="reader-block" aria-labelledby="olympiad-statement"><h2 id="olympiad-statement">Đề bài</h2>
      <div class="entry-body">${item.body}${item.notation ? `<p class="source-meta">${item.notation}</p>` : ''}</div>
      <details class="solution"><summary>Gợi ý phương pháp</summary><div>${escape(item.techniques)}</div></details></section>
      <a class="pdf-button" href="${searchHref('olympiad', '', item.part)}">Xem thêm bài Olympic cùng chuyên đề</a>
    </article>`;
  }

  function filterMatch(item, type) {
    if (type === 'all') return true;
    if (type === 'problem') return item.hasSolution || item.kind === 'olympiad';
    if (type === 'geometry') return item.part === 'p8' && item.hasTikz;
    if (type === 'theory') return ['dinhly', 'bode'].includes(item.kind);
    if (type === 'section') return sectionKinds.includes(item.kind) && item.kind !== 'chapter';
    if (type === 'method') return ['phuongphap', 'dangbai'].includes(item.kind);
    if (type === 'notes') return ['tomtat', 'luuy'].includes(item.kind);
    return item.kind === type;
  }

  function findEntries({ type, query, topic }) {
    const normalized = fold(query);
    const words = normalized.split(' ').filter(Boolean);
    const matches = [];
    for (const { item, title, context, detail } of searchIndex) {
      if (!filterMatch(item, type) || (topic && item.part !== topic)) continue;
      let score = normalized && title.includes(normalized) ? 8 : 0;
      for (const word of words) {
        if (title.includes(word)) score += 5;
        else if (context.includes(word)) score += 2;
        else if (detail.includes(word)) score += 1;
        else { score = -1; break; }
      }
      if (score >= 0) matches.push({ item, score });
    }
    return matches.sort((a, b) => b.score - a.score).map(match => match.item);
  }

  function updateResults(route) {
    const found = findEntries(route);
    const results = main.querySelector('.results');
    const status = main.querySelector('.results-count');
    const exam = route.topic || route.type === 'olympiad' ? null : practice.find(route.query);
    main.querySelector('.exam-search-result').innerHTML = exam ? `<a class="result" href="${exam.href}"><span class="meta">Đề thi VMO</span><strong>${escape(exam.title)}</strong></a>` : '';
    status.textContent = `${(found.length + Number(Boolean(exam))).toLocaleString('vi')} kết quả${route.query ? ` cho “${route.query.trim()}”` : ''}`;
    results.innerHTML = found.length ? found.slice(0, resultsLimit).map(item => `
      <a class="result" href="#${item.id}">
        <span class="meta">${escape(route.type === 'problem' && item.hasSolution ? 'Bài tập · ' + label(item) : label(item))} · ${escape(items.get(item.part).short)}${item.page && item.exactSource !== false ? ` · tr. ${item.page}` : ''}</span>
        <strong>${item.heading || escape(label(item))}</strong>
        ${item.snippet ? `<p>${escape(item.snippet)}</p>` : ''}
      </a>`).join('') : exam ? '' : '<p class="empty">Không tìm thấy nội dung phù hợp. Thử từ khóa ngắn hơn hoặc chọn bộ lọc khác.</p>';
    const more = main.querySelector('.load-more');
    more.hidden = found.length <= resultsLimit;
    renderMath(results);
  }

  function renderSearch(route) {
    const practice = isPractice(route.type);
    const title = practice ? 'Luyện tập' : route.type === 'geometry' ? 'Cấu hình hình học' : 'Tra cứu tài liệu';
    return `<section class="search-page">
      <div class="page-intro"><p class="eyebrow">Thư viện VMO 2027</p><h1 class="page-title">${title}</h1>${route.type === 'problem' ? '<p class="source-meta">Ví dụ có lời giải trong sách và bài tập Olympic.</p>' : ''}</div>
      ${searchForm(route.query, route.type)}
      <div class="filter-bar" role="group" aria-label="Loại nội dung">${Object.entries(filters).map(([key, name]) => `<button type="button" data-filter="${key}" aria-pressed="${key === route.type}">${name}</button>`).join('')}</div>
      <div class="search-selects">
      <label class="search-select type-filter" for="search-type">Loại nội dung
        <select id="search-type">${Object.entries(filters).map(([key, name]) => `<option value="${key}"${key === route.type ? ' selected' : ''}>${name}</option>`).join('')}</select>
      </label>
      ${practice ? `<label class="search-select" for="practice-topic">Chuyên đề
        <select id="practice-topic"><option value="">Tất cả chuyên đề</option>${parts.map(part => `<option value="${part.id}"${part.id === route.topic ? ' selected' : ''}>${escape(part.short)}</option>`).join('')}</select>
      </label>` : ''}
      </div>
      <p class="results-count" role="status"></p><div class="exam-search-result"></div><div class="results"></div>
      <button type="button" class="pdf-button load-more" hidden>Xem thêm kết quả</button>
    </section>${footer()}`;
  }

  function render({ focus = false } = {}) {
    const route = currentRoute();
    const item = items.get(route.id);
    const examPage = practice.getPage(route.id);
    resultsLimit = pageSize;
    closeMenu();
    sidebarHtml(route, item ?? items.get(route.topic));
    for (const link of document.querySelectorAll('[data-nav]')) {
      const section = examPage ? 'vmo' : (item?.kind === 'olympiad' || (route.id === 'search' && isPractice(route.type))) ? 'problem' : 'home';
      if (link.dataset.nav === section) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    if (examPage) main.innerHTML = examPage.html;
    else if (route.id === 'home' || route.id === 'main-content') main.innerHTML = renderHome();
    else if (route.id === 'search') {
      main.innerHTML = renderSearch(route);
      updateResults(route);
    } else if (item?.kind === 'olympiad') main.innerHTML = renderOlympiad(item);
    else if (item) main.innerHTML = item.short ? renderPart(item) : renderEntry(item);
    else main.innerHTML = `<h1 class="page-title">Không tìm thấy mục</h1><p><a class="pdf-button" href="#home">Về thư viện</a></p>`;
    renderMath(main);
    drawHero();
    document.title = `${examPage?.title ?? (item ? plainTitle(item.title || label(item)) : route.id === 'search' ? main.querySelector('h1').textContent : 'Thư viện Toán')} · VMO 2027`;
    if (focus) {
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  function navigate(hash) {
    if (location.hash === hash) render({ focus: true });
    else location.hash = hash;
  }

  function renderNavigation() {
    activeTransition?.cancel();
    if (pageTransition && !reducedMotion.matches && !document.documentElement.classList.contains('is-loading')) {
      activeTransition = pageTransition.animate(
        [{ opacity: 1 }, { opacity: 1, offset: .28 }, { opacity: 0 }],
        { duration: 180, easing: 'ease-out' }
      );
    }
    render({ focus: true });
  }

  main.addEventListener('submit', event => {
    if (!event.target.matches('.search-form')) return;
    event.preventDefault();
    navigate(searchHref(event.target.dataset.type, new FormData(event.target).get('q').trim(), currentRoute().topic));
  });

  function changeSearchFilter(type, topic, focusSelector) {
    const href = searchHref(type, main.querySelector('#search-input').value.trim(), topic);
    if (location.hash === href) return;
    history.pushState(null, '', href);
    render();
    main.querySelector(focusSelector)?.focus();
  }

  main.addEventListener('change', event => {
    const { id, value } = event.target;
    const route = currentRoute();
    if (id === 'search-type') changeSearchFilter(value, route.topic, '#search-type');
    if (id === 'practice-topic') changeSearchFilter(route.type, value, '#practice-topic');
  });

  main.addEventListener('toggle', event => {
    practice.preview(event);
    if (event.target.open) fitInlineMath(event.target);
  }, true);

  main.addEventListener('click', event => {
    const figureButton = event.target.closest('[data-figure]');
    if (figureButton) {
      const source = figureButton.querySelector('img');
      const image = figureStage.querySelector('img');
      const caption = figureViewer.querySelector('#figure-caption');
      image.src = source.src;
      image.alt = source.alt;
      caption.textContent = figureButton.nextElementSibling?.textContent ?? '';
      caption.hidden = !caption.textContent;
      setFigureZoom(false);
      figureViewer.showModal();
    }
    const filter = event.target.closest('[data-filter]');
    if (filter) {
      const { filter: type } = filter.dataset;
      changeSearchFilter(type, currentRoute().topic, `[data-filter="${type}"]`);
    }
    const more = event.target.closest('.load-more');
    if (more) {
      const firstNew = resultsLimit;
      resultsLimit += pageSize;
      updateResults(currentRoute());
      main.querySelectorAll('.results .result')[firstNew]?.focus();
    }
  });

  sidebar.addEventListener('click', event => {
    if (event.target.closest('a') && sidebar.classList.contains('is-open')) {
      closeMenu();
      menuButton.focus();
    }
  });
  document.querySelector('.skip-link').addEventListener('click', event => {
    event.preventDefault();
    main.focus();
  });

  function focusSearch() {
    if (figureViewer.open) return;
    closeMenu();
    const input = document.querySelector('#search-input');
    if (input) input.focus();
    else {
      // Keep the input focus within the original tap so phone keyboards open.
      history.pushState(null, '', '#search');
      renderNavigation();
      document.querySelector('#search-input').focus();
    }
  }

  document.querySelector('#mobile-search-button').addEventListener('click', focusSearch);

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sidebar.classList.contains('is-open')) {
      closeMenu();
      menuButton.focus();
    }
    const shortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
    const slash = event.key === '/' && !event.target.closest('input, textarea, [contenteditable]');
    if (!shortcut && !slash) return;
    event.preventDefault();
    focusSearch();
  });

  addEventListener('hashchange', renderNavigation);
  render();
  const finishLoading = () => document.documentElement.classList.remove('is-loading');
  if (reducedMotion.matches) finishLoading();
  else requestAnimationFrame(() => requestAnimationFrame(finishLoading));
})();
