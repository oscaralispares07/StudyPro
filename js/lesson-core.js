/* Núcleo de las clases narradas: registro, ayudas para escribirlas y cálculo de la línea de tiempo.
   No toca el DOM, así también sirve para generar el índice de duraciones. */
{
  const A = (typeof window !== 'undefined' ? window : globalThis).A = (typeof window !== 'undefined' ? window : globalThis).A || {};
  const CPS = 14.5;   // caracteres por segundo de narración a velocidad 1
  const GAP = 0.6;    // pausa entre pasos
  A.LES = A.LES || {};
  A.lesson = (sid, n, def) => { def.sid = sid; def.n = n; def.id = sid + '-' + n; A.LES[def.id] = def; return def; };

  // Pregunta abierta: se piensa (cuenta atrás) y luego se ve la respuesta
  const Q = (q, a, o = {}) => Object.assign({ k: 'quiz', q, a }, o);
  // Pregunta tipo test interactiva: opciones, índice correcto, explicación
  const M = (q, opts, ok, expl, o = {}) => Object.assign({ k: 'mcq', q, opts, ok, expl }, o);

  // Convierte el marcado de las diapositivas en texto que se puede leer en voz alta
  const say = t => String(t)
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1 entre $2')
    .replace(/\\sqrt\{([^{}]*)\}/g, 'raíz de $1')
    .replace(/\^\{?2\}?/g, ' al cuadrado').replace(/\^\{?3\}?/g, ' al cubo')
    .replace(/\\(cdot|times)/g, ' por ').replace(/\\(leq|le)\b/g, ' menor o igual que ').replace(/\\(geq|ge)\b/g, ' mayor o igual que ')
    .replace(/\\neq/g, ' distinto de ').replace(/\\(Delta)/g, 'incremento de ').replace(/\\(sum)/g, 'suma de ').replace(/\\(bar)\{([^{}]*)\}/g, '$2 media')
    .replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}_]/g, ' ');
  const plain = s => String(s ?? '')
    .replace(/\$([^$]+)\$/g, (_, t) => say(t))
    .replace(/\*\*|__/g, '').replace(/(^|[\s(])_(.+?)_/g, '$1$2')
    .replace(/\s*→\s*/g, ': ').replace(/≠/g, ' distinto de ').replace(/⇄/g, ' y ').replace(/≈/g, ' aproximadamente ')
    .replace(/≤/g, ' menor o igual que ').replace(/≥/g, ' mayor o igual que ').replace(/↑/g, ' sube').replace(/↓/g, ' baja')
    .replace(/\s+/g, ' ').trim();
  const LET = ['a', 'b', 'c', 'd', 'e'];

  function prep(L) {
    if (L.beats) return L;
    L.beats = []; L.scenes = []; let t = 0;
    L.chapters.forEach((ch, ci) => {
      ch.t = t; ch.b0 = L.beats.length;
      ch.scenes.forEach(sc => {
        sc.ci = ci; sc.idx = L.scenes.length; sc.L = L; L.scenes.push(sc); sc.b0 = L.beats.length;
        const push = (text, r, wait) => { text = text || ''; const d = (text ? text.length / CPS + GAP : 1.6) + (wait || 0); L.beats.push({ t, d, text, sc, r, wait: wait || 0, i: L.beats.length }); t += d; };
        if (sc.k === 'quiz') {
          if (sc.intro) push(sc.intro, 0);
          push(sc.nq || 'Pregunta. ' + plain(sc.q), 1, sc.wait ?? 8);
          push(sc.na || plain(sc.a), 2);
        } else if (sc.k === 'mcq') {
          if (sc.intro) push(sc.intro, 0);
          push(sc.nq || 'Pregunta tipo test. ' + plain(sc.q) + ' ' + sc.opts.map((o, i) => LET[i] + ': ' + plain(o) + '.').join(' '), 1, sc.wait ?? 12);
          push(sc.na || 'La correcta es la ' + LET[sc.ok] + '. ' + plain(sc.expl || ''), 2);
        } else {
          const items = sc.items || [];
          if (sc.intro) push(sc.intro, 0);
          items.forEach((it, i) => { if (it.n) push(it.n, i + 1, it.wait); });
          const last = items.length;
          if (sc.outro) push(sc.outro, last + (sc.res ? 1 : 0));
          else if (last && !items[last - 1].n) push('', last);
          if (sc.b0 === L.beats.length) push(sc.say || '', last);
        }
        sc.b1 = L.beats.length - 1;
      });
      ch.dur = t - ch.t;
    });
    L.dur = t;
    return L;
  }
  A.LX = { Q, M, plain, prep, CPS, LET };
}
