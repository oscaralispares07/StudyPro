/* Inicio: centro de operaciones */
{
  const A = window.A, { $, $$, esc, ic, S } = A;
  A.V = A.V || {};
  const L = () => A.L, U = () => A.U;

  function ruler() {
    const start = A.addDays(A.today(), -2) < '2026-12-14' ? A.addDays(A.today(), -2) : '2026-12-14';
    const ex = A.SUBJ.map(s => ({ s, d: L().examOf(s.id).date }));
    const end = A.addDays(ex.reduce((m, x) => x.d > m ? x.d : m, A.today()), 2);
    const span = A.diffDays(start, end);
    const x = k => (A.diffDays(start, k) / span * 100).toFixed(3) + '%';
    let ticks = '';
    for (let k = start; k <= end; k = A.addDays(k, 1)) {
      const d = A.pdate(k), w = d.getDay() === 1;
      ticks += `<i class="tick ${w ? 'w' : ''}" style="left:${x(k)}"></i>` + (w || d.getDate() === 1 ? `<span class="tl" style="left:${x(k)}">${d.getDate() === 1 ? A.fdate(k) : d.getDate()}</span>` : '');
    }
    const t = A.today();
    const sorted = ex.sort((a, b) => a.d.localeCompare(b.d));
    const marks = sorted.map((e, i) => {
      const dd = A.diffDays(t, e.d);
      const row = i % 3;
      return `<a class="ex" href="#${e.s.id}" style="left:${x(e.d)};top:${row * 26}px;--c:${e.s.color}" title="${esc(e.s.name)} · ${A.fdate(e.d, { wd: true })}"><b>${esc(e.s.short)} · ${dd > 0 ? dd + ' d' : dd === 0 ? 'hoy' : '✓'}</b><i style="height:${92 - row * 26 - 22}px"></i></a>`;
    }).join('');
    return `<div class="ruler-w"><div class="ruler-in"><div class="ruler"><div class="ax"></div>${ticks}<div class="done" style="width:${t >= start ? x(t) : '0%'}"></div>${t >= start && t <= end ? `<div class="now" style="left:${x(t)}"></div>` : ''}${marks}</div></div></div>`;
  }

  function goals() {
    const g = L().goalsOf(A.today()), m = L().minToday(), goal = +S.prefs().goalMin || 0;
    return `<div class="card"><div class="ch"><h3>Objetivos de hoy</h3><button class="ibtn sm" id="goal-cfg" aria-label="Ajustar objetivo">${ic('gear')}</button></div>
      <div class="goal">${A.ring(goal ? m / goal : 0, 'var(--acc)', 64, 7)}<div><div class="gv">${A.fh(m)}</div><div class="small mute">de ${A.fh(goal)} de estudio registradas hoy</div></div></div>
      <div class="gl">${g.items.map((it, i) => `<label class="${it.done ? 'dn' : ''}"><input type="checkbox" data-g="${i}" ${it.done ? 'checked' : ''}><span>${esc(it.t)}</span><button class="ibtn sm x" data-gx="${i}" aria-label="Quitar">${ic('x')}</button></label>`).join('')}</div>
      <form id="goal-add" class="row" style="margin-top:8px;flex-wrap:nowrap"><input type="text" id="goal-in" placeholder="Añadir objetivo para hoy" aria-label="Nuevo objetivo"><button class="btn sm">${ic('plus')}</button></form></div>`;
  }

  A.V.inicio = (el) => {
    const t = A.today(), dnow = new Date();
    const ord = L().ordered().filter(s => L().daysTo(s.id) >= 0);
    const nx = ord[0];
    const plan = L().plan();
    const today = plan.find(d => d.day === t);
    const week = plan.slice(0, 7);
    const tasks = S.all('tasks').filter(x => x.status !== 'done').sort((a, b) => (a.due || '9').localeCompare(b.due || '9') || ['alta', 'media', 'baja'].indexOf(a.pr) - ['alta', 'media', 'baja'].indexOf(b.pr));
    const revs = L().reviewsDue(), cards = L().cardsDue();
    const recent = (S.prefs().recent || []).slice(0, 6);
    const hour = dnow.getHours();
    const greet = hour < 6 ? 'Buenas noches' : hour < 14 ? 'Buenos días' : hour < 21 ? 'Buenas tardes' : 'Buenas noches';
    const minBy = {}; S.all('sessions').filter(s => s.day === t).forEach(s => minBy[s.sid] = (minBy[s.sid] || 0) + (+s.min || 0));

    el.innerHTML = `
    <section class="hero">
      <div class="hero-top">
        <div><p class="mute" style="margin:0 0 6px">${greet} · ${A.DIA[dnow.getDay()]} ${A.fdate(t, { long: true })}</p>
          <h1>${nx ? `${esc(nx.name)}, el ${A.DIA[A.pdate(L().examOf(nx.id).date).getDay()]} ${A.fdate(L().examOf(nx.id).date, { long: true })}${L().examOf(nx.id).time ? ' a las ' + L().examOf(nx.id).time : ''}` : 'Exámenes de enero terminados'}</h1>
          <p class="mute" style="margin:8px 0 0">${ord.length} exámenes por delante · ${A.fh(L().minutes())} estudiadas en total</p></div>
        ${nx ? `<div class="next"><div class="big" style="color:${nx.color}">${L().daysTo(nx.id)}</div><div class="small mute">días</div></div>` : ''}
      </div>
      ${ruler()}
    </section>
    <div class="grid g-dash">
      <div class="stack">
        <div class="card"><div class="ch"><h3>Plan de hoy</h3><span class="small mute">${today ? A.fh(today.cap) + ' disponibles' : ''}</span><a class="lnk" href="#plan">Ver planificación →</a></div>
          ${today && today.blocks.length ? today.blocks.map(b => {
            const s = A.byId[b.sid], done = minBy[b.sid] || 0;
            return `<div class="dayblk" style="--c:${s.color}"><i class="cb"></i><div class="t"><b>${esc(s.short)}</b> <span class="small mute">· ${A.fmin(b.min)}${b.kind === 'eve' ? ' · víspera del examen' : ''}</span>
              <div class="small mute">${b.items.length ? b.items.map(i => esc(i.phase + ' ' + (A.topic(b.sid, i.tid)?.label || ''))).join(' · ') : 'Simulacro y repaso general'}</div>
              <div class="bar" style="margin-top:8px"><i style="width:${Math.min(100, done / b.min * 100)}%"></i></div></div>
              <div class="row" style="flex-wrap:nowrap">${(() => { const it = b.items.find(i => i.phase === 'Aprender'), id = it && A.VID.lid(b.sid, A.topic(b.sid, it.tid)?.n); return it && A.VID.MAN()[id] ? `<a class="btn sm" href="#clase-${id}" title="Ver la clase en vídeo">${ic('slides')} Clase</a>` : ''; })()}<button class="btn sm" data-start="${b.sid}|${b.items[0]?.tid || ''}">${ic('play')} Empezar</button></div></div>`;
          }).join('') : `<div class="empty" style="margin-top:4px">${ic('check')}<p>${today ? 'No hay bloques de estudio para hoy.' : 'No hay más exámenes por planificar.'}</p><a class="btn sm" href="#plan">Ajustar disponibilidad</a></div>`}
        </div>
        <div><div class="ch"><h3>Asignaturas</h3><span class="small mute">ordenadas por fecha de examen</span></div>
          <div class="subj-grid">${L().ordered().map(s => {
            const d = L().daysTo(s.id), p = L().progress(s.id), c = L().counts(s.id), e = L().examOf(s.id);
            return `<a class="sc" href="#${s.id}" style="--c:${s.color}"><div class="top"><h3>${esc(s.name)}</h3><div class="d num">${d >= 0 ? d : '✓'}<small>${d >= 0 ? 'días' : ''}</small></div></div>
              <div class="bar"><i style="width:${p * 100}%"></i></div>
              <div class="meta"><span>${c.mastered}/${A.topicsOf(s.id).length} dominados · ${c.pending} pendientes</span><span>${A.fdate(e.date, { wd: true })}${e.time ? ' ' + e.time : ''}</span></div></a>`;
          }).join('')}</div></div>
        <div class="card"><div class="ch"><h3>Esta semana</h3><span class="small mute">horas planificadas por asignatura</span></div>
          <div class="week">${week.map(d => {
            const max = Math.max(...week.map(x => x.cap), 60);
            return `<div class="wd ${d.day === t ? 't' : ''}"><div class="stackbar">${d.exam.map(sid => `<i class="ex" style="--c:${A.byId[sid].color};height:14px" title="Examen de ${esc(A.byId[sid].short)}"></i>`).join('')}${d.blocks.map(b => `<i style="--c:${A.byId[b.sid].color};height:${b.min / max * 82}px" title="${esc(A.byId[b.sid].short)} · ${A.fmin(b.min)}"></i>`).join('')}</div><b>${A.DIAC[A.pdate(d.day).getDay()]} ${A.pdate(d.day).getDate()}</b><span class="num">${A.fh(d.blocks.reduce((a, b) => a + b.min, 0))}</span></div>`;
          }).join('')}</div></div>
        <div class="card"><div class="ch"><h3>Temas estudiados y pendientes</h3><a class="lnk" href="#estudio-dominio">Mapa de dominio →</a></div>
          ${L().ordered().map(s => { const c = L().counts(s.id), n = A.topicsOf(s.id).length || 1; return `<div class="row" style="margin:8px 0;flex-wrap:nowrap"><span style="width:130px;flex:none" class="small"><i class="sdot" style="--c:${s.color}"></i> ${esc(s.short)}</span>
            <div class="sp" style="display:flex;height:10px;border-radius:5px;overflow:hidden;background:var(--line);gap:1px">${['mastered', 'practiced', 'learning'].map((k, i) => `<i style="width:${c[k] / n * 100}%;background:${s.color};opacity:${[1, .6, .3][i]}"></i>`).join('')}</div>
            <span class="small mute num" style="width:54px;text-align:right">${c.mastered + c.practiced}/${n}</span></div>`; }).join('')}
          <p class="tiny mute" style="margin:8px 0 0">Intenso: dominado · medio: practicado · claro: estudiando</p></div>
      </div>
      <div class="stack">
        ${goals()}
        <div class="card"><div class="ch"><h3>Accesos rápidos</h3></div><div class="quick">
          <button data-q="timer">${ic('timer')}Concentración<em>${U().T.state() ? 'En marcha' : '25 min'}</em></button>
          <a href="#clases">${ic('slides')}Clases<em>${Object.keys(A.LMAN || {}).length} en vídeo</em></a>
          <a href="#estudio-flashcards">${ic('cards')}Flashcards<em>${cards.length} para hoy</em></a>
          <a href="#estudio-tests">${ic('quiz')}Test rápido<em>${S.all('qs').length} preguntas</em></a>
          <button data-q="note">${ic('pen')}Nuevo apunte<em>Editor</em></button>
          <button data-q="up">${ic('up')}Subir archivo<em>PDF, Word…</em></button>
          <a href="#plan-simulacros">${ic('target')}Simulacro<em>Por asignatura</em></a></div></div>
        <div class="card"><div class="ch"><h3>Próximos exámenes</h3></div><div class="list">${L().ordered().map(s => { const e = L().examOf(s.id), d = L().daysTo(s.id); return `<a class="li" href="#${s.id}" style="--c:${s.color}"><i class="sdot"></i><div class="t"><b>${esc(s.name)}</b><small>${A.DIA[A.pdate(e.date).getDay()]} ${A.fdate(e.date, { long: true })}${e.time ? ' · ' + e.time : ''}</small></div><span class="num small ${d < 0 ? 'mute' : ''}">${d > 0 ? d + ' d' : d === 0 ? 'Hoy' : 'Hecho'}</span></a>`; }).join('')}</div></div>
        <div class="card"><div class="ch"><h3>Tareas pendientes</h3><button class="ibtn sm" data-q="task" aria-label="Nueva tarea">${ic('plus')}</button><a class="lnk" href="#tareas">Todas →</a></div>
          ${tasks.length ? `<div class="list">${tasks.slice(0, 6).map(x => `<div class="li"><input type="checkbox" class="chk" data-done="${x.id}" aria-label="Completar" style="width:18px;height:18px;accent-color:var(--acc)"><div class="t"><b>${esc(x.title)}</b><small>${x.sid ? esc(A.byId[x.sid]?.short) + ' · ' : ''}${x.due ? `<span class="${x.due < t ? 'due-late' : ''}">${A.fdate(x.due, { wd: true })}</span>` : 'Sin fecha'}</small></div><span class="pill pr-${x.pr || 'media'}">${esc(x.pr || 'media')}</span></div>`).join('')}</div>` : `<div class="empty">${ic('task')}<p>No tienes tareas pendientes.</p><button class="btn sm" data-q="task">${ic('plus')} Añadir tarea</button></div>`}</div>
        <div class="card"><div class="ch"><h3>Repasos para hoy</h3><a class="lnk" href="#estudio-repasos">Ver →</a></div>
          ${revs.length ? `<div class="list">${revs.slice(0, 5).map(r => `<a class="li" href="#${r.sid}-tema-${r.tid.slice(1)}" style="--c:${A.byId[r.sid].color}"><i class="sdot"></i><div class="t"><b>${esc(A.tLabel(r.sid, r.tid))}</b><small>${esc(A.byId[r.sid].short)} · repaso nº ${(r.revs?.length || 0) + 1}</small></div></a>`).join('')}</div>` : `<p class="small mute" style="margin:0">No hay temas que repasar hoy. Cuando marques un tema como practicado o dominado, se programarán repasos a 1, 3, 7, 14 y 30 días (siempre antes del examen).</p>`}
          ${cards.length ? `<a class="btn sm" style="margin-top:10px" href="#estudio-flashcards">${ic('cards')} Repasar ${cards.length} flashcards</a>` : ''}</div>
        <div class="card"><div class="ch"><h3>${A.MES[dnow.getMonth()][0].toUpperCase() + A.MES[dnow.getMonth()].slice(1)} ${dnow.getFullYear()}</h3><a class="lnk" href="#calendario">Calendario →</a></div>${A.miniCal(t.slice(0, 7))}</div>
        <div class="card"><div class="ch"><h3>Consultado recientemente</h3></div>
          ${recent.length ? `<div class="list">${recent.map(r => `<a class="li" ${r.kind === 'file' ? `data-open="${esc(r.ref)}" href="#"` : `href="#${esc(r.ref)}"`} style="--c:${A.byId[r.subj]?.color || 'var(--mute)'}">${ic(r.kind === 'file' ? 'file' : r.kind === 'note' ? 'pen' : 'book')}<div class="t"><b>${esc(r.label)}</b><small>${r.subj ? esc(A.byId[r.subj]?.short) + ' · ' : ''}${A.ago(r.ts)}</small></div></a>`).join('')}</div>` : '<p class="small mute" style="margin:0">Aquí aparecerán los últimos apuntes y documentos que abras.</p>'}</div>
      </div>
    </div>`;

    $$('[data-start]', el).forEach(b => b.onclick = () => { const [sid, tid] = b.dataset.start.split('|'); U().T.start({ sid, tid, len: 25 }); location.hash = 'estudio-concentracion'; });
    $$('[data-q]', el).forEach(b => b.onclick = () => ({ timer: () => location.hash = 'estudio-concentracion', note: () => U().newNote(), up: () => U().upload(), task: () => U().newTask() })[b.dataset.q]());
    $$('[data-done]', el).forEach(c => c.onchange = () => { S.patch('tasks', c.dataset.done, { status: 'done', doneAt: Date.now() }); A.toast('Tarea completada'); });
    const g = L().goalsOf(A.today());
    $('#goal-add', el).onsubmit = e => { e.preventDefault(); const v = $('#goal-in', el).value.trim(); if (!v) return; S.put('goals', Object.assign({}, g, { items: [...g.items, { t: v, done: false }] })); A.V.inicio(el); $('#goal-in', el).focus(); };
    $$('[data-g]', el).forEach(c => c.onchange = () => { const it = g.items.map((x, i) => i === +c.dataset.g ? Object.assign({}, x, { done: c.checked }) : x); S.put('goals', Object.assign({}, g, { items: it })); });
    $$('[data-gx]', el).forEach(b => b.onclick = e => { e.preventDefault(); S.put('goals', Object.assign({}, g, { items: g.items.filter((_, i) => i !== +b.dataset.gx) })); });
    $('#goal-cfg', el).onclick = async () => { const v = await A.modal('Objetivo diario de estudio', `<label class="f">Minutos de estudio al día<input type="number" min="0" step="15" name="m" id="goal-min" value="${S.prefs().goalMin}"></label><p class="small mute">Cuentan las sesiones del temporizador y las horas que registres a mano.</p>`); if (v) S.setPrefs({ goalMin: +v.m || 0 }); };
  };

  /* Mini calendario reutilizable */
  A.miniCal = (ym) => {
    const [y, m] = ym.split('-').map(Number);
    const first = new Date(y, m - 1, 1), off = (first.getDay() + 6) % 7;
    const start = A.addDays(A.dkey(first), -off);
    const ev = A.eventsAll();
    let h = ['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(d => `<span class="h">${d}</span>`).join('');
    for (let i = 0; i < 42; i++) {
      const k = A.addDays(start, i), d = A.pdate(k);
      if (i >= 35 && d.getMonth() !== m - 1) break;
      const ex = A.SUBJ.find(s => A.L.examOf(s.id).date === k);
      const es = ev.filter(e => e.date === k && e.type !== 'examen').slice(0, 3);
      h += `<a href="#calendario" class="${d.getMonth() !== m - 1 ? 'o' : ''} ${k === A.today() ? 't' : ''} ${ex ? 'x' : ''}" ${ex ? `style="--c:${ex.color}" title="Examen de ${esc(ex.name)}"` : ''}>${d.getDate()}${es.length && !ex ? `<span class="dt">${es.map(e => `<i style="--c:${A.byId[e.sid]?.color || 'var(--mute)'}"></i>`).join('')}</span>` : ''}</a>`;
    }
    return `<div class="mcal">${h}</div>`;
  };
}
