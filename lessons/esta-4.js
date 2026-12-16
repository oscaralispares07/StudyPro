{
const { Q, M } = A.LX;
const PTS = [[2, 8], [3, 9], [4, 12], [5, 11], [6, 15], [7, 14], [8, 18], [9, 17], [10, 21], [11, 25]];
A.lesson('esta', 4, {
  short: 'Bivariantes',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Estadística I · Tema 4', h: 'Distribucions bivariants', sub: '¿Están relacionadas dos variables?', meta: 'Tablas de contingencia · condicionadas · independencia · covarianza · correlación · recta MQO · R²',
        intro: 'Cuarta clase de Estadística: dos variables a la vez. La pregunta es siempre la misma: ¿están relacionadas?' },
      { k: 'compare', h: 'Dos herramientas según el tipo de variables', cols: ['Dos categóricas', 'Dos cuantitativas'], items: [
        { l: 'Herramienta', c: ['**Taules de contingència**', '**Correlación** y **recta de regresión**'], n: 'En una frase: si las dos variables son categóricas, usamos tablas de contingencia. Si son cuantitativas, correlación y recta de regresión.' },
        { l: 'Gráfico', c: ['Barras agrupadas, apiladas, al 100 %', 'Scatter-plot (nube de puntos)'], n: 'Para las categóricas, gráficos de barras agrupadas o apiladas; para las cuantitativas, la nube de puntos.' }
      ] }
    ] },
    { title: '1. Tablas de contingencia', scenes: [
      { k: 'table', h: 'X = miembros de la familia · Y = habitaciones (n = 50)', cols: ['X \\ Y', '1', '2', '3', '**n(X)**'], items: [
        { c: ['1', '2', '3', '5', '**10**'], n: 'Una tabla de doble entrada: filas, los valores de X; columnas, los de Y; y en cada celda, cuántas veces se da esa combinación. El ejemplo de Wuolah: X, miembros de la familia, e Y, habitaciones del piso, con 50 familias. Fila uno: familias de un miembro. 2 viven en pisos de una habitación, 3 en pisos de dos y 5 en pisos de tres. Total de la fila, 10.' },
        { c: ['2', '8', '5', '5', '**18**'], n: 'Familias de dos miembros: 8, 5 y 5. Total, 18.' },
        { c: ['3', '6', '7', '9', '**22**'], n: 'Familias de tres: 6, 7 y 9. Total, 22.' },
        { c: ['**n(Y)**', '**16**', '**15**', '**19**', '**50**'], n: 'Y la última fila son los totales por columna: 16 pisos de una habitación, 15 de dos y 19 de tres. En la esquina, el total: 50. Esos bordes se llaman marginales.' }
      ] },
      { k: 'table', h: 'Los cuatro tipos de frecuencia', cols: ['Tipo', 'Pregunta', 'Cálculo'], items: [
        { c: ['**Conjunta** nᵢⱼ / fᵢⱼ', '¿Qué % tiene 2 miembros **y** 3 habitaciones?', '5/50 = **10 %**'], n: 'Cuatro tipos de frecuencia. La conjunta: ¿qué porcentaje de familias tiene 2 miembros y 3 habitaciones? La celda, 5, entre el total, 50: un 10 por ciento.' },
        { c: ['**Marginal** (bordes)', '¿Qué % tiene 3 miembros?', '22/50 = **44 %**'], n: 'La marginal: ¿qué porcentaje tiene 3 miembros? El borde, 22, entre 50: 44 por ciento.' },
        { c: ['**Condicionada** Y/X', '**De las familias de 2 miembros**, ¿qué % vive en 3 habitaciones?', '5/18 = **27,8 %**'], n: 'La condicionada de Y sabiendo X: de las familias de 2 miembros, ¿qué porcentaje vive en 3 habitaciones? Ahora el total ya no es 50, sino las familias de 2 miembros, 18. 5 entre 18: 27,8 por ciento.' },
        { c: ['**Condicionada** X/Y', '**De los pisos de 2 habitaciones**, ¿qué % son de 3 miembros?', '7/15 = **46,7 %**'], n: 'Y la condicionada de X sabiendo Y: de los pisos de 2 habitaciones, ¿qué porcentaje son de 3 miembros? 7 entre 15: 46,7 por ciento.' }
      ] },
      { k: 'key', term: 'El denominador de la condicionada', def: 'Es **siempre el total del grupo que «ya sabes»**: la palabra que va detrás de «de los…» o «si sabemos que…». Las condicionadas son siempre **relativas**.',
        intro: 'La clave para no liarse con las condicionadas.',
        items: [{ t: 'f(Yⱼ/Xᵢ) = nᵢⱼ / nᵢ. → al revés: **nᵢⱼ = nᵢ. · f(Yⱼ/Xᵢ)**', n: 'La fórmula: la condicionada es la celda entre el total de su fila. Y al revés, la conjunta sale multiplicando la marginal por la condicionada: absoluta con absoluta, relativa con relativa.' }] },
      { k: 'cards', h: 'Tablas de proporciones y gráficos', cols: 2, items: [
        { t: 'Proporciones fila / columna', d: 'Dividir cada fila por su total da las condicionadas Y/X (cada fila suma 100 %); cada columna por su total, las X/Y.', n: 'Si divides cada fila por su total, obtienes las condicionadas de Y sabiendo X, y cada fila suma cien. Si divides cada columna por su total, las de X sabiendo Y.' },
        { t: 'Gráficos', d: 'Barras agrupadas, apiladas y **apiladas al 100 %** (la mejor para ver si las condicionadas cambian).', n: 'Los gráficos: barras agrupadas, apiladas, y apiladas al 100 por ciento, que es la mejor para ver si las condicionadas cambian.' }
      ] },
      { k: 'key', term: 'Independencia estadística', def: 'Saber una variable no te dice nada de la otra: **todas las condicionadas son iguales entre sí e iguales a la marginal**.',
        intro: 'Dos variables son independientes si saber una no te dice nada de la otra. Se nota en que todas las condicionadas son iguales entre sí, e iguales a la marginal. En las barras al 100 por ciento, todas las barras serían iguales.',
        items: [{ t: 'Entonces: **fᵢⱼ = fᵢ. · f.ⱼ** y **nᵢⱼ esperada = nᵢ. · n.ⱼ / n**', n: 'Y entonces la conjunta sale de multiplicar las marginales. La frecuencia esperada de una celda es el total de su fila por el total de su columna, entre n.' }] },
      { k: 'calc', h: 'Cómo comprobarlo en el examen', given: ['Celda (1 miembro, 1 habitación): observada = 2', 'Fila: 10 · columna: 16 · n = 50'], items: [
        { d: 'Esperada si fueran independientes', t: '10 · 16 / 50 = **3,2**', n: 'Cómo comprobarlo en el examen: calcula la frecuencia esperada de una celda y compárala con la observada. Celda de un miembro y una habitación: 10 por 16 entre 50, 3,2.' },
        { d: 'Comparar', t: 'Observada 2 ≠ 3,2 → **no son independientes**', n: 'Se observan 2, no 3,2. Basta una celda que no coincida: no son independientes.' }
      ], res: 'Si fueran independientes, ¿qué % estaría en esa celda? → esperada / n', outro: 'Pregunta típica: si fueran independientes, qué porcentaje de individuos estaría en tal celda. Calculas la esperada y la divides entre n. Y la media condicionada es la media de Y solo para un valor de X: si las variables son independientes, todas coinciden con la marginal, aunque al revés no siempre.' },
      M('En la tabla de familias, de las familias de 3 miembros, ¿qué proporción vive en pisos de 1 habitación?', ['6/50 = 12 %', '6/22 = 27,3 %', '6/16 = 37,5 %', '22/50 = 44 %'], 1, '«De las familias de 3 miembros» → denominador **22**. Condicionada: 6/22 = **27,3 %**.', { x: true })
    ] },
    { title: '2. Covarianza y correlación', scenes: [
      { k: 'graph', x: true, h: 'El scatter-plot y los cuatro cuadrantes', ax: { x: [0, 12], y: [0, 28], xl: 'X (independent)', yl: 'Y (dependent)' },
        items: [
          { g: PTS.map(p => ({ pt: p, c: 'tc', r: 6 })), t: 'Cada punto es una observación (Xᵢ, Yᵢ). X = **independent** (explicativa); Y = **dependent** (explicada).', n: 'Pasamos a dos variables cuantitativas. El scatter-plot: cada punto es una observación. X es la variable independiente o explicativa; Y, la dependiente o explicada. Estos puntos son un ejemplo mío para que lo veas.' },
          { g: [{ ln: [[6.5, 0], [6.5, 28]], c: 'mute', dash: true, lab: 'X̄', at: [6.5, 27] }, { ln: [[0, 15], [12, 15]], c: 'mute', dash: true, lab: 'Ȳ', at: [11.2, 15] }], t: 'Cruz en (X̄, Ȳ): arriba-derecha y abajo-izquierda **suman positivo**; los otros dos restan.', n: 'La idea gráfica de la covarianza: parte el gráfico en cuatro cuadrantes con una cruz en las medias. Los puntos de arriba a la derecha y de abajo a la izquierda suman positivo; los otros dos restan.' },
          { g: [{ tx: '+', at: [9.5, 24], c: 'green' }, { tx: '+', at: [3, 5], c: 'green' }, { tx: '−', at: [3, 24], c: 'red' }, { tx: '−', at: [9.5, 5], c: 'red' }], t: 'Aquí casi todos están en los cuadrantes «+» → **Sₓᵧ > 0**: asociación lineal positiva.', n: 'Aquí casi todos están en los cuadrantes positivos, así que la covarianza es positiva: asociación lineal positiva. Sube X, sube Y.' }
        ] },
      { k: 'formula', h: 'La covarianza', f: ['Sₓᵧ', '=', '$\\frac{\\sum (X_i - \\bar X)(Y_i - \\bar Y)}{n-1}$', '=', '$\\frac{\\sum X_iY_i - n\\bar X\\bar Y}{n-1}$'], cols: 2, items: [
        { p: 0, tag: 'signo', t: '> 0 positiva · < 0 negativa · = 0 sin asociación **lineal**', n: 'La covarianza mide si X e Y se mueven juntas. Positiva, asociación positiva; negativa, negativa; cero, no hay asociación lineal.' },
        { p: 2, tag: 'pega', t: '**No está acotada**: no mide la intensidad', d: 'Le afectan los cambios de escala (a·c·Sₓᵧ), no los de origen. La varianza es la covarianza de una variable consigo misma.', n: 'Su pega: no está acotada, así que no mide la intensidad. Le afectan los cambios de escala, no los de origen. Y una curiosidad: la varianza es la covarianza de una variable consigo misma.' },
        { p: 4, tag: '★ trampa', t: 'Independientes → Sₓᵧ = 0, pero **Sₓᵧ = 0 no implica independencia**', d: 'Puede haber una relación en forma de U.', c: 'err', n: 'Y la trampa: si son independientes, la covarianza es cero. Pero una covarianza cero no implica independencia: puede haber una relación en forma de U, que no es lineal.' }
      ] },
      { k: 'formula', h: 'El coeficiente de correlación de Pearson', f: ['r', '=', '$\\frac{S_{XY}}{S_X S_Y}$', '−1 ≤ r ≤ 1'], cols: 3, items: [
        { p: 3, tag: 'extremos', t: 'r = 1 positiva perfecta · r = −1 negativa perfecta · r = 0 sin relación lineal', n: 'Para medir la intensidad, se divide la covarianza entre las dos desviaciones: el coeficiente de correlación de Pearson, que va de menos uno a uno. Uno, relación lineal positiva perfecta; menos uno, negativa perfecta; cero, sin relación lineal.' },
        { p: 2, tag: 'intensidad', t: 'Más cerca de ±1 → más intensa', n: 'Cuanto más cerca de más o menos uno, más intensa.' },
        { p: 0, tag: 'propiedades', t: 'No le afectan las transformaciones lineales · **no se expresa en %**', n: 'No le afectan las transformaciones lineales, y equivale a la covarianza de las variables tipificadas. Ojo: r no se expresa en porcentaje.' }
      ], outro: 'Con más variables se usan matrices: el vector de medias, la matriz de varianzas y covarianzas, con varianzas en la diagonal, y la matriz de correlaciones, con unos en la diagonal.' },
      M('Si la covarianza entre dos variables es 0…', ['Son independientes seguro', 'No hay asociación lineal, pero puede haber otra relación', 'r = 1', 'La recta de regresión es vertical'], 1, '**Sₓᵧ = 0 no implica independencia**: puede haber una relación no lineal (en forma de U).')
    ] },
    { title: '3. La recta de regresión (MQO)', scenes: [
      { k: 'graph', x: true, h: 'Mínimos cuadrados: la recta que mejor pasa', ax: { x: [0, 12], y: [0, 28], xl: 'X', yl: 'Y' },
        items: [
          { g: PTS.map(p => ({ pt: p, c: 'tc', r: 5 })).concat([{ ln: [[1, 5.1], [12, 24.8]], c: 'acc', w: 3, lab: 'Ŷ = a + bX' }]), t: 'Buscamos la recta **Ŷ = a + bX** que mejor pasa por la nube.', n: 'El ajuste lineal por mínimos cuadrados ordinarios, MQO. Buscamos la recta Y gorro igual a a más b por X que mejor pasa por la nube de puntos.' },
          { g: [{ ln: [[4, 12], [4, 10.5]], c: 'red', w: 2.5 }, { ln: [[11, 25], [11, 23]], c: 'red', w: 2.5, lab: 'eᵢ', dx: 8, dy: 0 }, { ln: [[5, 11], [5, 12.3]], c: 'red', w: 2.5 }], t: '**Residuo** eᵢ = Yᵢ − Ŷᵢ: distancia **vertical** de cada punto a la recta.', n: 'El residuo es la distancia vertical de cada punto a la recta: el valor real menos el estimado.' },
          { g: [], t: '«Mejor» = la que hace **mínima la suma de residuos al cuadrado** (SQR).', n: 'Y la mejor recta es la que hace mínima la suma de los residuos al cuadrado. De ahí el nombre: mínimos cuadrados.' }
        ] },
      { k: 'formula', h: 'Las fórmulas: primero b, luego a', f: ['b = $\\frac{S_{XY}}{S_X^2}$', '·', 'a = Ȳ − b·X̄'], cols: 2, items: [
        { p: 0, tag: 'pendiente', t: 'b = Sₓᵧ / S²ₓ = r·Sᵧ/Sₓ', d: 'b, Sₓᵧ y r tienen **siempre el mismo signo**.', n: 'Derivando la suma de residuos al cuadrado sale el sistema de ecuaciones normales. Pero es más rápido directamente: primero b, la covarianza entre la varianza de X.' },
        { p: 2, tag: 'ordenada', t: 'a = Ȳ − b·X̄', d: 'La recta pasa siempre por (X̄, Ȳ).', n: 'Y luego a, la media de Y menos b por la media de X. b, la covarianza y r siempre tienen el mismo signo.' }
      ], outro: 'Las ecuaciones normales, por si te las piden: suma de Y igual a n por a más b por suma de X; y suma de XY igual a a por suma de X más b por suma de X cuadrado.' },
      { k: 'cards', h: 'Interpretar a y b', cols: 2, items: [
        { t: 'b (pendiente)', d: 'Cuánto cambia Ŷ cuando X sube **1 unidad**. Pisos: Ŷ = 122,14 + 3,35X → cada m² extra sube el precio estimado **3,35 mil €**. b **no es una elasticidad**.', c: 'hi', n: 'Interpretación. b, la pendiente: cuánto cambia la Y estimada cuando X sube una unidad. El ejemplo de los pisos: Y gorro igual a 122,14 más 3,35 X. Cada metro cuadrado extra sube el precio estimado 3,35 mil euros. b no es una elasticidad.' },
        { t: 'a (ordenada)', d: 'Ŷ cuando X = 0. A menudo **no tiene sentido** (un piso de 0 m²): es secundario.', n: 'a es el valor estimado cuando X vale cero. A menudo no tiene sentido, como un piso de cero metros, así que es secundario.' }
      ] },
      { k: 'list', h: 'Lo que siempre se cumple en MQO', items: [
        { t: 'Σeᵢ = 0', d: 'Los residuos se anulan.', n: 'Lo que siempre se cumple: los residuos suman cero.' },
        { t: 'La media de Ŷ = Ȳ y la recta pasa por (X̄, Ȳ)', n: 'La media de los valores estimados es la media de Y, y la recta pasa por el punto de medias.' },
        { t: 'ΣXᵢeᵢ = 0 y ΣŶᵢeᵢ = 0', d: 'Los residuos no están correlacionados con X.', n: 'Y los residuos no están correlacionados con X.' },
        { t: 'e > 0: el punto está **por encima** de la recta', d: 'Lo real supera lo estimado. e < 0: por debajo.', n: 'Un residuo positivo significa que el punto está por encima de la recta: lo real supera lo estimado.' }
      ] },
      { k: 'cards', h: 'Predicción (y la trampa de extrapolar)', cols: 2, items: [
        { t: 'Predecir', d: 'Ŷ₀ = a + bX₀: el valor **esperado** de Y. Piso de 105 m² → 122,14 + 3,35·105 ≈ **473,9 mil €**.', c: 'ok', n: 'Para predecir, metes el valor de X en la recta. Un piso de 105 metros: 122,14 más 3,35 por 105, unos 473,9 mil euros. Se interpreta como el valor esperado de Y.' },
        { t: 'No extrapolar', d: 'No predigas para X **fuera del rango** observado. Un piso de 180 m², si queda fuera, no se debe predecir.', c: 'err', n: 'Pero no extrapoles: no predigas para valores de X fuera del rango observado. Un piso de 180 metros, si queda fuera del rango de la muestra, no se debe predecir.' }
      ] },
      { k: 'formula', h: 'Bondad del ajuste: R²', f: ['SQT', '=', 'SQE', '+', 'SQR'], cols: 3, items: [
        { p: 0, tag: 'total', t: 'SQT = Σ(Yᵢ − Ȳ)² = (n − 1)S²ᵧ', n: 'La bondad del ajuste. La variación total de Y, SQT, se reparte en dos partes.' },
        { p: 2, tag: 'explicada', t: 'SQE = Σ(Ŷᵢ − Ȳ)² = b²(n − 1)S²ₓ', n: 'La explicada por la recta, SQE.' },
        { p: 4, tag: 'residual', t: 'SQR = Σeᵢ²', n: 'Y la residual, SQR, lo que la recta no explica.' }
      ], outro: 'El coeficiente de determinación, R cuadrado, es la explicada entre la total, o uno menos la residual entre la total. Va de cero a uno, y en regresión simple es r al cuadrado. Un R cuadrado de 0,79 se lee: el 79 por ciento de la variación de Y queda explicada por la variación de X.' },
      { k: 'calc', h: 'Ejemplo completo: publicidad e ingresos (n = 10)', given: ['ΣX = 65 · ΣY = 150', 'Σ(X − X̄)² = 82,5 · ΣY² = 2.466', 'Σ(X − X̄)(Y − Ȳ) = 126'], items: [
        { d: '1 · Medias', t: 'X̄ = **6,5** · Ȳ = **15**', n: 'El ejemplo completo de Wuolah: X, gasto en publicidad; Y, ingresos; 10 observaciones. Uno, las medias: 6,5 y 15.' },
        { d: '2 · Varianzas y covarianza', t: 'S²ₓ = 82,5/9 = 9,167 · S²ᵧ = (2.466 − 2.250)/9 = 24 · Sₓᵧ = 126/9 = 14', n: 'Dos: la varianza de X, 82,5 entre 9, 9,167. La de Y, 2.466 menos 10 por 225, entre 9: 24. La covarianza, 126 entre 9: 14.' },
        { d: '3 · Correlación', t: 'r = 14 / (3,028 · 4,899) = **0,944**', n: 'Tres: r es 14 entre 3,028 por 4,899: 0,944. Asociación lineal positiva muy intensa.' },
        { d: '4 · Recta', t: 'b = 14/9,167 = 1,527 · a = 15 − 1,527·6,5 = 5,07 → **Ŷ = 5,07 + 1,527X**', n: 'Cuatro: b, 14 entre 9,167, 1,527. a, 15 menos 1,527 por 6,5: 5,07. Cada unidad más de publicidad sube los ingresos estimados 1,527.' },
        { d: '5 · R²', t: 'R² = 0,944² = **0,891** · SQT 216 = SQE 192,4 + SQR 23,6', n: 'Cinco: R cuadrado, 0,944 al cuadrado, 0,891. El 89,1 por ciento de la variación de los ingresos la explica la publicidad. SQT 216 es igual a SQE 192,4 más SQR 23,6.' }
      ], res: 'Ojo: Wuolah pone r = 0,89, pero eso es **R²**; r = 0,944', outro: 'Ojo con dos erratas de Wuolah que señalan tus apuntes: pone r igual a 0,89, pero eso es R cuadrado. Y su predicción con X igual a 14 es una extrapolación, porque X solo va de 2 a 11. Tampoco despejes X para conseguir una Y: la recta está pensada para predecir Y a partir de X, no al revés.' },
      M('Si r = 0,9, ¿qué proporción de la variación de Y explica la recta?', ['90 %', '81 %', '95 %', '9 %'], 1, 'R² = r² = 0,81 → **81 %**. r no se expresa en %; R² sí.', { x: true })
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      { k: 'exam', items: [
        { t: 'Conjunta, marginal y condicionadas (el denominador es lo que «ya sabes»).', n: 'Para el examen: las cuatro frecuencias de una tabla de contingencia.' },
        { t: 'Independencia: esperada = nᵢ. · n.ⱼ / n; basta una celda distinta.', n: 'Comprobar la independencia con la frecuencia esperada.' },
        { t: 'Covarianza (signo) y r (intensidad, entre −1 y 1, no en %).', n: 'Covarianza y correlación.' },
        { t: 'Recta: b = Sₓᵧ/S²ₓ, a = Ȳ − bX̄; interpretar b; no extrapolar.', n: 'La recta, su interpretación y no extrapolar.' },
        { t: 'R² = SQE/SQT = r², en %.', n: 'Y R cuadrado.' }
      ] },
      Q('¿Qué significa un residuo negativo?', 'Que el punto está **por debajo** de la recta: el valor real es menor que el estimado.', { rv: true }),
      Q('Escribe la frecuencia esperada de una celda si X e Y fueran independientes.', 'nᵢⱼ esperada = nᵢ. · n.ⱼ / n (total de su fila × total de su columna / n).', { rv: true }),
      { k: 'recap', core: 'Bivariantes', items: [
        { t: 'Tablas: conjunta, marginal, condicionada', n: 'Recapitulamos. Tablas de contingencia con sus cuatro frecuencias.' },
        { t: 'Independencia: condicionadas = marginal', n: 'Independencia: todas las condicionadas iguales a la marginal.' },
        { t: 'Sₓᵧ: signo · r: intensidad', n: 'La covarianza da el signo; r, la intensidad.' },
        { t: 'MQO: b = Sₓᵧ/S²ₓ, a = Ȳ − bX̄', n: 'La recta de mínimos cuadrados.' },
        { t: 'R² = r²: % de variación explicada', n: 'Y R cuadrado. En la próxima clase empezamos la probabilidad.' }
      ] }
    ] }
  ]
});
}
