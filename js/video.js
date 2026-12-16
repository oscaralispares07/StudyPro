/* Clases narradas: diapositivas animadas que avanzan con la voz, subtítulos, transcripción, notas por minuto,
   preguntas interactivas, progreso sincronizado y tiempo de estudio registrado. */
{
  const A = window.A, { $, $$, esc, ic, S } = A;
  const { plain, prep, LET } = A.LX;
  const L = () => A.L;
  const mmss = s => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60); return m + ':' + String(s % 60).padStart(2, '0'); };
  const KATEX = 'vendor/katex/';
  let kP = null;
  const katexReady = () => kP || (kP = (A.loadCss(KATEX + 'katex.min.css'), A.loadScript(KATEX + 'katex.min.js')).then(() => !!window.katex).catch(() => false));

  /* ---------- marcado de diapositivas: **clave**, _cursiva_, $fórmula$ ---------- */
  const fmt = s => String(s ?? '').split(/(\$[^$]+\$)/g).map(p => /^\$[^$]+\$$/.test(p)
    ? `<span class="vtx" data-tex="${esc(p.slice(1, -1))}">${esc(p.slice(1, -1))}</span>`
    : esc(p).replace(/\*\*(.+?)\*\*/g, '<b class="kw">$1</b>').replace(/(^|[\s(¿¡])_(.+?)_(?=[\s).,;:?!]|$)/g, '$1<em>$2</em>')).join('');
  async function typeset(root) {
    const els = root.querySelectorAll('.vtx:not(.done)'); if (!els.length) return;
    if (!(await katexReady())) return;
    els.forEach(e => { try { window.katex.render(e.dataset.tex, e, { throwOnError: false, displayMode: false }); e.classList.add('done'); } catch { } });
  }

  /* ---------- índice de clases ---------- */
  const MAN = () => A.LMAN || {};
  const lid = (sid, n) => sid + '-' + n;
  const lessonsOf = sid => A.topicsOf(sid).map(t => ({ t, id: lid(sid, t.n), m: MAN()[lid(sid, t.n)] })).filter(x => x.m);
  const progOf = id => S.get('lprog', id) || { id, pos: 0, seen: '' };
  const pctOf = id => { const m = MAN()[id], p = progOf(id); if (!m || !m.beats) return 0; return Math.min(100, Math.round(100 * ((p.seen || '').split('1').length - 1) / m.beats)); };
  A.VID = { lessonsOf, pctOf, MAN, lid };

  function loadLesson(id) {
    const [sid, n] = id.split('-');
    if (n === 'repaso') return buildRepaso(sid);
    if (A.LES[id]) return Promise.resolve(prep(A.LES[id]));
    return A.loadScript('lessons/' + id + '.js').then(() => { if (!A.LES[id]) throw new Error('Clase no encontrada'); return prep(A.LES[id]); });
  }
  async function buildRepaso(sid) {
    const id = lid(sid, 'repaso');
    if (A.LES[id]?.beats) return A.LES[id];
    const ls = lessonsOf(sid);
    await Promise.all(ls.map(x => loadLesson(x.id).catch(() => null)));
    const s = A.byId[sid];
    const R = { id, sid, n: 'repaso', repaso: true, title: 'Repaso exprés', chapters: [] };
    R.chapters.push({ title: 'Cómo usar el repaso', scenes: [{ k: 'idea', label: 'Repaso exprés · ' + s.name, text: 'Los **conceptos clave**, los puntos **para el examen**, los **errores habituales** y las **preguntas** de todos los temas, seguidos.', intro: 'Bienvenido al repaso exprés de ' + s.name + '. Aquí no vuelvo a explicar la teoría: pasamos por los conceptos clave, lo que más se pregunta, los errores habituales y las preguntas de cada tema. Cuando aparezca una pregunta, respóndela tú antes de que salga la solución. Si fallas, vuelve a la clase de ese tema.' }] });
    ls.forEach(x => {
      const T = A.LES[x.id]; if (!T) return;
      const sc = T.scenes.filter(c => ['key', 'exam', 'errors', 'recap'].includes(c.k) || c.k === 'mcq' || (c.k === 'quiz' && c.rv)).map(c => Object.assign({}, c, { chipT: x.t.label, beats: undefined }));
      if (sc.length) R.chapters.push({ title: x.t.label + ' · ' + (T.short || x.t.title), scenes: sc });
    });
    A.LES[id] = R; return prep(R);
  }

  /* ---------- escenas ---------- */
  const XB = 'Explicación complementaria · no está en tus apuntes';
  const xb = s => s.x ? `<div class="v-xb">${XB}</div>` : '';
  const xi = it => it.x ? '<span class="v-xi">complementario</span>' : '';
  const head = s => `<header class="v-sh"><span class="v-chip">${esc(s.chipT || (s.L.repaso ? '' : (A.topic(s.L.sid, 't' + s.L.n)?.label || '')))}${s.L.chapters[s.ci] ? ' · ' + esc(s.L.chapters[s.ci].title) : ''}</span>${s.h ? `<h2>${fmt(s.h)}</h2>` : ''}</header>`;
  const card = (it, i, base = 'v-card') => `<div class="${base} ${it.c || ''}${it.x ? ' x' : ''}" data-i="${i + 1}">${it.tag ? `<div class="v-tag">${esc(it.tag)}</div>` : ''}<h3>${fmt(it.t)}${xi(it)}</h3>${it.d ? `<p>${fmt(it.d)}</p>` : ''}</div>`;
  const foot = s => s.foot ? `<p class="v-foot" data-i="${s.footAt || (s.items || []).length}">${fmt(s.foot)}</p>` : '';
  const R = {
    cover: s => `<div class="v-sc v-cover">${xb(s)}<div class="v-rings"></div><div class="v-kick">${esc(s.kick || '')}</div><h1>${fmt(s.h)}</h1><p class="v-sub">${fmt(s.sub || '')}</p><div class="v-meta">${esc(s.meta || '')}</div></div>`,
    idea: s => `<div class="v-sc v-idea">${xb(s)}<div class="v-lab">${esc(s.label || 'Idea central')}</div><blockquote>${fmt(s.text)}</blockquote>${s.src ? `<div class="v-src">${esc(s.src)}</div>` : ''}</div>`,
    cards: s => `<div class="v-sc">${xb(s)}${head(s)}<div class="v-body"><div class="v-cards" style="--cols:${s.cols || Math.min(3, s.items.length)}">${s.items.map((it, i) => card(it, i)).join('')}</div>${foot(s)}</div></div>`,
    list: s => `<div class="v-sc">${xb(s)}${head(s)}<div class="v-body"><ul class="v-list${s.num ? ' num' : ''}">${s.items.map((it, i) => `<li data-i="${i + 1}"${it.x ? ' class="x"' : ''}>${s.num ? `<i>${i + 1}</i>` : ''}<div><b>${fmt(it.t)}</b>${xi(it)}${it.d ? `<span>${fmt(it.d)}</span>` : ''}</div></li>`).join('')}</ul>${foot(s)}</div></div>`,
    table: s => `<div class="v-sc">${xb(s)}${head(s)}<div class="v-body"><div class="v-tw"><table class="v-tb"><thead><tr>${s.cols.map(c => `<th>${fmt(c)}</th>`).join('')}</tr></thead><tbody>${s.items.map((it, i) => `<tr data-i="${i + 1}"${it.x ? ' class="x"' : ''}>${it.c.map(c => `<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${foot(s)}</div></div>`,
    compare: s => `<div class="v-sc">${xb(s)}${head(s)}<div class="v-body"><div class="v-cmp" style="--n:${s.cols.length}"><div class="sp"></div>${s.cols.map((c, j) => `<div class="hd" style="background:${(s.colc && s.colc[j]) || (j ? 'var(--v-mute2)' : 'var(--tc)')}">${fmt(c)}</div>`).join('')}${s.items.map((it, i) => `<div class="row" data-i="${i + 1}"><div class="lab">${fmt(it.l)}${xi(it)}</div>${it.c.map(c => `<div class="c">${fmt(c)}</div>`).join('')}</div>`).join('')}</div>${foot(s)}</div></div>`,
    flow: s => `<div class="v-sc">${xb(s)}${head(s)}<div class="v-body"><div class="v-flow${s.vert ? ' v' : ''}${s.items.length >= 5 ? ' many' : ''}">${s.items.map((it, i) => (i ? `<div class="ar" data-i="${i + 1}">→</div>` : '') + `<div class="st" data-i="${i + 1}">${it.s ? `<small>${esc(it.s)}</small>` : ''}<b>${fmt(it.t)}</b>${it.d ? `<span>${fmt(it.d)}</span>` : ''}</div>`).join('')}</div>${s.loop ? `<div class="v-loop" data-i="${s.loopAt || s.items.length}">${esc(s.loop)}</div>` : ''}${foot(s)}</div></div>`,
    cycle: s => {
      const n = s.items.length, P = s.items.map((_, i) => { const a = -Math.PI / 2 + 2 * Math.PI * i / n; return [50 + 36 * Math.cos(a), 50 + 37 * Math.sin(a)]; });
      return `<div class="v-sc">${xb(s)}${head(s)}<div class="v-cyc"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><ellipse cx="50" cy="50" rx="36" ry="37" fill="none" stroke="var(--tc)" stroke-width="2" stroke-dasharray="6 6" vector-effect="non-scaling-stroke" opacity=".45"/></svg>${s.mid ? `<div class="mid">${fmt(s.mid)}</div>` : ''}${s.items.map((it, i) => `<div class="nd" data-i="${i + 1}" style="left:${P[i][0]}%;top:${P[i][1]}%"><b>${fmt(it.t)}</b>${it.d ? `<small>${fmt(it.d)}</small>` : ''}</div>`).join('')}</div></div>`;
    },
    formula: s => `<div class="v-sc">${xb(s)}${head(s)}<div class="v-body"><div class="v-fx">${s.f.map((p, j) => `<span data-p="${j}">${fmt(p)}</span>`).join(' ')}</div><div class="v-cards" style="--cols:${s.cols || Math.min(3, s.items.length)}">${s.items.map((it, i) => card(Object.assign({ c: it.c ?? 'def' }, it), i)).join('')}</div>${foot(s)}</div></div>`,
    key: s => `<div class="v-sc v-key">${xb(s)}<span class="v-stamp">Concepto clave · memorízalo</span><div class="v-term">${fmt(s.term)}</div>${s.alt ? `<div class="v-alt">${fmt(s.alt)}</div>` : ''}<p class="v-def">${fmt(s.def)}</p>${s.items ? `<ul>${s.items.map((it, i) => `<li data-i="${i + 1}">${fmt(it.t)}${xi(it)}</li>`).join('')}</ul>` : ''}</div>`,
    example: s => `<div class="v-sc">${xb(s)}${head(s)}<div class="v-body"><div class="v-ex"><div class="v-lab">${esc(s.label || (s.x ? 'Ejemplo complementario' : 'Ejemplo de tus apuntes'))}</div>${s.given ? `<div class="v-given">${fmt(s.given)}</div>` : ''}<ol>${s.items.map((it, i) => `<li data-i="${i + 1}">${fmt(it.t)}${xi(it)}${it.d ? `<small>${fmt(it.d)}</small>` : ''}</li>`).join('')}</ol>${s.res ? `<div class="v-res" data-i="${s.items.length + 1}">${fmt(s.res)}</div>` : ''}</div></div></div>`,
    calc: s => `<div class="v-sc">${xb(s)}${head(s)}<div class="v-body"><div class="v-calc">${s.given ? `<div class="v-data"><div class="v-lab">Datos</div>${[].concat(s.given).map(g => `<p>${fmt(g)}</p>`).join('')}</div>` : ''}<ol class="v-steps">${s.items.map((it, i) => `<li data-i="${i + 1}"><span class="v-sn">${i + 1}</span><div>${it.d ? `<small>${fmt(it.d)}</small>` : ''}<b>${fmt(it.t)}</b>${xi(it)}</div></li>`).join('')}</ol></div>${s.res ? `<div class="v-res" data-i="${s.items.length + 1}">${fmt(s.res)}</div>` : ''}</div></div>`,
    entry: s => `<div class="v-sc">${xb(s)}${head(s)}<div class="v-body"><div class="v-tw"><table class="v-jr"><thead><tr><th>Debe</th><th>Cuenta</th><th></th><th>Cuenta</th><th>Haber</th></tr></thead>${s.items.map((it, i) => { const nr = Math.max(it.dr.length, it.cr.length); let rows = ''; for (let r = 0; r < nr; r++) { const d = it.dr[r], c = it.cr[r]; rows += `<tr>${d ? `<td class="am">${fmt(d[0])}</td><td>${fmt(d[1])}</td>` : '<td></td><td></td>'}<td class="a">${r === 0 ? 'a' : ''}</td>${c ? `<td>${fmt(c[1])}</td><td class="am">${fmt(c[0])}</td>` : '<td></td><td></td>'}</tr>`; } return `<tbody data-i="${i + 1}">${it.l ? `<tr class="jl"><td colspan="5">${fmt(it.l)}${xi(it)}</td></tr>` : ''}${rows}</tbody>`; }).join('')}</table></div>${foot(s)}</div></div>`,
    stats: s => `<div class="v-sc">${xb(s)}${head(s)}<div class="v-body"><div class="v-stats" style="--cols:${s.cols || Math.min(4, s.items.length)}">${s.items.map((it, i) => `<div class="v-stat" data-i="${i + 1}"><b>${fmt(it.v)}</b><span>${fmt(it.l)}</span>${it.s ? `<small>${fmt(it.s)}</small>` : ''}</div>`).join('')}</div>${foot(s)}</div></div>`,
    bars: s => { const mx = s.max || Math.max(...s.items.map(i => Math.abs(i.v))); return `<div class="v-sc">${xb(s)}${head(s)}<div class="v-body"><div class="v-bars">${s.items.map((it, i) => `<div class="br${it.hi ? ' hi' : ''}" data-i="${i + 1}" style="--w:${Math.max(1, 100 * Math.abs(it.v) / mx)}%"><div class="l">${fmt(it.l)}</div><div class="t"><div class="f"></div></div><div class="v">${fmt(it.lab ?? it.v)}</div></div>`).join('')}</div>${foot(s)}</div></div>`; },
    timeline: s => `<div class="v-sc">${xb(s)}${head(s)}<div class="v-body"><div class="v-tl" style="--n:${s.items.length}">${s.items.map((it, i) => `<div class="ev" data-i="${i + 1}"><div class="y">${esc(it.y)}</div><div class="dot"></div><b>${fmt(it.t)}</b>${it.d ? `<span>${fmt(it.d)}</span>` : ''}</div>`).join('')}</div>${foot(s)}</div></div>`,
    exam: s => `<div class="v-sc v-exam">${head(Object.assign({}, s, { h: s.h || 'Para el examen' }))}<div class="v-body"><ul class="v-exl">${s.items.map((it, i) => `<li data-i="${i + 1}">${fmt(it.t)}${xi(it)}</li>`).join('')}</ul></div></div>`,
    errors: s => `<div class="v-sc">${xb(s)}${head(Object.assign({}, s, { h: s.h || 'Errores habituales' }))}<div class="v-body"><div class="v-errs">${s.items.map((it, i) => `<div class="er" data-i="${i + 1}"><div class="bad">${fmt(it.bad)}</div><div class="good">${fmt(it.good)}${xi(it)}</div></div>`).join('')}</div></div></div>`,
    quiz: s => `<div class="v-sc v-quiz">${xb(s)}<div class="v-lab">${s.rv ? 'Autoevaluación' : 'Comprueba que lo has entendido'}${s.chipT ? ' · ' + esc(s.chipT) : ''}</div><div class="q" data-i="1">${fmt(s.q)}</div><div class="a" data-i="2">${fmt(s.a)}</div></div>`,
    mcq: s => `<div class="v-sc v-quiz v-mcq">${xb(s)}<div class="v-lab">Pregunta tipo test${s.chipT ? ' · ' + esc(s.chipT) : ''} <span class="v-hint">elige una opción</span></div><div class="q">${fmt(s.q)}</div><div class="v-opts">${s.opts.map((o, i) => `<button type="button" class="v-opt" data-o="${i}"><i>${LET[i]}</i><span>${fmt(o)}</span></button>`).join('')}</div><div class="a" data-i="2">${fmt(s.expl || '')}</div></div>`,
    recap: s => {
      const n = s.items.length, P = s.items.map((_, i) => { const a = -Math.PI / 2 + 2 * Math.PI * i / n; return [50 + 36 * Math.cos(a), 52 + 36 * Math.sin(a)]; });
      return `<div class="v-sc">${head(Object.assign({}, s, { h: s.h || 'Recapitulación' }))}<div class="v-rc"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${P.map((p, i) => `<line data-i="${i + 1}" x1="50" y1="52" x2="${p[0]}" y2="${p[1]}" stroke="var(--tc)" stroke-width="2" vector-effect="non-scaling-stroke" opacity=".45"/>`).join('')}</svg><div class="core">${fmt(s.core || s.L.short || '')}</div>${s.items.map((it, i) => `<div class="br2" data-i="${i + 1}" style="left:${P[i][0]}%;top:${P[i][1]}%">${fmt(it.t)}</div>`).join('')}</div></div>`;
    },
    groups: s => `<div class="v-sc">${xb(s)}${head(s)}<div class="v-body"><div class="v-grps" style="--cols:${s.cols || s.items.length}">${s.items.map((it, i) => `<div class="grp" data-i="${i + 1}" ${it.c ? `style="--gc:${it.c}"` : ''}><h3>${fmt(it.t)}${xi(it)}</h3><ul>${(it.list || []).map(l => `<li>${fmt(l)}</li>`).join('')}</ul></div>`).join('')}</div>${foot(s)}</div></div>`,
    graph: s => `<div class="v-sc">${xb(s)}${head(s)}<div class="v-gr${s.side === false ? ' wide' : ''}">${graphSvg(s)}${s.side === false ? '' : `<div class="side">${s.items.map((it, i) => it.t ? `<p data-i="${i + 1}"${it.x ? ' class="x"' : ''}>${fmt(it.t)}${xi(it)}</p>` : '').join('')}</div>`}</div></div>`
  };

  /* ---------- gráficos: ejes, rectas, curvas, puntos, flechas, áreas, barras ---------- */
  const COL = { tc: 'var(--tc)', blue: '#2f6bff', red: '#e5484d', green: '#0f9d76', ochre: '#d98e04', violet: '#7c5cff', cyan: '#0a8fb8', mute: 'var(--v-mute)', ink: 'var(--v-ink)', acc: '#ff4f00' };
  const col = c => COL[c] || c || 'var(--tc)';
  const FN = {
    normal: ([m, sd, k = 1]) => x => k * Math.exp(-((x - m) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI)),
    poly: c => x => c.reduce((a, k, i) => a + k * x ** i, 0),
    hyper: ([k, x0 = 0, y0 = 0]) => x => y0 + k / (x - x0),
    exp: ([a, b]) => x => a * Math.exp(b * x),
    pow: ([a, b]) => x => a * x ** b,
    log: ([a, b = 0]) => x => b + a * Math.log(x)
  };
  function graphSvg(s) {
    const W = 800, H = 470, m = { l: 64, r: 24, t: 22, b: 52 }, ax = s.ax || {};
    const [x0, x1] = ax.x || [0, 10], [y0, y1] = ax.y || [0, 10];
    const X = x => m.l + (x - x0) / (x1 - x0) * (W - m.l - m.r), Y = y => H - m.b - (y - y0) / (y1 - y0) * (H - m.t - m.b);
    const P = p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`;
    const txt = (x, y, t, a = '') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" ${a}>${esc(t)}</text>`;
    let g = `<defs><marker id="v-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>`;
    // ejes
    const zx = X(Math.max(x0, Math.min(x1, 0))), zy = Y(Math.max(y0, Math.min(y1, 0)));
    if (ax.grid) for (const v of ax.grid.x || []) g += `<line class="gd" x1="${X(v)}" x2="${X(v)}" y1="${m.t}" y2="${H - m.b}"/>`;
    if (ax.grid) for (const v of ax.grid.y || []) g += `<line class="gd" x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}"/>`;
    g += `<line class="ax" x1="${m.l}" y1="${zy}" x2="${W - m.r + 8}" y2="${zy}" marker-end="url(#v-ah)" stroke="currentColor"/><line class="ax" x1="${zx}" y1="${H - m.b}" x2="${zx}" y2="${m.t - 8}" marker-end="url(#v-ah)" stroke="currentColor"/>`;
    if (ax.xl) g += txt(W - m.r, zy + 34, ax.xl, 'class="axl" text-anchor="end"');
    if (ax.yl) g += txt(zx + 10, m.t + 6, ax.yl, 'class="axl"');
    (ax.xt || []).forEach(v => { const [val, lab] = Array.isArray(v) ? v : [v, String(v)]; g += `<line class="tk" x1="${X(val)}" x2="${X(val)}" y1="${zy}" y2="${zy + 6}"/>` + txt(X(val), zy + 22, lab, 'class="tkl" text-anchor="middle"'); });
    (ax.yt || []).forEach(v => { const [val, lab] = Array.isArray(v) ? v : [v, String(v)]; g += `<line class="tk" x1="${zx - 6}" x2="${zx}" y1="${Y(val)}" y2="${Y(val)}"/>` + txt(zx - 10, Y(val) + 5, lab, 'class="tkl" text-anchor="end"'); });
    const prim = (p) => {
      const c = col(p.c), w = p.w || 3.5, dash = p.dash ? `stroke-dasharray="${p.dash === true ? '8 7' : p.dash}"` : '';
      if (p.fn) { const f = FN[p.fn](p.p || []); const [a, b] = p.r || [x0, x1]; const pts = []; for (let k = 0; k <= 160; k++) { const x = a + (b - a) * k / 160, y = f(x); if (isFinite(y) && y >= y0 - (y1 - y0) && y <= y1 + (y1 - y0)) pts.push([x, Math.max(y0 - (y1 - y0) * .05, Math.min(y1 + (y1 - y0) * .05, y))]); } p = Object.assign({}, p, { ln: pts, fn: null }); if (p.under) { const [ua, ub] = p.under; const ar = pts.filter(q => q[0] >= ua && q[0] <= ub); return `<polygon points="${P([ua, 0])} ${ar.map(P).join(' ')} ${P([ub, 0])}" fill="${col(p.fc || p.c)}" opacity=".22"/>` + prim(Object.assign({}, p, { under: null })); } }
      if (p.ln) { const pts = p.ln; let o = `<polyline class="dr" pathLength="1" points="${pts.map(P).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" ${dash} stroke-linejoin="round" stroke-linecap="round"${p.arrow ? ' marker-end="url(#v-ah)"' : ''}/>`; if (p.lab) { const e = p.at || pts[pts.length - 1]; o += txt(X(e[0]) + (p.dx ?? 8), Y(e[1]) + (p.dy ?? -8), p.lab, `class="lb" fill="${c}"`); } return o; }
      if (p.ar) return `<line x1="${X(p.ar[0][0])}" y1="${Y(p.ar[0][1])}" x2="${X(p.ar[1][0])}" y2="${Y(p.ar[1][1])}" stroke="${c}" stroke-width="${p.w || 3}" marker-end="url(#v-ah)"/>` + (p.lab ? txt((X(p.ar[0][0]) + X(p.ar[1][0])) / 2 + (p.dx ?? 6), (Y(p.ar[0][1]) + Y(p.ar[1][1])) / 2 + (p.dy ?? -8), p.lab, `class="lb sm" fill="${c}"`) : '');
      if (p.pt) { const [x, y] = p.pt; let o = ''; if (p.guide) o += `<polyline points="${X(x)},${zy} ${X(x)},${Y(y)} ${zx},${Y(y)}" fill="none" class="gl" stroke="${c}"/>` + (p.gx ? txt(X(x), zy + 22, p.gx, `class="tkl" text-anchor="middle" fill="${c}"`) : '') + (p.gy ? txt(zx - 10, Y(y) + 5, p.gy, `class="tkl" text-anchor="end" fill="${c}"`) : ''); return o + `<circle cx="${X(x)}" cy="${Y(y)}" r="${p.r || 7}" fill="${c}" stroke="var(--v-bg)" stroke-width="2.5"/>` + (p.lab ? txt(X(x) + (p.dx ?? 12), Y(y) + (p.dy ?? -12), p.lab, `class="lb" fill="${c}"`) : ''); }
      if (p.area) return `<polygon points="${p.area.map(P).join(' ')}" fill="${c}" opacity="${p.op || .22}"/>` + (p.lab ? txt(X(p.at[0]), Y(p.at[1]), p.lab, `class="lb sm" fill="${col(p.lc || p.c)}" text-anchor="middle"`) : '');
      if (p.tx) return txt(X(p.at[0]), Y(p.at[1]), p.tx, `class="lb${p.sm ? ' sm' : ''}" fill="${c}" text-anchor="${p.anchor || 'middle'}"`);
      if (p.bars) { const bw = p.bw || .8; return p.bars.map(b => `<rect x="${X(b[0] - bw / 2)}" y="${Y(b[1])}" width="${X(b[0] + bw / 2) - X(b[0] - bw / 2)}" height="${Y(0) - Y(b[1])}" fill="${col(b[2] || p.c)}" opacity=".85" rx="2"/>` + (b[3] ? txt(X(b[0]), Y(b[1]) - 8, b[3], 'class="tkl" text-anchor="middle"') : '')).join(''); }
      if (p.hist) return p.hist.map(b => `<rect x="${X(b[0])}" y="${Y(b[2])}" width="${X(b[1]) - X(b[0])}" height="${Y(0) - Y(b[2])}" fill="${c}" opacity=".75" stroke="var(--v-bg)" stroke-width="1.5"/>` + (b[3] ? txt((X(b[0]) + X(b[1])) / 2, Y(b[2]) - 8, b[3], 'class="tkl" text-anchor="middle"') : '')).join('');
      return '';
    };
    (s.base || []).forEach(p => g += prim(p));
    s.items.forEach((it, i) => { g += `<g data-i="${i + 1}">${(it.g || []).map(prim).join('')}</g>`; });
    return `<svg class="v-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(plain(s.h || 'Gráfico'))}">${g}</svg>`;
  }

  /* ---------- estado del reproductor ---------- */
  const P = { T: null, bi: 0, playing: false, off: 0, t0: 0, gen: 0, timer: 0, wt: 0, waiting: false, sc: null, engine: 'silent', tts: null, ttsOK: false, voice: null, acc: 0, last: 0, el: null, choice: {}, panel: 'capitulos' };
  A.VP = P; P.api = { seek: (i, k) => seek(i, k), show: i => show(i) };
  const stage = () => P.el && $('#lp-stage', P.el);
  const pref = () => S.prefs().video || {};
  const setPref = ch => S.setPrefs({ video: Object.assign({}, pref(), ch) });
  const rate = () => +(pref().rate || 1);

  function renderScene(sc) {
    const st = stage(); if (!st) return;
    st.innerHTML = (R[sc.k] || R.cards)(sc);
    st.firstElementChild.style.setProperty('--tc', sc.tc || A.byId[P.T.sid].color);
    P.sc = sc;
    if (sc.k === 'mcq') bindMcq(sc);
    fit(st); typeset(st).then(() => fit(st));
  }
  // Si una diapositiva densa no cabe en el 16:9, reduce el texto hasta que quepa
  function fit(st) {
    const sc = st.firstElementChild; if (!sc || getComputedStyle(sc).position !== 'absolute') return;
    sc.style.fontSize = '';
    let f = parseFloat(getComputedStyle(sc).fontSize), min = f * .62;
    const over = () => { const r = sc.getBoundingClientRect(); let o = sc.scrollHeight > sc.clientHeight + 1; if (!o) sc.querySelectorAll('.v-body > *, .v-gr, .v-cyc, .v-rc').forEach(e => { if (e.getBoundingClientRect().bottom > r.bottom - 4) o = true; }); return o; };
    while (over() && f > min) { f *= .94; sc.style.fontSize = f + 'px'; }
  }
  addEventListener('resize', A.debounce(() => { const st = stage(); if (st) fit(st); }, 150));
  function applyReveal(sc, r) {
    const st = stage(); if (!st) return;
    st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i; e.classList.toggle('on', i <= r); e.classList.toggle('cur', i === r && r > 0); });
    if (sc.k === 'formula') { const it = sc.items[r - 1]; const ps = it && it.p !== undefined ? [].concat(it.p) : []; st.querySelectorAll('[data-p]').forEach(e => e.classList.toggle('hl', ps.includes(+e.dataset.p))); }
    if (sc.k === 'mcq') { const rev = r >= 2, ch = P.choice[sc.idx]; st.querySelectorAll('.v-opt').forEach(o => { const k = +o.dataset.o; o.classList.toggle('ok', rev && k === sc.ok); o.classList.toggle('ko', rev && ch === k && k !== sc.ok); o.classList.toggle('pick', ch === k); o.disabled = rev; }); st.querySelector('.v-opts')?.classList.toggle('live', r === 1); }
  }
  function bindMcq(sc) {
    stage().querySelectorAll('.v-opt').forEach(o => o.onclick = e => {
      e.stopPropagation();
      const b = P.T.beats[P.bi]; if (b.sc !== sc || b.r >= 2) return;
      P.choice[sc.idx] = +o.dataset.o;
      const right = +o.dataset.o === sc.ok;
      const pr = progOf(P.T.id); saveProg({ quiz: Object.assign({}, pr.quiz, { [sc.idx]: right ? 1 : 0 }) });
      const ansBeat = sc.b0 + (sc.intro ? 2 : 1);
      seek(ansBeat, true);
    });
  }
  function show(i) {
    const T = P.T, b = T.beats[i]; if (!b || !P.el) return;
    if (P.sc !== b.sc) { renderScene(b.sc); void stage().offsetWidth; }
    requestAnimationFrame(() => applyReveal(b.sc, b.r));
    const isX = b.sc.x || (b.sc.items && b.sc.items[b.r - 1] && b.sc.items[b.r - 1].x);
    $('#lp-cap', P.el).innerHTML = (isX ? '<span class="x">complementario</span>' : '') + esc(plain(b.text));
    $('#lp-now', P.el).textContent = T.chapters[b.sc.ci].title;
    $$('.lp-ch', P.el).forEach((c, k) => c.classList.toggle('on', k === b.sc.ci));
    $$('.lp-tr [data-b]', P.el).forEach(e => e.classList.toggle('on', +e.dataset.b === i));
    if (P.panel === 'transcripcion') $(`.lp-tr [data-b="${i}"]`, P.el)?.scrollIntoView({ block: 'nearest' });
    $('#lp-end', P.el).hidden = true;
    saveProg({ pos: i }); markSeen(i); updTime(); nearNotes();
  }

  /* ---------- progreso y tiempo de estudio ---------- */
  let pend = {}, pT = 0;
  function saveProg(ch) {
    if (!P.T || P.T.repaso && ch.seen) return;
    pend = Object.assign(pend, ch);
    clearTimeout(pT); pT = setTimeout(flushProg, 2500);
  }
  function flushProg() {
    if (!P.T || !Object.keys(pend).length) return;
    const id = P.T.id, cur = progOf(id);
    S.put('lprog', Object.assign({}, cur, pend, { id, sid: P.T.sid, n: P.T.n, at: Date.now() }));
    pend = {};
  }
  function markSeen(i) {
    if (P.T.repaso) return;
    const s = (pend.seen ?? progOf(P.T.id).seen ?? '').padEnd(P.T.beats.length, '0');
    if (s[i] === '1') return;
    saveProg({ seen: s.slice(0, i) + '1' + s.slice(i + 1) });
  }
  function flushTime(force) {
    if (!P.T || P.acc < (force ? 30 : 60)) return;
    const min = Math.round(P.acc / 60); P.acc -= min * 60; if (min <= 0) return;
    const day = A.today(), id = 'cl-' + P.T.id + '-' + day, cur = S.get('sessions', id);
    S.put('sessions', { id, sid: P.T.sid, tid: P.T.repaso ? '' : 't' + P.T.n, day, min: (cur?.min || 0) + min, src: 'clase', label: 'Clase · ' + (P.T.repaso ? 'Repaso exprés' : A.tLabel(P.T.sid, 't' + P.T.n)) });
  }

  /* ---------- reproducción ---------- */
  const GAPS = 0.6;
  function curTime() { const b = P.T && P.T.beats[P.bi]; return b ? b.t + Math.min(P.off, b.d) : 0; }
  function updTime() {
    if (!P.T || !P.el) return; const t = curTime(), d = P.T.dur, p = 100 * t / d;
    const tm = $('#lp-time', P.el); if (!tm) return;
    tm.textContent = mmss(t) + ' / ' + mmss(d);
    $('#lp-fill', P.el).style.width = p + '%'; $('#lp-knob', P.el).style.left = p + '%';
    $('#lp-prog', P.el).setAttribute('aria-valuenow', Math.round(p));
  }
  function loop() {
    const now = performance.now(), dt = (now - (P.last || now)) / 1000; P.last = now;
    if (P.playing && P.T) {
      P.acc += Math.min(dt, 1);
      if (!P.waiting && P.engine !== 'claude') P.off = (now - P.t0) / 1000 * rate();
      if (P.waiting) P.off = Math.min(P.T.beats[P.bi].d, P.off + dt);
      if (P.acc >= 60) flushTime();
    }
    updTime(); requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  function setPlayUI() {
    if (!P.el) return; const b = $('#lp-play', P.el); if (!b) return;
    b.innerHTML = ic(P.playing ? 'pause' : 'play'); b.setAttribute('aria-label', P.playing ? 'Pausar' : 'Reproducir');
    P.el.querySelector('.lp-player').classList.toggle('playing', P.playing);
  }
  function stopAll() { clearTimeout(P.timer); clearInterval(P.wt); P.waiting = false; const th = P.el && $('#lp-think', P.el); if (th) th.hidden = true; try { window.speechSynthesis && speechSynthesis.cancel(); } catch { } }
  function play() {
    if (!P.T) return; P.playing = true; setPlayUI();
    if (P.bi >= P.T.beats.length - 1 && !$('#lp-end', P.el).hidden) { P.bi = 0; show(0); }
    if (P.engine === 'claude' && P.tts && P.paused === 'claude') { P.paused = null; P.tts.resume().catch(() => run(++P.gen)); return; }
    P.paused = null; run(++P.gen);
  }
  function pause() {
    if (!P.playing) return; P.playing = false; setPlayUI(); flushTime(true); flushProg();
    if (P.engine === 'claude' && P.tts && !P.waiting) { P.paused = 'claude'; P.tts.pause().catch(() => { }); return; }
    P.gen++; stopAll(); P.off = 0;
  }
  const toggle = () => P.playing ? pause() : play();
  function seek(i, keep = P.playing) {
    if (!P.T) return;
    i = Math.max(0, Math.min(P.T.beats.length - 1, i));
    P.gen++; stopAll(); P.paused = null;
    if (P.engine === 'claude' && P.tts) P.tts.stop().catch(() => { });
    P.bi = i; P.off = 0; show(i);
    P.playing = keep; setPlayUI(); if (keep) run(P.gen);
  }
  function startBeat(i) { P.bi = i; P.off = 0; P.t0 = performance.now(); show(i); }
  function run(g) {
    if (g !== P.gen || !P.playing) return;
    const T = P.T, b = T.beats[P.bi]; P.t0 = performance.now(); P.off = 0;
    if (!b.text) return P.timer = setTimeout(() => after(P.bi, g), 1600 / rate());
    if (P.engine === 'claude' && P.tts) {
      const lines = []; for (let k = P.bi; k <= b.sc.b1 && lines.length < 40; k++) { const bb = T.beats[k]; if (bb.text) lines.push({ text: plain(bb.text), id: 'b' + k, language: 'es' }); if (bb.wait) break; }
      const lastId = +lines[lines.length - 1].id.slice(1);
      P.tts.speak(lines, { language: 'es', rate: rate() }).then(() => { if (g === P.gen) after(lastId, g); }).catch(e => ttsErr(e, g));
    } else if (P.engine === 'browser' && window.speechSynthesis) {
      const u = new SpeechSynthesisUtterance(plain(b.text)); u.lang = 'es-ES'; if (P.voice) u.voice = P.voice; u.rate = rate();
      u.onend = () => { if (g === P.gen) after(P.bi, g); };
      u.onerror = e => { if (g === P.gen && e.error !== 'interrupted' && e.error !== 'canceled') { setEngine('silent', true); A.toast('La voz del sistema ha fallado. Sigo con subtítulos.'); run(g); } };
      speechSynthesis.speak(u);
    } else P.timer = setTimeout(() => after(P.bi, g), (b.d - b.wait - GAPS) / rate() * 1000 + 500);
  }
  function after(k, g) {
    if (g !== P.gen) return;
    const b = P.T.beats[k];
    if (b.wait && !(b.sc.k === 'mcq' && P.choice[b.sc.idx] !== undefined)) return think(k, g);
    next(k, g);
  }
  function next(k, g) {
    const T = P.T;
    if (k + 1 >= T.beats.length) return finish(k);
    const delay = T.beats[k + 1].sc !== T.beats[k].sc ? 450 : 140;
    P.timer = setTimeout(() => { if (g !== P.gen) return; startBeat(k + 1); run(g); }, delay);
  }
  function think(k, g) {
    P.bi = k; P.waiting = true; let n = Math.round(P.T.beats[k].wait);
    const th = $('#lp-think', P.el); $('#lp-thinkN', P.el).textContent = n; th.hidden = false;
    $('#lp-thinkT', P.el).textContent = P.T.beats[k].sc.k === 'mcq' ? 'Elige una opción o espera' : 'Piensa la respuesta';
    P.wt = setInterval(() => { if (g !== P.gen) return clearInterval(P.wt); n--; const e = $('#lp-thinkN', P.el); if (e) e.textContent = n; if (n <= 0) { clearInterval(P.wt); P.waiting = false; th.hidden = true; next(k, g); } }, 1000);
  }
  function finish(k) {
    P.playing = false; setPlayUI(); P.bi = k; flushTime(true); saveProg({ done: true }); flushProg();
    const T = P.T, end = $('#lp-end', P.el); if (!end) return;
    const qs = T.scenes.filter(s => s.k === 'mcq'), qz = progOf(T.id).quiz || {};
    const ok = qs.filter(s => qz[s.idx] === 1).length, ans = qs.filter(s => qz[s.idx] !== undefined).length;
    const tid = 't' + T.n, st = T.repaso ? null : L().tstate(T.sid, tid).st;
    const ls = lessonsOf(T.sid), ix = ls.findIndex(x => x.id === T.id), nx = T.repaso ? null : ls[ix + 1];
    end.innerHTML = `<div><h3>Clase terminada</h3><p>${ans ? `Test de la clase: <b>${ok} de ${qs.length}</b> acertadas.` : qs.length ? `Esta clase tenía ${qs.length} preguntas tipo test.` : ''} El tiempo que has visto ya cuenta como estudio de ${esc(A.byId[T.sid].short)}.</p>
      <div class="row">${st === 'pending' ? `<button class="btn acc" data-e="learn">${ic('check')} Marcar el tema como «estudiando»</button>` : ''}${!T.repaso ? `<a class="btn" href="#${T.sid}-tema-${T.n}">${ic('book')} Apuntes del tema</a><a class="btn" href="#${T.sid}-flashcards">${ic('cards')} Flashcards</a>` : ''}${nx ? `<a class="btn pri" href="#clase-${nx.id}">${ic('play')} Siguiente: ${esc(nx.t.label)}</a>` : `<a class="btn pri" href="#clases-${T.sid}">${ic('list')} Todas las clases</a>`}<button class="btn ghost" data-e="again">${ic('repeat')} Volver a empezar</button></div></div>`;
    end.hidden = false;
    $('[data-e="learn"]', end)?.addEventListener('click', e => { L().setStatus(T.sid, tid, 'learning'); e.target.closest('button').remove(); A.toast('Tema marcado como «estudiando». Se ha programado su primer repaso.'); });
    $('[data-e="again"]', end).onclick = () => { end.hidden = true; seek(0, true); };
  }
  function ttsErr(e, g) {
    if (g !== P.gen) return;
    const c = e && e.code, r = e && e.reason;
    if (c === 'stopped') { if (r === 'replaced') return; P.playing = false; P.paused = null; setPlayUI(); return; }
    if (c === 'no_gesture' || c === 'busy') { P.playing = false; setPlayUI(); A.toast('Pulsa reproducir para continuar.'); return; }
    if (c === 'not_granted') { P.ttsOK = false; setEngine('silent', true); A.toast('La voz está desactivada para esta página. Sigo con subtítulos.'); run(g); return; }
    const alt = hasBrowserVoice() ? 'browser' : 'silent';
    setEngine(alt, true); A.toast((c === 'rate_limited' ? 'Se ha agotado la voz de Claude por ahora.' : 'La voz de Claude no está disponible ahora.') + ' Sigo con ' + (alt === 'browser' ? 'la voz del sistema.' : 'subtítulos.'));
    run(g);
  }
  const hasBrowserVoice = () => { try { return !!(window.speechSynthesis && speechSynthesis.getVoices().some(v => /^es/i.test(v.lang))); } catch { return false; } };
  function pickVoice() {
    try {
      const vs = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)); if (!vs.length) return null;
      const sc = v => (/natural|neural|online|premium|enhanced/i.test(v.name) ? 8 : 0) + (/es-ES/i.test(v.lang) ? 4 : 0) + (/google/i.test(v.name) ? 3 : 0) + (/m[oó]nica|elvira|alvaro|álvaro|jorge|paulina|lucia|lucía|dalia/i.test(v.name) ? 3 : 0);
      return vs.sort((a, b) => sc(b) - sc(a))[0];
    } catch { return null; }
  }
  function bestEngine() { const e = pref().engine; if (e === 'browser' || e === 'silent') return e; return P.ttsOK ? 'claude' : (hasBrowserVoice() ? 'browser' : 'silent'); }
  function setEngine(e, auto) {
    if (e === 'claude' && !P.ttsOK) e = hasBrowserVoice() ? 'browser' : 'silent';
    if (e === 'browser' && !window.speechSynthesis) e = 'silent';
    if (P.engine === 'claude' && e !== 'claude' && P.tts) P.tts.stop().catch(() => { });
    P.engine = e; if (!auto) setPref({ engine: e });
    const sel = P.el && $('#lp-engine', P.el); if (sel) { sel.value = e; [...sel.options].forEach(o => { if (o.value === 'claude') o.disabled = !P.ttsOK; if (o.value === 'browser') o.disabled = !hasBrowserVoice(); }); }
  }
  (async () => {
    try { if (window.speechSynthesis) { P.voice = pickVoice(); speechSynthesis.onvoiceschanged = () => { P.voice = pickVoice(); if (!P.playing) setEngine(bestEngine(), true); }; } } catch { }
    if (!window.claude || !claude.use) return;
    try {
      const t = await claude.use('tts'); if (!t) return;
      P.tts = t; P.ttsOK = true;
      t.onLine(({ id }) => { if (!id || P.engine !== 'claude' || !P.T) return; const k = +id.slice(1); if (k !== P.bi && P.T.beats[k]) startBeat(k); P.off = 0; });
      t.onPosition(({ ms }) => { if (P.engine === 'claude' && !P.waiting) P.off = ms / 1000 * rate(); });
      t.onState(({ state, reason }) => { if (state === 'idle' && reason === 'not_granted') { P.ttsOK = false; if (P.engine === 'claude') setEngine('silent', true); } if (state === 'idle' && reason === 'viewer_stopped' && P.playing) { P.playing = false; P.paused = null; setPlayUI(); } });
      if (!P.playing) setEngine(bestEngine(), true);
    } catch { }
  })();

  /* ---------- notas ligadas al minuto ---------- */
  const notesOf = id => S.all('vnotes').filter(n => n.lid === id).sort((a, b) => a.t - b.t);
  function renderNotes() {
    const box = P.el && $('#lp-nlist', P.el); if (!box) return;
    const ns = notesOf(P.T.id);
    box.innerHTML = ns.length ? ns.map(n => `<div class="lp-note" data-id="${esc(n.id)}" data-t="${n.t}"><div class="h"><button class="tchip num" data-go="${n.bi}">${mmss(n.t)}</button><span>${esc(n.where || '')}</span><button class="ibtn sm" data-del="${esc(n.id)}" aria-label="Borrar nota">${ic('trash')}</button></div><div class="tx">${esc(n.text)}</div></div>`).join('') : '<p class="small mute">Escribe arriba mientras ves la clase: cada nota queda unida a su minuto y la clase se pausa sola mientras escribes.</p>';
    $$('[data-go]', box).forEach(b => b.onclick = () => seek(+b.dataset.go, false));
    $$('[data-del]', box).forEach(b => b.onclick = () => { S.del('vnotes', b.dataset.del); renderNotes(); });
    nearNotes();
  }
  function nearNotes() { const t = curTime(); P.el && $$('.lp-note', P.el).forEach(e => e.classList.toggle('near', Math.abs(+e.dataset.t - t) < 10)); }
  function addNote(text) {
    const b = P.T.beats[P.bi];
    S.put('vnotes', { lid: P.T.id, sid: P.T.sid, n: P.T.n, t: Math.round(curTime()), bi: P.bi, where: P.T.chapters[b.sc.ci].title, text: text.trim() });
    renderNotes();
  }
  function slideText() {
    const b = P.T.beats[P.bi], s = b.sc, it = s.items && s.items[b.r - 1];
    if (s.k === 'key') return [plain(s.term), plain(s.def)];
    if (s.k === 'quiz') return [plain(s.q), plain(s.a)];
    if (s.k === 'mcq') return [plain(s.q), plain(s.opts[s.ok]) + (s.expl ? ' — ' + plain(s.expl) : '')];
    if (s.k === 'errors' && it) return ['Error habitual: ' + plain(it.bad), plain(it.good)];
    if (it) return [plain(s.h || ''), plain(it.t || it.l || it.y || '') + (it.d ? ': ' + plain(it.d) : '') + (Array.isArray(it.c) ? ': ' + it.c.map(plain).join(' | ') : '')];
    return [plain(s.h || s.term || ''), plain(s.text || s.def || '')];
  }

  /* ---------- vista de la clase ---------- */
  function lessonView(el, id) {
    const [sid, n] = id.split('-'), s = A.byId[sid];
    A.route.hold = true;
    if (!s) { el.innerHTML = '<div class="empty">Clase no encontrada.</div>'; return; }
    const tp = n === 'repaso' ? null : A.topic(sid, 't' + n);
    el.classList.add('full');
    el.innerHTML = `<div class="lp" style="--tc:${s.color}">
      <div class="lp-head"><a class="btn ghost sm" href="#clases-${sid}">${ic('left')} Clases de ${esc(s.short)}</a><div class="lp-ttl"><span class="small" style="color:var(--tc);font-weight:600">${esc(s.name)}${tp ? ' · ' + esc(tp.label) : ''}</span><h1>${esc(tp ? tp.title : 'Repaso exprés')}</h1></div>
        <select id="lp-sel" aria-label="Cambiar de clase" style="width:auto;max-width:100%">${lessonsOf(sid).map(x => `<option value="${x.id}" ${x.id === id ? 'selected' : ''}>${esc(x.t.label)} · ${esc(x.t.title.slice(0, 40))}</option>`).join('')}<option value="${sid}-repaso" ${n === 'repaso' ? 'selected' : ''}>Repaso exprés</option></select></div>
      <div class="lp-grid"><div class="lp-main">
        <div class="lp-player" id="lp-player">
          <div class="lp-frame"><div class="lp-stage" id="lp-stage"><div class="v-sc v-load"><div class="spin"></div><p>Preparando la clase…</p></div></div>
            <div class="lp-think" id="lp-think" hidden><div><span id="lp-thinkT">Piensa la respuesta</span><b id="lp-thinkN" class="num">8</b><button class="btn sm" id="lp-thinkGo">Ver respuesta</button></div></div>
            <div class="lp-end" id="lp-end" hidden></div></div>
          <div class="lp-cap" id="lp-cap" aria-live="polite"></div>
          <div class="lp-bar"><div class="lp-prog" id="lp-prog" role="slider" tabindex="0" aria-label="Progreso de la clase" aria-valuemin="0" aria-valuemax="100"><div class="tr"><div class="fill" id="lp-fill"></div><div id="lp-ticks"></div></div><div class="knob" id="lp-knob"></div></div></div>
          <div class="lp-ctl">
            <button class="ib" id="lp-prevs" aria-label="Diapositiva anterior">${ic('left')}${ic('left')}</button>
            <button class="ib" id="lp-prev" aria-label="Paso anterior">${ic('left')}</button>
            <button class="ib big" id="lp-play" aria-label="Reproducir">${ic('play')}</button>
            <button class="ib" id="lp-next" aria-label="Paso siguiente">${ic('right')}</button>
            <button class="ib" id="lp-nexts" aria-label="Diapositiva siguiente">${ic('right')}${ic('right')}</button>
            <span class="num lp-time" id="lp-time">0:00</span><span class="sp"></span>
            <label class="lp-sel"><span class="sr">Voz</span><select id="lp-engine" aria-label="Voz"><option value="claude">Voz de Claude</option><option value="browser">Voz del sistema</option><option value="silent">Solo subtítulos</option></select></label>
            <label class="lp-sel"><span class="sr">Velocidad</span><select id="lp-rate" aria-label="Velocidad">${[0.8, 0.9, 1, 1.1, 1.25, 1.4, 1.5].map(r => `<option value="${r}" ${r === rate() ? 'selected' : ''}>${String(r).replace('.', ',')}×</option>`).join('')}</select></label>
            <button class="ib txt" id="lp-cc" aria-pressed="true" aria-label="Subtítulos">CC</button>
            <button class="ib" id="lp-full" aria-label="Pantalla completa">${ic('zoomin')}</button>
          </div>
        </div>
        <div class="lp-under"><b id="lp-now"></b><span class="small mute">Espacio: reproducir · ← →: paso · Mayús + ← →: diapositiva · N: nota · C: subtítulos · F: pantalla completa</span></div>
      </div>
      <aside class="lp-side card">
        <div class="lp-tabs" role="tablist">${[['capitulos', 'Capítulos'], ['transcripcion', 'Transcripción'], ['notas', 'Mis notas']].map(([k, l]) => `<button role="tab" data-p="${k}" class="${P.panel === k ? 'on' : ''}">${l}</button>`).join('')}</div>
        <div class="lp-pane" id="lp-pane"></div>
      </aside></div></div>`;
    P.el = el;
    $('#lp-sel', el).onchange = e => location.hash = '#clase-' + e.target.value;
    loadLesson(id).then(T => {
      if (!P.el || A.route?.h !== 'clase-' + id) return;
      if (P.T !== T) { P.gen++; stopAll(); if (P.tts) P.tts.stop().catch(() => { }); P.playing = false; P.paused = null; P.T = T; P.choice = {}; }
      P.sc = null;
      $('#lp-ticks', el).innerHTML = T.chapters.slice(1).map(c => `<i style="left:${100 * c.t / T.dur}%"></i>`).join('');
      bindControls(el); pane();
      const b = Math.min(progOf(T.id).pos || 0, T.beats.length - 1); P.bi = b; P.off = 0; show(b); setPlayUI();
      setEngine(bestEngine(), true); setCC(pref().cc !== false);
    }).catch(e => { $('#lp-stage', el).innerHTML = `<div class="v-sc v-load"><p>No se ha podido cargar la clase.</p><p class="small">${esc(e.message)}</p></div>`; });
  }
  function pane() {
    const el = P.el, box = $('#lp-pane', el), T = P.T; if (!box || !T) return;
    $$('.lp-tabs button', el).forEach(b => b.classList.toggle('on', b.dataset.p === P.panel));
    if (P.panel === 'capitulos') {
      const seen = progOf(T.id).seen || '';
      box.innerHTML = `<div class="lp-chs">${T.chapters.map((c, k) => { let d = 0, tot = 0; for (let i = c.b0; i < (T.chapters[k + 1]?.b0 ?? T.beats.length); i++) { tot++; if (seen[i] === '1') d++; } return `<button class="lp-ch ${T.beats[P.bi]?.sc.ci === k ? 'on' : ''} ${tot && d === tot ? 'done' : ''}" data-c="${k}"><span class="n num">${mmss(c.t)}</span><span class="t">${esc(c.title)}</span><span class="m">${Math.max(1, Math.round(c.dur / 60))} min${tot && d === tot ? ' · ' + ic('check') : ''}</span></button>`; }).join('')}</div>
        <div class="lp-info"><p class="small mute">${T.repaso ? 'Repaso de todos los temas de la asignatura.' : 'Clase construida solo con tus apuntes. Lo que no está en ellos aparece marcado como <b>complementario</b>.'} Duración: ${mmss(T.dur)} a velocidad 1×.</p></div>`;
      $$('.lp-ch', box).forEach(c => c.onclick = () => seek(T.chapters[+c.dataset.c].b0));
    } else if (P.panel === 'transcripcion') {
      box.innerHTML = `<input type="search" id="lp-q" placeholder="Buscar en lo que se dice…" aria-label="Buscar en la transcripción"><div class="lp-tr">${T.chapters.map((c, k) => `<h4>${esc(c.title)}</h4>` + T.beats.filter(b => b.sc.ci === k && b.text).map(b => `<p data-b="${b.i}" class="${b.i === P.bi ? 'on' : ''}"><span class="num">${mmss(b.t)}</span>${esc(plain(b.text))}</p>`).join('')).join('')}</div>`;
      $$('.lp-tr [data-b]', box).forEach(p => p.onclick = () => seek(+p.dataset.b));
      $('#lp-q', box).oninput = e => { const q = A.norm(e.target.value); $$('.lp-tr p', box).forEach(p => p.hidden = q && !A.norm(p.textContent).includes(q)); $$('.lp-tr h4', box).forEach(h => h.hidden = !!q); };
      $('.lp-tr p.on', box)?.scrollIntoView({ block: 'center' });
    } else {
      box.innerHTML = `<form id="lp-nf"><textarea id="lp-nt" rows="3" placeholder="Escribe una nota en este minuto…"></textarea><div class="row" style="margin-top:8px"><button class="btn sm pri">${ic('plus')} Guardar nota</button><button type="button" class="btn sm" id="lp-ns" title="Guarda el contenido de la diapositiva actual como nota">${ic('slides')} Guardar diapositiva</button><button type="button" class="btn sm" id="lp-nc">${ic('cards')} Flashcard</button></div></form><div id="lp-nlist" class="lp-nlist"></div>`;
      const ta = $('#lp-nt', box);
      ta.addEventListener('input', () => { if (P.playing) pause(); });
      ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); $('#lp-nf', box).requestSubmit(); } });
      $('#lp-nf', box).onsubmit = e => { e.preventDefault(); if (!ta.value.trim()) return ta.focus(); addNote(ta.value); ta.value = ''; A.toast('Nota guardada en el minuto ' + mmss(curTime()) + '.'); };
      $('#lp-ns', box).onclick = () => { const [a, b] = slideText(); addNote([a, b].filter(Boolean).join(' — ')); A.toast('Diapositiva guardada en tus notas.'); };
      $('#lp-nc', box).onclick = () => { pause(); const [f, b] = slideText(); A.U.newCard({ sid: T.sid, tid: T.repaso ? '' : 't' + T.n, front: f, back: b }); };
      renderNotes();
    }
  }
  function setCC(v) { if (!P.el) return; $('#lp-cap', P.el).classList.toggle('off', !v); const b = $('#lp-cc', P.el); b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); }
  function bindControls(el) {
    $('#lp-play', el).onclick = toggle;
    $('#lp-next', el).onclick = () => seek(P.bi + 1);
    $('#lp-prev', el).onclick = () => seek(P.bi - 1);
    $('#lp-nexts', el).onclick = () => seek(P.T.beats[P.bi].sc.b1 + 1);
    $('#lp-prevs', el).onclick = () => { const sc = P.T.beats[P.bi].sc; seek(P.bi > sc.b0 ? sc.b0 : (P.T.scenes[sc.idx - 1] || sc).b0); };
    $('#lp-thinkGo', el).onclick = () => { if (!P.waiting) return; clearInterval(P.wt); P.waiting = false; $('#lp-think', el).hidden = true; if (!P.playing) { P.playing = true; setPlayUI(); P.gen++; } next(P.bi, P.gen); };
    $('#lp-stage', el).onclick = e => { if (e.target.closest('button,a,input')) return; toggle(); };
    $('#lp-rate', el).onchange = e => { setPref({ rate: +e.target.value }); if (P.tts && P.tts.setRate) P.tts.setRate(+e.target.value).catch(() => { }); if (P.playing && P.engine !== 'claude') seek(P.bi); };
    $('#lp-engine', el).onchange = e => { const was = P.playing; P.gen++; stopAll(); if (P.tts) P.tts.stop().catch(() => { }); setEngine(e.target.value); P.paused = null; P.playing = was; setPlayUI(); if (was) run(P.gen); };
    $('#lp-cc', el).onclick = () => { const v = !(pref().cc !== false); setPref({ cc: v }); setCC(v); };
    $('#lp-full', el).onclick = () => { const p = $('#lp-player', el); try { document.fullscreenElement ? document.exitFullscreen() : p.requestFullscreen().catch(() => A.toast('La pantalla completa no está disponible aquí.')); } catch { A.toast('La pantalla completa no está disponible aquí.'); } };
    $$('.lp-tabs button', el).forEach(b => b.onclick = () => { P.panel = b.dataset.p; pane(); });
    const pr = $('#lp-prog', el); let drag = false;
    const at = e => { const r = pr.getBoundingClientRect(); const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); const t = x * P.T.dur; const k = P.T.beats.findIndex(b => b.t + b.d > t); return k < 0 ? P.T.beats.length - 1 : k; };
    pr.onpointerdown = e => { drag = true; pr.setPointerCapture(e.pointerId); const k = at(e); if (k !== P.bi) { P.bi = k; P.off = 0; show(k); } };
    pr.onpointermove = e => { if (!drag) { pr.title = mmss(P.T.beats[at(e)].t); return; } const k = at(e); if (k !== P.bi) { P.bi = k; P.off = 0; show(k); } };
    pr.onpointerup = e => { if (!drag) return; drag = false; seek(at(e)); };
    pr.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); seek(P.bi + (e.key === 'ArrowRight' ? 1 : -1)); } };
  }
  document.addEventListener('keydown', e => {
    if (!P.el || !A.route || A.route.base !== 'clase' || !P.T) return;
    if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
    if (e.metaKey || e.ctrlKey || e.altKey || $('#modal.on')) return;
    const k = e.key.toLowerCase();
    if (k === ' ' || k === 'k') { e.preventDefault(); toggle(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); e.shiftKey ? $('#lp-nexts', P.el).click() : seek(P.bi + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); e.shiftKey ? $('#lp-prevs', P.el).click() : seek(P.bi - 1); }
    else if (k === 'n') { e.preventDefault(); if (P.playing) pause(); P.panel = 'notas'; pane(); $('#lp-nt', P.el)?.focus(); }
    else if (k === 'c') $('#lp-cc', P.el).click();
    else if (k === 'f') $('#lp-full', P.el).click();
  });
  // Al salir de la clase: parar y guardar
  addEventListener('hashchange', () => { if (!/^#clase-/.test(location.hash) && P.T) { pause(); P.gen++; stopAll(); if (P.tts) P.tts.stop().catch(() => { }); flushTime(true); flushProg(); P.el = null; } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { flushTime(true); flushProg(); } });

  /* ---------- listado de clases ---------- */
  function lessonRow(x) {
    const p = pctOf(x.id);
    return `<a class="cl-row" href="#clase-${x.id}"><span class="pl">${ic(p >= 95 ? 'check' : 'play')}</span><div class="t"><b>${esc(x.t.label)} · ${esc(x.t.title)}</b><small>${Math.round(x.m.dur / 60)} min · ${x.m.ch} capítulos${x.m.q ? ' · ' + x.m.q + ' preguntas' : ''}</small></div><div class="pb"><i style="width:${p}%"></i></div><span class="num small mute">${p} %</span></a>`;
  }
  A.lessonList = (sid) => {
    const ls = lessonsOf(sid);
    if (!ls.length) return '<p class="small mute">Clases de esta asignatura en preparación.</p>';
    const tot = ls.reduce((a, x) => a + x.m.dur, 0);
    return `<div class="cl-list">${ls.map(lessonRow).join('')}<a class="cl-row rep" href="#clase-${sid}-repaso"><span class="pl">${ic('repeat')}</span><div class="t"><b>Repaso exprés</b><small>Conceptos clave, trampas y preguntas de todos los temas, seguidos</small></div></a></div><p class="small mute" style="margin:10px 0 0">${ls.length} clases · ${A.fmin(tot / 60)} en total a velocidad 1×</p>`;
  };
  function resume() {
    const ps = S.all('lprog').filter(p => p.at && MAN()[p.id] && !p.done).sort((a, b) => b.at - a.at);
    return ps[0] || null;
  }
  A.V.clases = (el, r) => {
    const only = r.sid;
    const subs = only ? [A.byId[only]] : L().ordered();
    const rs = resume();
    const all = Object.values(MAN()), tot = all.reduce((a, m) => a + m.dur, 0);
    el.innerHTML = `<div class="ph"><div><h1>Clases</h1><p>${all.length} clases narradas, una por tema, hechas solo con tus apuntes · ${A.fmin(tot / 60)} en total. Lo complementario va siempre marcado.</p></div>${rs ? `<a class="btn pri" href="#clase-${rs.id}">${ic('play')} Continuar: ${esc(A.byId[rs.sid]?.short || '')} · ${esc(A.tLabel(rs.sid, 't' + rs.n) || '')}</a>` : ''}</div>
      ${only ? `<p><a href="#clases" class="small mute">${ic('left')} Todas las asignaturas</a></p>` : ''}
      <div class="grid g2">${subs.map(s => { const d = L().daysTo(s.id); return `<div class="card" style="--c:${s.color}"><div class="ch"><h3><i class="sdot"></i> ${esc(s.name)}</h3><span class="small mute">${d >= 0 ? 'examen en ' + d + ' días' : ''}</span></div>${A.lessonList(s.id)}</div>`; }).join('')}</div>
      <div class="card" style="margin-top:16px"><div class="ch"><h3>Cómo sacarles partido</h3></div><ol class="small" style="margin:0;padding-left:18px;line-height:1.7"><li><b>Mira la clase</b> antes de leer el tema: las ideas aparecen a medida que se explican.</li><li><b>Responde</b> las preguntas antes de la solución; las de tipo test se pueden pulsar.</li><li><b>Escribe</b> en «Mis notas»: la clase se pausa y la nota queda en su minuto. Con «Flashcard» conviertes la diapositiva en tarjeta.</li><li>El tiempo que ves cuenta como estudio, y al terminar puedes marcar el tema como «estudiando» para que entre en los repasos.</li><li>La víspera del examen, pon el <b>repaso exprés</b> de la asignatura.</li></ol></div>`;
  };
  A.V.clase = (el, r) => lessonView(el, r.id);
}
