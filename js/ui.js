/* Componentes compartidos: formularios, temporizador, visor de archivos, IA, paleta de búsqueda. */
{
  const A = window.A, { $, $$, esc, ic, S } = A;
  const L = () => A.L;
  const sc = sid => sid && A.byId[sid] ? `--c:${A.byId[sid].color}` : '';
  const spill = (sid, short = true) => sid && A.byId[sid] ? `<span class="pill" style="${sc(sid)}"><i class="sdot"></i>${esc(short ? A.byId[sid].short : A.byId[sid].name)}</span>` : '';
  const stSel = (sid, tid) => {
    const st = L().tstate(sid, tid).st;
    return `<select class="stsel st-${st}" data-st="${sid}|${tid}" aria-label="Estado del tema">${A.STATUS.map(([k, v]) => `<option value="${k}" ${k === st ? 'selected' : ''}>${v}</option>`).join('')}</select>`;
  };
  document.addEventListener('change', e => {
    const t = e.target.closest('[data-st]'); if (!t) return;
    const [sid, tid] = t.dataset.st.split('|');
    L().setStatus(sid, tid, t.value);
    t.className = 'stsel st-' + t.value;
    A.toast('Tema marcado como ' + A.STATUS.find(x => x[0] === t.value)[1].toLowerCase());
  });

  /* ---------- Formularios de creación ---------- */
  const ctx = () => A.ctx || {};
  async function newTask(pre = {}) {
    const c = Object.assign({ sid: ctx().sid || '', tid: ctx().tid || '' }, pre);
    const v = await A.modal(pre.id ? 'Editar tarea' : 'Nueva tarea', `
      <label class="f">Tarea<input type="text" name="title" id="tk-title" required value="${esc(c.title || '')}" placeholder="Ej.: Hacer los ejercicios del tema"></label>
      <div class="frow"><label class="f">Asignatura<select name="sid" id="tk-sid">${A.subjOpts(c.sid, 'General')}</select></label>
      <label class="f">Tema<select name="tid" id="tk-tid">${A.topicOpts(c.sid, c.tid)}</select></label></div>
      <div class="frow"><label class="f">Fecha límite<input type="date" name="due" id="tk-due" value="${esc(c.due || '')}"></label>
      <label class="f">Prioridad<select name="pr" id="tk-pr">${['alta', 'media', 'baja'].map(p => `<option ${p === (c.pr || 'media') ? 'selected' : ''} value="${p}">${p[0].toUpperCase() + p.slice(1)}</option>`).join('')}</select></label>
      <label class="f">Estado<select name="status" id="tk-st">${[['todo', 'Pendiente'], ['doing', 'En curso'], ['done', 'Hecha']].map(([k, l]) => `<option value="${k}" ${k === (c.status || 'todo') ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
      <label class="f">Tipo<select name="kind" id="tk-kind">${[['tarea', 'Tarea'], ['trabajo', 'Trabajo'], ['entrega', 'Entrega'], ['repaso', 'Repaso']].map(([k, l]) => `<option value="${k}" ${k === (c.kind || 'tarea') ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label class="f">Notas<textarea name="notes" id="tk-notes" rows="3">${esc(c.notes || '')}</textarea></label>`, { onOpen: f => A.bindSubjTopic(f, 'sid', 'tid') });
    if (!v) return null;
    return S.put('tasks', Object.assign({}, pre.id ? S.get('tasks', pre.id) : {}, v, { id: pre.id }));
  }
  async function newEvent(pre = {}) {
    const c = Object.assign({ sid: ctx().sid || '', date: A.today(), type: 'estudio' }, pre);
    const v = await A.modal(pre.id ? 'Editar evento' : 'Nuevo evento', `
      <label class="f">Título<input type="text" name="title" id="ev-title" required value="${esc(c.title || '')}" placeholder="Ej.: Repaso tema 3"></label>
      <div class="frow"><label class="f">Tipo<select name="type" id="ev-type">${A.EV_TYPES.map(([k, l]) => `<option value="${k}" ${k === c.type ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label class="f">Asignatura<select name="sid" id="ev-sid">${A.subjOpts(c.sid, 'Ninguna')}</select></label></div>
      <div class="frow"><label class="f">Fecha<input type="date" name="date" id="ev-date" required value="${esc(c.date)}"></label>
      <label class="f">Hora<input type="time" name="time" id="ev-time" value="${esc(c.time || '')}"></label>
      <label class="f">Duración (min)<input type="number" min="0" step="15" name="dur" id="ev-dur" value="${esc(c.dur || '')}"></label></div>
      <label class="f">Tema<select name="tid" id="ev-tid">${A.topicOpts(c.sid, c.tid)}</select></label>
      <label class="f">Notas<textarea name="notes" id="ev-notes" rows="2">${esc(c.notes || '')}</textarea></label>`, { onOpen: f => A.bindSubjTopic(f, 'sid', 'tid') });
    if (!v) return null;
    return S.put('events', Object.assign({}, pre.id ? S.get('events', pre.id) : {}, v, { id: pre.id }));
  }
  async function newCard(pre = {}) {
    const c = Object.assign({ sid: ctx().sid || A.SUBJ[0].id, tid: ctx().tid || '' }, pre);
    const v = await A.modal(pre.id ? 'Editar flashcard' : 'Nueva flashcard', `
      <div class="frow"><label class="f">Asignatura<select name="sid" id="fc-sid">${A.subjOpts(c.sid)}</select></label>
      <label class="f">Tema<select name="tid" id="fc-tid">${A.topicOpts(c.sid, c.tid)}</select></label></div>
      <label class="f">Anverso (pregunta)<textarea name="front" id="fc-front" rows="3" required>${esc(c.front || '')}</textarea></label>
      <label class="f">Reverso (respuesta)<textarea name="back" id="fc-back" rows="4" required>${esc(c.back || '')}</textarea></label>`, { onOpen: f => A.bindSubjTopic(f, 'sid', 'tid') });
    if (!v) return null;
    return S.put('cards', Object.assign({}, pre.id ? S.get('cards', pre.id) : { src: 'manual' }, v, { id: pre.id }));
  }
  async function newQuestion(pre = {}) {
    const c = Object.assign({ sid: ctx().sid || A.SUBJ[0].id, tid: ctx().tid || '', type: 'mc', options: ['', '', '', ''] }, pre);
    const v = await A.modal(pre.id ? 'Editar pregunta' : 'Nueva pregunta', `
      <div class="frow"><label class="f">Asignatura<select name="sid" id="q-sid">${A.subjOpts(c.sid)}</select></label>
      <label class="f">Tema<select name="tid" id="q-tid">${A.topicOpts(c.sid, c.tid)}</select></label>
      <label class="f">Tipo<select name="type" id="q-type">${[['mc', 'Tipo test'], ['tf', 'Verdadero/falso'], ['open', 'Desarrollo / ejercicio']].map(([k, l]) => `<option value="${k}" ${k === c.type ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
      <label class="f">Enunciado<textarea name="q" id="q-q" rows="3" required>${esc(c.q || '')}</textarea></label>
      <div id="q-mc">${[0, 1, 2, 3].map(i => `<label class="f" style="margin-top:8px">Opción ${'ABCD'[i]}<input type="text" name="o${i}" id="q-o${i}" value="${esc(c.options?.[i] || '')}"></label>`).join('')}</div>
      <label class="f" style="margin-top:12px">Respuesta correcta<input type="text" name="answer" id="q-ans" value="${esc(c.answer ?? '')}" placeholder="Tipo test: A, B, C o D · V/F: V o F · Desarrollo: respuesta modelo"></label>
      <label class="f">Explicación<textarea name="expl" id="q-expl" rows="2">${esc(c.expl || '')}</textarea></label>`, {
      onOpen: f => {
        A.bindSubjTopic(f, 'sid', 'tid');
        const t = $('[name=type]', f), mc = $('#q-mc', f); const upd = () => mc.hidden = t.value !== 'mc'; t.onchange = upd; upd();
        if (c.type === 'mc' && typeof c.answer === 'number') $('#q-ans', f).value = 'ABCD'[c.answer];
        if (c.type === 'tf' && typeof c.answer === 'boolean') $('#q-ans', f).value = c.answer ? 'V' : 'F';
      }
    });
    if (!v) return null;
    const o = { sid: v.sid, tid: v.tid, type: v.type, q: v.q, expl: v.expl };
    if (v.type === 'mc') { o.options = [v.o0, v.o1, v.o2, v.o3].filter(Boolean); o.answer = Math.max(0, 'ABCD'.indexOf((v.answer || 'A').trim().toUpperCase()[0])); }
    else if (v.type === 'tf') o.answer = /^(v|t|s)/i.test(v.answer.trim());
    else o.answer = v.answer;
    return S.put('qs', Object.assign({}, pre.id ? S.get('qs', pre.id) : { src: 'manual' }, o, { id: pre.id }));
  }
  async function newNote(pre = {}) {
    const n = S.put('notes', Object.assign({ title: 'Apunte sin título', body: '', sid: ctx().sid || '', tid: ctx().tid || '', kind: 'note' }, pre));
    location.hash = 'nota-' + n.id;
    return n;
  }

  /* ---------- Subida de archivos ---------- */
  let upCtx = {};
  async function upload(pre = {}) { upCtx = pre; $('#file-in').value = ''; $('#file-in').click(); }
  $('#file-in').addEventListener('change', e => handleFiles([...e.target.files], upCtx));
  async function handleFiles(files, pre = {}) {
    if (!files.length) return;
    const c = Object.assign({ sid: ctx().sid || '', tid: ctx().tid || '', cat: '' }, pre);
    const v = await A.modal(files.length === 1 ? 'Subir «' + files[0].name + '»' : 'Subir ' + files.length + ' archivos', `
      <div class="frow"><label class="f">Asignatura<select name="sid" id="up-sid">${A.subjOpts(c.sid, 'Sin asignatura')}</select></label>
      <label class="f">Tema<select name="tid" id="up-tid">${A.topicOpts(c.sid, c.tid)}</select></label></div>
      <div class="frow"><label class="f">Tipo de material<select name="cat" id="up-cat"><option value="">Automático</option>${A.CATS.map(([k, l]) => `<option value="${k}" ${k === c.cat ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label class="f">Carpeta<select name="folder" id="up-folder"><option value="">Sin carpeta</option>${S.all('folders').map(f => `<option value="${f.id}" ${f.id === c.folder ? 'selected' : ''}>${esc(f.name)}</option>`).join('')}</select></label></div>
      <p class="small mute" style="margin:12px 0 0">Los PDF, imágenes y textos se guardan en tu cuenta y se abren en cualquier dispositivo. Los Word y PowerPoint se guardan en este navegador (la plataforma de artefactos no admite esos formatos en la nube).</p>`, { ok: 'Subir', onOpen: f => A.bindSubjTopic(f, 'sid', 'tid') });
    if (!v) return;
    A.toast('Subiendo ' + files.length + (files.length === 1 ? ' archivo…' : ' archivos…'));
    let ok = 0;
    for (const file of files) {
      try {
        const id = A.uid();
        const r = await S.saveBlob(file, { id });
        const kind = S.kindOf({ name: file.name, mime: r.mime });
        const cat = v.cat || (kind === 'pptx' ? 'presentacion' : kind === 'pdf' ? 'pdf' : 'apuntes');
        S.put('files', { id, name: file.name, mime: r.mime, size: file.size, sid: v.sid, tid: v.tid, cat, folder: v.folder, assetId: r.assetId, local: r.local, fav: false });
        ok++;
      } catch (e) { A.toast('No se pudo subir ' + file.name + ': ' + (e.message || e)); }
    }
    if (ok) A.toast(ok === 1 ? 'Archivo subido' : ok + ' archivos subidos');
  }
  /* arrastrar y soltar en cualquier parte */
  let dragN = 0;
  addEventListener('dragenter', e => { if (e.dataTransfer?.types?.includes('Files')) { dragN++; $$('.dz').forEach(d => d.classList.add('on')); } });
  addEventListener('dragleave', () => { if (--dragN <= 0) { dragN = 0; $$('.dz').forEach(d => d.classList.remove('on')); } });
  addEventListener('dragover', e => { if (e.dataTransfer?.types?.includes('Files')) e.preventDefault(); });
  addEventListener('drop', e => { if (!e.dataTransfer?.files?.length) return; e.preventDefault(); dragN = 0; $$('.dz').forEach(d => d.classList.remove('on')); const dz = e.target.closest('.dz'); handleFiles([...e.dataTransfer.files], dz ? JSON.parse(dz.dataset.pre || '{}') : {}); });

  /* ---------- Temporizador de concentración ---------- */
  const TK = 'campus27:timer';
  const tget = () => { try { return JSON.parse(localStorage.getItem(TK) || 'null'); } catch { return null; } };
  const tset = v => { try { v ? localStorage.setItem(TK, JSON.stringify(v)) : localStorage.removeItem(TK); } catch { } };
  const T = {
    state: tget,
    elapsed() { const t = tget(); if (!t) return 0; return (t.acc || 0) + (t.run ? Date.now() - t.run : 0); },
    start(o) { tset({ sid: o.sid || '', tid: o.tid || '', mode: o.mode || 'focus', len: (o.len || 25) * 60000, acc: 0, run: Date.now() }); tick(); },
    pause() { const t = tget(); if (!t || !t.run) return; t.acc += Date.now() - t.run; t.run = null; tset(t); tick(); },
    resume() { const t = tget(); if (!t || t.run) return; t.run = Date.now(); tset(t); tick(); },
    stop(save = true) {
      const t = tget(); if (!t) return;
      const min = Math.round(T.elapsed() / 60000);
      if (save && t.mode === 'focus' && min >= 1) { L().logSession({ sid: t.sid, tid: t.tid, min, src: 'timer' }); A.toast('Registrados ' + A.fmin(min) + ' de estudio'); }
      tset(null); tick();
    }
  };
  function tick() {
    const t = tget(), chip = $('#timer-chip');
    if (!t) { chip.hidden = true; } else {
      const el = T.elapsed(), left = t.len - el;
      if (left <= 0 && t.run) {
        const was = t.mode;
        T.stop(true);
        A.toast(was === 'focus' ? 'Bloque terminado. Tómate un descanso.' : 'Descanso terminado', was === 'focus' ? { label: 'Descanso 5 min', fn: () => T.start({ mode: 'break', len: 5, sid: t.sid, tid: t.tid }) } : null);
        try { navigator.vibrate?.(200); } catch { }
        return;
      }
      const s = Math.max(0, Math.ceil(left / 1000));
      chip.hidden = false;
      chip.innerHTML = (t.run ? ic('timer') : ic('pause')) + `<span>${A.pad(Math.floor(s / 60))}:${A.pad(s % 60)}</span>`;
      chip.style.background = t.mode === 'break' ? 'var(--ok)' : t.sid ? A.byId[t.sid]?.color : 'var(--acc)';
    }
    document.dispatchEvent(new CustomEvent('timer'));
  }
  setInterval(tick, 1000);
  setTimeout(tick, 50);
  $('#timer-chip').onclick = () => location.hash = 'estudio-concentracion';

  /* ---------- Visor de archivos ---------- */
  let pdfReady = null;
  const ensurePdf = () => pdfReady || (pdfReady = A.loadScript('vendor/pdf.min.js').then(() => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.js'; }));
  async function textOfFile(f, maxPages = 60) {
    const k = S.kindOf(f), b = await S.getBlob(f);
    if (k === 'pdf') {
      await ensurePdf();
      const pdf = await window.pdfjsLib.getDocument({ data: await b.arrayBuffer() }).promise;
      let out = '';
      for (let i = 1; i <= Math.min(pdf.numPages, maxPages); i++) { const tc = await (await pdf.getPage(i)).getTextContent(); out += `\n[Página ${i}]\n` + tc.items.map(x => x.str).join(' '); }
      return out;
    }
    if (k === 'docx') { await A.loadScript('vendor/mammoth.min.js'); return (await window.mammoth.extractRawText({ arrayBuffer: await b.arrayBuffer() })).value; }
    if (k === 'pptx') return (await pptxSlides(b)).map((s, i) => `[Diapositiva ${i + 1}]\n` + s.join('\n')).join('\n\n');
    if (k === 'text') return await b.text();
    throw new Error('No se puede extraer texto de este tipo de archivo');
  }
  async function pptxSlides(b) {
    await A.loadScript('vendor/jszip.min.js');
    const z = await window.JSZip.loadAsync(await b.arrayBuffer());
    const names = Object.keys(z.files).filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n)).sort((a, c) => +a.match(/\d+/)[0] - +c.match(/\d+/)[0]);
    const out = [];
    for (const n of names) {
      const x = new DOMParser().parseFromString(await z.file(n).async('text'), 'application/xml');
      const paras = [...x.getElementsByTagName('a:p')].map(p => [...p.getElementsByTagName('a:t')].map(t => t.textContent).join('')).filter(s => s.trim());
      out.push(paras);
    }
    return out;
  }

  async function openFile(id) {
    const f = S.get('files', id); if (!f) return A.toast('Archivo no encontrado');
    S.touch('file', id, f.name, f.sid);
    const k = S.kindOf(f);
    const v = document.createElement('div'); v.id = 'viewer'; v.className = 'fade-in';
    const canMark = ['pdf', 'docx', 'text'].includes(k);
    v.innerHTML = `<header>
      <button class="ibtn" data-close aria-label="Cerrar">${ic('left')}</button>
      <h2>${esc(f.name)}</h2>${spill(f.sid)}
      ${k === 'pdf' ? `<div class="seg" id="pdf-mode"><button data-m="read" class="on">Leer</button><button data-m="hl">${ic('hl')} Subrayar</button><button data-m="pin">${ic('note')} Nota</button></div>
        <button class="ibtn sm" data-z="-1" aria-label="Alejar">${ic('zoomout')}</button><button class="ibtn sm" data-z="1" aria-label="Acercar">${ic('zoomin')}</button>` : ''}
      ${['pdf', 'docx', 'pptx', 'text'].includes(k) ? `<button class="btn sm ai needs-ai" data-ai>${ic('spark')} IA</button>` : ''}
      ${canMark ? `<button class="btn sm" data-side>${ic('note')} Anotaciones</button>` : ''}
      <button class="ibtn sm" data-fav aria-label="Favorito">${ic('star')}</button>
      <button class="ibtn sm" data-dl aria-label="Descargar">${ic('down')}</button>
    </header><div class="vb"><div class="vc" id="vc"><div class="spin"></div></div>${canMark ? '<aside class="va" id="va"></aside>' : ''}</div>`;
    document.body.appendChild(v);
    document.body.style.overflow = 'hidden';
    const close = () => { v.remove(); document.body.style.overflow = ''; removeEventListener('keydown', kd); };
    const kd = e => { if (e.key === 'Escape' && !$('#modal.on')) close(); };
    addEventListener('keydown', kd);
    $('[data-close]', v).onclick = close;
    const favB = $('[data-fav]', v);
    const favU = () => { const x = S.get('files', id); favB.style.color = x?.fav ? '#e8a400' : ''; favB.querySelector('svg').style.fill = x?.fav ? '#e8a400' : 'none'; };
    favU(); favB.onclick = () => { const x = S.get('files', id); S.patch('files', id, { fav: !x.fav }); favU(); };
    $('[data-dl]', v).onclick = async () => { try { await S.download(f.name, await S.getBlob(f)); } catch (e) { A.toast(e.message); } };
    $('[data-ai]', v)?.addEventListener('click', async () => {
      A.toast('Extrayendo el texto del documento…');
      try { const txt = await textOfFile(f); aiMenu({ title: f.name, sid: f.sid, tid: f.tid, text: txt, src: 'file:' + f.id }); } catch (e) { A.toast(e.message); }
    });
    $('[data-side]', v)?.addEventListener('click', () => v.classList.toggle('side'));
    const vc = $('#vc', v);
    let blob;
    try { blob = await S.getBlob(f); } catch (e) { vc.innerHTML = `<div class="empty">${ic('device')}<p>${esc(e.message)}</p></div>`; return; }
    const doc = 'file:' + f.id;
    try {
      if (k === 'pdf') await viewPdf(v, vc, blob, f);
      else if (k === 'img') { const u = URL.createObjectURL(blob); vc.innerHTML = `<img src="${u}" alt="${esc(f.name)}" style="max-width:100%;border-radius:10px;box-shadow:var(--sh2)">`; }
      else if (k === 'docx') {
        await A.loadScript('vendor/mammoth.min.js');
        const r = await window.mammoth.convertToHtml({ arrayBuffer: await blob.arrayBuffer() });
        vc.innerHTML = `<div class="paper md" id="docx-c" style="width:100%">${await A.sanitizeHtml(r.value)}</div>
          <button class="btn" id="to-note">${ic('pen')} Convertir en apunte editable</button>`;
        $$('#docx-c table', vc).forEach(t => { const w = document.createElement('div'); w.className = 'tw'; t.replaceWith(w); w.appendChild(t); });
        textMarks(v, $('#docx-c', vc), doc, f);
        $('#to-note', vc).onclick = async () => { const md = (await window.mammoth.convertToMarkdown({ arrayBuffer: await blob.arrayBuffer() })).value; close(); newNote({ title: f.name.replace(/\.\w+$/, ''), body: md.replace(/\\([.()\-!#*_])/g, '$1'), sid: f.sid, tid: f.tid }); };
      }
      else if (k === 'pptx') {
        const sl = await pptxSlides(blob);
        vc.innerHTML = sl.length ? sl.map((p, i) => `<div class="slide"><small class="mute">Diapositiva ${i + 1}</small>${p.length ? `<h4>${esc(p[0])}</h4>` + p.slice(1).map(x => `<p>${esc(x)}</p>`).join('') : '<p class="mute">Sin texto</p>'}</div>`).join('') + `<p class="small mute">Vista del texto de cada diapositiva. Para verla con su diseño, descárgala.</p>` : '<div class="empty">No se encontraron diapositivas</div>';
      }
      else if (k === 'text') {
        const t = await blob.text();
        const c = document.createElement('div'); c.className = 'paper'; c.style.width = '100%'; vc.innerHTML = ''; vc.appendChild(c);
        if (/\.md$/i.test(f.name) || f.mime === 'text/markdown') await A.render(c, t); else c.innerHTML = `<pre style="white-space:pre-wrap">${esc(t)}</pre>`;
        textMarks(v, c, doc, f);
      }
      else vc.innerHTML = `<div class="empty">${ic('file')}<p>No hay vista previa para este tipo de archivo.</p><button class="btn" id="dl2">${ic('down')} Descargar</button></div>`, $('#dl2', vc).onclick = () => $('[data-dl]', v).click();
    } catch (e) { console.error(e); vc.innerHTML = `<div class="empty">${ic('alert')}<p>No se pudo abrir: ${esc(e.message || e)}</p></div>`; }
  }

  /* Subrayado de texto (apuntes, Word, Markdown) */
  function textMarks(v, el, doc, meta) {
    const va = $('#va', v);
    const list = () => S.all('marks').filter(m => m.doc === doc);
    const draw = () => {
      A.applyMarks(el, list());
      if (va) va.innerHTML = `<h3 style="margin-bottom:10px">Subrayados y notas</h3>` + (list().length ? list().map(m => `<div class="note-it"><small><mark class="hl c${m.color}">●</mark> ${A.ago(m.created)}</small>«${esc(m.quote.slice(0, 160))}»${m.note ? `<p style="margin:6px 0 0">${esc(m.note)}</p>` : ''}</div>`).join('') : '<p class="small mute">Selecciona texto para subrayarlo o añadir una nota.</p>');
    };
    draw();
    selectionTools(el, doc, meta, draw);
  }
  function selectionTools(el, doc, meta, redraw) {
    const menu = $('#selmenu');
    const hide = () => menu.hidden = true;
    const show = () => {
      const a = A.selectionAnchor(el); if (!a) return hide();
      menu.innerHTML = [1, 2, 3, 4].map(c => `<button class="sw" data-c="${c}" style="background:${['', '#ffd400', '#3fcf8a', '#ff6b9a', '#5b9bff'][c]}" aria-label="Subrayar color ${c}"></button>`).join('') +
        `<button data-a="note">${ic('note')}Nota</button><button data-a="card">${ic('cards')}Flashcard</button><button data-a="ask" class="needs-ai">${ic('spark')}Explicar</button>`;
      menu.hidden = false;
      const r = a.rect, w = menu.offsetWidth;
      menu.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
      menu.style.top = (r.top > 60 ? r.top - 50 : r.bottom + 8) + 'px';
      menu.onmousedown = e => e.preventDefault();
      menu.onclick = async e => {
        const b = e.target.closest('button'); if (!b) return;
        const base = { doc, blk: a.blk, start: a.start, end: a.end, quote: a.quote, sid: meta.sid, tid: meta.tid, color: 1 };
        hide(); getSelection().removeAllRanges();
        if (b.dataset.c) { S.put('marks', Object.assign(base, { color: +b.dataset.c })); redraw(); }
        else if (b.dataset.a === 'note') { const v = await A.modal('Nota sobre el texto', `<p class="small mute">«${esc(a.quote.slice(0, 200))}»</p><label class="f">Nota<textarea name="note" id="mk-note" required></textarea></label>`); if (v) { S.put('marks', Object.assign(base, { color: 4, note: v.note })); redraw(); } }
        else if (b.dataset.a === 'card') newCard({ sid: meta.sid, tid: meta.tid, front: '', back: a.quote });
        else if (b.dataset.a === 'ask') aiStream('Explicación', (on, sig) => A.AI.explain(a.quote, el.textContent, on, sig), { sid: meta.sid, tid: meta.tid, save: 'Guardar como apunte' });
      };
    };
    el.addEventListener('mouseup', () => setTimeout(show, 10));
    el.addEventListener('touchend', () => setTimeout(show, 250));
    document.addEventListener('selectionchange', A.debounce(() => { if (getSelection().isCollapsed) hide(); }, 150));
    el.addEventListener('click', async e => {
      const m = e.target.closest('mark.hl'); if (!m || !getSelection().isCollapsed) return;
      const mk = S.get('marks', m.dataset.id); if (!mk) return;
      const v = await A.modal('Subrayado', `<p>«${esc(mk.quote)}»</p><label class="f">Nota<textarea name="note" id="mk-edit">${esc(mk.note || '')}</textarea></label><label class="chk" style="margin-top:12px"><input type="checkbox" name="rm" id="mk-rm"> Quitar subrayado</label>`);
      if (!v) return;
      if (v.rm) S.del('marks', mk.id); else S.patch('marks', mk.id, { note: v.note });
      redraw();
    });
  }

  /* Visor PDF con subrayado por zonas y notas por página */
  async function viewPdf(v, vc, blob, f) {
    await ensurePdf();
    const pdf = await window.pdfjsLib.getDocument({ data: await blob.arrayBuffer() }).promise;
    const doc = 'file:' + f.id;
    let scale = Math.min(1.5, Math.max(0.6, (vc.clientWidth - 40) / 620)), mode = 'read';
    const va = $('#va', v);
    vc.innerHTML = '';
    const pages = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const d = document.createElement('div'); d.className = 'pg'; d.dataset.p = i; d.style.width = '600px'; d.style.height = '800px';
      vc.appendChild(d); pages.push(d);
    }
    const drawn = new Map();
    const marks = () => S.all('marks').filter(m => m.doc === doc);
    const drawMarks = d => {
      $$('.hlr,.pin', d).forEach(x => x.remove());
      const p = +d.dataset.p;
      marks().filter(m => m.page === p).forEach((m, i) => {
        if (m.kind === 'rect') { const r = document.createElement('div'); r.className = 'hlr c' + (m.color || 1); Object.assign(r.style, { left: m.x * 100 + '%', top: m.y * 100 + '%', width: m.w * 100 + '%', height: m.h * 100 + '%' }); r.title = m.note || ''; r.dataset.id = m.id; d.appendChild(r); }
        else { const b = document.createElement('button'); b.className = 'pin'; b.textContent = '✎'; b.style.left = m.x * 100 + '%'; b.style.top = m.y * 100 + '%'; b.title = m.note; b.dataset.id = m.id; d.appendChild(b); }
      });
    };
    async function render(d) {
      const p = +d.dataset.p; const key = p + '@' + scale; if (drawn.get(p) === key) return; drawn.set(p, key);
      const page = await pdf.getPage(p);
      const vp = page.getViewport({ scale });
      const dpr = Math.min(2, devicePixelRatio || 1);
      const c = document.createElement('canvas'); c.width = vp.width * dpr; c.height = vp.height * dpr; c.style.width = vp.width + 'px'; c.style.height = vp.height + 'px';
      await page.render({ canvasContext: c.getContext('2d'), viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null }).promise;
      d.style.width = vp.width + 'px'; d.style.height = vp.height + 'px';
      d.innerHTML = `<span class="pn">${p}</span>`; d.prepend(c);
      const ov = document.createElement('div'); ov.className = 'draw'; ov.hidden = mode === 'read'; d.appendChild(ov);
      drawMarks(d);
    }
    const first = await pdf.getPage(1); const vp1 = first.getViewport({ scale });
    pages.forEach(d => { d.style.width = vp1.width + 'px'; d.style.height = vp1.height + 'px'; });
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && render(e.target)), { root: vc, rootMargin: '600px' });
    pages.forEach(d => io.observe(d));
    $$('[data-z]', v).forEach(b => b.onclick = () => { scale = Math.max(0.5, Math.min(3, scale + (+b.dataset.z) * 0.2)); pages.forEach(d => { d.style.width = vp1.width / vp1.scale * scale + 'px'; d.style.height = vp1.height / vp1.scale * scale + 'px'; }); pages.forEach(d => { const r = d.getBoundingClientRect(); if (r.bottom > -800 && r.top < innerHeight + 800) render(d); }); });
    $$('#pdf-mode button', v).forEach(b => b.onclick = () => { mode = b.dataset.m; $$('#pdf-mode button', v).forEach(x => x.classList.toggle('on', x === b)); $$('.draw', vc).forEach(o => o.hidden = mode === 'read'); });
    let st = null, box = null;
    vc.addEventListener('pointerdown', e => {
      const ov = e.target.closest('.draw'); if (!ov) return;
      const d = ov.parentElement, r = d.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      if (mode === 'pin') {
        A.modal('Nota en la página ' + d.dataset.p, `<label class="f">Nota<textarea name="note" id="pin-note" required></textarea></label>`).then(v2 => { if (v2) { S.put('marks', { doc, page: +d.dataset.p, kind: 'pin', x, y, note: v2.note, sid: f.sid, tid: f.tid }); drawMarks(d); side(); } });
        return;
      }
      st = { d, x, y, r }; box = document.createElement('div'); box.className = 'hlr'; d.appendChild(box); ov.setPointerCapture(e.pointerId);
    });
    vc.addEventListener('pointermove', e => {
      if (!st) return; const { r } = st;
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      Object.assign(box.style, { left: Math.min(x, st.x) * 100 + '%', top: Math.min(y, st.y) * 100 + '%', width: Math.abs(x - st.x) * 100 + '%', height: Math.abs(y - st.y) * 100 + '%' });
      st.ex = x; st.ey = y;
    });
    vc.addEventListener('pointerup', () => {
      if (!st) return; const s = st; st = null; box.remove();
      if (s.ex == null || Math.abs(s.ex - s.x) < 0.01) return;
      S.put('marks', { doc, page: +s.d.dataset.p, kind: 'rect', x: Math.min(s.x, s.ex), y: Math.min(s.y, s.ey), w: Math.abs(s.ex - s.x), h: Math.abs(s.ey - s.y), color: 1, sid: f.sid, tid: f.tid });
      drawMarks(s.d); side();
    });
    vc.addEventListener('click', async e => {
      const t = e.target.closest('.pin,.hlr[data-id]'); if (!t || mode === 'hl') return;
      const mk = S.get('marks', t.dataset.id); if (!mk) return;
      const v2 = await A.modal(mk.kind === 'pin' ? 'Nota' : 'Subrayado', `<label class="f">Nota<textarea name="note" id="pm-note">${esc(mk.note || '')}</textarea></label><label class="chk" style="margin-top:12px"><input type="checkbox" name="rm" id="pm-rm"> Eliminar</label>`);
      if (!v2) return; if (v2.rm) S.del('marks', mk.id); else S.patch('marks', mk.id, { note: v2.note });
      drawMarks(t.parentElement); side();
    });
    const side = () => {
      const ms = marks().sort((a, b) => a.page - b.page);
      va.innerHTML = `<h3 style="margin-bottom:4px">Anotaciones</h3><p class="small mute" style="margin:0 0 10px">${pdf.numPages} páginas · Usa «Subrayar» para marcar zonas y «Nota» para fijar comentarios.</p>` +
        (ms.length ? ms.map(m => `<div class="note-it clk" data-go="${m.page}"><small>Página ${m.page} · ${m.kind === 'pin' ? 'nota' : 'subrayado'}</small>${esc(m.note || '—')}</div>`).join('') : '<p class="small mute">Aún no hay anotaciones.</p>');
      $$('[data-go]', va).forEach(x => x.onclick = () => pages[+x.dataset.go - 1].scrollIntoView({ behavior: 'smooth' }));
    };
    side();
  }

  /* ---------- IA ---------- */
  function aiMenu(o) {
    A.modal('Herramientas con IA', `<p class="small mute" style="margin-top:0">Claude trabajará solo con el texto de «${esc(o.title)}».</p>
      <div class="quick" style="grid-template-columns:repeat(2,minmax(0,1fr))">
        <button type="button" data-k="summary">${ic('doc')}Resumen<em>Guárdalo como apunte</em></button>
        <button type="button" data-k="questions">${ic('quiz')}Preguntas de examen<em>Al banco de preguntas</em></button>
        <button type="button" data-k="cards">${ic('cards')}Flashcards<em>Con repetición espaciada</em></button>
        <button type="button" data-k="concepts">${ic('target')}Conceptos clave<em>Los más importantes</em></button>
      </div>`, { ok: null, onOpen: (f, close) => $$('[data-k]', f).forEach(b => b.onclick = () => { close(null); runAi(b.dataset.k, o); }) });
  }
  async function runAi(k, o) {
    if (k === 'summary') return aiStream('Resumen · ' + o.title, (on, sig) => A.AI.summary(o.title, o.text, on, sig), { sid: o.sid, tid: o.tid, save: 'Guardar en Resúmenes', kind: 'summary', title: 'Resumen · ' + o.title });
    A.modal('Generando con Claude…', `<div class="row"><span class="spin"></span><span class="mute">Leyendo «${esc(o.title)}»…</span></div>`, { ok: null });
    try {
      if (k === 'questions') {
        const r = await A.AI.questions(o.title, o.text, { n: o.n || 8, types: o.types || A.byId[o.sid]?.qtypes });
        const qs = (r?.questions || []).filter(q => q.q);
        const v = await A.modal('Preguntas generadas (' + qs.length + ')', qs.map((q, i) => `<label class="opt"><input type="checkbox" name="q${i}" id="gq${i}" checked><span><b class="tag">${q.type === 'mc' ? 'Test' : q.type === 'tf' ? 'V/F' : 'Desarrollo'}</b> ${esc(q.q)}</span></label>`).join('') || '<p>No se generaron preguntas.</p>', { ok: 'Guardar seleccionadas', wide: true });
        if (!v) return;
        let n = 0; qs.forEach((q, i) => { if (v['q' + i]) { S.put('qs', { sid: o.sid || A.SUBJ[0].id, tid: o.tid || '', type: q.type, q: q.q, options: q.options, answer: q.type === 'mc' ? +q.answer : q.type === 'tf' ? (q.answer === true || q.answer === 'true') : q.answer, expl: q.expl, src: 'ia', from: o.src }); n++; } });
        A.toast(n + ' preguntas guardadas');
      } else if (k === 'cards') {
        const r = await A.AI.cards(o.title, o.text);
        const cs = (r?.cards || []).filter(c => c.front && c.back);
        const v = await A.modal('Flashcards generadas (' + cs.length + ')', cs.map((c, i) => `<label class="opt"><input type="checkbox" name="c${i}" id="gc${i}" checked><span><b>${esc(c.front)}</b><br><span class="mute small">${esc(c.back)}</span></span></label>`).join(''), { ok: 'Guardar seleccionadas', wide: true });
        if (!v) return;
        let n = 0; cs.forEach((c, i) => { if (v['c' + i]) { S.put('cards', { sid: o.sid || A.SUBJ[0].id, tid: o.tid || '', front: c.front, back: c.back, src: 'ia' }); n++; } });
        A.toast(n + ' flashcards guardadas');
      } else if (k === 'concepts') {
        const r = await A.AI.concepts(o.title, o.text);
        const cs = r?.concepts || [];
        const v = await A.modal('Conceptos clave', cs.map((c, i) => `<label class="opt"><input type="checkbox" name="k${i}" id="gk${i}"><span><b>${i + 1}. ${esc(c.name)}</b><br><span class="small">${esc(c.why)}</span><br><span class="small mute">«${esc(c.quote)}»</span></span></label>`).join(''), { ok: 'Crear flashcards de los marcados', wide: true });
        if (!v) return;
        let n = 0; cs.forEach((c, i) => { if (v['k' + i]) { S.put('cards', { sid: o.sid || A.SUBJ[0].id, tid: o.tid || '', front: c.name, back: c.why + (c.quote ? '\n«' + c.quote + '»' : ''), src: 'ia' }); n++; } });
        if (n) A.toast(n + ' flashcards creadas');
      }
    } catch (e) { A._mclose?.(null); A.toast(A.AI.err(e)); }
  }
  async function aiStream(title, fn, o = {}) {
    const ac = new AbortController(); let text = '';
    const p = A.modal(title, `<div class="ai-tag">${ic('spark')} Generado por Claude a partir de tus apuntes</div><div class="md ai-out" id="ai-out"><p class="mute"><span class="spin"></span> Pensando…</p></div>`, { ok: o.save || null, wide: true });
    const out = () => $('#ai-out');
    const upd = A.debounce(() => { if (out()) A.render(out(), text); }, 120);
    fn(({ text: t }) => { text = t; upd(); }, ac.signal).then(t => { text = t || text; if (out()) A.render(out(), text); }).catch(e => { if (out()) out().innerHTML = `<p class="mute">${esc(A.AI.err(e))}</p>`; });
    const v = await p; ac.abort();
    if (v && o.save && text) { S.put('notes', { title: o.title || title, body: text, sid: o.sid || '', tid: o.tid || '', kind: o.kind || 'note', src: 'ia' }); A.toast('Guardado'); }
  }

  /* ---------- Paleta de búsqueda (⌘K) ---------- */
  function palette() {
    const p = $('#palette');
    p.innerHTML = `<div class="pal"><input type="search" id="pal-q" placeholder="Busca temas, apuntes, documentos, tareas…" autocomplete="off"><div class="res" id="pal-r"></div></div>`;
    p.classList.add('on');
    const q = $('#pal-q'), r = $('#pal-r');
    let items = [], sel = 0;
    const close = () => { p.classList.remove('on'); p.innerHTML = ''; };
    p.onclick = e => { if (e.target === p) close(); };
    const base = [
      ['Inicio', 'inicio', 'home'], ['Planificación de exámenes', 'plan', 'plan'], ['Calendario', 'calendario', 'cal'], ['Tareas', 'tareas', 'task'],
      ['Centro de estudio', 'estudio', 'study'], ['Flashcards', 'estudio-flashcards', 'cards'], ['Tests', 'estudio-tests', 'quiz'], ['Temporizador', 'estudio-concentracion', 'timer'], ['Documentos', 'docs', 'folder']
    ];
    const run = () => {
      const s = A.norm(q.value.trim());
      const res = [];
      if (!s) base.forEach(([l, h, i]) => res.push({ g: 'Ir a', l, h, i }));
      else {
        base.forEach(([l, h, i]) => A.norm(l).includes(s) && res.push({ g: 'Ir a', l, h, i }));
        A.SUBJ.forEach(su => {
          if (A.norm(su.name).includes(s)) res.push({ g: 'Asignaturas', l: su.name, h: su.id, i: 'book', sid: su.id });
          [...A.topicsOf(su.id), ...A.resOf(su.id)].forEach(t => {
            if (A.norm(t.title + ' ' + (t.label || '')).includes(s)) res.push({ g: 'Temas', l: (t.res ? '' : t.label + ' · ') + t.title, h: su.id + '-' + (t.res ? 'apuntes' : 'tema-' + t.n), i: 'book', sid: su.id, x: t.res ? t.id : null });
            else (t.subs || []).forEach(h => { if (A.norm(h).includes(s)) res.push({ g: 'Apartados', l: h, h: su.id + '-' + (t.res ? 'apuntes' : 'tema-' + t.n), i: 'list', sid: su.id, sub: t.res ? t.title : t.label }); });
          });
        });
        S.all('notes').forEach(n => A.norm(n.title + ' ' + n.body).includes(s) && res.push({ g: 'Mis apuntes', l: n.title, h: 'nota-' + n.id, i: 'pen', sid: n.sid }));
        S.all('files').forEach(f => A.norm(f.name).includes(s) && res.push({ g: 'Documentos', l: f.name, file: f.id, i: 'file', sid: f.sid }));
        S.all('tasks').forEach(t => A.norm(t.title).includes(s) && res.push({ g: 'Tareas', l: t.title, h: 'tareas', i: 'task', sid: t.sid }));
      }
      items = res.slice(0, 60); sel = 0;
      let g = '';
      r.innerHTML = items.map((it, i) => (it.g !== g ? `<div class="gh">${esc(g = it.g)}</div>` : '') + `<a href="${it.h ? '#' + it.h : '#'}" data-i="${i}" class="${i === 0 ? 'on' : ''}">${ic(it.i)}<span>${esc(it.l)}</span><small>${esc(it.sub || (it.sid ? A.byId[it.sid].short : ''))}</small></a>`).join('') || '<p class="mute" style="padding:12px">Sin resultados</p>';
    };
    const go = i => { const it = items[i]; if (!it) return; close(); if (it.file) openFile(it.file); else location.hash = it.h; };
    r.onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); go(+a.dataset.i); };
    q.oninput = run;
    q.onkeydown = e => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, Math.min(items.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1))); $$('a', r).forEach(a => a.classList.toggle('on', +a.dataset.i === sel)); $(`a[data-i="${sel}"]`, r)?.scrollIntoView({ block: 'nearest' }); }
      if (e.key === 'Enter') { e.preventDefault(); go(sel); }
    };
    run(); q.focus();
  }
  addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palette(); } });

  /* ---------- Piezas visuales ---------- */
  const fileIcon = k => ({ pdf: 'doc', img: 'img', docx: 'doc', pptx: 'slides', text: 'file' })[k] || 'file';
  const docCard = f => {
    const k = S.kindOf(f), ext = (f.name.split('.').pop() || '').slice(0, 5);
    return `<button class="doc" data-open="${f.id}" style="${sc(f.sid)}"><div class="th">${ic(fileIcon(k))}<span class="ext">${esc(ext)}</span>${f.local ? `<span class="loc tag" title="Guardado solo en este navegador">Este dispositivo</span>` : ''}</div>
      ${f.fav ? `<span class="fav">${ic('star')}</span>` : ''}
      <div class="bd"><b>${esc(f.name)}</b><small>${f.sid ? esc(A.byId[f.sid].short) + ' · ' : ''}${esc((A.CATS.find(c => c[0] === f.cat) || [, ''])[1])} · ${A.fsize(f.size || 0)}</small></div></button>`;
  };
  document.addEventListener('click', e => { const d = e.target.closest('[data-open]'); if (d) { e.preventDefault(); openFile(d.dataset.open); } });

  Object.assign(A, { U: { sc, spill, stSel, newTask, newEvent, newCard, newQuestion, newNote, upload, handleFiles, T, openFile, textOfFile, aiMenu, runAi, aiStream, palette, docCard, selectionTools, ensurePdf } });
}
