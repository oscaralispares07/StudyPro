/* Lógica: estado de temas, repasos espaciados, planificación de exámenes, estadísticas. */
{
  const A = window.A, S = () => A.S;
  const FACT = { pending: 1, learning: 0.6, practiced: 0.3, mastered: 0 };
  const STW = { pending: 0, learning: 0.35, practiced: 0.7, mastered: 1 };
  const IV = [1, 3, 7, 14, 30];

  const examOf = sid => { const s = A.byId[sid]; const e = S().prefs().examEdit?.[sid] || {}; return { date: e.date || s.exam.date, time: e.time ?? s.exam.time, minutes: +(S().prefs().examMin?.[sid] || s.exam.minutes || 0) || null }; };
  const daysTo = sid => A.diffDays(A.today(), examOf(sid).date);
  const ordered = () => [...A.SUBJ].sort((a, b) => examOf(a.id).date.localeCompare(examOf(b.id).date));

  const tkey = (sid, tid) => sid + '-' + tid;
  const tstate = (sid, tid) => S().get('topics', tkey(sid, tid)) || { st: 'pending', revs: [] };
  function setStatus(sid, tid, st) {
    const o = Object.assign({ id: tkey(sid, tid), sid, tid, revs: [] }, tstate(sid, tid), { st });
    if ((st === 'practiced' || st === 'mastered') && !o.next) o.next = nextReview(sid, o.revs.length);
    if (st === 'pending') o.next = null;
    S().put('topics', o);
  }
  function nextReview(sid, n) {
    const d = A.addDays(A.today(), IV[Math.min(n, IV.length - 1)]);
    const ex = examOf(sid).date, cap = A.addDays(ex, -1);
    return A.diffDays(A.today(), ex) > 1 && d > cap ? cap : d;
  }
  function review(sid, tid) {
    const o = Object.assign({ id: tkey(sid, tid), sid, tid, st: 'learning' }, tstate(sid, tid));
    o.revs = [...(o.revs || []), Date.now()];
    if (o.st === 'pending') o.st = 'learning';
    o.next = nextReview(sid, o.revs.length);
    S().put('topics', o);
  }
  const reviewsDue = (day = A.today()) => S().all('topics').filter(t => t.next && t.next <= day && A.byId[t.sid] && A.topic(t.sid, t.tid));

  /* Progreso de una asignatura (0–1) según el estado de cada tema, ponderado por extensión */
  function progress(sid) {
    const ts = A.topicsOf(sid); if (!ts.length) return 0;
    const tot = ts.reduce((a, t) => a + t.chars, 0);
    return ts.reduce((a, t) => a + t.chars * STW[tstate(sid, t.id).st], 0) / tot;
  }
  const counts = sid => { const c = { pending: 0, learning: 0, practiced: 0, mastered: 0 }; A.topicsOf(sid).forEach(t => c[tstate(sid, t.id).st]++); return c; };

  /* Horas registradas */
  const minutes = (f = () => true) => S().all('sessions').filter(f).reduce((a, s) => a + (+s.min || 0), 0);
  const minBySubj = sid => minutes(s => s.sid === sid);
  const minToday = () => minutes(s => s.day === A.today());
  const logSession = (o) => S().put('sessions', Object.assign({ day: A.today() }, o));

  /* Disponibilidad diaria (horas) */
  const dayHours = k => { const p = S().prefs(); return k in (p.dayH || {}) ? +p.dayH[k] : +(p.hours?.[A.pdate(k).getDay()] ?? 0); };

  /* Planificador:
     1. El trabajo pendiente de cada asignatura = extensión de sus apuntes × lo que falta de cada tema.
     2. Cada día se reparte entre las asignaturas que aún no han tenido examen, en proporción al ritmo
        que necesita cada una para llegar a su examen (trabajo pendiente ÷ horas disponibles hasta su examen).
     3. Opcional: la víspera de cada examen se dedica entera a esa asignatura. El día de un examen se estudia la mitad. */
  function plan(from = A.today()) {
    const p = S().prefs();
    const subs = A.SUBJ.map(s => {
      const ex = examOf(s.id).date;
      const tps = A.topicsOf(s.id).map(t => ({ t, st: tstate(s.id, t.id).st, w: t.chars * FACT[tstate(s.id, t.id).st] })).filter(x => x.w > 0);
      return { sid: s.id, ex, tps, rem: tps.reduce((a, x) => a + x.w, 0) };
    });
    const last = subs.reduce((m, s) => s.ex > m ? s.ex : m, from);
    const days = [];
    for (let k = from; k <= last; k = A.addDays(k, 1)) days.push(k);
    const examDay = k => subs.some(s => s.ex === k);
    const cap = k => Math.round(dayHours(k) * 60 * (examDay(k) ? 0.5 : 1));
    const capUntil = {}; // minutos disponibles para s desde el día i hasta la víspera de su examen
    subs.forEach(s => { let acc = 0; capUntil[s.sid] = {}; for (let i = days.length - 1; i >= 0; i--) { if (days[i] < s.ex) acc += cap(days[i]); capUntil[s.sid][days[i]] = acc; } });
    // Convertir caracteres pendientes a minutos: se llena la capacidad total disponible
    const totalCap = days.reduce((a, k) => a + cap(k), 0);
    const totalRem = subs.reduce((a, s) => a + s.rem, 0) || 1;
    const scale = totalCap / totalRem; // minutos por carácter pendiente
    subs.forEach(s => { s.remMin = s.rem * scale; s.tps.forEach(x => { x.min = x.w * scale; x.done = 0; }); });

    return days.map(k => {
      const c = cap(k);
      const act = subs.filter(s => s.ex > k && s.remMin > 1);
      const eveOf = p.eve ? subs.find(s => A.addDays(k, 1) === s.ex) : null;
      let alloc = {};
      if (eveOf) alloc[eveOf.sid] = c;
      else if (act.length) {
        const need = act.map(s => [s, s.remMin / Math.max(1, capUntil[s.sid][k])]);
        const sum = need.reduce((a, [, n]) => a + n, 0) || 1;
        // bloques de 30 min, reparto por restos mayores
        const slots = Math.floor(c / 30);
        const raw = need.map(([s, n]) => [s, slots * n / sum]);
        let given = 0; raw.forEach(([s, v]) => { alloc[s.sid] = Math.floor(v) * 30; given += Math.floor(v); });
        raw.sort((a, b) => (b[1] % 1) - (a[1] % 1)).slice(0, slots - given).forEach(([s]) => alloc[s.sid] += 30);
      }
      const blocks = [];
      Object.entries(alloc).forEach(([sid, m]) => {
        if (m <= 0) return;
        const s = subs.find(x => x.sid === sid);
        const items = [];
        let left = m;
        for (const x of s.tps) {
          if (left <= 0) break;
          const r = x.min - x.done; if (r <= 1) continue;
          const take = Math.min(r, left);
          const fr = x.done / x.min;
          const phase = x.st === 'practiced' || fr >= 0.8 ? 'Repasar' : x.st === 'learning' || fr >= 0.5 ? 'Practicar' : 'Aprender';
          items.push({ tid: x.t.id, phase, min: take });
          x.done += take; left -= take; s.remMin -= take;
        }
        const isEve = eveOf && eveOf.sid === sid;
        blocks.push({ sid, min: m, items, kind: isEve ? 'eve' : left > 1 && !items.length ? 'review' : 'study' });
      });
      return { day: k, cap: c, exam: subs.filter(s => s.ex === k).map(s => s.sid), blocks };
    });
  }

  /* Temas que necesitan repaso: puntuación transparente */
  function weak() {
    const att = S().all('attempts');
    const out = [];
    A.SUBJ.forEach(s => A.topicsOf(s.id).forEach(t => {
      const st = tstate(s.id, t.id);
      const a = att.filter(x => x.sid === s.id && x.tid === t.id);
      const wrong = a.filter(x => !x.ok).length, rate = a.length ? wrong / a.length : null;
      const lastRev = st.revs?.length ? st.revs[st.revs.length - 1] : null;
      const age = lastRev ? (Date.now() - lastRev) / 864e5 : null;
      const due = st.next && st.next <= A.today();
      let score = 0, why = [];
      if (st.st === 'pending') { score += 3; why.push('sin empezar'); }
      if (st.st === 'learning') { score += 2; why.push('a medias'); }
      if (rate !== null && rate >= 0.4) { score += 3 * rate; why.push(Math.round(rate * 100) + ' % de fallos en ' + a.length + ' preguntas'); }
      if (due) { score += 2; why.push('repaso pendiente'); }
      if (age !== null && age > 7 && st.st !== 'mastered') { score += 1; why.push('sin repasar hace ' + Math.floor(age) + ' días'); }
      const d = daysTo(s.id); if (d >= 0 && d <= 7 && st.st !== 'mastered') { score += 2; why.push('examen en ' + d + ' días'); }
      if (score > 0 && d >= 0) out.push({ sid: s.id, tid: t.id, score, why });
    }));
    return out.sort((a, b) => b.score - a.score);
  }

  /* Flashcards: repetición espaciada (Leitner) */
  const BOX = [0, 1, 3, 7, 14, 30];
  const cardsDue = (sid) => S().all('cards').filter(c => (!sid || c.sid === sid) && (!c.due || c.due <= A.today()));
  function gradeCard(c, g) { // g: 0 otra vez, 1 difícil, 2 bien, 3 fácil
    let box = c.box || 0;
    box = g === 0 ? 0 : g === 1 ? Math.max(1, box) : g === 2 ? box + 1 : box + 2;
    box = Math.min(box, BOX.length - 1);
    S().put('cards', Object.assign({}, c, { box, due: A.addDays(A.today(), g === 0 ? 0 : BOX[box]), seen: (c.seen || 0) + 1, last: Date.now() }));
  }

  /* Objetivos diarios */
  const goalsOf = k => S().get('goals', k) || { id: k, items: [] };

  Object.assign(A, { L: { examOf, daysTo, ordered, tstate, setStatus, review, reviewsDue, progress, counts, minutes, minBySubj, minToday, logSession, dayHours, plan, weak, cardsDue, gradeCard, goalsOf, tkey } });
}
