{
const { Q, M } = A.LX;
const curve = (f, a, b, k = 60) => Array.from({ length: k + 1 }, (_, i) => { const x = a + (b - a) * i / k; return [x, f(x)]; });
const AC = q => 2 + 20 / q, qa = (10 + Math.sqrt(20)) / 2;
A.lesson('sp', 9, {
  short: 'Monopolio natural',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Sector Público · Tema 9', h: 'Monopolio natural', sub: 'Cuando una sola empresa es lo más barato… y aun así hay que regularla', meta: 'Definición · economías de escala y subaditividad · dilema de la regulación · p = MgC, p = AC, tarifa en dos partes · soluciones reales · price cap',
        intro: 'Novena clase: el monopolio natural. Es un caso especial, porque aquí el monopolio no es un abuso: es lo más eficiente en costes. El problema es que, sin control, cobrará precio de monopolio.' },
      { k: 'key', term: 'Monopolio natural', def: 'Mercado donde **una sola empresa produce más barato** que varias repartiéndose la producción.', items: [
        { t: 'Aquí el monopolio no es un "abuso": es lo más eficiente en costes', n: 'Un monopolio natural es un mercado donde una sola empresa produce más barato que varias repartiéndose la producción.' },
        { t: 'Analogía: dos redes de tuberías de agua paralelas en la misma calle serían absurdas', n: 'La analogía de tus apuntes: tener dos redes de tuberías de agua paralelas en la misma calle sería absurdo. Una sola red abastece a todos con un coste medio menor.' },
        { t: '(Lectura opcional: cap. 11 de Viscusi, Vernon y Harrington, 2005)', n: 'Como lectura opcional, el capítulo 11 de Viscusi, Vernon y Harrington, de 2005.' }
      ] }
    ] },
    { title: '1. Ejemplos y anatomía', scenes: [
      { k: 'idea', label: 'Industrias "de utilidad pública"', text: 'Agua del grifo, electricidad, gas, telecomunicaciones y transporte. Factor común: **inversiones enormes en red**. Ese coste fijo gigante hace que el AFC caiga mucho al producir más y, con un AVC bastante constante, el **AC baja de forma continua**.',
        n: 'Los ejemplos son las industrias de utilidad pública: agua del grifo, electricidad, gas, telecomunicaciones y transporte. Su factor común: inversiones enormes en red. Ese coste fijo gigante hace que el coste fijo medio caiga mucho al producir más y, con un coste variable medio bastante constante, el coste medio baja de forma continua.' },
      { k: 'cards', h: 'Por qué existen', cols: 3, items: [
        { t: 'Economías de escala', d: 'El AC baja al aumentar la producción (rendimientos crecientes a escala)', c: 'def', n: 'Por qué existen. Economías de escala: el coste medio baja al aumentar la producción, rendimientos crecientes a escala.' },
        { t: 'Costes subaditivos', d: 'Producir todo en una empresa cuesta menos que repartirlo entre varias con la misma tecnología', c: 'def', n: 'Función de costes subaditiva: producir toda la cantidad en una empresa cuesta menos que repartirla entre varias con la misma tecnología.' },
        { t: 'Economías de alcance', d: 'Una sola empresa produce todas las combinaciones de productos más barato que varias especializadas', c: 'def', n: 'Y economías de alcance: una sola empresa produce todas las combinaciones de productos más barato que varias especializadas.' }
      ] },
      { k: 'graph', h: 'AC siempre decreciente: monopolio natural permanente', ax: { x: [0, 12], y: [0, 12], xl: 'q', yl: '€' },
        items: [
          { g: [{ ln: curve(AC, 1.9, 12), c: 'tc', w: 3, lab: 'AC', at: [12, AC(12)], dx: -24, dy: -10 }], t: 'El AC **baja siempre** (gran coste fijo).', n: 'Gráficamente. Con un gran coste fijo, el coste medio baja siempre.' },
          { g: [{ ln: [[0, 2], [12, 2]], c: 'red', w: 2.5, lab: 'MgC', at: [12, 2], dx: -36, dy: -8 }], t: 'El **MgC está siempre por debajo del AC**.', n: 'Si el coste medio baja siempre, el coste marginal está siempre por debajo del medio: monopolio natural permanente. Recuerda la analogía de las notas: si el marginal está por debajo de la media, la media baja.' }
        ] },
      { k: 'key', term: 'Subaditividad: la definición correcta', def: '**TC(q) < Σ TC(qₙ)** con q = q₁ + q₂ + … + q_N', items: [
        { t: 'Puede haber monopolio natural **aunque haya deseconomías de escala**: si el AC baja hasta q′ y luego sube, entre q′ y q* una sola empresa sigue siendo más barata (**temporal**)', n: 'Ojo, porque la definición correcta no son las economías de escala sino la subaditividad: el coste de producir todo en una empresa es menor que la suma de costes repartiendo la producción. Puede haber monopolio natural aunque haya deseconomías de escala: si el coste medio baja hasta q prima y luego sube, entre q prima y q asterisco una sola empresa sigue siendo más barata que dos. Es el monopolio natural temporal.' },
        { t: '**Monoproducto**: las economías de escala son **suficientes pero no necesarias**', n: 'En una industria monoproducto, las economías de escala son suficientes pero no necesarias para el monopolio natural.' },
        { t: '**Multiproducto**: **ni necesarias ni suficientes** (pueden anularse por deseconomías de alcance)', n: 'En una industria multiproducto, no son ni necesarias ni suficientes: pueden quedar anuladas por deseconomías de alcance. Por eso la definición correcta es que la función de costes es subaditiva.' }
      ] }
    ] },
    { title: '2. El dilema de la regulación', scenes: [
      { k: 'idea', label: 'Lo que quiere la sociedad', text: 'El coste bajo de **una sola empresa** sin la **ineficiencia del monopolio**.',
        n: 'La sociedad quiere el coste bajo de una sola empresa, sin la ineficiencia del monopolio. Y aquí está el dilema.' },
      { k: 'graph', h: 'El dilema en un gráfico (números ilustrativos)', ax: { x: [0, 12], y: [0, 12], xl: 'q', yl: '€' }, x: true,
        items: [
          { g: [{ ln: [[0, 12], [12, 0]], c: 'ink', w: 2.5, lab: 'Demanda', at: [0.6, 11.4], dx: 10, dy: 0 }, { ln: curve(AC, 1.9, 12), c: 'tc', w: 3, lab: 'AC', at: [12, AC(12)], dx: -24, dy: -10 }, { ln: [[0, 2], [12, 2]], c: 'red', w: 2.5, lab: 'MgC', at: [12, 2], dx: -36, dy: -8 }], t: 'Demanda, AC decreciente y MgC constante.', n: 'Un gráfico con números inventados para verlo: demanda, coste medio decreciente y coste marginal constante.' },
          { g: [{ pt: [5, 7], c: 'violet', guide: true, lab: 'libre: pᵐ alto, qᵐ bajo' }], t: '**Libre**: fija pᵐ y produce poco (qᵐ): ineficiente.', n: 'Si se deja libre, fija el precio de monopolio y produce poco: ineficiente.' },
          { g: [{ pt: [10, 2], c: 'red', guide: true, lab: 'p = MgC', dx: -64, dy: 18 }, { area: [[0, 2], [10, 2], [10, 4], [0, 4]], c: 'red', op: 0.25, lab: 'pérdidas', at: [3, 3] }], t: '**p = MgC**: como MgC < AC, **pierde dinero**.', n: 'Si se le obliga a cobrar el precio eficiente, p igual a MgC, como el coste marginal está por debajo del medio, el precio no cubre el coste medio: pierde dinero y es insostenible. Esas son las pérdidas, el rectángulo rojo.' },
          { g: [{ pt: [qa, 12 - qa], c: 'green', guide: true, lab: 'p = AC: π = 0', dx: 10, dy: -8 }], t: '**p = AC**: cubre costes (segundo mejor).', n: 'Y la opción intermedia, p igual al coste medio: cubre costes, pero produce algo menos que lo eficiente.' }
        ] },
      { k: 'list', h: 'Las tres salidas malas', items: [
        { t: 'Dejarlo libre', d: 'fija pᵐ y produce poco (qᵐ): **ineficiente**', n: 'Resumiendo el dilema de tus apuntes. Si se deja libre, precio de monopolio e ineficiencia.' },
        { t: 'Que entren más empresas', d: 'el AC sube y se **desperdician recursos**', n: 'Si entran más empresas, el coste medio sube y se desperdician recursos.' },
        { t: 'Obligar a p = MgC', d: 'como MgC < AC, **pierde dinero**: insostenible', n: 'Y si se le obliga a cobrar p igual a MgC, pierde dinero.' }
      ] }
    ] },
    { title: '3. Políticas alternativas', scenes: [
      { k: 'list', h: 'Tres familias de políticas', num: true, items: [
        { t: 'No hacer nada', d: 'si el poder de mercado es "aceptable"', n: 'Las políticas alternativas. Una: no hacer nada, si el poder de mercado es aceptable.' },
        { t: 'Precios "ideales"', d: '(suponiendo que la empresa busca el bienestar total): p = MgC (lineal); p = AC (lineal, **segundo mejor**); tarifa en dos partes (no lineal)', n: 'Dos: precios ideales, suponiendo que la empresa busca el bienestar total. Precio igual a coste marginal, lineal; precio igual a coste medio, lineal y segundo mejor; o tarifa en dos partes, no lineal.' },
        { t: 'Soluciones reales', d: 'regulación o empresa pública', n: 'Tres: soluciones reales, regulación o empresa pública.' }
      ] },
      { k: 'table', h: 'Los tres precios "ideales"', cols: ['Política', 'Cómo funciona', 'Pegas'], items: [
        { c: ['**p = MgC + subvención**', 'Precio eficiente; el Estado cubre las pérdidas', 'La empresa pierde incentivos a controlar costes; el Estado no conoce bien sus costes; quien no usa el servicio lo paga con impuestos'], n: 'Los tres precios ideales. Precio igual a coste marginal más subvención: precio eficiente, y el Estado cubre las pérdidas. Pegas: la empresa pierde incentivos a controlar costes, el Estado no conoce bien sus costes, y quien no usa el servicio lo paga con impuestos.' },
        { c: ['**p = AC** (segundo mejor)', 'TR = TC, así que π = 0', 'Queda algo de DWL porque p > MgC'], n: 'Precio igual a coste medio, el segundo mejor: el ingreso iguala al coste, beneficio cero. Pega: queda algo de DWL, porque el precio supera al coste marginal.' },
        { c: ['**Tarifa en dos partes**', 'Precio por unidad = MgC + cuota fija que cubre la pérdida K (K/N por consumidor si no discrimina)', 'Si la cuota supera el CS de alguien, lo expulsa; incentivo a "una compra para todos"; si discrimina, segmentar es difícil y puede ser ilegal'], n: 'Tarifa en dos partes: precio por unidad igual al coste marginal, más una cuota fija que cubre la pérdida K; si no discrimina, K entre N por consumidor. Pegas: si la cuota supera el excedente de alguien, lo expulsa; hay incentivo a una compra para todos; y si discrimina, segmentar es difícil y puede ser ilegal.' }
      ], outro: 'La tarifa en dos partes es más eficiente que el precio igual al coste medio. Ejemplo cotidiano: la factura de la luz, con término fijo de potencia y precio por kilovatio hora.' },
      { k: 'formula', h: 'Por qué p = AC da beneficio cero', f: ['p = AC', '⟺', 'π = pq − TC = 0', '⟺', 'p = TC/q'], items: [
        { p: 2, t: 'Si el precio es el coste medio, el ingreso iguala al coste', n: 'Por qué precio igual a coste medio da beneficio cero: el beneficio es p por q menos el coste total; si p es el coste total entre q, el ingreso es exactamente el coste. Beneficio cero, que aquí significa sin beneficios extra.' }
      ] },
      { k: 'calc', h: 'Tutorial: la tarifa en dos partes con números', x: true, given: 'Pérdida a cubrir K = 20 € · N = 10 consumidores · MgC = 2 €', items: [
        { d: 'Precio por unidad', t: '**2 €** (= MgC): eficiente', n: 'Un tutorial con números inventados. Si la pérdida a cubrir es 20 euros, hay 10 consumidores y el coste marginal es 2: el precio por unidad es 2 euros, el eficiente.' },
        { d: 'Cuota fija', t: 'K/N = 20/10 = **2 €** por consumidor', n: 'Y la cuota fija, 20 entre 10: 2 euros por consumidor.' },
        { d: 'Riesgo', t: 'Quien valora el servicio en menos de 2 € de excedente **sale**', n: 'El riesgo: quien saque menos de 2 euros de excedente del servicio, se va.' }
      ] }
    ] },
    { title: '4. Soluciones reales', scenes: [
      { k: 'idea', label: 'Por qué no se usan los precios ideales', text: 'Los gestores casi nunca aplican precios "ideales": **buscan beneficios**, y el Estado **no conoce bien el coste real**.',
        n: 'En la realidad, los gestores casi nunca aplican precios ideales: buscan beneficios, y el Estado no conoce bien el coste real. Así que se usan otras soluciones.' },
      { k: 'table', h: 'Instrumentos reales', cols: ['Instrumento', 'Qué es', 'Ventaja', 'Desventaja'], items: [
        { c: ['**Tasa de rendimiento**', 'Precio que cubre costes + rendimiento "razonable" sobre el capital', 'Estabilidad financiera y continuidad', 'Pocos incentivos a bajar costes; puede incentivar **sobreinversión**'], n: 'Regulación de la tasa de rendimiento: un precio que cubre costes más un rendimiento razonable sobre el capital. Ventaja: estabilidad financiera y continuidad del servicio. Desventaja: pocos incentivos a bajar costes, y puede incentivar la sobreinversión.' },
        { c: ['**Precio máximo** (price cap)', 'Tope de precio actualizado con la inflación', 'Incentiva **reducir costes** (se queda las mejoras)', 'Puede recortar mantenimiento, calidad e inversión'], n: 'Precio máximo, price cap: un tope de precio actualizado con la inflación. Ventaja: incentiva reducir costes, porque la empresa se queda las mejoras. Desventaja: puede recortar mantenimiento, calidad e inversión.' },
        { c: ['**Picos de carga**', 'Más caro en horas punta, más barato en valle', 'Reparte la demanda y aprovecha la capacidad', 'Perjudica a quien no puede cambiar de horario'], n: 'Tarificación de picos de carga: más caro en horas punta y más barato en valle. Reparte la demanda y aprovecha la capacidad, pero perjudica a quien no puede cambiar de horario.' },
        { c: ['**Empresa pública**', 'El Estado es propietario y la gestiona', '—', '—'], n: 'Y la empresa pública: el Estado es propietario y la gestiona.' }
      ] },
      { k: 'formula', h: 'Price cap en peajes de autopistas', f: ['Δp', '≤', '(ΔI − ΔX)', '+', 'β·ΔQ'], items: [
        { p: 0, t: 'Subida anual del peaje por kilómetro', n: 'Una aplicación del precio máximo: los peajes de autopistas. La subida anual por kilómetro debe cumplir esta fórmula.' },
        { p: 2, t: 'ΔI = inflación prevista · ΔX = mejora prevista de productividad', n: 'Delta I es la inflación prevista; delta X, la mejora prevista de productividad.' },
        { p: 4, t: 'ΔQ = cambio % en la calidad (mantenimiento, accidentes) · β = coeficiente', n: 'Y delta Q es el cambio porcentual en la calidad, como mantenimiento o accidentes, multiplicado por un coeficiente beta.' }
      ] },
      Q('Inflación prevista 3 %, mejora de productividad 1 %, la calidad no cambia. ¿Cuánto puede subir el peaje como máximo?', 'Δp ≤ (3 − 1) + β·0 = 2 %.', { x: true, rv: true })
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      M('En una industria monoproducto, las economías de escala son para el monopolio natural…', ['Necesarias y suficientes', 'Suficientes pero no necesarias', 'Necesarias pero no suficientes', 'Ni necesarias ni suficientes'], 1, 'Monoproducto: **suficientes, no necesarias**. Multiproducto: ni necesarias ni suficientes. La definición correcta es la **subaditividad**.', { x: true }),
      Q('¿Por qué obligar a un monopolio natural a cobrar p = MgC lo lleva a pérdidas?', 'Porque en un monopolio natural el MgC está por debajo del AC: el precio no cubre el coste medio.', { rv: true }),
      Q('¿Qué incentivo malo tiene la regulación por tasa de rendimiento y cuál el price cap?', 'Tasa de rendimiento: pocos incentivos a bajar costes y sobreinversión. Price cap: recortar mantenimiento, calidad e inversión.', { rv: true }),
      { k: 'recap', core: 'Monopolio natural', items: [
        { t: 'Una sola empresa es más barata (redes)', n: 'Recapitulamos. Una sola empresa es más barata, típico de las redes.' },
        { t: 'Definición correcta: subaditividad', n: 'La definición correcta es la subaditividad.' },
        { t: 'p = MgC → pérdidas; p = AC → π = 0 (segundo mejor)', n: 'Precio igual a coste marginal da pérdidas; igual a coste medio, beneficio cero.' },
        { t: 'Tarifa en dos partes: MgC + cuota fija (luz)', n: 'La tarifa en dos partes, como la factura de la luz.' },
        { t: 'Real: tasa de rendimiento, price cap, picos, empresa pública', n: 'Y las soluciones reales, con el price cap de los peajes. En la próxima clase, los bienes públicos.' }
      ] }
    ] }
  ]
});
}
