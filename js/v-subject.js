/* Espacio de cada asignatura (15 secciones con la misma estructura) */
{
  const A = window.A, { $, $$, esc, ic, S } = A;
  const L = () => A.L, U = () => A.U;
  A.SECS = [
    ['inicio', 'Inicio'], ['temario', 'Temario'], ['temas', 'Temas'], ['clases', 'Clases'], ['apuntes', 'Apuntes'], ['presentaciones', 'Presentaciones'], ['pdfs', 'PDFs'],
    ['ejercicios', 'Ejercicios'], ['practicas', 'Prácticas'], ['trabajos', 'Trabajos'], ['examen', 'Preguntas de examen'], ['resumenes', 'Resúmenes'],
    ['flashcards', 'Flashcards'], ['tests', 'Tests'], ['progreso', 'Progreso'], ['calendario', 'Calendario']
  ];
  const MAT = {
    presentaciones: { cat: 'presentacion', test: f => f.cat === 'presentacion' || S.kindOf(f) === 'pptx', rx: null, txt: 'Diapositivas de clase (PowerPoint o PDF).' },
    pdfs: { cat: 'pdf', test: f => S.kindOf(f) === 'pdf', rx: null, txt: 'Todos los PDF de la asignatura, con visor, subrayado y notas por página.' },
    ejercicios: { cat: 'ejercicio', test: f => f.cat === 'ejercicio', rx: /ejercicio|exercici|supuesto|problema|resuelto/i, txt: 'Enunciados y soluciones de ejercicios.' },
    practicas: { cat: 'practica', test: f => f.cat === 'practica', rx: /pr[àá]ctica/i, txt: 'Prácticas del curso y sus soluciones.' },
    trabajos: { cat: 'trabajo', test: f => f.cat === 'trabajo', rx: null, txt: 'Trabajos y entregas de la asignatura.' }
  };

  /* Busca en tus apuntes los apartados que encajan con una expresión */
  function noteHits(sid, rx) {
    const out = [];
    [...A.topicsOf(sid), ...A.resOf(sid)].forEach(t => {
      if (rx.test(t.title)) out.push({ t, h: null });
      else (t.subs || []).forEach(h => rx.test(h) && out.push({ t, h }));
    });
    return out;
  }
  const hitLink = (sid, x) => `<a class="li" href="#${sid}-${x.t.res ? 'apuntes' : 'tema-' + x.t.n}" data-sub="${esc(x.h || '')}">${ic('book')}<div class="t"><b>${esc(x.h ? x.h.replace(/\*\*/g, '') : x.t.title)}</b><small>${esc(x.t.res ? x.t.title : x.t.label + ' · ' + x.t.title)}</small></div></a>`;
  document.addEventListener('click', e => { const a = e.target.closest('[data-sub]'); if (a && a.dataset.sub) A.pendingSub = a.dataset.sub; });

  function head(s, r) {
    const e = L().examOf(s.id), d = L().daysTo(s.id), p = L().progress(s.id), c = L().counts(s.id);
    return `<section class="shead" style="--c:${s.color}">
      <h1>${esc(s.name)}</h1>
      <p>${[s.prof ? 'Prof. ' + s.prof : null, s.group ? 'Grupo ' + s.group : null].filter(Boolean).map(esc).join(' · ') || '&nbsp;'}</p>
      <div class="k"><div><b>${d > 0 ? d : d === 0 ? 'Hoy' : '✓'}</b><span>${d > 0 ? 'días para el examen' : d === 0 ? 'examen' : 'examen hecho'}</span></div>
        <div><b>${A.fdate(e.date, { wd: true })}</b><span>${e.time ? 'a las ' + e.time : 'hora no indicada'}</span></div>
        <div><b>${Math.round(p * 100)} %</b><span>progreso</span></div>
        <div><b>${c.mastered}/${A.topicsOf(s.id).length}</b><span>temas dominados</span></div>
        <div><b>${A.fh(L().minBySubj(s.id))}</b><span>estudiadas</span></div></div>
    </section>
    <nav class="stabs" style="--c:${s.color}" aria-label="Secciones de ${esc(s.short)}">${A.SECS.map(([k, l]) => `<a href="#${s.id}${k === 'inicio' ? '' : '-' + k}" class="${r.sec === k || (k === 'temas' && r.sec === 'tema') ? 'on' : ''}">${l}</a>`).join('')}</nav>`;
  }

  A.V.subject = (el, r) => {
    const s = A.byId[r.sid];
    el.innerHTML = head(s, r) + '<div id="sv"></div>';
    const sv = $('#sv', el);
    sv.style.setProperty('--c', s.color);
    const f = SEC[r.sec] || (MAT[r.sec] ? mat : null) || SEC.inicio;
    f(sv, s, r);
    const stb = $('.stabs .on', el); stb && stb.scrollIntoView({ block: 'nearest', inline: 'center' });
  };

  const SEC = {};
  SEC.inicio = (el, s) => {
    const plan = L().plan().filter(d => d.blocks.some(b => b.sid === s.id)).slice(0, 4);
    const tasks = S.all('tasks').filter(t => t.sid === s.id && t.status !== 'done');
    const files = S.all('files').filter(f => f.sid === s.id).sort((a, b) => b.created - a.created).slice(0, 4);
    const nextT = A.topicsOf(s.id).find(t => L().tstate(s.id, t.id).st !== 'mastered');
    el.innerHTML = `<div class="grid g-dash">
      <div class="stack">
        <div class="card"><div class="ch"><h3>Cómo es el examen</h3></div>
          ${s.format ? `<div class="tw2"><table class="dtable"><thead><tr><th>Parte</th><th>Preguntas</th><th>Puntos</th><th></th></tr></thead><tbody>${s.format.map(x => `<tr><td>${esc(x.name)}</td><td class="num">${x.n ?? '—'}</td><td class="num">${x.pts ?? '—'}</td><td class="small mute">${esc(x.note || '')}</td></tr>`).join('')}</tbody></table></div>` : `<p class="small mute" style="margin-top:0">Formato del examen sin confirmar.</p>`}
          <ul class="small" style="margin:12px 0 0;padding-left:18px">${s.rules.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="card"><div class="ch"><h3>Temas</h3><a class="lnk" href="#${s.id}-temario">Temario completo →</a></div>
          ${A.topicsOf(s.id).map(t => `<div class="trow"><span class="n">${t.n}</span><div class="t"><a href="#${s.id}-tema-${t.n}">${esc(t.title)}</a><small>${t.subs.length} apartados</small></div>${U().stSel(s.id, t.id)}</div>`).join('')}</div>
      </div>
      <div class="stack">
        <div class="card"><div class="ch"><h3>Siguiente paso</h3></div>
          ${nextT ? `<a class="dayblk" href="#${s.id}-tema-${nextT.n}" style="text-decoration:none;color:inherit"><i class="cb"></i><div class="t"><b>${esc(nextT.label)}</b><div class="small mute">${esc(nextT.title)}</div></div>${ic('right')}</a>${A.VID.MAN()[A.VID.lid(s.id, nextT.n)] ? `<a class="btn sm pri" style="margin-top:10px" href="#clase-${s.id}-${nextT.n}">${ic('play')} Ver la clase de ${esc(nextT.label)} · ${Math.round(A.VID.MAN()[A.VID.lid(s.id, nextT.n)].dur / 60)} min</a>` : ''}` : '<p class="small mute">Todos los temas dominados. Haz simulacros.</p>'}
          <div class="quick" style="margin-top:12px">
            <button data-a="timer">${ic('timer')}Concentración<em>25 min</em></button>
            <a href="#${s.id}-flashcards">${ic('cards')}Flashcards<em>${L().cardsDue(s.id).length} para hoy</em></a>
            <a href="#simulacro-${s.id}">${ic('target')}Simulacro<em>${S.all('qs').filter(q => q.sid === s.id).length} preguntas</em></a></div></div>
        <div class="card"><div class="ch"><h3>En tu plan</h3><a class="lnk" href="#plan">Plan →</a></div>
          ${plan.length ? plan.map(d => { const b = d.blocks.find(x => x.sid === s.id); return `<div class="li"><div class="t"><b>${d.day === A.today() ? 'Hoy' : A.fdate(d.day, { wd: true })} · ${A.fmin(b.min)}</b><small>${b.items.map(i => esc(i.phase + ' ' + (A.topic(s.id, i.tid)?.label || ''))).join(' · ') || 'Simulacro y repaso general'}</small></div></div>`; }).join('') : '<p class="small mute" style="margin:0">Sin bloques planificados.</p>'}</div>
        <div class="card"><div class="ch"><h3>Tareas</h3><button class="ibtn sm" data-a="task" aria-label="Nueva tarea">${ic('plus')}</button></div>
          ${tasks.length ? tasks.map(t => `<div class="li"><div class="t"><b>${esc(t.title)}</b><small>${t.due ? A.fdate(t.due, { wd: true }) : 'Sin fecha'} · ${esc(t.pr || 'media')}</small></div></div>`).join('') : '<p class="small mute" style="margin:0">Sin tareas.</p>'}</div>
        <div class="card"><div class="ch"><h3>Últimos documentos</h3><button class="ibtn sm" data-a="up" aria-label="Subir">${ic('up')}</button></div>
          ${files.length ? `<div class="docs" style="grid-template-columns:repeat(2,minmax(0,1fr))">${files.map(U().docCard).join('')}</div>` : '<p class="small mute" style="margin:0">Aún no has subido documentos.</p>'}</div>
      </div></div>`;
    $$('[data-a]', el).forEach(b => b.onclick = () => ({ timer: () => { U().T.start({ sid: s.id, tid: nextT?.id || '', len: 25 }); location.hash = 'estudio-concentracion'; }, task: () => U().newTask({ sid: s.id }), up: () => U().upload({ sid: s.id }) })[b.dataset.a]());
  };

  SEC.clases = (el, s) => {
    el.innerHTML = `<div class="ph"><div><h1>Clases de ${esc(s.short)}</h1><p>Una clase narrada por ${s.unit === 'Lección' ? 'lección' : 'tema'}, construida solo con tus apuntes. Lo complementario va marcado.</p></div></div><div class="card">${A.lessonList(s.id)}</div>`;
  };

  SEC.temario = (el, s) => {
    const ts = A.topicsOf(s.id), rs = A.resOf(s.id);
    el.innerHTML = `<div class="ph"><div><h1>Temario completo</h1><p>${ts.length} ${s.unit === 'Lección' ? 'lecciones' : 'temas'} según tus apuntes${s.id === 'conta' ? ' (solo los que entran en el final)' : ''}. Cambia el estado de cada uno a medida que avances.</p></div></div>
      <div class="card">${ts.map(t => {
        const st = L().tstate(s.id, t.id);
        return `<details class="trow" style="display:block"><summary style="display:flex;align-items:center;gap:12px;cursor:pointer;list-style:none"><span class="n">${t.n}</span><div class="t"><a href="#${s.id}-tema-${t.n}">${esc(t.title)}</a><small>${t.subs.length} apartados · ~${Math.max(1, Math.round(t.chars / 3000))} páginas${st.next ? ' · próximo repaso ' + A.fdate(st.next) : ''}</small></div>${U().stSel(s.id, t.id)}</summary>
          <ol class="small" style="margin:8px 0 4px 46px;color:var(--mute)">${t.subs.map(h => `<li><a href="#${s.id}-tema-${t.n}" data-sub="${esc(h)}" style="text-decoration:none">${esc(h)}</a></li>`).join('')}</ol></details>`;
      }).join('')}</div>
      ${rs.length ? `<h3 style="margin:24px 0 10px">Recursos de tus apuntes</h3><div class="card"><div class="list">${rs.map(x => `<a class="li" href="#${s.id}-apuntes" data-sub="${esc(x.title)}">${ic('book')}<div class="t"><b>${esc(x.title)}</b><small>${x.subs.length} apartados</small></div></a>`).join('')}</div></div>` : ''}`;
  };

  SEC.temas = (el, s) => {
    el.innerHTML = `<div class="tcards">${A.topicsOf(s.id).map(t => {
      const st = L().tstate(s.id, t.id), q = S.all('qs').filter(x => x.sid === s.id && x.tid === t.id).length, c = S.all('cards').filter(x => x.sid === s.id && x.tid === t.id).length;
      return `<a class="tcard" href="#${s.id}-tema-${t.n}"><span class="n">${esc(t.label)}</span><h3>${esc(t.title)}</h3><ul>${t.subs.slice(0, 4).map(h => `<li>${esc(h)}</li>`).join('')}${t.subs.length > 4 ? `<li>y ${t.subs.length - 4} más</li>` : ''}</ul>
        <div class="ft"><span class="stsel st-${st.st}" style="display:inline-block">${A.STATUS.find(x => x[0] === st.st)[1]}</span><span class="sp"></span><span class="tiny mute">${c} tarjetas · ${q} preguntas</span></div></a>`;
    }).join('')}</div>`;
  };

  /* Página de tema */
  SEC.tema = async (el, s, r) => {
    const t = A.topic(s.id, 't' + r.n);
    if (!t) { el.innerHTML = '<div class="empty">Tema no encontrado</div>'; return; }
    S.touch('topic', `${s.id}-tema-${t.n}`, t.label + ' · ' + t.title, s.id);
    const ts = A.topicsOf(s.id), i = ts.indexOf(t), prev = ts[i - 1], next = ts[i + 1];
    const st = L().tstate(s.id, t.id);
    const mine = S.all('notes').filter(n => n.sid === s.id && n.tid === t.id);
    const files = S.all('files').filter(f => f.sid === s.id && f.tid === t.id);
    const nq = S.all('qs').filter(x => x.sid === s.id && x.tid === t.id).length, nc = S.all('cards').filter(x => x.sid === s.id && x.tid === t.id).length;
    const tmin = L().minutes(x => x.sid === s.id && x.tid === t.id);
    el.innerHTML = `<div class="tema" style="display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:24px;align-items:start">
      <article class="paper" id="tema-paper"><p class="mute small" style="margin:0 0 4px">${esc(t.label)}</p><h1 style="font-size:clamp(26px,3vw,34px);letter-spacing:-.025em;margin:0 0 20px">${esc(t.title)}</h1><div id="tema-md"><div class="spin"></div></div>
        <nav class="row" style="margin-top:32px;padding-top:16px;border-top:1px solid var(--line)">${prev ? `<a class="btn" href="#${s.id}-tema-${prev.n}">${ic('left')} ${esc(prev.label)}</a>` : ''}<span class="sp"></span>${next ? `<a class="btn" href="#${s.id}-tema-${next.n}">${esc(next.label)} ${ic('right')}</a>` : ''}</nav></article>
      <aside class="stack" style="position:sticky;top:120px">
        ${(() => { const id = A.VID.lid(s.id, t.n), m = A.VID.MAN()[id]; if (!m) return ''; const p = A.VID.pctOf(id); return `<a class="card vcard" href="#clase-${id}" style="--c:${s.color}"><span class="pl">${ic('play')}</span><div class="t"><b>Clase en vídeo</b><small>${Math.round(m.dur / 60)} min · ${m.ch} capítulos${p ? ' · ' + p + ' % vista' : ''}</small></div></a>`; })()}
        <div class="card"><div class="ch"><h3>Estado</h3>${U().stSel(s.id, t.id)}</div>
          <p class="small mute" style="margin:0 0 10px">${st.revs?.length ? st.revs.length + ' repasos · último ' + A.ago(st.revs[st.revs.length - 1]) : 'Sin repasos todavía'}${st.next ? ' · próximo ' + A.fdate(st.next, { wd: true }) : ''} · ${A.fmin(tmin)} estudiados</p>
          <div class="row"><button class="btn sm" id="t-rev">${ic('repeat')} Repaso hecho</button><button class="btn sm" id="t-tmr">${ic('timer')} Estudiar</button><button class="btn sm" id="t-log">${ic('clock')} Registrar</button></div></div>
        <div class="card"><div class="ch"><h3>En este tema</h3></div><div class="toc" style="position:static;max-height:280px" id="t-toc"></div></div>
        <div class="card"><div class="ch"><h3>Practicar</h3></div>
          <div class="list">
            <a class="li" href="#${s.id}-flashcards" data-pre="${t.id}">${ic('cards')}<div class="t"><b>${nc} flashcards</b><small>Repasar las de este tema</small></div></a>
            <a class="li" href="#estudio-tests" data-pre="${t.id}">${ic('quiz')}<div class="t"><b>${nq} preguntas</b><small>Test de este tema</small></div></a>
          </div>
          <div class="row" style="margin-top:8px"><button class="btn sm" id="t-tab">${ic('grid')} Flashcards de las tablas</button><button class="btn sm" id="t-q">${ic('plus')} Pregunta</button></div></div>
        <div class="card aside-ai needs-ai"><div class="ch"><h3>Con Claude</h3><span class="ai-tag">${ic('spark')} IA</span></div>
          <p class="small mute" style="margin:0 0 10px">Trabaja solo con el texto de este tema.</p>
          <div class="row"><button class="btn sm ai" data-ai="summary">Resumen</button><button class="btn sm ai" data-ai="questions">Preguntas</button><button class="btn sm ai" data-ai="cards">Flashcards</button><button class="btn sm ai" data-ai="concepts">Conceptos</button></div></div>
        <div class="card"><div class="ch"><h3>Mis apuntes</h3><button class="ibtn sm" id="t-note" aria-label="Nuevo apunte">${ic('plus')}</button></div>
          ${mine.length ? `<div class="list">${mine.map(n => `<a class="li" href="#nota-${n.id}">${ic(n.kind === 'summary' ? 'doc' : 'pen')}<div class="t"><b>${esc(n.title)}</b><small>${A.ago(n.upd)}</small></div></a>`).join('')}</div>` : '<p class="small mute" style="margin:0">Sin apuntes propios. Selecciona texto para subrayar o crea uno.</p>'}</div>
        <div class="card"><div class="ch"><h3>Materiales</h3><button class="ibtn sm" id="t-up" aria-label="Subir">${ic('up')}</button></div>
          ${files.length ? `<div class="list">${files.map(f => `<a class="li" href="#" data-open="${f.id}">${ic('file')}<div class="t"><b>${esc(f.name)}</b><small>${A.fsize(f.size)}</small></div></a>`).join('')}</div>` : '<p class="small mute" style="margin:0">Sin documentos para este tema.</p>'}</div>
      </aside></div>`;
    if (innerWidth < 1100) $('.tema', el).style.gridTemplateColumns = 'minmax(0,1fr)';
    $('#t-rev', el).onclick = () => { L().review(s.id, t.id); A.toast('Repaso registrado. Próximo: ' + A.fdate(L().tstate(s.id, t.id).next, { wd: true })); };
    $('#t-tmr', el).onclick = () => { U().T.start({ sid: s.id, tid: t.id, len: 25 }); location.hash = 'estudio-concentracion'; };
    $('#t-log', el).onclick = () => A.logManual(s.id, t.id);
    $('#t-note', el).onclick = () => U().newNote({ sid: s.id, tid: t.id, title: 'Notas · ' + t.label });
    $('#t-up', el).onclick = () => U().upload({ sid: s.id, tid: t.id });
    $('#t-q', el).onclick = () => U().newQuestion({ sid: s.id, tid: t.id });
    $('#t-tab', el).onclick = () => A.tableCards(s.id, t);
    $$('[data-pre]', el).forEach(a => a.addEventListener('click', () => { A.studyPre = { sid: s.id, tid: a.dataset.pre }; }));
    $$('[data-ai]', el).forEach(b => b.onclick = () => U().runAi(b.dataset.ai, { title: t.label + ' · ' + t.title, sid: s.id, tid: t.id, text: t.body, src: 'notes:' + s.id + ':' + t.id }));
    const md = $('#tema-md', el);
    await A.render(md, t.body, { idp: 't' + t.n, marks: S.all('marks').filter(m => m.doc === 'notes:' + s.id) });
    $('#t-toc', el).innerHTML = $$('h2,h3', md).map(h => `<a href="#" data-h="${h.id}" class="${h.tagName === 'H3' ? 'l3' : ''}">${esc(h.textContent)}</a>`).join('') || '<p class="small mute">—</p>';
    $$('#t-toc a', el).forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.h)?.scrollIntoView({ behavior: 'smooth' }); });
    U().selectionTools(md, 'notes:' + s.id, { sid: s.id, tid: t.id }, () => A.applyMarks(md, S.all('marks').filter(m => m.doc === 'notes:' + s.id)));
    if (A.pendingSub) { const want = A.norm(A.pendingSub); A.pendingSub = null; const h = $$('h2,h3,h4', md).find(x => A.norm(x.textContent).includes(want.replace(/\*/g, '')) || want.includes(A.norm(x.textContent))); h && setTimeout(() => h.scrollIntoView({ behavior: 'smooth' }), 60); }
  };

  /* Apuntes: documento completo + mis apuntes + resúmenes */
  SEC.apuntes = async (el, s) => {
    const mode = A.apMode?.[s.id] || 'curso';
    const mine = S.all('notes').filter(n => n.sid === s.id).sort((a, b) => b.upd - a.upd);
    el.innerHTML = `<div class="row" style="margin-bottom:16px"><div class="seg" id="ap-seg"><button data-m="curso" class="${mode === 'curso' ? 'on' : ''}">Apuntes del curso</button><button data-m="mios" class="${mode === 'mios' ? 'on' : ''}">Mis apuntes (${mine.length})</button></div><span class="sp"></span><button class="btn sm" id="ap-new">${ic('plus')} Nuevo apunte</button></div><div id="ap-b"></div>`;
    $$('#ap-seg button', el).forEach(b => b.onclick = () => { A.apMode = Object.assign({}, A.apMode, { [s.id]: b.dataset.m }); SEC.apuntes(el, s); });
    $('#ap-new', el).onclick = () => U().newNote({ sid: s.id });
    const b = $('#ap-b', el);
    if (mode === 'mios') { b.innerHTML = notesList(mine, s); return; }
    S.touch('notes', s.id + '-apuntes', 'Apuntes de ' + s.short, s.id);
    b.innerHTML = `<div class="reader"><nav class="toc" id="ap-toc"></nav><article class="paper"><div id="ap-md"><div class="spin"></div></div></article></div>`;
    const md = $('#ap-md', b);
    await A.render(md, A.T[s.id].raw, { idp: 'ap', marks: S.all('marks').filter(m => m.doc === 'notes:' + s.id) });
    $('#ap-toc', b).innerHTML = `<div class="tt">Índice</div>` + $$('h2,h3', md).map(h => `<a href="#" data-h="${h.id}" class="${h.tagName === 'H3' ? 'l3' : ''}">${esc(h.textContent)}</a>`).join('');
    $$('#ap-toc a', b).forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.h)?.scrollIntoView({ behavior: 'smooth' }); });
    U().selectionTools(md, 'notes:' + s.id, { sid: s.id, tid: '' }, () => A.applyMarks(md, S.all('marks').filter(m => m.doc === 'notes:' + s.id)));
    if (A.pendingSub) { const want = A.norm(A.pendingSub); A.pendingSub = null; const h = $$('h2,h3', md).find(x => A.norm(x.textContent).includes(want)); h && setTimeout(() => h.scrollIntoView({ behavior: 'smooth' }), 60); }
  };
  const notesList = (ns, s) => ns.length ? `<div class="tcards">${ns.map(n => `<a class="tcard" href="#nota-${n.id}" style="min-height:120px"><span class="n">${n.kind === 'summary' ? 'Resumen' : 'Apunte'}${n.tid ? ' · ' + esc(A.topic(n.sid, n.tid)?.label || '') : ''}${n.src === 'ia' ? ' · Claude' : ''}</span><h3>${esc(n.title)}</h3><p class="small mute" style="margin:0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical">${esc(n.body.replace(/[#*>`|-]/g, ' ').slice(0, 200))}</p><div class="ft tiny mute">${A.ago(n.upd)}</div></a>`).join('')}</div>`
    : `<div class="empty">${ic('pen')}<p>Aún no tienes apuntes propios en ${esc(s.short)}.</p></div>`;

  /* Materiales (presentaciones, PDFs, ejercicios, prácticas, trabajos) */
  function mat(el, s, r) {
    const m = MAT[r.sec], fl = A.matFilter?.[s.id + r.sec] || '';
    const files = S.all('files').filter(f => f.sid === s.id && m.test(f) && (!fl || f.tid === fl)).sort((a, b) => (b.fav - a.fav) || b.created - a.created);
    const hits = m.rx ? noteHits(s.id, m.rx) : [];
    const tasks = r.sec === 'trabajos' ? S.all('tasks').filter(t => t.sid === s.id && /trabajo|entrega/.test(t.kind || '')) : [];
    el.innerHTML = `<div class="ph"><div><h1>${A.SECS.find(x => x[0] === r.sec)[1]}</h1><p>${m.txt}</p></div><span class="sp"></span>
        <select id="mf" style="width:auto">${A.topicOpts(s.id, fl, 'Todos los temas')}</select><button class="btn pri" id="m-up">${ic('up')} Subir</button></div>
      <div class="dz" data-pre='${esc(JSON.stringify({ sid: s.id, cat: m.cat, tid: fl }))}' style="margin-bottom:16px">${ic('up')} Arrastra aquí tus archivos o <button class="btn sm ghost" id="m-up2">elígelos</button></div>
      ${files.length ? `<div class="docs">${files.map(U().docCard).join('')}</div>` : `<div class="empty">${ic('folder')}<p>Todavía no hay ${A.SECS.find(x => x[0] === r.sec)[1].toLowerCase()} subidos para ${esc(s.short)}.</p></div>`}
      ${tasks.length || r.sec === 'trabajos' ? `<div class="card" style="margin-top:16px"><div class="ch"><h3>Entregas y trabajos</h3><button class="btn sm" id="m-task">${ic('plus')} Añadir</button></div>${tasks.length ? tasks.map(t => `<div class="li"><div class="t"><b>${esc(t.title)}</b><small>${t.due ? A.fdate(t.due, { wd: true }) : 'Sin fecha'} · ${t.status === 'done' ? 'hecha' : t.status === 'doing' ? 'en curso' : 'pendiente'}</small></div></div>`).join('') : '<p class="small mute" style="margin:0">Sin trabajos registrados.</p>'}</div>` : ''}
      ${hits.length ? `<div class="card" style="margin-top:16px"><div class="ch"><h3>En tus apuntes</h3><span class="small mute">${hits.length} apartados</span></div><div class="list">${hits.map(x => hitLink(s.id, x)).join('')}</div></div>` : ''}`;
    $('#mf', el).onchange = e => { A.matFilter = Object.assign({}, A.matFilter, { [s.id + r.sec]: e.target.value }); A.rerender(); };
    $('#m-up', el).onclick = $('#m-up2', el).onclick = () => U().upload({ sid: s.id, cat: m.cat, tid: fl });
    $('#m-task', el)?.addEventListener('click', () => U().newTask({ sid: s.id, kind: 'trabajo' }));
  }

  SEC.examen = (el, s) => {
    const hits = noteHits(s.id, /examen|test|verdadero|v\/f|trampa|pregunta|error/i);
    el.innerHTML = `<div class="ph"><div><h1>Preguntas de examen</h1><p>Tu banco de preguntas de ${esc(s.short)}: las que escribes tú y las que generas con Claude a partir de tus apuntes.</p></div><span class="sp"></span><a class="btn" href="#simulacro-${s.id}">${ic('target')} Simulacro</a></div><div id="bank"></div>
      ${hits.length ? `<div class="card" style="margin-top:16px"><div class="ch"><h3>Lo que dicen tus apuntes sobre el examen</h3></div><div class="list">${hits.map(x => hitLink(s.id, x)).join('')}</div></div>` : ''}`;
    A.ST.bank($('#bank', el), { sid: s.id });
  };
  SEC.resumenes = (el, s) => {
    const sums = S.all('notes').filter(n => n.sid === s.id && n.kind === 'summary').sort((a, b) => b.upd - a.upd);
    const rs = A.resOf(s.id).filter(r => /chuleta|formulario|resumen|f[oó]rmulas|errores/i.test(r.title));
    el.innerHTML = `<div class="ph"><div><h1>Resúmenes</h1><p>Chuletas de tus apuntes y resúmenes que escribas o generes por tema.</p></div><span class="sp"></span><button class="btn" id="r-new">${ic('plus')} Escribir resumen</button></div>
      ${rs.length ? `<div class="tcards" style="margin-bottom:16px">${rs.map(x => `<a class="tcard" href="#${s.id}-apuntes" data-sub="${esc(x.title)}" style="min-height:110px"><span class="n">De tus apuntes</span><h3>${esc(x.title)}</h3><div class="ft tiny mute">${x.subs.length} apartados</div></a>`).join('')}</div>` : ''}
      <div class="card needs-ai aside-ai" style="margin-bottom:16px"><div class="ch"><h3>Generar resumen de un tema</h3><span class="ai-tag">${ic('spark')} Claude</span></div>
        <div class="row" style="flex-wrap:nowrap"><select id="r-t">${A.topicsOf(s.id).map(t => `<option value="${t.id}">${esc(t.label + ' · ' + t.title)}</option>`).join('')}</select><button class="btn ai" id="r-ai">Resumir</button></div></div>
      ${notesList(sums, s)}`;
    $('#r-new', el).onclick = () => U().newNote({ sid: s.id, kind: 'summary', title: 'Resumen' });
    $('#r-ai', el).onclick = () => { const t = A.topic(s.id, $('#r-t', el).value); U().runAi('summary', { title: t.label + ' · ' + t.title, sid: s.id, tid: t.id, text: t.body }); };
  };
  SEC.flashcards = (el, s) => A.ST.flash(el, { sid: s.id });
  SEC.tests = (el, s) => A.ST.tests(el, { sid: s.id });
  SEC.calendario = (el, s) => A.calView(el, { sid: s.id });
  SEC.progreso = (el, s) => {
    const att = S.all('attempts').filter(a => a.sid === s.id);
    const days = []; for (let i = 13; i >= 0; i--) days.push(A.addDays(A.today(), -i));
    const byDay = days.map(d => L().minutes(x => x.sid === s.id && x.day === d));
    const mx = Math.max(60, ...byDay);
    const ok = att.filter(a => a.ok).length;
    el.innerHTML = `<div class="grid g3" style="margin-bottom:16px">
        <div class="card"><div class="small mute">Progreso del temario</div><div class="score" style="font-size:40px;color:${s.color}">${Math.round(L().progress(s.id) * 100)} %</div></div>
        <div class="card"><div class="small mute">Horas registradas</div><div class="score" style="font-size:40px">${A.fh(L().minBySubj(s.id))}</div></div>
        <div class="card"><div class="small mute">Acierto en preguntas</div><div class="score" style="font-size:40px">${att.length ? Math.round(ok / att.length * 100) + ' %' : '—'}</div><div class="small mute">${att.length} respuestas</div></div></div>
      <div class="card" style="margin-bottom:16px"><div class="ch"><h3>Últimos 14 días</h3><button class="btn sm" id="p-log">${ic('clock')} Registrar horas</button></div>
        <div style="display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:4px;align-items:end;height:120px">${byDay.map((m, i) => `<div title="${A.fdate(days[i])}: ${A.fmin(m)}" style="height:${Math.max(2, m / mx * 100)}%;background:${m ? s.color : 'var(--line)'};border-radius:4px"></div>`).join('')}</div>
        <div style="display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:4px;margin-top:4px" class="tiny mute num">${days.map(d => `<span style="text-align:center">${A.pdate(d).getDate()}</span>`).join('')}</div></div>
      <div class="card"><div class="ch"><h3>Por tema</h3></div><div class="tw2"><table class="dtable"><thead><tr><th>Tema</th><th>Estado</th><th>Tiempo</th><th>Preguntas</th><th>Tarjetas</th><th>Repasos</th></tr></thead><tbody>
        ${A.topicsOf(s.id).map(t => { const st = L().tstate(s.id, t.id), a = att.filter(x => x.tid === t.id), cs = S.all('cards').filter(c => c.sid === s.id && c.tid === t.id);
          return `<tr><td><a href="#${s.id}-tema-${t.n}">${esc(t.label)}</a><div class="tiny mute">${esc(t.title)}</div></td><td>${U().stSel(s.id, t.id)}</td><td class="num">${A.fmin(L().minutes(x => x.sid === s.id && x.tid === t.id))}</td><td class="num">${a.length ? Math.round(a.filter(x => x.ok).length / a.length * 100) + ' % de ' + a.length : '—'}</td><td class="num">${cs.filter(c => (c.box || 0) >= 3).length}/${cs.length}</td><td class="num">${st.revs?.length || 0}${st.next ? ' · ' + A.fdate(st.next) : ''}</td></tr>`; }).join('')}</tbody></table></div></div>`;
    $('#p-log', el).onclick = () => A.logManual(s.id, '');
  };

  /* Flashcards a partir de las tablas de tus apuntes (sin IA: se copian tal cual) */
  A.tableCards = async (sid, t) => {
    const strip = x => x.replace(/\*\*|__|`/g, '').replace(/\\\|/g, '|').trim();
    const out = [];
    const lines = t.body.split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (/^\|.*\|\s*$/.test(lines[i]) && /^\|\s*:?-{2,}/.test(lines[i + 1] || '')) {
        const hd = lines[i].split('|').slice(1, -1).map(strip);
        i += 2;
        while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) {
          const c = lines[i].split('|').slice(1, -1).map(strip);
          if (c.length >= 2 && c[0] && c.slice(1).some(Boolean)) out.push({ front: (hd[0] ? hd[0] + ': ' : '') + c[0], back: c.slice(1).map((v, j) => (hd[j + 1] ? hd[j + 1] + ': ' : '') + v).filter(x => x.trim()).join('\n') });
          i++;
        }
      }
    }
    const have = new Set(S.all('cards').filter(c => c.sid === sid).map(c => c.front));
    const fresh = out.filter(c => !have.has(c.front));
    if (!fresh.length) return A.toast(out.length ? 'Ya tienes las flashcards de estas tablas' : 'Este tema no tiene tablas');
    const v = await A.modal(`Flashcards de las tablas (${fresh.length})`, `<p class="small mute" style="margin-top:0">Cada fila de una tabla de tus apuntes se convierte en una tarjeta: la primera columna en el anverso y el resto en el reverso.</p>` + fresh.slice(0, 80).map((c, i) => `<label class="opt"><input type="checkbox" name="c${i}" id="tc${i}" checked><span><b>${esc(c.front)}</b><br><span class="small mute" style="white-space:pre-line">${esc(c.back)}</span></span></label>`).join(''), { ok: 'Crear seleccionadas', wide: true });
    if (!v) return;
    let n = 0; fresh.slice(0, 80).forEach((c, i) => { if (v['c' + i]) { S.put('cards', { sid, tid: t.id, front: c.front, back: c.back, src: 'tabla' }); n++; } });
    A.toast(n + ' flashcards creadas');
  };

  /* Registrar horas a mano */
  A.logManual = async (sid, tid) => {
    const v = await A.modal('Registrar horas de estudio', `<div class="frow"><label class="f">Asignatura<select name="sid" id="lg-sid">${A.subjOpts(sid)}</select></label><label class="f">Tema<select name="tid" id="lg-tid">${A.topicOpts(sid, tid)}</select></label></div>
      <div class="frow"><label class="f">Día<input type="date" name="day" id="lg-day" value="${A.today()}" required></label><label class="f">Minutos<input type="number" name="min" id="lg-min" min="5" step="5" value="60" required></label></div>`, { onOpen: f => A.bindSubjTopic(f, 'sid', 'tid') });
    if (!v) return;
    L().logSession({ sid: v.sid, tid: v.tid, day: v.day, min: +v.min, src: 'manual' });
    A.toast(A.fmin(+v.min) + ' registrados');
  };
}
