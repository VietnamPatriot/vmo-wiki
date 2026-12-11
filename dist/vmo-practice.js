(() => {
  'use strict';

  const exams = window.VMO_EXAMS;
  const total = exams.reduce((sum, exam) => sum + exam.days.reduce((count, day) => count + day.problems.length, 0), 0);
  const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const link = (href, label, className = '') => `<a${className ? ` class="${className}"` : ''} href="${escape(href)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;

  function heading(title, eyebrow) {
    return `<div class="page-intro"><div class="eyebrow">${eyebrow}</div><h1 class="page-title">${title}</h1></div>`;
  }

  function breadcrumbs(exam) {
    const parent = exam ? `<span aria-hidden="true">/</span><a href="#vmo/${exam.year}">VMO ${exam.year}</a>` : '';
    return `<nav class="breadcrumbs" aria-label="Vị trí"><a href="#home">Thư viện</a><span aria-hidden="true">/</span><a href="#vmo">Đề VMO</a>${parent}</nav>`;
  }

  function paperControls(exam, day, index) {
    return `<div class="paper-controls">
      ${link(day.paper, `Mở đề gốc · trang ${day.page}`, 'pdf-button')}
      <details class="paper-preview" data-paper="${escape(day.preview)}">
        <summary>Xem đề tại đây</summary>
        <div class="paper-frame" data-title="Đề gốc VMO ${exam.year}, ngày ${index + 1}"></div>
      </details>
    </div>`;
  }

  function archive() {
    return `<div class="exam-archive">
      <div class="page-intro"><div class="eyebrow">Kỳ thi học sinh giỏi quốc gia môn Toán</div><h1 class="page-title">Luyện đề VMO</h1>
      <p class="exam-intro">${exams.length} kỳ thi gần nhất · ${total} bài · 2017–2026</p></div>
      <div class="exam-grid">${exams.map(exam => {
        const count = exam.days.reduce((sum, day) => sum + day.problems.length, 0);
        return `<a class="topic-card exam-card" href="#vmo/${exam.year}"><span class="topic-index">NĂM HỌC ${exam.year - 1}–${exam.year}</span><strong>VMO ${exam.year}</strong><span class="topic-count">${count} bài · ${exam.days.length} ngày thi</span></a>`;
      }).join('')}</div>
    </div>`;
  }

  function yearPage(exam) {
    return `${breadcrumbs()}
      ${heading(`VMO ${exam.year}`, `Năm học ${exam.year - 1}–${exam.year}`)}
      <div class="exam-days">${exam.days.map((day, index) => `<section class="exam-day" aria-labelledby="day-${index}">
        <div class="exam-day-header"><h2 id="day-${index}">Ngày ${index + 1}</h2><span class="source-meta">${day.date} · 180 phút</span></div>
        ${paperControls(exam, day, index)}
        <nav class="problem-grid" aria-label="Bài toán ngày ${index + 1}">${day.problems.map(problem => `<a href="#vmo/${exam.year}/${problem.number}">Bài ${problem.number}</a>`).join('')}</nav>
      </section>`).join('')}</div>
      <p class="source-meta">${link(exam.source, 'Nguồn đề thi')}</p>`;
  }

  function problemPage(exam, day, dayIndex, problem) {
    const problems = exam.days.flatMap(session => session.problems);
    const prev = problems[problem.number - 2];
    const next = problems[problem.number];
    return `<article class="reader exam-problem">
      ${breadcrumbs(exam)}
      ${heading(`VMO ${exam.year} · Bài ${problem.number}`, `Ngày ${dayIndex + 1} · ${day.date}`)}
      <section class="reader-block" aria-labelledby="exam-statement"><h2 id="exam-statement">Đề bài</h2>
      <p class="exam-intro">Bài ${problem.number} nằm ở trang ${day.page} của tài liệu đề gốc.</p>
      ${paperControls(exam, day, dayIndex)}</section>
      <details class="solution exam-solution"${problem.proof ? '' : ` data-paper="${escape(problem.solutionPreview)}"`}>
        <summary>Xem lời giải</summary>
        ${problem.idea ? `<p class="exam-idea">${escape(problem.idea)}</p>` : ''}
        ${problem.proof ? `<div class="entry-body">${problem.proof}</div>` : ''}
        <p class="source-meta">${link(problem.solution, `${problem.proof ? 'Đối chiếu lời giải' : 'Mở lời giải'} · tr. ${problem.solutionPage} · ${problem.credit}`)}</p>
        ${problem.proof ? '' : `<div class="paper-frame" data-title="Lời giải VMO ${exam.year}, bài ${problem.number}"></div>`}
      </details>
      <nav class="exam-problem-nav" aria-label="Chuyển bài">
        ${prev ? `<a class="pdf-button" href="#vmo/${exam.year}/${prev.number}">Bài ${prev.number}</a>` : ''}
        <a class="pdf-button" href="#vmo/${exam.year}">Mục lục đề</a>
        ${next ? `<a class="pdf-button" href="#vmo/${exam.year}/${next.number}">Bài ${next.number}</a>` : ''}
      </nav>
    </article>`;
  }

  function getPage(id) {
    if (id === 'vmo') return { title: 'Luyện đề VMO', html: archive() };
    const [, year, number] = /^vmo\/(\d{4})(?:\/(\d+))?$/.exec(id) ?? [];
    const exam = exams.find(item => item.year === Number(year));
    if (!exam) return null;
    if (!number) return { title: `VMO ${year}`, html: yearPage(exam) };
    for (const [index, day] of exam.days.entries()) {
      const problem = day.problems.find(item => item.number === Number(number));
      if (problem) return { title: `VMO ${year} · Bài ${number}`, html: problemPage(exam, day, index, problem) };
    }
    return null;
  }

  function preview(event) {
    const details = event.target;
    if (!details.matches('details[data-paper]') || !details.open) return;
    const frame = details.querySelector('.paper-frame');
    if (frame.firstChild) return;
    const iframe = document.createElement('iframe');
    iframe.title = frame.dataset.title;
    iframe.referrerPolicy = 'no-referrer';
    iframe.src = details.dataset.paper;
    frame.append(iframe);
  }

  function find(query) {
    const match = /^(?:vmo\s*)?(20\d{2})(?:\s+(?:b[aà]i\s*)?(\d+))?$/i.exec(query.trim());
    if (!match) return null;
    const id = `vmo/${match[1]}${match[2] ? `/${match[2]}` : ''}`;
    const result = getPage(id);
    return result ? { href: `#${id}`, title: result.title } : null;
  }

  window.VMOPractice = { getPage, find, preview };
})();
