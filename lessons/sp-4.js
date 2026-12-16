{
const { Q, M } = A.LX;
A.lesson('sp', 4, {
  short: 'Pareto y teoremas del bienestar',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Sector Público · Tema 4', h: 'La eficiencia del mercado (1): Pareto y los teoremas del bienestar', sub: 'Antes de intervenir, hay que saber cuándo el mercado funciona', meta: 'Mano invisible · eficiencia y mejora de Pareto · F.F.W.T. y S.F.W.T. · centralizado vs descentralizado',
        intro: 'Cuarta clase. Una pregunta lógica: si la asignatura va de intervenir, ¿por qué estudiar cuándo funciona el mercado? Porque las intervenciones se justifican por los fallos del mercado. Primero hay que saber cuándo el mercado es eficiente; luego, cuándo y cómo deja de serlo.' }
    ] },
    { title: '1. La mano invisible', scenes: [
      { k: 'idea', label: 'Adam Smith · La riqueza de las naciones (1776)', text: 'Al perseguir su propio interés, cada persona promueve el de la sociedad mejor que si lo intentara a propósito, "como guiado por una **mano invisible**".', src: 'Tus apuntes · Tema 4',
        n: 'Empezamos con Adam Smith, 1776, La riqueza de las naciones. Al perseguir su propio interés, cada persona promueve el de la sociedad mejor que si lo intentara a propósito, como guiado por una mano invisible. Por eso los mercados competitivos son el mecanismo de asignación preferido.' },
      { k: 'list', h: 'Las ideas base de Smith', items: [
        { t: 'Cuesta garantizar que los gobiernos persigan de verdad el interés público', n: 'Sus ideas base. Una: cuesta garantizar que los gobiernos persigan de verdad el interés público.' },
        { t: 'El interés propio es más persistente que el altruismo', d: 'una base más fiable para organizar la sociedad', n: 'Dos: el interés propio es más persistente que el altruismo, así que es una base más fiable para organizar la sociedad.' },
        { t: 'La búsqueda de beneficios selecciona los bienes más deseados y la forma más barata de producirlos', n: 'Tres: la búsqueda de beneficios selecciona los bienes más deseados y la forma más barata de producirlos.' }
      ] },
      { k: 'cards', h: 'Punto débil y trampa del test', cols: 2, items: [
        { t: 'Punto débil', d: 'Los agentes privados también pueden actuar **contra** el interés público', c: 'err', n: 'El punto débil: los agentes privados también pueden actuar contra el interés público.' },
        { t: 'Trampa del test', d: 'Smith defendía un papel **limitado** del gobierno, no uno activo', c: 'hi', n: 'Y la trampa del test: Smith defendía un papel limitado del gobierno, no uno activo. Sale en la Práctica 1.' }
      ] }
    ] },
    { title: '2. Eficiencia de Pareto', scenes: [
      { k: 'idea', label: 'Economía del bienestar', text: 'La rama **normativa** que estudia cómo organizar la economía para maximizar el bienestar social.',
        n: 'La economía del bienestar es la rama normativa que estudia cómo organizar la economía para maximizar el bienestar social. Su concepto central es la eficiencia de Pareto.' },
      { k: 'cards', h: 'Tres conceptos que no hay que mezclar', cols: 3, items: [
        { t: 'Asignación eficiente de Pareto', d: 'Es **factible** y **no se puede mejorar a nadie sin empeorar a otro**', c: 'def', n: 'Tres conceptos. Asignación eficiente, u óptima, de Pareto: es factible y no se puede mejorar a nadie sin empeorar a otro.' },
        { t: 'Mejora de Pareto', d: 'Un **cambio** que mejora a alguien sin empeorar a nadie', c: 'def', n: 'Mejora de Pareto: un cambio que mejora a alguien sin empeorar a nadie.' },
        { t: 'Principio de Pareto', d: 'La **creencia** de que toda mejora de Pareto debe hacerse', c: 'def', n: 'Y principio de Pareto: la creencia de que toda mejora de Pareto debe hacerse.' }
      ] },
      { k: 'example', label: 'La analogía de la pizza', given: 'Repartir una pizza entre varias personas', items: [
        { t: 'Queda un trozo que nadie se come', d: 'Dárselo a alguien = **mejora de Pareto**', n: 'La analogía de la pizza. Si queda un trozo que nadie se come, dárselo a alguien es una mejora de Pareto: alguien gana y nadie pierde.' },
        { t: 'Ya está toda repartida', d: 'Cualquier cambio quita a uno para dar a otro', n: 'Cuando está toda repartida, cualquier cambio quita a uno para dar a otro.' }
      ], res: 'Es **eficiente** aunque uno tenga 7 trozos y otro 1', outro: 'Y entonces es eficiente, aunque uno tenga siete trozos y otro uno. La eficiencia no habla de justicia.' },
      { k: 'graph', h: 'Mejora de Pareto en un gráfico', ax: { x: [0, 10], y: [0, 10], xl: 'uᴬ', yl: 'uᴮ' }, x: true,
        items: [
          { g: [{ pt: [3, 3], lab: 'situación inicial', c: 'ink' }], t: 'Partimos de un punto.', n: 'Un gráfico para fijarlo, con la utilidad de A en horizontal y la de B en vertical. Partimos de un punto.' },
          { g: [{ area: [[3, 3], [10, 3], [10, 10], [3, 10]], c: 'green', op: 0.15, lab: 'mejoras de Pareto', at: [5.5, 7.5] }], t: 'Arriba a la derecha: **nadie pierde** y alguien gana.', n: 'Todo lo que queda arriba a la derecha es una mejora de Pareto: ninguno baja y al menos uno sube.' },
          { g: [{ pt: [6, 2], c: 'red', lab: 'A gana, B pierde' }], t: 'Un punto donde uno pierde **no** es mejora de Pareto.', n: 'Un punto donde uno gana y otro pierde no es una mejora de Pareto, aunque la suma suba.' }
        ] },
      { k: 'compare', h: 'Dudas típicas', cols: ['Pregunta', 'Respuesta'], items: [
        { l: '1', c: ['¿Son fáciles de encontrar las mejoras de Pareto?', '**No**: en un mercado libre las oportunidades beneficiosas para ambos se aprovechan y desaparecen'], n: 'Dudas típicas. ¿Son fáciles de encontrar las mejoras de Pareto? No: en un mercado libre las oportunidades beneficiosas para ambos se aprovechan y desaparecen.' },
        { l: '2', c: ['¿Qué tiene de malo?', 'Es **individualista**: ignora el bienestar relativo y la equidad. Mejorar solo a los ricos sigue siendo mejora de Pareto. Normalmente **no** deseable'], n: 'El concepto es individualista: ignora el bienestar relativo y la equidad. Mejorar solo a los ricos sin tocar a los pobres sigue siendo una mejora de Pareto. Esto normalmente no es deseable.' },
        { l: '3', c: ['¿Qué tiene de bueno?', 'Es coherente con la **soberanía del consumidor**. Normalmente **sí** deseable'], n: 'Pero es coherente con la soberanía del consumidor: cada uno es el mejor juez de lo que le conviene. Esto normalmente sí es deseable.' },
        { l: '4', c: ['¿Puede ser eficiente una desigualdad extrema?', '**Sí**. Por eso además importa la distribución'], n: '¿Puede ser eficiente una desigualdad extrema? Sí. Por eso, además de la eficiencia, importa la distribución.' }
      ] },
      { k: 'compare', h: 'Movimiento frente a punto', cols: ['Mejora de Pareto', 'Eficiencia de Pareto'], items: [
        { l: 'Qué es', c: ['Una **reasignación** (un movimiento)', 'Una **asignación** (un punto)'], n: 'Y la distinción más preguntada. Una mejora de Pareto es una reasignación, un movimiento. La eficiencia de Pareto es una asignación, un punto.' },
        { l: 'Ojo', c: ['**No tiene por qué** llevarte a un punto eficiente', 'Pasar de una eficiente a otra **nunca** es mejora de Pareto'], n: 'Una mejora no tiene por qué llevarte a un punto eficiente: puedes mejorar sin llegar a la frontera. Y pasar de una asignación eficiente a otra nunca es una mejora de Pareto, porque en un punto eficiente cualquier cambio perjudica a alguien.' }
      ] }
    ] },
    { title: '3. Los dos teoremas fundamentales', scenes: [
      { k: 'key', term: 'Primer teorema (F.F.W.T., "mano invisible")', def: 'Si la economía es **perfectamente competitiva** y las preferencias son **localmente no saciadas**, **todo equilibrio competitivo es eficiente de Pareto**.', items: [
        { t: '*Perfectamente competitiva*: precio-aceptantes, mercados completos, información perfecta, sin bienes públicos y sin externalidades', n: 'El primer teorema fundamental de la economía del bienestar, la mano invisible: si la economía es perfectamente competitiva y las preferencias son localmente no saciadas, todo equilibrio competitivo es eficiente de Pareto. Perfectamente competitiva significa: agentes precio-aceptantes, mercados completos, información perfecta, sin bienes públicos y sin externalidades. Apúntate esta lista: en el tema 6 cada uno de estos supuestos será un fallo del mercado.' },
        { t: '*Localmente no saciadas (monótonas)*: siempre prefieres un poco más', n: 'Preferencias localmente no saciadas, o monótonas: siempre prefieres un poco más.' },
        { t: '*Equilibrio competitivo*: consumidores maximizan utilidad, empresas beneficio y todos los mercados se vacían', n: 'Y equilibrio competitivo: los consumidores maximizan utilidad, las empresas maximizan beneficio y todos los mercados se vacían.' },
        { t: 'Consecuencia: con estos supuestos, una asignación **no** eficiente **no puede** ser equilibrio competitivo', n: 'Consecuencia lógica: con estos supuestos, una asignación no eficiente no puede ser equilibrio competitivo.' }
      ] },
      { k: 'key', term: 'Segundo teorema (S.F.W.T.)', def: 'Con los supuestos del primero + **preferencias convexas** y **tecnologías convexas**, **cualquier** asignación eficiente de Pareto se puede alcanzar como equilibrio competitivo, **redistribuyendo antes la riqueza inicial**.', items: [],
        intro: 'El segundo teorema: con los supuestos del primero más preferencias convexas y tecnologías convexas, cualquier asignación eficiente de Pareto se puede alcanzar como equilibrio competitivo, redistribuyendo antes la riqueza inicial.' },
      { k: 'compare', h: 'La analogía del juego', cols: ['F.F.W.T.', 'S.F.W.T.'], items: [
        { l: 'Dice', c: ['"Deja jugar al mercado y el resultado será eficiente"', '"Si no te gusta quién gana, **reparte las fichas** de otra forma al empezar y deja que se juegue la partida"'], n: 'La analogía de tus apuntes. El primer teorema dice: deja jugar al mercado y el resultado será eficiente. El segundo dice: si no te gusta quién gana, reparte las fichas de otra forma al empezar, y deja que se juegue la partida.' },
        { l: 'Qué debe hacer el Estado', c: ['No intervenir si hay competencia perfecta; **eliminar las fricciones** que alejan de ella', 'Conseguir la asignación eficiente "deseada" **redistribuyendo la riqueza** y dejando actuar al mercado'], n: 'Implicaciones para la política. Según el primero, no intervenir si los mercados son perfectamente competitivos, y centrarse en eliminar las fricciones que los alejan de la competencia perfecta. Según el segundo, conseguir la asignación eficiente deseada redistribuyendo la riqueza y dejando actuar al mercado.' },
        { l: 'Intervención', c: ['Menos', '**Más** (redistributiva)'], n: 'Por eso el segundo teorema justifica más intervención, redistributiva, que el primero. Es un verdadero o falso de la Práctica 3.' }
      ] }
    ] },
    { title: '4. Centralizado frente a descentralizado', scenes: [
      { k: 'compare', h: '¿Quién decide?', cols: ['Descentralizado', 'Centralizado'], items: [
        { l: 'Quién', c: ['Millones de empresas y personas', 'Una agencia central de planificación'], n: 'Mercado descentralizado: deciden millones de empresas y personas. Centralizado: decide una agencia central de planificación; hoy, Corea del Norte y Cuba, esta con cambios en curso.' },
        { l: 'Problema', c: ['—', 'Necesita **muchísima información**'], n: 'El problema del centralizado: necesita muchísima información.' },
        { l: 'S.F.W.T.', c: ['**Lo apoya**', '—'], n: 'Y el segundo teorema apoya el descentralizado: es mucho más fácil redistribuir riqueza que reunir toda la información para planificar, y las empresas competitivas lo hacen tan bien como el mejor planificador.' }
      ] },
      { k: 'idea', label: 'Resumen en una línea', text: 'La eficiencia del mercado se **define** con las mejoras de Pareto, se **defiende** con el principio de Pareto y se **justifica** por su naturaleza individualista.', src: 'Tus apuntes · Tema 4',
        n: 'El resumen de tus apuntes en una línea: la eficiencia del mercado se define con las mejoras de Pareto, se defiende con el principio de Pareto y se justifica por su naturaleza individualista.' }
    ] },
    { title: '5. Práctica 3 · teoría', scenes: [
      Q('V/F: El principio de Pareto dice que los economistas deben ayudar al planificador central a que todos ganen.', '**Falso.** Es la creencia de que toda mejora de Pareto debe aplicarse; no habla de planificación central.', { rv: true, nq: 'Práctica 3, verdadero o falso. El principio de Pareto dice que los economistas deben ayudar al planificador central a que todos ganen.' }),
      Q('V/F: El S.F.W.T. aboga por intervenir más que el F.F.W.T.', '**Verdadero.** El segundo pide redistribuir la riqueza inicial; el primero, no intervenir si hay competencia perfecta.', { rv: true }),
      Q('V/F: Con los supuestos del F.F.W.T., toda asignación no eficiente no es equilibrio competitivo.', '**Verdadero.** Si todo equilibrio competitivo es eficiente, una asignación ineficiente no puede serlo.', { rv: true }),
      M('El F.F.W.T. afirma que…', ['El Estado debe redistribuir la riqueza', 'Los mercados competitivos llevan a una asignación eficiente de Pareto', 'Una asignación es eficiente si no se puede mejorar a nadie sin empeorar a otro', 'Toda mejora de Pareto debe aplicarse'], 1, '**(B)**. La (C) es la **definición** de eficiencia, no el teorema; la (D) es el principio de Pareto.'),
      M('¿Qué comparación NO es verdadera?', ['La eficiencia de Pareto es un punto; la mejora, un movimiento', 'Una desigualdad extrema puede ser eficiente', 'Una mejora de Pareto debe conducir a una asignación eficiente', 'Pasar de una asignación eficiente a otra no es mejora de Pareto'], 2, 'Una mejora puede mejorarte **sin dejarte en la frontera**.')
    ] },
    { title: 'Repaso', scenes: [
      { k: 'errors', items: [
        { bad: 'Eficiente de Pareto = justo.', good: 'Puede ser eficiente con una desigualdad extrema (7 trozos frente a 1).', n: 'Errores habituales. Pensar que eficiente es justo.' },
        { bad: 'Una mejora de Pareto siempre lleva a la eficiencia.', good: 'Es un movimiento; puede quedarse dentro de la frontera.', n: 'Pensar que una mejora siempre lleva a la eficiencia.' },
        { bad: 'El primer teorema justifica redistribuir.', good: 'Es el **segundo** el que pide redistribuir la riqueza inicial.', n: 'Y atribuir la redistribución al primer teorema: es el segundo.' }
      ] },
      { k: 'recap', core: 'Pareto', items: [
        { t: 'Smith: mano invisible; gobierno limitado', n: 'Recapitulamos. Smith y la mano invisible, con un gobierno limitado.' },
        { t: 'Eficiencia (punto) ≠ mejora (movimiento) ≠ principio (creencia)', n: 'Eficiencia, mejora y principio de Pareto: punto, movimiento y creencia.' },
        { t: 'F.F.W.T.: competencia perfecta → eficiencia', n: 'El primer teorema: competencia perfecta lleva a la eficiencia.' },
        { t: 'S.F.W.T.: cualquier eficiente, redistribuyendo antes', n: 'El segundo: cualquier asignación eficiente, redistribuyendo antes.' },
        { t: 'Descentralizado > centralizado (información)', n: 'Y el mercado descentralizado, preferido por la información. En la próxima clase, excedentes y caja de Edgeworth.' }
      ] }
    ] }
  ]
});
}
