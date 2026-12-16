/* Gestión documental */
{
  const A = window.A, { $, $$, esc, ic, S } = A;
  const U = () => A.U;
  const KINDS = [['', 'Todos los tipos'], ['pdf', 'PDF'], ['docx', 'Word'], ['pptx', 'Presentaciones'], ['img', 'Imágenes'], ['text', 'Texto'], ['other', 'Otros']];

  A.V.docs = el => {
    const f = Object.assign({ place: 'all', q: '', kind: '', cat: '', view: 'grid', sort: 'new' }, A.docF || {});
    const set = ch => { A.docF = Object.assign({}, f, ch); A.V.docs(el); };
    const files = S.all('files');
    const folders = S.all('folders').sort((a, b) => a.name.localeCompare(b.name));
    const recent = new Set((S.prefs().recent || []).filter(r => r.kind === 'file').map(r => r.ref));
    let list = files.filter(x =>
      (f.place === 'all' || (f.place === 'fav' && x.fav) || (f.place === 'recent' && recent.has(x.id)) || (f.place === 'none' && !x.sid && !x.folder) || (f.place.startsWith('s:') && x.sid === f.place.slice(2)) || (f.place.startsWith('f:') && x.folder === f.place.slice(2))) &&
      (!f.kind || S.kindOf(x) === f.kind) && (!f.cat || x.cat === f.cat) && (!f.q || A.norm(x.name + ' ' + (A.byId[x.sid]?.name || '') + ' ' + A.tLabel(x.sid, x.tid)).includes(A.norm(f.q))));
    list.sort(f.sort === 'name' ? (a, b) => a.name.localeCompare(b.name) : f.sort === 'size' ? (a, b) => (b.size || 0) - (a.size || 0) : (a, b) => b.created - a.created);
    const cnt = fn => files.filter(fn).length;
    const pre = f.place.startsWith('s:') ? { sid: f.place.slice(2) } : f.place.startsWith('f:') ? { folder: f.place.slice(2) } : {};
    const used = files.reduce((a, x) => a + (x.size || 0), 0);
    el.innerHTML = `<div class="ph"><div><h1>Documentos</h1><p>${files.length} archivos · ${A.fsize(used)}</p></div><span class="sp"></span><button class="btn pri" id="d-up">${ic('up')} Subir</button></div>
      <div class="dside"><nav class="ftree card" style="padding:8px">
        ${[['all', 'Todos', 'folder', files.length], ['fav', 'Favoritos', 'star', cnt(x => x.fav)], ['recent', 'Recientes', 'clock', recent.size]].map(([k, l, i, n]) => `<button data-p="${k}" class="${f.place === k ? 'on' : ''}">${ic(i)}${l}<em>${n || ''}</em></button>`).join('')}
        <div class="nav-h" style="padding:10px 10px 4px">Asignaturas</div>
        ${A.SUBJ.map(s => `<button data-p="s:${s.id}" class="${f.place === 's:' + s.id ? 'on' : ''}"><i class="sdot" style="--c:${s.color}"></i>${esc(s.short)}<em>${cnt(x => x.sid === s.id) || ''}</em></button>`).join('')}
        <button data-p="none" class="${f.place === 'none' ? 'on' : ''}">${ic('file')}Sin clasificar<em>${cnt(x => !x.sid && !x.folder) || ''}</em></button>
        <div class="nav-h row" style="padding:10px 4px 4px 10px">Carpetas<span class="sp"></span><button class="ibtn sm" id="fd-new" aria-label="Nueva carpeta" style="width:30px;height:30px;min-height:0;padding:0">${ic('plus')}</button></div>
        ${folders.map(x => `<button data-p="f:${x.id}" class="${f.place === 'f:' + x.id ? 'on' : ''}">${ic('folder')}${esc(x.name)}<em>${cnt(y => y.folder === x.id) || ''}</em></button>`).join('') || '<p class="tiny mute" style="padding:0 10px">Crea carpetas para agrupar material de varias asignaturas.</p>'}
      </nav>
      <div>
        <div class="row" style="margin-bottom:12px"><input type="search" id="d-q" placeholder="Buscar por nombre, asignatura o tema" value="${esc(f.q)}" style="max-width:340px">
          <select id="d-k" style="width:auto">${KINDS.map(([k, l]) => `<option value="${k}" ${k === f.kind ? 'selected' : ''}>${l}</option>`).join('')}</select>
          <select id="d-c" style="width:auto"><option value="">Todo el material</option>${A.CATS.map(([k, l]) => `<option value="${k}" ${k === f.cat ? 'selected' : ''}>${l}</option>`).join('')}</select>
          <select id="d-s" style="width:auto" aria-label="Ordenar"><option value="new" ${f.sort === 'new' ? 'selected' : ''}>Más recientes</option><option value="name" ${f.sort === 'name' ? 'selected' : ''}>Nombre</option><option value="size" ${f.sort === 'size' ? 'selected' : ''}>Tamaño</option></select>
          <span class="sp"></span><div class="seg"><button data-v="grid" class="${f.view === 'grid' ? 'on' : ''}" aria-label="Cuadrícula">${ic('grid')}</button><button data-v="list" class="${f.view === 'list' ? 'on' : ''}" aria-label="Lista">${ic('list')}</button></div>
          ${f.place.startsWith('f:') ? `<button class="btn sm" id="fd-ren">${ic('edit')} Carpeta</button><button class="btn sm" id="fd-del">${ic('trash')}</button>` : ''}</div>
        <div class="dz" data-pre='${esc(JSON.stringify(pre))}' style="margin-bottom:14px">${ic('up')} Arrastra aquí PDFs, Word, presentaciones o imágenes</div>
        ${!list.length ? `<div class="empty">${ic('folder')}<p>${files.length ? 'No hay documentos con este filtro.' : 'Aún no has subido documentos. Sube tus PDFs, Word, presentaciones e imágenes y organízalos por asignatura, tema y carpeta.'}</p></div>`
          : f.view === 'grid' ? `<div class="docs">${list.map(x => `<div style="position:relative">${U().docCard(x)}<button class="ibtn sm" data-act="${x.id}" aria-label="Acciones" style="position:absolute;right:6px;bottom:6px;background:var(--card)">${ic('menu')}</button></div>`).join('')}</div>`
          : `<div class="card p0"><div class="tw2"><table class="dtable"><thead><tr><th style="padding-left:16px">Nombre</th><th>Asignatura · tema</th><th>Material</th><th>Tamaño</th><th>Subido</th><th></th></tr></thead><tbody>${list.map(x => `<tr class="clk" data-open="${x.id}"><td style="padding-left:16px">${x.fav ? '★ ' : ''}${esc(x.name)}${x.local ? ' <span class="tag">este dispositivo</span>' : ''}</td><td class="small">${esc(A.byId[x.sid]?.short || '—')} ${esc(A.topic(x.sid, x.tid)?.label || '')}</td><td class="small">${esc((A.CATS.find(c => c[0] === x.cat) || [, ''])[1])}</td><td class="small num">${A.fsize(x.size || 0)}</td><td class="small">${A.ago(x.created)}</td><td><button class="ibtn sm" data-act="${x.id}" aria-label="Acciones">${ic('menu')}</button></td></tr>`).join('')}</tbody></table></div></div>`}
      </div></div>`;
    $$('[data-p]', el).forEach(b => b.onclick = () => set({ place: b.dataset.p }));
    $('#d-q', el).oninput = A.debounce(e => { set({ q: e.target.value }); const i = $('#d-q', el); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }, 250);
    $('#d-k', el).onchange = e => set({ kind: e.target.value });
    $('#d-c', el).onchange = e => set({ cat: e.target.value });
    $('#d-s', el).onchange = e => set({ sort: e.target.value });
    $$('.seg [data-v]', el).forEach(b => b.onclick = () => set({ view: b.dataset.v }));
    $('#d-up', el).onclick = () => U().upload(pre);
    $('#fd-new', el).onclick = async () => { const v = await A.modal('Nueva carpeta', `<label class="f">Nombre<input type="text" name="name" id="fd-name" required></label>`, { ok: 'Crear' }); if (v) { const x = S.put('folders', { name: v.name }); set({ place: 'f:' + x.id }); } };
    $('#fd-ren', el)?.addEventListener('click', async () => { const id = f.place.slice(2), x = S.get('folders', id); const v = await A.modal('Renombrar carpeta', `<label class="f">Nombre<input type="text" name="name" id="fd-rn" required value="${esc(x.name)}"></label>`); if (v) S.patch('folders', id, { name: v.name }); });
    $('#fd-del', el)?.addEventListener('click', async () => { const id = f.place.slice(2), x = S.get('folders', id); if (await A.confirmDlg('Eliminar carpeta', `Se elimina «${x.name}». Sus documentos no se borran: quedan sin carpeta.`)) { S.all('files').filter(y => y.folder === id).forEach(y => S.patch('files', y.id, { folder: '' })); S.del('folders', id); set({ place: 'all' }); } });
    $$('[data-act]', el).forEach(b => b.onclick = e => { e.stopPropagation(); e.preventDefault(); actions(b.dataset.act); });
  };

  async function actions(id) {
    const x = S.get('files', id); if (!x) return;
    A.modal(x.name, `<div class="list">
      ${[['open', 'eye', 'Abrir'], ['fav', 'star', x.fav ? 'Quitar de favoritos' : 'Marcar como favorito'], ['ren', 'edit', 'Renombrar'], ['move', 'move', 'Mover / clasificar'], ['dl', 'down', 'Descargar'], ['del', 'trash', 'Eliminar']].map(([k, i, l]) => `<a class="li clk" href="#" data-k="${k}">${ic(i)}<div class="t"><b>${l}</b></div></a>`).join('')}</div>
      <p class="small mute" style="margin:12px 0 0">${A.fsize(x.size || 0)} · subido ${A.ago(x.created)} · ${x.local ? 'guardado en este navegador' : 'guardado en tu cuenta'}</p>`, {
      ok: null, onOpen: (f, close) => $$('[data-k]', f).forEach(a => a.onclick = async e => {
        e.preventDefault(); close(null);
        const k = a.dataset.k;
        if (k === 'open') U().openFile(id);
        if (k === 'fav') S.patch('files', id, { fav: !x.fav });
        if (k === 'dl') { try { await S.download(x.name, await S.getBlob(x)); } catch (er) { A.toast(er.message); } }
        if (k === 'ren') { const v = await A.modal('Renombrar', `<label class="f">Nombre<input type="text" name="name" id="rn-name" required value="${esc(x.name)}"></label>`); if (v) S.patch('files', id, { name: v.name }); }
        if (k === 'move') {
          const v = await A.modal('Mover / clasificar', `<div class="frow"><label class="f">Asignatura<select name="sid" id="mv-sid">${A.subjOpts(x.sid, 'Sin asignatura')}</select></label><label class="f">Tema<select name="tid" id="mv-tid">${A.topicOpts(x.sid, x.tid)}</select></label></div>
            <div class="frow"><label class="f">Material<select name="cat" id="mv-cat">${A.CATS.map(([c, l]) => `<option value="${c}" ${c === x.cat ? 'selected' : ''}>${l}</option>`).join('')}</select></label><label class="f">Carpeta<select name="folder" id="mv-folder"><option value="">Sin carpeta</option>${S.all('folders').map(y => `<option value="${y.id}" ${y.id === x.folder ? 'selected' : ''}>${esc(y.name)}</option>`).join('')}</select></label></div>`, { ok: 'Mover', onOpen: f2 => A.bindSubjTopic(f2, 'sid', 'tid') });
          if (v) S.patch('files', id, v);
        }
        if (k === 'del' && await A.confirmDlg('Eliminar documento', `¿Eliminar «${x.name}» para siempre? También se borran sus anotaciones.`)) {
          S.del('files', id); S.all('marks').filter(m => m.doc === 'file:' + id).forEach(m => S.del('marks', m.id)); S.dropBlob(x); A.toast('Documento eliminado');
        }
      })
    });
  }
}
