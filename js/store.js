/* Almacenamiento: copia local inmediata + sincronización con tu base de datos privada (db) + archivos (assets / IndexedDB). */
{
  const A = window.A;
  const PFX = 'campus27:';
  const COLS = ['prefs', 'topics', 'tasks', 'events', 'notes', 'cards', 'qs', 'attempts', 'sessions', 'files', 'folders', 'marks', 'sims', 'goals', 'lprog', 'vnotes'];
  const mem = {};
  const listeners = new Set();
  const lsGet = k => { try { return JSON.parse(localStorage.getItem(PFX + k) || 'null'); } catch { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch { } };
  COLS.forEach(c => mem[c] = lsGet(c) || {});

  let db = null, uid = null, sync = 'local';
  const queue = new Map(); let flushing = false;
  const emit = debounceEmit();
  function debounceEmit() { let t; return (c) => { clearTimeout(t); t = setTimeout(() => listeners.forEach(f => f(c)), 30); }; }

  const save = c => lsSet(c, mem[c]);
  const all = c => Object.values(mem[c]).filter(x => !x.del);
  const get = (c, id) => { const x = mem[c][id]; return x && !x.del ? x : null; };
  const put = (c, obj) => {
    if (!obj.id) obj.id = A.uid();
    if (!obj.created) obj.created = Date.now();
    obj.upd = Date.now();
    mem[c][obj.id] = obj; save(c); push(c, obj); emit(c);
    return obj;
  };
  const patch = (c, id, ch) => { const o = get(c, id); if (!o) return null; return put(c, Object.assign({}, o, ch)); };
  const del = (c, id) => {
    const o = mem[c][id]; if (!o) return;
    const t = { id, del: true, upd: Date.now() };
    mem[c][id] = t; save(c); push(c, t); emit(c);
    return o;
  };
  const restore = (c, o) => put(c, Object.assign({}, o));
  const on = f => { listeners.add(f); return () => listeners.delete(f); };

  /* Preferencias: un documento */
  const DEF = { theme: 'auto', hours: [4, 6, 6, 6, 6, 6, 4], dayH: {}, eve: true, goalMin: 240, examEdit: {}, hiddenFixed: {}, recent: [], examMin: {} };
  const prefs = () => Object.assign({}, DEF, get('prefs', 'main') || {});
  const setPrefs = ch => put('prefs', Object.assign(prefs(), ch, { id: 'main' }));

  /* Sincronización */
  function push(c, o) {
    if (!db) return;
    queue.set(c + '\u0001' + o.id, [c, o]);
    flush();
  }
  async function flush() {
    if (flushing || !db) return; flushing = true;
    try {
      while (queue.size) {
        const [k, [c, o]] = queue.entries().next().value;
        queue.delete(k);
        try { await db.doc(`data/users/${uid}/lists/${c}/${o.id}`).set(o); }
        catch (e) { console.warn('sync', e); setSync('error'); }
      }
      if (sync !== 'error') setSync('cloud');
    } finally { flushing = false; }
  }
  function setSync(s) { sync = s; const el = document.getElementById('sync'); if (el) { el.dataset.s = s; el.title = s === 'cloud' ? 'Guardado en tu cuenta (se sincroniza entre dispositivos)' : s === 'error' ? 'Error al sincronizar; se reintentará' : 'Guardado en este navegador'; el.querySelector('span').textContent = s === 'cloud' ? 'Sincronizado' : s === 'error' ? 'Sin conexión' : 'Local'; } }

  async function connect() {
    try {
      const cl = window.claude; if (!cl?.use) return;
      const [d, u] = await Promise.all([cl.use('db'), cl.use('user')]);
      if (!d || !u) return;
      uid = await u.id(); if (!uid) return;
      db = d;
      COLS.forEach(c => {
        let first = true;
        db.collection(`data/users/${uid}/lists/${c}`).onSnapshot(snap => {
          let changed = false;
          const seen = new Set();
          snap.docs.forEach(s => {
            const r = s.data(); if (!r || !r.id) return; seen.add(r.id);
            const l = mem[c][r.id];
            if (!l || (r.upd || 0) > (l.upd || 0)) { mem[c][r.id] = Object.assign({}, r); changed = true; }
          });
          if (first && !snap.metadata?.fromCache) {
            first = false;
            Object.values(mem[c]).forEach(l => { if (!seen.has(l.id)) push(c, l); else { const r = snap.docs.find(s => s.id === l.id)?.data(); if (r && (l.upd || 0) > (r.upd || 0)) push(c, l); } });
          }
          if (changed) { save(c); emit(c); }
          setSync('cloud');
        }, e => { console.warn(e); setSync('error'); });
      });
    } catch (e) { console.warn('db no disponible', e); }
  }

  /* Archivos */
  let assets = null;
  const assetsReady = (async () => { try { assets = await window.claude?.use?.('assets'); } catch { } return assets; })();
  const idb = new Promise((ok) => {
    try {
      const r = indexedDB.open('campus27', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('blobs');
      r.onsuccess = () => ok(r.result); r.onerror = () => ok(null);
    } catch { ok(null); }
  });
  const idbDo = async (mode, fn) => { const d = await idb; if (!d) throw new Error('Sin almacenamiento local'); return new Promise((ok, ko) => { const tx = d.transaction('blobs', mode); const rq = fn(tx.objectStore('blobs')); rq.onsuccess = () => ok(rq.result); rq.onerror = () => ko(rq.error); }); };
  const CLOUD_OK = /^(application\/pdf|image\/|text\/|application\/json|text\/csv|text\/markdown)/;
  async function saveBlob(file, meta) {
    const mime = file.type || guessMime(file.name);
    let assetId = null;
    if (CLOUD_OK.test(mime)) {
      await Promise.race([assetsReady, new Promise(r => setTimeout(r, 4000))]);
      if (assets) {
        try { const r = await assets.upload(new Blob([file], { type: mime })); assetId = r.id; }
        catch (e) { console.warn('asset', e); }
      }
    }
    if (!assetId) await idbDo('readwrite', s => s.put(file, meta.id));
    return { assetId, local: !assetId, mime };
  }
  async function getBlob(f) {
    if (f.assetId) { const r = await fetch('/_blob/' + f.assetId); if (!r.ok) throw new Error('No se pudo descargar'); return await r.blob(); }
    const b = await idbDo('readonly', s => s.get(f.id));
    if (!b) throw new Error('Este archivo está guardado en otro dispositivo');
    return b;
  }
  async function dropBlob(f) {
    try { if (f.assetId && assets) await assets.delete(f.assetId); else await idbDo('readwrite', s => s.delete(f.id)); } catch { }
  }
  function guessMime(n) {
    const e = (n.split('.').pop() || '').toLowerCase();
    return ({ pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', md: 'text/markdown', txt: 'text/plain', csv: 'text/csv', json: 'application/json',
      docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', doc: 'application/msword',
      pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', ppt: 'application/vnd.ms-powerpoint',
      xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })[e] || 'application/octet-stream';
  }
  const kindOf = f => {
    const n = (f.name || '').toLowerCase(), m = f.mime || '';
    if (m === 'application/pdf' || n.endsWith('.pdf')) return 'pdf';
    if (m.startsWith('image/')) return 'img';
    if (/\.docx$/.test(n)) return 'docx';
    if (/\.pptx$/.test(n)) return 'pptx';
    if (/\.(md|txt|csv|json)$/.test(n) || m.startsWith('text/')) return 'text';
    return 'other';
  };

  /* Descargas */
  let dl = null; const dlReady = (async () => { try { dl = await window.claude?.use?.('downloads'); } catch { } })();
  async function download(name, data) {
    await Promise.race([dlReady, new Promise(r => setTimeout(r, 2000))]);
    if (!dl) { A.toast('Las descargas no están disponibles en esta vista'); return false; }
    try { await dl.save({ filename: name, data }); return true; } catch (e) { if (e?.code !== 'cancelled') A.toast('No se pudo descargar'); return false; }
  }

  /* Recientes */
  const touch = (kind, ref, label, subj) => {
    const p = prefs();
    const f = (p.recent || [])[0];
    if (f && f.kind === kind && f.ref === ref && Date.now() - f.ts < 300000) return;
    const r = [{ kind, ref, label, subj, ts: Date.now() }, ...(p.recent || []).filter(x => !(x.kind === kind && x.ref === ref))].slice(0, 12);
    setPrefs({ recent: r });
  };

  /* Exportar todo (copia de seguridad) */
  const exportAll = () => { const o = {}; COLS.forEach(c => o[c] = all(c)); return o; };
  const importAll = o => { COLS.forEach(c => (o[c] || []).forEach(x => put(c, x))); };

  setTimeout(connect, 0);
  Object.assign(A, { S: { all, get, put, patch, del, restore, on, prefs, setPrefs, saveBlob, getBlob, dropBlob, kindOf, guessMime, download, touch, exportAll, importAll, syncState: () => sync, assetsReady: () => assetsReady } });
}
