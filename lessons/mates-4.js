{
const { Q, M } = A.LX;
const curve = (f, a, b, k = 60) => Array.from({ length: k + 1 }, (_, i) => { const x = a + (b - a) * i / k; return [x, f(x)]; });
const pr = t => 15 - 12 * Math.exp(-3 * t);
const ux = t => 5 + 45 * Math.exp(2 * t);
const c6 = t => 10000 * Math.exp(0.06 * t), c3 = t => 10000 * Math.exp(0.03 * t);
A.lesson('mates', 4, {
  short: 'Ecuaciones diferenciales',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Matemàtiques II · Tema 4', h: 'Ecuaciones diferenciales', sub: 'Te dicen cómo cambia algo: encuentra la función', meta: 'Concepto, orden y grado · separables · lineales de 1er orden (y = u·v y y′ + Ay = B) · 2º orden con coeficientes constantes · ajuste del precio, interés continuo y Phillips · chuleta final',
        intro: 'Tema 4, el último: ecuaciones diferenciales. Suenan a mucho, pero en el curso hay solo tres tipos y cada uno tiene su receta. Vamos receta a receta, con los ejemplos de tus apuntes.' },
      { k: 'idea', label: 'La idea', text: 'Normalmente conoces una función y calculas su derivada. Aquí es **al revés**: te dicen **cómo cambia** algo (su derivada) y tienes que averiguar **la función**. Analogía: sabes que tus ahorros crecen un 5 % al año y quieres la fórmula de cuánto tendrás en cada momento.', src: 'Tus apuntes · Tema 4',
        n: 'La idea. Normalmente conoces una función y calculas su derivada. Aquí es al revés: te dicen cómo cambia algo, su derivada, y tienes que averiguar la función. La analogía de tus apuntes: sabes que tus ahorros crecen un 5 por ciento al año y quieres la fórmula de cuánto tendrás en cada momento.' },
      { k: 'flow', h: 'Mapa del tema: ¿qué EDO tengo delante?', items: [
        { s: '1', t: '¿Tiene y″?', d: 'Sí → **2º orden** con coeficientes constantes (4.4)', n: 'Antes de nada, el mapa del tema, que es la primera duda típica: ¿cómo sé qué tipo de EDO es? Pregunta uno: ¿tiene y segunda? Entonces es de segundo orden, apartado 4.4.' },
        { s: '2', t: '¿Puedo separar x e y?', d: 'Sí → **separable** (4.2)', n: 'Pregunta dos: ¿puedo separar las x a un lado y las y al otro? Entonces es separable, apartado 4.2.' },
        { s: '3', t: '¿Es y′ + f(x)·y = g(x)?', d: 'Sí → **lineal de 1er orden** (4.3)', n: 'Pregunta tres: ¿tiene la forma y prima más f de x por y igual a g de x? Entonces es lineal de primer orden, apartado 4.3.' }
      ] }
    ] },
    { title: '4.1 Concepto y tipos de solución', scenes: [
      { k: 'formula', h: 'Ecuación diferencial', f: ['$F(x,\\,y,\\,y\',\\,y\'\',\\,\\dots)=0$'], items: [
        { p: 0, t: 'Relaciona x, una función y(x) y sus derivadas', d: '**EDO** (ordinaria): una sola variable x, lo que estudiamos · **EDP** (en derivadas parciales): varias variables', n: 'Una ecuación diferencial relaciona x, una función y de x y sus derivadas. Si hay una sola variable, x, es una EDO, ecuación diferencial ordinaria: es lo que estudiamos. Si hay varias variables, es una EDP, en derivadas parciales.' },
        { p: 0, t: '**Orden** = la derivada más alta · **grado** = el exponente de esa derivada', d: '(y″)³ + 2x(y′)⁴ − xy = 0 → **orden 2, grado 3**', c: 'hi', n: 'Dos palabras clave. Orden: la derivada más alta que aparece. Grado: el exponente de esa derivada más alta. Ejemplo: y segunda al cubo, más 2x por y prima a la cuarta, menos x y, igual a cero. La más alta es y segunda: orden 2. Está elevada al cubo: grado 3. Ojo, el 4 de y prima no cuenta para el grado.' }
      ] },
      { k: 'cards', h: 'Tres tipos de solución', items: [
        { t: 'General', d: 'Todas las soluciones, con **tantas constantes** (C₁, C₂…) **como el orden**', n: 'Tipos de solución. La general: todas las soluciones, con tantas constantes como el orden. Orden 1, una constante; orden 2, dos.' },
        { t: 'Particular', d: 'Una concreta, obtenida con **condiciones iniciales** (tantas como el orden), p. ej. y(0) = 1', n: 'La particular: una solución concreta, que sale de la general al usar condiciones iniciales, tantas como el orden. Por ejemplo, y de cero igual a 1.' },
        { t: 'Singular', d: 'No sale de la general (casi no se usa)', n: 'Y la singular, que no sale de la general. Casi no se usa.' }
      ] },
      { k: 'calc', h: 'Comprobar una solución = derivarla y sustituir', given: '$x\\,y\' = 2y$', items: [
        { d: 'Candidata', t: 'y = Cx² → y′ = 2Cx', n: 'Comprobar si algo es solución es fácil: derivas y sustituyes. Ejemplo: x por y prima igual a 2y. Candidata: y igual a C x cuadrado. Su derivada: 2 C x.' },
        { d: 'Sustituir', t: 'x·2Cx = 2Cx² ✓ (lado izquierdo = lado derecho)', n: 'Sustituyes: x por 2Cx es 2C x cuadrado; y 2y es 2C x cuadrado. Coinciden: es solución, y como tiene una constante, es la general.' },
        { d: 'Particular por (1, 2)', t: '2 = C·1² → C = 2 → **y = 2x²**', n: 'Particular que pasa por el punto 1, 2: 2 igual a C por 1. C igual a 2. Solución particular: y igual a 2 x cuadrado.' }
      ] },
      { k: 'idea', x: true, label: 'Explicación complementaria', text: 'Si empiezas desde cero: **y′ = dy/dx** es "cuánto cambia y cuando x cambia un poquito". Resolver la EDO es encontrar **la familia de curvas** cuya pendiente cumple la regla; la condición inicial **elige una curva** de la familia.',
        n: 'Una explicación complementaria, que no está en tus apuntes pero ayuda si empiezas desde cero. y prima, o d y d x, es cuánto cambia y cuando x cambia un poquito. Resolver la EDO es encontrar toda una familia de curvas cuya pendiente cumple la regla: eso es la solución general, con su C. La condición inicial elige una curva concreta de la familia: la particular.' }
    ] },
    { title: '4.2 Variables separables', scenes: [
      { k: 'formula', h: 'EDO de variables separables: y′ = f(x)·g(y)', f: ['$\\dfrac{dy}{dx}=f(x)\\,g(y)\\;\\Longrightarrow\\;\\int\\dfrac{dy}{g(y)}=\\int f(x)\\,dx$'], items: [
        { p: 0, t: 'Todo lo que tiene **y con dy** a un lado; todo lo que tiene **x con dx** al otro; e integras', d: 'Recuerda: y′ = dy/dx y puedes "pasar" el dx multiplicando', n: 'Primera receta: variables separables. La forma es y prima igual a f de x por g de y. Método: todo lo que tiene y, con d y, a un lado; todo lo que tiene x, con d x, al otro; e integras los dos lados. Recuerda que y prima es d y entre d x, y que puedes pasar el d x multiplicando.' },
        { p: 0, t: 'La constante puede **"cambiar de forma"** (C, 2C, e^C = K)', d: 'Es normal: sigue siendo una constante cualquiera', c: 'hi', n: 'Ojo: después de integrar, la constante puede cambiar de forma. C, 2C, e elevado a C, que llamamos K. Es normal: sigue siendo una constante cualquiera.' }
      ] },
      { k: 'calc', h: 'Ejemplo: y′ + 3xy = 0', given: '$y\' + 3xy = 0$', items: [
        { d: 'Despejar y′', t: 'dy/dx = −3xy', n: 'Ejemplo de tus apuntes: y prima más 3 x y igual a cero. Despeja y prima: d y d x igual a menos 3 x y.' },
        { d: 'Separar', t: 'dy/y = −3x dx', n: 'Separa: la y con d y, dividiendo; la x con d x, multiplicando. d y entre y igual a menos 3x d x.' },
        { d: 'Integrar', t: 'ln y = −3x²/2 + C', n: 'Integra: a la izquierda, logaritmo de y; a la derecha, menos 3 x cuadrado medios, más C.' },
        { d: 'Despejar y', t: '**y = K·e^(−3x²/2)** (K = e^C)', n: 'Despeja y con la exponencial: y igual a K por e elevado a menos 3 x cuadrado medios, donde K es e elevado a C. La constante ha cambiado de forma, como te decía.' }
      ] },
      { k: 'calc', h: 'Ejemplo tipo test: 2x²y dy = x⁵(1 + y²) dx', given: '$2x^2y\\,dy = x^5(1+y^2)\\,dx$', items: [
        { d: 'Separar', t: 'Divide entre x² y entre (1 + y²): 2y/(1 + y²) dy = x³ dx', n: 'Un ejemplo tipo test. 2 x cuadrado y d y igual a x a la quinta por 1 más y cuadrado, d x. Separa: divide entre x cuadrado y entre 1 más y cuadrado. Queda 2y entre 1 más y cuadrado, d y, igual a x al cubo d x.' },
        { d: 'Integrar', t: 'Izquierda: f′/f → ln(1 + y²) · derecha: x⁴/4', n: 'Integra. A la izquierda tienes f prima entre f: la derivada de 1 más y cuadrado es 2y. Da logaritmo de 1 más y cuadrado. A la derecha, x a la cuarta entre 4.' },
        { d: 'Resultado', t: 'ln(1 + y²) = x⁴/4 + C ⇔ **(1/2)·ln(y² + 1) = x⁴/8 + C** (respuesta A)', n: 'Resultado: logaritmo de 1 más y cuadrado igual a x a la cuarta entre 4 más C. Que es lo mismo que un medio de logaritmo de y cuadrado más 1, igual a x a la cuarta entre 8 más C, dividiendo todo entre 2. Respuesta A. En el test, la solución puede venir escrita de otra forma equivalente.' }
      ] }
    ] },
    { title: '4.3 Lineales de primer orden', scenes: [
      { k: 'formula', h: 'EDO lineal de primer orden', f: ['$y\' + f(x)\\,y = g(x)$'], items: [
        { p: 0, t: 'Primero ponla **siempre** en esta forma', d: 'Divide si delante de y′ hay algo, para identificar f y g', c: 'err', n: 'Segunda receta: lineales de primer orden. Forma: y prima más f de x por y, igual a g de x. Primero ponla siempre en esta forma: si delante de y prima hay algo, divide. Así identificas bien f y g. No hacerlo es uno de los errores que restan puntos.' },
        { p: 0, t: 'Atajos: si **g(x) = 0** (homogénea) → separable · si **g = k·f** (proporcionales) → también separable', n: 'Dos atajos. Si g es cero, es homogénea, y es separable. Si g es proporcional a f, también es separable.' }
      ] },
      { k: 'flow', h: 'Método del curso: cambio y = u·v', items: [
        { s: '1', t: 'u′ + f(x)·u = 0', d: 'Es separable. Toma una u **sin constante**', n: 'El método del curso: el cambio y igual a u por v. Paso uno: resuelve u prima más f por u igual a cero. Es separable. Toma una u sin constante.' },
        { s: '2', t: 'u·v′ = g(x)', d: 'v′ = g/u → v = ∫(g/u) dx **+ C**', n: 'Paso dos: resuelve u por v prima igual a g. v prima es g entre u; integras y aquí sí pones la constante C.' },
        { s: '3', t: 'y = u·v', d: 'Multiplica y ya está', n: 'Paso tres: la solución es u por v.' }
      ] },
      { k: 'formula', h: 'Fórmula directa equivalente', f: ['$y=e^{-\\int f(x)dx}\\left(\\int g(x)\\,e^{\\int f(x)dx}\\,dx+C\\right)$'], items: [
        { p: 0, t: 'Es lo mismo que y = u·v escrito de golpe', d: 'u = e^(−∫f) y v = ∫(g/u) + C', n: 'Hay una fórmula directa equivalente: y igual a e elevado a menos la integral de f, por la integral de g por e elevado a la integral de f, más C. Es exactamente lo mismo que u por v, escrito de golpe: u es e elevado a menos la integral de f.' }
      ] },
      { k: 'key', term: 'Coeficientes constantes: y′ + A·y = B', def: '$y(t)=\\dfrac{B}{A}+C\\,e^{-At}$', items: [
        { t: '**B/A es el equilibrio**', n: 'El caso más usado en economía, coeficientes constantes: y prima más A por y igual a B. La solución es B entre A, más C por e elevado a menos A t. Apréndetela. B entre A es el equilibrio.' },
        { t: 'C·e^(−At): cómo te **acercas** (A > 0) o te **alejas** (A < 0)', n: 'Y el término C por e a la menos A t es cómo te acercas al equilibrio, si A es positivo, o cómo te alejas, si A es negativo.' }
      ] },
      { k: 'calc', h: 'Ejemplo de la teoría: y′ − y/x = x·cos x', given: 'f(x) = −1/x · g(x) = x·cos x', items: [
        { d: 'Paso 1', t: 'u′ − u/x = 0 → u′ = u/x → **u = x**', n: 'Ejemplo de la teoría: y prima menos y entre x igual a x coseno de x. Ya está en forma estándar: f es menos 1 entre x, g es x coseno de x. Paso uno: u prima igual a u entre x. Separando, la solución sin constante es u igual a x.' },
        { d: 'Paso 2', t: 'x·v′ = x·cos x → v′ = cos x → **v = sin x + C**', n: 'Paso dos: u por v prima igual a g: x por v prima igual a x coseno de x. v prima es coseno de x; v es seno de x más C.' },
        { d: 'Paso 3', t: '**y = x·(sin x + C)**', n: 'Paso tres: y igual a u por v, x por seno de x más C.' }
      ] },
      { k: 'calc', h: 'Ejemplo test: y′ + 3y/x = 1/x', given: 'f(x) = 3/x · g(x) = 1/x', items: [
        { d: 'Paso 1', t: 'u′ = −3u/x → **u = x⁻³**', n: 'Ejemplo test: y prima más 3y entre x igual a 1 entre x. f es 3 entre x; g, 1 entre x. Paso uno: u prima igual a menos 3u entre x. u igual a x elevado a menos 3.' },
        { d: 'Paso 2', t: 'x⁻³·v′ = 1/x → v′ = x² → **v = x³/3 + C**', n: 'Paso dos: x a la menos 3 por v prima igual a 1 entre x. v prima igual a x cuadrado. v igual a x al cubo entre 3, más C.' },
        { d: 'Paso 3', t: 'y = x⁻³·(x³/3 + C) = **1/3 + C/x³** (respuesta A)', n: 'Paso tres: x a la menos 3, por x al cubo tercios más C. Un tercio más C entre x al cubo. Respuesta A.' }
      ] },
      { k: 'calc', h: 'Ejemplo test: y′ + 2xy = x con y(0) = 1', given: 'f(x) = 2x · g(x) = x = (1/2)·f', items: [
        { d: 'Detectar el atajo', t: 'g = (1/2)·f → proporcionales → **separable**', n: 'Otro test: y prima más 2 x y igual a x, con y de cero igual a 1. Fíjate: f es 2x y g es x, la mitad de f. Son proporcionales, así que es separable.' },
        { d: 'General', t: 'y = 1/2 + C·e^(−x²)', n: 'Resolviendo, la solución general es un medio más C por e elevado a menos x cuadrado.' },
        { d: 'Condición', t: 'y(0) = 1/2 + C = 1 → C = 1/2 → **y = (1/2)e^(−x²) + 1/2**', n: 'Condición inicial: en x igual a cero, e a la cero es 1: un medio más C igual a 1. C es un medio. Solución: un medio de e a la menos x cuadrado, más un medio.' }
      ] },
      { k: 'list', x: true, h: 'Tutorial complementario: de dónde sale y = 1/2 + C·e^(−x²)', items: [
        { t: 'y′ = x − 2xy = x·(1 − 2y)', d: 'Saca factor común x: ya se ve la forma f(x)·g(y)', n: 'Un tutorial complementario: tus apuntes dan directamente la general; aquí tienes los pasos intermedios, hechos por mí. y prima igual a x menos 2 x y: saca factor común x, y queda x por 1 menos 2y. Ya es f de x por g de y.' },
        { t: 'dy/(1 − 2y) = x dx → −(1/2)·ln(1 − 2y) = x²/2 + C₁', d: 'A la izquierda falta un −2: la integral es −(1/2)·ln', n: 'Separa: d y entre 1 menos 2y igual a x d x. Integra: a la izquierda falta un menos 2, el truco de falta un número del tema 3, así que sale menos un medio del logaritmo. A la derecha, x cuadrado medios.' },
        { t: '1 − 2y = K·e^(−x²) → y = 1/2 + C·e^(−x²)', d: 'Las constantes cambian de forma (K, C = −K/2)', n: 'Multiplica por menos 2 y aplica la exponencial: 1 menos 2y es K por e a la menos x cuadrado. Despejando, y igual a un medio más C por e a la menos x cuadrado. Las constantes cambian de forma; es normal.' }
      ] }
    ] },
    { title: '4.4 Segundo orden, coeficientes constantes', scenes: [
      { k: 'formula', h: 'y″ + b·y′ + c·y = d (b, c, d números)', f: ['$y = y_H + y_P$', '$r^2+b\\,r+c=0$'], items: [
        { p: 0, t: 'Solución = **parte homogénea + parte particular**', n: 'Tercera receta: segundo orden con coeficientes constantes. y segunda más b y prima más c y, igual a d, donde b, c y d son números. La solución es la parte homogénea más la parte particular.' },
        { p: 1, t: 'Paso 1 · **ecuación característica**: cambia y″ → r², y′ → r, y → 1', d: 'Resuelve la ecuación de 2º grado', c: 'hi', n: 'Paso uno, la homogénea. Escribe la ecuación característica: cambias y segunda por r cuadrado, y prima por r, e y por 1. Queda r cuadrado más b r más c igual a cero. Una ecuación de segundo grado de toda la vida.' }
      ] },
      { k: 'table', h: 'Paso 1 · la homogénea según las raíces', cols: ['Raíces', '$y_H$'], items: [
        { c: ['Dos reales distintas r₁ ≠ r₂', 'A·e^(r₁x) + B·e^(r₂x)'], n: 'Según las raíces. Dos raíces reales distintas: y H es A por e a la r uno x, más B por e a la r dos x.' },
        { c: ['Una doble r', 'A·e^(rx) + **B·x·e^(rx)**'], n: 'Una raíz doble: A por e a la r x, más B por x por e a la r x. Ojo a esa x en el segundo término.' },
        { c: ['Complejas', 'No entra en el curso'], n: 'Raíces complejas: no entran en el curso.' }
      ] },
      { k: 'table', h: 'Paso 2 · la particular: prueba una constante y ajusta', cols: ['Situación', 'Prueba'], items: [
        { c: ['Ninguna raíz es 0', '$y_P$ = α'], n: 'Paso dos, la particular. Prueba una constante y ajusta. Si ninguna raíz es cero: y P igual a alfa.' },
        { c: ['Una raíz es 0', '$y_P$ = α·x'], n: 'Si una raíz es cero: alfa por x.' },
        { c: ['Las dos raíces son 0', '$y_P$ = α·x²'], n: 'Si las dos son cero: alfa por x cuadrado.' }
      ], foot: 'Sustituye $y_P$, $y_P$′, $y_P$″ en la ecuación y despeja α. Con $y_P$ = α: 0 + 0 + c·α = d → α = d/c.', footAt: 2 },
      { k: 'flow', h: 'Paso 3 (si hay condiciones iniciales)', items: [
        { s: '1', t: 'General completa', d: 'y = $y_H$ + $y_P$ **antes** de usar condiciones', n: 'Paso tres, si hay condiciones iniciales. Primero, la general completa: homogénea más particular. Las constantes se calculan siempre al final, sobre la solución general.' },
        { s: '2', t: 'Deriva', d: 'Necesitas y′ para la condición y′(0)', n: 'Segundo, deriva la solución, porque necesitas y prima para la condición de y prima en cero.' },
        { s: '3', t: 'Sistema', d: 'Sustituye y(0) e y′(0) → resuelve A y B', n: 'Tercero, sustituye y de cero e y prima de cero y resuelve el sistema de dos ecuaciones para A y B.' }
      ] },
      { k: 'calc', h: 'Ejemplo de la teoría: y″ − 3y′ + 2y = 4', given: 'b = −3 · c = 2 · d = 4', items: [
        { d: 'Característica', t: 'r² − 3r + 2 = 0 → **r = 1, r = 2**', n: 'Ejemplo de la teoría: y segunda menos 3 y prima más 2y igual a 4. Característica: r cuadrado menos 3r más 2 igual a cero. Raíces 1 y 2, reales distintas.' },
        { d: 'Particular', t: 'Ninguna raíz es 0 → $y_P$ = α → 2α = 4 → **α = 2**', n: 'Particular: ninguna raíz es cero, así que pruebo alfa. Sus derivadas son cero; queda 2 alfa igual a 4. Alfa igual a 2. O directamente d entre c, 4 entre 2.' },
        { d: 'Solución', t: '**y = A·e^(2x) + B·eˣ + 2**', n: 'Solución: A por e a la 2x, más B por e a la x, más 2.' }
      ] },
      { k: 'calc', h: 'Ejemplo Pr. 6: y″ − y′ − 6y = 5 con y(0) = 1, y′(0) = 3', given: 'b = −1 · c = −6 · d = 5', items: [
        { d: 'Raíces', t: 'r² − r − 6 = 0 → **r = 3, r = −2**', n: 'Ejemplo de la práctica 6: y segunda menos y prima menos 6y igual a 5, con y de cero igual a 1 e y prima de cero igual a 3. Característica: r cuadrado menos r menos 6. Raíces 3 y menos 2.' },
        { d: 'Particular', t: 'α = d/c = 5/(−6) = **−5/6**', n: 'Particular: alfa igual a d entre c, 5 entre menos 6, menos cinco sextos.' },
        { d: 'General', t: 'y = A·e^(3x) + B·e^(−2x) − 5/6', n: 'General: A por e a la 3x, más B por e a la menos 2x, menos cinco sextos.' },
        { d: 'Condiciones', t: 'y(0): A + B − 5/6 = 1 → A + B = 11/6 · y′(0): 3A − 2B = 3', x: true, n: 'Condiciones. y de cero: A más B menos cinco sextos igual a 1, así que A más B igual a once sextos. Derivando, y prima es 3A e a la 3x menos 2B e a la menos 2x; en cero, 3A menos 2B igual a 3. Esta derivada la he escrito yo para que veas el paso; tus apuntes dan directamente el sistema.' },
        { d: 'Resultado', t: '**A = 4/3, B = 1/2**', n: 'Resolviendo el sistema: A igual a cuatro tercios, B igual a un medio.' }
      ] },
      { k: 'calc', h: 'Ejemplo Pr. 6 (Phillips): π″ + 4π′ + 4π = 4m', given: 'b = 4 · c = 4 · d = 4m', items: [
        { d: 'Raíces', t: 'r² + 4r + 4 = 0 → **r = −2 doble**', n: 'Otro de la práctica 6, del modelo de Phillips: pi segunda más 4 pi prima más 4 pi igual a 4m. Característica: r cuadrado más 4r más 4, que es r más 2 al cuadrado. Raíz menos 2, doble.' },
        { d: 'Particular', t: '$y_P$ = α → 4α = 4m → **α = m**', n: 'Particular: 4 alfa igual a 4m; alfa igual a m.' },
        { d: 'Solución', t: '**π(t) = A·e^(−2t) + B·t·e^(−2t) + m**', n: 'Solución, con la x, aquí t, en el segundo término por ser raíz doble: A por e a la menos 2t, más B por t por e a la menos 2t, más m.' }
      ] }
    ] },
    { title: '4.5 Aplicaciones económicas', scenes: [
      { k: 'formula', h: '1. Ajuste dinámico del precio', f: ['$\\dfrac{dp}{dt}=k\\,\\big(D(p)-S(p)\\big)$'], items: [
        { p: 0, t: 'El precio **sube** si hay exceso de demanda y **baja** si hay exceso de oferta, proporcionalmente', d: 'k > 0 es la **velocidad de ajuste**', n: 'Aplicaciones económicas. Una: ajuste dinámico del precio. El precio sube si hay exceso de demanda y baja si hay exceso de oferta, proporcionalmente. d p d t igual a k por demanda menos oferta, donde k positivo es la velocidad de ajuste.' }
      ] },
      { k: 'calc', h: 'Ejemplo de la teoría: D = 80 − 4p, S = 2p − 10, k = 0,5', given: 'p(0) = 3', items: [
        { d: '1 · Plantear', t: 'p′ = 0,5·(90 − 6p) → **p′ + 3p = 45** (A = 3, B = 45)', n: 'Ejemplo de la teoría. Demanda, 80 menos 4p; oferta, 2p menos 10; ajuste del 50 por ciento, k igual a 0,5. Demanda menos oferta: 90 menos 6p. p prima igual a 0,5 por eso: 45 menos 3p. En forma estándar, p prima más 3p igual a 45: lineal con A igual a 3 y B igual a 45.' },
        { d: '2 · Resolver', t: 'p(t) = 45/3 + C·e^(−3t) = 15 + C·e^(−3t) · p(0) = 3 → C = −12', n: 'Con la fórmula: B entre A, 15, más C por e a la menos 3t. Condición, p de cero igual a 3: 15 más C igual a 3. C igual a menos 12.' },
        { d: 'Resultado', t: '**p(t) = 15 − 12e^(−3t)**', n: 'Resultado: p de t igual a 15 menos 12 e a la menos 3t.' },
        { d: '3 · Estabilidad', t: 't → ∞: e^(−3t) → 0 → p → **15 = precio de equilibrio** (el de D = S) → **estable**', n: 'Estabilidad: cuando t tiende a infinito, e a la menos 3t tiende a cero, y el precio tiende a 15. Es el precio de equilibrio, el mismo que sale de igualar demanda y oferta. El mercado es estable.' }
      ] },
      { k: 'graph', h: 'Estable vs inestable: el signo del exponente', ax: { x: [0, 2.2], y: [0, 20], xl: 't', yl: 'p', xt: [[1, '1'], [2, '2']], yt: [[3, '3'], [15, '15']] },
        items: [
          { g: [{ ln: [[0, 15], [2.2, 15]], c: 'ink', w: 1.5, dash: true, lab: 'equilibrio p = 15', at: [1.3, 16.6], dx: 0 }], t: 'Equilibrio: D = S → 90 = 6p → **p = 15**.', n: 'Veámoslo en un dibujo. La línea discontinua es el equilibrio, p igual a 15: el precio donde demanda y oferta coinciden.' },
          { g: [{ ln: curve(pr, 0, 2.2), c: 'tc', w: 3, lab: 'p(t) = 15 − 12e^(−3t)', at: [0.55, 9], dx: 0 }, { pt: [0, 3], c: 'ink' }], t: 'Sale de **p(0) = 3** y se acerca a 15: exponente **negativo** (−3t) → **estable**.', n: 'La curva sale de 3, el precio inicial, y se acerca cada vez más a 15 sin pasarse. Es lo que hace el término menos 12 e a la menos 3t: como el exponente es negativo, se va apagando. Estable.' },
          { g: [{ tx: 'Regla rápida: e^(−…t) → estable · e^(+…t) → inestable', at: [0.95, 6], sm: true }], t: 'Exponente **positivo** (e^(2t)) → se dispara → **inestable**.', n: 'Regla rápida de tus apuntes: si el coeficiente del exponente es negativo, converge al equilibrio y es estable. Si es positivo, como e a la 2t, se dispara: inestable.' }
        ] },
      { k: 'graph', h: 'Ejemplo inestable: x′ = 2x − 10 con x(0) = 50', ax: { x: [0, 1.2], y: [0, 520], xl: 't', yl: 'x', xt: [[0.5, '0,5'], [1, '1']], yt: [[50, '50'], [250, '250'], [500, '500']] },
        items: [
          { g: [{ ln: [[0, 5], [1.2, 5]], c: 'ink', w: 1.5, dash: true, lab: 'equilibrio x = 5', at: [0.85, 30], dx: 0 }], t: 'x′ − 2x = −10 → A = −2, B = −10 → B/A = **5**.', n: 'El ejemplo inestable de tus apuntes: x prima igual a 2x menos 10, con x de cero igual a 50. En forma estándar, x prima menos 2x igual a menos 10: A es menos 2 y B, menos 10. Equilibrio, B entre A, 5.' },
          { g: [{ ln: curve(ux, 0, 1.15), c: 'red', w: 3, lab: 'x = 5 + 45e^(2t)', at: [0.55, 300], dx: 0 }, { pt: [0, 50], c: 'ink' }], t: 'x = 5 + 45e^(2t): exponente positivo → **no se estabiliza**.', n: 'Solución: 5 más 45 e a la 2t. Como A es negativo, el exponente es positivo y la curva se aleja del equilibrio cada vez más deprisa: no se estabiliza.' }
        ] },
      { k: 'formula', h: '2. Interés compuesto continuo', f: ['$C\'=i\\,C\\;\\Longrightarrow\\;C(t)=C_0\\,e^{i\\,t}$', '$C(t)=C_0\\,e^{\\int_0^t i(s)ds}$'], items: [
        { p: 0, t: 'El saldo crece **proporcional a sí mismo**: C′ = i·C (separable)', n: 'Dos: interés compuesto continuo. El saldo crece proporcional a sí mismo: C prima igual a i por C. Es separable, y la solución es C cero por e elevado a i t.' },
        { p: 1, t: 'En general, con un interés que cambia: exponente = ∫₀ᵗ i(s) ds', n: 'En general, si el interés cambia con el tiempo, el exponente es la integral de i entre cero y t.' }
      ] },
      { k: 'graph', h: 'Interés continuo: 10.000 € al 6 % y al 3 %', ax: { x: [0, 14.5], y: [0, 25000], xl: 't', yl: 'C (€)', xt: [[7, '7'], [13.5, '13,5']], yt: [[10000, '10.000'], [15000, '15.000']] },
        items: [
          { g: [{ ln: curve(c6, 0, 14), c: 'tc', w: 3, lab: '6 %', at: [12.6, 22500], dx: 0 }, { pt: [7, c6(7)], c: 'ink', guide: true, lab: '15.219,6', dx: -40, dy: -14 }], t: '10.000 € al 6 % durante 7 años → C(7) = 10.000·e^(0,42) ≈ **15.219,6 €**.', n: 'Ejemplo: 10.000 euros al 6 por ciento instantáneo durante 7 años. C de 7 igual a 10.000 por e elevado a 0,42: unos 15.219,6 euros.' },
          { g: [{ ln: curve(c3, 0, 14), c: 'blue', w: 3, lab: '3 %', at: [11.6, 12000], dx: 0 }, { pt: [Math.log(1.5) / 0.03, 15000], c: 'ink', guide: true }], t: '¿Cuándo llega a 15.000 € al 3 %? 1,5 = e^(0,03t) → t = ln(1,5)/0,03 ≈ **13,5 años**.', n: '¿Cuánto tarda en llegar a 15.000 euros al 3 por ciento? 15.000 igual a 10.000 por e a la 0,03t. Divide: 1,5 igual a e a la 0,03t. Toma logaritmos: t igual a logaritmo de 1,5 entre 0,03, unos 13,5 años.' }
        ] },
      { k: 'list', h: '3. Modelo de inflación y paro de Phillips: tres ecuaciones', items: [
        { t: 'p = α − T − βU + hπ', d: 'Phillips con expectativas', n: 'Tres: el modelo de inflación y paro de Phillips. Relaciona la inflación esperada pi, la inflación real p, el paro U, la productividad T y el crecimiento monetario m. Ecuación uno: p igual a alfa menos T menos beta U más h pi. Es la curva de Phillips con expectativas.' },
        { t: 'π′ = j(p − π)', d: 'Expectativas adaptativas', n: 'Ecuación dos: pi prima igual a j por p menos pi. Expectativas adaptativas: si la inflación real supera a la esperada, las expectativas suben.' },
        { t: 'U′ = −k(m − p)', d: 'Política monetaria', n: 'Ecuación tres: U prima igual a menos k por m menos p. Política monetaria.' }
      ] },
      { k: 'formula', h: 'Combinándolas: una EDO de segundo orden en π', f: ['$\\pi\'\'+\\big(\\beta k-j(h-1)\\big)\\,\\pi\'+(j\\beta k)\\,\\pi=j\\beta k\\,m$'], items: [
        { p: 0, t: 'Se resuelve con el método de 4.4', d: 'La particular siempre es **$\\pi_P$ = m**: la inflación esperada tiende al crecimiento del dinero', c: 'hi', n: 'Combinando las tres sale una EDO de segundo orden en pi, con coeficientes constantes. Se resuelve con el método de 4.4. Y la particular siempre es pi P igual a m: la inflación esperada tiende al crecimiento del dinero.' },
        { p: 0, t: 'Después: p(t) = (1/j)·π′ + π, y U(t) se despeja de la ecuación 1', n: 'Después, la inflación real p es uno entre j por pi prima, más pi; y el paro U se despeja de la ecuación uno.' },
        { p: 0, t: 'Ejemplo: π″ + 2π′ + π = m → r = −1 doble → **π(t) = A·e^(−t) + B·t·e^(−t) + m**', n: 'Ejemplo de la teoría: pi segunda más 2 pi prima más pi igual a m. Raíz menos 1 doble. pi de t igual a A e a la menos t, más B t e a la menos t, más m.' }
      ] },
      { k: 'list', h: 'Dudas típicas', items: [
        { t: '¿Cómo sé qué tipo de EDO es?', d: '¿Tiene y″? → 2º orden · ¿Puedo separar x e y? → separable · ¿Es y′ + f(x)·y = g(x)? → lineal de 1er orden', n: 'Dudas típicas. ¿Cómo sé qué tipo de EDO es? Si tiene y segunda, segundo orden. Si puedo separar x e y, separable. Si es y prima más f por y igual a g, lineal de primer orden.' },
        { t: '¿Las constantes se calculan antes o después?', d: '**Siempre al final**, sobre la solución general', n: '¿Las constantes se calculan antes o después? Siempre al final, sobre la solución general.' },
        { t: '"Equilibrio" = el límite cuando t → ∞', d: 'Si existe y es finito, el sistema es **estable**', n: 'Y equilibrio es el límite cuando t tiende a infinito. Si existe y es finito, el sistema es estable.' }
      ] }
    ] },
    { title: 'Chuleta final de la asignatura', scenes: [
      { k: 'table', h: 'Qué hacer según lo que te pidan (1/2): temas 1 y 2', cols: ['Te piden…', 'Haces…'], items: [
        { c: ['Optimizar con "="', 'Lagrange: L = f − λ(g − b), ∇L = 0, hessiana restringida'], n: 'La chuleta final de tus apuntes, para toda la asignatura. Qué hacer según lo que te pidan. Optimizar con igual: Lagrange, L igual a f menos lambda por g menos b, gradiente de L igual a cero, y hessiana restringida.' },
        { c: ['"Demuestra que el punto es óptimo"', 'Comprueba ∇L = 0 en ese punto y luego la condición suficiente'], n: 'Demuestra que el punto es óptimo: comprueba que el gradiente de L se anula en ese punto, y luego la condición suficiente.' },
        { c: ['"¿Cuánto varía el valor óptimo si…?"', 'Δf ≈ λ·Δb'], n: '¿Cuánto varía el valor óptimo si cambia la restricción? Incremento de f aproximadamente lambda por incremento de b.' },
        { c: ['"¿Pagarías p por una unidad más?"', 'Sí si λ (precio sombra) > p'], n: '¿Pagarías p por una unidad más? Sí, si lambda, el precio sombra, es mayor que p.' },
        { c: ['Optimizar con "≤ / ≥" y 2 variables', 'Dibuja la región, calcula vértices, evalúa f'], n: 'Optimizar con desigualdades y dos variables: dibuja la región, calcula los vértices y evalúa f.' },
        { c: ['Tablas de Solver', 'Coeficiente c dentro del rango → mismo punto; b dentro del rango → Δf = precio sombra·Δb'], n: 'Tablas de Solver: si el coeficiente c está dentro del rango, mismo punto; si b está dentro del rango, el cambio de f es el precio sombra por el cambio de b.' }
      ] },
      { k: 'table', h: 'Qué hacer según lo que te pidan (2/2): temas 3 y 4', cols: ['Te piden…', 'Haces…'], items: [
        { c: ['Pasar de marginal a total', 'Integra y usa CT(0) para la C'], n: 'Segunda parte. Pasar de marginal a total: integra y usa CT de cero para la C.' },
        { c: ['Área', 'Busca cortes, integra por trozos, suma valores absolutos'], n: 'Área: busca los cortes, integra por trozos y suma valores absolutos.' },
        { c: ['Excedentes', 'D = S → (qₑ, pₑ); EC = ∫(D − pₑ), EP = ∫(pₑ − S)'], n: 'Excedentes: iguala demanda y oferta para el equilibrio; excedente del consumidor, integral de demanda menos precio; del productor, integral de precio menos oferta.' },
        { c: ['Acumulado en el tiempo', 'Integral definida de la tasa entre los dos instantes'], n: 'Acumulado en el tiempo: integral definida de la tasa entre los dos instantes.' },
        { c: ['EDO y′ + Ay = B', 'y = B/A + C·e^(−At)'], n: 'EDO y prima más A y igual a B: y igual a B entre A más C e a la menos A t.' },
        { c: ['EDO y″ + by′ + cy = d', 'Raíces de r² + br + c = 0, $y_P$ = d/c, y = $y_H$ + $y_P$'], n: 'EDO de segundo orden: raíces de la característica, y P igual a d entre c, y la suma de homogénea y particular.' },
        { c: ['Estabilidad / equilibrio', 'Límite cuando t → ∞'], n: 'Estabilidad o equilibrio: el límite cuando t tiende a infinito.' }
      ] },
      { k: 'errors', h: 'Errores que restan puntos (1/2): optimización', items: [
        { bad: 'Hessiana con λ dentro', good: 'La hessiana restringida es solo respecto a las **variables x**, no a λ', n: 'Errores que restan puntos, según tus apuntes. Uno: hessiana con lambda dentro. La hessiana restringida es solo respecto a las variables x, no a lambda.' },
        { bad: 'Indefinida = punto de silla automáticamente', good: 'Primero **restringe a los desplazamientos factibles**', n: 'Dos: indefinida no es automáticamente punto de silla. Primero restringe a los desplazamientos factibles.' },
        { bad: 'Unidades mezcladas en PL (horas y minutos, kg y toneladas)', good: 'Pásalo todo **a la misma unidad** antes de plantear', n: 'Tres: unidades mezcladas en programación lineal, horas y minutos, kilos y toneladas. Pásalo todo a la misma unidad antes de plantear.' },
        { bad: 'Olvidar x, y ≥ 0', good: 'Escríbelo **siempre** en el planteamiento', n: 'Cuatro: olvidar la no negatividad en el planteamiento.' },
        { bad: 'Salirse del rango de Solver y aun así calcular', good: '"**No se puede saber con esta información**"', n: 'Cinco: salirse del rango de Solver y aun así calcular. Si te sales, la respuesta correcta es: no se puede saber con esta información.' },
        { bad: 'Confundir los rangos', good: 'Rango de c → mantiene el **punto** · rango de b → mantiene el **precio sombra**', n: 'Seis: confundir los rangos. El de los coeficientes c mantiene el punto; el de las constantes b mantiene el precio sombra.' }
      ] },
      { k: 'errors', h: 'Errores que restan puntos (2/2): integrales y EDO', items: [
        { bad: 'Olvidar + C en la indefinida o ponerlo en la definida', good: 'Indefinida: **siempre** · definida: **nunca**', n: 'Siete: olvidar más C en la indefinida, o ponerlo en la definida.' },
        { bad: 'Asumir que C = coste fijo', good: 'Calcúlalo con **CT(0)**', n: 'Ocho: asumir que C es el coste fijo sin calcularlo con CT de cero.' },
        { bad: 'Área sin partir por los cortes con el eje', good: 'Parte en los cortes: si no, sale **más pequeña o negativa**', n: 'Nueve: área sin partir por los cortes con el eje. Te sale un número más pequeño o negativo.' },
        { bad: 'No deshacer el cambio de variable', good: 'Vuelve a **x** al final', n: 'Diez: no deshacer el cambio de variable.' },
        { bad: 'En EDO, no poner la forma estándar', good: '**y′ + f·y = g** antes de identificar f y g', n: 'Once: en EDO, no poner la ecuación en forma estándar, y prima más f y igual a g, antes de identificar f y g.' },
        { bad: 'Calcular A y B antes de sumar $y_P$', good: 'Primero la **general completa**, luego las condiciones', n: 'Y doce: calcular las constantes A y B antes de sumar la particular. Primero la general completa, luego las condiciones.' }
      ] },
      { k: 'list', h: 'Material de la asignatura en el Campus Virtual', items: [
        { t: 'Método de evaluación; Temas 1–4 (diapositivas del prof. Robles)', n: 'Y el material que tienes en el Campus Virtual, según tus apuntes. El método de evaluación y los temas 1 a 4, las diapositivas del profesor Robles.' },
        { t: 'Pràctiques 1–6, todas con solución', d: '1 Lagrange · 2 programació dues variables · 3 PL vàries variables · 4 càlcul primitives · 5 aplicacions integrals · 6 EDO', n: 'Las prácticas 1 a 6, todas con solución: Lagrange, programación con dos variables, programación lineal con varias variables, cálculo de primitivas, aplicaciones de las integrales y ecuaciones diferenciales.' },
        { t: 'Formulario de integrales inmediatas y ejercicios de aplicaciones económicas de EDO con solución', n: 'El formulario de integrales inmediatas y ejercicios de aplicaciones económicas de EDO con solución.' },
        { t: 'Metacampus de Matemàtiques II y Simulació Qüestionaris 2026/2027', d: 'Para practicar tipo test', n: 'Y para practicar el tipo test, el Metacampus de Matemàtiques II y la Simulació de Qüestionaris del curso 2026, 2027.' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      M('(y″)³ + 2x(y′)⁴ − xy = 0 tiene:', ['Orden 3, grado 2', 'Orden 2, grado 3', 'Orden 2, grado 4', 'Orden 4, grado 3'], 1, 'La derivada más alta es y″ → **orden 2**; está al cubo → **grado 3**.'),
      M('La solución general de y′ + 3xy = 0 es:', ['y = K·e^(3x²/2)', 'y = K·e^(−3x²/2)', 'y = −3x²/2 + K', 'y = K·e^(−3x)'], 1, 'Separable: dy/y = −3x dx → ln y = −3x²/2 + C → **y = K·e^(−3x²/2)**.'),
      M('La solución general de y′ + 3y/x = 1/x es:', ['y = 1/3 + C/x³', 'y = x³/3 + C', 'y = 1/3 + C·x³', 'y = 3 + C/x³'], 0, 'u = x⁻³, v = x³/3 + C → **y = 1/3 + C/x³**.'),
      M('y″ − 3y′ + 2y = 4. La solución general es:', ['A·e^(2x) + B·eˣ + 4', 'A·e^(−2x) + B·e^(−x) + 2', 'A·e^(2x) + B·eˣ + 2', 'A·e^(2x) + B·x·e^(2x) + 2'], 2, 'Raíces 1 y 2; α = d/c = 4/2 = 2 → **A·e^(2x) + B·eˣ + 2**.'),
      M('p(t) = 15 − 12e^(−3t). Cuando t → ∞:', ['p → 3: estable', 'p → 15: estable', 'p → ∞: inestable', 'p → −12: estable'], 1, 'e^(−3t) → 0 → **p → 15**, el precio de equilibrio: **estable**.'),
      Q('y′ + Ay = B con coeficientes constantes: ¿solución y equilibrio?', '**y(t) = B/A + C·e^(−At)**. El equilibrio es **B/A**; si A > 0 te acercas (estable), si A < 0 te alejas.', { rv: true }),
      Q('y″ − y′ − 6y = 5, y(0) = 1, y′(0) = 3.', 'Raíces 3 y −2; α = −5/6; A + B = 11/6 y 3A − 2B = 3 → **A = 4/3, B = 1/2**.', { rv: true }),
      Q('10.000 € al 3 % continuo: ¿cuándo llega a 15.000 €?', '1,5 = e^(0,03t) → t = ln(1,5)/0,03 ≈ **13,5 años**.', { rv: true }),
      { k: 'recap', core: 'Tema 4', items: [
        { t: 'EDO: te dan cómo cambia algo y buscas la función; orden = derivada más alta', n: 'Recapitulamos el tema 4. Una EDO te dice cómo cambia algo y buscas la función. El orden es la derivada más alta; la general tiene tantas constantes como el orden.' },
        { t: 'Separables: y con dy, x con dx, integra', n: 'Separables: la y con d y, la x con d x, e integras.' },
        { t: 'Lineales: forma estándar, y = u·v; con constantes, y = B/A + C·e^(−At)', n: 'Lineales de primer orden: forma estándar y cambio u por v. Con coeficientes constantes, B entre A más C e a la menos A t.' },
        { t: '2º orden: característica, $y_P$ = d/c, constantes al final', n: 'Segundo orden: ecuación característica, particular d entre c, y las constantes siempre al final.' },
        { t: 'Estabilidad: exponente negativo → converge al equilibrio', n: 'Y estabilidad: con exponente negativo, converge al equilibrio. Con esto has terminado el temario de Matemáticas dos. Repasa la chuleta y practica con la simulación de cuestionarios. ¡Mucho ánimo!' }
      ] }
    ] }
  ]
});
}
