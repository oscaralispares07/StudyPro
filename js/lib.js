/* Utilidades compartidas */
{
  const A = window.A;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const pad = n => String(n).padStart(2, '0');
  const dkey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const pdate = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (k, n) => { const d = pdate(k); d.setDate(d.getDate() + n); return dkey(d); };
  const diffDays = (a, b) => Math.round((pdate(b) - pdate(a)) / 864e5);
  const today = () => dkey();
  const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const DIAC = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  const fdate = (k, o = {}) => {
    const d = pdate(k);
    const s = (o.wd ? DIAC[d.getDay()] + ' ' : '') + d.getDate() + ' ' + (o.long ? MES[d.getMonth()] : MES[d.getMonth()].slice(0, 3));
    return o.year ? s + ' ' + d.getFullYear() : s;
  };
  const fmin = m => { m = Math.round(m); const h = Math.floor(m / 60), r = m % 60; return h ? h + ' h' + (r ? ' ' + r + ' min' : '') : r + ' min'; };
  const fh = m => (Math.round(m / 6) / 10).toLocaleString('es-ES') + ' h';
  const ago = ts => {
    const s = (Date.now() - ts) / 1000;
    if (s < 60) return 'ahora';
    if (s < 3600) return 'hace ' + Math.floor(s / 60) + ' min';
    if (s < 86400) return 'hace ' + Math.floor(s / 3600) + ' h';
    const d = Math.floor(s / 86400); return d === 1 ? 'ayer' : 'hace ' + d + ' días';
  };
  const fsize = b => b < 1024 ? b + ' B' : b < 1048576 ? Math.round(b / 1024) + ' KB' : (b / 1048576).toFixed(1).replace('.', ',') + ' MB';
  const debounce = (f, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => f(...a), ms); }; };
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  /* Iconos de trazo (24px, stroke 1.75) */
  const P = {
    home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    plan: 'M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 13h3M8 17h6',
    cal: 'M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
    check: 'M20 6 9 17l-5-5',
    task: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
    book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',
    study: 'M2 7l10-4 10 4-10 4zM6 9.5V15c0 1.7 2.7 3 6 3s6-1.3 6-3V9.5M22 7v6',
    folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
    file: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5',
    up: 'M12 16V4M7 9l5-5 5 5M4 20h16',
    down: 'M12 4v12M7 11l5 5 5-5M4 20h16',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
    plus: 'M12 5v14M5 12h14',
    x: 'M6 6l12 12M18 6 6 18',
    timer: 'M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 10v4l2 2M9 2h6',
    play: 'M7 4v16l13-8z',
    pause: 'M7 4h3v16H7zM14 4h3v16h-3z',
    cards: 'M4 7h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM6 4h14a2 2 0 0 1 2 2v9',
    quiz: 'M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z',
    pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
    star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z',
    alert: 'M12 9v4M12 17h.01M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
    target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    repeat: 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
    chart: 'M3 3v18h18M8 17V11M13 17V7M18 17v-4',
    spark: 'M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z',
    sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
    moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
    menu: 'M4 6h16M4 12h16M4 18h16',
    trash: 'M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14',
    edit: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z',
    move: 'M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20',
    eye: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    img: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21',
    slides: 'M2 4h20v12H2zM12 16v4M8 20h8',
    doc: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6',
    list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
    flag: 'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7',
    left: 'M15 18l-6-6 6-6',
    right: 'M9 18l6-6-6-6',
    hl: 'M9 11l-6 6v3h9l3-3M22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4',
    note: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
    gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
    cloud: 'M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z',
    device: 'M5 2h14a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM12 18h.01',
    zoomin: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5M11 8v6M8 11h6',
    zoomout: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5M8 11h6',
    clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2'
  };
  const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n] || P.file}"/></svg>`;

  /* Toast */
  let tt;
  const toast = (msg, act) => {
    let el = $('#toast');
    el.innerHTML = '<span>' + esc(msg) + '</span>' + (act ? '<button class="tbtn" id="toast-act">' + esc(act.label) + '</button>' : '');
    el.classList.add('on');
    if (act) $('#toast-act').onclick = () => { act.fn(); el.classList.remove('on'); };
    clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), act ? 6000 : 2600);
  };

  /* Modal genérico: devuelve una promesa con los valores del formulario o null */
  const modal = (title, body, { ok = 'Guardar', wide = false, danger = false, onOpen } = {}) => new Promise(res => {
    if (A._mclose) A._mclose(null);
    const m = $('#modal');
    m.innerHTML = `<form class="mbox ${wide ? 'wide' : ''}" id="mform" novalidate>
      <header><h2>${esc(title)}</h2><button type="button" class="ibtn" data-x aria-label="Cerrar">${ic('x')}</button></header>
      <div class="mbody">${body}</div>
      <footer>${ok ? `<button type="button" class="btn ghost" data-x>Cancelar</button><button class="btn ${danger ? 'danger' : 'pri'}" type="submit">${esc(ok)}</button>` : `<button type="button" class="btn" data-x>Cerrar</button>`}</footer></form>`;
    m.classList.add('on');
    const f = $('#mform');
    const close = v => { if (A._mclose === close) A._mclose = null; else return; m.classList.remove('on'); m.innerHTML = ''; document.removeEventListener('keydown', kd); res(v); };
    A._mclose = close;
    const kd = e => { if (e.key === 'Escape') close(null); };
    document.addEventListener('keydown', kd);
    $$('[data-x]', f).forEach(b => b.onclick = () => close(null));
    m.onclick = e => { if (e.target === m) close(null); };
    f.onsubmit = e => {
      e.preventDefault();
      const req = $$('[required]', f).find(i => !String(i.value).trim());
      if (req) { req.focus(); req.classList.add('bad'); return; }
      const o = {};
      $$('[name]', f).forEach(i => { o[i.name] = i.type === 'checkbox' ? i.checked : i.value; });
      close(o);
    };
    onOpen && onOpen(f, close);
    setTimeout(() => { const i = $('input:not([type=hidden]),textarea,select', f); i && i.focus(); }, 30);
  });
  const confirmDlg = (title, text, ok = 'Eliminar') => modal(title, '<p>' + esc(text) + '</p>', { ok, danger: true }).then(v => !!v);

  /* Selectores reutilizables */
  const subjOpts = (sel, any) => (any ? `<option value="">${esc(any)}</option>` : '') + A.SUBJ.map(s => `<option value="${s.id}" ${s.id === sel ? 'selected' : ''}>${esc(s.name)}</option>`).join('');
  const topicOpts = (sid, sel, any = 'Sin tema') => {
    const t = A.topicsOf ? A.topicsOf(sid) : [];
    return `<option value="">${esc(any)}</option>` + t.map(x => `<option value="${x.id}" ${x.id === sel ? 'selected' : ''}>${esc(x.label)}</option>`).join('');
  };
  const bindSubjTopic = (root, sName = 'subj', tName = 'topic') => {
    const s = $(`[name=${sName}]`, root), t = $(`[name=${tName}]`, root);
    if (s && t) s.addEventListener('change', () => { t.innerHTML = topicOpts(s.value, ''); });
  };

  const ring = (pct, color, size = 44, stroke = 5) => {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, v = Math.max(0, Math.min(1, pct));
    return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--line)" stroke-width="${stroke}"/>
      ${v > 0 ? '' : '<!--'}<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round"
        stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - v)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>${v > 0 ? '' : '-->'}</svg>`;
  };

  /* Carga perezosa de scripts */
  const loaded = {};
  const loadScript = src => loaded[src] || (loaded[src] = new Promise((ok, ko) => {
    const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete loaded[src]; ko(new Error('No se pudo cargar ' + src)); };
    document.head.appendChild(s);
  }));
  const loadCss = href => { if ($(`link[href="${href}"]`)) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); };

  Object.assign(A, { $, $$, esc, uid, pad, dkey, pdate, addDays, diffDays, today, fdate, fmin, fh, ago, fsize, debounce, norm, ic, toast, modal, confirmDlg, subjOpts, topicOpts, bindSubjTopic, ring, loadScript, loadCss, MES, DIA, DIAC });
}
