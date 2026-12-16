{
const { Q, M } = A.LX;
A.lesson('macro', 6, {
  short: 'IS-PM abierta',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Macroeconomía · Tema 6', h: 'IS-PM en economía abierta', sub: 'Tipo de cambio, saldo exterior y flujos de capital', meta: 'Tipo de cambio nominal y real · paridad de intereses · balanza de pagos · XN · políticas · shocks',
        intro: 'Última clase de Macroeconomía: abrimos la economía al exterior.' },
      { k: 'idea', label: 'La regla de oro', text: 'Si **nuestro interés sube** respecto al de fuera, **entran capitales** y nuestra moneda **se aprecia**.', src: 'De tus apuntes, Tema 6',
        intro: 'Al abrir la economía entran tres piezas nuevas: el tipo de cambio, el saldo exterior y los flujos de capital, que se mueven buscando el interés más alto. La regla de oro de tus apuntes: si nuestro interés sube respecto al de fuera, entran capitales y nuestra moneda se aprecia.' }
    ] },
    { title: '1. El tipo de cambio', scenes: [
      { k: 'key', term: 'E = dólares por 1 euro', alt: 'tipus de canvi nominal · USD/€', def: 'Precio de nuestra moneda en moneda extranjera. Si **E sube**, el euro **se aprecia**; si **E baja**, **se deprecia**.',
        intro: 'El tipo de cambio nominal es el precio de nuestra moneda en moneda extranjera. La convención del curso: E son los dólares que vale un euro. Si E sube, el euro se aprecia, vale más; si baja, se deprecia.',
        items: [{ t: 'Ofrecer euros = demandar dólares: la apreciación de una moneda es la depreciación de la otra', n: 'En el mercado de divisas, ofrecer euros es demandar dólares, así que la apreciación de una moneda es la depreciación de la otra.' }] },
      { k: 'compare', h: 'Cambio fijo frente a flexible', cols: ['Fijo', 'Flexible'], items: [
        { l: 'Cómo funciona', c: ['Paridad con banda; el BC compra su moneda si se deprecia y la vende si se aprecia', 'Fluctúa libremente según oferta y demanda'], n: 'Con tipo de cambio fijo, los bancos centrales fijan una paridad con una banda, y el banco central compra su moneda si se deprecia y la vende si se aprecia. Con flexible, la moneda fluctúa libremente.' },
        { l: 'Ventajas', c: ['Previsibilidad, estabilidad cambiaria y comercial', 'Sin stock de divisas, sin ataques especulativos, más ajuste y **autonomía monetaria**'], n: 'El fijo da previsibilidad y estabilidad. El flexible no necesita stock de divisas, no sufre ataques especulativos, se ajusta con más facilidad y da más autonomía monetaria.' },
        { l: 'Inconvenientes', c: ['Reservas de divisas, ataques especulativos, sin ajuste externo, política monetaria supeditada', 'Imprevisibilidad e inestabilidad'], n: 'Los inconvenientes del fijo: hay que mantener reservas, hay ataques especulativos, no hay mecanismo de ajuste externo y la política monetaria queda supeditada al cambio. Los del flexible: imprevisibilidad e inestabilidad.' }
      ], foot: 'Con cambio fijo: apreciación continua → **revaluar**; depreciación continua → **devaluar**.', outro: 'Con cambio fijo, una apreciación continua obliga a revaluar, y una depreciación continua, a devaluar. Solo unas pocas monedas fuertes pueden flotar libremente; por eso se usa también el tipo de cambio efectivo real, que pondera el comercio con cada país.' },
      { k: 'cards', h: 'Ley del precio único y PPA', cols: 2, items: [
        { t: 'Ley del precio único', d: 'Sin trabas, un mismo bien cuesta lo mismo en las dos monedas: pantalones a 100 € y a 100 $ → E = 1.', n: 'La ley del precio único: sin trabas al comercio, un mismo bien debería costar lo mismo en las dos monedas. Unos pantalones a 100 euros y a 100 dólares implican E igual a uno. Si el euro encarece sus precios un 10 por ciento, todos compran en dólares, sube la demanda de dólares, y el tipo de cambio se ajusta.' },
        { t: 'Paridad del poder adquisitivo (PPA)', d: 'Lo mismo con la cesta representativa de cada país. **El tipo de cambio varía para compensar las diferencias de precios.**', n: 'La paridad del poder adquisitivo es lo mismo, pero con la cesta representativa de cada país. Idea: el tipo de cambio varía para compensar las diferencias de precios.' }
      ] },
      { k: 'formula', h: 'Tipo de cambio real: el indicador de competitividad', f: ['TCR', '=', '$\\frac{E \\cdot P}{P^*}$'], cols: 2, items: [
        { p: 2, tag: 'qué compara', t: 'Nuestros precios frente a los de fuera, en la misma moneda', n: 'El tipo de cambio real compara nuestros precios con los de fuera, expresados en la misma moneda: E por P entre P asterisco.' },
        { p: 0, tag: '★ clave', t: '**↑TCR = perdemos competitividad**', d: 'Pero ganamos poder adquisitivo frente al exterior. Sube si ↑E, si ↑P/P*, o por ambas.', c: 'hi', n: 'Si sube el TCR, perdemos competitividad, porque nuestros productos son más caros para el resto, y a cambio ganamos poder adquisitivo frente al exterior. Puede subir porque el euro se aprecia, porque nuestros precios suben más que los de fuera, o por las dos cosas.' }
      ] },
      { k: 'calc', h: 'Ejercicio E2: apreciarse y ganar competitividad', given: ['E: de 1,10 a 1,15 $/€ (≈ +4,5 %)', 'Precios eurozona: +1 %', 'Precios EEUU: +6 %'], items: [
        { d: 'Variación aproximada del TCR', t: '+4,5 % + 1 % − 6 % ≈ **−0,5 %**', n: 'Ejercicio E2. El euro pasa de 1,10 a 1,15 dólares, una apreciación de un 4,5 por ciento. Los precios europeos suben un 1 y los americanos un 6. El TCR varía aproximadamente 4,5 más 1 menos 6: menos 0,5 por ciento.' }
      ], res: 'El TCR baja: la competitividad **mejora ligeramente** aunque el euro se aprecie', outro: 'El TCR baja un poco, así que la competitividad europea mejora ligeramente aunque el euro se haya apreciado, porque los precios de fuera suben mucho más. Es la pregunta de reflexión 4: sí se puede apreciar la moneda y ganar competitividad a la vez.' }
    ] },
    { title: '2. Paridad de intereses', scenes: [
      { k: 'formula', h: 'Paridad de intereses no cubierta', f: ['E', '=', '$\\frac{1+i}{1+i^*}$', '·', 'Eᵉ'], cols: 2,
        intro: 'Un inversor compara: invertir en euros, que rinde uno más i, o en dólares, que rinde uno más i asterisco, más lo que gane o pierda al cambiar de moneda. Hay equilibrio cuando le da igual.',
        items: [
          { p: 2, tag: 'i > i*', t: 'Entran capitales → **el euro se aprecia hoy** (E > Eᵉ)', d: 'Para que la paridad se cumpla, el mercado espera que **se deprecie** después.', c: 'ok', n: 'Si nuestro interés es mayor que el de fuera, entran capitales, se demandan euros y el euro se aprecia hoy: E queda por encima del esperado. Para que la paridad se cumpla, el mercado debe esperar que el euro se deprecie después.' },
          { p: 2, tag: 'i < i*', t: 'Salen capitales → **el euro se deprecia** (E < Eᵉ)', c: 'err', n: 'Si sube el interés de fuera, salen capitales, se ofrecen euros y el euro se deprecia.' }
        ] },
      { k: 'flow', h: 'Secuencias para memorizar', vert: false, items: [
        { s: 'Sube nuestro interés', t: '↑i → entran capitales → **↑E** (apreciación)', n: 'Dos secuencias para memorizar. Sube nuestro interés: entran capitales y el euro se aprecia.' },
        { s: 'Sube el interés de fuera', t: '↑i* → salen capitales → **↓E** (depreciación)', n: 'Sube el interés de fuera: salen capitales y el euro se deprecia. Ojo: un cambio en i o en i asterisco es un desplazamiento en el gráfico de paridad, no un movimiento a lo largo.' }
      ] },
      { k: 'calc', h: 'Ejercicio E1', given: ['i = 4 % · i* = 2 %', 'Eᵉ = 1,10 $/€'], items: [
        { d: 'Tipo de cambio actual que cumple la paridad', t: 'E = (1,04 / 1,02) · 1,10 ≈ **1,1216 $/€**', n: 'Ejercicio E1. Interés interior del 4, exterior del 2, tipo esperado 1,10. E es 1,04 entre 1,02 por 1,10: unos 1,1216 dólares por euro.' },
        { d: '¿Apreciación o depreciación esperada?', t: 'E > Eᵉ: el euro está apreciado y se espera que **se deprecie ≈ 2 %**', n: 'Hoy E es mayor que el esperado: el euro está apreciado y el mercado espera que se deprecie, aproximadamente un 2 por ciento, compensando el mayor interés en euros.' }
      ] },
      { k: 'cards', h: 'Preguntas de reflexión del campus', cols: 2, items: [
        { t: '1 · i = 5 %, i* = 3 %', d: 'El mercado debe esperar una **depreciación futura del euro ≈ 2 %**.', n: 'Preguntas de reflexión del campus. Uno: interés del 5 aquí y del 3 fuera. El mercado debe esperar una depreciación futura del euro de aproximadamente un 2 por ciento.' },
        { t: '2 · i = 3 % < i* = 5 % y se mantienen activos internos', d: 'Porque se espera que el euro **se aprecie**: lo que se pierde en interés se gana en tipo de cambio. Más interés **no** garantiza más rentabilidad.', n: 'Dos: interés del 3 aquí y del 5 fuera, y aun así se mantienen activos internos. Porque se espera que el euro se aprecie: lo que se pierde en interés se gana en tipo de cambio, y por el riesgo. Un interés más alto no garantiza siempre más rentabilidad.' },
        { t: '5 · Cambio fijo, inflación 3,5 % aquí y 4,5 % fuera', d: 'E no se mueve, P/P* baja ≈ 1 % → **↓TCR → mejora la competitividad**.', n: 'Cinco: cambio fijo, inflación del 3,5 aquí y del 4,5 fuera. E no se mueve y P entre P asterisco baja un 1 por ciento: baja el TCR y mejora la competitividad.' },
        { t: '6 · Nuestros precios crecen más, cambio flexible', d: 'Para no perder competitividad, la moneda debe **depreciarse** en la misma proporción que el diferencial de inflación.', n: 'Seis: si nuestros precios crecen más que los de fuera con cambio flexible, para no perder competitividad la moneda debe depreciarse en la misma proporción que el diferencial de inflación.' }
      ] }
    ] },
    { title: '3. Balanza de pagos, XN e IS', scenes: [
      { k: 'cards', h: 'Balanza de pagos', cols: 2, items: [
        { t: 'Subbalanzas', d: '**Corriente** (comercial, servicios, rentas, secundarias), **de capital** y **financiera** (inversiones, variación de reservas).', n: 'La balanza de pagos tiene subbalanzas: la corriente, con la comercial, servicios, rentas y secundarias; la de capital; y la financiera, con inversiones y variación de reservas.' },
        { t: 'Siempre suma cero', d: '**BC + BK = −CNF**. Superávit corriente y de capital → déficit financiero (prestamos al exterior).', c: 'hi', n: 'Toda operación tiene dos anotaciones, así que el total siempre suma cero: corriente más capital es igual a menos la cuenta financiera. Un superávit corriente y de capital implica un déficit en la financiera: prestamos al exterior.' }
      ] },
      { k: 'formula', h: 'Ahorro, inversión y saldo exterior', f: ['X − IM', '=', '(S − I)', '+', '(T − G)'], cols: 3, items: [
        { p: 0, tag: 'absorción', t: 'Y − (C + I + G) = X − IM', d: 'Si un país produce más de lo que gasta dentro, tiene superávit exterior.', n: 'Si un país produce más de lo que gasta dentro, lo que se llama absorción, tiene superávit exterior. Y el saldo exterior es igual al ahorro privado neto más el saldo público.' },
        { p: 2, tag: 'déficit corriente', t: 'El ahorro no llega', d: 'para financiar la inversión y el déficit público. Superávit = ahorro que se invierte fuera.', n: 'Un déficit corriente significa que el ahorro no llega para financiar la inversión y el déficit público. Un superávit, que hay ahorro que se invierte fuera.' },
        { p: 0, tag: 'tipo de cambio', t: 'Apreciación → ↓XN · depreciación → ↑XN', n: 'Y el tipo de cambio: una apreciación encarece las exportaciones y abarata las importaciones, y baja el saldo exterior. Una depreciación mejora la competitividad y lo sube.' }
      ] },
      { k: 'formula', h: 'El multiplicador en economía abierta', f: ['α', '=', '$\\frac{1}{1 - c(1-t) - e + m}$'], cols: 1, items: [
        { p: 2, tag: 'IM = mY', t: 'El multiplicador se hace **más pequeño**', d: 'Parte del gasto se va en importaciones. La recta XN tiene **pendiente negativa**: al subir Y suben las IM.', n: 'Como las importaciones dependen de la renta, m por Y, el saldo exterior baja cuando sube la renta: la recta XN tiene pendiente negativa. Y el multiplicador se hace más pequeño: m suma en el denominador.' }
      ] },
      { k: 'calc', h: 'Ejercicio E3: multiplicador abierto', given: ['c = 0,8 · t = 0,25 · e = 0,15 · m = 0,15'], items: [
        { d: 'Multiplicador', t: 'α = 1 / [1 − 0,6 − 0,15 + 0,15] = 1/0,4 = **2,5**', n: 'Ejercicio E3. Con m igual a 0,15, el denominador es 0,4, y alfa vale 2,5.' },
        { d: 'Comparación', t: 'Frente a **4** en la economía cerrada de C1', n: 'Frente a 4 en la economía cerrada del ejercicio C1.' }
      ], res: 'La fiscal **pierde fuerza** y empeora el saldo exterior (**déficits gemelos**)', outro: 'La política fiscal pierde fuerza, porque parte del gasto se va en importaciones, y además empeora el saldo exterior: los déficits gemelos.' },
      { k: 'list', h: 'Qué mueve la IS y la recta XN', items: [
        { t: '↑Renta exterior', d: '↑X → la IS y la XN van a la **derecha**.', n: 'Qué mueve la IS y la recta del saldo exterior. Si sube la renta exterior, suben las exportaciones y se desplazan a la derecha la IS y la XN.' },
        { t: 'Depreciación (↓TCR)', d: '↑X, ↓IM → IS y XN a la **derecha**.', n: 'Una depreciación sube las exportaciones y baja las importaciones: IS y XN a la derecha.' },
        { t: 'Política interior expansiva (↓i o ↑G)', d: '↑Y → ↑IM → empeora XN **a lo largo** de la recta, sin desplazarla.', n: 'En cambio, una política interior expansiva sube la renta y las importaciones, y empeora el saldo exterior moviéndonos a lo largo de la recta XN, sin desplazarla. El efecto va de la IS a la XN, no al revés.' }
      ] }
    ] },
    { title: '4. Políticas en economía abierta', scenes: [
      { k: 'cards', h: 'La PM en economía abierta', cols: 1, items: [
        { t: 'Movilidad perfecta y cambio flexible', d: 'La paridad de intereses iguala entradas y salidas de capital. El BC sigue fijando i, pero **cada cambio de i mueve también el tipo de cambio**.', c: 'hi', n: 'Con movilidad perfecta de capitales y cambio flexible, la paridad de intereses determina el equilibrio de la balanza financiera. El banco central sigue fijando el interés, pero ahora cada cambio de i mueve también el tipo de cambio.' }
      ] },
      { k: 'table', h: 'Las cuatro políticas (economía avanzada)', cols: ['Política', 'Secuencia causal', 'Resultado'], items: [
        { c: ['Fiscal expansiva', '↑G → ↑DA → ↑Y → ↑IM → ↓XN; i no cambia → E estable', '↑Y y empleo, pero **déficits gemelos**'], n: 'Las cuatro políticas en una economía avanzada. Fiscal expansiva: sube G, la demanda y la renta, suben las importaciones según m y baja el saldo exterior. El interés no cambia, así que el tipo de cambio es estable. Resultado: más renta y empleo, pero déficits gemelos, público y exterior. El efecto sobre las importaciones es mayor cuanto más abierta es la economía.' },
        { c: ['Fiscal contractiva', '↓G → ↓Y → ↓IM → ↑XN', '↓Y; mejoran SP y saldo exterior'], n: 'Fiscal contractiva: baja la renta y las importaciones, y mejoran el saldo público y el exterior.' },
        { c: ['Monetaria expansiva', '↓i → ↑I → ↑DA; y i < i* → salen capitales → depreciación → ↑XN → ↑DA', '↑Y en **dos etapas**. Riesgo: inflación importada'], n: 'Monetaria expansiva: baja i, sube la inversión y la demanda; además, con el interés por debajo del de fuera salen capitales, la moneda se deprecia, ganamos competitividad y sube el saldo exterior. La renta sube en dos etapas. Riesgo: más inflación importada. Y el aumento del saldo exterior queda limitado porque al subir la renta suben las importaciones.' },
        { c: ['Monetaria contractiva', '↑i → ↓I → ↓DA; y i > i* → entran capitales → apreciación → ↓XN → ↓DA', '**Doble efecto contractivo**. Ventaja: abarata importaciones y ayuda contra la inflación'], n: 'Monetaria contractiva: sube i, cae la inversión; además entran capitales, la moneda se aprecia y baja el saldo exterior. Doble efecto contractivo. Ventaja: la apreciación abarata las importaciones y ayuda a bajar la inflación.' }
      ], foot: 'Los déficits gemelos no son un problema inmediato en economías avanzadas, pero pueden agotar las reservas → **coordinación internacional**.', outro: 'Los déficits gemelos no son un problema inmediato en economías avanzadas, pero si el déficit exterior persiste puede agotar las reservas de divisas. Por eso las fiscales expansivas suelen pedir coordinación internacional.' },
      M('Si el BCE sube tipos con cambio flexible y movilidad perfecta de capitales…', ['El euro se deprecia y suben las XN', 'Entran capitales, el euro se aprecia y bajan las XN', 'Solo baja la inversión', 'Sube la renta'], 1, 'Pregunta 8 del test: ↑i → entran capitales → **apreciación** → ↓XN. Doble efecto contractivo.'),
      { k: 'cards', h: 'Países pequeños', cols: 1, items: [
        { t: 'Mismos efectos internos, más vulnerabilidad', d: 'Casi nulo impacto exterior. Una fiscal expansiva puede agotar sus activos exteriores y obligar a depreciar. Una monetaria expansiva puede provocar una salida excesiva de capitales; una contractiva atrae menos capital que en un país grande.', n: 'En países pequeños los efectos internos son los mismos, pero el impacto sobre el exterior es casi nulo y la vulnerabilidad mayor. Una fiscal expansiva puede agotar sus activos exteriores y obligar a depreciar. Una monetaria expansiva puede provocar una salida excesiva de capitales, y una contractiva atrae menos capital que en un país grande.' }
      ] },
      { k: 'flow', h: 'G4: sube el tipo de interés mundial (país pequeño)', items: [
        { t: 'i < i*', n: 'Pregunta G4: un país pequeño, con movilidad perfecta y cambio flexible, ve que el tipo de interés mundial sube. Nuestro interés queda por debajo.' },
        { t: 'Salen capitales', n: 'Salen capitales y se vende moneda nacional.' },
        { t: 'Depreciación', n: 'La moneda se deprecia.' },
        { t: '↑Competitividad', d: '↑X, ↓IM', n: 'Ganamos competitividad: suben las exportaciones y bajan las importaciones.' },
        { t: '↑XN → ↑DA → ↑Y', n: 'Sube el saldo exterior, la demanda y la renta.' }
      ], foot: 'Riesgos: **inflación importada** y presión sobre la moneda. Para frenar la depreciación, el BC tendría que subir i (efecto contractivo).', outro: 'Riesgos: inflación importada, porque las importaciones se encarecen, y, si la salida de capitales es fuerte, presión sobre la moneda. Si el banco central quiere frenar la depreciación tendría que subir el interés, con efecto contractivo sobre la inversión.' },
      { k: 'list', h: 'Shocks internos y externos', items: [
        { t: 'Los precios de fuera suben más que los nuestros', d: 'Ganamos competitividad → ↑X, ↓IM → ↑DA y renta.', n: 'Tres shocks. Si los precios de fuera suben más que los nuestros, ganamos competitividad y sube la demanda y la renta.' },
        { t: 'Fuera bajan precios por avances técnicos', d: 'Perdemos competitividad → ↓XN → recesión. Respuesta: bajar i → ↑I y depreciación.', n: 'Si fuera bajan los precios por avances técnicos, perdemos competitividad, baja el saldo exterior y entramos en recesión. Respuesta: bajar el interés, que sube la inversión y deprecia la moneda.' },
        { t: 'Nuestra inflación supera a la de fuera', d: 'El BC sube i → apreciación → ↓XN, que **refuerza** el efecto recesivo.', n: 'Y si nuestra inflación supera a la de fuera, el banco central debe subir el interés; la moneda se aprecia y baja el saldo exterior, lo que refuerza el efecto recesivo de la subida.' }
      ] }
    ] },
    { title: 'Repaso del curso', scenes: [
      { k: 'exam', items: [
        { t: 'E = $/€: ↑E = apreciación. TCR = E·P/P*: **↑TCR = menos competitividad**.', n: 'Para el examen: la convención del tipo de cambio y el tipo de cambio real.' },
        { t: 'Paridad: E = [(1 + i)/(1 + i*)]·Eᵉ (E1) y las secuencias ↑i → ↑E, ↑i* → ↓E.', n: 'La paridad de intereses y sus dos secuencias.' },
        { t: 'X − IM = (S − I) + (T − G); multiplicador abierto con + m (E3).', n: 'La identidad del saldo exterior y el multiplicador abierto.' },
        { t: 'Tabla de las cuatro políticas: déficits gemelos, dos etapas, doble efecto contractivo.', n: 'La tabla de las cuatro políticas.' },
        { t: 'G4 y los tres shocks.', n: 'Y la pregunta G4 con los shocks.' }
      ] },
      { k: 'errors', items: [
        { bad: 'Si el euro se aprecia, siempre perdemos competitividad.', good: 'Depende también de P/P*: el TCR puede bajar (E2).', n: 'Errores habituales: creer que una apreciación siempre resta competitividad.' },
        { bad: 'Una fiscal expansiva desplaza la recta XN.', good: 'Nos movemos **a lo largo** de la XN.', n: 'Decir que una fiscal expansiva desplaza la recta XN: nos movemos a lo largo.' },
        { bad: 'Más interés = siempre más rentabilidad.', good: 'Cuenta también la variación esperada del tipo de cambio.', n: 'Y pensar que más interés es siempre más rentabilidad.' }
      ] },
      M('El multiplicador del presupuesto equilibrado (ΔG = ΔT, impuestos fijos) vale…', ['0', '1', '1/(1 − c)', 'c/(1 − c)'], 1, 'Pregunta 10 del test (Tema 1): **ΔY = ΔG, multiplicador = 1**.', { rv: true }),
      Q('El BCE baja tipos con cambio flexible. ¿Por qué la renta sube en dos etapas?', '1) ↓i → ↑I → ↑DA. 2) i < i* → salen capitales → depreciación → ↑competitividad → ↑XN → ↑DA.', { rv: true }),
      { k: 'recap', core: 'Economía abierta', items: [
        { t: '↑i → entran capitales → apreciación', n: 'Recapitulamos el último tema. Si sube nuestro interés, entran capitales y nos apreciamos.' },
        { t: '↑TCR = perdemos competitividad', n: 'Si sube el tipo de cambio real, perdemos competitividad.' },
        { t: 'Multiplicador abierto más pequeño', n: 'El multiplicador abierto es más pequeño.' },
        { t: 'Fiscal expansiva → déficits gemelos', n: 'La fiscal expansiva genera déficits gemelos.' },
        { t: 'Monetaria: actúa por I y por el tipo de cambio', n: 'Y la monetaria actúa por dos vías: la inversión y el tipo de cambio. Con esto cierras todo el temario de Macroeconomía. Haz el repaso exprés y los test de cada clase antes del examen.' }
      ] }
    ] }
  ]
});
}
