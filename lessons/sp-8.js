{
const { Q, M } = A.LX;
const curve = (f, a, b, k = 60) => Array.from({ length: k + 1 }, (_, i) => { const x = a + (b - a) * i / k; return [x, f(x)]; });
const qm = 150 / 23, pm = 285 / 23, mcm = 0.35 * qm + 7.5;
A.lesson('sp', 8, {
  short: 'Fallo de la competencia',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Sector Público · Tema 8', h: 'Fallo de la competencia', sub: 'Cuando una o pocas empresas mueven el precio', meta: 'Estructuras de mercado · monopolio vs competencia · MgR = a − 2bq · DWL · elasticidad · Lerner · subvención · Práctica 5',
        intro: 'Octava clase: el primer fallo del mercado, el fallo de la competencia. Es uno de los ejercicios fijos del examen, así que vamos con calma y con gráficos.' },
      { k: 'idea', label: 'El punto de partida', text: 'El supuesto de "precio-aceptantes" funciona con muchísimas empresas pequeñas (**atomísticas**), como los puestos de un mercado de fruta. Pero muchos mercados están **concentrados**: una o pocas empresas deciden cantidades y con eso mueven el precio.',
        n: 'El supuesto de precio-aceptantes funciona cuando hay muchísimas empresas pequeñas, agentes atomísticos, como los puestos de un mercado de fruta. Pero muchos mercados están concentrados: una o pocas empresas deciden cantidades y con eso mueven el precio.' }
    ] },
    { title: '1. Estructuras de mercado', scenes: [
      { k: 'table', h: 'Estructuras con poder de mercado', cols: ['Estructura', 'Vendedores', 'Compradores', 'Ejemplos de clase'], items: [
        { c: ['**Monopolio**', 'Uno', 'Muchos', 'Alcohol o correos en algunos países, ferrocarril, Luxottica'], n: 'Cuatro estructuras con poder de mercado. Monopolio: un vendedor y muchos compradores. Ejemplos de clase: alcohol o correos en algunos países, ferrocarril, Luxottica.' },
        { c: ['**Oligopolio**', 'Pocos', 'Muchos', 'iOS/Android; electricidad en España (Endesa, Iberdrola, Naturgy, EDP, Viesgo)'], n: 'Oligopolio: pocos vendedores. iOS y Android; la electricidad en España, con Endesa, Iberdrola, Naturgy, EDP y Viesgo.' },
        { c: ['**Monopsonio**', 'Muchos', 'Uno', 'Publicidad en el buscador de Google, Airbnb'], n: 'Monopsonio: muchos vendedores y un solo comprador. Publicidad en el buscador de Google, Airbnb.' },
        { c: ['**Oligopsonio**', 'Muchos', 'Pocos', 'Fast food, cacao (Cargill, ADM, Barry Callebaut), tabaco en EE. UU., supermercados, editoriales'], n: 'Oligopsonio: pocos compradores. Fast food, cacao, con Cargill, ADM y Barry Callebaut, tabaco en Estados Unidos, grandes supermercados, editoriales.' }
      ], outro: 'La diferencia entre monopolio u oligopolio y monopsonio u oligopsonio es de qué lado del mercado viene el poder: de los vendedores o de los compradores.' }
    ] },
    { title: '2. Monopolio frente a competencia', scenes: [
      { k: 'compare', h: 'La diferencia clave: la demanda que ve la empresa', cols: ['Competencia perfecta', 'Monopolio'], items: [
        { l: 'Demanda que ve', c: ['**Horizontal** (perfectamente elástica): venda lo que venda, cobra p', '**Pendiente negativa**: para vender más, tiene que bajar el precio'], n: 'La diferencia clave entre monopolio y competencia perfecta es la curva de demanda que ve la empresa. En competencia perfecta es horizontal, perfectamente elástica: venda lo que venda, cobra p. En monopolio tiene pendiente negativa: si quiere vender más, tiene que bajar el precio.' },
        { l: 'Precio', c: ['**Precio-aceptante**', '**Precio-decisor**'], n: 'La competitiva es precio-aceptante; el monopolio, precio-decisor.' },
        { l: 'MgR', c: ['TR = p·q → **MgR = p** → regla **p = MgC**', '**MgR < p**: para vender una más, baja el precio de **todas**'], n: 'Ambas maximizan beneficio, ingreso menos coste, y la condición es ingreso marginal igual a coste marginal. En competencia el ingreso es p por q, así que el ingreso marginal es p y la regla es p igual a MgC. En monopolio el ingreso marginal es menor que el precio: para vender una unidad más baja el precio de todas las unidades.' },
        { l: 'Resultado', c: ['qᶜ, pᶜ', '**qᵐ < qᶜ** y **pᵐ > pᶜ**'], n: 'Resultado: el monopolio produce menos y cobra más.' }
      ] },
      { k: 'formula', h: 'Por qué el MgR va por debajo de la demanda', f: ['TR = (a − bq)·q = aq − bq²', '→', 'MgR = a − 2bq'], items: [
        { p: 0, t: 'Ingreso total con demanda lineal p = a − bq', n: 'Con una demanda lineal p igual a a menos b q, el ingreso total es a menos b q, por q: a q menos b q al cuadrado.' },
        { p: 2, t: 'Mismo punto de corte (a), **doble pendiente** (−2b)', tag: 'clave', n: 'Derivando, el ingreso marginal es a menos 2 b q. Corta el eje vertical en el mismo punto, a, que la demanda, pero con el doble de pendiente.' }
      ] },
      { k: 'example', label: 'Tutorial con números', given: 'Demanda p = 10 − q', x: true, items: [
        { t: 'Vende 4 a 6 €', d: 'TR = 24', n: 'Un ejemplo para entender por qué el ingreso marginal es menor que el precio. Demanda p igual a 10 menos q. Si vende 4 unidades a 6 euros, ingresa 24.' },
        { t: 'Para vender 5 debe bajar a 5 €', d: 'TR = 25', n: 'Para vender 5, tiene que bajar el precio a 5 euros, y no solo a la quinta: a todas. Ingresa 25.' },
        { t: 'MgR de la 5.ª unidad', d: '25 − 24 = **1 €**, aunque el precio sea 5 €', n: 'El ingreso marginal de la quinta unidad es 25 menos 24: un euro, aunque el precio sea 5. La quinta aporta 5, pero las cuatro anteriores pierden uno cada una.' }
      ], res: 'La 5.ª aporta 5 €, pero las 4 anteriores pierden 1 € cada una → **MgR < p**' },
      { k: 'graph', h: 'El gráfico del monopolio (Práctica 5, ej. 2)', ax: { x: [0, 16], y: [0, 16], xl: 'q', yl: 'p', xt: [[qm, 'qᵐ'], [10, 'qᶜ']], yt: [[pm, 'pᵐ'], [11, 'pᶜ']] },
        items: [
          { g: [{ ln: [[0, 15], [16, 8.6]], c: 'tc', w: 3, lab: 'Demanda', at: [16, 8.6], dx: -60, dy: -12 }], t: 'Demanda p = 15 − 0,4q.', n: 'Ahora el gráfico, con los números del ejercicio 2 de la Práctica 5. La demanda: p igual a 15 menos 0,4 q.' },
          { g: [{ ln: [[0, 15], [16, 2.2]], c: 'violet', w: 2.5, lab: 'MgR', at: [16, 2.2], dx: -36, dy: -10 }], t: 'MgR = 15 − 0,8q: mismo corte, doble pendiente.', n: 'El ingreso marginal: 15 menos 0,8 q. Mismo corte, doble pendiente.' },
          { g: [{ ln: [[0, 7.5], [16, 13.1]], c: 'red', w: 2.5, lab: 'MgC', at: [16, 13.1], dx: -36, dy: -10 }], t: 'MgC = 0,35q + 7,5.', n: 'El coste marginal: 0,35 q más 7,5.' },
          { g: [{ pt: [qm, mcm], c: 'violet' }, { ln: [[qm, 0], [qm, pm]], c: 'mute', dash: true }, { pt: [qm, pm], c: 'tc', lab: 'monopolio', dx: -70, dy: -8 }, { ln: [[0, pm], [qm, pm]], c: 'mute', dash: true }], t: '**1.** qᵐ donde MgR = MgC. **2.** Sube hasta la **demanda**: pᵐ.', n: 'La receta gráfica. Uno: q m donde el ingreso marginal corta al coste marginal. Dos: subes desde q m hasta la curva de demanda para leer el precio, p m. No te quedes en el corte: el precio se lee en la demanda.' },
          { g: [{ pt: [10, 11], guide: true, c: 'red', lab: 'competencia', dx: 8, dy: 16 }], t: '**3.** Compara con qᶜ, donde demanda = MgC.', n: 'Tres: compara con q c, donde la demanda corta al coste marginal. Ahí produciría la competencia perfecta.' },
          { g: [{ area: [[qm, pm], [qm, mcm], [10, 11]], c: 'ochre', op: 0.5, lab: 'DWL', at: [qm + 0.6, 11.1] }], t: 'Triángulo entre demanda y MgC, de qᵐ a qᶜ: la **DWL**.', n: 'Y el triángulo entre la demanda y el coste marginal, desde q m hasta q c, es la pérdida irrecuperable de eficiencia, la DWL.' }
        ] },
      { k: 'cards', h: 'Medir la ineficiencia: la DWL', cols: 3, items: [
        { t: 'Competencia perfecta', d: 'CS + PS = TS máximo → (qᶜ, pᶜ) eficiente de Pareto (F.F.W.T.)', c: 'ok', n: 'En competencia perfecta, CS más PS es el excedente total máximo, y el equilibrio es eficiente de Pareto por el primer teorema.' },
        { t: 'Monopolio', d: 'Se queda parte del CS (un **rectángulo**) y además se pierde un **triángulo** que no es de nadie', c: 'err', n: 'En monopolio, el monopolista se queda parte del excedente del consumidor, un rectángulo, y además se pierde un triángulo que no es de nadie.' },
        { t: 'DWL (deadweight loss)', d: 'El bienestar que **desaparece** por el fallo de la competencia', c: 'hi', n: 'Ese triángulo es la pérdida irrecuperable de eficiencia, en inglés deadweight loss: el bienestar que desaparece por el fallo de la competencia. Y ojo para el test: el fallo de la competencia provoca suboferta, nunca sobreoferta.' }
      ] }
    ] },
    { title: '3. Elasticidad, MgR y Lerner', scenes: [
      { k: 'table', h: 'Elasticidad e ingreso total', cols: ['Zona de la demanda', 'Si p sube…', 'MgR'], items: [
        { c: ['Inelástica, abajo (|ε| < 1)', 'TR **sube** (gana el efecto precio)', 'Negativo'], n: 'Si el monopolista sube el precio hay dos efectos opuestos: el efecto precio, gana más por cada unidad, y el efecto cantidad, vende menos unidades. Gana el que manda la elasticidad. En la zona inelástica, abajo, si el precio sube, el ingreso total sube: gana el efecto precio. El MgR es negativo.' },
        { c: ['Unitaria, punto medio (|ε| = 1)', 'TR no cambia; **TR máximo**', 'Cero'], n: 'En el punto medio, elasticidad unitaria, el ingreso no cambia: es el máximo. MgR cero.' },
        { c: ['Elástica, arriba (|ε| > 1)', 'TR **baja** (gana el efecto cantidad)', 'Positivo'], n: 'En la zona elástica, arriba, si el precio sube, el ingreso baja: gana el efecto cantidad. MgR positivo.' }
      ], outro: 'Conclusión clave: el monopolista nunca produce en la zona inelástica. Allí el ingreso marginal es negativo y no puede igualar a un coste marginal positivo.' },
      { k: 'graph', h: 'TR con p = 40 − 2q (Práctica 5, ej. 1)', ax: { x: [0, 20], y: [0, 220], xl: 'q', yl: 'TR', xt: [[10, '10']], yt: [[200, '200']] },
        items: [
          { g: [{ ln: curve(q => 40 * q - 2 * q * q, 0, 20), c: 'tc', w: 3, lab: 'TR = 40q − 2q²', at: [14, 168], dx: 8 }], t: 'TR en forma de colina.', n: 'Con la demanda del ejercicio 1 de la Práctica 5, p igual a 40 menos 2q, el ingreso total es 40 q menos 2 q al cuadrado: una colina.' },
          { g: [{ pt: [10, 200], guide: true, lab: '|ε| = 1 · MgR = 0' }], t: 'Máximo en q = 10: MgR = 40 − 4q = 0.', n: 'Su máximo está donde el ingreso marginal, 40 menos 4 q, vale cero: en q igual a 10. Ahí la elasticidad es uno.' },
          { g: [{ tx: 'elástica: MgR > 0', at: [1.2, 120], sm: true }, { tx: 'inelástica: MgR < 0', at: [13.5, 60], sm: true }], t: 'A la izquierda, elástica; a la derecha, inelástica.', n: 'A la izquierda, zona elástica, el ingreso sube al vender más; a la derecha, zona inelástica, baja.' }
        ] },
      { k: 'formula', h: 'MgR y elasticidad', f: ['MgR', '=', 'p + (Δp/Δq)·q', '=', 'p(1 + 1/ε)', '=', 'p(1 − 1/|ε|)'], items: [
        { p: 2, t: 'De ΔTR ≈ pΔq + qΔp, dividiendo por Δq', n: 'Con un pequeño cambio de precio, el cambio del ingreso es p por delta q más q por delta p. Dividiendo por delta q,' },
        { p: [4, 6], t: 'Reordenando con la elasticidad', n: 'y reordenando, el ingreso marginal es p por uno menos uno entre el valor absoluto de la elasticidad.' },
        { p: 6, t: '|ε| = 1 → MgR = 0 · |ε| < 1 → MgR < 0', tag: 'compruébalo', x: true, n: 'Compruébalo con la tabla: si la elasticidad es uno, el MgR es cero; si es menor que uno, negativo.' }
      ] },
      { k: 'formula', h: 'Margen e índice de Lerner', f: ['pᵐ = MgC·$\\frac{|\\varepsilon|}{|\\varepsilon| - 1}$', '·', 'L = $\\frac{p - MgC}{p}$ = $\\frac{1}{|\\varepsilon|}$'], items: [
        { p: 0, t: 'Margen (markup) sobre el MgC', d: 'cuanto **menos elástica**, mayor margen', n: 'Sustituyendo en MgR igual a MgC, el monopolista fija un margen, un markup, sobre el coste marginal. Cuanto menos elástica es la demanda, mayor el margen. El ejemplo de tus apuntes: si no tienes alternativa a la insulina, te la pueden cobrar cara.' },
        { p: 2, t: 'Índice de Lerner: mide el **poder de mercado**', d: '0 en competencia perfecta (|ε| = ∞, p = MgC); más alto, más poder', tag: 'clave', n: 'El índice de Lerner mide el poder de mercado: precio menos coste marginal, entre el precio, igual a uno entre la elasticidad. En competencia perfecta la elasticidad es infinita, así que el margen es cero, p igual a MgC, y Lerner vale cero. Más alto, más poder.' }
      ] },
      Q('|ε| = 2 y MgC = 10. ¿Precio del monopolista e índice de Lerner?', 'p = 10·2/(2 − 1) = 20. L = (20 − 10)/20 = 0,5 = 1/2.', { x: true, rv: true })
    ] },
    { title: '4. Práctica 5 resuelta', scenes: [
      { k: 'calc', h: 'Ejercicio 1', given: 'p(q) = 40 − 2q · TC(q) = 2q² + q + 8', items: [
        { d: '1. TR y su máximo', t: 'TR = 40q − 2q² · MgR = 40 − 4q = 0 → **q = 10**', n: 'El ejercicio 1 de la Práctica 5. Uno: el ingreso total es 40 q menos 2 q al cuadrado; el marginal, 40 menos 4 q, vale cero en q igual a 10: ahí el ingreso es máximo.' },
        { d: '2. Monopolio: MgR = MgC', t: 'MgC = 4q + 1 → 40 − 4q = 4q + 1 → **qᵐ = 39/8 = 4,875**', n: 'Dos: el coste marginal es la derivada del coste total, 4 q más 1. Igualamos: 40 menos 4q igual a 4q más 1. 39 igual a 8q: q m igual a 4,875.' },
        { d: 'Precio en la demanda', t: 'pᵐ = 40 − 2·4,875 = **30,25**', n: 'El precio, en la demanda: 40 menos 2 por 4,875, 30,25.' },
        { d: '3. Beneficio', t: 'π = 30,25·4,875 − (2·4,875² + 4,875 + 8) ≈ 147,47 − 60,41 ≈ **87,1**', n: 'Tres: el beneficio, ingreso menos coste. 30,25 por 4,875 es 147,47; el coste, 60,41. Beneficio aproximado, 87,1.' }
      ], res: 'El monopolista **no** produce donde maximiza el ingreso (q = 10), sino el beneficio (q = 4,875)', outro: 'Fíjate: el monopolista no produce donde maximiza el ingreso, q igual a 10, sino donde maximiza el beneficio, 4,875.' },
      { k: 'calc', h: 'Ejercicio 2: monopolio frente a competencia', given: 'p(q) = 15 − (2/5)q · TC(q) = (7/40)q² + (15/2)q', items: [
        { d: 'Marginales', t: 'MgR = 15 − 0,8q · MgC = 0,35q + 7,5', n: 'El ejercicio 2. Los marginales: ingreso marginal 15 menos 0,8 q, con doble pendiente; coste marginal, derivando, 0,35 q más 7,5.' },
        { d: 'Monopolio', t: '15 − 0,8q = 0,35q + 7,5 → 1,15q = 7,5 → **qᵐ ≈ 6,52**, **pᵐ ≈ 12,39**', n: 'Monopolio: 15 menos 0,8 q igual a 0,35 q más 7,5. 1,15 q igual a 7,5: q m aproximadamente 6,52. Precio en la demanda, 12,39.' },
        { d: 'Competencia (p = MgC)', t: '15 − 0,4q = 0,35q + 7,5 → **qᶜ = 10**, **pᶜ = 11**', n: 'Competencia, precio igual a coste marginal: 15 menos 0,4 q igual a 0,35 q más 7,5. q c igual a 10 y precio 11.' },
        { d: 'Áreas', t: 'CS ≈ 8,51 · PS ≈ 24,45 · **DWL ≈ 4,54** (TS 37,5 frente a 32,96)', n: 'Las áreas, resueltas en tus apuntes: en monopolio, CS 8,51 y PS 24,45; la DWL, 4,54. El excedente total competitivo es 37,5, frente a 32,96 en monopolio.' },
        { d: 'Subvención para producir qᶜ = 10', t: 'MgR(10) = 15 − 8 = 7 · MgC(10) = 3,5 + 7,5 = 11 → **s = 11 − 7 = 4**', n: 'Y la subvención para que produzca 10. En q igual a 10, el ingreso marginal es 7 y el coste marginal 11. Hace falta s igual a 11 menos 7: 4 euros por unidad.' }
      ], res: 's = MgC(qᶜ) − MgR(qᶜ)' },
      { k: 'calc', h: 'Cómo se calculan las áreas del ejercicio 2', x: true, items: [
        { d: 'DWL (triángulo)', t: '½ · (10 − 6,52) · (12,39 − 9,78) ≈ ½ · 3,48 · 2,61 ≈ **4,54**', n: 'Por si te piden las áreas, cómo se sacan. La DWL es un triángulo: base, de 6,52 a 10, 3,48; altura, entre el precio de monopolio, 12,39, y el coste marginal en q m, 9,78: 2,61. La mitad del producto, 4,54.' },
        { d: 'CS (triángulo)', t: '½ · 6,52 · (15 − 12,39) ≈ **8,51**', n: 'El CS: un medio por 6,52 por 15 menos 12,39: 8,51.' },
        { d: 'TS competitivo', t: '½ · 10 · (15 − 7,5) = **37,5**', n: 'Y el TS competitivo: el triángulo entre la demanda y el coste marginal hasta 10: un medio por 10 por 7,5, 37,5. Restando la DWL, 32,96.' }
      ] },
      { k: 'formula', h: 'Corregir con una subvención', f: ['MgR', '=', 'MgC − s', '→', 's = MgC(qᶜ) − MgR(qᶜ)'], items: [
        { p: 2, t: 'Con la subvención, su coste marginal es MgC − s', n: 'La lógica general: con una subvención por unidad s, el coste marginal del monopolista pasa a ser MgC menos s, y elige q donde MgR igual a MgC menos s.' },
        { p: 4, t: 'Se busca s para que eso pase en qᶜ', tag: 'receta', n: 'Se busca s para que eso pase justo en q c: s igual al coste marginal en q c menos el ingreso marginal en q c.' }
      ] },
      Q('V/F: Con fallo de la competencia, maximizar beneficios implica sobreoferta.', '**Falso**: implica **suboferta** (qᵐ < qᶜ).', { rv: true }),
      Q('V/F: La DWL es la pérdida de bienestar causada por el fallo de la competencia.', '**Verdadero.**'),
      M('Frente al monopolio, la competencia perfecta tiene un precio … y una cantidad …', ['superior; inferior', 'inferior; superior', 'igual; superior', 'inferior; igual'], 1, '**(B)** precio inferior y cantidad superior.'),
      M('Un monopolista con demanda de pendiente negativa…', ['En la zona inelástica, bajar el precio aumenta el TR', 'En la zona elástica, bajar el precio reduce el TR', 'Maximiza el ingreso total cuando |ε| = 1', 'Produce en la zona inelástica'], 2, '**(C)**. En la zona inelástica, bajar el precio **reduce** el TR; en la elástica, lo **aumenta**.')
    ] },
    { title: 'Repaso', scenes: [
      { k: 'list', h: 'Receta del ejercicio de monopolio', num: true, items: [
        { t: 'TR = p(q)·q → MgR', n: 'La receta del ejercicio de monopolio de tus apuntes. Uno: ingreso total, precio por cantidad, y derivas el ingreso marginal.' },
        { t: 'MgR = MgC → qᵐ', n: 'Dos: igualas a coste marginal y sacas q m.' },
        { t: 'pᵐ en la **demanda**', n: 'Tres: el precio, en la demanda.' },
        { t: 'Compara con p = MgC → qᶜ', n: 'Cuatro: compara con competencia, precio igual a coste marginal.' },
        { t: 'DWL = triángulo entre qᵐ y qᶜ', n: 'Y cinco: la DWL, el triángulo entre q m y q c.' }
      ] },
      { k: 'recap', core: 'Monopolio', items: [
        { t: 'MgR < p: MgR = a − 2bq', n: 'Recapitulamos. El ingreso marginal va por debajo del precio, con doble pendiente.' },
        { t: 'MgR = MgC; precio en la demanda', n: 'Cantidad donde MgR igual a MgC; precio en la demanda.' },
        { t: 'Suboferta y DWL', n: 'Suboferta y pérdida irrecuperable.' },
        { t: 'Nunca en la zona inelástica', n: 'Nunca produce en la zona inelástica.' },
        { t: 'Lerner = 1/|ε|; s = MgC(qᶜ) − MgR(qᶜ)', n: 'Lerner igual a uno entre la elasticidad, y la subvención correctora. En la próxima clase, el monopolio natural.' }
      ] }
    ] }
  ]
});
}
