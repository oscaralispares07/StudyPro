{
const { Q, M } = A.LX;
A.lesson('mates', 2, {
  short: 'Restricciones de desigualdad',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Matemàtiques II · Tema 2', h: 'Optimización con restricciones de desigualdad', sub: 'Programación lineal', meta: 'Saturada y holgura · cómo plantear un problema · teorema fundamental de la PL · método gráfico · sensibilidad con Solver · modelos de producción y transporte',
        intro: 'Tema 2: optimización con restricciones de desigualdad. Lo más importante del examen aquí es saber plantear el problema e interpretar las tablas del Solver.' },
      { k: 'idea', label: 'La idea', text: 'Igual que el Tema 1, pero los recursos son un **tope**, no una obligación (≤ o ≥). La compra con **como mucho** 50 €: puede sobrar dinero. Se parece mucho más a una empresa real.', src: 'Tus apuntes · Tema 2',
        n: 'La idea: igual que el tema 1, pero ahora los recursos son un tope, no una obligación: menor o igual, o mayor o igual. Es la compra con como mucho 50 euros: puede sobrarte dinero. Y se parece mucho más a una empresa real.' },
      { k: 'compare', h: 'Saturada vs holgura', cols: ['Restricción saturada', 'Restricción con holgura'], items: [
        { l: '', c: ['El recurso se gasta **entero** en el óptimo: se comporta como una igualdad', '**Sobra** recurso: hay excedente'], n: 'Dos palabras clave. Si en el óptimo un recurso se gasta entero, esa restricción está saturada: se comporta como una igualdad. Si sobra, tiene holgura, un excedente.' }
      ] }
    ] },
    { title: '1. Planteamiento y conceptos', scenes: [
      { k: 'cards', h: 'Conceptos', cols: 3, items: [
        { t: 'Forma canónica', d: '**max con ≤** o **min con ≥**, normalmente con x, y ≥ 0', c: 'def', n: 'Conceptos. La forma canónica: maximizar con restricciones de menor o igual, o minimizar con mayor o igual, normalmente con x e y no negativas.' },
        { t: 'PL vs PNL', d: '**PL**: objetivo y restricciones lineales · **PNL**: al menos una no lineal (x², xy…)', c: 'def', n: 'Programación lineal: la función objetivo y todas las restricciones son lineales, rectas o planos. Programación no lineal: al menos una función no lineal, como x al cuadrado o x por y.' },
        { t: 'Tipos de solución', d: '**Óptimo finito** (acotado) · **óptimo infinito** (no acotado: sin valor óptimo) · conjunto factible **vacío**: sin solución', c: 'hi', n: 'Un programa factible puede tener óptimo finito, acotado; u óptimo infinito, no acotado, cuando la función puede crecer o bajar sin límite y no hay valor óptimo. Y si el conjunto factible está vacío, no hay solución.' }
      ] },
      { k: 'flow', h: 'Cómo plantear un problema (lo más importante del examen)', items: [
        { s: '1', t: 'Variables', d: '"x = unidades de A, y = unidades de B": escríbelo **siempre**', n: 'Cómo plantear un problema, lo más importante del examen. Uno: las variables. Escribe siempre x igual a unidades de A, y igual a unidades de B.' },
        { s: '2', t: 'Función objetivo', d: 'Beneficio unitario × cantidad. Si te dan precio y costes: beneficio = precio − costes variables', n: 'Dos: la función objetivo, beneficio unitario por cantidad, o coste, o ingreso. Si te dan precio y costes, el beneficio unitario es precio menos costes variables.' },
        { s: '3', t: 'Restricciones', d: 'Una por recurso: (uso por unidad de A)·x + (uso por unidad de B)·y ≤ disponible. Ojo a las **unidades**', n: 'Tres: una restricción por recurso: uso por unidad de A por x, más uso por unidad de B por y, menor o igual que lo disponible. Cuidado con las unidades: horas y minutos, kilos y toneladas.' },
        { s: '4', t: 'No negatividad', d: 'x, y ≥ 0', n: 'Y cuatro: no negatividad, x e y mayores o iguales que cero.' }
      ] },
      { k: 'calc', h: 'Ejemplo de la teoría: dos productos, dos secciones', given: ['A: 3 h de preparación y 3 h de acabado · B: 5 h y 3 h', 'Disponible: 150 h y 120 h · beneficio: 3 € (A) y 4 € (B)'], items: [
        { d: 'Variables', t: 'x = unidades de A · y = unidades de B', n: 'El ejemplo de la teoría. A requiere 3 horas de preparación y 3 de acabado; B, 5 y 3. Hay 150 y 120 horas. Beneficios: 3 y 4 euros. Variables: x unidades de A, y unidades de B.' },
        { d: 'Objetivo', t: 'max B = 3x + 4y', n: 'Objetivo: maximizar 3x más 4y.' },
        { d: 'Restricciones', t: '3x + 5y ≤ 150 (preparación) · 3x + 3y ≤ 120 (acabado) · x, y ≥ 0', n: 'Restricciones: preparación, 3x más 5y menor o igual que 150; acabado, 3x más 3y menor o igual que 120; y no negatividad.' }
      ] },
      { k: 'example', h: 'Con demanda y costes no lineales pasa a PNL', given: 'pᴬ = 103 − 0,5x · pᴮ = 107 − 0,5y · C = 3x + 5y + 377', items: [
        { t: 'B = x·pᴬ + y·pᴮ − C', n: 'Si los precios dependen de la cantidad, la demanda, y hay costes, el problema pasa a ser no lineal. Precio de A, 103 menos 0,5x; de B, 107 menos 0,5y; coste, 3x más 5y más 377. Beneficio: ingresos menos costes.' },
        { t: 'B = 100x + 102y − 0,5x² − 0,5y² − 377', n: 'Desarrollando: 100x más 102y menos 0,5 x al cuadrado menos 0,5 y al cuadrado menos 377. Ya no es lineal.' }
      ] }
    ] },
    { title: '2. Teorema fundamental y método gráfico', scenes: [
      { k: 'key', term: 'Teorema fundamental de la PL', def: 'Si un programa lineal tiene **solución finita**, hay un óptimo en un **vértice** del conjunto factible.', items: [
        { t: 'Si dos vértices son óptimos, toda la arista entre ellos también: **solución múltiple**', n: 'El teorema fundamental de la programación lineal: si un programa lineal tiene solución finita, hay un óptimo en un vértice del conjunto factible. Y si dos vértices son óptimos, todo el segmento entre ellos también: solución múltiple.' }
      ] },
      { k: 'list', h: 'Propiedades que te pueden preguntar', items: [
        { t: 'El conjunto factible de una PL es siempre un **poliedro convexo** (puede no estar acotado)', n: 'Propiedades que te pueden preguntar. El conjunto factible de una PL es siempre un poliedro convexo, aunque puede no estar acotado.' },
        { t: 'Los óptimos de una PL son siempre **absolutos (globales)**', n: 'Los óptimos de una PL son siempre absolutos, globales.' },
        { t: 'Conjunto **compacto** (cerrado y acotado) → por **Weierstrass** existe óptimo seguro', n: 'Si el conjunto es compacto, cerrado y acotado, por Weierstrass existe óptimo seguro.' },
        { t: 'No acotado → no puedes asegurar óptimo: dibuja curvas de nivel', n: 'Si no está acotado, no puedes asegurar óptimo: hay que dibujar las curvas de nivel.' },
        { t: 'Solución múltiple ⇔ pendiente de f = pendiente de una restricción', n: 'Solución múltiple si y solo si la pendiente de la función objetivo coincide con la de una restricción.' },
        { t: 'En **PNL** todo esto **no vale**', d: 'El óptimo puede estar en el interior o en cualquier punto de la frontera, y puede haber óptimos solo relativos', n: 'Y en programación no lineal todo esto no vale: el óptimo puede estar en el interior o en cualquier punto de la frontera, y puede haber óptimos solo relativos.' }
      ] },
      { k: 'flow', h: 'Método gráfico (2 variables)', items: [
        { s: '1', t: 'Dibuja cada restricción', d: 'Pon "=" y saca los cortes con los ejes; sombrea el lado que cumple (prueba con (0, 0))', n: 'El método gráfico. Uno: dibuja cada restricción como recta, poniendo igual y sacando los cortes con los ejes, y sombrea el lado que cumple la desigualdad: pruébalo con el origen.' },
        { s: '2', t: 'Calcula los vértices', d: 'Cortes entre rectas', n: 'Dos: calcula los vértices, los cortes entre rectas.' },
        { s: '3', t: 'Curvas de nivel de f', d: 'Rectas paralelas 3x + 4y = k', n: 'Tres: dibuja curvas de nivel de f, rectas paralelas 3x más 4y igual a k.' },
        { s: '4', t: 'Max → k más grande que aún toca la región', d: 'Min → la de k más pequeño. Atajo si está acotada: **evalúa f en todos los vértices**', n: 'Cuatro: para un máximo, la curva de nivel con k más grande que aún toca la región; para un mínimo, la de k más pequeño. Y el atajo si la región está acotada: evalúa f en todos los vértices y quédate con el mejor.' }
      ] },
      { k: 'graph', h: 'El ejemplo resuelto: max 3x + 4y', ax: { x: [0, 55], y: [0, 45], xl: 'x (A)', yl: 'y (B)', xt: [[25, '25'], [40, '40'], [50, '50']], yt: [[15, '15'], [30, '30'], [40, '40']] },
        items: [
          { g: [{ ln: [[0, 30], [50, 0]], c: 'blue', w: 2.5, lab: '3x + 5y = 150', at: [8, 16.5], dx: 0 }], t: 'Preparación: cortes (0, 30) y (50, 0).', n: 'El ejemplo resuelto. Preparación: 3x más 5y igual a 150, que corta los ejes en 0, 30 y en 50, 0.' },
          { g: [{ ln: [[0, 40], [40, 0]], c: 'red', w: 2.5, lab: '3x + 3y = 120', at: [6, 35], dx: 6 }], t: 'Acabado: cortes (0, 40) y (40, 0).', n: 'Acabado: 3x más 3y igual a 120, cortes en 0, 40 y 40, 0.' },
          { g: [{ area: [[0, 0], [40, 0], [25, 15], [0, 30]], c: 'tc', op: 0.25, lab: 'región factible', at: [6, 8] }], t: 'Región factible: debajo de las dos rectas. Vértices (0, 0), (0, 30), (40, 0) y (25, 15).', n: 'La región factible queda por debajo de las dos rectas. Sus vértices: el origen, 0, 30, 40, 0, y el corte de las dos rectas, 25, 15.' },
          { g: [{ ln: [[0, 33.75], [45, 0]], c: 'ochre', w: 2, dash: true, lab: '3x + 4y = 135', at: [36, 9], dx: 8 }, { pt: [25, 15], c: 'ink', lab: '(25, 15)', dx: 8, dy: -10 }], t: 'La curva de nivel más alta que aún toca la región: **k = 135**, en el vértice (25, 15).', n: 'Las curvas de nivel suben hacia arriba a la derecha. La más alta que aún toca la región es 3x más 4y igual a 135, y la toca justo en el vértice 25, 15.' }
        ] },
      { k: 'table', h: 'Comprobación: evaluar f en los vértices', cols: ['Vértice', 'Cómo sale', 'B = 3x + 4y'], items: [
        { c: ['(0, 0)', 'origen', '0'], n: 'La comprobación con el atajo, evaluando en los vértices. Origen: 0.' },
        { c: ['(0, 30)', '5y = 150', '120'], n: '0, 30: sale de 5y igual a 150. Beneficio 120.' },
        { c: ['(40, 0)', '3x = 120', '120'], n: '40, 0: de 3x igual a 120. Beneficio 120.' },
        { c: ['**(25, 15)**', 'restando las dos rectas: 2y = 30', '**135** ← máximo'], n: '25, 15: restando las dos rectas, 2y igual a 30, y igual a 15, x igual a 25. Beneficio 135: el máximo.' }
      ], foot: 'Solución: 25 unidades de A y 15 de B, beneficio 135 €. **Ambas restricciones saturadas.**', outro: 'Solución: 25 unidades de A y 15 de B, beneficio 135 euros. Las dos restricciones están saturadas.' },
      { k: 'idea', label: 'Método gráfico en PNL', text: 'Mismo método, pero las curvas de nivel pueden ser **circunferencias**: f = (x − 2)² + (y − 5)² es la **distancia al cuadrado** al punto (2, 5). Mínimo: el punto de la región **más cercano**; máximo: el **más lejano**. Si (2, 5) está dentro, el mínimo es ese punto con valor 0.', src: 'Tus apuntes · 2.3',
        n: 'En programación no lineal el método es el mismo, pero las curvas de nivel pueden ser circunferencias. Por ejemplo, f igual a x menos 2 al cuadrado más y menos 5 al cuadrado mide la distancia al cuadrado al punto 2, 5. El mínimo es el punto de la región más cercano a 2, 5, y el máximo el más lejano. Si 2, 5 está dentro de la región, el mínimo es ese mismo punto, con valor cero.' }
    ] },
    { title: '3. Análisis de sensibilidad con Solver', scenes: [
      { k: 'idea', label: 'Qué te piden', text: 'Para más de 2 variables se usa el **método Símplex** (Dantzig, 1947), en la práctica con el **Solver** de Excel. Al examen le importa **plantear e interpretar las tablas**, no hacer el Símplex.', src: 'Tus apuntes · 2.4',
        n: 'Para más de dos variables se usa el método Símplex, de Dantzig, 1947, en la práctica con el Solver de Excel. Al examen le importa plantear e interpretar las tablas, no hacer el Símplex.' },
      { k: 'table', h: 'Tabla 1 · Celdas variables (coeficientes de f)', cols: ['Columna', 'Qué significa'], items: [
        { c: ['Valor final', 'El óptimo (cuánto producir de cada cosa)'], n: 'La tabla 1, celdas variables, para los coeficientes de la función objetivo. Valor final: el óptimo, cuánto producir de cada cosa.' },
        { c: ['Coste reducido (gradiente reducido)', 'Para una variable que vale 0: cuánto **empeora** el valor óptimo si la obligas a valer 1. Si la variable es > 0, vale 0'], n: 'Coste reducido o gradiente reducido: para una variable que vale cero, cuánto empeora el valor óptimo si la obligas a valer 1. Si la variable es positiva, vale cero.' },
        { c: ['Coeficiente objetivo', 'El c actual (beneficio unitario)'], n: 'Coeficiente objetivo: el c actual, el beneficio unitario.' },
        { c: ['Permisible aumentar / reducir', 'Cuánto puede cambiar c **sin que cambie el punto óptimo**'], n: 'Y permisible aumentar y reducir: cuánto puede cambiar ese c sin que cambie el punto óptimo.' }
      ], foot: 'Regla: nuevo c en [c − reducir, c + aumentar] → **mismo punto**, recalculas f con el nuevo c. Fuera → no se puede decir nada.',
        outro: 'La regla: si el nuevo c está dentro del rango, el punto óptimo es el mismo y recalculas f con el nuevo c. Si se sale, no se puede decir nada con esa tabla.' },
      { k: 'table', h: 'Tabla 2 · Restricciones (constantes b)', cols: ['Columna', 'Qué significa'], items: [
        { c: ['Valor final', 'Cuánto recurso se usa. Si = disponible → saturada; si no, sobra'], n: 'La tabla 2, restricciones, para las constantes b. Valor final: cuánto recurso se usa. Si es igual a lo disponible, saturada; si no, sobra.' },
        { c: ['**Precio sombra**', 'El **λ** del Tema 1: cuánto cambia el valor óptimo por cada unidad más de recurso. Recurso que sobra → **precio sombra 0**'], n: 'Precio sombra: es el lambda del tema 1, cuánto cambia el valor óptimo por cada unidad más de recurso. Si el recurso sobra, su precio sombra es cero.' },
        { c: ['Permisible aumentar / reducir', 'Cuánto puede cambiar b **sin que cambie el precio sombra**'], n: 'Permisible aumentar y reducir: cuánto puede cambiar b sin que cambie el precio sombra, la estructura de la solución.' }
      ], foot: 'Regla: nuevo b en el rango → **Δf = precio sombra × Δb**. El punto óptimo **sí cambia**, pero el valor se calcula con λ.',
        outro: 'La regla: si el nuevo b está en el rango, delta f es precio sombra por delta b. El punto óptimo sí cambia, pero el valor se calcula con lambda.' },
      { k: 'calc', h: 'Ejemplo de la teoría: max 25x + 30y s.a. 6x + 10y ≤ 600, 9x + 3y ≤ 720', given: 'Óptimo (75, 15), valor 2.325 · c₁ = 25 con rango [18, 90] · b₁ = 600 con rango [480, 2.400] y λ₁ = 2,708', items: [
        { d: 'c₁ = 20 (dentro)', t: 'Sigue (75, 15) → f = 20·75 + 30·15 = **1.950**', n: 'Ejemplo de la teoría. Máximo de 25x más 30y, con óptimo 75, 15 y valor 2.325. El coeficiente c1, 25, tiene rango de 18 a 90. Si c1 pasa a 20, está dentro: sigue el punto 75, 15, y f es 20 por 75 más 30 por 15, 1.950.' },
        { d: 'c₁ = 15 (fuera)', t: 'No se puede decir nada', n: 'Si c1 pasa a 15, está fuera del rango: no se puede decir nada.' },
        { d: 'b₁ = 1.200 (+600, dentro)', t: 'Δf = 2,708·600 = 1.624,8 → **3.949,8**', n: 'La constante b1, 600, tiene rango de 480 a 2.400 y precio sombra 2,708. Si pasa a 1.200, sube 600, dentro del rango: delta f igual a 2,708 por 600, 1.624,8. Nuevo valor, 3.949,8.' },
        { d: 'b₁ = 300 (fuera)', t: 'Fuera del rango', n: 'Si b1 pasa a 300, fuera del rango.' }
      ] },
      { k: 'calc', h: 'Examen tipo (Pràctica 3, Gutchi)', given: ['Solver: bolsos 0, carteras 36, mochilas 2', 'Precios sombra: piel 1 (aumentar 18 / reducir 2), costura 21 (aumentar 2 / reducir 12), acabado 0 (usa 20 de 45 h)'], items: [
        { d: '1. Beneficio óptimo', t: '22·36 + 45·2 = **882 €**', n: 'Un examen tipo, la Pràctica 3, Gutchi. Solver da: bolsos cero, carteras 36, mochilas 2. Precios sombra: piel 1, con aumentar 18 y reducir 2; costura 21, con aumentar 2 y reducir 12; acabado cero, que usa 20 de 45 horas. Uno: beneficio óptimo, 22 por 36 más 45 por 2, 882 euros.' },
        { d: '2. Piel 45 m (+3, dentro del aumento 18)', t: '882 + 1·3 = **885 €**', n: 'Dos: la piel sube a 45 metros, 3 más, dentro del aumento permitido de 18: 882 más 1 por 3, 885.' },
        { d: '3. Piel −1 m (dentro del reducir 2)', t: '**881 €**', n: 'Tres: la piel baja un metro, dentro del reducir 2: 881.' },
        { d: '4. ¿Pagar 15 €/h extra de costura?', t: 'Precio sombra 21 > 15 → **sí**, ganas ~6 € por hora (hasta 2 h extra)', n: 'Cuatro: ¿pagarías 15 euros por hora extra de costura? Su precio sombra es 21, mayor que 15: sí, ganas unos 6 euros por hora, válido hasta 2 horas extra, que es su aumento permisible.' },
        { d: '5. Acabado', t: 'Precio sombra 0: sobran 25 h → una hora más **no vale nada**', n: 'Cinco: el acabado tiene precio sombra cero, sobran 25 horas, así que una hora más no vale nada.' }
      ] }
    ] },
    { title: '4. Modelos económicos de PL', scenes: [
      { k: 'calc', h: 'Modelo de producción: P y Q con hierro, madera y plástico', given: ['$\\max B=22x+18y-100000$', '3x + 6y ≤ 54.000 · 6x + 4y ≤ 48.000 · 5x + 5y ≤ 50.000 · x, y ≥ 0 (toneladas pasadas a kg)'], items: [
        { d: 'Solución', t: '4.000 de P y 6.000 de Q → beneficio **96.000 u.m.**', n: 'El modelo de producción: maximizar beneficio con recursos limitados. P y Q, con hierro, madera y plástico, y costes fijos de 100.000. Las toneladas se pasan a kilos: 54 toneladas son 54.000 kilos. Solución: 4.000 de P y 6.000 de Q, beneficio 96.000.' },
        { d: 'Beneficio de P +4', t: '26 ∈ [18, 27] → mismo punto → **112.000**', n: 'Sensibilidad: si el beneficio de P sube 4, a 26, dentro del rango de 18 a 27: mismo punto, y el beneficio es 112.000.' },
        { d: 'Plástico +2 t', t: '52.000 ∈ [40.000, 52.500], λ₃ = 2 → 96.000 + 2·2.000 = **100.000**', n: 'Si el plástico sube 2 toneladas, a 52.000 kilos, dentro del rango de 40.000 a 52.500, con precio sombra 2: 96.000 más 2 por 2.000, 100.000.' }
      ] },
      { k: 'formula', h: 'Modelo de transporte', f: ['$\\min z=\\sum_{i,j} c_{ij}\\,x_{ij}$', '$\\sum_j x_{ij}\\le \\text{oferta}_i$', '$\\sum_i x_{ij}\\ge \\text{demanda}_j$'], items: [
        { p: 0, t: 'Minimizar el coste de enviar de almacenes a clientes', d: 'xᵢⱼ = unidades del origen i al destino j', n: 'El modelo de transporte: minimizar el coste de enviar desde almacenes a clientes. x i j son las unidades del origen i al destino j, y el coste es la suma de coste unitario por unidades.' },
        { p: 1, t: 'Almacenes: oferta máxima (≤)', d: '', n: 'Los almacenes tienen oferta máxima: menor o igual.' },
        { p: 2, t: 'Clientes: demanda mínima (≥)', d: 'Ejemplo M, N → A, B, C: óptimo (50, 250, 200, 150, 0, 0), coste 2.300 u.m.', n: 'Los clientes, demanda mínima: mayor o igual. Ejemplo con almacenes M y N y minoristas A, B y C: óptimo 50, 250, 200, 150, 0, 0, con coste 2.300.' }
      ], cols: 3 },
      { k: 'calc', h: 'Pràctica 3 (MG Auto): transporte', given: 'Coste mínimo: 80·1.000 + 100·1.300 + 68·1.400', items: [
        { d: 'Coste mínimo', t: '**305.200 $**', n: 'La Pràctica 3, MG Auto. Coste mínimo: 80 por 1.000, más 100 por 1.300, más 68 por 1.400: 305.200 dólares.' },
        { d: 'LA → Denver sube 10 $ (dentro del aumento de 20)', t: 'Misma solución, coste + 10·1.000 = **315.200 $**', n: 'Si el coste de Los Ángeles a Denver sube 10 dólares, dentro del aumento de 20: misma solución, y el coste sube 10 por las 1.000 unidades de esa ruta: 315.200.' },
        { d: 'Demanda de Denver +50 (precio sombra 100, rango +200)', t: 'Coste + **5.000 $**', n: 'Y si la demanda de Denver sube 50, con precio sombra 100 y rango de más 200: el coste sube 5.000.' }
      ] },
      { k: 'list', h: 'Dudas típicas', items: [
        { t: 'En un **min**, el precio sombra de una demanda es **positivo**', d: 'Más demanda = más coste. En un max, el de un recurso es lo que ganas', n: 'Dudas típicas. En un mínimo, el precio sombra de una demanda es positivo: más demanda, más coste. En un máximo, el de un recurso es lo que ganas.' },
        { t: '"Precio sombra" = "multiplicador" = **λ**', d: 'Lo máximo que pagarías por una unidad extra de recurso', n: 'Precio sombra, multiplicador y lambda son lo mismo: lo máximo que pagarías por una unidad extra de recurso.' },
        { t: 'Coeficientes de f → cambian el **valor**, no el punto', d: 'Constantes b → cambian el **punto y el valor**, pero no el precio sombra (dentro de los rangos)', n: 'Y la clave de la sensibilidad: los coeficientes de f cambian el valor, no el punto. Las constantes b cambian el punto y el valor, pero no el precio sombra, siempre dentro de los rangos.' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      M('Si un programa lineal tiene solución finita…', ['El óptimo está siempre en el interior', 'Hay un óptimo en un vértice del conjunto factible', 'Puede haber óptimos solo relativos', 'El conjunto factible no es convexo'], 1, '**Teorema fundamental de la PL**: hay un óptimo en un vértice.'),
      M('En la tabla del Solver, una restricción con holgura tiene precio sombra…', ['Positivo', 'Negativo', 'Cero', 'Igual al coeficiente objetivo'], 2, 'Recurso que sobra → **precio sombra 0**.'),
      M('El beneficio unitario de un producto cambia dentro de su rango permisible. ¿Qué pasa?', ['Cambia el punto óptimo y el valor', 'Mismo punto óptimo; recalculas el valor', 'Cambia el precio sombra', 'No se puede decir nada'], 1, 'Coeficientes de f → **mismo punto**, cambia el valor.'),
      Q('Precio sombra de la costura 21 €/h (aumentar 2). ¿Pagarías 15 €/h por horas extra?', '**Sí**, 21 > 15: ganas ~6 € por hora, hasta 2 h extra.', { rv: true }),
      Q('max 3x + 4y s.a. 3x + 5y ≤ 150, 3x + 3y ≤ 120. ¿Óptimo?', '(25, 15) con **B = 135**; ambas restricciones saturadas.', { rv: true }),
      { k: 'recap', core: 'Tema 2', items: [
        { t: 'Plantear: variables, objetivo, una restricción por recurso, no negatividad', n: 'Recapitulamos. Plantear: variables, función objetivo, una restricción por recurso y no negatividad.' },
        { t: 'PL: óptimo en un vértice; dos vértices → solución múltiple', n: 'En programación lineal, el óptimo está en un vértice; si son dos, solución múltiple.' },
        { t: 'Gráfico: rectas, vértices, curvas de nivel (o evaluar vértices)', n: 'Método gráfico: rectas, vértices y curvas de nivel, o evaluar en los vértices.' },
        { t: 'Solver: c en rango → mismo punto · b en rango → Δf = λ·Δb', n: 'Solver: un coeficiente dentro del rango deja el mismo punto; una constante dentro del rango cambia el valor en precio sombra por delta b.' },
        { t: 'Precio sombra 0 si sobra el recurso; compra si λ > precio', n: 'Y precio sombra cero si sobra el recurso. Próximo tema: integración.' }
      ] }
    ] }
  ]
});
}
