{
const { Q, M } = A.LX;
A.lesson('esta', 6, {
  short: 'Variables aleatorias',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Estadística I · Tema 6', h: 'Variables aleatòries', sub: 'La versión «de probabilidad» de una variable estadística', meta: 'Función de cuantía · función de distribución · densidad · esperanza y varianza · transformación lineal',
        intro: 'Sexta clase: las variables aleatorias. Vas a ver que es lo mismo que los temas 2 y 3, pero con probabilidades teóricas en lugar de frecuencias observadas.' },
      { k: 'table', h: 'El mismo esquema que ya conoces', cols: ['Muestra (Temas 2-3)', 'Variable aleatoria (Temas 6-7)'], items: [
        { c: ['Frecuencia relativa fᵢ', 'Probabilidad **P(x)**'], n: 'En una frase: una variable aleatoria es la versión de probabilidad de una variable estadística. Donde antes había una frecuencia relativa, ahora hay una probabilidad.' },
        { c: ['Frecuencia acumulada Fᵢ', 'Función de distribución **F(x)**'], n: 'Donde había frecuencia acumulada, ahora la función de distribución.' },
        { c: ['Media muestral X̄', 'Esperanza **E(X) = μ**'], n: 'La media muestral pasa a ser la esperanza, mu.' },
        { c: ['Varianza S²', 'Varianza **V(X) = σ²**'], n: 'Y la varianza muestral, la varianza sigma cuadrado.' }
      ], foot: '**Discreta**: un número finito de valores en un intervalo (dado, nº de quejas) · **Contínua**: infinitos valores (duración, ingresos).', outro: 'Una variable aleatoria toma valores al azar: antes de observarla no sabes qué valor tomará, pero sí qué valores puede tomar y con qué probabilidad. Puede ser discreta, como la puntuación de un dado o el número de quejas hoy, o continua, como la duración de una consulta.' }
    ] },
    { title: '1. Variable discreta', scenes: [
      { k: 'cards', h: 'Las dos funciones de una discreta', cols: 2, items: [
        { t: 'Funció de quantia P(x)', d: 'P(x) = Pr(X = x) (*pmf*). P(x) ≥ 0 y **ΣP(x) = 1**. Se dibuja con barras.', c: 'def', n: 'Una discreta se describe con dos funciones. La función de cuantía, P de x: la probabilidad de cada valor. Ninguna es negativa y todas suman uno. Se dibuja con barras.' },
        { t: 'Funció de distribució F(x)', d: 'F(x) = Pr(X ≤ x) (*cdf*): P acumulada. Su gráfica es una **escalera**. Mediana: el primer x con F ≥ 0,5.', c: 'def', n: 'Y la función de distribución, F de x: la probabilidad de que X valga x o menos, sumando de forma acumulada. Su gráfica es una escalera, y sirve para los cuantiles: la mediana es el primer x con F mayor o igual que 0,5.' }
      ] },
      { k: 'formula', h: 'Esperanza y varianza', f: ['μ = Σ xᵢ·P(xᵢ)', '·', 'σ² = Σ xᵢ²·P(xᵢ) − μ²'], cols: 2, items: [
        { p: 0, tag: 'esperanza', t: 'Como la media con frecuencias relativas', n: 'La esperanza es como la media con frecuencias relativas: cada valor por su probabilidad, y sumas.' },
        { p: 2, tag: 'varianza', t: 'Como la DQM: Σx²P − μ²', d: 'Nunca negativa: si te sale, revisa la cuenta.', n: 'La varianza, como la DQM: la suma de x cuadrado por P, menos mu al cuadrado. Nunca puede salir negativa.' }
      ] },
      { k: 'table', h: 'X = suma de dos dados de 4 caras (Wuolah)', cols: ['x', '2', '3', '4', '5', '6', '7', '8'], items: [
        { c: ['P(x)', '1/16', '2/16', '3/16', '4/16', '3/16', '2/16', '1/16'], n: 'El ejemplo de Wuolah: X es la suma de dos dados de 4 caras. Hay 16 combinaciones. La suma 2 solo sale de una forma; la 5, de cuatro. Estas son las probabilidades.' },
        { c: ['F(x)', '0,0625', '0,1875', '0,375', '0,625', '0,8125', '0,9375', '1'], n: 'Y la acumulada, que acaba en uno.' }
      ] },
      { k: 'graph', x: true, h: 'Cuantía y distribución de la suma de los dados', ax: { x: [1, 9], y: [0, 1.05], xl: 'x', yl: 'P(x) / F(x)', xt: [2, 3, 4, 5, 6, 7, 8], yt: [0, 0.25, 0.5, 0.75, 1] },
        items: [
          { g: [{ bars: [[2, 1 / 16], [3, 2 / 16], [4, 3 / 16], [5, 4 / 16], [6, 3 / 16], [7, 2 / 16], [8, 1 / 16]], bw: 0.15, c: 'tc' }], t: 'La cuantía: barras **simétricas** alrededor de 5.', n: 'Así se ven. La función de cuantía: barras simétricas alrededor del 5.' },
          { g: [{ ln: [[1, 0], [2, 0], [2, 0.0625], [3, 0.0625], [3, 0.1875], [4, 0.1875], [4, 0.375], [5, 0.375], [5, 0.625], [6, 0.625], [6, 0.8125], [7, 0.8125], [7, 0.9375], [8, 0.9375], [8, 1], [9, 1]], c: 'acc', lab: 'F(x)', at: [8.2, 1] }], t: 'La distribución: una **escalera** que salta en cada valor.', n: 'Y la de distribución, la escalera que salta en cada valor. Es el gráfico que te dibujé para las frecuencias acumuladas, ahora con probabilidades.' }
        ] },
      { k: 'calc', h: 'Calcular con la tabla', items: [
        { d: 'Esperanza y varianza', t: 'E(X) = **5** · V(X) = 27,5 − 25 = **2,5** · σ = **1,58**', n: 'Con esa tabla, la esperanza es 5 y la varianza 2,5: la suma de x cuadrado por P es 27,5, menos 25. La desviación, 1,58. Como es simétrica, moda, mediana y media valen 5.' },
        { d: 'P(3 < X ≤ 6)', t: 'F(6) − F(3) = 0,8125 − 0,1875 = **0,625**', n: 'La probabilidad de que X sea mayor que 3 y como mucho 6: F de 6 menos F de 3, 0,625.' },
        { d: 'P(X < 7 / X > 3)', t: '[F(6) − F(3)] / [1 − F(3)] = 0,625 / 0,8125 = **0,769**', n: 'Y una condicionada: menor que 7 sabiendo que es mayor que 3. La intersección es estar entre 4 y 6, que acabamos de calcular, 0,625; entre P de mayor que 3, uno menos F de 3, 0,8125. Resultado, 0,769. Truco: dibuja la intersección en la recta para no liarte.' }
      ], res: 'P(X < a) = F(anterior a a) · P(X ≥ a) = 1 − F(anterior a a)', outro: 'El mismo truco del tema 2: menor estricto que a, F del anterior; mayor o igual que a, uno menos F del anterior.' }
    ] },
    { title: '2. Variable continua', scenes: [
      { k: 'key', term: 'Funció de densitat f(x)', alt: 'pdf', def: 'No da probabilidades directamente: **la probabilidad es el área bajo la curva**.',
        intro: 'En una continua, la función de densidad no da probabilidades directamente: la probabilidad es el área bajo la curva. Piensa en un histograma con intervalos cada vez más estrechos: al final se convierte en una curva.',
        items: [
          { t: 'f(x) ≥ 0 y el área total = ∫f(x)dx = **1**', n: 'Para ser una densidad, no puede ser negativa y su área total debe valer uno.' },
          { t: 'P(x₀ ≤ X ≤ x₁) = ∫ de x₀ a x₁ de f(x)dx', n: 'La probabilidad de estar entre dos valores es el área entre ellos: la integral.' },
          { t: '**P(X = a) = 0** → ≤ y < dan lo mismo', n: 'Consecuencia: un punto suelto tiene probabilidad cero, así que menor y menor o igual dan lo mismo.' }
        ] },
      { k: 'cards', x: true, h: 'Mini tutorial: integral = área', cols: 2, items: [
        { t: 'Qué hace ∫', d: '∫ de a a b de f(x)dx = el **área** bajo f entre a y b.', n: 'Un mini tutorial por si las integrales te quedan lejos. La integral de a a b de f es simplemente el área bajo la curva entre a y b.' },
        { t: 'Cómo se calcula', d: 'Buscas una función cuya derivada sea f (la primitiva) y restas: F(b) − F(a). Ej.: primitiva de 2 − 2x → 2x − x².', n: 'Para calcularla buscas una primitiva, una función cuya derivada sea f, y restas su valor en b menos su valor en a. Por ejemplo, la primitiva de 2 menos 2x es 2x menos x cuadrado. Lo usamos ahora mismo.' }
      ] },
      { k: 'cards', h: 'La función de distribución de una continua', cols: 2, items: [
        { t: 'F(x) = Pr(X ≤ x)', d: 'Se obtiene integrando f desde el mínimo hasta x. Es continua y nunca baja: va de 0 a 1.', c: 'def', n: 'La función de distribución de una continua se obtiene integrando f desde el mínimo hasta x. Es continua, nunca baja, y va de cero a uno.' },
        { t: 'Para qué', d: 'Probabilidades sin integrar: **P(a < X < b) = F(b) − F(a)**, P(X > a) = 1 − F(a). Cuantiles: resolver F(x) = 0,25, 0,5…', n: 'Con ella sacas probabilidades sin integrar: F de b menos F de a, o uno menos F de a. Y cuantiles, resolviendo F de x igual a 0,5 para la mediana, por ejemplo.' }
      ], foot: 'μ = ∫ x·f(x)dx · σ² = ∫ x²·f(x)dx − μ²', outro: 'Esperanza y varianza son como en la discreta, cambiando la suma por la integral.' },
      { k: 'graph', h: 'Retraso de trenes: f(x) = 2 − 2x en [0, 1]', ax: { x: [0, 1.1], y: [0, 2.2], xl: 'x (horas)', yl: 'f(x)', xt: [0, 0.5, 1], yt: [0, 1, 2] },
        items: [
          { g: [{ fn: 'poly', p: [2, -2], r: [0, 1], c: 'tc', lab: 'f(x) = 2 − 2x', at: [0.25, 1.5] }], t: 'Densidad: empieza en 2 y baja hasta 0. Retrasos cortos, más probables.', n: 'El ejemplo de Wuolah: el retraso de los trenes en horas, con densidad 2 menos 2x entre cero y uno. Empieza en 2 y baja hasta cero: los retrasos cortos son más probables.' },
          { g: [{ fn: 'poly', p: [2, -2], r: [0, 1], c: 'tc', under: [0, 0.5] }, { tx: 'área = 0,75', at: [0.22, 0.6], c: 'tc' }], t: 'P(X ≤ 0,5) = **área** de 0 a 0,5 = **0,75**.', n: 'La probabilidad de un retraso de media hora como máximo es el área sombreada, de cero a 0,5: 0,75.' }
        ] },
      { k: 'calc', h: 'El ejemplo resuelto paso a paso', items: [
        { d: '1 · ¿Es densidad?', t: 'f ≥ 0 en [0, 1] · ∫₀¹(2 − 2x)dx = [2x − x²]₀¹ = 1 ✓', n: 'Paso uno: ¿es una densidad? No es negativa en el intervalo, y su integral es 2x menos x cuadrado entre cero y uno: uno. Sí.' },
        { d: '2 · Distribución', t: 'F(x) = 2x − x² en [0, 1] (0 antes, 1 después)', n: 'Paso dos: la función de distribución, 2x menos x cuadrado, cero antes del intervalo y uno después.' },
        { d: '3 · Probabilidad', t: 'P(X ≤ 0,5) = F(0,5) = 1 − 0,25 = **0,75**', n: 'Paso tres: F de 0,5 es 1 menos 0,25: 0,75.' },
        { d: '4 · Esperanza y varianza', t: 'E(X) = 1 − 2/3 = **1/3 h = 20 min** · V(X) = 1/6 − 1/9 = **0,0556** · σ = **0,236 h**', n: 'Paso cuatro: la esperanza, integral de x por f, es un tercio de hora: 20 minutos. La varianza, un sexto menos un noveno, 0,0556; la desviación, 0,236 horas.' },
        { d: '5 · Mediana', t: '2x − x² = 0,5 → x = 1 − √0,5 = **0,293 h**', n: 'Paso cinco: la mediana. Resuelves 2x menos x cuadrado igual a 0,5. La ecuación tiene dos soluciones; coge la que cae dentro del intervalo: uno menos raíz de 0,5, 0,293 horas.' }
      ] }
    ] },
    { title: '3. Transformación lineal', scenes: [
      { k: 'formula', h: 'Igual que en el Tema 3', f: ['E(a + bX) = a + b·E(X)', '·', 'V(a + bX) = b²·V(X)', '·', 'σ_Y = |b|·σ_X'], cols: 2, items: [
        { p: 0, tag: 'otras propiedades', t: 'E(constante) = constante · V(constante) = 0 · E(X + Y) = E(X) + E(Y) siempre', n: 'La transformación lineal funciona igual que en el tema 3. Otras propiedades: la esperanza de una constante es la constante, su varianza es cero, y la esperanza de una suma es la suma de esperanzas, siempre.' },
        { p: 2, tag: '★ trampa', t: 'V(X ± Y) = V(X) + V(Y) **solo si son independientes**', d: 'Ojo: con la **resta** también se **suman** las varianzas.', c: 'err', n: 'Pero la varianza de una suma es la suma de varianzas solo si son independientes. Y ojo: con la resta también se suman las varianzas.' }
      ] },
      { k: 'calc', h: 'Ejemplo: Y = 3X + 2 con la suma de los dados', given: ['E(X) = 5 · V(X) = 2,5'], items: [
        { d: 'Esperanza', t: 'E(Y) = 3·5 + 2 = **17**', n: 'Con la suma de los dados: Y igual a 3X más 2. Su esperanza: 3 por 5 más 2, 17.' },
        { d: 'Varianza', t: 'V(Y) = 9·2,5 = **22,5**', n: 'Su varianza: 3 al cuadrado, 9, por 2,5: 22,5. El 2 no cuenta.' }
      ] },
      M('X tiene E(X) = 10 y V(X) = 4. ¿Cuánto vale V(5 − 2X)?', ['−8', '16', '8', '4'], 1, 'V(a + bX) = b²V(X) = (−2)²·4 = **16**. El signo de b desaparece al cuadrado.', { x: true })
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      { k: 'errors', items: [
        { bad: 'En continuas, P(X = a) > 0.', good: 'En continuas, **P(X = a) = 0**; en discretas, no.', n: 'Trampas típicas. En continuas, un punto tiene probabilidad cero; en discretas, no.' },
        { bad: 'Me sale una varianza negativa.', good: 'Revisa Σx²P − μ²: **nunca** es negativa.', n: 'Si la varianza te sale negativa, revisa la cuenta.' },
        { bad: 'No sé sacar la k de una densidad.', good: 'Impón que la **integral (o la suma) valga 1** y despeja k.', n: 'Si hay una k desconocida en una densidad o en una cuantía, sale de imponer que la integral, o la suma, valga uno.' }
      ] },
      M('P(x) = k·x para x = 1, 2, 3. ¿Cuánto vale k?', ['1/3', '1/6', '1/2', '6'], 1, 'ΣP(x) = k(1 + 2 + 3) = 6k = 1 → **k = 1/6**.', { x: true }),
      Q('¿Qué diferencia hay entre la función de cuantía y la de densidad?', 'La **cuantía** (discreta) da directamente P(X = x). La **densidad** (continua) no da probabilidades: la probabilidad es el **área** bajo la curva, y P(X = a) = 0.', { rv: true }),
      { k: 'recap', core: 'Variables aleatorias', items: [
        { t: 'fᵢ → P(x) · X̄ → μ · S² → σ²', n: 'Recapitulamos. El mismo esquema de los temas 2 y 3, con probabilidades.' },
        { t: 'Discreta: cuantía P(x) y escalera F(x)', n: 'Discreta: cuantía y escalera.' },
        { t: 'Continua: densidad, probabilidad = área', n: 'Continua: densidad, y la probabilidad es un área.' },
        { t: 'μ = ΣxP (∫xf) · σ² = Σx²P − μ²', n: 'Esperanza y varianza.' },
        { t: 'E(a + bX) = a + bE(X) · V = b²V(X)', n: 'Y la transformación lineal. En la próxima clase, los modelos: binomial, Poisson, uniforme y normal.' }
      ] }
    ] }
  ]
});
}
