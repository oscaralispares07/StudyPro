{
const { Q, M } = A.LX;
A.lesson('esta', 7, {
  short: 'Modelos de probabilidad',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Estadística I · Tema 7', h: 'Models de distribució de probabilitat', sub: 'Si reconoces el patrón, ya tienes las fórmulas', meta: 'Bernoulli · Binomial · Poisson · Uniforme · Normal · TCL · Moivre · aproximaciones',
        intro: 'Última clase de Estadística: los modelos de probabilidad. Muchas variables aleatorias siguen patrones conocidos. Si reconoces el patrón, ya tienes las fórmulas y las tablas hechas. Es el tema más largo, así que tómatelo con calma.' },
      { k: 'table', h: 'Los cinco modelos de un vistazo', cols: ['Modelo', 'Tipo', 'Cuándo', 'Parámetros', 'Media', 'Varianza'], items: [
        { c: ['Bernoulli', 'Discreto', 'Un solo intento: éxito (1) o fracaso (0)', 'p', 'p', 'p(1−p)'], n: 'Un modelo es una familia de distribuciones definida por unos parámetros. Bernoulli: un solo intento, éxito o fracaso. Parámetro p; media p; varianza p por uno menos p.' },
        { c: ['Binomial', 'Discreto', 'Nº de éxitos en **n** intentos independientes con la misma p', 'n, p', 'np', 'np(1−p)'], n: 'Binomial: el número de éxitos en n intentos independientes con la misma p. Media n por p.' },
        { c: ['Poisson', 'Discreto', 'Nº de **sucesos raros** en un tiempo o espacio', 'λ', 'λ', 'λ'], n: 'Poisson: el número de sucesos raros en un tiempo o espacio. Media y varianza, lambda.' },
        { c: ['Uniforme', 'Continuo', 'Cualquier valor entre a y b igual de probable', 'a, b', '(a+b)/2', '(b−a)²/12'], n: 'Uniforme: cualquier valor entre a y b es igual de probable.' },
        { c: ['Normal', 'Continuo', 'Campana de Gauss simétrica', 'μ, σ', 'μ', 'σ²'], n: 'Y normal: la campana de Gauss.' }
      ] },
      { k: 'flow', h: 'Reconocer el modelo (la trampa número uno)', vert: true, items: [
        { s: '«n intentos, cuántos éxitos»', t: '→ **Binomial**', n: 'La trampa número uno es reconocer el modelo. Si dice n intentos, cuántos éxitos: binomial.' },
        { s: '«media de X por unidad de tiempo o espacio»', t: '→ **Poisson**', n: 'Si dice una media por unidad de tiempo o espacio: Poisson.' },
        { s: '«igual de probable en [a, b]»', t: '→ **Uniforme**', n: 'Si dice igual de probable entre a y b: uniforme.' },
        { s: '«media y desviación, campana»', t: '→ **Normal**', n: 'Si dice media y desviación, campana: normal.' },
        { s: '«suma de muchos»', t: '→ **TCL**', n: 'Y si dice suma de muchos: teorema central del límite.' }
      ] }
    ] },
    { title: '1. Bernoulli y binomial', scenes: [
      { k: 'cards', h: 'Bernoulli', cols: 2, items: [
        { t: 'Variable dicotómica', d: '1 = éxito con probabilidad p · 0 = fracaso con q = 1 − p.', c: 'def', n: 'La Bernoulli es una variable dicotómica: uno, éxito, con probabilidad p; cero, fracaso, con q igual a uno menos p.' },
        { t: 'Ejemplo de diapositivas', d: 'El 40 % de las mujeres fuma → Bernoulli(0,4): media 0,4, varianza 0,24. El 30 % de los hombres → media 0,3, varianza 0,21.', n: 'Ejemplo de las diapositivas: el 40 por ciento de las mujeres fuma. Bernoulli de 0,4: media 0,4 y varianza 0,4 por 0,6, 0,24. En hombres, el 30: media 0,3 y varianza 0,21.' }
      ] },
      { k: 'formula', h: 'La binomial', f: ['P(X = x)', '=', '$\\binom{n}{x}$', '·', 'pˣ', '·', '(1−p)ⁿ⁻ˣ'], cols: 3,
        intro: 'La binomial cuenta el número de éxitos en n repeticiones de una Bernoulli. Condiciones: repeticiones independientes y p constante. Puede valer de cero a n.',
        items: [
          { p: 2, tag: 'número combinatorio', t: 'De cuántas formas se reparten los x éxitos', d: 'n! / [x!(n − x)!]. 2 caras en 4 tiradas: CCXX, CXCX… **6 formas**.', n: 'El número combinatorio cuenta de cuántas formas se pueden repartir los x éxitos entre los n intentos. Dos caras en cuatro tiradas: cara cara cruz cruz, cara cruz cara cruz… seis formas.' },
          { p: 4, tag: 'éxitos', t: 'p elevado al número de éxitos', n: 'p elevado al número de éxitos.' },
          { p: 6, tag: 'fracasos', t: '(1 − p) elevado al número de fracasos', n: 'Y uno menos p elevado al número de fracasos.' }
        ] },
      { k: 'calc', x: true, h: 'Tutorial: calcular P(X = 1) a mano', given: ['X ~ B(4; 0,10): 10 % de clientes insatisfechos, muestra de 4'], items: [
        { d: 'Número combinatorio', t: 'C(4,1) = 4! / (1!·3!) = 24 / 6 = **4**', n: 'Lo hacemos a mano con el ejemplo de las diapositivas: el 10 por ciento de los clientes está insatisfecho, y tomamos 4. ¿Probabilidad de exactamente uno? Primero el combinatorio: 4 factorial entre 1 factorial por 3 factorial, 24 entre 6: 4. Es lógico: el insatisfecho puede ser el primero, el segundo, el tercero o el cuarto.' },
        { d: 'Éxitos y fracasos', t: '0,1¹ · 0,9³ = 0,1 · 0,729 = 0,0729', n: 'Luego 0,1 elevado a uno, por 0,9 al cubo, 0,729: da 0,0729.' },
        { d: 'Multiplicar', t: 'P(X = 1) = 4 · 0,0729 = **0,2916**', n: 'Y por 4: 0,2916. Coincide con la tabla de las diapositivas.' }
      ] },
      { k: 'table', h: 'B(4; 0,10) completa (diapositivas)', cols: ['x', '0', '1', '2', '3', '4'], items: [
        { c: ['P(x)', '0,6561', '0,2916', '0,0486', '0,0036', '0,0001'], n: 'La tabla completa. Lo más probable es que no haya ningún insatisfecho: 0,6561.' }
      ], foot: 'F(2) = P(X ≤ 2) = **0,9963** · media 0,4 · varianza 0,36 · σ = 0,6', outro: 'La probabilidad de como mucho dos insatisfechos, F de 2, es 0,9963. La media, 4 por 0,1, 0,4; la varianza, 0,4 por 0,9, 0,36.' },
      { k: 'cards', h: 'Propiedades de la binomial', cols: 2, items: [
        { t: 'Forma', d: 'p = 0,5 → simétrica · p < 0,5 → asimétrica positiva · p > 0,5 → negativa.', n: 'Propiedades. La forma: con p igual a 0,5 es simétrica; con p menor, asimétrica positiva; con p mayor, negativa.' },
        { t: 'Simétricas entre sí', d: 'P(X = x) en B(n; p) = P(X = n − x) en B(n; 1 − p). Por eso las tablas solo traen p ≤ 0,5.', n: 'Dos binomiales con la misma n y p complementarias son simétricas: la probabilidad de x éxitos en una es la de n menos x en la otra. Por eso las tablas solo traen p hasta 0,5.' },
        { t: 'Aditividad', d: 'B(n₁; p) + B(n₂; p) independientes = B(n₁ + n₂; p).', n: 'Aditividad: dos binomiales independientes con la misma p suman otra binomial.' },
        { t: 'Excel', d: 'DISTR.BINOM.N(x; n; p; 0) → P(X = x) · con 1 → F(x).', n: 'Y en Excel, DISTR.BINOM.N con cero da la puntual y con uno la acumulada.' }
      ] }
    ] },
    { title: '2. Poisson', scenes: [
      { k: 'formula', h: 'Poisson: «la de los sucesos raros»', f: ['P(X = x)', '=', 'e⁻λ', '·', '$\\frac{\\lambda^x}{x!}$'], cols: 2,
        intro: 'La Poisson cuenta cuántas veces pasa algo en un área de oportunidad: una hora, una página, un kilómetro, un año. En un proceso de Poisson la media por área es constante, y los sucesos son aleatorios e independientes, sin memoria.',
        items: [
          { p: 4, tag: 'un parámetro', t: 'λ = número medio por área: **E(X) = V(X) = λ**', d: 'No tiene por qué ser entero. Asimétrica positiva.', n: 'Tiene un solo parámetro, lambda, el número medio por área, que no tiene por qué ser entero. Media y varianza valen lambda. Es asimétrica positiva: casi toda la probabilidad está en los primeros valores.' },
          { p: 0, tag: 'ejemplos', t: 'Accidentes al año en una planta · defectos en una carrocería · llamadas cada 15 min', n: 'Ejemplos: accidentes mortales al año en una planta, defectos en una carrocería, llamadas cada 15 minutos.' }
        ] },
      { k: 'calc', h: 'Fórmula recursiva: 4 accidentes por fin de semana', given: ['λ = 4 · e⁻⁴ = 0,0183', 'P(x) = (λ/x)·P(x − 1)'], items: [
        { d: 'P(0)', t: 'e⁻⁴ = **0,0183**', n: 'Para ir rápido, la fórmula recursiva: cada probabilidad es la anterior por lambda entre x. Ejemplo: 4 accidentes graves de media por fin de semana. P de cero es e a la menos 4: 0,0183.' },
        { d: 'P(1) = 4/1 · P(0)', t: '**0,0733**', n: 'P de 1: 4 por 0,0183, 0,0733.' },
        { d: 'P(2) = 4/2 · P(1)', t: '**0,1465**', n: 'P de 2: 2 por 0,0733, 0,1465.' },
        { d: 'P(3) = 4/3 · P(2)', t: '**0,1954**', n: 'P de 3: 0,1954.' },
        { d: 'P(4) = 4/4 · P(3)', t: '**0,1954**', n: 'P de 4: lambda entre x es uno, así que se repite, 0,1954. Si lambda es entero, P de lambda es igual a P de lambda menos uno: la distribución es bimodal.' },
        { d: 'P(5) = 4/5 · P(4)', t: '**0,1563**', n: 'Y P de 5: 0,1563.' }
      ] },
      { k: 'graph', x: true, h: 'Poisson(4)', ax: { x: [-0.5, 10], y: [0, 0.25], xl: 'x', yl: 'P(x)', xt: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], yt: [0, 0.1, 0.2] },
        items: [
          { g: [{ bars: [[0, .0183], [1, .0733], [2, .1465], [3, .1954], [4, .1954], [5, .1563], [6, .1042], [7, .0595], [8, .0298], [9, .0132]], bw: 0.5, c: 'tc' }], t: 'Bimodal en 3 y 4 (λ entero) y con cola a la derecha.', n: 'Así se ve la Poisson de 4: dos modas, en 3 y en 4, y una cola a la derecha.' }
        ] },
      { k: 'cards', h: 'Tres técnicas de examen', cols: 3, items: [
        { t: 'Con tablas', d: '1,5 erratas por página: P(X > 3) = 1 − F(3) = 1 − 0,93436 = **0,0656**.', n: 'Tres técnicas de examen. Con tablas: 1,5 erratas por página. Más de 3: uno menos F de 3, 0,0656.' },
        { t: 'Cambiar el área', d: 'Si el área × k, **λ × k**. 2 hipotecas/semana → un mes (4 sem.) λ = 8. P(0) = e⁻⁸ = 0,0003; P(≥ 3) = 1 − F(2) = **0,986**.', c: 'hi', n: 'Cambiar el área: si el área se multiplica por k, lambda también. 2 hipotecas por semana son 8 en un mes de 4 semanas. Ninguna: e a la menos 8, 0,0003. Tres o más: uno menos F de 2, 0,986.' },
        { t: 'Aditividad', d: 'Suma de Poisson independientes = Poisson con λ suma. 2,5 + 1 + 1,5 = 5 → P(1) = 5e⁻⁵ = **0,0337**.', n: 'Aditividad: tres fábricas con 2,5, 1 y 1,5 incidencias al día suman lambda 5. Exactamente una: 5 por e a la menos 5, 0,0337.' }
      ], foot: 'Excel: DISTR.POISSON(x; λ; 0) puntual · con 1, acumulada.' },
      { k: 'cards', h: 'Aproximar una binomial con una Poisson', cols: 1, items: [
        { t: 'Si **n ≥ 30 y p ≤ 0,1**: B(n; p) ≈ Poisson(λ = np)', d: 'Morir en un año a los 60 = 1/1.000; grupo de 2.000 → B(2.000; 0,001) ≈ Poisson(2). P(0) = 0,1353; P(1) = 0,2707.', c: 'hi', n: 'Si n es grande y p pequeña, n mayor o igual que 30 y p menor o igual que 0,1, la binomial se aproxima por una Poisson de lambda n por p. Ejemplo: la probabilidad de morir en un año a los 60 es uno entre mil; en un grupo de 2.000, Poisson de 2. Ninguno: 0,1353; uno: 0,2707.' }
      ] },
      M('Llegan 3 clientes por hora de media. ¿Qué λ uso para un periodo de 20 minutos?', ['3', '1', '60', '0,05'], 1, 'Si el área se divide entre 3, λ también: 3/3 = **1**.', { x: true })
    ] },
    { title: '3. Uniforme', scenes: [
      { k: 'formula', h: 'Uniforme continua U(a, b)', f: ['f(x) = $\\frac{1}{b-a}$', '·', 'F(x) = $\\frac{x-a}{b-a}$'], cols: 2, items: [
        { p: 0, tag: 'forma', t: 'La densidad es una **línea horizontal**', d: 'F es una recta que sube a velocidad constante.', n: 'La uniforme reparte la probabilidad igual por todo el intervalo: la densidad es una línea horizontal, de altura uno entre b menos a, y F es una recta que sube a velocidad constante.' },
        { p: 2, tag: 'momentos y cuantiles', t: 'E = (a+b)/2 · V = (b−a)²/12 · cuantil: x = a + p(b − a)', n: 'La media es el punto medio, la varianza b menos a al cuadrado entre 12, y los cuantiles salen despejando: a más p por b menos a.' }
      ] },
      { k: 'graph', h: 'Tiempo de producción U(2, 4) horas', ax: { x: [1, 5], y: [0, 0.7], xl: 'horas', yl: 'f(x)', xt: [2, 2.5, 3, 3.2, 4], yt: [0, 0.5] },
        items: [
          { g: [{ ln: [[2, 0.5], [4, 0.5]], c: 'tc', w: 3, lab: 'f = 1/2' }, { ln: [[2, 0], [2, 0.5]], c: 'tc', dash: true }, { ln: [[4, 0], [4, 0.5]], c: 'tc', dash: true }], t: 'Altura 1/(4 − 2) = **0,5**.', n: 'Ejemplo de Wuolah: tiempo de producción uniforme entre 2 y 4 horas. La altura es uno entre 2: 0,5.' },
          { g: [{ area: [[2, 0], [2.5, 0], [2.5, 0.5], [2, 0.5]], c: 'green', at: [2.25, 0.25], lab: '0,25' }], t: 'P(X < 2,5) = 0,5 · 0,5 = **0,25**.', n: 'Probabilidad de menos de 2,5 horas: un rectángulo de base 0,5 y altura 0,5: 0,25.' },
          { g: [{ area: [[3.2, 0], [4, 0], [4, 0.5], [3.2, 0.5]], c: 'acc', at: [3.6, 0.25], lab: '0,4' }], t: 'P(X > 3,2) = 0,8 · 0,5 = **0,4**. Media **3 h**; varianza 4/12 = **0,333**.', n: 'Más de 3,2 horas: base 0,8 por 0,5, 0,4. La media es 3 horas y la varianza 4 entre 12, 0,333. Otro ejemplo: con una demanda uniforme entre 50 y 90, la mediana es 70 y el decil 7, 50 más 0,7 por 40: 78.' }
        ] }
    ] },
    { title: '4. La normal', scenes: [
      { k: 'graph', h: 'La campana de Gauss y la regla empírica', ax: { x: [-4, 4], y: [0, 0.45], xl: '', yl: '', xt: [[-3, 'μ−3σ'], [-2, 'μ−2σ'], [-1, 'μ−σ'], [0, 'μ'], [1, 'μ+σ'], [2, 'μ+2σ'], [3, 'μ+3σ']] },
        items: [
          { g: [{ fn: 'normal', p: [0, 1], r: [-4, 4], c: 'tc', w: 3 }], t: 'Simétrica respecto a μ (media = mediana = moda), de −∞ a +∞; queda definida por **μ y σ**.', n: 'La normal es la campana de Gauss. Va de menos infinito a más infinito, la curva nunca toca el eje, es simétrica respecto a mu, con media, mediana y moda iguales, y queda totalmente definida por mu y sigma.' },
          { g: [{ fn: 'normal', p: [0, 1], r: [-1, 1], under: [-1, 1], c: 'tc' }, { tx: '68,3 %', at: [0, 0.15], c: 'ink' }], t: 'μ ± 1σ → **68,3 %**', n: 'La regla empírica vale para cualquier normal. Entre mu menos sigma y mu más sigma, el 68,3 por ciento.' },
          { g: [{ fn: 'normal', p: [0, 1], r: [-2, 2], under: [-2, 2], c: 'acc' }, { tx: '95,5 %', at: [1.6, 0.17], c: 'acc' }], t: 'μ ± 2σ → **95,5 %**', n: 'A dos sigmas, el 95,5.' },
          { g: [{ tx: '99,7 % en μ ± 3σ', at: [2.9, 0.3], c: 'ink', sm: true }], t: 'μ ± 3σ → **99,7 %**: el rango práctico para dibujarla.', n: 'Y a tres, el 99,7: por eso es el rango práctico para dibujarla. Ejemplo: una normal de media 30 y varianza 25 tiene sigma 5. El 68,3 por ciento está entre 25 y 35, y el 95,5 entre 20 y 40. Ojo con la notación: el profe escribe N de mu y sigma, o de mu y sigma cuadrado. Mira siempre si te dan la desviación o la varianza.' }
        ] },
      { k: 'formula', h: 'La normal estándar Z ~ N(0; 1)', f: ['P(Z > z) = 1 − Φ(z)', '·', 'Φ(−z) = 1 − Φ(z)', '·', 'P(−z ≤ Z ≤ z) = 2Φ(z) − 1'], cols: 3, items: [
        { p: 0, tag: 'cola derecha', t: 'Las tablas dan Φ(z) = P(Z ≤ z)', n: 'La normal estándar tiene media cero y desviación uno. Sus tablas dan fi de z, la probabilidad de quedar por debajo de z. Para la cola derecha: uno menos fi.' },
        { p: 2, tag: 'negativos', t: 'Por simetría: las tablas solo traen z positivos', n: 'Para z negativos, por simetría: fi de menos z es uno menos fi de z. Las tablas solo traen z positivos.' },
        { p: 4, tag: 'intervalo central', t: '2Φ(z) − 1', n: 'Y un intervalo central: dos fi de z menos uno.' }
      ] },
      { k: 'calc', h: 'Ejercicio básico con Φ(2,33) = 0,99', items: [
        { d: 'P(Z ≤ 2,33)', t: '**0,99**', n: 'Ejercicio básico con fi de 2,33 igual a 0,99. Por debajo de 2,33: 0,99.' },
        { d: 'P(Z > 2,33)', t: '1 − 0,99 = **0,01**', n: 'Por encima: 0,01.' },
        { d: 'P(Z ≤ −2,33)', t: '1 − 0,99 = **0,01**', n: 'Por debajo de menos 2,33, por simetría, también 0,01.' },
        { d: 'P(|Z| ≤ 2,33)', t: '2·0,99 − 1 = **0,98**', n: 'Y entre menos 2,33 y 2,33: 2 por 0,99 menos uno, 0,98.' }
      ], res: 'Al revés (cuantiles): Φ(z) = 0,90 → z = 1,28 · cuartiles ±0,67 · 1,645 (95 %) · 1,96 (97,5 %) · 2,33 (99 %)', outro: 'Y al revés, para cuantiles, buscas la probabilidad dentro de la tabla y lees z. El último decil, 1,28; el primero, menos 1,28. Los cuartiles, más y menos 0,67. Y otros útiles: 1,645, 1,96 y 2,33. En Excel: DISTR.NORM.ESTAND.N e INV.NORM.ESTAND.' },
      { k: 'formula', h: 'Una normal cualquiera: tipifica siempre', f: ['Z', '=', '$\\frac{X - \\mu}{\\sigma}$', '·', 'x = μ + z·σ'], cols: 1, items: [
        { p: 2, tag: 'idea', t: 'Todas las normales son iguales si las mides en **desviaciones típicas** desde la media', n: 'Para trabajar con una normal cualquiera, tipifica siempre: todas las normales son iguales si las mides en desviaciones típicas desde la media. Y al revés, x es mu más z por sigma.' }
      ] },
      { k: 'graph', h: 'N(5; 2): P(7 ≤ X ≤ 9)', ax: { x: [-1, 11], y: [0, 0.22], xl: 'x', yl: '', xt: [1, 3, 5, 7, 9] },
        items: [
          { g: [{ fn: 'normal', p: [5, 2], r: [-1, 11], c: 'tc' }, { fn: 'normal', p: [5, 2], r: [7, 9], under: [7, 9], c: 'acc' }], t: 'Tipificamos: (7 − 5)/2 = **1** y (9 − 5)/2 = **2**.', n: 'Ejemplo: normal de media 5 y desviación 2. La probabilidad de estar entre 7 y 9. Tipificamos: 7 está a una desviación de la media, y 9 a dos.' },
          { g: [], t: 'P(1 ≤ Z ≤ 2) = Φ(2) − Φ(1) = 0,9772 − 0,8413 = **0,1359**', n: 'Así que es fi de 2 menos fi de 1: 0,9772 menos 0,8413, 0,1359.' }
        ] },
      { k: 'calc', h: 'Salarios N(1.500; 500) (Wuolah)', items: [
        { d: 'P(X > 2.250)', t: 'z = 750/500 = 1,5 → 1 − Φ(1,5) = **0,0668**', n: 'Salarios normales de media 1.500 y desviación 500. Probabilidad de cobrar más de 2.250: z es 750 entre 500, 1,5. Uno menos fi de 1,5: 0,0668.' },
        { d: 'Salario mínimo del 70 % que más cobra', t: 'P(X > x) = 0,7 → z = −0,52 → x = 1.500 − 0,52·500 ≈ **1.237 €**', n: 'Al revés: el salario mínimo del 70 por ciento que más cobra. Por encima debe quedar el 70, así que por debajo el 30: z es menos 0,52. x es 1.500 menos 0,52 por 500: unos 1.237 euros.' },
        { d: 'Cuantiles de N(100; 20)', t: 'Q1 = 100 − 0,6745·20 = **86,5** · Q3 = **113,5** · D1 = 74,4 · D9 = 125,6', n: 'Y los cuantiles de una normal de media 100 y desviación 20: Q1, 86,5; Q3, 113,5; primer decil, 74,4; noveno, 125,6.' }
      ] },
      { k: 'formula', h: 'No separarse de la media más de q (clave para Estadística II)', f: ['P(|X − μ| ≤ q)', '=', '2Φ(q/σ) − 1'], cols: 2, items: [
        { p: 2, tag: 'ejemplo', t: 'σ = 5, q = 10 → 2Φ(2) − 1 = **0,9545**', d: 'No hace falta conocer μ.', n: 'Una fórmula fundamental para Estadística dos: la probabilidad de no separarse de la media más de q es 2 fi de q entre sigma, menos uno. No hace falta conocer mu. Con sigma 5 y q 10: 0,9545.' },
        { p: 0, tag: 'notas', t: 'σ = 1,8, a menos de 3 puntos → 2Φ(1,67) − 1 ≈ **90,4 %**', n: 'Con notas de desviación 1,8, a menos de 3 puntos de la media está el 90,4 por ciento.' }
      ] },
      { k: 'cards', h: 'Transformar y sumar normales', cols: 2, items: [
        { t: 'Y = a + bX sigue siendo normal', d: 'N(a + bμ; |b|σ). Unidades N(800; 50), coste = 1.000 + 5X → N(5.000; 250). P(coste > 5.500) = P(Z > 2) = **0,0228**.', n: 'Una transformación lineal de una normal sigue siendo normal. Unidades diarias normales de media 800 y desviación 50; el coste es 1.000 más 5X, normal de media 5.000 y desviación 250. Coste mayor que 5.500: z mayor que 2, 0,0228.' },
        { t: 'Suma de normales independientes', d: 'Normal, con media = suma de medias y **varianza = suma de varianzas** (no de desviaciones).', c: 'err', n: 'Y la suma de normales independientes es normal, con media la suma de medias y varianza la suma de varianzas. Ojo: se suman las varianzas, no las desviaciones.' }
      ] },
      M('X ~ N(50; 10). ¿P(X > 70)?', ['0,0228', '0,9772', '0,1587', '0,05'], 0, 'z = (70 − 50)/10 = 2 → 1 − Φ(2) = 1 − 0,9772 = **0,0228**.', { x: true })
    ] },
    { title: '5. TCL y aproximaciones', scenes: [
      { k: 'key', term: 'Teorema Central del Límit', def: 'Si sumas **muchas variables independientes**, la suma acaba siendo **normal**, aunque cada una no lo sea.',
        intro: 'El teorema central del límite explica por qué la normal aparece en todas partes: si sumas muchas variables independientes, la suma acaba siendo normal, aunque cada una no lo sea.',
        items: [
          { t: 'ΣXᵢ ≈ N(Σμᵢ; √Σσᵢ²) · idénticas: **N(nμ; σ√n)**', n: 'La suma es normal con media la suma de medias y desviación la raíz de la suma de varianzas. Si son idénticas: media n por mu y desviación sigma por raíz de n.' },
          { t: 'En la práctica: con **n > 30**', n: 'En la práctica, según Wuolah, con n mayor que 30 ya se aplica.' }
        ] },
      { k: 'calc', h: 'Incidentes en 36 supermercados (diapositivas)', given: ['Cada uno ~ Poisson(2), independientes'], items: [
        { d: 'Suma', t: 'Media 36·2 = **72** · varianza **72** · σ = √72 = **8,49**', n: 'Ejemplo de las diapositivas: los incidentes en cada supermercado siguen una Poisson de 2, y hay 36 supermercados independientes. La suma: media 72, varianza 72, desviación 8,49.' },
        { d: 'P(total > 80)', t: 'z = (80 − 72)/8,49 = 0,94 → **≈ 0,173**', n: 'Probabilidad de más de 80 incidentes: z es 8 entre 8,49, 0,94. Uno menos fi de 0,94: unos 0,173.' }
      ], res: 'Wuolah: consumo de agua (media 39, varianza 400), 60 días → N(2.340; 154,9); P(< 2.400) = 0,652', outro: 'Otro de Wuolah: consumo diario de agua con media 39 y varianza 400, durante 60 días. La suma es normal de media 2.340 y desviación raíz de 24.000, 154,9. Menos de 2.400: z 0,39, 0,652. Recuerda: se suman las varianzas y luego haces la raíz.' },
      { k: 'formula', h: 'Teorema de Moivre: binomial ≈ normal', f: ['B(n; p)', '≈', 'N(np; √(np(1−p)))'], cols: 2, items: [
        { p: 0, tag: 'condición', t: 'Válida si **np(1 − p) ≥ 5** (o menos estricto: np ≥ 5 y n(1 − p) ≥ 5)', d: 'Con p = 0,10: el primero pide n ≥ 56; el segundo, n ≥ 50.', c: 'hi', n: 'El teorema de Moivre es un caso particular del TCL, porque una binomial es una suma de Bernoullis. Si n es grande y la binomial no está muy torcida, se aproxima por una normal de media n p y desviación raíz de n p q. Condición: n p q mayor o igual que 5, o la menos estricta, n p y n q mayores o iguales que 5.' },
        { p: 2, tag: 'ejemplo', t: 'B(25; 0,30) ≈ N(7,5; 2,29)', n: 'Ejemplo: una binomial de 25 y 0,30 se aproxima por una normal de media 7,5 y desviación 2,29.' }
      ] },
      { k: 'calc', h: 'Overbooking (diapositivas)', given: ['El 5 % no se presenta · 200 billetes · 194 plazas'], items: [
        { d: '¿Cuándo hay overbooking?', t: 'Si se presentan 195 o más = si **fallan 5 o menos**', n: 'El ejemplo del overbooking. El 5 por ciento de los pasajeros no se presenta; se venden 200 billetes para 194 plazas. Hay overbooking si se presentan 195 o más, es decir, si fallan 5 o menos.' },
        { d: 'Modelo', t: 'Y ~ B(200; 0,05): media **10**, σ = **3,08**', n: 'Los que fallan siguen una binomial de 200 y 0,05: media 10, desviación 3,08.' },
        { d: 'Aproximación normal', t: 'P(Y ≤ 5) ≈ P(Z ≤ −1,62) ≈ **0,052**', n: 'Con la normal: 5 menos 10 entre 3,08, z menos 1,62. Probabilidad, unos 0,052.' },
        { d: 'Exacta (Excel)', t: '**0,062**', n: 'La exacta con Excel da 0,062.' }
      ] }
    ] },
    { title: 'Repaso final de Estadística', scenes: [
      { k: 'errors', h: 'Trampas típicas', items: [
        { bad: 'En Poisson, mantengo λ aunque cambie el periodo.', good: 'Si cambia la duración, **cambia λ** proporcionalmente.', n: 'Trampas típicas. En Poisson, si cambia el periodo, cambia lambda.' },
        { bad: 'N(30; 25): la desviación es 25.', good: 'Mira si te dan **σ o σ²**.', n: '¿Te dan sigma o sigma cuadrado? Míralo siempre.' },
        { bad: 'En la suma (TCL) sumo desviaciones.', good: 'Se suman **varianzas** y luego la raíz.', n: 'En la suma se suman varianzas, no desviaciones.' },
        { bad: 'Busco Φ(−1,5) en la tabla.', good: 'Φ(−z) = **1 − Φ(z)**: las tablas solo traen z positivos.', n: 'Y para z negativos, uno menos fi de z.' }
      ] },
      M('El número de averías de una máquina es 2 por semana de media. ¿Qué modelo sigue el número de averías en un mes?', ['Binomial(4; 2)', 'Poisson(8)', 'Normal(2; 4)', 'Uniforme(0; 8)'], 1, 'Media por unidad de tiempo → **Poisson**; 4 semanas → λ = 4·2 = **8**.', { x: true }),
      Q('¿Cuándo puedo aproximar una binomial por una Poisson y cuándo por una normal?', 'Poisson(np) si **n ≥ 30 y p ≤ 0,1**. Normal N(np; √npq) si **npq ≥ 5** (o np ≥ 5 y nq ≥ 5).', { rv: true }),
      Q('Escribe la regla empírica de la normal.', 'μ ± σ → 68,3 % · μ ± 2σ → 95,5 % · μ ± 3σ → 99,7 %.', { rv: true }),
      { k: 'recap', core: 'Modelos', items: [
        { t: 'Binomial: n intentos, cuántos éxitos (np, npq)', n: 'Recapitulamos. Binomial: n intentos, cuántos éxitos.' },
        { t: 'Poisson: sucesos raros; λ = media = varianza', n: 'Poisson: sucesos raros, con lambda.' },
        { t: 'Uniforme: rectángulo; (a+b)/2, (b−a)²/12', n: 'Uniforme: un rectángulo.' },
        { t: 'Normal: tipifica siempre; 68-95-99,7', n: 'Normal: tipifica siempre.' },
        { t: 'TCL: la suma de muchos es normal', n: 'TCL: la suma de muchos es normal.' },
        { t: 'Aproximaciones: Poisson y Moivre', n: 'Y las aproximaciones de Poisson y de Moivre. Con esto has visto todo el temario de Estadística uno. Antes del examen, haz el repaso exprés de cada clase y repasa la chuleta final.' }
      ] }
    ] }
  ]
});
}
