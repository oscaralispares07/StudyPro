/* Centro de estudio: lector, editor, flashcards, tests, desarrollo, errores, dominio, repasos, concentración */
{
  const A = window.A, { $, $$, esc, ic, S } = A;
  const L = () => A.L, U = () => A.U;
  const TOOLS = [
    ['', 'Resumen', 'home'], ['lector', 'Lector', 'book'], ['apuntes', 'Editor de apuntes', 'pen'], ['flashcards', 'Flashcards', 'cards'], ['tests', 'Tests', 'quiz'],
    ['desarrollo', 'Desarrollo', 'edit'], ['errores', 'Errores', 'alert'], ['dominio', 'Dominio', 'target'], ['repasos', 'Repasos', 'repeat'], ['concentracion', 'Concentración', 'timer']
  ];
  const ST = A.ST = {};

  A.V.estudio = (el, r) => {
    const sec = r.sec || '';
    el.innerHTML = `<div class="ph"><div><h1>Centro de estudio</h1><p>Todas las herramientas, conectadas con tus 6 asignaturas y sus temas.</p></div></div>
      <nav class="stabs" aria-label="Herramientas">${TOOLS.map(([k, l]) => `<a href="#estudio${k ? '-' + k : ''}" class="${k === sec ? 'on' : ''}">${l}</a>`).join('')}</nav><div id="stv"></div>`;
    const v = $('#stv', el);
    const pre = A.studyPre || {}; A.studyPre = null;
    ({ '': home, lector, apuntes, flashcards: () => ST.flash(v, pre), tests: () => ST.tests(v, pre), desarrollo, errores, dominio, repasos, concentracion })[sec]?.(v, r, pre);
  };

  function home(v) {
    const n = { notes: S.all('notes').length, cards: S.all('cards').length, due: L().cardsDue().length, qs: S.all('qs').length, open: S.all('qs').filter(q => q.type === 'open').length, err: errorList().length, rev: L().reviewsDue().length, today: L().minToday() };
    const w = L().weak().slice(0, 5);
    v.innerHTML = `<div class="grid g-dash"><div class="stack">
      <div class="quick" style="grid-template-columns:repeat(auto-fill,minmax(170px,1fr))">
        <a href="#estudio-lector">${ic('book')}Lector<em>Apuntes y documentos</em></a>
        <a href="#estudio-apuntes">${ic('pen')}Editor de apuntes<em>${n.notes} apuntes</em></a>
        <a href="#estudio-flashcards">${ic('cards')}Flashcards<em>${n.due} para hoy de ${n.cards}</em></a>
        <a href="#estudio-tests">${ic('quiz')}Tests<em>${n.qs} preguntas</em></a>
        <a href="#estudio-desarrollo">${ic('edit')}Desarrollo<em>${n.open} preguntas abiertas</em></a>
        <a href="#estudio-errores">${ic('alert')}Errores<em>${n.err} por corregir</em></a>
        <a href="#estudio-dominio">${ic('target')}Dominio<em>Mapa de temas</em></a>
        <a href="#estudio-repasos">${ic('repeat')}Repasos<em>${n.rev} para hoy</em></a>
        <a href="#estudio-concentracion">${ic('timer')}Concentración<em>${A.fh(n.today)} hoy</em></a></div>
      <div class="card"><div class="ch"><h3>Temas que necesitan repaso</h3><a class="lnk" href="#estudio-dominio">Ver todos →</a></div>
        ${w.length ? `<div class="list">${w.map(x => `<a class="li" href="#${x.sid}-tema-${x.tid.slice(1)}" style="--c:${A.byId[x.sid].color}"><i class="sdot"></i><div class="t"><b>${esc(A.tLabel(x.sid, x.tid))}</b><small>${esc(A.byId[x.sid].short)} · ${esc(x.why.join(', '))}</small></div></a>`).join('')}</div>` : '<p class="small mute">Nada urgente.</p>'}
        <p class="tiny mute" style="margin:10px 0 0">Se calcula con el estado de cada tema, tus fallos en preguntas, los repasos pendientes y los días que faltan para el examen.</p></div></div>
      <div class="stack">${recoCard()}</div></div>`;
    bindReco(v);
  }

  /* Recomendación: algoritmo propio + opción de pedírsela a Claude */
  function recoCard() {
    return `<div class="card"><div class="ch"><h3>¿Qué estudio ahora?</h3></div>
      <div class="row" style="flex-wrap:nowrap"><label class="f" style="flex:1">Tiempo disponible<select id="rc-min"><option value="30">30 min</option><option value="60" selected>1 hora</option><option value="120">2 horas</option><option value="180">3 horas</option></select></label></div>
      <div class="row" style="margin-top:10px"><button class="btn" id="rc-go">${ic('target')} Recomendar</button><button class="btn ai needs-ai" id="rc-ai">${ic('spark')} Preguntar a Claude</button></div><div id="rc-out" style="margin-top:12px"></div></div>`;
  }
  function recoCtx(min) {
    const t = A.today();
    return {
      hoy: t, minutos_disponibles: min,
      examenes: A.SUBJ.map(s => ({ asignatura: s.name, fecha: L().examOf(s.id).date, dias: L().daysTo(s.id) })).filter(x => x.dias >= 0),
      temas: A.SUBJ.flatMap(s => A.topicsOf(s.id).map(tp => { const st = L().tstate(s.id, tp.id); const at = S.all('attempts').filter(a => a.sid === s.id && a.tid === tp.id); return { asignatura: s.short, tema: tp.label + ' ' + tp.title, estado: st.st, repaso_pendiente: !!(st.next && st.next <= t), fallos: at.filter(a => !a.ok).length, respuestas: at.length }; })),
      flashcards_pendientes: L().cardsDue().length,
      plan_de_hoy: (L().plan().find(d => d.day === t)?.blocks || []).map(b => ({ asignatura: A.byId[b.sid].short, minutos: b.min, temas: b.items.map(i => A.tLabel(b.sid, i.tid)) }))
    };
  }
  function bindReco(v) {
    $('#rc-go', v).onclick = () => {
      let left = +$('#rc-min', v).value; const out = [];
      const cards = L().cardsDue();
      if (cards.length) { const m = Math.min(left, Math.max(10, Math.round(cards.length * 0.5))); out.push([m, 'Flashcards pendientes', `${cards.length} tarjetas`, '#estudio-flashcards']); left -= m; }
      for (const w of L().weak()) { if (left < 15) break; const m = Math.min(left, 45); out.push([m, A.tLabel(w.sid, w.tid), A.byId[w.sid].short + ' · ' + w.why.join(', '), `#${w.sid}-tema-${w.tid.slice(1)}`]); left -= m; }
      $('#rc-out', v).innerHTML = out.length ? `<div class="list">${out.map(([m, t, s, h]) => `<a class="li" href="${h}"><span class="num small" style="width:56px">${m} min</span><div class="t"><b>${esc(t)}</b><small>${esc(s)}</small></div></a>`).join('')}</div>` : '<p class="small mute">Todo al día.</p>';
    };
    $('#rc-ai', v).onclick = () => U().aiStream('Qué estudiar ahora', (on, sig) => A.AI.recommend(recoCtx(+$('#rc-min', v).value), on, sig), {});
  }

  /* Lector */
  function lector(v) {
    const sid = A.lectorSid || A.ctx.sid || L().ordered()[0].id;
    const s = A.byId[sid];
    const files = S.all('files').filter(f => f.sid === sid);
    v.innerHTML = `<div class="seg" style="margin-bottom:16px">${A.SUBJ.map(x => `<button data-s="${x.id}" class="${x.id === sid ? 'on' : ''}">${esc(x.short)}</button>`).join('')}</div>
      <div class="grid g2"><div class="card" style="--c:${s.color}"><div class="ch"><h3>Apuntes de ${esc(s.short)}</h3><a class="lnk" href="#${sid}-apuntes">Documento completo →</a></div>
        <div class="list">${A.topicsOf(sid).map(t => `<a class="li" href="#${sid}-tema-${t.n}"><span class="n num small" style="color:${s.color};width:28px">${t.n}</span><div class="t"><b>${esc(t.title)}</b><small>${t.subs.length} apartados</small></div>${ic('right')}</a>`).join('')}
        ${A.resOf(sid).map(r => `<a class="li" href="#${sid}-apuntes" data-sub="${esc(r.title)}">${ic('book')}<div class="t"><b>${esc(r.title)}</b><small>Recurso</small></div></a>`).join('')}</div></div>
      <div class="card"><div class="ch"><h3>Documentos</h3><button class="btn sm" id="lx-up">${ic('up')} Subir</button></div>
        ${files.length ? `<div class="list">${files.map(f => `<a class="li" href="#" data-open="${f.id}">${ic('file')}<div class="t"><b>${esc(f.name)}</b><small>${esc(A.tLabel(sid, f.tid) || 'Sin tema')} · ${A.fsize(f.size)}</small></div></a>`).join('')}</div>` : '<p class="small mute" style="margin:0">Sube PDFs, Word o presentaciones para leerlos aquí con subrayado y notas.</p>'}</div></div>`;
    $$('[data-s]', v).forEach(b => b.onclick = () => { A.lectorSid = b.dataset.s; lector(v); });
    $('#lx-up', v).onclick = () => U().upload({ sid });
  }

  /* Editor de apuntes: listado */
  function apuntes(v) {
    const f = A.noteF || { sid: '', q: '' };
    const ns = S.all('notes').filter(n => (!f.sid || n.sid === f.sid) && (!f.q || A.norm(n.title + ' ' + n.body).includes(A.norm(f.q)))).sort((a, b) => b.upd - a.upd);
    v.innerHTML = `<div class="row" style="margin-bottom:16px"><select id="nf-s" style="width:auto">${A.subjOpts(f.sid, 'Todas las asignaturas')}</select><input type="search" id="nf-q" placeholder="Buscar en tus apuntes" value="${esc(f.q)}" style="max-width:320px"><span class="sp"></span><button class="btn pri" id="nf-new">${ic('plus')} Nuevo apunte</button></div>
      ${ns.length ? `<div class="tcards">${ns.map(n => `<a class="tcard" href="#nota-${n.id}" style="--c:${A.byId[n.sid]?.color || 'var(--mute)'};min-height:130px"><span class="n">${esc(A.byId[n.sid]?.short || 'General')}${n.tid ? ' · ' + esc(A.topic(n.sid, n.tid)?.label || '') : ''} · ${n.kind === 'summary' ? 'Resumen' : 'Apunte'}</span><h3>${esc(n.title)}</h3><p class="small mute" style="margin:0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical">${esc(n.body.replace(/[#*>`|]/g, ' ').slice(0, 220))}</p><div class="ft tiny mute">${A.ago(n.upd)}${n.src === 'ia' ? ' · generado con Claude' : ''}</div></a>`).join('')}</div>`
        : `<div class="empty">${ic('pen')}<p>${f.q || f.sid ? 'No hay apuntes con ese filtro.' : 'Escribe tus propios apuntes en Markdown, con fórmulas y tablas, vinculados a una asignatura y un tema.'}</p></div>`}`;
    $('#nf-s', v).onchange = e => { A.noteF = Object.assign({}, f, { sid: e.target.value }); apuntes(v); };
    $('#nf-q', v).oninput = A.debounce(e => { A.noteF = Object.assign({}, f, { q: e.target.value }); apuntes(v); setTimeout(() => { const i = $('#nf-q', v); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }, 0); }, 250);
    $('#nf-new', v).onclick = () => U().newNote({ sid: f.sid });
  }

  /* Editor de un apunte */
  A.V.nota = (el, r) => {
    const n = S.get('notes', r.id);
    if (!n) { el.innerHTML = `<div class="empty">${ic('pen')}<p>Este apunte no existe o se ha eliminado.</p><a class="btn" href="#estudio-apuntes">Volver</a></div>`; return; }
    S.touch('note', 'nota-' + n.id, n.title, n.sid);
    const mode = A.edMode || (innerWidth > 1000 ? 'split' : 'write');
    el.className = 'full';
    el.innerHTML = `<div class="row" style="margin-bottom:12px"><a class="btn sm ghost" href="#estudio-apuntes">${ic('left')} Apuntes</a><span class="sp"></span><span class="small mute" id="ed-st">Guardado</span>
      <div class="seg" id="ed-m"><button data-m="write">Escribir</button><button data-m="split">Dividido</button><button data-m="read">Leer</button></div>
      <button class="btn sm ai needs-ai" id="ed-ai">${ic('spark')} IA</button><button class="ibtn sm" id="ed-dl" aria-label="Descargar">${ic('down')}</button><button class="ibtn sm" id="ed-del" aria-label="Eliminar">${ic('trash')}</button></div>
      <input type="text" id="ed-title" value="${esc(n.title)}" aria-label="Título" style="font-size:clamp(22px,3vw,30px);font-weight:600;border:0;background:transparent;padding:4px 0;letter-spacing:-.02em;box-shadow:none">
      <div class="row" style="margin:6px 0 12px"><select id="ed-sid" style="width:auto">${A.subjOpts(n.sid, 'General')}</select><select id="ed-tid" style="width:auto">${A.topicOpts(n.sid, n.tid)}</select><select id="ed-kind" style="width:auto"><option value="note" ${n.kind !== 'summary' ? 'selected' : ''}>Apunte</option><option value="summary" ${n.kind === 'summary' ? 'selected' : ''}>Resumen</option></select></div>
      <div class="row" id="ed-tb" style="gap:2px;margin-bottom:8px">${[['**', '**', 'Negrita', 'B'], ['*', '*', 'Cursiva', 'I'], ['\n## ', '', 'Título', 'H'], ['\n- ', '', 'Lista', '•'], ['\n1. ', '', 'Lista numerada', '1.'], ['\n> ', '', 'Cita', '❝'], ['`', '`', 'Código', '<>'], ['\n```latex\n', '\n```\n', 'Fórmula', '∑'], ['\n| Concepto | Detalle |\n| --- | --- |\n| ', ' |  |\n', 'Tabla', '▦']].map(([a, b, t, l], i) => `<button class="btn sm ghost" data-tb="${i}" title="${t}" aria-label="${t}">${esc(l)}</button>`).join('')}</div>
      <div id="ed-b" style="display:grid;gap:16px;grid-template-columns:${mode === 'split' ? 'minmax(0,1fr) minmax(0,1fr)' : 'minmax(0,1fr)'}">
        <textarea id="ed-body" ${mode === 'read' ? 'hidden' : ''} style="min-height:62vh;font:15px/1.6 var(--fm);padding:16px" placeholder="Escribe en Markdown: ## títulos, **negrita**, - listas, tablas y fórmulas en bloques latex">${esc(n.body)}</textarea>
        <div class="paper" id="ed-prev" ${mode === 'write' ? 'hidden' : ''} style="max-width:none;min-height:62vh"></div></div>
      <p class="tiny mute" id="ed-wc"></p>`;
    const body = $('#ed-body', el), prev = $('#ed-prev', el), st = $('#ed-st', el);
    $$('#ed-m button', el).forEach(b => { b.classList.toggle('on', b.dataset.m === mode); b.onclick = () => { A.edMode = b.dataset.m; A.V.nota(el, r); }; });
    const marks = () => S.all('marks').filter(m => m.doc === 'note:' + n.id);
    const preview = A.debounce(() => { if (!prev.hidden) A.render(prev, body.value || '*Vacío*', { marks: marks() }); }, 250);
    const wc = () => $('#ed-wc', el).textContent = (body.value.trim().split(/\s+/).filter(Boolean).length) + ' palabras';
    const save = A.debounce(() => { S.patch('notes', n.id, { title: $('#ed-title', el).value || 'Sin título', body: body.value, sid: $('#ed-sid', el).value, tid: $('#ed-tid', el).value, kind: $('#ed-kind', el).value }); st.textContent = 'Guardado'; }, 500);
    const dirty = () => { st.textContent = 'Guardando…'; save(); };
    body.oninput = () => { dirty(); preview(); wc(); };
    $('#ed-title', el).oninput = dirty;
    $('#ed-sid', el).onchange = e => { $('#ed-tid', el).innerHTML = A.topicOpts(e.target.value, ''); dirty(); };
    $('#ed-tid', el).onchange = dirty; $('#ed-kind', el).onchange = dirty;
    const TB = [['**', '**'], ['*', '*'], ['\n## ', ''], ['\n- ', ''], ['\n1. ', ''], ['\n> ', ''], ['`', '`'], ['\n```latex\n', '\n```\n'], ['\n| Concepto | Detalle |\n| --- | --- |\n| ', ' |  |\n']];
    $$('[data-tb]', el).forEach(b => b.onclick = () => {
      const [a, z] = TB[+b.dataset.tb], s0 = body.selectionStart, s1 = body.selectionEnd, sel = body.value.slice(s0, s1);
      body.setRangeText(a + sel + z, s0, s1, 'end'); if (!sel) body.selectionStart = body.selectionEnd = s0 + a.length;
      body.focus(); dirty(); preview();
    });
    body.onkeydown = e => { if ((e.metaKey || e.ctrlKey) && e.key === 'b') { e.preventDefault(); $('[data-tb="0"]', el).click(); } if ((e.metaKey || e.ctrlKey) && e.key === 'i') { e.preventDefault(); $('[data-tb="1"]', el).click(); } };
    $('#ed-del', el).onclick = async () => { if (await A.confirmDlg('Eliminar apunte', '¿Eliminar «' + n.title + '»?')) { const o = S.del('notes', n.id); location.hash = 'estudio-apuntes'; A.toast('Apunte eliminado', { label: 'Deshacer', fn: () => S.restore('notes', o) }); } };
    $('#ed-dl', el).onclick = () => S.download(($('#ed-title', el).value || 'apunte').replace(/[\\/:*?"<>|]/g, '') + '.md', new Blob([body.value], { type: 'text/markdown' }));
    $('#ed-ai', el).onclick = () => U().aiMenu({ title: $('#ed-title', el).value, sid: $('#ed-sid', el).value, tid: $('#ed-tid', el).value, text: body.value, src: 'note:' + n.id });
    if (!prev.hidden) { A.render(prev, body.value || '*Vacío*', { marks: marks() }); U().selectionTools(prev, 'note:' + n.id, { sid: n.sid, tid: n.tid }, () => A.applyMarks(prev, marks())); }
    wc();
  };

  /* ---------- Flashcards ---------- */
  ST.flash = (v, o = {}) => {
    const f = Object.assign({ sid: o.sid || '', tid: o.tid || '' }, A.flashF?.[o.sid || '_'] || {}, o.tid ? { tid: o.tid } : {});
    const all = S.all('cards').filter(c => (!f.sid || c.sid === f.sid) && (!f.tid || c.tid === f.tid));
    const due = all.filter(c => !c.due || c.due <= A.today());
    const set = ch => { A.flashF = Object.assign({}, A.flashF, { [o.sid || '_']: Object.assign({}, f, ch) }); ST.flash(v, { sid: o.sid }); };
    v.innerHTML = `<div class="row" style="margin-bottom:16px">${o.sid ? '' : `<select id="ff-s" style="width:auto">${A.subjOpts(f.sid, 'Todas las asignaturas')}</select>`}${f.sid ? `<select id="ff-t" style="width:auto">${A.topicOpts(f.sid, f.tid, 'Todos los temas')}</select>` : ''}<span class="sp"></span>
      <button class="btn" id="ff-new">${ic('plus')} Nueva</button>${f.sid && f.tid ? `<button class="btn" id="ff-tab">${ic('grid')} De las tablas</button><button class="btn ai needs-ai" id="ff-ai">${ic('spark')} Generar</button>` : ''}</div>
      <div class="grid g3" style="margin-bottom:16px"><div class="card"><div class="small mute">Para repasar hoy</div><div class="score" style="font-size:44px;color:var(--acc-ink)">${due.length}</div></div>
        <div class="card"><div class="small mute">En el mazo</div><div class="score" style="font-size:44px">${all.length}</div></div>
        <div class="card"><div class="small mute">Consolidadas (caja 3+)</div><div class="score" style="font-size:44px">${all.filter(c => (c.box || 0) >= 3).length}</div></div></div>
      ${due.length ? `<button class="btn acc" id="ff-go" style="min-height:52px;width:100%;font-size:16px;margin-bottom:16px">${ic('play')} Empezar repaso (${due.length})</button>` : ''}
      ${all.length ? `<div class="card p0"><div class="tw2"><table class="dtable"><thead><tr><th style="padding-left:16px">Anverso</th><th>Tema</th><th>Próximo</th><th></th></tr></thead><tbody>${all.slice(0, 300).map(c => `<tr><td style="padding-left:16px">${esc(c.front.slice(0, 110))}</td><td class="small mute">${esc(A.byId[c.sid]?.short || '')} ${esc(A.topic(c.sid, c.tid)?.label || '')}</td><td class="small num">${c.due ? A.fdate(c.due) : 'hoy'}</td><td style="white-space:nowrap"><button class="ibtn sm" data-e="${c.id}" aria-label="Editar">${ic('edit')}</button><button class="ibtn sm" data-d="${c.id}" aria-label="Eliminar">${ic('trash')}</button></td></tr>`).join('')}</tbody></table></div></div>`
        : `<div class="empty">${ic('cards')}<p>No hay flashcards${f.sid ? ' en este filtro' : ''}. Créalas a mano, desde las tablas de tus apuntes o con Claude desde cada tema.</p></div>`}`;
    $('#ff-s', v)?.addEventListener('change', e => set({ sid: e.target.value, tid: '' }));
    $('#ff-t', v)?.addEventListener('change', e => set({ tid: e.target.value }));
    $('#ff-new', v).onclick = () => U().newCard({ sid: f.sid || undefined, tid: f.tid });
    $('#ff-tab', v)?.addEventListener('click', () => A.tableCards(f.sid, A.topic(f.sid, f.tid)));
    $('#ff-ai', v)?.addEventListener('click', () => { const t = A.topic(f.sid, f.tid); U().runAi('cards', { title: t.label + ' · ' + t.title, sid: f.sid, tid: t.id, text: t.body }); });
    $('#ff-go', v)?.addEventListener('click', () => review(v, due, () => ST.flash(v, o)));
    $$('[data-e]', v).forEach(b => b.onclick = () => U().newCard(S.get('cards', b.dataset.e)));
    $$('[data-d]', v).forEach(b => b.onclick = () => { const x = S.del('cards', b.dataset.d); A.toast('Flashcard eliminada', { label: 'Deshacer', fn: () => S.restore('cards', x) }); });
  };
  function review(v, list, done) {
    A.route.hold = true;
    const q = [...list].sort(() => Math.random() - 0.5);
    let i = 0, ok = 0;
    const show = () => {
      if (i >= q.length) { A.route.hold = false; v.innerHTML = `<div class="card" style="text-align:center;padding:40px"><div class="score">${ok}/${q.length}</div><p class="mute">tarjetas recordadas a la primera</p><button class="btn pri" id="fr-end">Terminar</button></div>`; $('#fr-end', v).onclick = done; return; }
      const c = q[i], s = A.byId[c.sid];
      v.innerHTML = `<div class="row" style="max-width:640px;margin:0 auto 12px"><span class="small mute">${i + 1} de ${q.length}</span><span class="sp"></span><button class="btn sm ghost" id="fr-x">Salir</button></div>
        <div class="bar" style="max-width:640px;margin:0 auto 16px;--c:var(--acc)"><i style="width:${i / q.length * 100}%"></i></div>
        <div class="fc-wrap"><div class="fc" id="fc" style="--c:${s?.color}" tabindex="0" role="button" aria-label="Girar tarjeta"><div class="front"><small>${esc(s?.short || '')} ${esc(A.topic(c.sid, c.tid)?.label || '')}</small><div class="fcx" id="fx"></div></div><div class="back"><small>Respuesta</small><div class="fcx" id="bx"></div></div></div></div>
        <p class="small mute" style="text-align:center;margin:12px 0 0" id="fr-h">Pulsa la tarjeta o la barra espaciadora para ver la respuesta</p>
        <div class="grades" id="fr-g" hidden><button class="btn" data-g="0">Otra vez<small>hoy</small></button><button class="btn" data-g="1">Difícil<small>1 día</small></button><button class="btn" data-g="2">Bien<small>${[1, 3, 7, 14, 30, 30][Math.min(5, (c.box || 0) + 1)]} días</small></button><button class="btn" data-g="3">Fácil<small>${[1, 3, 7, 14, 30, 30][Math.min(5, (c.box || 0) + 2)]} días</small></button></div>`;
      A.render($('#fx', v), c.front); A.render($('#bx', v), c.back);
      const fc = $('#fc', v);
      const flip = () => { fc.classList.toggle('flip'); $('#fr-g', v).hidden = false; $('#fr-h', v).hidden = true; };
      fc.onclick = flip;
      $$('[data-g]', v).forEach(b => b.onclick = () => { const g = +b.dataset.g; L().gradeCard(c, g); if (g >= 2) ok++; if (g === 0) q.push(c); i++; show(); });
      $('#fr-x', v).onclick = () => { A.route.hold = false; done(); };
    };
    const kd = e => { if (!document.body.contains(v) || !$('#fc', v)) return removeEventListener('keydown', kd); if (e.target.closest('input,textarea')) return; if (e.key === ' ') { e.preventDefault(); $('#fc', v).click(); } else if (/^[1-4]$/.test(e.key) && !$('#fr-g', v).hidden) $(`[data-g="${+e.key - 1}"]`, v).click(); };
    addEventListener('keydown', kd);
    show();
  }

  /* ---------- Banco de preguntas ---------- */
  ST.bank = (v, o = {}) => {
    const f = Object.assign({ tid: '', type: '' }, A.bankF?.[o.sid] || {});
    const qs = S.all('qs').filter(q => q.sid === o.sid && (!f.tid || q.tid === f.tid) && (!f.type || q.type === f.type)).sort((a, b) => (a.tid || '').localeCompare(b.tid || '') || a.created - b.created);
    const set = ch => { A.bankF = Object.assign({}, A.bankF, { [o.sid]: Object.assign({}, f, ch) }); ST.bank(v, o); };
    v.innerHTML = `<div class="row" style="margin-bottom:12px"><select id="bf-t" style="width:auto">${A.topicOpts(o.sid, f.tid, 'Todos los temas')}</select><select id="bf-y" style="width:auto"><option value="">Todos los tipos</option><option value="mc" ${f.type === 'mc' ? 'selected' : ''}>Tipo test</option><option value="tf" ${f.type === 'tf' ? 'selected' : ''}>Verdadero/falso</option><option value="open" ${f.type === 'open' ? 'selected' : ''}>Desarrollo</option></select><span class="sp"></span>
      <button class="btn" id="bq-new">${ic('plus')} Pregunta</button>${f.tid ? `<button class="btn ai needs-ai" id="bq-ai">${ic('spark')} Generar del tema</button>` : ''}${qs.length ? `<button class="btn pri" id="bq-test">${ic('play')} Hacer test</button>` : ''}</div>
      ${qs.length ? qs.map((q, i) => `<div class="q"><div class="qh"><b>${i + 1}</b><p>${esc(q.q)}</p><span class="tag">${q.type === 'mc' ? 'Test' : q.type === 'tf' ? 'V/F' : 'Desarrollo'}</span>${q.src === 'ia' ? '<span class="ai-tag">' + ic('spark') + '</span>' : ''}<button class="ibtn sm" data-e="${q.id}" aria-label="Editar">${ic('edit')}</button><button class="ibtn sm" data-d="${q.id}" aria-label="Eliminar">${ic('trash')}</button></div>
        <div class="small mute">${esc(A.tLabel(q.sid, q.tid) || 'Sin tema')} · ${q.type === 'mc' ? 'Correcta: ' + esc((q.options || [])[q.answer] || '') : q.type === 'tf' ? (q.answer ? 'Verdadero' : 'Falso') : 'Respuesta modelo: ' + esc(String(q.answer || '').slice(0, 140))}</div></div>`).join('')
        : `<div class="empty">${ic('quiz')}<p>No hay preguntas${f.tid || f.type ? ' con este filtro' : ''}. Escríbelas tú o elige un tema y genéralas con Claude a partir de tus apuntes.</p></div>`}`;
    $('#bf-t', v).onchange = e => set({ tid: e.target.value });
    $('#bf-y', v).onchange = e => set({ type: e.target.value });
    $('#bq-new', v).onclick = () => U().newQuestion({ sid: o.sid, tid: f.tid });
    $('#bq-ai', v)?.addEventListener('click', () => { const t = A.topic(o.sid, f.tid); U().runAi('questions', { title: t.label + ' · ' + t.title, sid: o.sid, tid: t.id, text: t.body }); });
    $('#bq-test', v)?.addEventListener('click', () => { A.studyPre = { sid: o.sid, tid: f.tid }; location.hash = 'estudio-tests'; });
    $$('[data-e]', v).forEach(b => b.onclick = () => U().newQuestion(S.get('qs', b.dataset.e)));
    $$('[data-d]', v).forEach(b => b.onclick = () => { const x = S.del('qs', b.dataset.d); A.toast('Pregunta eliminada', { label: 'Deshacer', fn: () => S.restore('qs', x) }); });
  };

  /* ---------- Tests ---------- */
  ST.tests = (v, o = {}) => {
    const sid = o.sid || A.testSid || '';
    const pool = S.all('qs').filter(q => !sid || q.sid === sid);
    const hist = S.all('sims').filter(x => x.kind === 'test' && (!sid || x.sid === sid)).sort((a, b) => b.created - a.created).slice(0, 8);
    v.innerHTML = `<div class="grid g-dash"><div class="card"><div class="ch"><h3>Test personalizado</h3></div>
      <form id="tq" class="stack" style="gap:12px">
        ${o.sid && !A.route.base.startsWith('estudio') ? '' : `<label class="f">Asignatura<select id="tq-s" name="sid">${A.subjOpts(sid, 'Todas')}</select></label>`}
        ${sid ? `<div class="f"><span class="small mute" style="font-weight:500">Temas</span><div class="row" style="gap:6px 14px">${A.topicsOf(sid).map(t => `<label class="chk small"><input type="checkbox" name="t-${t.id}" ${!o.tid || o.tid === t.id ? 'checked' : ''}>${esc(t.label)}</label>`).join('')}</div></div>` : ''}
        <div class="frow"><label class="f">Tipo<select id="tq-y" name="type"><option value="">Todos</option><option value="mc">Tipo test</option><option value="tf">Verdadero/falso</option><option value="open">Desarrollo</option></select></label>
        <label class="f">Número de preguntas<input type="number" id="tq-n" name="n" min="1" max="100" value="10"></label></div>
        <label class="chk"><input type="checkbox" name="weak" id="tq-w" checked> Priorizar preguntas falladas y temas flojos</label>
        <label class="chk"><input type="checkbox" name="onlyErr" id="tq-e"> Solo preguntas que he fallado</label>
        <button class="btn pri" ${pool.length ? '' : 'disabled'}>${ic('play')} Empezar test (${pool.length} disponibles)</button>
      </form>${pool.length ? '' : `<p class="small mute">Aún no hay preguntas${sid ? ' en ' + esc(A.byId[sid].short) : ''}. Añádelas en «Preguntas de examen» de cada asignatura.</p>`}</div>
      <div class="card"><div class="ch"><h3>Historial</h3></div>${hist.length ? `<div class="list">${hist.map(h => `<div class="li"><div class="t"><b>${esc(A.byId[h.sid]?.short || 'Varias')} · ${h.n} preguntas</b><small>${A.ago(h.created)}</small></div><span class="num">${h.score.toFixed(1).replace('.', ',')}/10</span></div>`).join('')}</div>` : '<p class="small mute" style="margin:0">Sin tests todavía.</p>'}</div></div>`;
    $('#tq-s', v)?.addEventListener('change', e => { A.testSid = e.target.value; ST.tests(v, { sid: o.sid && !A.route.base.startsWith('estudio') ? o.sid : '' }); });
    $('#tq', v).onsubmit = e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const tids = sid ? A.topicsOf(sid).filter(t => fd.get('t-' + t.id)).map(t => t.id) : null;
      const type = fd.get('type'), n = +fd.get('n') || 10;
      const att = S.all('attempts');
      const failed = new Set(att.filter(a => !a.ok && a.qid).map(a => a.qid));
      let qs = pool.filter(q => (!tids || !q.tid || tids.includes(q.tid)) && (!type || q.type === type) && (!fd.get('onlyErr') || failed.has(q.id)));
      if (!qs.length) return A.toast('No hay preguntas con esos filtros');
      const w = fd.get('weak') ? new Map(L().weak().map(x => [x.sid + x.tid, x.score])) : new Map();
      qs = qs.map(q => [q, Math.random() + (failed.has(q.id) ? 2 : 0) + (w.get(q.sid + q.tid) || 0) * 0.3]).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]);
      runQuiz(v, qs, { title: 'Test', sid, onEnd: () => ST.tests(v, o) });
    };
  };

  /* Motor de preguntas compartido (tests y simulacros) */
  const runQuiz = ST.runQuiz = (v, qs, o = {}) => {
    A.route.hold = true;
    const t0 = Date.now();
    let timer = null;
    v.innerHTML = `<div class="row" style="margin-bottom:12px;position:sticky;top:110px;z-index:5;background:var(--bg);padding:8px 0"><h2 style="font-size:20px">${esc(o.title || 'Test')}</h2><span class="sp"></span>${o.minutes ? `<span class="pill solid num" id="qz-t" style="--c:var(--ink)"></span>` : ''}<button class="btn sm ghost" id="qz-x">Salir</button><button class="btn sm pri" id="qz-done">Corregir</button></div>
      ${qs.map((q, i) => `<div class="q" data-q="${i}"><div class="qh"><b>${i + 1}</b><p>${esc(q.q)}</p>${o.sid ? '' : `<span class="pill" style="--c:${A.byId[q.sid]?.color}">${esc(A.byId[q.sid]?.short || '')}</span>`}</div>
        ${q.type === 'mc' ? (q.options || []).map((op, j) => `<label class="opt"><input type="radio" name="q${i}" value="${j}"><span>${'ABCD'[j]}. ${esc(op)}</span></label>`).join('')
          : q.type === 'tf' ? `<label class="opt"><input type="radio" name="q${i}" value="1"><span>Verdadero</span></label><label class="opt"><input type="radio" name="q${i}" value="0"><span>Falso</span></label>`
          : `<textarea name="q${i}" rows="4" placeholder="Escribe tu respuesta"></textarea>`}<div class="res"></div></div>`).join('')}`;
    if (o.minutes) {
      const end = t0 + o.minutes * 60000;
      timer = setInterval(() => { const el = $('#qz-t', v); if (!el) return clearInterval(timer); const s = Math.max(0, Math.round((end - Date.now()) / 1000)); el.textContent = A.pad(Math.floor(s / 60)) + ':' + A.pad(s % 60); if (s <= 0) { clearInterval(timer); A.toast('Tiempo terminado'); $('#qz-done', v)?.click(); } }, 1000);
    }
    $('#qz-x', v).onclick = async () => { if (await A.confirmDlg('Salir del test', 'Se perderán tus respuestas.', 'Salir')) { clearInterval(timer); A.route.hold = false; o.onEnd(); } };
    $('#qz-done', v).onclick = async () => {
      clearInterval(timer);
      const W = qs.map(q => q._w || 1), sumW = W.reduce((a, b) => a + b, 0);
      let pts = 0, nOk = 0; const pend = [];
      qs.forEach((q, i) => {
        const box = $(`[data-q="${i}"]`, v), res = $('.res', box);
        if (q.type === 'open') {
          const ans = $('textarea', box).value;
          res.innerHTML = `<div class="expl"><b>Respuesta modelo:</b> ${esc(q.answer || '—')}${q.expl ? `<br><span class="mute">${esc(q.expl)}</span>` : ''}</div>
            <div class="row" style="margin-top:8px"><span class="small mute">¿Cómo te ha ido?</span><div class="seg" data-self="${i}"><button type="button" data-v="0">Mal</button><button type="button" data-v="0.5">A medias</button><button type="button" data-v="1">Bien</button></div>${ans.trim() ? `<button type="button" class="btn sm ai needs-ai" data-grade="${i}">${ic('spark')} Corregir con Claude</button>` : ''}</div><div class="aig"></div>`;
          pend.push(i);
          return;
        }
        const sel = $(`input[name=q${i}]:checked`, box);
        const val = sel ? (q.type === 'tf' ? sel.value === '1' : +sel.value) : null;
        const ok = val !== null && val === q.answer;
        if (ok) { pts += W[i]; nOk++; }
        $$('.opt', box).forEach(op => { const iv = $('input', op).value; const v2 = q.type === 'tf' ? iv === '1' : +iv; if (v2 === q.answer) op.classList.add('right'); else if ($('input', op).checked) op.classList.add('wrong'); $('input', op).disabled = true; });
        res.innerHTML = `<div class="expl">${ok ? '✓ Correcta' : val === null ? 'Sin responder' : '✗ Incorrecta'}${q.expl ? ' · ' + esc(q.expl) : ''}</div>`;
        S.put('attempts', { qid: q.id, sid: q.sid, tid: q.tid, ok, given: val, ctx: o.title });
      });
      const selfV = {};
      const finish = () => {
        const tot = pts + Object.values(selfV).reduce((a, b) => a + b, 0);
        const score = sumW ? tot / sumW * 10 : 0;
        $('#qz-sum', v)?.remove();
        v.insertAdjacentHTML('afterbegin', `<div class="card" id="qz-sum" style="margin-bottom:16px;display:flex;align-items:center;gap:20px;flex-wrap:wrap"><div class="score">${score.toFixed(1).replace('.', ',')}</div><div class="sp"><b>sobre 10</b><div class="small mute">${nOk} aciertos automáticos${pend.length ? ` · ${Object.keys(selfV).length}/${pend.length} de desarrollo valoradas` : ''} · ${A.fmin((Date.now() - t0) / 60000)}</div></div><button class="btn pri" id="qz-end">Terminar</button></div>`);
        $('#qz-end', v).onclick = () => { S.put('sims', Object.assign({ kind: o.kind || 'test', sid: o.sid || '', n: qs.length, score, min: Math.round((Date.now() - t0) / 60000) }, o.meta || {})); A.route.hold = false; o.onEnd(); };
      };
      $$('[data-self]', v).forEach(sg => sg.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        const i = +sg.dataset.self, q = qs[i];
        $$('button', sg).forEach(x => x.classList.toggle('on', x === b));
        selfV[i] = +b.dataset.v * W[i];
        S.put('attempts', Object.assign({ qid: q.id, sid: q.sid, tid: q.tid, ok: +b.dataset.v >= 0.5, self: +b.dataset.v, ctx: o.title }, { id: 'a-' + q.id + '-' + t0 }));
        finish();
      });
      $$('[data-grade]', v).forEach(b => b.onclick = async () => {
        const i = +b.dataset.grade, q = qs[i], box = $(`[data-q="${i}"]`, v);
        b.disabled = true; $('.aig', box).innerHTML = '<p class="small mute"><span class="spin"></span> Corrigiendo…</p>';
        try { const g = await A.AI.grade(q.q, q.answer || '', $('textarea', box).value); $('.aig', box).innerHTML = `<div class="expl"><span class="ai-tag">${ic('spark')} Claude: ${esc(g.score)}/10</span><p style="margin:6px 0 0"><b>Bien:</b> ${esc(g.good)}</p><p style="margin:4px 0 0"><b>Falta:</b> ${esc(g.missing)}</p><p style="margin:4px 0 0" class="mute">${esc(g.tip)}</p></div>`; const sgv = +g.score >= 7 ? '1' : +g.score >= 4 ? '0.5' : '0'; $(`[data-self="${i}"] [data-v="${sgv}"]`, v).click(); }
        catch (e) { $('.aig', box).innerHTML = `<p class="small mute">${esc(A.AI.err(e))}</p>`; b.disabled = false; }
      });
      $('#qz-done', v).remove();
      finish();
      scrollTo({ top: 0, behavior: 'smooth' });
    };
  };

  /* ---------- Desarrollo ---------- */
  function desarrollo(v) {
    const sid = A.devSid || '';
    const qs = S.all('qs').filter(q => q.type === 'open' && (!sid || q.sid === sid));
    const i = Math.min(A.devI || 0, Math.max(0, qs.length - 1));
    const q = qs[i];
    v.innerHTML = `<div class="row" style="margin-bottom:16px"><select id="dv-s" style="width:auto">${A.subjOpts(sid, 'Todas las asignaturas')}</select><span class="sp"></span><button class="btn" id="dv-new">${ic('plus')} Pregunta de desarrollo</button></div>
      ${q ? `<div class="q" style="padding:24px"><div class="qh"><b>${i + 1}/${qs.length}</b><p style="font-size:18px">${esc(q.q)}</p><span class="pill" style="--c:${A.byId[q.sid]?.color}">${esc(A.byId[q.sid]?.short)}</span></div>
        <textarea id="dv-a" rows="8" placeholder="Responde como en el examen…"></textarea>
        <div class="row" style="margin-top:10px"><button class="btn" id="dv-show">${ic('eye')} Ver respuesta modelo</button><button class="btn ai needs-ai" id="dv-ai">${ic('spark')} Corregir con Claude</button><span class="sp"></span><button class="btn ghost" id="dv-prev" ${i ? '' : 'disabled'}>${ic('left')}</button><button class="btn ghost" id="dv-next" ${i < qs.length - 1 ? '' : 'disabled'}>${ic('right')}</button></div>
        <div id="dv-out"></div></div>` : `<div class="empty">${ic('edit')}<p>No hay preguntas de desarrollo${sid ? ' en ' + esc(A.byId[sid].short) : ''}. Créalas o genéralas con Claude desde un tema (incluyen respuesta modelo).</p></div>`}`;
    $('#dv-s', v).onchange = e => { A.devSid = e.target.value; A.devI = 0; desarrollo(v); };
    $('#dv-new', v).onclick = () => U().newQuestion({ sid: sid || undefined, type: 'open' });
    if (!q) return;
    const out = $('#dv-out', v);
    const selfRow = `<div class="row" style="margin-top:10px"><span class="small mute">Autoevaluación</span><div class="seg" id="dv-self"><button data-v="0">Mal</button><button data-v="0.5">A medias</button><button data-v="1">Bien</button></div></div>`;
    $('#dv-show', v).onclick = () => { out.innerHTML = `<div class="expl" style="margin-top:12px"><b>Respuesta modelo</b><div class="md" id="dv-m" style="font-size:15px;margin-top:6px"></div></div>` + selfRow; A.render($('#dv-m', v), String(q.answer || '—') + (q.expl ? '\n\n' + q.expl : '')); bindSelf(); };
    const bindSelf = () => $$('#dv-self button', v).forEach(b => b.onclick = () => { $$('#dv-self button', v).forEach(x => x.classList.toggle('on', x === b)); S.put('attempts', { id: 'd-' + q.id + '-' + A.today(), qid: q.id, sid: q.sid, tid: q.tid, ok: +b.dataset.v >= 0.5, self: +b.dataset.v, ctx: 'Desarrollo' }); A.toast('Guardado'); });
    $('#dv-ai', v).onclick = async () => {
      const a = $('#dv-a', v).value.trim(); if (!a) return A.toast('Escribe primero tu respuesta');
      out.innerHTML = '<p class="small mute"><span class="spin"></span> Corrigiendo…</p>';
      try { const g = await A.AI.grade(q.q, q.answer || '', a); out.innerHTML = `<div class="expl" style="margin-top:12px"><span class="ai-tag">${ic('spark')} Claude · ${esc(g.score)}/10</span><p style="margin:6px 0 0"><b>Bien:</b> ${esc(g.good)}</p><p style="margin:4px 0 0"><b>Falta:</b> ${esc(g.missing)}</p><p style="margin:4px 0 0" class="mute">${esc(g.tip)}</p></div>` + selfRow; bindSelf(); }
      catch (e) { out.innerHTML = `<p class="small mute">${esc(A.AI.err(e))}</p>`; }
    };
    $('#dv-prev', v).onclick = () => { A.devI = i - 1; desarrollo(v); };
    $('#dv-next', v).onclick = () => { A.devI = i + 1; desarrollo(v); };
  }

  /* ---------- Registro de errores ---------- */
  function errorList() {
    const by = new Map();
    S.all('attempts').filter(a => a.qid).sort((a, b) => a.created - b.created).forEach(a => by.set(a.qid, a));
    const auto = [...by.values()].filter(a => !a.ok).map(a => ({ a, q: S.get('qs', a.qid) })).filter(x => x.q);
    const man = S.all('attempts').filter(a => a.manual && !a.resolved).map(a => ({ a }));
    return [...auto, ...man];
  }
  function errores(v) {
    const sid = A.errSid || '';
    const list = errorList().filter(x => !sid || x.a.sid === sid);
    v.innerHTML = `<div class="row" style="margin-bottom:16px"><select id="er-s" style="width:auto">${A.subjOpts(sid, 'Todas las asignaturas')}</select><span class="sp"></span><button class="btn" id="er-new">${ic('plus')} Anotar error</button>${list.some(x => x.q) ? `<button class="btn pri" id="er-test">${ic('repeat')} Repetir las falladas</button>` : ''}</div>
      <p class="small mute" style="margin:0 0 12px">Las preguntas que fallas en tests y simulacros entran aquí solas y salen cuando las aciertas. Anota también errores de ejercicios o del examen parcial.</p>
      ${list.length ? list.map(({ a, q }) => `<div class="q" style="--c:${A.byId[a.sid]?.color}"><div class="qh"><span class="sdot"></span><p>${esc(q ? q.q : a.text)}</p>${q ? '' : `<button class="btn sm" data-ok="${a.id}">${ic('check')} Resuelto</button>`}</div>
        <div class="small mute">${esc(A.byId[a.sid]?.short || '')} · ${esc(A.tLabel(a.sid, a.tid) || 'Sin tema')} · ${A.ago(a.created)}${a.ctx ? ' · ' + esc(a.ctx) : ''}</div>
        ${q ? `<div class="expl">Correcta: ${esc(q.type === 'mc' ? (q.options || [])[q.answer] : q.type === 'tf' ? (q.answer ? 'Verdadero' : 'Falso') : String(q.answer || '').slice(0, 300))}${q.expl ? '<br><span class="mute">' + esc(q.expl) + '</span>' : ''}</div>` : a.fix ? `<div class="expl">Cómo se hace bien: ${esc(a.fix)}</div>` : ''}</div>`).join('')
        : `<div class="empty">${ic('check')}<p>No tienes errores pendientes.</p></div>`}`;
    $('#er-s', v).onchange = e => { A.errSid = e.target.value; errores(v); };
    $('#er-new', v).onclick = async () => {
      const r = await A.modal('Anotar error', `<div class="frow"><label class="f">Asignatura<select name="sid" id="er-sid">${A.subjOpts(sid || A.SUBJ[0].id)}</select></label><label class="f">Tema<select name="tid" id="er-tid">${A.topicOpts(sid || A.SUBJ[0].id, '')}</select></label></div><label class="f">Qué hice mal<textarea name="text" id="er-text" required></textarea></label><label class="f">Cómo se hace bien<textarea name="fix" id="er-fix"></textarea></label>`, { onOpen: f => A.bindSubjTopic(f, 'sid', 'tid') });
      if (r) S.put('attempts', Object.assign(r, { manual: true, ok: false }));
    };
    $$('[data-ok]', v).forEach(b => b.onclick = () => S.patch('attempts', b.dataset.ok, { resolved: true }));
    $('#er-test', v)?.addEventListener('click', () => runQuiz(v, list.filter(x => x.q).map(x => x.q).slice(0, 30), { title: 'Repaso de errores', onEnd: () => errores(v) }));
  }

  /* ---------- Dominio ---------- */
  function dominio(v) {
    const col = { pending: 'var(--line)', learning: null, practiced: null, mastered: null };
    const op = { learning: .3, practiced: .6, mastered: 1 };
    v.innerHTML = `<div class="grid g-dash"><div class="card"><div class="ch"><h3>Mapa de dominio</h3><span class="small mute">Pulsa una celda para avanzar su estado</span></div>
      <div class="tw2"><table class="mtx"><tbody>${L().ordered().map(s => `<tr><th><a href="#${s.id}-temario" style="text-decoration:none"><i class="sdot" style="--c:${s.color}"></i> ${esc(s.short)}</a></th>${A.topicsOf(s.id).map(t => { const st = L().tstate(s.id, t.id).st; return `<td title="${esc(t.label + ' · ' + t.title)}: ${A.STATUS.find(x => x[0] === st)[1]}" data-cy="${s.id}|${t.id}" style="cursor:pointer;min-width:38px;background:${st === 'pending' ? 'var(--line)' : `color-mix(in srgb,${s.color} ${op[st] * 100}%,transparent)`};color:${st === 'mastered' ? '#fff' : 'var(--ink)'}" class="num">${t.n}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="tiny mute" style="margin:10px 0 0">Gris: pendiente · claro: estudiando · medio: practicado · intenso: dominado</p></div>
      <div class="stack">${recoCard()}<div class="card"><div class="ch"><h3>Necesitan repaso</h3></div>${L().weak().slice(0, 10).map(x => `<a class="li" href="#${x.sid}-tema-${x.tid.slice(1)}" style="--c:${A.byId[x.sid].color}"><i class="sdot"></i><div class="t"><b>${esc(A.tLabel(x.sid, x.tid))}</b><small>${esc(x.why.join(', '))}</small></div></a>`).join('') || '<p class="small mute">Nada urgente.</p>'}</div></div></div>`;
    const order = A.STATUS.map(x => x[0]);
    $$('[data-cy]', v).forEach(td => td.onclick = () => { const [sid, tid] = td.dataset.cy.split('|'); const st = L().tstate(sid, tid).st; L().setStatus(sid, tid, order[(order.indexOf(st) + 1) % 4]); });
    bindReco(v);
  }

  /* ---------- Repasos ---------- */
  function repasos(v) {
    const all = S.all('topics').filter(t => t.next && A.topic(t.sid, t.tid)).sort((a, b) => a.next.localeCompare(b.next));
    const due = all.filter(t => t.next <= A.today()), soon = all.filter(t => t.next > A.today() && t.next <= A.addDays(A.today(), 7));
    const row = t => `<div class="li" style="--c:${A.byId[t.sid].color}"><i class="sdot"></i><div class="t"><a href="#${t.sid}-tema-${t.tid.slice(1)}" style="text-decoration:none"><b>${esc(A.tLabel(t.sid, t.tid))}</b></a><small>${esc(A.byId[t.sid].short)} · ${t.next < A.today() ? 'atrasado desde ' : ''}${A.fdate(t.next, { wd: true })} · ${t.revs?.length || 0} repasos hechos</small></div><button class="btn sm" data-r="${t.sid}|${t.tid}">${ic('check')} Hecho</button></div>`;
    v.innerHTML = `<div class="grid g2"><div class="card"><div class="ch"><h3>Para hoy (${due.length})</h3></div>${due.length ? due.map(row).join('') : '<p class="small mute" style="margin:0">Nada pendiente hoy.</p>'}</div>
      <div class="card"><div class="ch"><h3>Próximos 7 días (${soon.length})</h3></div>${soon.length ? soon.map(row).join('') : '<p class="small mute" style="margin:0">Sin repasos programados.</p>'}</div></div>
      <p class="small mute" style="margin-top:14px">Cuando marcas un tema como practicado o dominado, o registras un repaso, se programa el siguiente a 1, 3, 7, 14 y 30 días. Si esa fecha cae después del examen, se adelanta a la víspera.</p>`;
    $$('[data-r]', v).forEach(b => b.onclick = () => { const [sid, tid] = b.dataset.r.split('|'); L().review(sid, tid); A.toast('Repaso registrado'); });
  }

  /* ---------- Concentración ---------- */
  function concentracion(v) {
    A.route.hold = true;
    const T = U().T;
    const pre = T.state() || {};
    const sid = pre.sid || A.ctx.sid || '';
    const todayS = S.all('sessions').filter(s => s.day === A.today()).sort((a, b) => b.created - a.created);
    v.innerHTML = `<div class="grid g-dash"><div class="card"><div class="tmr">
      <div class="dial"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="90" fill="none" stroke="var(--line)" stroke-width="8"/><circle id="tm-arc" cx="100" cy="100" r="90" fill="none" stroke="var(--acc)" stroke-width="8" stroke-linecap="round" stroke-dasharray="565.5" stroke-dashoffset="565.5" transform="rotate(-90 100 100)"/></svg><div class="v"><div><span id="tm-v">25:00</span><small id="tm-l">Listo</small></div></div></div>
      <div class="frow" style="width:100%;max-width:520px"><label class="f">Asignatura<select id="tm-s">${A.subjOpts(sid, 'Sin asignatura')}</select></label><label class="f">Tema<select id="tm-t">${A.topicOpts(sid, pre.tid || A.ctx.tid || '')}</select></label></div>
      <div class="seg" id="tm-len">${[25, 50, 90].map(m => `<button data-m="${m}" class="${m === 25 ? 'on' : ''}">${m} min</button>`).join('')}<button data-m="c">Otro</button></div>
      <div class="row" id="tm-btns"></div></div></div>
      <div class="stack"><div class="card"><div class="ch"><h3>Hoy</h3><span class="num">${A.fh(L().minToday())}</span><button class="btn sm" id="tm-log">${ic('plus')} Registrar</button></div>
        ${todayS.length ? `<div class="list">${todayS.map(s => `<div class="li" style="--c:${A.byId[s.sid]?.color || 'var(--mute)'}"><i class="sdot"></i><div class="t"><b>${esc(A.byId[s.sid]?.short || 'Sin asignatura')}${s.tid ? ' · ' + esc(A.topic(s.sid, s.tid)?.label || '') : ''}</b><small>${s.src === 'manual' ? 'registrado a mano' : 'temporizador'}</small></div><span class="num small">${A.fmin(s.min)}</span><button class="ibtn sm" data-del="${s.id}" aria-label="Eliminar">${ic('trash')}</button></div>`).join('')}</div>` : '<p class="small mute" style="margin:0">Aún no has registrado tiempo hoy.</p>'}</div>
        <div class="card"><h3 style="margin-bottom:6px">Cómo funciona</h3><p class="small mute" style="margin:0">Elige asignatura y tema y empieza. Al terminar cada bloque se suma a tus horas de estudio, al progreso de la asignatura y a tu objetivo diario. El temporizador sigue en marcha aunque cambies de sección (mira el botón de arriba).</p></div></div></div>`;
    let len = 25;
    $('#tm-s', v).onchange = e => { $('#tm-t', v).innerHTML = A.topicOpts(e.target.value, ''); };
    $$('#tm-len button', v).forEach(b => b.onclick = async () => {
      let m = b.dataset.m;
      if (m === 'c') { const r = await A.modal('Duración', `<label class="f">Minutos<input type="number" name="m" id="tm-cm" min="1" max="240" value="40"></label>`); if (!r) return; m = +r.m || 25; }
      len = +m; $$('#tm-len button', v).forEach(x => x.classList.toggle('on', x === b)); draw();
    });
    $('#tm-log', v).onclick = () => A.logManual($('#tm-s', v).value, $('#tm-t', v).value);
    $$('[data-del]', v).forEach(b => b.onclick = () => { S.del('sessions', b.dataset.del); concentracion(v); });
    const draw = () => {
      if (!document.body.contains(v)) return document.removeEventListener('timer', draw);
      const t = T.state();
      const total = t ? t.len : len * 60000, el = t ? T.elapsed() : 0, left = Math.max(0, total - el), s = Math.ceil(left / 1000);
      $('#tm-v', v).textContent = A.pad(Math.floor(s / 60)) + ':' + A.pad(s % 60);
      $('#tm-l', v).textContent = !t ? 'Listo' : t.mode === 'break' ? 'Descanso' : t.run ? (A.byId[t.sid]?.short || 'Concentración') : 'En pausa';
      const arc = $('#tm-arc', v); arc.style.strokeDashoffset = 565.5 * (1 - el / total); arc.style.stroke = t?.mode === 'break' ? 'var(--ok)' : (A.byId[t?.sid || $('#tm-s', v).value]?.color || 'var(--acc)');
      const btns = $('#tm-btns', v), key = !t ? 'idle' : t.run ? 'run' : 'pause';
      if (btns.dataset.k !== key) {
        btns.dataset.k = key;
        btns.innerHTML = !t ? `<button class="btn acc" id="tb-go" style="min-width:160px">${ic('play')} Empezar</button>` : `${t.run ? `<button class="btn" id="tb-p">${ic('pause')} Pausar</button>` : `<button class="btn acc" id="tb-r">${ic('play')} Seguir</button>`}<button class="btn" id="tb-s">${ic('check')} Terminar y guardar</button><button class="btn ghost" id="tb-c">Descartar</button>`;
        $('#tb-go', v)?.addEventListener('click', () => T.start({ sid: $('#tm-s', v).value, tid: $('#tm-t', v).value, len }));
        $('#tb-p', v)?.addEventListener('click', () => T.pause());
        $('#tb-r', v)?.addEventListener('click', () => T.resume());
        $('#tb-s', v)?.addEventListener('click', () => { T.stop(true); setTimeout(() => concentracion(v), 50); });
        $('#tb-c', v)?.addEventListener('click', () => T.stop(false));
      }
    };
    document.addEventListener('timer', draw);
    draw();
  }
}
