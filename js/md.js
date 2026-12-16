/* Apuntes: carga, división en temas, render de Markdown + fórmulas, subrayados. */
{
  const A = window.A;
  const T = {}; // sid -> {topics, res, raw, title}
  const KATEX = 'vendor/katex/';

  const slug = s => A.norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

  function parse(sid, raw) {
    const s = A.byId[sid];
    const lines = raw.split('\n');
    const secs = []; let cur = null;
    lines.forEach(l => {
      const m = /^## (.+)$/.exec(l);
      if (m) { cur = { h: m[1].trim(), lines: [] }; secs.push(cur); }
      else if (cur) cur.lines.push(l);
    });
    const topics = [], res = [];
    secs.forEach(sec => {
      const m = /^(?:Tema|Lección)\s+(\d+)\s*(\(cont\.\))?\s*[.·–:-]*\s*(.*)$/i.exec(sec.h);
      const body = sec.lines.join('\n');
      if (m) {
        const n = +m[1];
        let t = topics.find(x => x.n === n);
        if (t) { t.body += '\n\n## ' + sec.h + '\n' + body; t.parts.push(sec.h); }
        else topics.push(t = { id: 't' + n, n, sid, title: m[3].trim(), label: s.unit + ' ' + n, body, parts: [sec.h] });
      } else if (!/^Índice$/i.test(sec.h)) {
        res.push({ id: 'r-' + slug(sec.h), sid, title: sec.h.replace(/^0\.\s*/, ''), label: sec.h.replace(/^0\.\s*/, ''), body, res: true });
      }
    });
    topics.forEach(t => {
      t.full = t.label + ' · ' + t.title;
      t.chars = t.body.length;
      t.subs = (t.body.match(/^### .+$/gm) || []).map(x => x.slice(4).replace(/\*\*/g, ''));
    });
    res.forEach(r => { r.chars = r.body.length; r.subs = (r.body.match(/^### .+$/gm) || []).map(x => x.slice(4)); });
    const title = (/^# (.+)$/m.exec(raw) || [])[1] || s.name;
    T[sid] = { topics, res, raw, title };
  }

  async function loadAll(onProgress) {
    let done = 0;
    await Promise.all(A.SUBJ.map(async s => {
      try { const r = await fetch(s.notes); parse(s.id, await r.text()); }
      catch (e) { T[s.id] = { topics: [], res: [], raw: '', title: s.name, error: true }; }
      onProgress && onProgress(++done / A.SUBJ.length);
    }));
  }

  const topicsOf = sid => T[sid]?.topics || [];
  const resOf = sid => T[sid]?.res || [];
  const topic = (sid, tid) => topicsOf(sid).find(t => t.id === tid) || resOf(sid).find(t => t.id === tid) || null;
  const tLabel = (sid, tid) => { const t = topic(sid, tid); return t ? (t.res ? t.title : t.label + ' · ' + t.title) : ''; };

  /* Render */
  let mdReady = null;
  const ensureMd = () => mdReady || (mdReady = Promise.all([A.loadScript('vendor/marked.min.js'), A.loadScript('vendor/purify.min.js')]));
  let kReady = null;
  const ensureKatex = () => kReady || (kReady = (A.loadCss(KATEX + 'katex.min.css'), A.loadScript(KATEX + 'katex.min.js')).catch(() => null));

  async function render(el, md, opts = {}) {
    await ensureMd();
    const tex = [];
    const src = md.replace(/```latex\n([\s\S]*?)```/g, (_, t) => { tex.push(t.trim()); return `\n<div class="tex" data-i="${tex.length - 1}"></div>\n`; });
    let html = window.marked.parse(src, { gfm: true, breaks: false });
    html = window.DOMPurify.sanitize(html, { FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select', 'iframe'], FORBID_ATTR: ['style'] });
    el.innerHTML = html;
    el.classList.add('md');
    el.querySelectorAll('table').forEach(t => { const w = document.createElement('div'); w.className = 'tw'; t.replaceWith(w); w.appendChild(t); });
    el.querySelectorAll('a[href]').forEach(a => { const h = a.getAttribute('href'); if (h.startsWith('#')) a.removeAttribute('href'); else if (!/^https:\/\//.test(h)) a.removeAttribute('href'); else a.target = '_blank'; });
    el.querySelectorAll('h2,h3').forEach((h, i) => { h.id = (opts.idp || 'h') + '-' + i + '-' + slug(h.textContent).slice(0, 30); });
    const tx = el.querySelectorAll('.tex');
    if (tx.length) {
      tx.forEach(d => { d.textContent = tex[+d.dataset.i]; });
      const k = await ensureKatex();
      if (window.katex) tx.forEach(d => { try { window.katex.render(tex[+d.dataset.i], d, { displayMode: true, throwOnError: false }); } catch { } });
    }
    if (opts.marks) applyMarks(el, opts.marks);
    return el;
  }
  const sanitizeHtml = async html => { await ensureMd(); return window.DOMPurify.sanitize(html, { FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select', 'iframe', 'img'], FORBID_ATTR: ['style'] }); };

  /* Subrayados: anclados a un bloque (p, li, celda…) + desplazamiento dentro del bloque */
  const BLK = 'p,li,td,th,h2,h3,h4,blockquote';
  const blocks = el => [...el.querySelectorAll(BLK)].filter(b => !b.querySelector(BLK));
  const textNodes = b => { const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); const a = []; let n; while ((n = w.nextNode())) a.push(n); return a; };
  function selectionAnchor(el) {
    const sel = getSelection(); if (!sel.rangeCount || sel.isCollapsed) return null;
    const r = sel.getRangeAt(0);
    const sb = (r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentElement).closest(BLK);
    if (!sb || !el.contains(sb)) return null;
    const bl = blocks(el); let bi = bl.indexOf(sb);
    if (bi < 0) { bi = bl.findIndex(b => sb.contains(b)); if (bi < 0) return null; }
    const b = bl[bi];
    const pre = document.createRange(); pre.selectNodeContents(b); pre.setEnd(r.startContainer, r.startOffset);
    const start = pre.toString().length;
    let quote = r.toString();
    const full = b.textContent;
    if (!b.contains(r.endContainer)) quote = full.slice(start);
    quote = quote.slice(0, full.length - start);
    if (!quote.trim()) return null;
    return { blk: bi, start, end: start + quote.length, quote, rect: r.getBoundingClientRect() };
  }
  function applyMarks(el, marks) {
    el.querySelectorAll('mark.hl').forEach(m => m.replaceWith(...m.childNodes));
    el.normalize();
    const bl = blocks(el);
    marks.forEach(m => {
      let b = bl[m.blk];
      let s = m.start;
      if (!b || b.textContent.slice(m.start, m.end) !== m.quote) {
        b = bl.find(x => x.textContent.includes(m.quote)); if (!b) return;
        s = b.textContent.indexOf(m.quote);
      }
      const e = s + m.quote.length;
      let pos = 0;
      textNodes(b).forEach(n => {
        const a = pos, z = pos + n.length; pos = z;
        if (z <= s || a >= e) return;
        const from = Math.max(0, s - a), to = Math.min(n.length, e - a);
        let node = n;
        if (from > 0) node = node.splitText(from);
        if (to - from < node.length) node.splitText(to - from);
        const mk = document.createElement('mark');
        mk.className = 'hl c' + (m.color || 1); mk.dataset.id = m.id;
        if (m.note) mk.title = m.note;
        node.replaceWith(mk); mk.appendChild(node);
      });
    });
  }

  Object.assign(A, { T, loadAll, topicsOf, resOf, topic, tLabel, render, sanitizeHtml, selectionAnchor, applyMarks, ensureMd, slug });
}
