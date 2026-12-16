{
const { Q, M } = A.LX;
const curve = (f, a, b, k = 60) => Array.from({ length: k + 1 }, (_, i) => { const x = a + (b - a) * i / k; return [x, f(x)]; });
A.lesson('sp', 5, {
  short: 'Excedentes y equilibrio general',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Sector Público · Tema 5', h: 'La eficiencia del mercado (2): excedentes y equilibrio general', sub: 'Dos demostraciones de que el mercado competitivo es eficiente', meta: 'CS, PS y TS · tres condiciones de eficiencia · caja de Edgeworth · U.P.F. y P.P.F. · Práctica 3 resuelta',
        intro: 'Quinta clase. Aquí se demuestra la eficiencia del mercado de dos formas: mirando un solo mercado, con los excedentes, y mirando toda la economía a la vez, con la caja de Edgeworth.' },
      { k: 'compare', h: 'Dos formas de mirar', cols: ['Equilibrio parcial', 'Equilibrio general'], items: [
        { l: 'Qué analiza', c: ['**Un** mercado aislado', '**Varios** mercados a la vez'], n: 'Equilibrio parcial: análisis aislado de un mercado. Equilibrio general: análisis simultáneo de varios mercados.' },
        { l: 'Herramienta', c: ['Excedentes (CS, PS, TS)', 'Caja de Edgeworth, U.P.F., P.P.F.'], n: 'En el parcial usaremos los excedentes; en el general, la caja de Edgeworth y las fronteras de posibilidades.' }
      ] }
    ] },
    { title: '1. Excedentes', scenes: [
      { k: 'key', term: 'Excedente del consumidor (CS)', def: 'Excedente = beneficio marginal − coste marginal. Para el consumidor: **wtp − p** si wtp ≥ p (si no, no compra y su CS es 0).', items: [
        { t: 'Beneficio marginal = **disposición a pagar (wtp)** o **precio de reserva**: lo máximo que pagarías', n: 'El excedente siempre es beneficio marginal menos coste marginal. Para el consumidor, el beneficio marginal es la disposición a pagar, w t p, también llamada precio de reserva: lo máximo que pagarías por una unidad más.' },
        { t: 'Coste marginal de consumir = **el precio p**', n: 'Y su coste marginal es el precio.' },
        { t: 'Ejemplo: pagarías 50 € por unas zapatillas que cuestan 35 € → **CS = 15 €**', n: 'Ejemplo: estás dispuesto a pagar 50 euros por unas zapatillas y cuestan 35. Tu excedente son 15 euros. El CS total es la suma de todos.' }
      ] },
      { k: 'graph', h: 'CS, PS y TS en un gráfico', ax: { x: [0, 10], y: [0, 32], xl: 'q', yl: 'p', xt: [[4, 'qᶜ = 4']], yt: [[14, '14'], [30, '30'], [6, '6']] },
        items: [
          { g: [{ ln: [[0, 30], [7.5, 0]], c: 'tc', w: 3, lab: 'Demanda', at: [7, 2], dx: 6 }, { ln: [[0, 6], [10, 26]], c: 'red', w: 3, lab: 'Oferta', at: [9.5, 25], dx: -50, dy: -10 }], t: 'Demanda (pendiente −) y oferta (pendiente +).', n: 'Ahora en un gráfico, con los números del ejercicio 1 de la Práctica 3: demanda p igual a 30 menos 4q y oferta p igual a 6 más 2q. La demanda tiene pendiente negativa; la oferta, positiva.' },
          { g: [{ pt: [4, 14], guide: true, lab: 'E' }], t: 'Equilibrio: **q = 4, p = 14**.', n: 'Se cortan en q igual a 4 y p igual a 14.' },
          { g: [{ area: [[0, 30], [4, 14], [0, 14]], c: 'tc', op: 0.25, lab: 'CS', at: [1, 18.5] }], t: '**CS**: entre la demanda y el precio.', n: 'El excedente del consumidor es el área entre la curva de demanda y el precio. Con demanda lineal es un triángulo: no hace falta integrar.' },
          { g: [{ area: [[0, 14], [4, 14], [0, 6]], c: 'red', op: 0.25, lab: 'PS', at: [1, 11] }], t: '**PS**: entre el precio y la oferta.', n: 'El excedente del productor es el área entre el precio y la curva de oferta.' }
        ] },
      { k: 'cards', h: 'Del lado del productor y del total', cols: 2, items: [
        { t: 'PS por unidad', d: 'p − c si p ≥ c (precio menos coste marginal)', c: 'def', n: 'Para el productor, el beneficio marginal es el precio y el coste marginal es c. El excedente por unidad es p menos c.' },
        { t: 'Oferta de mercado', d: 'Suma **horizontal** de las ofertas de las empresas; pendiente positiva', n: 'La oferta de mercado es la suma horizontal de las ofertas de las empresas, como la demanda de mercado.' },
        { t: 'TS = CS + PS', d: 'El "pastel" de bienestar de la sociedad', c: 'hi', n: 'El excedente total es la suma: el pastel de bienestar de la sociedad.' },
        { t: 'El precio solo reparte', d: 'Decide cómo se reparte entre consumidores y productores; **no cambia su tamaño**', n: 'Y el precio solo decide cómo se reparte el pastel entre consumidores y productores. No cambia su tamaño.' }
      ] },
      { k: 'formula', h: 'El planificador maximiza el TS', f: ['TS(q)', '=', '$\\int_0^q \\big(p^D(q) - p^S(q)\\big)\\,dq$'], items: [
        { p: 2, t: 'Suma de (wtp − coste) de cada unidad producida', n: 'El excedente total es la suma, unidad a unidad, de la disposición a pagar menos el coste. El planificador social lo maximiza.' },
        { p: 0, t: 'Crece hasta qᶜ y decrece después', d: 'qᶜ: pᴰ(qᶜ) = pˢ(qᶜ), el equilibrio competitivo', tag: 'clave', n: 'El TS crece hasta q c, la cantidad del equilibrio competitivo, y decrece después.' }
      ], outro: 'Conclusión: en el equilibrio competitivo, el beneficio marginal y el coste marginal coinciden con el precio, así que beneficio marginal igual a coste marginal, que es la condición de eficiencia. Producir menos deja unidades valiosas sin hacer; producir más fabrica unidades que cuestan más de lo que valen.' },
      { k: 'calc', h: 'Práctica 3 · ejercicio 1', given: 'pᴰ = 30 − 4q · pˢ = 6 + 2q', items: [
        { d: 'Equilibrio', t: '30 − 4q = 6 + 2q → 24 = 6q → **qᶜ = 4**, **pᶜ = 14**', n: 'Resolvemos el ejercicio 1. Igualamos: 30 menos 4q igual a 6 más 2q. 24 igual a 6q: q igual a 4. Y el precio, 30 menos 16: 14.' },
        { d: 'CS (triángulo)', t: '½ · 4 · (30 − 14) = **32**', n: 'El CS es un triángulo: un medio por la base, 4, por la altura, de 14 a 30, 16. Da 32.' },
        { d: 'PS (triángulo)', t: '½ · 4 · (14 − 6) = **16**', n: 'El PS: un medio por 4 por 8, de 6 a 14. Da 16.' },
        { d: 'TS', t: '32 + 16 = **48**', n: 'Y el total, 48.' }
      ], res: 'Receta: iguala pᴰ = pˢ, saca q y p, y calcula triángulos (½ · base · altura)' },
      { k: 'idea', label: 'Tutorial: dónde está la "altura" del triángulo', text: 'CS: desde el precio hasta donde la **demanda corta el eje** (el término independiente, 30). PS: desde donde la **oferta corta el eje** (6) hasta el precio. La base es siempre q del equilibrio.', x: true,
        n: 'Un tutorial rápido, porque aquí se falla mucho. La altura del triángulo del CS va desde el precio hasta donde la demanda corta el eje vertical, que es el término independiente, 30. La del PS va desde donde la oferta corta el eje, 6, hasta el precio. Y la base es siempre la cantidad de equilibrio.' }
    ] },
    { title: '2. Práctica 3 · taxis y agregación', scenes: [
      { k: 'table', h: 'Ejercicio 2: taxis en Nueva York', cols: ['Tarifa ($)', 'Demanda (M)', 'Oferta (M)'], items: [
        { c: ['7,0', '10', '12'] }, { c: ['**6,5**', '**11**', '**11**'], n: 'El ejercicio 2: taxis en Nueva York, con una tabla de tarifas, demanda y oferta en millones de viajes. El equilibrio está donde demanda igual a oferta: a 6,5 dólares, 11 millones.' },
        { c: ['6,0', '12', '10'] }, { c: ['5,5', '13', '9'], n: 'Si se pone un precio máximo de 5,5 dólares: la demanda es 13 y la oferta 9. Exceso de demanda de 4 millones de viajes.' },
        { c: ['5,0', '14', '8'] }, { c: ['4,5', '15', '7'] }
      ] },
      { k: 'list', h: 'Ejercicio 2: las cuatro preguntas', num: true, items: [
        { t: 'Equilibrio', d: 'demanda = oferta → **qᶜ = 11, pᶜ = 6,5**', n: 'Las cuatro preguntas. Uno, equilibrio: 11 millones a 6,5.' },
        { t: 'Precio máximo de 5,5 $', d: 'demanda 13, oferta 9 → **exceso de demanda de 4 millones**', n: 'Dos, con precio máximo de 5,5, exceso de demanda de 4 millones.' },
        { t: 'La demanda cae 6 millones a cualquier tarifa', d: 'a 5 $: demanda 14 − 6 = 8 = oferta 8 → **qᶜ = 8, pᶜ = 5**', n: 'Tres, la demanda cae 6 millones a cualquier tarifa. Buscamos dónde la nueva demanda iguala a la oferta: a 5 dólares, la demanda era 14, menos 6, 8, y la oferta es 8. Nuevo equilibrio: 8 millones a 5 dólares.' },
        { t: '¿Efecto del precio máximo ahora?', d: '5,5 $ queda **por encima** del nuevo equilibrio (5 $) → **no tiene efecto**', n: 'Cuatro: el precio máximo de 5,5 queda por encima del nuevo precio de equilibrio, 5, así que no tiene efecto. Un precio máximo solo actúa si está por debajo del equilibrio.' }
      ] },
      { k: 'calc', h: 'Ejercicio 3: agregar curvas', given: ['30 consumidores tipo 1: p = 30 − 3q · 20 tipo 2: p = 20 − 4q', '20 empresas tipo 1: p = 2q · 30 tipo 2: p = 3q'], items: [
        { d: 'Paso 1: forma directa × nº de agentes', t: 'Tipo 1: q = (30 − p)/3 → 30q = **300 − 10p** · Tipo 2: q = (20 − p)/4 → 20q = **100 − 5p**', n: 'El ejercicio 3, de agregar curvas. Paso uno: pon cada curva en forma directa, q en función de p, y multiplica por el número de agentes. Tipo 1: q igual a 30 menos p entre 3; por 30 consumidores, 300 menos 10p. Tipo 2: q igual a 20 menos p entre 4; por 20, 100 menos 5p.' },
        { d: 'Paso 2: suma horizontal por tramos', t: 'Qᴰ = 400 − 15p si p < 20 · 300 − 10p si 20 ≤ p < 30 · 0 si p ≥ 30', n: 'Paso dos: suma horizontal, con cuidado con los tramos. Por debajo de 20, compran los dos tipos: 400 menos 15p. Por encima de 20 el tipo 2 ya no compra, solo queda 300 menos 10p. Y por encima de 30, nadie.' },
        { d: 'Oferta', t: 'Qˢ = 20·(p/2) + 30·(p/3) = **20p**', n: 'La oferta: cada empresa tipo 1 ofrece p entre 2, por 20 empresas; cada tipo 2, p entre 3, por 30. Total, 20p.' },
        { d: 'Equilibrio', t: '400 − 15p = 20p → **pᶜ ≈ 11,43**, **Qᶜ ≈ 228,6**', n: 'Igualamos: 400 menos 15p igual a 20p. p aproximadamente 11,43 y cantidad 228,6.' },
        { d: 'Por agente', t: 'cons. 1 ≈ 6,19 · cons. 2 ≈ 2,14 · emp. 1 ≈ 5,71 · emp. 2 ≈ 3,81', n: 'Y por agente: cada consumidor tipo 1 compra 6,19; tipo 2, 2,14; cada empresa tipo 1 ofrece 5,71 y tipo 2, 3,81.' }
      ], res: 'Ojo con los tramos: comprueba que pᶜ < 20 (sí: 11,43) para usar el primer tramo', x: false },
      { k: 'idea', label: 'Por qué importa comprobar el tramo', text: 'Si el precio de equilibrio hubiera salido por encima de 20, el tramo "400 − 15p" no valdría: habría que repetir con "300 − 10p".', x: true,
        n: 'Un consejo: después de resolver, comprueba que el precio cae en el tramo que usaste. Aquí 11,43 es menor que 20, así que bien. Si hubiera salido por encima de 20, habría que repetir con el tramo 300 menos 10p.' }
    ] },
    { title: '3. Equilibrio general', scenes: [
      { k: 'table', h: 'Tres condiciones de eficiencia (2 bienes, 2 consumidores, 2 factores)', cols: ['Condición', 'Fórmula', 'En palabras'], items: [
        { c: ['Eficiencia en el **intercambio**', 'MgRSᴬ = MgRSᴮ', 'Los bienes acaban en quien más los valora'], n: 'Ahora el equilibrio general: una economía con dos bienes, x e y, dos consumidores, A y B, y dos factores, K y L. Una asignación es eficiente de Pareto si cumple tres condiciones. Uno, eficiencia en el intercambio: la MgRS de A igual a la de B. Los bienes acaban en quien más los valora.' },
        { c: ['Eficiencia en la **producción**', 'MgRTSˣ = MgRTSʸ', 'No se puede producir más de un bien sin producir menos del otro'], n: 'Dos, eficiencia en la producción: la MgRTS en la industria de x igual a la de y. No se puede producir más de un bien sin producir menos del otro.' },
        { c: ['Eficiencia en la **combinación de productos**', 'MgRT = MgRSᴬ = MgRSᴮ', 'Se produce lo que la gente quiere'], n: 'Y tres, eficiencia en la combinación de productos: la tasa marginal de transformación igual a las MgRS. Se produce lo que la gente quiere.' }
      ] },
      { k: 'graph', h: 'La caja de Edgeworth', ax: { x: [0, 10], y: [0, 10], xl: 'xᴬ →', yl: 'yᴬ ↑' },
        items: [
          { g: [{ ln: [[0, 0], [9, 0], [9, 9], [0, 9], [0, 0]], c: 'ink', w: 2 }, { tx: 'Oᴬ', at: [0.2, -0.6], sm: true }, { tx: 'Oᴮ', at: [8.7, 9.4], sm: true }], t: 'Origen de A abajo a la izquierda; de B arriba a la derecha (girado).', n: 'La caja de Edgeworth muestra todas las asignaciones factibles entre A y B. El origen de A está abajo a la izquierda y el de B arriba a la derecha, girado. La caja mide el total de x de ancho y el total de y de alto.' },
          { g: [{ pt: [7, 2], lab: 'dotación e', c: 'ink' }, { ln: curve(x => 14 / x, 1.6, 9), c: 'tc', w: 2.5, lab: 'CI de A', at: [1.6, 8.75], dx: 8, dy: 4 }, { ln: curve(x => 9 - 14 / (9 - x), 0.2, 7.4), c: 'red', w: 2.5, lab: 'CI de B', at: [7.4, 0.25], dx: -54, dy: 14 }], t: 'En la dotación, las curvas de A y B **se cortan**.', n: 'Ponemos la dotación inicial y las curvas de indiferencia de A y de B que pasan por ella. Las de B son convexas hacia su origen, arriba a la derecha. Aquí se cortan: no son tangentes, así que la dotación no es eficiente.' },
          { g: [{ area: [...curve(x => 14 / x, 2, 7, 30), ...curve(x => 9 - 14 / (9 - x), 7, 2, 30)], c: 'green', op: 0.25, lab: 'lente: los dos mejoran', at: [3.2, 5.6] }], t: 'Entre ambas curvas, una **lente**: zona de mejoras de Pareto.', n: 'Entre las dos curvas queda una lente. Dentro de ella, los dos están mejor: es la zona de mejoras de Pareto, y comercian hacia allí.' },
          { g: [{ ln: [[0, 0], [9, 9]], c: 'green', dash: true, lab: 'curva de contrato', at: [6.6, 6.6], dx: 8, dy: 10 }, { pt: [4.5, 4.5], c: 'green', lab: 'trato eficiente', dx: 10, dy: 14 }], t: 'La **curva de contrato**: todos los puntos de tangencia; el trato final cae en su tramo **dentro de la lente**.', n: 'Cuando las curvas son tangentes, la MgRS de A igual a la de B, ya no hay margen para comerciar: es eficiente. La curva de contrato une todos los puntos de tangencia, todas las asignaciones eficientes. El trato final cae en el tramo de la curva de contrato dentro de la lente. En este dibujo, la curva de contrato es la diagonal, como en el ejercicio 4 que veremos ahora.' }
        ] },
      { k: 'calc', h: 'Práctica 3 · ejercicio 4 (Edgeworth)', given: 'xᴬ = 2,5 · yᴬ = 0,5 · xᴮ = 0,5 · yᴮ = 5,5', items: [
        { d: '1. Tamaño de la caja', t: 'ancho 2,5 + 0,5 = **3** · alto 0,5 + 5,5 = **6**', n: 'El ejercicio 4. Uno: la caja mide 2,5 más 0,5, 3 de ancho, y 0,5 más 5,5, 6 de alto.' },
        { d: '2. Perímetro', t: '2·(3 + 6) = **18**', n: 'Dos: perímetro, 2 por 3 más 6, 18.' },
        { d: '3. Mejoras de Pareto', t: 'La **lente** entre las dos curvas que pasan por la dotación', n: 'Tres: las mejoras de Pareto son la lente entre las dos curvas de indiferencia que pasan por la dotación.' },
        { d: '4. Condición de eficiencia', t: '**MgRSᴬ = MgRSᴮ**', n: 'Cuatro: la condición de eficiencia en el intercambio, MgRS de A igual a la de B.' },
        { d: '5. Curva de contrato yᴬ = 2xᴬ', t: 'La **diagonal** de la caja (de (0,0) a (3,6)); el intercambio acaba en su tramo dentro de la lente', n: 'Cinco: la curva de contrato y A igual a 2 x A es la diagonal de la caja, que va de cero cero a 3 y 6. El intercambio acaba en su tramo dentro de la lente.' }
      ] },
      M('Dotaciones totales 10 y 50: perímetro de la caja de Edgeworth', ['60', '500', '100', '120'], 3, '**(D) 120** = 2·(10 + 50).', { nq: 'Práctica 3, opción múltiple. Si las dotaciones totales son 10 y 50, cuál es el perímetro de la caja de Edgeworth.' })
    ] },
    { title: '4. Fronteras de posibilidades', scenes: [
      { k: 'cards', h: 'U.P.F. y P.P.F.', cols: 2, items: [
        { t: 'U.P.S. / U.P.F.', d: 'Combinaciones factibles de **utilidad**; la frontera da la máxima de uno para cada nivel del otro. Pendiente negativa: estar en ella = eficiencia de Pareto. El F.F.W.T. dice que la competencia nos sitúa **sobre la U.P.F.**', c: 'def', n: 'Las fronteras de posibilidades. La U.P.S. es el conjunto de combinaciones factibles de utilidad, y la U.P.F. su frontera: la máxima utilidad de uno para cada nivel del otro. Tiene pendiente negativa, así que estar en ella es eficiencia de Pareto. El primer teorema dice que la competencia nos sitúa sobre la U.P.F.' },
        { t: 'Eficiencia en la producción', d: 'Otra caja de Edgeworth, con **K y L e isocuantas**; eficientes las tangencias (MgRTSˣ = MgRTSʸ)', n: 'Para la producción se usa otra caja de Edgeworth, ahora con capital, trabajo e isocuantas. Las distribuciones eficientes son las tangencias.' },
        { t: 'P.P.S. / P.P.F.', d: 'Combinaciones factibles de **producción**; la P.P.F. se construye pasando la curva de contrato de producción a un gráfico x–y', c: 'def', n: 'La P.P.S. son las combinaciones factibles de producción, y la P.P.F., la frontera de posibilidades de producción: la máxima producción de un bien para cada nivel del otro. Se construye pasando la curva de contrato de producción a un gráfico x y.' },
        { t: 'MgRT = Δy/Δx', d: 'Pendiente de la P.P.F.: cuántas y dejas de producir para hacer una x más. **Coste de oportunidad**', c: 'hi', n: 'Y la pendiente de la P.P.F. es la tasa marginal de transformación: cuántas unidades de y dejas de producir para hacer una más de x. Es el coste de oportunidad.' }
      ] },
      { k: 'graph', h: 'Combinación de productos', ax: { x: [0, 10], y: [0, 10], xl: 'x', yl: 'y' },
        items: [
          { g: [{ ln: curve(x => Math.sqrt(Math.max(0, 81 - x * x)), 0, 9, 80), c: 'tc', w: 3, lab: 'P.P.F.', at: [1.5, 8.87], dy: -10 }], t: 'La **P.P.F.**: lo que se puede producir (tecnología).', n: 'La economía tiene que producir la mezcla de x e y que mejor encaja con la tecnología, la P.P.F.,' },
          { g: [{ ln: [[3.3, 9.43], [9.4, 3.33]], c: 'ink', dash: true, lab: 'pendiente pₓ/pᵧ', at: [9.2, 3.5], dx: -100, dy: 18 }, { pt: [6.364, 6.364], guide: true, c: 'green', lab: 'óptimo' }], t: 'Óptimo: **MgRT = MgRSᴬ = MgRSᴮ = pₓ/pᵧ**.', n: 'y con los gustos, las curvas de indiferencia: sus pendientes deben coincidir. Fijada la distribución inicial de recursos, el mercado fija el precio relativo y la solución es única: MgRT igual a las MgRS de A y de B, igual a p x entre p y.' }
        ] },
      M('La MgRT es la pendiente de…', ['La curva de indiferencia', 'La frontera de posibilidades de producción', 'La isocuanta', 'La U.P.F.'], 1, '**(B)** P.P.F. La MgRS es la de la curva de indiferencia; la MgRTS, la de la isocuanta.')
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      Q('V/F: En un mercado, la eficiencia requiere que el beneficio marginal supere al coste marginal.', '**Falso.** Requiere que sean **iguales**.', { rv: true, nq: 'Práctica 3, verdadero o falso. En un mercado, la eficiencia requiere que el beneficio marginal supere al coste marginal.' }),
      Q('pᴰ = 20 − 2q, pˢ = 2 + q. Calcula q, p, CS, PS y TS.', 'q = 6, p = 8. CS = ½·6·12 = 36; PS = ½·6·6 = 18; TS = 54.', { x: true, rv: true }),
      { k: 'recap', core: 'Equilibrio general', items: [
        { t: 'CS = demanda − precio; PS = precio − oferta; TS = CS + PS', n: 'Recapitulamos. Los tres excedentes, que son triángulos.' },
        { t: 'Eficiencia: beneficio marginal = coste marginal', n: 'Eficiencia en un mercado: beneficio marginal igual a coste marginal.' },
        { t: 'Tres condiciones: MgRSᴬ = MgRSᴮ; MgRTSˣ = MgRTSʸ; MgRT = MgRS', n: 'Las tres condiciones del equilibrio general.' },
        { t: 'Edgeworth: ancho x̄, alto ȳ; lente = mejoras; curva de contrato = tangencias', n: 'La caja de Edgeworth, con la lente y la curva de contrato.' },
        { t: 'MgRT = pendiente de la P.P.F.', n: 'Y la MgRT, pendiente de la P.P.F. En la próxima clase, por qué interviene el Estado.' }
      ] }
    ] }
  ]
});
}
