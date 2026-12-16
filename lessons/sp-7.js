{
const { Q, M } = A.LX;
const curve = (f, a, b, k = 60) => Array.from({ length: k + 1 }, (_, i) => { const x = a + (b - a) * i / k; return [x, f(x)]; });
A.lesson('sp', 7, {
  short: 'Eficiencia y equidad',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Sector Público · Tema 7', h: 'Eficiencia y equidad', sub: 'Repartir mejor casi siempre cuesta algo de tamaño del pastel', meta: 'U.P.F. · utilitarismo, ponderado y Rawls · regla del pulgar · pobreza · Lorenz y Gini · Práctica 4',
        intro: 'Séptima clase. Tus apuntes avisan de que este tema no estaba en tus apuntes guía: sale de la Lecture 7 y de la Práctica 4. Como una desigualdad extrema puede ser eficiente de Pareto, el reparto también importa. Este tema trata del dilema entre eficiencia y equidad: para repartir mejor, casi siempre se pierde algo de tamaño del pastel.' },
      { k: 'list', h: 'Las dos preguntas del dilema', num: true, items: [
        { t: '¿Cuál es el compromiso?', d: 'Para reducir la desigualdad, ¿cuánta eficiencia hay que sacrificar? → **U.P.F.**', n: 'Dos preguntas. Una: cuál es el compromiso. Para reducir la desigualdad, cuánta eficiencia hay que sacrificar. Se responde con la U.P.F.' },
        { t: '¿Cómo valora la sociedad ese compromiso?', d: '¿Pesa más bajar la desigualdad o perder eficiencia? → **función social de bienestar**', n: 'Dos: cómo valora la sociedad ese compromiso. Se responde con la función social de bienestar y sus curvas.' }
      ], outro: 'Los economistas analizan estas elecciones sociales porque las mejoras de Pareto son raras, casi toda política tiene ganadores y perdedores, y porque la demanda de redistribución es persistente.' }
    ] },
    { title: '1. El compromiso en la U.P.F.', scenes: [
      { k: 'graph', h: 'Redistribuir tiene coste', ax: { x: [0, 10], y: [0, 10], xl: 'uᴬ', yl: 'uᴮ' },
        items: [
          { g: [{ ln: curve(x => Math.sqrt(Math.max(0, 81 - x * x)), 0, 9, 80), c: 'tc', w: 3, lab: 'U.P.F.', at: [7.2, 5.4] }], t: 'La **U.P.F.**: máxima utilidad de uno para cada nivel del otro.', n: 'Partimos de la U.P.F., la frontera de posibilidades de utilidad.' },
          { g: [{ pt: [8.6, 2.65], c: 'red', lab: 'A muy rico', dx: -70, dy: -10 }, { pt: [6.36, 6.36], c: 'green', lab: 'más centrada' }], t: 'Moverse hacia el **centro** aumenta la equidad.', n: 'Moverse hacia una asignación más centrada, más igualitaria, aumenta la equidad.', x: true },
          { g: [{ ln: [[8.6, 2.65], [7.2, 3.9], [5.6, 4.9]], c: 'red', dash: true, arrow: true }, { pt: [5.6, 4.9], c: 'red', lab: 'se pierde algo', dx: -30, dy: 24 }], t: 'Si las transferencias son **costosas**, al acercarse al centro el bienestar total cae.', n: 'Hay compromiso cuando, al acercarse al centro, el bienestar total cae, porque las transferencias son costosas: impuestos que desincentivan, burocracia. La analogía de tus apuntes: pasar agua de un cubo a otro con una regadera que gotea; algo se pierde por el camino.' }
        ] }
    ] },
    { title: '2. Función social de bienestar', scenes: [
      { k: 'key', term: 'Función social de bienestar', def: '**W = W(uᴬ, uᴮ)**, creciente en ambas. Asigna un nivel de bienestar social a cada combinación de utilidades.', items: [
        { t: 'Las **curvas sociales de indiferencia** unen combinaciones con el mismo bienestar social', n: 'La función social de bienestar asigna un nivel de bienestar social a cada combinación de utilidades, y es creciente en ambas. Las curvas sociales de indiferencia unen combinaciones de utilidades con el mismo bienestar social.' },
        { t: 'Resumen cuánto le preocupa a la sociedad la desigualdad frente a la eficiencia', n: 'Sirven para resumir cuánto le preocupa a la sociedad la desigualdad frente a la eficiencia.' }
      ] },
      { k: 'table', h: 'Tres enfoques', cols: ['Enfoque', 'Función', 'Idea', 'Curvas sociales'], items: [
        { c: ['**Utilitarismo** (Bentham)', 'W = uᴬ + uᴮ', 'Maximizar la suma; todos pesan igual', 'Rectas con pendiente −1'], n: 'Tres enfoques. Utilitarismo, de Bentham: W igual a u A más u B. Maximizar la suma; todos pesan igual. Sus curvas sociales son rectas con pendiente menos uno.' },
        { c: ['**Utilitarismo ponderado**', 'W = α·uᴬ + β·uᴮ', 'Más peso a quien está peor', 'Convexas'], n: 'Utilitarismo ponderado: W igual a alfa por u A más beta por u B. Más peso a quien está peor. Curvas convexas.' },
        { c: ['**Rawlsianismo** (Rawls)', 'W = min{uᴬ, uᴮ}', 'Solo cuenta el más desfavorecido', 'En **ángulo recto** (L)'], n: 'Y rawlsianismo, de Rawls: W igual al mínimo de las dos utilidades. Solo cuenta el más desfavorecido. Curvas en ángulo recto, en forma de L.' }
      ] },
      { k: 'graph', h: 'Las tres formas de curva social de indiferencia', ax: { x: [0, 10], y: [0, 10], xl: 'uᴬ', yl: 'uᴮ' },
        items: [
          { g: [{ ln: [[1, 9], [9, 1]], c: 'blue', w: 3, lab: 'utilitarista', at: [6, 4], dx: 8, dy: -8 }], t: 'Utilitarista: **recta** de pendiente −1.', n: 'Así se ven. La utilitarista es una recta de pendiente menos uno: una unidad de utilidad del pobre se cambia por una del rico, sin más.' },
          { g: [{ ln: curve(x => 12 / x, 1.4, 9), c: 'violet', w: 3, lab: 'ponderada', at: [9, 1.33], dx: -60, dy: 18 }], t: 'Ponderada: **convexa**.', n: 'La ponderada es convexa: el peso de cada persona baja cuanto mejor está.' },
          { g: [{ ln: [[3, 9.5], [3, 3], [9.5, 3]], c: 'red', w: 3, lab: 'rawlsiana', at: [3, 9.5], dx: 8, dy: 4 }], t: 'Rawlsiana: **ángulo recto**.', n: 'Y la rawlsiana tiene ángulo recto: desde la esquina, mejorar solo al que ya está mejor no suma nada.' }
        ] },
      { k: 'cards', h: 'Lo que cae en el test', cols: 3, items: [
        { t: 'Utilitarismo', d: 'Trata a todos **por igual** (cada utilidad pesa 1). Crítica: a la sociedad no le da igual quitar al pobre para dar al rico la misma cantidad; solo lo aceptaría si el rico gana mucho más.', n: 'Lo que cae en el test. El utilitarismo trata a todos por igual: cada utilidad pesa uno. La crítica: a la sociedad no le da igual quitar al pobre para dar al rico la misma cantidad; solo lo aceptaría si el rico gana mucho más.' },
        { t: 'Ponderado', d: 'El peso de cada persona **baja cuanto mejor está**.', n: 'En el ponderado, el peso de cada persona baja cuanto mejor está.' },
        { t: 'Rawls', d: 'Solo sube W si mejora el más desfavorecido. Aversión a la desigualdad **extrema**. **No** trata a todos por igual.', c: 'hi', n: 'Y en Rawls, el bienestar social solo sube si mejora el más desfavorecido. Es el grado extremo de aversión a la desigualdad, y no trata a todos por igual: se centra en el peor situado.' }
      ] },
      { k: 'table', h: 'Elegir la asignación óptima: como un consumidor', cols: ['Paso', 'Elección individual', 'Elección social'], items: [
        { c: ['1. Oportunidades', 'Restricción presupuestaria', 'U.P.F.'], n: 'Elegir la asignación óptima funciona como en el consumidor. Uno, el conjunto de oportunidades: la restricción presupuestaria allí, la U.P.F. aquí.' },
        { c: ['2. Preferencias', 'Curva de indiferencia individual', 'Curva social de indiferencia'], n: 'Dos, las preferencias: la curva social de indiferencia.' },
        { c: ['3. Asignación preferida', 'Tangencia curva–restricción', 'Tangencia curva social–U.P.F.'], n: 'Tres, la asignación preferida: la tangencia entre la curva social y la U.P.F. Ahí, el beneficio marginal relativo de pasar utilidad de uno a otro iguala su coste marginal relativo.' }
      ] }
    ] },
    { title: '3. En la práctica', scenes: [
      { k: 'flow', h: 'La regla del pulgar', vert: true, items: [
        { s: '1', t: 'Medir la eficiencia', d: 'Cambio en el **excedente** de cada grupo, antes y después', n: 'Los gobiernos no resuelven ecuaciones, pero siguen esta lógica. Uno: calcular medidas de eficiencia para cada grupo antes y después de la política: el cambio en el excedente de cada grupo.' },
        { s: '2', t: '¿Mejora de Pareto?', d: 'Si sí → **aplicarla**', n: 'Dos: si es mejora de Pareto, aplicarla.' },
        { s: '3', t: 'Si no, medir la equidad', d: 'Medidas de **pobreza y desigualdad**, antes y después', n: 'Tres: si no, calcular también medidas de equidad, de pobreza y desigualdad, antes y después.' },
        { s: '4', t: 'Regla del pulgar', d: 'Suben ambas → aplicar · bajan ambas → no · una sube y otra baja → **ponderar** a cada grupo y calcular el cambio total de bienestar', n: 'Cuatro, la regla del pulgar: si suben eficiencia y equidad, aplicarla; si bajan ambas, no. Si una sube y la otra baja, ponderar a cada grupo según las preferencias sociales y calcular el cambio total de bienestar.' }
      ] },
      { k: 'cards', h: 'Medir la pobreza', cols: 2, items: [
        { t: 'Índice de pobreza', d: 'Fracción de la población con ingresos **por debajo del umbral** (en España, Encuesta de Condiciones de Vida del INE)', c: 'def', n: 'Para medir la pobreza: el índice de pobreza, la fracción de la población con ingresos por debajo del umbral. En España, la Encuesta de Condiciones de Vida del INE.' },
        { t: 'Brecha de pobreza', d: 'Renta total que habría que repartir entre los pobres para que **todos llegaran al umbral**', c: 'def', n: 'Y la brecha de pobreza: la renta total que habría que repartir entre los pobres para que todos llegaran al umbral.' }
      ] }
    ] },
    { title: '4. Lorenz y Gini', scenes: [
      { k: 'key', term: 'Curva de Lorenz (1905)', def: 'Horizontal: % acumulado de **población** (de más pobre a más rica). Vertical: % acumulado de **renta**. Relaciona **población y riqueza/renta**.', items: [
        { t: 'La diagonal de 45° = **igualdad perfecta**', n: 'Para medir la desigualdad, la curva de Lorenz, de 1905. En el eje horizontal, el porcentaje acumulado de población ordenada de más pobre a más rica; en el vertical, el porcentaje acumulado de renta. La diagonal de 45 grados es la igualdad perfecta.' },
        { t: 'Cuanto más se curva hacia abajo, **más desigualdad**', n: 'Cuanto más se curva hacia abajo, más desigualdad.' },
        { t: '**Coeficiente de concentración**: renta de los más ricos frente a la de los más pobres', n: 'Otra medida, más simple, es el coeficiente de concentración: renta de los más ricos frente a la de los más pobres.' }
      ] },
      { k: 'graph', h: 'Lorenz y las áreas A y B', ax: { x: [0, 1], y: [0, 1], xl: '% población', yl: '% renta', xt: [0.25, 0.5, 0.75, 1], yt: [0.1, 0.3, 0.6, 1] },
        items: [
          { g: [{ ln: [[0, 0], [1, 1]], c: 'ink', dash: true, lab: 'igualdad', at: [0.62, 0.62], dx: -60, dy: -6 }], t: 'Diagonal: igualdad perfecta.', n: 'Lo dibujamos con los datos del ejercicio 1 de la Práctica 4. La diagonal es la igualdad perfecta.' },
          { g: [{ ln: [[0, 0], [0.25, 0.1], [0.5, 0.3], [0.75, 0.6], [1, 1]], c: 'tc', w: 3, lab: 'Lorenz', at: [0.75, 0.6], dx: 10, dy: 14 }, { pt: [0.25, 0.1], c: 'tc' }, { pt: [0.5, 0.3], c: 'tc' }, { pt: [0.75, 0.6], c: 'tc' }], t: 'Lorenz: (0,25; 0,10), (0,5; 0,30), (0,75; 0,60), (1; 1).', n: 'La curva de Lorenz pasa por los puntos acumulados: el 25 por ciento más pobre tiene el 10 por ciento de la renta; el 50, el 30; el 75, el 60; y el cien por cien, todo.' },
          { g: [{ area: [[0, 0], [0.25, 0.1], [0.5, 0.3], [0.75, 0.6], [1, 1]], c: 'red', op: 0.25, lab: 'A', at: [0.42, 0.33] }], t: '**A**: entre la diagonal y Lorenz.', n: 'A es el área entre la diagonal y la curva de Lorenz.' },
          { g: [{ area: [[0, 0], [0.25, 0.1], [0.5, 0.3], [0.75, 0.6], [1, 1], [1, 0]], c: 'blue', op: 0.18, lab: 'B', at: [0.72, 0.2] }], t: '**B**: bajo la curva. A + B = 0,5.', n: 'Y B es el área bajo la curva. Juntas, A más B, forman medio cuadrado de lado uno: 0,5.' }
        ] },
      { k: 'formula', h: 'Coeficiente de Gini (1912)', f: ['Gini', '=', '$\\frac{A}{A+B}$', '=', '$\\frac{0{,}5 - B}{0{,}5}$'], items: [
        { p: 0, t: '0 = igualdad total · 1 = desigualdad total', d: 'un Gini **mayor** = **más** desigualdad', tag: 'clave', n: 'El coeficiente de Gini, de 1912, resume la curva en un número. Cero es igualdad total y uno, desigualdad total. Un Gini mayor significa más desigualdad.' },
        { p: 2, t: 'A sobre el área total bajo la diagonal', n: 'Es A entre A más B.' },
        { p: 4, t: 'Como A + B = 0,5 → solo hace falta B', d: 'B = suma de **trapecios**: ancho × (altura inicial + final) / 2', n: 'Y como A más B es 0,5, solo hace falta calcular B. Para eso divides la curva en trapecios: cada tramo aporta su ancho por la altura inicial más la final, entre dos.' }
      ] },
      { k: 'idea', label: 'Tutorial: el área de un trapecio', text: 'Un trapecio "tumbado" bajo la curva: base = ancho del tramo; las dos alturas = valores de Lorenz al principio y al final. Área = ancho × media de las alturas.', x: true,
        n: 'Un tutorial por si no te acuerdas: cada tramo bajo la curva es un trapecio con los lados verticales. La base es el ancho del tramo, por ejemplo 0,25, y las dos alturas son los valores de la curva al principio y al final. El área es el ancho por la media de las dos alturas.' },
      { k: 'calc', h: 'Práctica 4 · ejercicio 1 (cuartiles)', given: 'Cuartiles: 10 %, 20 %, 30 %, 40 % de la renta → Lorenz (0;0), (0,25;0,10), (0,5;0,30), (0,75;0,60), (1;1)', items: [
        { d: 'Tramo 1', t: '0,25 · (0 + 0,1)/2 = 0,0125', n: 'El ejercicio 1 de la Práctica 4. Cuatro trapecios de ancho 0,25. El primero: alturas 0 y 0,1, media 0,05, por 0,25.' },
        { d: 'Tramo 2', t: '0,25 · (0,1 + 0,3)/2 = 0,05', n: 'El segundo: alturas 0,1 y 0,3, media 0,2.' },
        { d: 'Tramo 3', t: '0,25 · (0,3 + 0,6)/2 = 0,1125', n: 'El tercero: 0,3 y 0,6, media 0,45.' },
        { d: 'Tramo 4', t: '0,25 · (0,6 + 1)/2 = 0,2', n: 'El cuarto: 0,6 y 1, media 0,8.' },
        { d: 'B (suma)', t: '**0,375**', n: 'Sumando, B igual a 0,375.' },
        { d: 'Gini', t: '(0,5 − 0,375)/0,5 = **0,25**', n: 'Y el Gini: 0,5 menos 0,375, entre 0,5. Da 0,25.' }
      ], res: 'Gini = **0,25**' },
      { k: 'calc', h: 'Práctica 4 · ejercicio 2', given: '100 personas: el 60 % gana 20.000 € y el 40 % gana 70.000 €', items: [
        { d: 'Renta total', t: '60·20.000 + 40·70.000 = **4.000.000 €**', n: 'El ejercicio 2. Cien personas: el 60 por ciento gana 20.000 euros y el 40 por ciento, 70.000. La renta total es 60 por 20.000 más 40 por 70.000: 4 millones.' },
        { d: '% de renta del 60 % más pobre', t: '1.200.000 / 4.000.000 = **30 %**', n: 'El 60 por ciento más pobre tiene 1,2 millones, el 30 por ciento de la renta.' },
        { d: 'Lorenz', t: '(0; 0), (0,6; 0,3), (1; 1)', n: 'Así que la curva de Lorenz pasa por cero cero, 0,6 y 0,3, y uno uno.' },
        { d: 'B', t: '(0,6·0,3)/2 + 0,4·(0,3 + 1)/2 = 0,09 + 0,26 = **0,35**', n: 'B: el primer tramo es un triángulo, 0,6 por 0,3 entre dos, 0,09. El segundo, un trapecio de ancho 0,4 con alturas 0,3 y 1: 0,26. Total, 0,35.' },
        { d: 'Gini', t: '(0,5 − 0,35)/0,5 = **0,30**', n: 'Gini: 0,5 menos 0,35, entre 0,5: 0,30.' }
      ], res: 'Gini = **0,30**' },
      { k: 'idea', label: 'Regla 80/20', text: 'La mayoría de cosas no se reparten por igual: por ejemplo, el 80 % de la riqueza mundial está en manos del 20 % de la población.', src: 'Tus apuntes · Tema 7',
        n: 'Y la regla 80 20 de tus apuntes: la mayoría de cosas no se reparten por igual; por ejemplo, el 80 por ciento de la riqueza mundial está en manos del 20 por ciento de la población.' }
    ] },
    { title: '5. Práctica 4 · teoría', scenes: [
      Q('V/F: Una función de bienestar utilitaria trata a todos por igual.', '**Verdadero**: la utilidad de cada uno pesa 1.', { rv: true, nq: 'Práctica 4, verdadero o falso. Una función de bienestar utilitaria trata a todos por igual.' }),
      Q('V/F: Gini de A = 0,6 y de B = 0,4: B es más desigual.', '**Falso**: un Gini mayor indica más desigualdad, así que **A** es más desigual.', { rv: true }),
      M('La curva de Lorenz relaciona…', ['Población y riqueza (renta)', 'Precio y cantidad', 'Utilidad de A y de B', 'Renta y consumo'], 0, '**(A)** % acumulado de población y % acumulado de renta.'),
      M('¿Qué NO es verdad de la función rawlsiana?', ['Sus curvas tienen ángulo recto', 'Muestra aversión extrema a la desigualdad', 'Trata a todos por igual', 'Se centra en el peor situado'], 2, '**(C)**: solo mira al menos favorecido. Lo demás sí es cierto.')
    ] },
    { title: 'Repaso', scenes: [
      Q('Calcula el Gini si el 50 % más pobre tiene el 20 % de la renta.', 'Lorenz (0;0), (0,5;0,2), (1;1). B = 0,5·0,2/2 + 0,5·(0,2+1)/2 = 0,05 + 0,3 = 0,35. Gini = (0,5 − 0,35)/0,5 = 0,30.', { x: true, rv: true }),
      { k: 'recap', core: 'Equidad', items: [
        { t: 'U.P.F.: redistribuir cuesta (regadera que gotea)', n: 'Recapitulamos. En la U.P.F., redistribuir cuesta: la regadera que gotea.' },
        { t: 'Utilitarismo (recta), ponderado (convexa), Rawls (L)', n: 'Las tres funciones sociales y sus curvas.' },
        { t: 'Regla del pulgar: eficiencia y equidad', n: 'La regla del pulgar.' },
        { t: 'Índice y brecha de pobreza', n: 'El índice y la brecha de pobreza.' },
        { t: 'Gini = (0,5 − B)/0,5; mayor = más desigual', n: 'Y el Gini, con trapecios: mayor significa más desigualdad. En la próxima clase, el fallo de la competencia: el monopolio.' }
      ] }
    ] }
  ]
});
}
