{
const { Q, M } = A.LX;
const curve = (f, a, b, k = 60) => Array.from({ length: k + 1 }, (_, i) => { const x = a + (b - a) * i / k; return [x, f(x)]; });
A.lesson('sp', 2, {
  short: 'Teoría del consumidor',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Sector Público · Tema 2', h: 'Revisión de la teoría del consumidor', sub: 'Ser lo más feliz posible con el dinero que tienes', meta: 'Restricción presupuestaria · utilidad y MgU · curvas de indiferencia · MgRS · demanda · elasticidad · Práctica 2',
        intro: 'Segunda clase: repaso de la teoría del consumidor. El consumidor quiere ser lo más feliz posible, eso es la utilidad, con el dinero que tiene, eso es el presupuesto. Todo el tema consiste en juntar esas dos piezas.' },
      { k: 'idea', label: 'Por qué repasar esto', text: 'Las mismas herramientas (MgRS, demanda, elasticidad, suma de demandas) vuelven en los temas de eficiencia, monopolio y bienes públicos.', x: true,
        n: 'Por qué repasamos esto en una asignatura de sector público: porque estas herramientas, la tasa marginal de sustitución, la demanda, la elasticidad y la suma de demandas, vuelven una y otra vez en los temas de eficiencia, de monopolio y de bienes públicos.' }
    ] },
    { title: '1. Restricción presupuestaria', scenes: [
      { k: 'formula', h: 'Lo que puedes pagar', f: ['pₓ·x', '+', 'pᵧ·y', '≤', 'I'], items: [
        { p: [0, 2], t: 'Gasto en cada bien', d: 'precio × cantidad', n: 'Dos bienes, x e y, con precios p x y p y, y una renta I. Lo que gastas en cada bien es precio por cantidad.' },
        { p: 4, t: 'Renta', d: 'lo que tienes', n: 'Y no puedes gastar más que tu renta.' },
        { p: 3, t: '≤ → conjunto presupuestario; = → línea presupuestaria', d: 'la frontera: gastas todo', tag: 'clave', n: 'Con el signo menor o igual tienes el conjunto presupuestario: todo lo que puedes pagar. Con el igual tienes la línea presupuestaria, la frontera, donde gastas todo.' }
      ] },
      { k: 'graph', h: 'La línea presupuestaria', ax: { x: [0, 10], y: [0, 10], xl: 'x', yl: 'y', xt: [[8, 'I/pₓ']], yt: [[4, 'I/pᵧ']] },
        items: [
          { g: [{ area: [[0, 0], [8, 0], [0, 4]], op: 0.15, c: 'tc', lab: 'puedes pagar', at: [1.6, 1.3] }, { ln: [[0, 4], [8, 0]], c: 'tc', w: 3, lab: 'pₓx + pᵧ y = I', at: [3.2, 3.6], dx: 0, dy: 0 }], t: 'Cortes: **I/pₓ** e **I/pᵧ**. Debajo, el conjunto presupuestario.', n: 'Gráficamente. Si gastas todo en x compras I entre p x; si gastas todo en y, I entre p y. Uniendo los dos puntos tienes la línea presupuestaria, y por debajo, el conjunto presupuestario.', x: true },
          { g: [{ ar: [[2, 3], [4, 2]], c: 'red' }, { tx: 'pendiente −pₓ/pᵧ', at: [4.6, 2.5], sm: true }], t: 'Pendiente = **−pₓ/pᵧ**: el precio relativo.', n: 'La pendiente de la línea es menos p x entre p y: el precio relativo. Cada unidad más de x te cuesta p x entre p y unidades de y.' }
        ] },
      { k: 'key', term: 'Precio relativo', def: 'El precio de un bien medido en unidades del otro. **Coste de oportunidad** de una unidad más de x = **pₓ/pᵧ** unidades de y.', items: [],
        intro: 'Dos conceptos que salen de aquí. El precio relativo es el precio de un bien medido en unidades del otro. Y el coste de oportunidad de una unidad más de x son p x entre p y unidades de y: lo que dejas de comprar del otro bien.' },
      { k: 'calc', h: 'Práctica 2 · pregunta 1', given: 'pₓ = 10 · pᵧ = 20. ¿Cuántas x obtengo renunciando a 1 y?', items: [
        { d: 'Renuncio a 1 y', t: 'libero **20 €**', n: 'La pregunta 1 de la Práctica 2. p x igual a 10, p y igual a 20. Cuántas x obtengo renunciando a una y. Al renunciar a una y libero 20 euros.' },
        { d: 'Con 20 € compro x', t: '20 / 10 = **2**', n: 'Con 20 euros compro 20 entre 10: dos unidades de x.' }
      ], res: 'Respuesta **(C) 2**' }
    ] },
    { title: '2. Utilidad y utilidad marginal', scenes: [
      { k: 'key', term: 'Función de utilidad u(x, y)', def: 'Da números **ordinales** para ordenar cestas: solo importa cuál es mayor, no cuánto.',
        intro: 'Segunda pieza: las preferencias, que se resumen en la función de utilidad.',
        items: [
          { t: '"Esta cesta vale 40 y esa 20" **no** significa que te guste el doble', n: 'Los números son ordinales: solo importa cuál es mayor. Decir que una cesta vale 40 y otra 20 no significa que te guste el doble.' },
          { t: 'Suele ser **creciente** (∂u/∂x > 0) y **cóncava** (∂²u/∂x² < 0)', n: 'Suele ser creciente, más es mejor, y cóncava.' }
        ] },
      { k: 'formula', h: 'Utilidad marginal', f: ['MgUₓ', '=', '$\\frac{\\partial u}{\\partial x}$'], items: [
        { p: 0, t: 'Satisfacción extra por una unidad más', n: 'La utilidad marginal es la satisfacción extra por consumir una unidad más.' },
        { p: 2, t: 'Derivada parcial respecto a x', d: 'la y se trata como constante', n: 'Se calcula con la derivada parcial respecto a x, tratando y como una constante.' }
      ], outro: 'Si la utilidad es cóncava, la utilidad marginal es decreciente: la primera pizza cuando tienes hambre te encanta, la cuarta ya no tanto.' },
      { k: 'calc', h: 'Práctica 2 · pregunta 2', given: 'u(x, y) = √x · y^0,5. ¿MgUₓ?', items: [
        { d: 'Reescribe la raíz', t: '√x = x^0,5', n: 'La pregunta 2 de la Práctica 2. u igual a raíz de x por y elevado a 0,5. Cuál es la utilidad marginal de x. Primero reescribe la raíz como x elevado a 0,5.' },
        { d: 'Deriva x^0,5 (regla de la potencia)', t: '0,5 · x^(0,5 − 1) = 0,5·x^(−0,5)', n: 'Derivas con la regla de la potencia: bajas el exponente y le restas uno. Queda 0,5 por x elevado a menos 0,5.' },
        { d: 'La y queda como constante', t: '· y^0,5', n: 'Y la y queda multiplicando como constante.' }
      ], res: '**(A) MgUₓ = 0,5·x^(−1/2)·y^0,5**' },
      { k: 'idea', label: 'Tutorial: regla de la potencia', text: 'd/dx (xⁿ) = n·xⁿ⁻¹. Ejemplos: x² → 2x; x^0,5 → 0,5·x^(−0,5); 3x → 3. Las otras variables, como si fueran números.', x: true,
        n: 'Un mini tutorial por si lo necesitas: la derivada de x elevado a n es n por x elevado a n menos uno. x al cuadrado da 2x; x a la 0,5 da 0,5 por x a la menos 0,5; 3x da 3. En una derivada parcial, las otras variables se tratan como números.' }
    ] },
    { title: '3. Curvas de indiferencia y MgRS', scenes: [
      { k: 'key', term: 'Curva de indiferencia', def: 'Une todas las cestas con **la misma utilidad**: u(x, y) = ū.', items: [
        { t: 'Preferencias "normales" (**well-behaved**): **monótonas** (más es mejor) y **convexas** (prefieres mezclas a extremos)', n: 'Una curva de indiferencia une todas las cestas con la misma utilidad. Con preferencias normales, en inglés well-behaved, son monótonas, más es mejor, y convexas, prefieres mezclas a extremos.' },
        { t: 'Bienes "malos" (contaminación, tabaco): las curvas cambian de forma', n: 'Con bienes malos, como la contaminación o el tabaco, las curvas cambian de forma.' }
      ] },
      { k: 'graph', h: 'Curvas de indiferencia', ax: { x: [0, 10], y: [0, 10], xl: 'x', yl: 'y' },
        items: [
          { g: [{ ln: curve(x => 8 / x, 0.9, 9.5), c: 'tc', w: 3, lab: 'ū₁' }], t: 'Convexa: **pendiente negativa** que se va aplanando.', n: 'Así se ve una curva de indiferencia: pendiente negativa y convexa, se va aplanando.' },
          { g: [{ ln: curve(x => 16 / x, 1.8, 9.5), c: 'green', w: 3, lab: 'ū₂ > ū₁' }], t: 'Más arriba y a la derecha = **más utilidad**.', n: 'Las curvas más alejadas del origen dan más utilidad, porque más es mejor.' },
          { g: [{ pt: [2, 4], c: 'red' }, { pt: [8, 1], c: 'red' }, { ln: [[2, 4.0], [2, 2.2], [3.5, 2.2]], c: 'red', dash: true }, { tx: 'aquí das mucha y', at: [2.2, 2.6], sm: true }, { ln: [[8, 1], [8, 0.6], [9, 0.6]], c: 'red', dash: true }, { tx: 'aquí poca', at: [6.6, 0.3], sm: true }], t: 'Con mucha y y poca x, das mucha y por una x; con mucha x, poca.', n: 'Fíjate en la forma: donde tienes mucha y y poca x, estás dispuesto a dar mucha y por una x más. Donde ya tienes mucha x, das poca. Esa es la MgRS que baja.', x: true }
        ] },
      { k: 'formula', h: 'Tasa marginal de sustitución', f: ['MgRSₓ,ᵧ', '=', '$\\frac{\\Delta y}{\\Delta x}$', '=', '$-\\frac{MgU_x}{MgU_y}$'], items: [
        { p: 0, t: 'Cuántas y entregas por una x más', d: 'sin cambiar tu utilidad', n: 'La tasa marginal de sustitución: cuántas unidades de y entregas a cambio de una unidad más de x, sin cambiar tu utilidad.' },
        { p: 2, t: 'Es la **pendiente** de la curva de indiferencia', n: 'Es la pendiente de la curva de indiferencia.' },
        { p: 4, t: 'Cociente de utilidades marginales', d: 'con signo menos', n: 'Y se calcula como menos el cociente de utilidades marginales.' }
      ], outro: 'Con utilidad cóncava, el valor absoluto de la MgRS disminuye al tener más x: cuanta más x tienes, menos y estás dispuesto a dar por otra unidad.' },
      { k: 'table', h: 'Precio relativo frente a MgRS', cols: ['', 'Precio relativo', 'MgRS'], items: [
        { c: ['Qué mide', 'Equivalencia **para el mercado**', 'Equivalencia **para el consumidor**'], n: 'No confundas precio relativo y MgRS. El precio relativo mide la equivalencia entre bienes para el mercado; la MgRS, para el consumidor.' },
        { c: ['Forma', 'Pendiente de una **recta**', 'Pendiente de una **curva**'], n: 'El precio relativo es la pendiente de una recta; la MgRS, la de una curva.' },
        { c: ['¿Cambia?', 'Constante', 'Varía a lo largo de la curva'], n: 'Por eso el precio relativo es constante y la MgRS varía a lo largo de la curva.' }
      ] }
    ] },
    { title: '4. El problema del consumidor', scenes: [
      { k: 'formula', h: 'Maximizar utilidad con lo que puedes pagar', f: ['max U(x, y)', 's.a.', 'pₓx + pᵧ y ≤ I'], items: [
        { p: 0, t: 'Objetivo: la máxima utilidad', n: 'El problema del consumidor: buscar la cesta que maximiza su utilidad,' },
        { p: 2, t: 'Restricción: el presupuesto', n: 'sujeto a lo que puede pagar.' }
      ], outro: 'La solución da las funciones de demanda: cuánto x y cuánto y compra según los precios y la renta.' },
      { k: 'graph', h: 'El óptimo: tangencia', ax: { x: [0, 10], y: [0, 10], xl: 'x', yl: 'y' },
        items: [
          { g: [{ ln: [[0, 8], [8, 0]], c: 'ink', w: 2, lab: 'línea presupuestaria', at: [0.4, 7.6] }], t: 'Lo que puedes pagar.', n: 'Ponemos la línea presupuestaria.' },
          { g: [{ ln: curve(x => 9 / x, 1.2, 9.5), c: 'red', dash: true, lab: 'corta: puedes mejorar', at: [1.6, 3.2], dx: -4, dy: 30 }], t: 'Si la curva **corta** la línea, aún puedes subir de curva.', n: 'Una curva que corta la línea no es el óptimo: moviéndote por la línea puedes alcanzar curvas más altas.', x: true },
          { g: [{ ln: curve(x => 16 / x, 2, 9.5), c: 'green', w: 3, lab: 'tangente', at: [8.4, 1.9], dy: -14 }, { pt: [4, 4], guide: true, c: 'green', lab: 'óptimo' }], t: 'Óptimo: **tangencia**, |MgRS| = pₓ/pᵧ.', n: 'El óptimo está donde la curva de indiferencia toca, es tangente, a la línea presupuestaria. Ahí el valor absoluto de la MgRS es igual al precio relativo: lo que tú valoras x en términos de y coincide con lo que te cobra el mercado.' }
        ] },
      { k: 'idea', label: 'Demanda de mercado', text: 'Suma **horizontal** de las demandas individuales: a cada precio, sumas cantidades.', src: 'Tus apuntes · Tema 2',
        n: 'Y la demanda de mercado es la suma horizontal de las demandas individuales: a cada precio, sumas las cantidades. Guárdalo, porque en bienes públicos veremos la suma vertical, que es justo lo contrario.' }
    ] },
    { title: '5. Elasticidad', scenes: [
      { k: 'formula', h: 'Elasticidad-precio de la demanda', f: ['ε', '=', '$\\frac{\\%\\Delta q}{\\%\\Delta p}$', '=', '$\\frac{\\Delta q}{\\Delta p}\\cdot\\frac{p}{q}$'], items: [
        { p: 0, t: 'Cuánto reacciona la cantidad ante el precio, en %', d: 'si el precio sube un 1 %, ceteris paribus', n: 'La elasticidad mide cuánto reacciona una variable ante otra, en porcentaje. La elasticidad-precio de la demanda: el porcentaje que cambia la cantidad si el precio sube un uno por ciento, ceteris paribus.' },
        { p: 2, t: 'Cociente de variaciones porcentuales', n: 'Es el cociente de variaciones porcentuales,' },
        { p: 4, t: 'Pendiente × p/q', d: 'con Δp → 0: ∂q/∂p · p/q', n: 'que se puede escribir como la pendiente, delta q entre delta p, por p entre q. Si el cambio es muy pequeño, con derivadas.' }
      ], outro: 'Hay otras: la elasticidad cruzada y la elasticidad renta.' },
      { k: 'graph', h: 'La elasticidad cambia a lo largo de una demanda lineal', ax: { x: [0, 10], y: [0, 10], xl: 'q', yl: 'p' },
        items: [
          { g: [{ ln: [[0, 9], [9, 0]], c: 'tc', w: 3, lab: 'D', at: [8.6, 0.6] }], t: 'Pendiente fija, pero **p/q cambia**: la elasticidad no es constante.', n: '¿Es constante la elasticidad en una demanda lineal? No. La pendiente es fija, pero p entre q cambia a lo largo de la recta.' },
          { g: [{ pt: [4.5, 4.5], c: 'ink', guide: true, lab: '|ε| = 1' }], t: 'Punto medio: **|ε| = 1** (unitaria).', n: 'En el punto medio, la elasticidad vale uno en valor absoluto: elasticidad unitaria.' },
          { g: [{ tx: 'elástica |ε| > 1', at: [2.4, 7.6] }, { tx: 'inelástica |ε| < 1', at: [6.2, 2.4] }], t: 'Arriba: p/q grande → **elástica**. Abajo: **inelástica**.', n: 'Por encima del punto medio, p entre q es grande y la demanda es elástica. Por debajo es inelástica. Esto será clave en el tema de monopolio.' }
        ] },
      { k: 'cards', h: 'Casos extremos y tipos de bienes', cols: 2, items: [
        { t: 'Demanda horizontal', d: 'Perfectamente **elástica**: |ε| = ∞', c: 'def', n: 'Casos extremos. Demanda horizontal: perfectamente elástica, elasticidad infinita.' },
        { t: 'Demanda vertical', d: 'Perfectamente **inelástica**: ε = 0', c: 'def', n: 'Demanda vertical: perfectamente inelástica, elasticidad cero.' },
        { t: 'Primera necesidad', d: '→ inelásticos', n: 'Los bienes de primera necesidad son inelásticos.' },
        { t: 'Lujo', d: '→ elásticos', n: 'Los de lujo, elásticos.' }
      ] },
      { k: 'calc', h: 'Práctica 2 · ejercicio 1: manzanas', given: 'p: de 1 € a 1,5 € · q: de 10 kg a 9 kg', items: [
        { d: 'Variación % de la cantidad', t: 'Δq/q = −1/10 = **−0,1**', n: 'El ejercicio 1 de la Práctica 2. Las manzanas pasan de 1 euro a 1,5, y la familia compra de 10 kilos a 9. La cantidad cambia menos uno sobre diez: menos 0,1.' },
        { d: 'Variación % del precio', t: 'Δp/p = 0,5/1 = **0,5**', n: 'El precio cambia 0,5 sobre 1: 0,5.' },
        { d: 'Cociente', t: 'ε = −0,1 / 0,5 = **−0,2**', n: 'Dividiendo: menos 0,2.' }
      ], res: 'Si el precio sube un 1 %, las compras caen un 0,2 % → **inelástica**', outro: 'Si el precio sube un uno por ciento, las compras caen un 0,2 por ciento. Demanda inelástica, lógico en un bien básico como las manzanas.' }
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      Q('¿Qué diferencia hay entre el precio relativo y la MgRS?', 'Precio relativo: equivalencia para el mercado, pendiente de una recta, constante. MgRS: equivalencia para el consumidor, pendiente de la curva de indiferencia, varía.', { rv: true }),
      M('En una demanda lineal, la elasticidad…', ['Es constante porque la pendiente es fija', 'Vale 1 en valor absoluto en el punto medio', 'Es mayor abajo que arriba', 'Siempre es infinita'], 1, 'p/q cambia a lo largo de la recta: |ε| = 1 en el punto medio; arriba elástica, abajo inelástica.'),
      Q('pₓ = 4, pᵧ = 2. ¿Cuál es el coste de oportunidad de una unidad de x?', 'pₓ/pᵧ = 4/2 = 2 unidades de y.', { x: true, rv: true }),
      { k: 'recap', core: 'Consumidor', items: [
        { t: 'Presupuesto: pₓx + pᵧ y ≤ I; pendiente −pₓ/pᵧ', n: 'Recapitulamos. Presupuesto, con pendiente igual al precio relativo.' },
        { t: 'Utilidad ordinal; MgU decreciente', n: 'Utilidad ordinal, con utilidad marginal decreciente.' },
        { t: 'MgRS = −MgUₓ/MgU_y: pendiente de la curva de indiferencia', n: 'La MgRS es la pendiente de la curva de indiferencia.' },
        { t: 'Óptimo: tangencia, |MgRS| = pₓ/pᵧ', n: 'El óptimo, en la tangencia.' },
        { t: 'Elasticidad: |ε| = 1 en el punto medio', n: 'Y la elasticidad, unitaria en el punto medio de una demanda lineal. En la próxima clase, el productor.' }
      ] }
    ] }
  ]
});
}
