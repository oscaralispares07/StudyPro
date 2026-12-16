/* Planificación de exámenes, simulacros, calendario, tareas y ajustes */
{
  const A = window.A, { $, $$, esc, ic, S } = A;
  const L = () => A.L, U = () => A.U;

  /* Todos los eventos: exámenes + tus eventos + calendario personal + entregas */
  A.eventsAll = () => {
    const hid = S.prefs().hiddenFixed || {};
    const out = A.SUBJ.map(s => { const e = L().examOf(s.id); return { id: 'ex-' + s.id, date: e.date, time: e.time, type: 'examen', title: 'Examen · ' + s.name, sid: s.id, src: 'exam' }; });
    A.FIXED.forEach(f => {
      if (hid[f.id]) return;
      if (f.end) for (let k = f.date; k <= f.end; k = A.addDays(k, 1)) out.push(Object.assign({}, f, { date: k, src: 'fixed', time: k === f.date ? f.time : null }));
      else out.push(Object.assign({}, f, { src: 'fixed' }));
    });
    S.all('events').forEach(e => out.push(Object.assign({}, e, { src: 'user' })));
    S.all('tasks').filter(t => t.due && t.status !== 'done').forEach(t => out.push({ id: 'tk-' + t.id, date: t.due, type: t.kind === 'trabajo' ? 'trabajo' : 'entrega', title: t.title, sid: t.sid, src: 'task', ref: t.id }));
    return out.sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
  };

  const PT = [['', 'Resumen'], ['dias', 'Plan diario'], ['temas', 'Distribución de temas'], ['horas', 'Horas'], ['simulacros', 'Simulacros'], ['disponibilidad', 'Disponibilidad']];
  A.V.plan = (el, r) => {
    if (r.sim) return simulacro(el, r.sid);
    const sec = r.sec || '';
    el.innerHTML = `<div class="ph"><div><h1>Planificación de exámenes</h1><p>Tus 6 exámenes de enero y un plan de estudio que se recalcula cada vez que avanzas.</p></div></div>
      <nav class="stabs">${PT.map(([k, l]) => `<a href="#plan${k ? '-' + k : ''}" class="${k === sec ? 'on' : ''}">${l}</a>`).join('')}</nav><div id="pv"></div>`;
    ({ '': resumen, dias, temas, horas, simulacros, disponibilidad })[sec]?.($('#pv', el));
  };

  const how = `<details class="card" style="margin-top:16px"><summary style="cursor:pointer;font-weight:600">Cómo se calcula el plan</summary><ol class="small" style="margin:10px 0 0;padding-left:18px;color:var(--mute)">
    <li>El trabajo pendiente de cada asignatura se mide por la extensión de cada tema en tus apuntes y por lo que te falta de él (pendiente 100 %, estudiando 60 %, practicado 30 %, dominado 0 %).</li>
    <li>Las horas disponibles de cada día salen de la pestaña «Disponibilidad». El día de un examen cuenta la mitad.</li>
    <li>Cada día se reparte entre las asignaturas que aún no han tenido examen, en proporción al ritmo que necesita cada una para llegar a tiempo (trabajo pendiente ÷ horas disponibles hasta su examen).</li>
    <li>Si lo activas, la víspera de cada examen se dedica entera a esa asignatura (simulacro y repaso).</li>
    <li>Dentro de cada asignatura los temas van en orden; cada uno pasa por aprender, practicar y repasar.</li>
    <li>El plan se recalcula desde hoy cada vez que cambias el estado de un tema o tu disponibilidad.</li></ol></details>`;

  function resumen(v) {
    const t = A.today();
    const plan = L().plan();
    const tot = A.SUBJ.map(s => [s, plan.reduce((a, d) => a + d.blocks.filter(b => b.sid === s.id).reduce((x, b) => x + b.min, 0), 0)]);
    v.innerHTML = `<div class="grid g3" style="margin-bottom:16px">${L().ordered().map(s => { const e = L().examOf(s.id), d = L().daysTo(s.id), p = L().progress(s.id); return `<a class="sc" href="#${s.id}" style="--c:${s.color}"><div class="top"><h3>${esc(s.name)}</h3><div class="d num">${d >= 0 ? d : '✓'}<small>${d >= 0 ? 'días' : ''}</small></div></div><div class="small">${A.DIA[A.pdate(e.date).getDay()]} ${A.fdate(e.date, { long: true })}${e.time ? ' · ' + e.time : ''}</div><div class="bar"><i style="width:${p * 100}%"></i></div><div class="meta"><span>${Math.round(p * 100)} % del temario</span><span>${A.fh(L().minBySubj(s.id))} hechas · ${A.fh(tot.find(x => x[0] === s)[1])} planificadas</span></div></a>`; }).join('')}</div>
      <div class="grid g-dash"><div class="card"><div class="ch"><h3>Enero 2027</h3><a class="lnk" href="#calendario">Calendario completo →</a></div>${bigMonth('2027-01')}</div>
        <div class="stack"><div class="card"><div class="ch"><h3>Próximos 5 días</h3><a class="lnk" href="#plan-dias">Todo →</a></div>${plan.slice(0, 5).map(d => dayRow(d, true)).join('')}</div></div></div>${how}`;
  }
  function bigMonth(ym) {
    const plan = L().plan();
    const [y, m] = ym.split('-').map(Number);
    const first = new Date(y, m - 1, 1), off = (first.getDay() + 6) % 7, start = A.addDays(A.dkey(first), -off);
    let h = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'].map(d => `<div class="h">${d}</div>`).join('');
    for (let i = 0; i < 35; i++) {
      const k = A.addDays(start, i), d = A.pdate(k), pd = plan.find(x => x.day === k);
      const ex = A.SUBJ.filter(s => L().examOf(s.id).date === k);
      h += `<div class="d ${d.getMonth() !== m - 1 ? 'o' : ''} ${k === A.today() ? 't' : ''}" style="min-height:84px;cursor:default"><div class="n"><b>${d.getDate()}</b></div>${ex.map(s => `<span class="ev x" style="--c:${s.color}">${esc(s.short)}${L().examOf(s.id).time ? ' ' + L().examOf(s.id).time : ''}</span>`).join('')}${pd && !ex.length ? `<div style="display:flex;height:6px;border-radius:3px;overflow:hidden;gap:1px;margin-top:auto">${pd.blocks.map(b => `<i style="flex:${b.min};background:${A.byId[b.sid].color}" title="${esc(A.byId[b.sid].short)} ${A.fmin(b.min)}"></i>`).join('')}</div>` : ''}</div>`;
    }
    return `<div class="cal">${h}</div>`;
  }
  function dayRow(d, compact) {
    const t = A.today();
    const tot = d.blocks.reduce((a, b) => a + b.min, 0);
    const done = {}; S.all('sessions').filter(s => s.day === d.day).forEach(s => done[s.sid] = (done[s.sid] || 0) + (+s.min || 0));
    return `<div class="pday ${d.day === t ? 't' : ''}"><div class="dl"><b>${d.day === t ? 'Hoy' : A.DIAC[A.pdate(d.day).getDay()] + ' ' + A.pdate(d.day).getDate()}</b><small>${A.fdate(d.day)} · ${A.fh(tot)}</small></div><div>
      ${d.exam.length ? `<div class="row" style="margin-bottom:6px">${d.exam.map(sid => `<span class="pex" style="--c:${A.byId[sid].color}">${ic('flag')} Examen ${esc(A.byId[sid].short)}${L().examOf(sid).time ? ' · ' + L().examOf(sid).time : ''}</span>`).join('')}</div>` : ''}
      ${tot ? `<div class="pbar">${d.blocks.map(b => `<span class="${b.kind === 'eve' ? 'eve' : ''}" style="flex:${b.min};--c:${A.byId[b.sid].color}" title="${esc(A.byId[b.sid].name)}">${esc(A.byId[b.sid].short)} ${A.fmin(b.min)}</span>`).join('')}</div>` : (d.exam.length ? '' : '<span class="small mute">Día libre</span>')}
      ${compact ? '' : `<div class="pdet">${d.blocks.map(b => `<span><i class="sdot" style="--c:${A.byId[b.sid].color}"></i> ${b.items.length ? b.items.map(i => esc(i.phase + ' ' + (A.topic(b.sid, i.tid)?.label || '') + ' (' + A.fmin(i.min) + ')')).join(', ') : b.kind === 'eve' ? 'Víspera: simulacro y repaso general' : 'Repaso general'}${done[b.sid] ? ` · <b>${A.fmin(done[b.sid])} hechos</b>` : ''}</span>`).join('')}</div>`}</div></div>`;
  }
  function dias(v) {
    const plan = L().plan();
    v.innerHTML = `<div class="card">${plan.map(d => dayRow(d)).join('')}</div>${how}`;
  }
  function temas(v) {
    const plan = L().plan(), first = {}, last = {}, mins = {};
    plan.forEach(d => d.blocks.forEach(b => b.items.forEach(i => { const k = b.sid + i.tid; first[k] = first[k] || d.day; last[k] = d.day; mins[k] = (mins[k] || 0) + i.min; })));
    v.innerHTML = L().ordered().map(s => `<div class="card" style="margin-bottom:14px;--c:${s.color}"><div class="ch"><h3><i class="sdot"></i> ${esc(s.name)}</h3><span class="small mute">Examen ${A.fdate(L().examOf(s.id).date, { wd: true })}</span></div>
      <div class="tw2"><table class="dtable"><thead><tr><th>Tema</th><th>Estado</th><th>Planificado</th><th>Tiempo</th></tr></thead><tbody>${A.topicsOf(s.id).map(t => { const k = s.id + t.id; return `<tr><td><a href="#${s.id}-tema-${t.n}">${esc(t.label)}</a> <span class="mute small">${esc(t.title)}</span></td><td>${U().stSel(s.id, t.id)}</td><td class="small">${first[k] ? A.fdate(first[k], { wd: true }) + (last[k] !== first[k] ? ' → ' + A.fdate(last[k], { wd: true }) : '') : L().tstate(s.id, t.id).st === 'mastered' ? 'Dominado' : '—'}</td><td class="num small">${mins[k] ? A.fmin(mins[k]) : ''}</td></tr>`; }).join('')}</tbody></table></div></div>`).join('');
  }
  function horas(v) {
    const plan = L().plan();
    const rows = L().ordered().map(s => ({ s, done: L().minBySubj(s.id), left: plan.reduce((a, d) => a + d.blocks.filter(b => b.sid === s.id).reduce((x, b) => x + b.min, 0), 0) }));
    const mx = Math.max(60, ...rows.map(r => r.done + r.left));
    const days = []; for (let i = 13; i >= 0; i--) days.push(A.addDays(A.today(), -i));
    v.innerHTML = `<div class="card" style="margin-bottom:16px"><div class="ch"><h3>Horas por asignatura</h3><span class="small mute">Hechas (intenso) y planificadas hasta el examen (claro)</span><button class="btn sm" id="h-log">${ic('plus')} Registrar horas</button></div>
      ${rows.map(r => `<div class="row" style="margin:10px 0;flex-wrap:nowrap"><span style="width:140px;flex:none" class="small"><i class="sdot" style="--c:${r.s.color}"></i> ${esc(r.s.short)}</span><div class="sp" style="display:flex;height:14px;border-radius:7px;overflow:hidden;background:var(--card2)"><i style="width:${r.done / mx * 100}%;background:${r.s.color}"></i><i style="width:${r.left / mx * 100}%;background:${r.s.color};opacity:.3"></i></div><span class="num small" style="width:110px;text-align:right">${A.fh(r.done)} / ${A.fh(r.done + r.left)}</span></div>`).join('')}</div>
      <div class="card"><div class="ch"><h3>Últimos 14 días</h3><span class="num">${A.fh(L().minutes(x => x.day >= days[0]))}</span></div>
        <div style="display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:4px;align-items:end;height:140px">${days.map(d => { const ss = S.all('sessions').filter(x => x.day === d); const tot = ss.reduce((a, x) => a + (+x.min || 0), 0); return `<div style="display:flex;flex-direction:column-reverse;height:100%;gap:1px" title="${A.fdate(d)}: ${A.fmin(tot)}">${A.SUBJ.map(s => { const m = ss.filter(x => x.sid === s.id).reduce((a, x) => a + (+x.min || 0), 0); return m ? `<i style="height:${m / 600 * 100}%;background:${s.color};border-radius:2px"></i>` : ''; }).join('')}</div>`; }).join('')}</div>
        <div style="display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:4px;margin-top:4px" class="tiny mute num">${days.map(d => `<span style="text-align:center">${A.pdate(d).getDate()}</span>`).join('')}</div><p class="tiny mute" style="margin:8px 0 0">Escala: la altura completa equivale a 10 horas.</p></div>`;
    $('#h-log', v).onclick = () => A.logManual('', '');
  }
  function disponibilidad(v) {
    const p = S.prefs();
    const next = []; for (let i = 0; i < 40; i++) { const k = A.addDays(A.today(), i); if (k > L().ordered().map(s => L().examOf(s.id).date).sort().pop()) break; next.push(k); }
    v.innerHTML = `<div class="card" style="margin-bottom:16px"><div class="ch"><h3>Horas de estudio por día de la semana</h3></div>
      <div class="hgrid">${[1, 2, 3, 4, 5, 6, 0].map(d => `<label>${A.DIAC[d]}<input type="number" min="0" max="16" step="0.5" id="hw-${d}" data-wd="${d}" value="${p.hours[d]}"></label>`).join('')}</div>
      <label class="chk" style="margin-top:14px"><input type="checkbox" id="h-eve" ${p.eve ? 'checked' : ''}> Dedicar la víspera de cada examen entera a esa asignatura</label>
      <p class="small mute" style="margin:10px 0 0">Son valores de partida editables: ajústalos a tu horario real. El plan se recalcula al instante.</p></div>
      <div class="card"><div class="ch"><h3>Días concretos</h3><span class="small mute">Cambia las horas de un día (por ejemplo, si tienes un compromiso)</span></div>
      <div class="list">${next.map(k => { const ev = A.eventsAll().filter(e => e.date === k && e.src !== 'task'); const ov = k in (p.dayH || {}); return `<div class="li"><div class="t"><b>${A.DIA[A.pdate(k).getDay()]} ${A.fdate(k, { long: true })}</b><small>${ev.map(e => esc(e.title + (e.time ? ' ' + e.time : ''))).join(' · ') || '&nbsp;'}</small></div>${ov ? `<button class="btn sm ghost" data-rs="${k}">Restablecer</button>` : ''}<input type="number" min="0" max="16" step="0.5" style="width:84px" data-day="${k}" id="hd-${k}" value="${L().dayHours(k)}" aria-label="Horas"></div>`; }).join('')}</div></div>`;
    $$('[data-wd]', v).forEach(i => i.onchange = () => { const h = [...S.prefs().hours]; h[+i.dataset.wd] = Math.max(0, +i.value || 0); S.setPrefs({ hours: h }); A.toast('Plan actualizado'); });
    $('#h-eve', v).onchange = e => S.setPrefs({ eve: e.target.checked });
    $$('[data-day]', v).forEach(i => i.onchange = () => { S.setPrefs({ dayH: Object.assign({}, S.prefs().dayH, { [i.dataset.day]: Math.max(0, +i.value || 0) }) }); A.toast('Plan actualizado'); });
    $$('[data-rs]', v).forEach(b => b.onclick = () => { const d = Object.assign({}, S.prefs().dayH); delete d[b.dataset.rs]; S.setPrefs({ dayH: d }); });
  }

  /* Simulacros */
  function simulacros(v) {
    const hist = S.all('sims').filter(x => x.kind === 'sim').sort((a, b) => b.created - a.created);
    v.innerHTML = `<div class="grid g3">${L().ordered().map(s => { const n = S.all('qs').filter(q => q.sid === s.id).length, h = hist.filter(x => x.sid === s.id); return `<div class="card" style="--c:${s.color}"><div class="ch"><h3><i class="sdot"></i> ${esc(s.short)}</h3><span class="small mute">${L().daysTo(s.id) >= 0 ? L().daysTo(s.id) + ' días' : ''}</span></div>
      <p class="small mute" style="margin:0 0 10px">${s.format ? s.format.map(f => (f.n ? f.n + ' ' : '') + f.name.toLowerCase()).join(' · ') : 'Formato sin confirmar: tú eliges el número de preguntas'}${L().examOf(s.id).minutes ? ' · ' + L().examOf(s.id).minutes + ' min' : ''}</p>
      <div class="row"><a class="btn sm pri" href="#simulacro-${s.id}">${ic('play')} Simulacro</a><span class="small mute">${n} preguntas en el banco</span></div>
      ${h.length ? `<div class="small" style="margin-top:10px">Último: <b class="num">${h[0].score.toFixed(1).replace('.', ',')}</b> · ${A.ago(h[0].created)} · ${h.length} hechos</div>` : ''}</div>`; }).join('')}</div>`;
  }
  function simulacro(el, sid) {
    const s = A.byId[sid]; if (!s) { el.innerHTML = '<div class="empty">Asignatura no encontrada</div>'; return; }
    const all = S.all('qs').filter(q => q.sid === sid);
    const typed = s.qtypes ? all.filter(q => s.qtypes.includes(q.type)) : all;
    const pool = typed.length ? typed : all;
    const ex = L().examOf(sid);
    const by = t => pool.filter(q => q.type === t);
    const fmt = s.format && s.format.every(f => f.n) ? s.format : null;
    el.innerHTML = `<div class="ph"><div><a href="#plan-simulacros" class="small mute" style="text-decoration:none">${ic('left')} Simulacros</a><h1 style="margin-top:6px">Simulacro · ${esc(s.name)}</h1><p>${fmt ? 'Con la estructura real de tu examen.' : (s.format ? 'Sabemos el tipo de preguntas pero no cuántas hay: elige cuántas y cuánto tiempo.' : 'Aún no sabemos la estructura de este examen: elige cuántas preguntas y cuánto tiempo.')}${s.qtypes && typed.length && typed.length < all.length ? ' Solo se usan preguntas del tipo de tu examen.' : ''}${s.qtypes && !typed.length && all.length ? ' Aún no tienes preguntas de ese tipo en el banco: se usan las que hay.' : ''} Las preguntas salen de tu banco, priorizando temas flojos.</p></div></div>
      <div class="grid g-dash"><div class="card"><form id="sm" class="stack" style="gap:12px">
        ${fmt ? `<div class="tw2"><table class="dtable"><thead><tr><th>Parte</th><th>Necesarias</th><th>En tu banco</th><th>Puntos</th></tr></thead><tbody>${fmt.map(f => `<tr><td>${esc(f.name)}</td><td class="num">${f.n}</td><td class="num ${by(f.type).length < f.n ? 'due-late' : ''}">${by(f.type).length}</td><td class="num">${f.pts}</td></tr>`).join('')}</tbody></table></div>`
          : `<div class="frow"><label class="f">Preguntas<input type="number" name="n" id="sm-n" min="1" max="60" value="${Math.min(20, pool.length) || 10}"></label></div>`}
        <label class="f">Tiempo (minutos)<input type="number" name="min" id="sm-min" min="0" max="240" value="${ex.minutes || 90}"></label>
        <button class="btn pri" ${pool.length ? '' : 'disabled'}>${ic('play')} Empezar simulacro</button></form>
        ${fmt && fmt.some(f => by(f.type).length < f.n) ? `<p class="small mute">Faltan preguntas de algún tipo: el simulacro usará las que haya. Puedes generar más con Claude.</p>` : ''}
        <div class="row needs-ai" style="margin-top:10px"><select id="sm-t" style="width:auto">${A.topicsOf(sid).map(t => `<option value="${t.id}">${esc(t.label)}</option>`).join('')}</select><button class="btn ai" id="sm-ai">${ic('spark')} Generar preguntas de este tema</button></div></div>
      <div class="card"><div class="ch"><h3>Historial</h3></div>${S.all('sims').filter(x => x.kind === 'sim' && x.sid === sid).sort((a, b) => b.created - a.created).map(h => `<div class="li"><div class="t"><b class="num">${h.score.toFixed(1).replace('.', ',')}/10</b><small>${A.ago(h.created)} · ${h.n} preguntas · ${A.fmin(h.min)}</small></div></div>`).join('') || '<p class="small mute" style="margin:0">Aún no has hecho simulacros.</p>'}</div></div>`;
    $('#sm-ai', el).onclick = () => { const t = A.topic(sid, $('#sm-t', el).value); U().runAi('questions', { title: t.label + ' · ' + t.title, sid, tid: t.id, text: t.body, n: 10 }); };
    $('#sm', el).onsubmit = e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const att = S.all('attempts'), failed = new Set(att.filter(a => !a.ok).map(a => a.qid));
      const w = new Map(L().weak().map(x => [x.sid + x.tid, x.score]));
      const pick = (arr, n) => arr.map(q => [q, Math.random() + (failed.has(q.id) ? 1.5 : 0) + (w.get(q.sid + q.tid) || 0) * 0.3]).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]);
      let qs;
      if (fmt) qs = fmt.flatMap(f => pick(by(f.type), f.n).map(q => Object.assign({}, q, { _w: f.pts / f.n })));
      else qs = pick(pool, +fd.get('n') || 10);
      if (!qs.length) return A.toast('No hay preguntas suficientes');
      A.ST.runQuiz(el, qs, { title: 'Simulacro · ' + s.short, sid, minutes: +fd.get('min') || 0, kind: 'sim', onEnd: () => simulacro(el, sid) });
    };
  }

  /* ---------- Calendario ---------- */
  const TYPE_C = { estudio: '#2f6bff', repaso: '#0f9d76', simulacro: '#7c5cff', entrega: '#e5484d', trabajo: '#d98e04', objetivo: '#0a8fb8', personal: '#62646b', examen: '#111' };
  A.calView = (el, o = {}) => {
    const ym = A.calYm || A.today().slice(0, 7);
    const mode = A.calMode || (innerWidth < 600 ? 'agenda' : 'mes');
    const showPlan = A.calPlan ?? true;
    const [y, m] = ym.split('-').map(Number);
    const evs = A.eventsAll().filter(e => !o.sid || e.sid === o.sid || (e.src === 'fixed' && false));
    const plan = showPlan ? L().plan() : [];
    const cEv = e => e.sid && A.byId[e.sid] && e.type !== 'personal' ? A.byId[e.sid].color : TYPE_C[e.type] || 'var(--mute)';
    const evHtml = e => `<button class="ev ${e.type === 'examen' ? 'x' : ''} ${e.done ? 'dn' : ''}" data-ev="${esc(e.id)}" style="--c:${cEv(e)}" title="${esc(e.title)}">${e.time ? e.time + ' ' : ''}${esc(e.title)}</button>`;
    const first = new Date(y, m - 1, 1), off = (first.getDay() + 6) % 7, start = A.addDays(A.dkey(first), -off);
    let grid = '';
    if (mode === 'mes') {
      grid = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'].map(d => `<div class="h">${d}</div>`).join('');
      for (let i = 0; i < 42; i++) {
        const k = A.addDays(start, i), d = A.pdate(k);
        if (i >= 35 && d.getMonth() !== m - 1) break;
        const de = evs.filter(e => e.date === k);
        const pd = plan.find(x => x.day === k);
        const pb = pd ? pd.blocks.filter(b => !o.sid || b.sid === o.sid) : [];
        grid += `<div class="d ${d.getMonth() !== m - 1 ? 'o' : ''} ${k === A.today() ? 't' : ''}" data-day="${k}"><div class="n"><b>${d.getDate()}</b></div>${de.slice(0, 4).map(evHtml).join('')}${de.length > 4 ? `<span class="more">+${de.length - 4}</span>` : ''}${pb.map(b => `<span class="ev pl" style="--c:${A.byId[b.sid].color}">${esc(A.byId[b.sid].short)} ${A.fmin(b.min)}</span>`).join('')}</div>`;
      }
    }
    let agenda = '';
    if (mode === 'agenda') {
      for (let i = 0; i < 45; i++) {
        const k = A.addDays(A.today(), i);
        const de = evs.filter(e => e.date === k), pd = plan.find(x => x.day === k), pb = pd ? pd.blocks.filter(b => !o.sid || b.sid === o.sid) : [];
        if (!de.length && !pb.length) continue;
        agenda += `<div class="ag-d">${k === A.today() ? 'Hoy · ' : ''}${A.DIA[A.pdate(k).getDay()]} ${A.fdate(k, { long: true })}</div><div class="card" style="padding:4px 14px">${de.map(e => `<div class="li clk" data-ev="${esc(e.id)}" style="--c:${cEv(e)}"><i class="sdot"></i><div class="t"><b>${esc(e.title)}</b><small>${e.time || 'Todo el día'} · ${esc((A.EV_TYPES.find(x => x[0] === e.type) || [, e.type])[1])}${e.sid ? ' · ' + esc(A.byId[e.sid]?.short) : ''}</small></div></div>`).join('')}${pb.map(b => `<div class="li" style="--c:${A.byId[b.sid].color}"><i class="sdot" style="opacity:.5"></i><div class="t"><b>Plan: ${esc(A.byId[b.sid].short)} · ${A.fmin(b.min)}</b><small>${b.items.map(i => esc(A.topic(b.sid, i.tid)?.label || '')).join(', ') || 'Repaso general'}</small></div></div>`).join('')}</div>`;
      }
    }
    el.innerHTML = `${o.sid ? '' : `<div class="ph"><div><h1>Calendario</h1><p>Exámenes, sesiones de estudio, entregas, repasos, simulacros y objetivos.</p></div></div>`}
      <div class="row" style="margin-bottom:14px">${mode === 'mes' ? `<button class="ibtn" id="c-p" aria-label="Mes anterior">${ic('left')}</button><h2 style="font-size:20px;min-width:150px">${A.MES[m - 1][0].toUpperCase() + A.MES[m - 1].slice(1)} ${y}</h2><button class="ibtn" id="c-n" aria-label="Mes siguiente">${ic('right')}</button><button class="btn sm" id="c-t">Hoy</button>` : '<h2 style="font-size:20px">Próximas semanas</h2>'}
        <span class="sp"></span><label class="chk small"><input type="checkbox" id="c-pl" ${showPlan ? 'checked' : ''}> Mostrar plan</label><div class="seg"><button data-m="mes" class="${mode === 'mes' ? 'on' : ''}">Mes</button><button data-m="agenda" class="${mode === 'agenda' ? 'on' : ''}">Agenda</button></div><button class="btn pri" id="c-new">${ic('plus')} Evento</button></div>
      ${mode === 'mes' ? `<div class="cal">${grid}</div>` : `<div class="agenda">${agenda || '<div class="empty">Nada en las próximas semanas</div>'}</div>`}
      <div class="row small mute" style="margin-top:12px;gap:6px 14px">${A.EV_TYPES.map(([k, l]) => `<span><i class="sdot" style="--c:${TYPE_C[k]}"></i> ${l}</span>`).join('')}<span>· Los eventos de una asignatura usan su color</span></div>`;
    const go = d => { const dt = new Date(y, m - 1 + d, 1); A.calYm = A.dkey(dt).slice(0, 7); A.calView(el, o); };
    $('#c-p', el)?.addEventListener('click', () => go(-1));
    $('#c-n', el)?.addEventListener('click', () => go(1));
    $('#c-t', el)?.addEventListener('click', () => { A.calYm = null; A.calView(el, o); });
    $('#c-pl', el).onchange = e => { A.calPlan = e.target.checked; A.calView(el, o); };
    $$('.seg [data-m]', el).forEach(b => b.onclick = () => { A.calMode = b.dataset.m; A.calView(el, o); });
    $('#c-new', el).onclick = () => U().newEvent({ sid: o.sid });
    el.onclick = async e => {
      const evb = e.target.closest('[data-ev]');
      if (evb) { e.stopPropagation(); return evClick(evb.dataset.ev, () => A.calView(el, o)); }
      const d = e.target.closest('[data-day]');
      if (d) dayDlg(d.dataset.day, o);
    };
  };
  async function evClick(id, refresh) {
    const e = A.eventsAll().find(x => x.id === id); if (!e) return;
    if (e.src === 'user') {
      const v = await A.modal(e.title, `<p class="small mute" style="margin-top:0">${A.DIA[A.pdate(e.date).getDay()]} ${A.fdate(e.date, { long: true })}${e.time ? ' · ' + e.time : ''}${e.dur ? ' · ' + A.fmin(+e.dur) : ''}${e.sid ? ' · ' + esc(A.byId[e.sid].name) : ''}</p>${e.notes ? `<p>${esc(e.notes)}</p>` : ''}
        <label class="chk"><input type="checkbox" name="done" id="evd-done" ${e.done ? 'checked' : ''}> Hecho</label>${e.type === 'estudio' && e.dur && e.sid ? `<label class="chk" style="margin-top:8px"><input type="checkbox" name="log" id="evd-log"> Registrar ${A.fmin(+e.dur)} de estudio</label>` : ''}
        <div class="row" style="margin-top:14px"><button type="button" class="btn sm" id="evd-edit">${ic('edit')} Editar</button><button type="button" class="btn sm" id="evd-del">${ic('trash')} Eliminar</button></div>`, {
        onOpen: (f, close) => {
          $('#evd-edit', f).onclick = () => { close(null); U().newEvent(S.get('events', e.id)); };
          $('#evd-del', f).onclick = () => { close(null); const o = S.del('events', e.id); A.toast('Evento eliminado', { label: 'Deshacer', fn: () => S.restore('events', o) }); };
        }
      });
      if (v) { S.patch('events', e.id, { done: v.done }); if (v.log) L().logSession({ sid: e.sid, tid: e.tid, day: e.date, min: +e.dur, src: 'manual' }); }
    } else if (e.src === 'exam') location.hash = e.sid;
    else if (e.src === 'task') U().newTask(S.get('tasks', e.ref));
    else if (e.src === 'fixed') {
      const v = await A.modal(e.title, `<p>${A.DIA[A.pdate(e.date).getDay()]} ${A.fdate(e.date, { long: true })}${e.time ? ' · ' + e.time : ''}</p><p class="small mute">Evento de tu calendario personal (de la captura que compartiste).</p><label class="chk"><input type="checkbox" name="hide" id="fx-hide"> Ocultar este evento</label>`);
      if (v?.hide) S.setPrefs({ hiddenFixed: Object.assign({}, S.prefs().hiddenFixed, { [e.id]: true }) });
    }
  }
  async function dayDlg(k, o) {
    const de = A.eventsAll().filter(e => e.date === k && (!o.sid || e.sid === o.sid));
    const pd = L().plan().find(x => x.day === k);
    await A.modal(A.DIA[A.pdate(k).getDay()] + ' ' + A.fdate(k, { long: true }), `${de.length ? `<div class="list">${de.map(e => `<div class="li clk" data-evx="${esc(e.id)}"><i class="sdot" style="--c:${e.sid ? A.byId[e.sid]?.color : 'var(--mute)'}"></i><div class="t"><b>${esc(e.title)}</b><small>${e.time || 'Todo el día'}</small></div></div>`).join('')}</div>` : '<p class="mute">Sin eventos.</p>'}
      ${pd?.blocks.length ? `<h3 style="margin:14px 0 6px;font-size:14px">Plan de estudio · ${A.fh(pd.blocks.reduce((a, b) => a + b.min, 0))}</h3>${pd.blocks.map(b => `<div class="small"><i class="sdot" style="--c:${A.byId[b.sid].color}"></i> ${esc(A.byId[b.sid].short)} ${A.fmin(b.min)}: ${b.items.map(i => esc(i.phase + ' ' + (A.topic(b.sid, i.tid)?.label || ''))).join(', ') || 'repaso general'}</div>`).join('')}` : ''}
      <button type="button" class="btn sm" style="margin-top:14px" id="dd-add">${ic('plus')} Añadir evento este día</button>`, {
      ok: null, onOpen: (f, close) => {
        $('#dd-add', f).onclick = () => { close(null); U().newEvent({ date: k, sid: o.sid }); };
        $$('[data-evx]', f).forEach(x => x.onclick = () => { close(null); evClick(x.dataset.evx, () => { }); });
      }
    });
  }
  A.V.calendario = el => A.calView(el, {});

  /* ---------- Tareas ---------- */
  A.V.tareas = el => {
    const f = A.taskF || { sid: '', view: innerWidth < 900 ? 'lista' : 'lista', pr: '' };
    const ts = S.all('tasks').filter(t => (!f.sid || t.sid === f.sid) && (!f.pr || t.pr === f.pr));
    const t = A.today(), wk = A.addDays(t, 7);
    const PR = { alta: 0, media: 1, baja: 2 };
    const srt = (a, b) => (a.due || '9999').localeCompare(b.due || '9999') || (PR[a.pr] ?? 1) - (PR[b.pr] ?? 1);
    const set = ch => { A.taskF = Object.assign({}, f, ch); A.V.tareas(el); };
    const card = x => `<div class="tk" draggable="true" data-tk="${x.id}"><div class="row" style="flex-wrap:nowrap"><input type="checkbox" data-tg="${x.id}" ${x.status === 'done' ? 'checked' : ''} aria-label="Hecha" style="width:18px;height:18px;accent-color:var(--acc)"><b class="sp" style="${x.status === 'done' ? 'text-decoration:line-through;color:var(--mute)' : ''}">${esc(x.title)}</b><button class="ibtn sm" data-ed="${x.id}" aria-label="Editar">${ic('edit')}</button></div>
      <div class="row">${x.sid ? U().spill(x.sid) : ''}${x.tid ? `<span class="tag">${esc(A.topic(x.sid, x.tid)?.label || '')}</span>` : ''}<span class="pill pr-${x.pr || 'media'}">${esc(x.pr || 'media')}</span>${x.due ? `<span class="small ${x.due < t && x.status !== 'done' ? 'due-late' : 'mute'}">${ic('cal')} ${A.fdate(x.due, { wd: true })}</span>` : ''}${x.kind && x.kind !== 'tarea' ? `<span class="tag">${esc(x.kind)}</span>` : ''}</div></div>`;
    const groups = [['Atrasadas', x => x.status !== 'done' && x.due && x.due < t], ['Hoy', x => x.status !== 'done' && x.due === t], ['Próximos 7 días', x => x.status !== 'done' && x.due > t && x.due <= wk], ['Más adelante', x => x.status !== 'done' && x.due > wk], ['Sin fecha', x => x.status !== 'done' && !x.due], ['Hechas', x => x.status === 'done']];
    el.innerHTML = `<div class="ph"><div><h1>Tareas</h1><p>${ts.filter(x => x.status !== 'done').length} pendientes</p></div></div>
      <form class="row" id="tq" style="margin-bottom:14px;flex-wrap:nowrap"><input type="text" id="tq-in" placeholder="Añadir tarea rápida y pulsar Intro…" aria-label="Nueva tarea"><input type="date" id="tq-d" style="width:auto" aria-label="Fecha límite"><button class="btn pri">${ic('plus')}</button></form>
      <div class="row" style="margin-bottom:16px"><select id="tf-s" style="width:auto">${A.subjOpts(f.sid, 'Todas las asignaturas')}</select><select id="tf-p" style="width:auto"><option value="">Todas las prioridades</option>${['alta', 'media', 'baja'].map(p => `<option ${f.pr === p ? 'selected' : ''} value="${p}">Prioridad ${p}</option>`).join('')}</select><span class="sp"></span><div class="seg"><button data-v="lista" class="${f.view === 'lista' ? 'on' : ''}">${ic('list')} Lista</button><button data-v="tablero" class="${f.view === 'tablero' ? 'on' : ''}">${ic('grid')} Tablero</button></div><button class="btn" id="tf-new">${ic('plus')} Detallada</button></div>
      ${!ts.length ? `<div class="empty">${ic('task')}<p>Sin tareas. Añade entregas, trabajos o cosas por hacer con prioridad y fecha límite.</p></div>`
        : f.view === 'tablero' ? `<div class="kb">${[['todo', 'Pendiente'], ['doing', 'En curso'], ['done', 'Hecha']].map(([k, l]) => { const c = ts.filter(x => (x.status || 'todo') === k).sort(srt); return `<div class="col" data-col="${k}"><h4>${l}<span class="num">${c.length}</span></h4>${c.map(card).join('')}</div>`; }).join('')}</div>`
        : groups.map(([g, fn]) => { const c = ts.filter(fn).sort(srt); return c.length ? `<h3 style="margin:18px 0 8px;font-size:14px;${g === 'Atrasadas' ? 'color:var(--bad)' : ''}">${g} <span class="mute num">${c.length}</span></h3>${c.map(card).join('')}` : ''; }).join('')}`;
    $('#tq', el).onsubmit = e => { e.preventDefault(); const v = $('#tq-in', el).value.trim(); if (!v) return; S.put('tasks', { title: v, due: $('#tq-d', el).value, sid: f.sid, pr: 'media', status: 'todo', kind: 'tarea' }); A.V.tareas(el); $('#tq-in', el).focus(); };
    $('#tf-s', el).onchange = e => set({ sid: e.target.value });
    $('#tf-p', el).onchange = e => set({ pr: e.target.value });
    $$('.seg [data-v]', el).forEach(b => b.onclick = () => set({ view: b.dataset.v }));
    $('#tf-new', el).onclick = () => U().newTask({ sid: f.sid });
    $$('[data-tg]', el).forEach(c => c.onchange = () => S.patch('tasks', c.dataset.tg, { status: c.checked ? 'done' : 'todo', doneAt: c.checked ? Date.now() : null }));
    $$('[data-ed]', el).forEach(b => b.onclick = async () => {
      const x = S.get('tasks', b.dataset.ed);
      const r = await U().newTask(x);
      if (r === null) return;
    });
    $$('[data-tk]', el).forEach(c => {
      c.addEventListener('dragstart', e => { e.dataTransfer.setData('text/task', c.dataset.tk); });
      c.addEventListener('dblclick', () => U().newTask(S.get('tasks', c.dataset.tk)));
    });
    $$('[data-col]', el).forEach(col => {
      col.addEventListener('dragover', e => { if (e.dataTransfer.types.includes('text/task')) { e.preventDefault(); col.classList.add('drop'); } });
      col.addEventListener('dragleave', () => col.classList.remove('drop'));
      col.addEventListener('drop', e => { e.preventDefault(); col.classList.remove('drop'); const id = e.dataTransfer.getData('text/task'); if (id) S.patch('tasks', id, { status: col.dataset.col, doneAt: col.dataset.col === 'done' ? Date.now() : null }); });
    });
  };

  /* ---------- Ajustes ---------- */
  A.V.ajustes = el => {
    const p = S.prefs();
    el.innerHTML = `<div class="ph"><div><h1>Ajustes</h1><p>Apariencia, fechas de examen, copias de seguridad y dónde se guardan tus datos.</p></div></div>
      <div class="grid g2"><div class="stack">
        <div class="card"><div class="ch"><h3>Apariencia</h3></div><div class="seg" id="th">${[['auto', 'Automático'], ['light', 'Claro'], ['dark', 'Oscuro']].map(([k, l]) => `<button data-t="${k}" class="${p.theme === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
        <div class="card"><div class="ch"><h3>Exámenes</h3></div><p class="small mute" style="margin-top:0">Fechas de tu calendario. Si alguna cambia, corrígela aquí y todo se recalcula.</p>
          ${A.SUBJ.map(s => { const e = L().examOf(s.id); return `<div class="row" style="margin:10px 0;flex-wrap:nowrap"><span class="sp small"><i class="sdot" style="--c:${s.color}"></i> ${esc(s.name)}</span><input type="date" style="width:auto" id="exd-${s.id}" data-exd="${s.id}" value="${e.date}" aria-label="Fecha"><input type="time" style="width:auto" id="ext-${s.id}" data-ext="${s.id}" value="${e.time || ''}" aria-label="Hora"><input type="number" style="width:84px" id="exm-${s.id}" data-exm="${s.id}" value="${e.minutes || ''}" placeholder="min" aria-label="Duración en minutos"></div>`; }).join('')}</div></div>
      <div class="stack">
        <div class="card"><div class="ch"><h3>Tus datos</h3></div><div class="list">
          <div class="li">${ic('cloud')}<div class="t"><b>Apuntes, tareas, progreso, tarjetas…</b><small id="st-sync">${S.syncState() === 'cloud' ? 'Guardados en tu cuenta de Claude y sincronizados entre dispositivos' : 'Guardados en este navegador; se sincronizarán con tu cuenta cuando esté disponible'}</small></div></div>
          <div class="li">${ic('file')}<div class="t"><b>PDF, imágenes y textos</b><small>En tu cuenta (se abren desde cualquier dispositivo)</small></div></div>
          <div class="li">${ic('device')}<div class="t"><b>Word y PowerPoint</b><small>En este navegador: la plataforma no admite esos formatos en la nube</small></div></div>
          <div class="li">${ic('spark')}<div class="t"><b>Inteligencia artificial</b><small>${A.AI.available() ? 'Conectada: Claude genera resúmenes, preguntas, flashcards y correcciones a partir de tus apuntes' : 'No disponible en esta vista; el resto funciona igual'}</small></div></div></div>
          <div class="row" style="margin-top:12px"><button class="btn" id="bk-ex">${ic('down')} Exportar copia</button><button class="btn" id="bk-im">${ic('up')} Importar copia</button><input type="file" id="bk-f" accept=".json" hidden></div></div>
        <div class="card"><div class="ch"><h3>Eventos ocultos</h3></div>${Object.keys(p.hiddenFixed || {}).length ? `<button class="btn sm" id="fx-r">Mostrar de nuevo ${Object.keys(p.hiddenFixed).length} eventos</button>` : '<p class="small mute" style="margin:0">Ninguno.</p>'}</div></div></div>`;
    $$('#th button', el).forEach(b => b.onclick = () => S.setPrefs({ theme: b.dataset.t }));
    const ed = (sid, ch) => S.setPrefs({ examEdit: Object.assign({}, S.prefs().examEdit, { [sid]: Object.assign({}, S.prefs().examEdit?.[sid], ch) }) });
    $$('[data-exd]', el).forEach(i => i.onchange = () => i.value && ed(i.dataset.exd, { date: i.value }));
    $$('[data-ext]', el).forEach(i => i.onchange = () => ed(i.dataset.ext, { time: i.value || null }));
    $$('[data-exm]', el).forEach(i => i.onchange = () => S.setPrefs({ examMin: Object.assign({}, S.prefs().examMin, { [i.dataset.exm]: +i.value || 0 }) }));
    $('#bk-ex', el).onclick = () => S.download('campus-ade-copia-' + A.today() + '.json', new Blob([JSON.stringify(S.exportAll(), null, 1)], { type: 'application/json' }));
    $('#bk-im', el).onclick = () => $('#bk-f', el).click();
    $('#bk-f', el).onchange = async e => { try { const o = JSON.parse(await e.target.files[0].text()); if (await A.confirmDlg('Importar copia', 'Se añadirán y actualizarán los elementos de la copia. No se borra nada.', 'Importar')) { S.importAll(o); A.toast('Copia importada'); } } catch { A.toast('El archivo no es una copia válida'); } };
    $('#fx-r', el)?.addEventListener('click', () => S.setPrefs({ hiddenFixed: {} }));
  };
}
