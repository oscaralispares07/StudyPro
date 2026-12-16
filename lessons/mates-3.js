{
const { Q, M } = A.LX;
const curve = (f, a, b, k = 60) => Array.from({ length: k + 1 }, (_, i) => { const x = a + (b - a) * i / k; return [x, f(x)]; });
const f1 = x => 3 * x * x - 3;
const areaUnder = (f, a, b) => [[a, 0], ...curve(f, a, b, 30), [b, 0]];
const ln2 = x => 2 * x + 5, par = x => x * x + 2;
const D = q => 100 - q * q, S = q => 52 + 2 * q;
A.lesson('mates', 3, {
  short: 'Integración',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Matemàtiques II · Tema 3', h: 'Integración', sub: 'De "marginal" a "total" y áreas', meta: 'Primitivas y tabla de inmediatas · el truco de "falta un número" · racionales, partes y cambio de variable · Barrow · áreas tipo I y II · costes, excedentes y acumulación',
        intro: 'Tema 3: integración. Empezamos el segundo parcial. Si la integración te cuesta, no te preocupes: vamos con muchos ejemplos de tus apuntes, paso a paso.' },
      { k: 'idea', label: 'La idea', text: 'Integrar es **derivar al revés**. Si la derivada te dice "a qué velocidad cambia algo", la integral te devuelve "cuánto se ha acumulado". El **velocímetro** te da la velocidad (derivada); el **cuentakilómetros** suma todo lo recorrido (integral).', src: 'Tus apuntes · Tema 3',
        n: 'La idea: integrar es derivar al revés. Si la derivada te dice a qué velocidad cambia algo, la integral te devuelve cuánto se ha acumulado. La analogía: el velocímetro te da la velocidad, que es la derivada; el cuentakilómetros suma todo lo recorrido, que es la integral.' },
      { k: 'compare', h: 'Dos integrales distintas', cols: ['Integral indefinida', 'Integral definida'], items: [
        { l: 'Qué es', c: ['Buscar la función que, al derivarla, da la que tienes (**antiderivar**)', 'Sumar / calcular un **área** entre a y b'], n: 'Dos integrales distintas. La indefinida: buscar la función que, al derivarla, da la que tienes; antiderivar. La definida: sumar, calcular un área entre a y b.' },
        { l: 'Resultado', c: ['Una **función + C**', 'Un **número**'], n: 'La indefinida da una función más C; la definida, un número.' }
      ] }
    ] },
    { title: '1. Integral indefinida', scenes: [
      { k: 'formula', h: 'Primitiva', f: ['$\\int f(x)\\,dx = F(x)+C$'], items: [
        { p: 0, t: 'F es primitiva de f si **F′(x) = f(x)**', d: 'Si f es continua en [a, b], es integrable', n: 'F es primitiva de f si la derivada de F es f. La integral de f es F más C. Si f es continua en un intervalo, es integrable.' },
        { p: 0, t: '¿Por qué + C?', d: 'La derivada de una constante es 0: x² + 5 y x² − 3 tienen la misma derivada 2x. Todas las primitivas se diferencian en una constante', c: 'hi', n: '¿Por qué más C? Porque la derivada de una constante es cero: x al cuadrado más 5 y x al cuadrado menos 3 tienen la misma derivada, 2x. Todas las primitivas se diferencian en una constante: la constante de integración.' }
      ] },
      { k: 'list', h: 'Linealidad', items: [
        { t: '$\\int (f \\pm g)\\,dx = \\int f\\,dx \\pm \\int g\\,dx$', n: 'Propiedades de linealidad. La integral de una suma o resta es la suma o resta de integrales.' },
        { t: '$\\int k\\, f\\,dx = k \\int f\\,dx$ (las constantes salen fuera)', n: 'Y las constantes salen fuera.' },
        { t: 'Ejemplos: ∫(3x + 5) dx = 3x²/2 + 5x + C · ∫(2eˣ + x) dx = 2eˣ + x²/2 + C', n: 'Ejemplos: integral de 3x más 5, igual a 3 x al cuadrado medios más 5x más C. Integral de 2 e elevado a x más x: 2 e a la x más x al cuadrado medios más C.' }
      ] },
      { k: 'table', h: 'Tabla de integrales inmediatas (formulario del curso)', cols: ['#', 'Inmediata', 'Generalizada (con f′ al lado)'], items: [
        { c: ['0', '∫k dx = kx + C', '—'], n: 'La tabla de inmediatas del formulario del curso. La columna de la derecha es la misma regla con una función dentro: las inmediatas generalizadas. Sirven si al lado está su derivada. Es la regla de la cadena al revés. Cero: integral de una constante, k x.' },
        { c: ['1', '∫xᵏ dx = xᵏ⁺¹/(k+1) + C, k ≠ −1', '∫fᵏ·f′ dx = fᵏ⁺¹/(k+1) + C'], n: 'Uno, potencias: x elevado a k más 1, entre k más 1, para k distinto de menos 1.' },
        { c: ['2', '∫1/x dx = ln|x| + C', '∫f′/f dx = ln|f| + C'], n: 'Dos: uno entre x, logaritmo neperiano del valor absoluto de x. Generalizada: f prima entre f, logaritmo de f.' },
        { c: ['3', '∫eˣ dx = eˣ + C', '∫e^f·f′ dx = e^f + C'], n: 'Tres: e a la x, e a la x.' },
        { c: ['4', '∫aˣ dx = aˣ/ln a + C', '∫a^f·f′ dx = a^f/ln a + C'], n: 'Cuatro: a a la x, entre logaritmo de a.' },
        { c: ['5', '∫cos x dx = sin x + C', '∫cos(f)·f′ dx = sin(f) + C'], n: 'Cinco: coseno, da seno.' },
        { c: ['6', '∫sin x dx = −cos x + C', '∫sin(f)·f′ dx = −cos(f) + C'], n: 'Seis: seno, da menos coseno.' },
        { c: ['7', '∫1/cos²x dx = tan x + C', '∫f′/cos²(f) dx = tan(f) + C'], n: 'Siete: uno entre coseno al cuadrado, tangente.' },
        { c: ['8', '∫1/(a² + x²) dx = (1/a)·arctan(x/a) + C', '∫f′/(a² + f²) dx = (1/a)·arctan(f/a) + C'], n: 'Y ocho: uno entre a al cuadrado más x al cuadrado, uno entre a por arcotangente de x entre a.' }
      ] },
      { k: 'calc', h: 'El truco de las generalizadas: "falta un número"', given: '$\\int \\frac{x^3}{1+x^4}\\,dx$', items: [
        { d: 'Mira la derivada de lo de dentro', t: '(1 + x⁴)′ = 4x³ → te **falta un 4**', n: 'El truco para las generalizadas: falta un número. Integral de x al cubo entre 1 más x a la cuarta. La derivada de 1 más x a la cuarta es 4 x al cubo. Tienes x al cubo: te falta un 4.' },
        { d: 'Multiplica y divide', t: '(1/4) ∫ 4x³/(1 + x⁴) dx', n: 'Multiplicas y divides por 4: un cuarto por la integral de 4 x al cubo entre 1 más x a la cuarta.' },
        { d: 'Inmediata nº 2', t: '= **(1/4)·ln(1 + x⁴) + C**', n: 'Ahora es f prima entre f: un cuarto por logaritmo de 1 más x a la cuarta, más C. Ojo: solo puedes inventar constantes, nunca x.' }
      ], res: 'Más ejemplos: ∫x·e^(−x²) dx = −(1/2)e^(−x²) + C · ∫sin³x·cos x dx = sin⁴x/4 + C · ∫2x(x² + 1)³ dx = (x² + 1)⁴/4 + C',
        outro: 'Más ejemplos de tus apuntes: x por e a la menos x cuadrado da menos un medio de e a la menos x cuadrado. Seno al cubo por coseno da seno a la cuarta entre 4. Y 2x por x cuadrado más 1 al cubo da x cuadrado más 1 a la cuarta, entre 4.' }
    ] },
    { title: '2. Métodos de integración', scenes: [
      { k: 'calc', h: 'Racionales P(x)/Q(x): si grado de arriba ≥ grado de abajo, primero divide', given: '$\\int \\frac{x^3}{x+1}\\,dx$', items: [
        { d: 'División', t: 'x³/(x + 1) = x² − x + 1 − 1/(x + 1)', n: 'Integrales racionales, polinomio entre polinomio. Si el grado de arriba es mayor o igual que el de abajo, primero divides: cociente más resto entre divisor. Ejemplo: x al cubo entre x más 1 es x cuadrado menos x más 1, menos 1 entre x más 1.' },
        { d: 'Integra cada trozo', t: '= **x³/3 − x²/2 + x − ln|x + 1| + C**', n: 'Integras cada trozo: x al cubo tercios, menos x cuadrado medios, más x, menos logaritmo de x más 1, más C.' }
      ] },
      { k: 'formula', h: 'Integración por partes', f: ['$\\int u\\,dv = u\\cdot v-\\int v\\,du$'], items: [
        { p: 0, t: 'Cuando tienes un **producto de dos funciones de distinto tipo**', d: 'Sale de la derivada de un producto', n: 'Integración por partes: integral de u dv igual a u por v menos integral de v du. Sale de la derivada de un producto, y se usa cuando tienes un producto de dos funciones de distinto tipo.' },
        { p: 0, t: 'u = lo que **se simplifica al derivar**', d: 'Los polinomios bajan de grado; ln x se vuelve 1/x', c: 'hi', tag: 'regla mental', n: 'La regla mental para elegir: u es lo que se simplifica al derivar. Los polinomios bajan de grado, y el logaritmo se vuelve uno entre x.' }
      ] },
      { k: 'table', h: 'Cómo elegir u y dv', cols: ['Tipo de integral', 'u', 'dv'], items: [
        { c: ['Polinomio · eᵃˣ', 'P(x)', 'eᵃˣ dx'], n: 'Cómo elegir. Polinomio por exponencial: u el polinomio.' },
        { c: ['Polinomio · sin o cos', 'P(x)', 'sin(ax+b) dx o cos(ax+b) dx'], n: 'Polinomio por seno o coseno: u el polinomio.' },
        { c: ['Polinomio · ln x', '**ln x**', 'P(x) dx'], n: 'Polinomio por logaritmo: aquí u es el logaritmo.' },
        { c: ['eˣ · sin o cos', 'da igual', 'da igual (partes **dos veces** y despejas la integral)'], n: 'Y exponencial por seno o coseno: da igual; aplicas partes dos veces y despejas la integral.' }
      ] },
      { k: 'calc', h: 'Ejemplo: ∫x·eˣ dx por partes', given: 'u = x · dv = eˣ dx', items: [
        { d: 'Derivar u e integrar dv', t: 'du = dx · v = eˣ', n: 'Ejemplo: integral de x por e a la x. u igual a x, dv igual a e a la x dx. Derivas u: du igual a dx. Integras dv: v igual a e a la x.' },
        { d: 'Aplicar la fórmula', t: 'x·eˣ − ∫eˣ dx', n: 'Aplicas: x por e a la x, menos la integral de e a la x.' },
        { d: 'Resultado', t: '= **eˣ(x − 1) + C**', n: 'Resultado: e a la x por x menos 1, más C. Si el polinomio es de grado 2, aplicas partes dos veces.' }
      ] },
      { k: 'flow', h: 'Cambio de variable (sustitución)', items: [
        { s: '1', t: 'Elige t', d: 't = (trozo de x), p. ej. t = eˣ o t = x − 4', n: 'El cambio de variable: sustituyes un trozo molesto por t para que la integral quede más fácil. Uno: elige t, por ejemplo e a la x, o x menos 4.' },
        { s: '2', t: 'dx en función de dt', d: 'Deriva: dt = t′(x) dx', n: 'Dos: calcula dx en función de dt, derivando.' },
        { s: '3', t: 'Sustituye todo', d: 'No puede quedar **ninguna x**', n: 'Tres: sustituye todo. No puede quedar ninguna x.' },
        { s: '4', t: 'Integra en t', d: '', n: 'Cuatro: integra en t.' },
        { s: '5', t: '**Deshaz el cambio**', d: 'Error típico: olvidarlo', n: 'Y cinco: deshaz el cambio, vuelve a x. El error típico es olvidarlo.' }
      ] },
      { k: 'calc', h: 'Ejemplo: ∫eˣ/(1 + eˣ) dx con t = eˣ', given: 't = eˣ → dt = eˣ dx', items: [
        { d: 'Sustituir', t: '∫dt/(1 + t)', n: 'Ejemplo: integral de e a la x entre 1 más e a la x. Cambio t igual a e a la x; dt igual a e a la x dx, que justo está arriba. Queda la integral de dt entre 1 más t.' },
        { d: 'Integrar', t: 'ln(1 + t)', n: 'Integras: logaritmo de 1 más t.' },
        { d: 'Deshacer el cambio', t: '= **ln(1 + eˣ) + C**', n: 'Y deshaces el cambio: logaritmo de 1 más e a la x, más C.' }
      ] }
    ] },
    { title: '3. Integral definida y áreas', scenes: [
      { k: 'formula', h: 'Regla de Barrow (la que usas para calcular)', f: ['$\\int_a^b f(x)\\,dx = \\Big[F(x)\\Big]_a^b = F(b)-F(a)$'], items: [
        { p: 0, t: 'Idea: rectángulos cada vez más finos (Cauchy)', d: 'Si f ≥ 0 → **área** bajo la curva · si f ≤ 0 → **menos** el área · si cambia de signo → partir por los cortes', n: 'La integral definida. Idea: partes el área en rectángulos cada vez más finos; si la suma superior y la inferior tienden al mismo número, esa es la integral, de Cauchy. Si f es positiva, es el área bajo la curva; si es negativa, sale menos el área; y si cambia de signo, hay que partir por los cortes con el eje.' },
        { p: 0, t: 'Teorema fundamental del cálculo', d: 'F(x) = ∫ₐˣ f(t) dt es continua y, si f es continua, F′(x) = f(x): integrar y derivar son inversas', n: 'El teorema fundamental del cálculo: la función integral es continua y, si f es continua, su derivada es f. Integrar y derivar son operaciones inversas. Y para calcular usas la regla de Barrow: F de b menos F de a.' },
        { p: 0, t: 'Propiedades', d: '∫ₐᵃ f = 0 · cambiar los límites cambia el signo · se puede partir en c · constantes fuera · **sin + C**', c: 'hi', n: 'Propiedades: la integral de a a a es cero; cambiar el orden de los límites cambia el signo; puedes partir en un punto intermedio; las constantes salen fuera; si f es positiva la integral es positiva; y en la definida no se pone más C, porque se cancela.' }
      ], cols: 3 },
      { k: 'graph', h: 'Área tipo I (Pr. 5): y = 3x² − 3 entre x = −2 y x = 2', ax: { x: [-2.4, 2.4], y: [-4, 10], xl: 'x', yl: 'y', xt: [[-2, '−2'], [-1, '−1'], [1, '1'], [2, '2']], yt: [[-3, '−3'], [9, '9']] },
        items: [
          { g: [{ ln: curve(f1, -2.15, 2.15), c: 'tc', w: 3, lab: 'y = 3x² − 3', at: [0.9, 8], dx: 0 }], t: 'Paso 1: cortes con el eje, f(x) = 0 → **x = ±1**.', n: 'Área tipo uno, entre f, el eje x y dos rectas verticales. Ejemplo de la práctica 5: y igual a 3 x cuadrado menos 3, entre menos 2 y 2. Paso uno: busca dónde f vale cero. 3 x cuadrado menos 3 igual a cero: x igual a más menos 1.' },
          { g: [{ area: areaUnder(f1, -2, -1), c: 'green', op: 0.45, lab: '4', at: [-1.75, 1.6] }, { area: areaUnder(f1, 1, 2), c: 'green', op: 0.45, lab: '4', at: [1.55, 1.6] }], t: 'Con F = x³ − 3x: [−2, −1] = **4** y [1, 2] = **4**.', n: 'Paso dos: integra cada trozo. Primitiva, x al cubo menos 3x. De menos 2 a menos 1, sale 4. De 1 a 2, también 4.' },
          { g: [{ area: areaUnder(f1, -1, 1), c: 'red', op: 0.4, lab: '−4 → 4', at: [-0.35, -1.6] }], t: '[−1, 1] = **−4** → en valor absoluto **4**.', n: 'De menos 1 a 1, la curva está por debajo del eje: sale menos 4. En valor absoluto, 4.' },
          { g: [{ tx: 'Área = 4 + 4 + 4 = 12 u²', at: [-2.2, 9] }], t: '**Área = 12 u²**. De golpe de −2 a 2 sale 4: **mal**.', n: 'Paso tres: suma los valores absolutos. Área: 12 unidades cuadradas. Si integras de golpe de menos 2 a 2, sale 4, que está mal: el trozo negativo resta.' }
        ] },
      { k: 'graph', h: 'Área tipo II (Pr. 5): entre y = 2x + 5 e y = x² + 2', ax: { x: [-2, 4], y: [0, 14], xl: 'x', yl: 'y', xt: [[-1, '−1'], [3, '3']], yt: [[3, '3'], [11, '11']] },
        items: [
          { g: [{ ln: curve(ln2, -2, 4, 2), c: 'blue', w: 3, lab: 'y = 2x + 5', at: [-1.9, 2.6], dx: 0 }, { ln: curve(par, -2.4, 3.4), c: 'red', w: 3, lab: 'y = x² + 2', at: [2.6, 13.2], dx: -70 }], t: 'Paso 1: iguala → x² − 2x − 3 = 0 → **x = −1** y **x = 3**.', n: 'Área tipo dos, entre dos funciones. Ejemplo de la práctica 5: y igual a 2x más 5, una recta, e y igual a x cuadrado más 2, una parábola. Paso uno: igualas. x cuadrado menos 2x menos 3 igual a cero: cortes en menos 1 y en 3.' },
          { g: [{ area: [...curve(ln2, -1, 3, 2), ...curve(par, 3, -1, 40)], c: 'tc', op: 0.35, lab: '32/3 u²', at: [0.4, 6.5] }, { pt: [-1, 3], c: 'ink' }, { pt: [3, 11], c: 'ink' }], t: 'Paso 2: **arriba − abajo**: ∫₋₁³ (−x² + 2x + 3) dx = 9 − (−5/3) = **32/3 u²**.', n: 'Paso dos: integra la de arriba menos la de abajo entre los cortes. Arriba está la recta. Recta menos parábola: menos x cuadrado más 2x más 3. Integral de menos 1 a 3: 9 menos menos cinco tercios, 32 tercios de unidades cuadradas.' }
        ] }
    ] },
    { title: '4. Aplicaciones económicas', scenes: [
      { k: 'formula', h: '1. De marginal a total', f: ['$CT(q)=\\int CMg(q)\\,dq$', '$I(q)=\\int IMg(q)\\,dq$', '$B(q)=I(q)-CT(q)$'], items: [
        { p: [0, 1], t: 'Marginal = derivada del total → para volver, **integras el marginal**', d: 'Y usas un dato para encontrar C', n: 'Aplicaciones económicas. Una: de marginal a total. El marginal es la derivada del total; para volver al total, integras el marginal y usas un dato para encontrar C.' },
        { p: 0, t: 'Los **costes fijos desaparecen** al derivar', d: 'Se recuperan con CT(0) = CF. La C de integración **no siempre es igual al CF**: depende de la primitiva', c: 'err', n: 'Ojo: al derivar, los costes fijos desaparecen, porque son constantes. Se recuperan con el dato CT de cero igual a costes fijos. Y la C de integración no siempre es igual al coste fijo: depende de la primitiva.' }
      ], cols: 2 },
      { k: 'calc', h: 'Ejemplo de la teoría: CMg = e^(0,2q) y CT(0) = 110', given: '$CMg = e^{0{,}2q}$', items: [
        { d: 'Primitiva', t: 'CT = (1/0,2)·e^(0,2q) + C = 5e^(0,2q) + C', n: 'Ejemplo de la teoría. Coste marginal, e elevado a 0,2q, y coste total en cero, 110. Primitiva: uno entre 0,2 por e a la 0,2q, que es 5 e a la 0,2q, más C.' },
        { d: 'Usar el dato', t: 'CT(0) = 5 + C = 110 → **C = 105**', n: 'Dato: en q igual a cero, e a la cero es 1, así que CT de cero es 5 más C, igual a 110. C igual a 105.' },
        { d: 'Resultado', t: '**CT(q) = (1/0,2)·e^(0,2q) + 105** (respuesta A)', n: 'Resultado: CT igual a uno entre 0,2 por e a la 0,2q, más 105. Respuesta A. Fíjate: C es 105, no 110.' }
      ] },
      { k: 'formula', h: '2. Excedente del consumidor y del productor', f: ['$EC=\\int_0^{q_e}(D(q)-p_e)\\,dq$', '$EP=\\int_0^{q_e}(p_e-S(q))\\,dq$'], items: [
        { p: 0, t: '**EC**: lo que estaban dispuestos a pagar − lo que pagan', d: 'Área **entre la demanda y el precio** de equilibrio', n: 'Dos: excedentes. El excedente del consumidor es lo que los consumidores estaban dispuestos a pagar menos lo que pagan: el área entre la demanda y el precio de equilibrio.' },
        { p: 1, t: '**EP**: lo que reciben − el mínimo al que estaban dispuestos a vender', d: 'Área **entre el precio y la oferta**', n: 'El del productor: lo que reciben menos el mínimo al que estaban dispuestos a vender. El área entre el precio y la oferta.' },
        { p: [0, 1], t: 'Pasos: (1) D = S → qₑ · (2) pₑ = D(qₑ) · (3) integra', d: 'Teoría: D = 9 − q/10, S = q/10 + 7 → qₑ = 10, pₑ = 8 → EP = ∫₀¹⁰ (1 − q/10) dq = **5** (respuesta D)', c: 'hi', n: 'Pasos: igualas demanda y oferta para sacar la cantidad de equilibrio; el precio de equilibrio es la demanda en esa cantidad; e integras. Ejemplo de la teoría: demanda 9 menos q décimos, oferta q décimos más 7: equilibrio en 10 y precio 8. Excedente del productor: integral de 0 a 10 de 1 menos q décimos, 10 menos 5, igual a 5. Respuesta D.' }
      ], cols: 3 },
      { k: 'graph', h: 'Ejemplo Pr. 5: D = 100 − q², S = 52 + 2q', ax: { x: [0, 10.5], y: [0, 110], xl: 'q', yl: 'p', xt: [[6, '6']], yt: [[52, '52'], [64, '64'], [100, '100']] },
        items: [
          { g: [{ ln: curve(D, 0, 10), c: 'blue', w: 3, lab: 'D = 100 − q²', at: [7.4, 52], dx: 6 }, { ln: curve(S, 0, 10, 2), c: 'red', w: 3, lab: 'S = 52 + 2q', at: [8.2, 68.4], dx: 4, dy: -6 }], t: 'q² + 2q − 48 = 0 → **qₑ = 6**, **pₑ = 64**.', n: 'El ejemplo de la práctica 5. Demanda, 100 menos q cuadrado; oferta, 52 más 2q. Igualando: q cuadrado más 2q menos 48 igual a cero. Cantidad de equilibrio, 6; precio, 100 menos 36, 64.' },
          { g: [{ area: [...curve(D, 0, 6, 30), [0, 64]], c: 'blue', op: 0.3, lab: 'EC = 144', at: [0.6, 76] }, { ln: [[0, 64], [6, 64]], c: 'ink', w: 1.5, dash: true }], t: 'EC = ∫₀⁶ (36 − q²) dq = 216 − 72 = **144**.', n: 'Excedente del consumidor: demanda menos precio, 100 menos q cuadrado menos 64, que es 36 menos q cuadrado. Integral de 0 a 6: 216 menos 72, 144.' },
          { g: [{ area: [[0, 64], [6, 64], [0, 52]], c: 'red', op: 0.3, lab: 'EP = 36', at: [0.6, 57] }, { pt: [6, 64], c: 'ink', guide: true }], t: 'EP = ∫₀⁶ (12 − 2q) dq = 72 − 36 = **36**.', n: 'Excedente del productor: precio menos oferta, 64 menos 52 menos 2q, que es 12 menos 2q. Integral de 0 a 6: 72 menos 36, 36.' }
        ] },
      { k: 'list', h: '3. Acumulación a lo largo del tiempo: integra la tasa entre t₁ y t₂', items: [
        { t: 'Mantenimiento C(t) = 20t + 100: ¿cuándo se acumulan 750 €?', d: '∫₀ᵀ (20t + 100) dt = 10T² + 100T = 750 → T² + 10T − 75 = 0 → **T = 5 años** (respuesta C)', n: 'Tres: acumulación en el tiempo. Si te dan una tasa, por año o por semana, lo acumulado entre dos momentos es la integral de la tasa. Mantenimiento de 20t más 100 al año: ¿cuándo se acumulan 750 euros? Integral de 0 a T: 10 T cuadrado más 100 T, igual a 750. T cuadrado más 10 T menos 75 igual a cero: T igual a 5 años. Respuesta C.' },
        { t: 'Ingresos I′(t) = 9√t entre t = 4 y t = 8', d: '[6t^(3/2)]₄⁸ = 6·(22,63 − 8) ≈ **87,76 u.m.**', n: 'Ingresos a ritmo de 9 por raíz de t, entre 4 y 8: primitiva 6 t elevado a tres medios; 6 por 22,63 menos 8: unas 87,76 unidades monetarias.' },
        { t: 'Ventas v′(t) = −20t² + 400t: en 3 semanas', d: '∫₀³ = −180 + 1.800 = **1.620 unidades**', n: 'Ventas a ritmo de menos 20 t cuadrado más 400 t: en 3 semanas, menos 180 más 1.800, 1.620 unidades.' },
        { t: '"¿En cuántos años se agotan las reservas?"', d: 'Iguala ∫₀ᵀ (consumo) dt a las reservas y despeja T (con exponenciales, usa ln)', n: 'Y si te preguntan en cuántos años se agotan unas reservas: igualas la integral del consumo de 0 a T a las reservas y despejas T; con exponenciales, usando logaritmos.' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      { k: 'errors', items: [
        { bad: 'Olvidar + C en la indefinida o ponerlo en la definida', good: 'Indefinida: **siempre**. Definida: **nunca**', n: 'Errores habituales. El más C: en la indefinida, siempre; en la definida, nunca.' },
        { bad: 'Integrar de golpe un área que cambia de signo', good: '**Parte en los cortes con el eje** y suma valores absolutos', n: '¿Por qué el área sale negativa o pequeña? Porque no partiste en los cortes con el eje.' },
        { bad: 'Tomar C = coste fijo directamente', good: 'Usa **CT(0) = CF** en la primitiva: con e^(0,2q), C = 105, no 110', n: 'Tomar C igual al coste fijo: usa el dato en la primitiva.' },
        { bad: 'Olvidar deshacer el cambio de variable', good: 'Vuelve **a x** al final', n: 'Y olvidar deshacer el cambio de variable.' }
      ] },
      M('∫x³/(1 + x⁴) dx =', ['ln(1 + x⁴) + C', '(1/4)·ln(1 + x⁴) + C', '4·ln(1 + x⁴) + C', 'x⁴/4 · ln(1 + x⁴) + C'], 1, 'Falta un 4: **(1/4)·ln(1 + x⁴) + C**.'),
      M('CMg = e^(0,2q) y CT(0) = 110. El coste total es:', ['5e^(0,2q) + 110', '5e^(0,2q) + 105', '0,2e^(0,2q) + 110', 'e^(0,2q) + 109'], 1, 'CT(0) = 5 + C = 110 → **C = 105**.'),
      M('D = 9 − q/10 y S = q/10 + 7. El excedente del productor es:', ['10', '8', '20', '5'], 3, 'qₑ = 10, pₑ = 8 → EP = ∫₀¹⁰ (1 − q/10) dq = **5**.'),
      Q('Área entre y = 3x² − 3, el eje X, x = −2 y x = 2.', 'Partiendo en x = ±1: 4 + |−4| + 4 = **12 u²** (de golpe saldría 4, mal).', { rv: true }),
      Q('Mantenimiento C(t) = 20t + 100. ¿En cuántos años se acumulan 750 €?', '10T² + 100T = 750 → **T = 5 años**.', { rv: true }),
      { k: 'recap', core: 'Tema 3', items: [
        { t: 'Integrar = derivar al revés; indefinida + C, definida un número', n: 'Recapitulamos. Integrar es derivar al revés: la indefinida da una función más C; la definida, un número.' },
        { t: 'Generalizadas: "falta un número" (solo constantes)', n: 'Inmediatas generalizadas con el truco de falta un número.' },
        { t: 'Racionales: dividir · partes: u se simplifica al derivar · cambio: deshacerlo', n: 'Racionales, divide; partes, u lo que se simplifica; cambio de variable, deshazlo.' },
        { t: 'Áreas: partir en los cortes; entre curvas, arriba − abajo', n: 'Áreas: parte en los cortes y, entre curvas, arriba menos abajo.' },
        { t: 'Marginal → total con dato CT(0) · EC y EP · acumulación = ∫ de la tasa', n: 'Y aplicaciones: de marginal a total con el dato inicial, excedentes y acumulación. Último tema: ecuaciones diferenciales.' }
      ] }
    ] }
  ]
});
}
