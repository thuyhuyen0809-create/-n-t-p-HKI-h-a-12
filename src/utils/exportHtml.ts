import { CHAPTERS, LESSON_NOTES } from '../data/curriculum';
import { CHAPTER_MINDMAPS, MindmapNode, mindmapNodeToText } from '../data/mindmaps';
import { ChapterId } from '../types/chemistry';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderMindmapHtml(node: MindmapNode, depth = 0): string {
  const children = node.children ?? [];
  const labelHtml = escapeHtml(node.label);

  if (children.length === 0) {
    return `<li class="mm-leaf">${labelHtml}</li>`;
  }

  const childrenHtml = children.map((child) => renderMindmapHtml(child, depth + 1)).join('');
  if (depth === 0) {
    return `
      <div class="mm-root-box">
        <div class="mm-root-title">${labelHtml}</div>
        <ul class="mm-list mm-depth-1">${childrenHtml}</ul>
      </div>
    `;
  }

  return `
    <li class="mm-branch">
      <details open>
        <summary class="mm-summary mm-depth-${depth}">${labelHtml}</summary>
        <ul class="mm-list">${childrenHtml}</ul>
      </details>
    </li>
  `;
}

export function buildStandaloneHtml(chapterFilter: ChapterId | 'all' = 'all'): string {
  const targetMindmaps =
    chapterFilter === 'all'
      ? CHAPTER_MINDMAPS
      : CHAPTER_MINDMAPS.filter((m) => m.chapterId === chapterFilter);

  const targetLessons =
    chapterFilter === 'all'
      ? LESSON_NOTES
      : LESSON_NOTES.filter((l) => l.chapterId === chapterFilter);

  const scopeTitle =
    chapterFilter === 'all'
      ? 'Chương 1 đến Chương 4 và Bài 15'
      : CHAPTERS.find((c) => c.id === chapterFilter)?.title ?? 'Hóa học 12';

  const mindmapSectionsHtml = targetMindmaps
    .map((m) => {
      const asciiTree = escapeHtml(mindmapNodeToText(m.root));
      const treeHtml = renderMindmapHtml(m.root);
      return `
        <section class="card" id="mindmap-${escapeHtml(m.chapterId)}">
          <div class="card-head">
            <div>
              <p class="kicker">Sơ đồ tư duy văn bản</p>
              <h2>${escapeHtml(m.title)}</h2>
            </div>
          </div>
          ${treeHtml}
          <details class="ascii-toggle">
            <summary>Xem dạng cây văn bản thuần (ASCII)</summary>
            <pre class="ascii-tree">${asciiTree}</pre>
          </details>
        </section>
      `;
    })
    .join('\n');

  const lessonsHtml = targetLessons
    .map((lesson) => {
      const chapterMeta = CHAPTERS.find((c) => c.id === lesson.chapterId);
      const conceptsHtml = lesson.coreConcepts
        .map((c) => `<li>${escapeHtml(c)}</li>`)
        .join('');

      const formulasHtml =
        lesson.formulas && lesson.formulas.length > 0
          ? `
            <h3>Công thức &amp; Phân tử khối cần nhớ</h3>
            <div class="formula-grid">
              ${lesson.formulas
                .map(
                  (f) => `
                <div class="formula-box">
                  <div class="formula-top">
                    <strong>${escapeHtml(f.name)}</strong>
                    ${f.molarMass ? `<span class="mono">${escapeHtml(f.molarMass)}</span>` : ''}
                  </div>
                  <div class="mono formula-code">${escapeHtml(f.formula)}</div>
                  <div class="formula-note">${escapeHtml(f.note)}</div>
                </div>
              `
                )
                .join('')}
            </div>
          `
          : '';

      const reactionsHtml = lesson.keyReactions
        .map(
          (r) => `
          <div class="rxn-item">
            <div class="rxn-head">
              <strong>${escapeHtml(r.label)}</strong>
              ${r.condition ? `<span>Điều kiện: ${escapeHtml(r.condition)}</span>` : ''}
            </div>
            <div class="mono rxn-eq">${escapeHtml(r.equation)}</div>
            ${r.note ? `<div class="rxn-note">${escapeHtml(r.note)}</div>` : ''}
          </div>
        `
        )
        .join('');

      const tableHtml = lesson.comparisonTable
        ? `
          <h3>${escapeHtml(lesson.comparisonTable.title)}</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  ${lesson.comparisonTable.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${lesson.comparisonTable.rows
                  .map(
                    (row) => `
                  <tr>
                    <td><strong>${escapeHtml(row.criterion)}</strong></td>
                    ${row.values.map((v) => `<td>${escapeHtml(v)}</td>`).join('')}
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        `
        : '';

      const trapsHtml = lesson.examTraps
        .map((t) => `<li>${escapeHtml(t)}</li>`)
        .join('');

      return `
        <article class="card" id="lesson-${escapeHtml(lesson.id)}">
          <div class="card-head">
            <div>
              <p class="kicker">${escapeHtml(chapterMeta?.shortLabel ?? '')} · ${escapeHtml(lesson.lessonNumber)} · ~${lesson.durationMinutes} phút ôn</p>
              <h2>${escapeHtml(lesson.title)}</h2>
            </div>
          </div>

          <h3>Kiến thức cốt lõi</h3>
          <ul class="bullet-list">${conceptsHtml}</ul>

          ${formulasHtml}

          <h3>Phương trình hóa học tiêu biểu</h3>
          <div class="rxn-list">${reactionsHtml}</div>

          ${tableHtml}

          <div class="trap-box">
            <div class="trap-title">Lưu ý bẫy đề thi thường gặp</div>
            <ul class="bullet-list">${trapsHtml}</ul>
          </div>
        </article>
      `;
    })
    .join('\n');

  const tocLinks = targetMindmaps
    .map(
      (m) =>
        `<a href="#mindmap-${escapeHtml(m.chapterId)}">${escapeHtml(m.title)}</a>`
    )
    .join(' · ');

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Ôn tập Hóa học 12 · Học kì I (${escapeHtml(scopeTitle)})</title>
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --border: #e2e8f0;
      --text: #0f172a;
      --muted: #475569;
      --accent: #0369a1;
      --accent-soft: #f0f9ff;
      --amber-bg: #fffbeb;
      --amber-border: #fde68a;
      --amber-text: #78350f;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
    }
    .container {
      max-width: 1040px;
      margin: 0 auto;
      padding: 32px 20px 64px;
    }
    header.doc-header {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px 28px;
      margin-bottom: 24px;
    }
    .doc-kicker {
      font-size: 13px;
      font-weight: 600;
      color: var(--accent);
      margin: 0 0 6px;
    }
    h1 {
      font-size: 26px;
      line-height: 1.25;
      margin: 0 0 10px;
    }
    .doc-sub {
      margin: 0 0 14px;
      color: var(--muted);
      font-size: 15px;
    }
    .toc {
      padding-top: 12px;
      border-top: 1px solid var(--border);
      font-size: 13px;
      color: var(--muted);
    }
    .toc a {
      color: var(--accent);
      text-decoration: none;
      font-weight: 600;
    }
    .toc a:hover { text-decoration: underline; }
    .section-divider {
      font-size: 20px;
      margin: 36px 0 16px;
      padding-bottom: 8px;
      border-bottom: 2px solid var(--border);
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px 28px;
      margin-bottom: 20px;
    }
    .card-head {
      padding-bottom: 14px;
      margin-bottom: 16px;
      border-bottom: 1px solid var(--border);
    }
    .kicker {
      font-size: 12px;
      color: var(--muted);
      margin: 0 0 4px;
    }
    h2 {
      font-size: 20px;
      margin: 0;
    }
    h3 {
      font-size: 15px;
      margin: 20px 0 10px;
      color: var(--text);
    }
    .mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    .mm-root-title {
      font-weight: 700;
      font-size: 16px;
      margin-bottom: 8px;
    }
    .mm-list {
      list-style: none;
      margin: 0;
      padding-left: 20px;
      border-left: 1px solid var(--border);
    }
    .mm-branch { margin: 6px 0; }
    .mm-leaf {
      margin: 5px 0;
      font-size: 14px;
      color: #334155;
      position: relative;
    }
    .mm-leaf::before {
      content: "— ";
      color: #94a3b8;
    }
    .mm-summary {
      cursor: pointer;
      font-size: 14.5px;
      padding: 2px 0;
    }
    .mm-depth-1 { font-weight: 700; color: #0c4a6e; }
    .mm-depth-2 { font-weight: 600; color: #1e293b; }
    .ascii-toggle {
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px dashed var(--border);
      font-size: 13px;
    }
    .ascii-toggle summary {
      cursor: pointer;
      color: var(--accent);
      font-weight: 600;
    }
    .ascii-tree {
      margin-top: 10px;
      padding: 14px;
      background: #f8fafc;
      border: 1px solid var(--border);
      border-radius: 8px;
      font-size: 12.5px;
      overflow-x: auto;
      line-height: 1.55;
    }
    .bullet-list {
      margin: 0;
      padding-left: 20px;
      font-size: 14.5px;
      color: #334155;
    }
    .bullet-list li { margin-bottom: 6px; }
    .formula-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
      gap: 10px;
    }
    .formula-box {
      background: #f8fafc;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px 12px;
    }
    .formula-top {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 12.5px;
    }
    .formula-code {
      font-size: 13px;
      font-weight: 600;
      margin: 4px 0;
      color: #0c4a6e;
    }
    .formula-note {
      font-size: 12px;
      color: var(--muted);
    }
    .rxn-list {
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow: hidden;
    }
    .rxn-item {
      padding: 12px 14px;
      border-bottom: 1px solid var(--border);
    }
    .rxn-item:last-child { border-bottom: none; }
    .rxn-head {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      font-size: 13px;
      margin-bottom: 6px;
    }
    .rxn-head span { color: var(--muted); }
    .rxn-eq {
      background: #f8fafc;
      border: 1px solid var(--border);
      padding: 8px 10px;
      border-radius: 6px;
      font-size: 13px;
      color: #0c4a6e;
      overflow-x: auto;
    }
    .rxn-note {
      font-size: 12.5px;
      color: var(--muted);
      margin-top: 6px;
    }
    .table-wrap {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: 8px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13.5px;
      text-align: left;
    }
    th, td {
      padding: 10px 12px;
      border-bottom: 1px solid var(--border);
    }
    th {
      background: #f8fafc;
      font-weight: 600;
    }
    tr:last-child td { border-bottom: none; }
    .trap-box {
      margin-top: 18px;
      background: var(--amber-bg);
      border: 1px solid var(--amber-border);
      border-radius: 8px;
      padding: 14px 16px;
      color: var(--amber-text);
    }
    .trap-title {
      font-weight: 700;
      font-size: 13.5px;
      margin-bottom: 6px;
    }
    .trap-box .bullet-list { color: var(--amber-text); font-size: 13.5px; }
    @media print {
      body { background: #fff; }
      .card { break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="container">
    <header class="doc-header">
      <p class="doc-kicker">Hóa học 12 · Bộ sách Kết nối tri thức với cuộc sống · Học kì I</p>
      <h1>Tài liệu ôn tập &amp; Sơ đồ tư duy (${escapeHtml(scopeTitle)})</h1>
      <p class="doc-sub">
        Tài liệu HTML độc lập xem ngoại tuyến hoặc in trực tiếp ra PDF. Bao gồm sơ đồ tư duy văn bản,
        công thức trọng tâm, phương trình hóa học, bảng so sánh và lưu ý bẫy đề thi.
      </p>
      <div class="toc">Đi nhanh tới sơ đồ: ${tocLinks}</div>
    </header>

    <h2 class="section-divider">Phần I. Sơ đồ tư duy tóm tắt kiến thức</h2>
    ${mindmapSectionsHtml}

    <h2 class="section-divider">Phần II. Kiến thức chi tiết từng bài học</h2>
    ${lessonsHtml}
  </div>
</body>
</html>`;
}

export function downloadStandaloneHtml(chapterFilter: ChapterId | 'all' = 'all'): void {
  const html = buildStandaloneHtml(chapterFilter);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const suffix = chapterFilter === 'all' ? 'Chuong-1-4-Bai-15' : chapterFilter;
  a.href = url;
  a.download = `On-tap-Hoa-12-HK1-KNTT-${suffix}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
