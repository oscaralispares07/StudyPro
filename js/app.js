/* Arranque, navegación y enrutado */
{
  const A = window.A, { $, $$, esc, ic, S } = A;
  const MAIN = [['inicio', 'Inicio', 'home'], ['plan', 'Planificación', 'plan'], ['calendario', 'Calendario', 'cal'], ['tareas', 'Tareas', 'task'], ['clases', 'Clases', 'play'], ['estudio', 'Centro de estudio', 'study'], ['docs', 'Documentos', 'folder']];
  const TABS = [['inicio', 'Inicio', 'home'], ['plan', 'Plan', 'plan'], ['clases', 'Clases', 'play'], ['estudio', 'Estudio', 'study'], ['docs', 'Docs', 'folder']];

  /* Tema claro/oscuro */
  const applyTheme = () => {
    const t = S.prefs().theme;
    const root = document.documentElement;
    if (t === 'auto') root.removeAttribute('data-theme'); else root.dataset.theme = t;
    const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    root.classList.toggle('dark-sh', dark);
    $('#theme').innerHTML = ic(dark ? 'sun' : 'moon');
  };
  $('#theme').onclick = () => {
    const dark = document.documentElement.classList.contains('dark-sh');
    S.setPrefs({ theme: dark ? 'light' : 'dark' }); applyTheme();
  };

  function nav() {
    const r = A.route || {};
    $('#nav-main').innerHTML = MAIN.map(([h, l, i]) => `<a href="#${h}" class="nav-a ${r.base === h || (h === 'clases' && r.base === 'clase') ? 'on' : ''}">${ic(i)}<span>${l}</span>${h === 'tareas' ? `<em>${S.all('tasks').filter(t => t.status !== 'done').length || ''}</em>` : h === 'estudio' ? `<em>${A.L.cardsDue().length || ''}</em>` : ''}</a>`).join('');
    $('#nav-subj').innerHTML = A.L.ordered().map(s => { const d = A.L.daysTo(s.id); return `<a href="#${s.id}" class="nav-a ${r.base === 'subject' && r.sid === s.id ? 'on' : ''}" style="--c:${s.color}"><i class="dot"></i><span>${esc(s.short)}</span><em>${d >= 0 ? d + ' d' : '✓'}</em></a>`; }).join('');
    $('#tabbar').innerHTML = TABS.map(([h, l, i]) => `<a href="#${h}" class="${r.base === h || (h === 'clases' && r.base === 'clase') ? 'on' : ''}">${ic(i)}<span>${l}</span></a>`).join('');
    $$('#side .nav-a[data-r]').forEach(a => a.classList.toggle('on', a.dataset.r === r.base));
  }

  function parse(h) {
    h = (h || '').replace(/^#/, '') || 'inicio';
    const sid = A.SUBJ.find(s => h === s.id || h.startsWith(s.id + '-'))?.id;
    if (sid) {
      const rest = h.slice(sid.length + 1);
      const m = /^tema-(\d+)$/.exec(rest);
      return { base: 'subject', sid, sec: m ? 'tema' : (rest || 'inicio'), n: m ? +m[1] : null, h };
    }
    if (h.startsWith('clase-')) { const id = h.slice(6); return { base: 'clase', id, sid: id.split('-')[0], h }; }
    if (h.startsWith('clases-')) return { base: 'clases', sid: h.slice(7), h };
    if (h.startsWith('nota-')) return { base: 'nota', id: h.slice(5), h };
    if (h.startsWith('simulacro-')) return { base: 'plan', sec: 'simulacro', sid: h.slice(10), h, sim: true };
    if (h.startsWith('estudio-')) return { base: 'estudio', sec: h.slice(8), h };
    if (h.startsWith('docs-')) return { base: 'docs', sec: h.slice(5), h };
    if (h.startsWith('plan-')) return { base: 'plan', sec: h.slice(5), h };
    return { base: h, h };
  }

  let lastKey = '';
  function render(force) {
    const r = parse(location.hash);
    const key = r.h;
    const same = key === lastKey;
    A.route = r; A.ctx = { sid: r.sid && A.byId[r.sid] ? r.sid : '', tid: r.n ? 't' + r.n : '' };
    const v = A.V[r.base === 'subject' ? 'subject' : r.base] || A.V.inicio;
    const el = $('#view');
    const y = scrollY;
    el.className = '';
    $('#selmenu').hidden = true;
    try { v(el, r); } catch (e) { console.error(e); el.innerHTML = `<div class="empty">${ic('alert')}<p>Algo ha fallado al mostrar esta sección.</p><pre class="small">${esc(e.message)}</pre></div>`; }
    if (!same) { el.classList.add('fade-in'); scrollTo(0, 0); } else scrollTo(0, y);
    lastKey = key;
    nav();
    crumb(r);
    if (window.innerWidth <= 900) $('#app').classList.remove('nav-on');
  }
  function crumb(r) {
    const c = $('#crumb');
    const s = r.sid && A.byId[r.sid];
    const names = { inicio: 'Inicio', plan: 'Planificación', calendario: 'Calendario', tareas: 'Tareas', estudio: 'Centro de estudio', clases: 'Clases', clase: 'Clase', docs: 'Documentos', ajustes: 'Ajustes', nota: 'Apunte' };
    if ((r.base === 'clase' || r.base === 'clases') && s) c.innerHTML = `<a href="#clases">Clases</a><span>/</span><a href="#clases-${s.id}">${esc(s.short)}</a>${r.base === 'clase' ? '<span>/</span><b>' + esc(r.id.endsWith('-repaso') ? 'Repaso exprés' : (A.tLabel(s.id, 't' + r.id.split('-')[1]) || '')) + '</b>' : ''}`;
    else if (r.base === 'subject' && s) c.innerHTML = `<a href="#${s.id}">${esc(s.short)}</a>${r.sec !== 'inicio' ? '<span>/</span><b>' + esc(r.sec === 'tema' ? (A.topic(s.id, 't' + r.n)?.label || 'Tema') : (A.SECS.find(x => x[0] === r.sec)?.[1] || '')) + '</b>' : ''}`;
    else c.innerHTML = `<b>${esc(names[r.base] || '')}</b>`;
  }
  A.rerender = () => render(true);

  /* Re-pintar cuando cambian los datos, salvo si estás escribiendo */
  const live = A.debounce(c => {
    const a = document.activeElement;
    if (a && $('#view').contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.type !== 'checkbox') { nav(); return; }
    if ($('#modal.on') || $('#viewer') || A.route?.base === 'nota') { nav(); return; }
    if (A.route?.hold) { nav(); return; }
    render(true);
  }, 120);

  /* Nuevo… */
  $('#quick-new').onclick = () => A.modal('Crear', `<div class="quick">
    <button type="button" data-k="task">${A.ic('task')}Tarea</button>
    <button type="button" data-k="event">${A.ic('cal')}Evento</button>
    <button type="button" data-k="note">${A.ic('pen')}Apunte</button>
    <button type="button" data-k="file">${A.ic('up')}Subir archivo</button>
    <button type="button" data-k="card">${A.ic('cards')}Flashcard</button>
    <button type="button" data-k="q">${A.ic('quiz')}Pregunta</button></div>`, {
    ok: null, onOpen: (f, close) => $$('[data-k]', f).forEach(b => b.onclick = () => {
      close(null);
      ({ task: A.U.newTask, event: A.U.newEvent, note: A.U.newNote, file: A.U.upload, card: A.U.newCard, q: A.U.newQuestion })[b.dataset.k]();
    })
  });
  $('#open-search').onclick = () => A.U.palette();
  $('#menu').onclick = () => $('#app').classList.toggle('nav-on');
  $('#scrim').onclick = () => $('#app').classList.remove('nav-on');
  addEventListener('scroll', () => $('#top').classList.toggle('scr', scrollY > 4), { passive: true });

  /* Arranque */
  (async () => {
    applyTheme();
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
    await A.loadAll(p => { const b = $('#boot-p'); if (b) b.style.width = p * 100 + '%'; });
    addEventListener('hashchange', () => render());
    S.on(c => { if (c === 'prefs') applyTheme(); live(c); });
    render();
  })();
}
