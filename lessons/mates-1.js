{
const { Q, M } = A.LX;
const curve = (f, a, b, k = 60) => Array.from({ length: k + 1 }, (_, i) => { const x = a + (b - a) * i / k; return [x, f(x)]; });
const hyp = c => curve(x => c / x, c / 6, 6);
A.lesson('mates', 1, {
  short: 'Restricciones de igualdad',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Matemàtiques II · Tema 1', h: 'Optimización con restricciones de igualdad', sub: 'Lagrange y λ', meta: 'Planteamiento · método directo y gráfico · multiplicadores de Lagrange · hessiana restringida y desplazamientos factibles · interpretación económica de λ · patrones de la Pràctica 1',
        intro: 'Bienvenido a Matemàtiques II. Primer tema: optimización con restricciones de igualdad. La herramienta estrella es Lagrange, y el multiplicador lambda cae seguro en el examen.' },
      { k: 'idea', label: 'La asignatura en una frase', text: 'Primero aprendes a **elegir lo mejor posible con recursos limitados** (Temas 1–2) y luego a **sumar cambios y predecir cómo evolucionan las cosas en el tiempo** (Temas 3–4).', src: 'Tus apuntes · Cómo funciona la asignatura',
        n: 'Toda la asignatura en una frase: primero aprendes a elegir lo mejor posible con recursos limitados, en los temas 1 y 2, y luego a sumar cambios y a predecir cómo evolucionan las cosas en el tiempo, en los temas 3 y 4.' },
      { k: 'table', h: 'El mapa de la asignatura', cols: ['Tema', 'De qué va', 'Herramienta estrella', 'Práctica'], items: [
        { c: ['**1.** Restricciones de igualdad', 'Max/min gastando **todo** el recurso', 'Lagrange y λ', 'P1'], n: 'El mapa. Tema 1: maximizar o minimizar gastando todo el recurso. Lagrange y lambda. Práctica 1.' },
        { c: ['**2.** Restricciones de desigualdad', 'Max/min **sin** obligación de gastarlo todo', 'PL, método gráfico, Solver', 'P2, P3'], n: 'Tema 2: sin obligación de gastarlo todo. Programación lineal, método gráfico y Solver. Prácticas 2 y 3.' },
        { c: ['**3.** Integración', 'De "marginal" a "total" y áreas', 'Primitivas, Barrow, excedentes', 'P4, P5'], n: 'Tema 3: integración, pasar de marginal a total y calcular áreas. Prácticas 4 y 5.' },
        { c: ['**4.** Ecuaciones diferenciales', 'Encontrar una función sabiendo cómo cambia', 'Separables, lineales, 2º orden', 'P6'], n: 'Tema 4: ecuaciones diferenciales, encontrar una función sabiendo cómo cambia. Práctica 6.' }
      ] },
      { k: 'formula', h: 'Cómo se calcula tu nota', f: ['$QF = \\max\\left\\{ \\frac{NEF + NS}{2},\\; NEF \\right\\}$', '(si NEF ≥ 3)'], items: [
        { p: 0, t: 'NS = media de los 2 parciales (Temas 1–2 y 3–4)', d: 'NEF = examen final. Apruebas con QF ≥ 5', n: 'Tu nota. NS, la nota de seguimiento, es la media de los dos parciales: temas 1 y 2, y temas 3 y 4. NEF es el examen final. Si el final es de 3 o más, la nota es el máximo entre la media y el final. Apruebas con 5.' },
        { p: 1, t: 'Si NEF < 3: QF = NEF', d: 'Ejemplo: NS = 6, NEF = 4 → QF = 5 (aprobado). NS = 6, NEF = 2,8 → QF = 2,8 (suspenso)', c: 'err', n: 'Pero si el final es menor que 3, la nota es la del final. Ejemplo: seguimiento 6 y final 4, media 5, aprobado. Seguimiento 6 y final 2,8: suspenso con 2,8. El final nunca te baja la nota si te sale mejor que la media, pero necesitas al menos un 3.' }
      ] }
    ] },
    { title: '1. La idea y el planteamiento', scenes: [
      { k: 'idea', label: 'La idea del tema', text: 'Quieres el mejor resultado posible pero estás **obligado a gastar exactamente** un recurso. Como hacer la compra con 50 € que tienes que gastar sí o sí: eliges lo mejor **que cabe justo en 50 €**.', src: 'Tus apuntes · Tema 1',
        n: 'La idea del tema: quieres el mejor resultado posible, máximo beneficio o mínimo coste, pero estás obligado a gastar exactamente un recurso. Como hacer la compra con 50 euros que tienes que gastar sí o sí: no eliges lo que más te gusta del súper, eliges lo mejor que cabe justo en 50 euros.' },
      { k: 'list', h: 'Tres tipos de optimización en economía', num: true, items: [
        { t: '**Libre** (sin restricciones)', d: 'Mates I', n: 'Tres tipos de optimización. Libre, sin restricciones: lo viste en Mates I.' },
        { t: '**Restricciones de igualdad**', d: 'Hay que usar todos los recursos → este tema', n: 'Con restricciones de igualdad, hay que usar todos los recursos: este tema.' },
        { t: '**Restricciones de desigualdad**', d: 'No hace falta usarlos todos → Tema 2', n: 'Y con restricciones de desigualdad, no hace falta usarlos todos: el tema 2.' }
      ] },
      { k: 'example', h: 'El ejemplo que lo explica todo', given: '$f(x,y) = -x^2 - y^2 + 10$', items: [
        { t: 'Máximo **libre** en (0, 0) con f = 10', n: 'El ejemplo que lo explica todo. f igual a menos x al cuadrado menos y al cuadrado más 10. Su máximo libre está en el origen, con f igual a 10.' },
        { t: 'Si obligas a que x + y = 4 → nuevo óptimo (2, 2) con f = 2', n: 'Si obligas a que x más y sea 4, el nuevo óptimo es el punto 2, 2, con f igual a 2.' }
      ], res: 'Una restricción **cambia el óptimo** y casi siempre lo **empeora** (o lo deja igual, **nunca lo mejora**).' },
      { k: 'formula', h: 'Planteamiento formal', f: ['$\\text{Opt } z = f(x_1,\\dots,x_n)$', '$\\text{s.a. } g_1(\\vec x)=b_1,\\dots,g_m(\\vec x)=b_m$', '$m<n$'], items: [
        { p: 0, t: '**Función objetivo** f: lo que maximizas o minimizas', d: 'Variables instrumentales o de decisión: las n cosas que eliges', n: 'El planteamiento formal. Optimizar z igual a f de x1 hasta xn, la función objetivo, lo que quieres maximizar o minimizar. Las x son las variables instrumentales o de decisión, las que tú eliges.' },
        { p: 1, t: '**Funciones de restricción** gᵢ y **constantes** bᵢ', d: 'Cómo se gastan los recursos y cuánto hay. Conjunto factible B: los puntos que las cumplen', n: 'Sujeto a las restricciones: las funciones g, cómo se gastan los recursos, igual a las constantes b, cuánto recurso hay. El conjunto factible son todos los puntos que las cumplen; el óptimo, el punto factible con el mejor valor; y el valor óptimo, el número f en ese punto.' },
        { p: 2, t: '**m < n**: menos restricciones que variables', d: 'Si no, no quedaría nada que elegir', c: 'hi', n: 'Y ojo: m menor que n, menos restricciones que variables. Si no, no quedaría nada que elegir. Ejemplo de tus apuntes: mínimo de x al cuadrado más 4 y al cuadrado sujeto a x más y igual a 5: óptimo en 4, 1, con valor óptimo 20.' }
      ], cols: 3 }
    ] },
    { title: '2. Método directo y gráfico', scenes: [
      { k: 'flow', h: 'Método directo: despejar y sustituir', items: [
        { s: '1', t: 'Aísla m variables', d: 'Con el sistema de restricciones', n: 'El método directo consiste en despejar y sustituir. Uno: resuelve el sistema de restricciones y aísla m variables.' },
        { s: '2', t: 'Sustitúyelas en f', d: '', n: 'Dos: sustitúyelas en f.' },
        { s: '3', t: 'Optimización libre', d: 'n − m variables: derivar, igualar a 0, segunda derivada / hessiana', n: 'Tres: te queda un problema libre de n menos m variables, el de Mates I: derivar, igualar a cero y mirar la segunda derivada o la hessiana. Va genial si las restricciones son lineales, fáciles de despejar.' }
      ] },
      { k: 'calc', h: 'Ejemplo: max xy s.a. x + y = 4 (método directo)', given: '$\\max\\; xy \\quad \\text{s.a.}\\quad x+y=4$', items: [
        { d: 'Despejar', t: 'y = 4 − x', n: 'Ejemplo: máximo de x por y sujeto a x más y igual a 4. Despejas: y igual a 4 menos x.' },
        { d: 'Sustituir', t: 'f(x) = x(4 − x) = 4x − x²', n: 'Sustituyes: f de x igual a 4x menos x al cuadrado.' },
        { d: 'Derivar e igualar a 0', t: "f′ = 4 − 2x = 0 → **x = 2**, y = 2", n: 'Derivas: 4 menos 2x igual a cero, x igual a 2, y por tanto y igual a 2.' },
        { d: 'Segunda derivada', t: "f″ = −2 < 0 → **máximo**, f = 4", n: 'Segunda derivada, menos 2, negativa: máximo, con f igual a 4.' }
      ] },
      { k: 'graph', h: 'Método gráfico: el óptimo es un punto de tangencia', ax: { x: [0, 6], y: [0, 6], xl: 'x', yl: 'y', xt: [[2, '2'], [4, '4']], yt: [[2, '2'], [4, '4']] },
        items: [
          { g: [{ ln: hyp(2), c: 'mute', w: 1.5, dash: true, lab: 'xy = 2', at: [4.6, 0.75] }, { ln: hyp(4), c: 'tc', w: 2, lab: 'xy = 4', at: [5.2, 1.1] }, { ln: hyp(6), c: 'mute', w: 1.5, dash: true, lab: 'xy = 6', at: [5.0, 1.55] }], t: 'Curvas de nivel de f = xy: como las líneas de un **mapa de montaña**.', n: 'El método gráfico, para dos variables. Dibujas las curvas de nivel de f igual a x por y: son como las líneas de un mapa de montaña. Cuanto más lejos del origen, más alto.' },
          { g: [{ ln: [[0, 4], [4, 0]], c: 'red', w: 3, lab: 'x + y = 4', at: [0.25, 3.5] }], t: 'La restricción es el **camino**.', n: 'La restricción, x más y igual a 4, es el camino por el que estás obligado a moverte.' },
          { g: [{ pt: [2, 2], c: 'ink', guide: true, lab: '(2, 2): f = 4', dx: 8, dy: -8 }], t: 'El punto más alto del camino es donde lo **roza** una curva de nivel sin cruzarla: **tangencia**.', n: 'El punto más alto del camino es donde el camino roza una línea de nivel sin cruzarla: en el punto 2, 2, la restricción es tangente a la curva x por y igual a 4. La curva xy igual a 6 ya no toca el camino: es inalcanzable.' }
        ] }
    ] },
    { title: '3. Multiplicadores de Lagrange', scenes: [
      { k: 'formula', h: 'La función de Lagrange (lagrangiana)', f: ['$L(\\vec x,\\vec\\lambda) = f(\\vec x)$', '$- \\lambda_1(g_1(\\vec x)-b_1) - \\dots - \\lambda_m(g_m(\\vec x)-b_m)$'], items: [
        { p: 0, t: 'f menos λ por cada restricción puesta en forma "= 0"', d: 'Ventajas: funciona con muchas variables y restricciones (aunque no se puedan despejar) y te **regala los λ**', n: 'El método de los multiplicadores de Lagrange. La lagrangiana es la función objetivo menos lambda por cada restricción puesta en forma igual a cero. Ventajas sobre el directo: funciona con muchas variables y restricciones, aunque no se puedan despejar, y te regala los lambdas, que tienen significado económico.' },
        { p: 1, t: 'En cualquier punto factible gᵢ − bᵢ = 0 → **L = f**', d: 'Por eso optimizar L equivale a optimizar f con las restricciones', c: 'hi', n: 'La propiedad clave: en cualquier punto factible, g menos b es cero, así que L es igual a f. Por eso optimizar L equivale a optimizar f con las restricciones.' }
      ] },
      { k: 'idea', label: 'Intuición geométrica', text: 'En el óptimo, el gradiente de f es **proporcional** al de la restricción: $\\nabla f = \\lambda \\nabla g$. En max xy s.a. x + y = 4: ∇f(2,2) = (2, 2) y ∇g = (1, 1) → **λ = 2**.', src: 'Tus apuntes · 1.3',
        n: 'La intuición geométrica, que es la tangencia que acabas de ver: en el óptimo, el gradiente de f es proporcional al gradiente de la restricción. Nabla f igual a lambda por nabla g. En el ejemplo: el gradiente de xy en 2, 2 es 2, 2, y el de x más y es 1, 1. Por tanto lambda vale 2.' },
      { k: 'formula', h: 'Paso 1 · Condición necesaria: ∇L = 0', f: ['$L_x=f_x-\\lambda g_x=0$', '$L_y=f_y-\\lambda g_y=0$', '$L_\\lambda=-(g-b)=0$'], items: [
        { p: [0, 1], t: 'Derivas L respecto a **todo** (cada x y cada λ)', d: 'Salen los **puntos críticos (estacionarios)**: necesaria pero no suficiente (máximo, mínimo o punto de silla)', n: 'Paso uno, la condición necesaria. Derivas L respecto a todo, cada x y cada lambda, e igualas a cero. Los puntos que salen son los puntos críticos o estacionarios. Es condición necesaria pero no suficiente: pueden ser máximo, mínimo o punto de silla.' },
        { p: 2, t: 'La derivada respecto a λ te devuelve la restricción', d: '', n: 'La derivada respecto a lambda te devuelve la restricción.' },
        { p: [0, 1], t: 'Truco: despeja λ en las dos primeras e iguala', d: 'λ = fₓ/gₓ = fᵧ/gᵧ → relación entre x e y → métela en la restricción', c: 'hi', tag: 'truco', n: 'Y el truco: casi siempre conviene despejar lambda en las dos primeras ecuaciones e igualar: f sub x entre g sub x igual a f sub y entre g sub y. Sale una relación entre x e y que metes en la restricción.' }
      ], cols: 3 },
      { k: 'list', h: 'Paso 2 · Condición suficiente: la hessiana restringida', num: true, items: [
        { t: 'Hessiana de L **solo respecto a las x** (no respecto a λ), en el punto crítico', n: 'Paso dos, la condición suficiente: ¿máximo o mínimo? Calculas la hessiana restringida: la hessiana de L solo respecto a las x, no respecto a lambda, evaluada en el punto crítico.' },
        { t: '**Definida negativa → máximo** condicionado · **definida positiva → mínimo**', d: 'Ya está, no hace falta más', n: 'Si es definida negativa, máximo condicionado. Si es definida positiva, mínimo. Y ya está.' },
        { t: 'Semidefinida o **indefinida** → restringe a los **desplazamientos factibles** v', d: '∇gᵢ(x₀)·v = 0; estudia el signo de v·H·vᵀ: positiva → mínimo; negativa → máximo; indefinida → punto de silla', n: 'Si es semidefinida o indefinida, restringes la forma cuadrática a los desplazamientos factibles: los vectores v que cumplen gradiente de g por v igual a cero. Y estudias el signo de v por H por v traspuesto: definida positiva, mínimo; negativa, máximo; indefinida, punto de silla. La idea: solo te importa cómo se curva f moviéndote por el camino de la restricción.' }
      ], foot: 'Recordatorio 2×2: definida positiva si H₁₁ > 0 y det H > 0; definida negativa si H₁₁ < 0 y det H > 0; indefinida si det H < 0.',
        outro: 'Recordatorio de Mates I para 2 por 2: definida positiva si el primer elemento es positivo y el determinante positivo; definida negativa si el primer elemento es negativo y el determinante positivo; indefinida si el determinante es negativo.' },
      { k: 'calc', h: 'Ejemplo resuelto completo: max xy s.a. x + y = 4', given: '$L = xy - \\lambda(x+y-4)$', items: [
        { d: 'Condición necesaria', t: 'Lₓ = y − λ = 0; Lᵧ = x − λ = 0; $L_\\lambda = -(x+y-4) = 0$ → x = y = λ → 2λ = 4 → **x = y = 2, λ = 2**', n: 'El ejemplo completo con Lagrange. L igual a xy menos lambda por x más y menos 4. Derivadas: y menos lambda igual a cero; x menos lambda igual a cero; y la restricción. Así x igual a y igual a lambda, 2 lambda igual a 4: x igual a y igual a 2, y lambda 2.' },
        { d: 'Hessiana', t: 'H = [[0, 1], [1, 0]] → det = −1 < 0 → **indefinida**: hay que restringir', n: 'La hessiana respecto a x e y: cero, uno; uno, cero. Determinante menos 1, negativo: indefinida. Hay que restringir.' },
        { d: 'Desplazamientos factibles', t: '∇g = (1, 1) → v₁ + v₂ = 0 → v = (h, −h)', n: 'Desplazamientos factibles: el gradiente de g es 1, 1, así que v1 más v2 igual a cero: v igual a h, menos h.' },
        { d: 'Signo', t: 'v·H·vᵀ = 2v₁v₂ = 2h(−h) = **−2h² < 0** → definida negativa → **máximo**, f(2, 2) = 4', n: 'v por H por v traspuesto es 2 por v1 por v2, 2 por h por menos h: menos 2 h al cuadrado, negativo. Definida negativa: máximo, con f de 2, 2 igual a 4. Esto es lo que las soluciones de la Pràctica 1 llaman desenvolupament llarg de la condició suficient.' }
      ] }
    ] },
    { title: '4. Interpretación económica de λ (cae seguro)', scenes: [
      { k: 'formula', h: 'λ es el "precio sombra" del recurso', f: ['$\\frac{\\partial f^*}{\\partial b_i}=\\lambda_i$', '$\\Longrightarrow$', '$\\Delta f^* \\approx \\lambda_i\\cdot \\Delta b_i$'], items: [
        { p: 0, t: 'Cuánto mejora (o empeora) el valor óptimo con **una unidad más** de recurso', d: 'Es lo **máximo que pagarías** por esa unidad extra', n: 'Esto cae seguro. En el óptimo, la derivada del valor óptimo respecto a b es lambda. Lambda es el precio sombra del recurso: cuánto mejora o empeora el valor óptimo si te dan una unidad más de ese recurso. Es lo máximo que pagarías por esa unidad extra.' },
        { p: 2, t: 'Analogía: λ = 20 en horas', d: 'Una hora más da ~20 € más. Si te la venden a 12 €, compras; a 25 €, no', c: 'hi', n: 'Analogía: si lambda vale 20 en tu restricción de horas, una hora más te da unos 20 euros más de beneficio. Si te venden esa hora a 12, compras; si te la venden a 25, no.' }
      ] },
      { k: 'calc', h: 'Ejemplo: λ = 2 y la restricción pasa a x + y = 4,1', given: 'Δb = 0,1', items: [
        { d: 'Aproximación', t: 'Δf ≈ 2 · 0,1 = 0,2 → f* ≈ **4,2**', n: 'Ejemplo con el de antes: lambda vale 2. Si la restricción pasa a x más y igual a 4,1, delta b es 0,1. Delta f aproximadamente 2 por 0,1, 0,2: el nuevo óptimo es aproximadamente 4,2.' },
        { d: 'Valor exacto', t: '2,05² = **4,2025**', n: 'El valor exacto es 2,05 al cuadrado, 4,2025. La aproximación es muy buena para cambios pequeños.' }
      ] },
      { k: 'table', h: 'Patrones de ejercicio (Pràctica 1)', cols: ['Pregunta típica', 'Cómo se resuelve', 'Ejemplo'], items: [
        { c: ['¿Cuánto varía el valor óptimo si b cambia?', 'Δf ≈ λ·Δb', 'λ = 2, b: 90 → 89,5 → Δf ≈ −1'], n: 'Los patrones de ejercicio de la Pràctica 1. ¿Cuánto varía el valor óptimo si b cambia? Delta f igual a lambda por delta b. Con lambda 2 y b de 90 a 89,5: menos 1.' },
        { c: ['¿Cuánto debe subir b para que f suba X?', 'Δb = X/λ', 'Subir f 0,3 con λ = 2 → Δb = 0,15'], n: '¿Cuánto debe subir b para que f suba una cantidad? Delta b igual a esa cantidad entre lambda: subir 0,3 con lambda 2, delta b 0,15.' },
        { c: ['Nuevo valor óptimo', 'f* nuevo = f* + λ·Δb', '135.000 + 4·1 = 135.004'], n: 'Nuevo valor óptimo: el anterior más lambda por delta b. 135.000 más 4 por 1, 135.004.' },
        { c: ['¿Compro una unidad de input a precio p? (max)', 'Sí si λ > p', 'λ₁ = 20 > 12 → sí; λ₂ = 10 < 12 → no'], n: '¿Compro una unidad de input a precio p? Sí, si lambda es mayor que p. Lambda 20 frente a 12, sí; lambda 10 frente a 12, no.' },
        { c: ['Máximo dispuesto a pagar', 'λ (en valor absoluto)', 'λ = 4 → como mucho 4 u.m.'], n: 'Máximo dispuesto a pagar: lambda en valor absoluto.' },
        { c: ['Función de **costes** (mínimo) con λ < 0', 'Subir b **baja** el coste', ''], n: 'Y en una función de costes, un mínimo, con lambda negativa: subir b baja el coste.' }
      ] },
      { k: 'list', h: 'Dudas típicas', items: [
        { t: '¿Por qué λ sale negativo?', d: 'Porque más recurso empeora (o, en costes, abarata) f. Con L = f − λ(g − b), el signo de λ ya te dice la dirección', n: 'Dudas típicas. ¿Por qué lambda sale negativo? Porque más recurso empeora f, o en costes, la abarata. Con la convención L igual a f menos lambda por g menos b, el signo de lambda ya te dice la dirección.' },
        { t: '¿Vale para cambios grandes?', d: '**No**: es una aproximación lineal, solo fiable para cambios pequeños', n: '¿Vale para cambios grandes? No: es una aproximación lineal, solo fiable para cambios pequeños.' },
        { t: 'Con varias restricciones', d: 'Cada λᵢ habla **solo de su bᵢ**', n: 'Y con varias restricciones, cada lambda habla solo de su b.' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      M('Al añadir una restricción de igualdad a un problema de máximo libre, el valor óptimo…', ['Siempre mejora', 'Empeora o se queda igual, nunca mejora', 'Siempre se queda igual', 'Puede ser cualquier cosa'], 1, 'Una restricción **cambia el óptimo** y casi siempre lo **empeora** (o lo deja igual, **nunca lo mejora**).'),
      M('La hessiana restringida de L en un punto crítico es indefinida. ¿Qué haces?', ['Concluyes que es punto de silla', 'Concluyes que es máximo', 'Restringes la forma cuadrática a los desplazamientos factibles', 'Calculas la hessiana respecto a λ'], 2, 'Si es semidefinida o indefinida, se estudia **v·H·vᵀ** con ∇g·v = 0.'),
      M('En el óptimo de un problema de máximo beneficio, λ = 20 para la restricción de horas. Te ofrecen una hora extra a 25 €:', ['La compras', 'No la compras', 'Indiferente', 'No se puede saber'], 1, 'Compras solo si **λ > p**: 20 < 25 → **no**.'),
      Q('λ = 2 y b pasa de 90 a 89,5. ¿Cuánto varía el valor óptimo?', 'Δf ≈ λ·Δb = 2·(−0,5) = **−1**.', { rv: true }),
      Q('Valor óptimo 135.000 con λ = 4. Si b sube 1 unidad, ¿nuevo valor óptimo?', '135.000 + 4·1 = **135.004**.', { rv: true }),
      { k: 'recap', core: 'Tema 1', items: [
        { t: 'Igualdad: hay que gastar todo; m < n', n: 'Recapitulamos. Restricciones de igualdad: hay que gastar todo el recurso, y hay menos restricciones que variables.' },
        { t: 'Directo: despejar y sustituir · gráfico: tangencia', n: 'Método directo: despejar y sustituir. Método gráfico: tangencia entre la restricción y una curva de nivel.' },
        { t: 'Lagrange: ∇L = 0 (truco: igualar λ) → hessiana de L en las x', n: 'Lagrange: derivar todo e igualar a cero, con el truco de igualar las lambdas; después, la hessiana de L respecto a las x.' },
        { t: 'Indefinida → desplazamientos factibles: v·H·vᵀ', n: 'Si es indefinida, desplazamientos factibles.' },
        { t: 'λ = precio sombra: Δf ≈ λ·Δb; compra si λ > p', n: 'Y lambda es el precio sombra: delta f igual a lambda por delta b, y compras si lambda supera el precio. Próximo tema: restricciones de desigualdad.' }
      ] }
    ] }
  ]
});
}
