/* Integración real con Claude (capacidad "sample"). Si no está disponible, los botones de IA se ocultan. */
{
  const A = window.A;
  let sample = null;
  const ready = (async () => { try { sample = await window.claude?.use?.('sample'); } catch { sample = null; } document.documentElement.classList.toggle('ai', !!sample); return sample; })();
  const MAX = 28000;
  const clip = t => t.length > MAX ? t.slice(0, MAX) + '\n[…texto recortado…]' : t;
  const BASE = 'Eres un asistente de estudio para un alumno de ADE de la Universitat de Barcelona. Responde en español. Usa SOLO la información del texto que te doy; si algo no está en el texto, no lo inventes.';

  async function call(prompt, { json = false, onText, signal, tier = 'default' } = {}) {
    await ready;
    if (!sample) throw { code: 'not_granted', message: 'La IA no está disponible en esta vista.' };
    if (json) return await sample.json(prompt, { modelTier: tier, signal });
    const r = await sample(prompt, { onText, signal, modelTier: tier });
    return r.text;
  }
  const err = e => e?.code === 'rate_limited' ? 'Has llegado al límite de uso de Claude por ahora. Prueba en unos minutos.' : e?.code === 'not_granted' ? 'La IA no está disponible o no diste permiso.' : (e?.message || 'No se pudo completar');

  const summary = (title, text, onText, signal) => call(`${BASE}\n\nResume para repasar antes del examen el apartado «${title}». Formato Markdown: idea central en una frase; luego los conceptos clave en viñetas con su definición; fórmulas (si las hay) tal cual; y al final "Errores típicos" si el texto los menciona. Máximo 350 palabras.\n\n<texto>\n${clip(text)}\n</texto>`, { onText, signal });

  const questions = (title, text, { n = 8, types = ['mc', 'tf', 'open'] } = {}) => call(`${BASE}\n\nCrea ${n} preguntas de examen sobre «${title}» basadas únicamente en el texto. Tipos permitidos: ${types.join(', ')} (mc = opción múltiple con 4 opciones y una correcta; tf = verdadero/falso; open = desarrollo o ejercicio corto con respuesta modelo). Devuelve JSON: {"questions":[{"type":"mc|tf|open","q":"enunciado","options":["..."],"answer":"para mc el índice 0-3 como número; para tf true o false; para open la respuesta modelo","expl":"explicación breve citando la idea del texto"}]}.\n\n<texto>\n${clip(text)}\n</texto>`, { json: true });

  const cards = (title, text, n = 12) => call(`${BASE}\n\nCrea ${n} flashcards para memorizar «${title}». Frente: pregunta o concepto corto. Dorso: respuesta precisa (máx. 40 palabras). Prioriza definiciones, fórmulas, condiciones y errores típicos que aparezcan en el texto. JSON: {"cards":[{"front":"...","back":"..."}]}\n\n<texto>\n${clip(text)}\n</texto>`, { json: true });

  const concepts = (title, text) => call(`${BASE}\n\nDetecta los 10 conceptos más importantes de «${title}» para el examen, ordenados por importancia. Para cada uno: nombre, por qué es importante (una frase) y la cita textual más corta del texto que lo respalda. JSON: {"concepts":[{"name":"...","why":"...","quote":"..."}]}\n\n<texto>\n${clip(text)}\n</texto>`, { json: true });

  const grade = (q, model, answer) => call(`${BASE}\n\nCorrige la respuesta de un alumno a una pregunta de desarrollo. Pregunta: ${q}\nRespuesta modelo (de sus apuntes): ${model}\nRespuesta del alumno: ${answer}\nDevuelve JSON: {"score": número de 0 a 10, "good": "qué está bien", "missing": "qué falta o está mal", "tip": "un consejo para el examen"}`, { json: true });

  const recommend = (ctx, onText, signal) => call(`Eres un planificador de estudio. Responde en español, en Markdown breve (máx. 200 palabras). Con estos datos reales del alumno, dime qué estudiar en el tiempo disponible, en bloques con minutos, y por qué. No inventes temas: usa solo los que aparecen.\n\n${JSON.stringify(ctx)}`, { onText, signal, tier: 'quick' });

  const explain = (sel, ctxText, onText, signal) => call(`${BASE} Puedes añadir una explicación complementaria, pero márcala como "Ampliación".\n\nExplica de forma sencilla, con un ejemplo, este fragmento de los apuntes: «${sel}»\n\nContexto:\n${clip(ctxText).slice(0, 8000)}`, { onText, signal });

  Object.assign(A, { AI: { ready, available: () => !!sample, summary, questions, cards, concepts, grade, recommend, explain, err } });
}
