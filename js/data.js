/* Datos fijos del curso: solo lo que aparece en tus apuntes o en tu calendario. */
window.A = window.A || {};
{
  const S = [
    {
      id: 'macro', name: 'Macroeconomía', short: 'Macro', color: '#2f6bff',
      prof: 'Teresa Bartual', group: 'A3', notes: 'notes/macro.md',
      exam: { date: '2027-01-08', time: '09:00' },
      unit: 'Tema',
      format: null,
      rules: [
        'Ojo con los exámenes antiguos del campus (2011-2018): usan IS-LM. Este curso usa IS-PM.',
        'Truco para cualquier pregunta: qué curva se mueve, secuencia causal con flechas, gráfico y resultados finales (Y, i, C, I, S, SP y XN si es economía abierta).'
      ]
    },
    {
      id: 'esta', name: 'Estadística I', short: 'Estadística', color: '#7c5cff',
      prof: 'E. Rico', group: 'A3/B1', notes: 'notes/esta.md',
      exam: { date: '2027-01-12', time: null },
      unit: 'Tema',
      format: null,
      beginner: true,
      rules: [
        'Mandan las diapositivas del profesor cuando no coinciden con Wuolah (cuartiles, coeficiente de Pearson, varianza con n−1).',
        'Los términos clave salen en catalán en el examen.'
      ]
    },
    {
      id: 'sp', name: 'Economía del Sector Público', short: 'Sector Público', color: '#0f9d76',
      prof: 'Mattia Borsati', group: 'A3', notes: 'notes/sp.md',
      exam: { date: '2027-01-14', time: null, minutes: 90, reeval: '2027-02-04' },
      unit: 'Tema',
      format: [
        { name: 'Verdadero o falso', type: 'tf', n: 10, pts: 2, note: 'Los fallos no restan' },
        { name: 'Opción múltiple', type: 'mc', n: 10, pts: 3, note: 'Los fallos no restan' },
        { name: 'Preguntas abiertas y ejercicios', type: 'open', n: 3, pts: 5, note: 'Hay créditos parciales' }
      ],
      rules: [
        '90 minutos, a libro cerrado: calculadora, boli, lápiz y NIUB.',
        'Vale el 50 % de la nota (100 % si renunciaste a la evaluación continua). Con menos de 4 en el examen no cuenta la continua.',
        'Reevaluación: 4 de febrero.'
      ]
    },
    {
      id: 'eee', name: 'Entorn Econòmic Espanyol', short: 'Entorn Espanyol', color: '#d98e04',
      prof: null, group: 'A3', notes: 'notes/eee.md',
      exam: { date: '2027-01-18', time: null, reeval: '2027-02-08' },
      unit: 'Lección', qtypes: ['tf', 'open'],
      format: [
        { name: 'Verdadero o falso argumentado (~4 líneas)', type: 'tf', n: null, pts: null },
        { name: 'Preguntas sobre un gráfico o un cuadro', type: 'open', n: null, pts: null },
        { name: 'Cálculos (tasas del mercado de trabajo, PIB, tasas acumulativas)', type: 'num', n: null, pts: null }
      ],
      rules: [
        'Para ti el final vale el 60 % de la nota (confirmado por ti), con un mínimo de 4 en el examen.',
        'En continuada puedes descartar ~20 % de las preguntas del final.',
        'Lleva calculadora. Reavaluació: 8 de febrero de 2027.'
      ]
    },
    {
      id: 'conta', name: 'Contabilidad II', short: 'Contabilidad', color: '#e5484d',
      prof: 'Jesús-Javier Melús', group: 'A3/A4', notes: 'notes/conta.md',
      exam: { date: '2027-01-20', time: '09:00' },
      unit: 'Tema', qtypes: ['mc'],
      format: [
        { name: 'Tipo test (por confirmar)', type: 'mc', n: null, pts: null, note: 'Me dijiste que crees que es tipo test: compruébalo en el plan docente o con el profesor' }
      ],
      rules: [
        'Entran los temas 6, 9, 10, 11, 13, 14, 15 y 16 (los demás los aprobaste en el parcial).',
        'En el supuesto práctico entran sobre todo los temas 6, 10, 11, 14 y 16.',
        'Antes de cada asiento: ¿qué cartera o categoría?, ¿por cuánto entra?, ¿qué le pasa al cierre?'
      ]
    },
    {
      id: 'mates', name: 'Matemáticas II', short: 'Mates II', color: '#0a8fb8',
      prof: 'Francisco Robles', group: null, notes: 'notes/mates.md',
      exam: { date: '2027-01-21', time: null },
      unit: 'Tema', qtypes: ['mc'],
      format: [
        { name: 'Tipo test', type: 'mc', n: null, pts: null, note: 'Confirmado por ti; número de preguntas sin indicar' }
      ],
      rules: [
        'Si NEF ≥ 3: QF = max{(NEF + NS)/2, NEF}. Si NEF < 3: QF = NEF. Apruebas con QF ≥ 5.',
        'NS = media de los dos parciales (Temas 1–2 y Temas 3–4).'
      ]
    }
  ];

  /* Eventos de tu calendario (captura de Apple Calendar). */
  const FIXED = [
    { id: 'fx-monti-1', date: '2026-12-29', time: '10:00', type: 'personal', title: 'MONTI' },
    { id: 'fx-monti-2', date: '2026-12-30', time: '14:00', type: 'personal', title: 'MONTI' },
    { id: 'fx-monti-3', date: '2026-12-31', time: '09:00', type: 'personal', title: 'MONTI' },
    { id: 'fx-silvia', date: '2027-01-11', end: '2027-01-14', time: '09:00', type: 'personal', title: 'Silvia Bilbao' },
    { id: 'fx-islandia', date: '2027-01-22', type: 'personal', title: 'Islandia' }
  ];
  /* Psico: martes 19:00 */
  for (let d = new Date(2026, 11, 1); d <= new Date(2027, 1, 28); d.setDate(d.getDate() + 1)) {
    if (d.getDay() === 2) {
      const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      FIXED.push({ id: 'fx-psico-' + k, date: k, time: '19:00', type: 'personal', title: 'Psico' });
    }
  }

  const CATS = [
    ['apuntes', 'Apuntes'], ['presentacion', 'Presentación'], ['pdf', 'PDF'], ['ejercicio', 'Ejercicios'],
    ['practica', 'Prácticas'], ['trabajo', 'Trabajo'], ['examen', 'Examen'], ['resumen', 'Resumen'], ['otro', 'Otro']
  ];
  const EV_TYPES = [
    ['examen', 'Examen'], ['estudio', 'Sesión de estudio'], ['entrega', 'Entrega'], ['trabajo', 'Trabajo'],
    ['repaso', 'Repaso'], ['simulacro', 'Simulacro'], ['objetivo', 'Objetivo'], ['personal', 'Personal']
  ];
  const STATUS = [
    ['pending', 'Pendiente'], ['learning', 'Estudiando'], ['practiced', 'Practicado'], ['mastered', 'Dominado']
  ];

  Object.assign(A, { SUBJ: S, FIXED, CATS, EV_TYPES, STATUS, byId: Object.fromEntries(S.map(s => [s.id, s])) });
}
