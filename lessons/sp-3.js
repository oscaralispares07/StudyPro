{
const { Q, M } = A.LX;
const curve = (f, a, b, k = 60) => Array.from({ length: k + 1 }, (_, i) => { const x = a + (b - a) * i / k; return [x, f(x)]; });
const AVC = q => 2 + 0.15 * (q - 4) ** 2, AC = q => AVC(q) + 6 / q, MC = q => AVC(q) + 0.3 * q * (q - 4);
A.lesson('sp', 3, {
  short: 'Teoría del productor',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Sector Público · Tema 3', h: 'Revisión de la teoría del productor', sub: 'El "espejo" del consumidor: producir al menor coste', meta: 'Isocoste · MgP · rendimientos · isocuantas · MgRTS · costes · tabla de la Práctica 2',
        intro: 'Tercera clase: la teoría del productor. Es el espejo del consumidor. La empresa combina factores, trabajo L y capital K, para producir, y quiere hacerlo al menor coste posible.' },
      { k: 'table', h: 'El espejo: cada pieza tiene su gemela', cols: ['Consumidor', 'Productor'], items: [
        { c: ['Restricción presupuestaria', 'Línea isocoste'], n: 'Empezamos con la tabla que lo resume todo. La restricción presupuestaria del consumidor es la línea isocoste del productor.' },
        { c: ['Preferencias', 'Tecnologías'], n: 'Las preferencias son las tecnologías.' },
        { c: ['Función de utilidad', 'Función de producción'], n: 'La función de utilidad es la función de producción.' },
        { c: ['Utilidad marginal', 'Productividad marginal'], n: 'La utilidad marginal es la productividad marginal.' },
        { c: ['Curvas de indiferencia', 'Isocuantas'], n: 'Las curvas de indiferencia son las isocuantas.' },
        { c: ['MgRS', 'MgRTS'], n: 'Y la MgRS es la MgRTS. Si entendiste el tema 2, este tema es traducir.' }
      ] }
    ] },
    { title: '1. Isocoste y producción', scenes: [
      { k: 'formula', h: 'Línea isocoste', f: ['r·K', '+', 'w·L', '=', 'TC'], items: [
        { p: 0, t: 'r = precio del capital', n: 'La línea isocoste: todas las combinaciones de capital y trabajo que cuestan lo mismo. r es el precio del capital,' },
        { p: 2, t: 'w = salario', n: 'w es el salario,' },
        { p: 4, t: 'Coste total fijo a lo largo de la línea', d: 'su **pendiente** es el precio relativo de los factores', tag: 'clave', n: 'y TC el coste total. Su pendiente es el precio relativo de los factores.' }
      ] },
      { k: 'formula', h: 'Productividad marginal', f: ['$MgP_L$', '=', '$\\frac{\\partial y}{\\partial L}$'], items: [
        { p: 0, t: 'Producción extra por una unidad más de un factor', d: 'dejando los demás fijos', n: 'La función de producción, y igual a f de L y K, normalmente creciente y cóncava. La productividad marginal es la producción extra por añadir una unidad de un factor, dejando los demás fijos.' },
        { p: 2, t: 'Si la función es cóncava, la MgP **decrece**', d: 'ley de los rendimientos decrecientes', tag: 'ley', n: 'Si la función es cóncava, la MgP decrece: es la ley de los rendimientos decrecientes. El ejemplo de tus apuntes: una cocina con diez cocineros; el décimo aporta poco porque se estorban.' }
      ], outro: 'Ojo: en un proceso eficiente la MgP puede subir al principio, por la especialización, y luego bajar. La función es primero convexa y después cóncava. Lo veremos en la tabla de la práctica.' },
      { k: 'compare', h: 'No confundir', cols: ['Productividad marginal', 'Rendimientos de escala'], items: [
        { l: 'Qué cambia', c: ['**Un** factor; el resto fijo', '**Todos** los factores en la misma proporción'], n: 'Una confusión típica: productividad marginal frente a rendimientos de escala. En la productividad marginal cambia un factor y el resto queda fijo. En los rendimientos de escala cambian todos los factores en la misma proporción.' },
        { l: 'Pregunta', c: ['¿Cuánto aporta un trabajador más?', '¿Si duplico todo, la producción se duplica?'], n: 'La pregunta de la primera: cuánto aporta un trabajador más. La de la segunda: si duplico todo, se duplica la producción.' }
      ] }
    ] },
    { title: '2. Isocuantas y MgRTS', scenes: [
      { k: 'key', term: 'Isocuanta', def: 'Une las combinaciones de L y K que dan la **misma producción**: f(L, K) = ȳ. Es la "curva de indiferencia" del productor.', items: [
        { t: 'Curvas de indiferencia: números **ordinales** (la satisfacción no se mide)', n: 'Una isocuanta une las combinaciones de trabajo y capital que dan la misma producción. Es la curva de indiferencia del productor, con una diferencia clave: las curvas de indiferencia usan números ordinales, porque la satisfacción no se mide en unidades físicas,' },
        { t: 'Isocuantas: números **cardinales** (100 sillas son el doble que 50)', n: 'mientras que las isocuantas usan números cardinales: la producción sí se mide, y 100 sillas son el doble que 50.' },
        { t: 'Tecnologías "normales": **monótonas y convexas**', n: 'Las tecnologías normales son monótonas y convexas: mejor mezclar factores que usar solo uno.' }
      ] },
      { k: 'formula', h: 'Tasa marginal de sustitución técnica', f: ['$MgRTS_{L,K}$', '=', '$\\frac{\\Delta K}{\\Delta L}$', '=', '$-\\frac{MgP_L}{MgP_K}$'], items: [
        { p: 0, t: 'Cuánto K puedes quitar si añades una unidad de L', d: 'manteniendo la producción', n: 'La tasa marginal de sustitución técnica: cuánto capital puedes quitar si añades una unidad de trabajo, manteniendo la producción.' },
        { p: 2, t: 'Pendiente de la isocuanta', d: 'su valor absoluto decrece al aumentar L', n: 'Es la pendiente de la isocuanta, y su valor absoluto decrece al aumentar el trabajo.' },
        { p: 4, t: 'Cociente de productividades marginales', n: 'Se calcula como menos el cociente de productividades marginales.' }
      ] },
      { k: 'graph', h: 'El problema del productor', ax: { x: [0, 10], y: [0, 10], xl: 'L', yl: 'K' },
        items: [
          { g: [{ ln: [[0, 8], [8, 0]], c: 'ink', lab: 'isocoste', at: [0.4, 7.6] }], t: 'Lo que cuesta TC.', n: 'El problema del productor: maximizar la producción sujeto a que el coste no pase de TC. Ponemos la isocoste.' },
          { g: [{ ln: curve(L => 16 / L, 2, 9.5), c: 'tc', w: 3, lab: 'isocuanta ȳ', at: [8.2, 1.95], dy: -14 }, { pt: [4, 4], guide: true, lab: 'óptimo' }], t: 'Óptimo: la isocuanta es **tangente** a la isocoste.', n: 'El óptimo está donde la isocuanta es tangente a la isocoste. Igual que el consumidor, con otros nombres.' }
        ] }
    ] },
    { title: '3. Los costes', scenes: [
      { k: 'table', h: 'Todas las medidas de coste', cols: ['Medida', 'Fórmula', 'Idea'], items: [
        { c: ['Coste fijo FC', 'No depende de y', 'Alquiler, máquinas'], n: 'Ahora los costes, que caen seguro en el examen. Coste fijo: no depende de la producción. Alquiler, máquinas.' },
        { c: ['Coste variable VC(y)', 'Depende de y', 'Materias primas, envíos'], n: 'Coste variable: depende de la producción. Materias primas, envíos.' },
        { c: ['Coste total TC', 'FC + VC(y)', ''], n: 'Coste total: fijo más variable.' },
        { c: ['Fijo medio AFC', 'FC / y', 'Siempre baja al subir y'], n: 'Coste fijo medio: el fijo entre la producción. Siempre baja al subir y.' },
        { c: ['Variable medio AVC', 'VC(y) / y', 'Baja y luego sube'], n: 'Coste variable medio: baja y luego sube.' },
        { c: ['Total medio AC', 'TC / y = AFC + AVC', 'Forma de **U**'], n: 'Coste total medio: coste total entre y, que es el fijo medio más el variable medio. Tiene forma de U.' },
        { c: ['Marginal MgC', '∂TC/∂y = ∂VC/∂y', 'El FC no afecta al marginal'], n: 'Y coste marginal: la derivada del coste total, que es la misma que la del variable, porque el fijo no afecta al marginal.' }
      ] },
      { k: 'graph', h: 'Las curvas de coste medio y marginal', ax: { x: [0, 10], y: [0, 10], xl: 'y', yl: '€' }, x: true,
        items: [
          { g: [{ ln: curve(AVC, 0.5, 9.5), c: 'blue', w: 3, lab: 'AVC', at: [9.5, AVC(9.5)] }], t: 'El **AVC** baja y luego sube.', n: 'Un gráfico ilustrativo, con números inventados para que se vea la forma. El coste variable medio baja y luego sube.' },
          { g: [{ ln: curve(AC, 0.9, 9.5), c: 'tc', w: 3, lab: 'AC', at: [9.5, AC(9.5)], dy: -12 }, { ar: [[2, AVC(2)], [2, AC(2)]], c: 'mute', lab: 'AFC', dx: 6 }], t: 'El **AC** en U; la distancia AC − AVC es el **AFC**, que se estrecha.', n: 'El coste total medio está por encima, con forma de U. La distancia vertical entre los dos es el coste fijo medio, y se estrecha al subir la producción, porque el fijo se reparte entre más unidades.' },
          { g: [{ ln: curve(MC, 0.6, 7), c: 'red', w: 3, lab: 'MgC', at: [7, MC(7)], dx: -40, dy: 0 }, { pt: [4, 2], c: 'red', lab: 'mín AVC', dx: -18, dy: 22 }, { pt: [4.85, AC(4.85)], c: 'red', lab: 'mín AC', dx: 10, dy: 14 }], t: 'El **MgC corta al AVC y al AC en sus mínimos**.', n: 'Y el coste marginal corta al AVC y al AC justo en sus mínimos. Esta es la frase clave del tema.' }
        ] },
      { k: 'idea', label: 'La analogía de las notas', text: 'Si tu siguiente examen (marginal) es **peor** que tu media, la media **baja**; si es **mejor**, la media **sube**. La media es mínima justo cuando la marginal la iguala.', src: 'Tus apuntes · Tema 3',
        n: 'La analogía de tus apuntes para entenderlo: si tu siguiente examen, el marginal, es peor que tu media, la media baja. Si es mejor, la media sube. Por eso la media es mínima justo cuando la marginal la iguala.' },
      { k: 'cards', h: 'Claves para el examen', cols: 2, items: [
        { t: 'TC − VC = FC', d: 'AC − AVC = AFC (se estrecha al subir y)', n: 'Claves para el examen. La distancia vertical entre el coste total y el variable es el fijo; entre el AC y el AVC, el AFC.' },
        { t: 'La U del AC', d: 'Baja porque el AFC se reparte; sube porque crece el AVC', n: 'La U del AC: al principio baja porque el coste fijo se reparte entre más unidades; luego sube porque crece el AVC.' },
        { t: 'MgC corta AVC y AC en sus mínimos', c: 'hi', n: 'El marginal corta a los dos medios en sus mínimos.' },
        { t: 'MgC = w / MgP', d: 'MgP sube → AVC y MgC bajan; MgP baja → suben', c: 'hi', n: 'Y el coste marginal es el salario entre la productividad marginal: cuando la MgP sube, el AVC y el MgC bajan; cuando la MgP baja, suben.' }
      ] }
    ] },
    { title: '4. Práctica 2 · ejercicio 2: la tabla de costes', scenes: [
      { k: 'example', label: 'Datos', given: 'Cada trabajador cuesta **100 €/día**; coste fijo **200 €**', items: [
        { t: 'MgP = Δy/ΔL', d: 'producción extra por trabajador', n: 'El ejercicio 2 de la Práctica 2. Cada trabajador cuesta 100 euros al día y el coste fijo es 200. Las fórmulas: la MgP es el cambio de producción entre el cambio de trabajadores.' },
        { t: 'VC = 100·L · TC = FC + VC', n: 'El coste variable es 100 por L, y el total, fijo más variable.' },
        { t: 'AVC = VC/y · AFC = FC/y · AC = TC/y', n: 'Los medios, cada coste entre la producción.' },
        { t: 'MgC = ΔTC/Δy = 100/MgP', n: 'Y el marginal, el cambio del coste total entre el cambio de producción, que es 100 entre la MgP.' }
      ] },
      { k: 'table', h: 'La tabla completa', cols: ['L', 'y', 'MgP', 'VC', 'TC', 'AVC', 'AFC', 'AC', 'MgC'], items: [
        { c: ['0', '0', '–', '0', '200', '–', '–', '–', '–'], n: 'La tabla. Con cero trabajadores: producción cero, coste total 200, que es el fijo.' },
        { c: ['1', '20', '20', '100', '300', '5', '10', '15', '5'], n: 'Un trabajador: 20 unidades. MgP 20. Coste variable 100, total 300. AVC 100 entre 20, 5. AFC 200 entre 20, 10. AC 15. MgC 100 entre 20, 5.' },
        { c: ['2', '50', '30', '200', '400', '4', '4', '8', '3,3'], n: 'Dos trabajadores: 50 unidades, MgP 30. AVC 4, AFC 4, AC 8, MgC 3,3.' },
        { c: ['3', '90', '**40**', '300', '500', '3,3', '2,2', '5,5', '**2,5**'], n: 'Tres: 90 unidades, MgP 40, la máxima. AVC 3,3, AFC 2,2, AC 5,5, y MgC 2,5, el mínimo.' },
        { c: ['4', '120', '30', '400', '600', '3,3', '1,7', '5', '3,3'], n: 'Cuatro: 120 unidades, MgP 30. AVC 3,3, AFC 1,7, AC 5, MgC 3,3.' },
        { c: ['5', '140', '20', '500', '700', '3,6', '1,4', '5', '5'], n: 'Cinco: 140, MgP 20. AVC 3,6, AFC 1,4, AC 5, MgC 5. Fíjate: aquí el MgC iguala al AC, en su mínimo.' },
        { c: ['6', '150', '10', '600', '800', '4', '1,3', '5,3', '10'], n: 'Seis: 150, MgP 10. AC 5,3, MgC 10.' },
        { c: ['7', '155', '5', '700', '900', '4,5', '1,2', '5,8', '20'], n: 'Y siete: 155, MgP 5, MgC 20. El FC es 200 en todas las filas.' }
      ] },
      { k: 'bars', h: 'Leer la tabla: MgP y MgC son espejos', max: 40, items: [
        { l: 'L=1', v: 20, lab: 'MgP 20 · MgC 5' },
        { l: 'L=2', v: 30, lab: 'MgP 30 · MgC 3,3' },
        { l: 'L=3', v: 40, lab: 'MgP 40 · MgC 2,5', hi: true, n: 'Leamos la tabla. La MgP sube hasta el tercer trabajador y el MgC es mínimo justo ahí, donde la MgP es máxima.' },
        { l: 'L=4', v: 30, lab: 'MgP 30 · MgC 3,3' },
        { l: 'L=5', v: 20, lab: 'MgP 20 · MgC 5' },
        { l: 'L=6', v: 10, lab: 'MgP 10 · MgC 10' },
        { l: 'L=7', v: 5, lab: 'MgP 5 · MgC 20', n: 'Cuando la MgP cae, el MgC se dispara: con el séptimo trabajador, MgP 5 y MgC 20. Mientras la MgP sube, el AVC baja; cuando la MgP baja, el AVC sube.' }
      ] },
      { k: 'calc', h: 'Cómo se calcula una fila (L = 2)', x: true, items: [
        { d: 'MgP', t: '50 − 20 = **30**', n: 'Para que lo puedas reproducir, una fila paso a paso, la de dos trabajadores. MgP: 50 menos 20, 30.' },
        { d: 'VC y TC', t: '100·2 = **200** · 200 + 200 = **400**', n: 'Coste variable 200; total 400.' },
        { d: 'Medios', t: 'AVC = 200/50 = **4** · AFC = 200/50 = **4** · AC = 400/50 = **8**', n: 'AVC 200 entre 50, 4. AFC 200 entre 50, 4. AC 400 entre 50, 8.' },
        { d: 'MgC', t: '(400 − 300)/(50 − 20) = 100/30 = **3,3**', n: 'Y MgC: el coste sube 100 y la producción 30; 100 entre 30, 3,3. Igual que 100 entre la MgP.' }
      ] }
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      Q('¿Por qué las isocuantas usan números cardinales y las curvas de indiferencia ordinales?', 'La producción se mide en unidades físicas (100 sillas = el doble que 50); la satisfacción no.', { rv: true }),
      M('El coste marginal corta al coste medio…', ['En su máximo', 'En su mínimo', 'Nunca', 'Solo si el FC es cero'], 1, 'El MgC corta al AVC y al AC en sus **mínimos** (analogía de la media de notas).'),
      Q('Si la productividad marginal sube, ¿qué pasa con el coste marginal?', 'Baja, porque MgC = w / MgP.', { rv: true }),
      { k: 'recap', core: 'Productor', items: [
        { t: 'Isocoste rK + wL = TC; pendiente = precio relativo de factores', n: 'Recapitulamos. La isocoste, con pendiente igual al precio relativo de los factores.' },
        { t: 'MgP decreciente: rendimientos decrecientes', n: 'La MgP decreciente: rendimientos decrecientes.' },
        { t: 'Isocuantas cardinales; MgRTS = $-MgP_L/MgP_K$', n: 'Isocuantas cardinales y la MgRTS.' },
        { t: 'AC en U; MgC corta AVC y AC en sus mínimos', n: 'El AC en U, cortado por el MgC en su mínimo.' },
        { t: 'MgC = w/MgP', n: 'Y el MgC igual al salario entre la MgP. En la próxima clase, la eficiencia del mercado: Pareto y los teoremas del bienestar.' }
      ] }
    ] }
  ]
});
}
