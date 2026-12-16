{
const { Q, M } = A.LX;
A.lesson('esta', 2, {
  short: 'Frecuencias',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Estadística I · Tema 2', h: 'Distribucions de freqüències', sub: 'Contar bien: la base de todo lo demás', meta: 'nᵢ · fᵢ · Nᵢ · Fᵢ · «menos de» frente a «o menos» · intervalos y densidad · gráficos · stem-and-leaf',
        intro: 'Segunda clase de Estadística: las distribuciones de frecuencias. Es lo que más sale en el examen y es muy mecánico, así que con práctica es un punto seguro.' },
      { k: 'idea', label: 'El tema en una frase', text: 'Una distribución de frecuencias es una **tabla** que dice **cuántas veces aparece cada valor**, para ver de un vistazo cómo se reparten los datos.', src: 'De tus apuntes, Tema 2',
        intro: 'En una frase: una distribución de frecuencias es una tabla que dice cuántas veces aparece cada valor, para ver de un vistazo cómo se reparten los datos.' },
      { k: 'cards', x: true, h: 'Antes de empezar: el símbolo Σ', cols: 2, items: [
        { t: 'Σ = «suma todo»', d: 'Σnᵢ significa n₁ + n₂ + n₃ + … La letra griega sigma mayúscula solo indica que sumes.', c: 'def', n: 'Un mini tutorial que no está en tus apuntes, por si nunca lo has visto. Este símbolo es la sigma mayúscula griega, y solo significa: suma todo. Sigma de n sub i es n uno más n dos más n tres, y así hasta el final.' },
        { t: 'El subíndice i', d: 'xᵢ es «el valor de la fila i»: x₁ es la primera fila, x₂ la segunda…', n: 'Y el subíndice i indica la fila. x sub uno es el valor de la primera fila, x sub dos el de la segunda. No hay más misterio.' }
      ] }
    ] },
    { title: '1. Las cuatro frecuencias', scenes: [
      { k: 'table', h: 'Las 4 frecuencias (lo que más sale en el examen)', cols: ['Símbolo', 'Nombre', 'Qué responde', 'Cálculo'], items: [
        { c: ['**nᵢ**', 'Freqüència absoluta', '¿Cuántos días se vendieron **exactamente** xᵢ libros?', 'Contando'], n: 'Imagina que cuentas cuántos libros compra la gente en una plataforma durante 60 días. La frecuencia absoluta, n sub i, responde: ¿cuántos días se vendieron exactamente x sub i libros? Se obtiene contando.' },
        { c: ['**fᵢ**', 'Freqüència relativa', '¿Qué **proporción** de días?', 'fᵢ = nᵢ / n'], n: 'La relativa, f sub i: ¿qué proporción de días? Es n sub i dividido entre el total, n.' },
        { c: ['**Nᵢ**', 'Absoluta acumulada', '¿Cuántos días xᵢ libros **o menos**?', 'Sumar nᵢ desde arriba'], n: 'La absoluta acumulada, N mayúscula sub i: ¿cuántos días se vendieron x sub i libros o menos? Se suma desde arriba.' },
        { c: ['**Fᵢ**', 'Relativa acumulada', '¿Qué proporción de días xᵢ o menos?', 'Fᵢ = Nᵢ / n'], n: 'Y la relativa acumulada, F mayúscula sub i: la proporción de días con x sub i o menos. Es N sub i entre n.' }
      ], foot: 'Comprobaciones: **Σnᵢ = n**, **Σfᵢ = 1**, el último **Nᵢ = n** y el último **Fᵢ = 1**. Y **nᵢ = Nᵢ − Nᵢ₋₁**.', outro: 'Cuatro comprobaciones que te salvan errores: la suma de las absolutas es n, la suma de las relativas es uno, la última acumulada absoluta es n y la última relativa acumulada es uno. Y al revés: n sub i es N sub i menos la acumulada anterior.' },
      { k: 'calc', h: 'Tutorial: construir la tabla paso a paso (n = 60)', given: ['X = libros vendidos al día (Wuolah)', 'nᵢ: 1→3 · 2→14 · 3→18 · 4→13 · 5→7 · 6→5'], items: [
        { d: 'Paso 1 · comprueba n', t: '3 + 14 + 18 + 13 + 7 + 5 = **60** ✓', n: 'Vamos a construir la tabla de tus apuntes paso a paso, como lo harías tú en el examen. Paso uno: suma las absolutas para comprobar n. 3 más 14 más 18 más 13 más 7 más 5: 60. Cuadra.' },
        { d: 'Paso 2 · fᵢ = nᵢ / 60', t: '0,05 · 0,233 · 0,30 · 0,217 · 0,117 · 0,083', n: 'Paso dos: divide cada absoluta entre 60. 3 entre 60 es 0,05; 14 entre 60, 0,233; 18 entre 60, 0,30; y así: 0,217, 0,117 y 0,083.' },
        { d: 'Paso 3 · Nᵢ: ve sumando', t: '3 → 3+14 = 17 → 17+18 = 35 → **48** → **55** → **60**', n: 'Paso tres: las acumuladas. Empiezas con 3. Sumas 14: 17. Sumas 18: 35. Luego 48, 55 y 60. La última es n: cuadra.' },
        { d: 'Paso 4 · Fᵢ = Nᵢ / 60', t: '0,05 · 0,283 · 0,583 · 0,80 · 0,917 · **1**', n: 'Paso cuatro: divide cada acumulada entre 60. 0,05; 0,283; 0,583; 0,80; 0,917; y 1. La última es uno: cuadra.' }
      ] },
      { k: 'table', h: 'La tabla terminada', cols: ['xᵢ', 'nᵢ', 'fᵢ', 'Nᵢ', 'Fᵢ'], items: [
        { c: ['1', '3', '0,05', '3', '0,05'], n: 'Esta es la tabla terminada.' },
        { c: ['2', '14', '0,233', '17', '0,283'] },
        { c: ['3', '18', '0,30', '35', '0,583'], n: 'Léela por filas. Por ejemplo, la fila del 3: 18 días se vendieron exactamente 3 libros, el 30 por ciento; y 35 días, el 58,3 por ciento, se vendieron 3 o menos.' },
        { c: ['4', '13', '0,217', '48', '0,80'] },
        { c: ['5', '7', '0,117', '55', '0,917'] },
        { c: ['6', '5', '0,083', '60', '1'] }
      ] },
      { k: 'calc', h: '«Menos», «más», «entre» en una variable discreta', given: ['Con la tabla anterior (n = 60)'], items: [
        { d: 'Exactamente 3', t: 'n(X = 3) = **18**', n: 'Ahora lo que más se pregunta: cómo leer menos, más y entre. En una variable discreta aquí sí importa si es menor o menor o igual. Exactamente 3: 18 días.' },
        { d: '5 o menos', t: 'n(X ≤ 5) = N(5) = **55**', n: 'Cinco o menos: la acumulada de 5, 55.' },
        { d: 'Menos de 5 (estricto)', t: 'n(X < 5) = N(4) = **48**', n: 'Menos de 5, estricto: el 5 no entra, así que es la acumulada de 4, 48.' },
        { d: '3 o más', t: 'n(X ≥ 3) = 60 − N(2) = 60 − 17 = **43**', n: 'Tres o más: el total menos los que tienen 2 o menos. 60 menos 17: 43.' },
        { d: 'Entre 3 y 5, ambos incluidos', t: 'N(5) − N(2) = 55 − 17 = **38**', n: 'Entre 3 y 5, ambos incluidos: 5 o menos, menos 2 o menos. 55 menos 17: 38.' },
        { d: 'Más de 3 y hasta 5', t: 'N(5) − N(3) = 55 − 35 = **20**', n: 'Más de 3 y hasta 5: 55 menos 35, 20.' }
      ] },
      { k: 'key', term: 'El truco de las acumuladas', def: '«≤ a» → **N(a)** · «< a» → **N(anterior a a)** · «≥ a» → **n − N(anterior a a)** · «> a» → **n − N(a)**',
        intro: 'El truco de tus apuntes para no fallar nunca. Menor o igual que a: la acumulada de a. Menor estricto que a: la acumulada del valor anterior. Mayor o igual que a: n menos la acumulada del anterior. Y mayor estricto que a: n menos la acumulada de a.' },
      M('Con la tabla de los libros, ¿cuántos días se vendieron más de 4 libros?', ['13', '12', '48', '25'], 1, '«> 4» → n − N(4) = 60 − 48 = **12** (días con 5 o 6 libros: 7 + 5 = 12).', { x: true })
    ] },
    { title: '2. Datos agrupados en intervalos', scenes: [
      { k: 'cards', h: 'Cuando hay muchos valores: clases [Lᵢ₋₁, Lᵢ)', cols: 3, items: [
        { t: 'Marca de classe', d: 'xᵢ = (Lᵢ₋₁ + Lᵢ) / 2. El valor que «representa» al intervalo en los cálculos.', c: 'def', n: 'Con una variable continua hay muchos valores distintos, y se agrupan en clases, intervalos cerrados por la izquierda y abiertos por la derecha. La marca de clase es el punto medio del intervalo, y es el valor que lo representa en los cálculos.' },
        { t: 'Amplada', d: 'aᵢ = Lᵢ − Lᵢ₋₁.', c: 'def', n: 'La amplitud es el ancho: límite superior menos inferior.' },
        { t: 'Densitat', d: 'dᵢ = nᵢ / aᵢ. Hace falta cuando los anchos son **distintos**.', c: 'hi', n: 'Y la densidad de frecuencia es la frecuencia dividida entre la amplitud. Hace falta cuando los intervalos tienen anchos distintos.' }
      ], foot: 'Anchura ≈ rango / nº de intervalos. En continuas da igual ≤ que <: un punto suelto tiene frecuencia 0.', outro: 'Para elegir la anchura: el rango, máximo menos mínimo, entre el número de intervalos. Y en continuas da igual menor que menor o igual, porque un punto suelto tiene frecuencia cero.' },
      { k: 'table', h: 'Ejemplo de las diapositivas: importe de tiquets (n = 150)', cols: ['[Lᵢ₋₁, Lᵢ)', 'xᵢ', 'nᵢ', 'fᵢ', 'Nᵢ', 'Fᵢ'], items: [
        { c: ['[0, 25)', '12,5', '60', '0,40', '60', '0,40'], n: 'Ejemplo de las diapositivas: el importe de 150 tiquets. Primer intervalo, de 0 a 25 euros: marca 12,5, 60 tiquets, el 40 por ciento.' },
        { c: ['[25, 50)', '37,5', '45', '0,30', '105', '0,70'], n: 'De 25 a 50: 45 tiquets, el 30 por ciento; acumulado, 105, el 70 por ciento.' },
        { c: ['[50, 75)', '62,5', '30', '0,20', '135', '0,90'], n: 'De 50 a 75: 30 tiquets.' },
        { c: ['[75, 100)', '87,5', '15', '0,10', '150', '1,00'], n: 'Y de 75 a 100: 15 tiquets. Acumulado final, 150 y uno.' }
      ], foot: 'Intervalo **modal**: [0, 25) (más frecuencia, anchos iguales). Intervalo de la **mediana**: [25, 50), el primero con F ≥ 0,50.', outro: 'El intervalo modal es el de 0 a 25, el de más frecuencia, porque todos tienen el mismo ancho. Y el intervalo que contiene la mediana es el de 25 a 50: el primero cuya F llega a 0,50.' },
      { k: 'graph', h: 'Histograma de los tiquets', ax: { x: [0, 100], y: [0, 70], xl: 'importe (€)', yl: 'nᵢ', xt: [0, 25, 50, 75, 100], yt: [0, 15, 30, 45, 60] },
        items: [
          { g: [{ hist: [[0, 25, 60, '60'], [25, 50, 45, '45'], [50, 75, 30, '30'], [75, 100, 15, '15']], c: 'tc' }], t: 'Variable **continua** → **histograma**: barras pegadas, una por intervalo.', n: 'Para una continua, el gráfico es el histograma: barras pegadas, una por intervalo. Como aquí todos los anchos son iguales, la altura puede ser la frecuencia.' },
          { g: [{ ln: [[12.5, 60], [37.5, 45], [62.5, 30], [87.5, 15]], c: 'acc', lab: 'polígono', at: [62.5, 30], dx: 10, dy: -16 }], t: 'Uniendo las marcas de clase sale el **polígono de frecuencias**.', n: 'Si unes los puntos medios de las barras sale el polígono de frecuencias.' }
        ] },
      { k: 'table', h: 'Anchos distintos: edad de trabajadores', cols: ['Intervalo', 'Amplada', 'Marca', 'nᵢ', 'dᵢ = nᵢ/aᵢ'], items: [
        { c: ['[18, 30)', '12', '24', '48', '**4**'], n: 'Ahora un ejemplo con anchos distintos: la edad de unos trabajadores. De 18 a 30, ancho 12, 48 personas: densidad 48 entre 12, 4.' },
        { c: ['[30, 45)', '15', '37,5', '90', '**6**'], n: 'De 30 a 45, ancho 15, 90 personas: densidad 6.' },
        { c: ['[45, 65)', '20', '55', '60', '**3**'], n: 'De 45 a 65, ancho 20, 60 personas: densidad 3.' }
      ], foot: 'En el histograma se dibuja la **densidad**: así el **área** de cada barra es proporcional a su frecuencia.', outro: 'Aunque el intervalo de 30 a 45 tenga 90 personas, en el histograma se dibuja la densidad. Así el área de cada barra, ancho por alto, es proporcional a su frecuencia. Si dibujaras n sub i, el intervalo ancho parecería más lleno de lo que está.' },
      { k: 'graph', h: 'Histograma con anchos distintos', ax: { x: [15, 65], y: [0, 7], xl: 'edad', yl: 'densidad', xt: [18, 30, 45, 65], yt: [0, 2, 4, 6] },
        items: [
          { g: [{ hist: [[18, 30, 4, 'd=4'], [30, 45, 6, 'd=6'], [45, 65, 3, 'd=3']], c: 'tc' }], t: 'Altura = densidad → **área = nᵢ**: 12·4 = 48 · 15·6 = 90 · 20·3 = 60.', n: 'Mira: la altura es la densidad, y el área de cada barra es su frecuencia. 12 por 4, 48. 15 por 6, 90. 20 por 3, 60.' }
        ] }
    ] },
    { title: '3. Cualitativas y gráficos', scenes: [
      { k: 'compare', h: 'Frecuencias en variables cualitativas', cols: ['Nominal', 'Ordinal'], items: [
        { l: 'Ejemplo', c: ['Tipo de alojamiento: hotel 160, cámping 24…', 'Estudios: nulos 9, básicos 27, secundarios 36, superiores 18 (n = 90)'], n: 'En las variables cualitativas. Nominal: tipo de alojamiento, hotel 160, cámping 24. Ordinal: nivel de estudios, nulos 9, básicos 27, secundarios 36, superiores 18, con n igual a 90.' },
        { l: 'Frecuencias', c: ['Solo nᵢ y fᵢ. **Las acumuladas no tienen sentido** (no hay orden)', 'Sí se pueden acumular: F(Secundarios) = 72/90 = **0,80**'], n: 'En la nominal solo hay absolutas y relativas: las acumuladas no tienen sentido porque no hay orden. En la ordinal sí se acumula: hasta secundarios hay 9 más 27 más 36, 72 personas, y 72 entre 90 es 0,80.' }
      ] },
      { k: 'table', h: 'Gráficos: cuál usar', cols: ['Variable', 'Gráfico simple', 'Gráfico acumulado'], items: [
        { c: ['Cualitativa nominal', 'Barras, sectores (pastel), pictograma', 'No tiene'], n: 'Qué gráfico usar. Cualitativa nominal: barras, sectores o pictograma, sin acumulado.' },
        { c: ['Cualitativa ordinal', 'Barras', 'Escalera'], n: 'Ordinal: barras, y la escalera para el acumulado.' },
        { c: ['Cuantitativa discreta', 'Diagrama de barras (bastones)', '**Escalera** (función escalonada)'], n: 'Cuantitativa discreta: diagrama de barras o bastones, y la escalera.' },
        { c: ['Cuantitativa continua', '**Histograma** (área = frecuencia) y polígono', '**Polígono de frecuencias acumuladas** (ojiva)'], n: 'Cuantitativa continua: histograma y polígono, y para el acumulado, el polígono de frecuencias acumuladas, la ojiva.' },
        { c: ['Muestras pequeñas', '**Stem-and-leaf** (tallo y hojas)', '—'], n: 'Y para muestras pequeñas, el diagrama de tallo y hojas.' }
      ] },
      { k: 'graph', h: 'Bastones y escalera (los libros)', ax: { x: [0, 7], y: [0, 1.05], xl: 'libros', yl: 'f / F', xt: [1, 2, 3, 4, 5, 6], yt: [0, 0.5, 1] },
        items: [
          { g: [{ bars: [[1, 0.05, 'tc'], [2, 0.233, 'tc'], [3, 0.3, 'tc'], [4, 0.217, 'tc'], [5, 0.117, 'tc'], [6, 0.083, 'tc']], bw: 0.12 }], t: 'Discreta → **bastones**: una barra fina en cada valor, de altura fᵢ.', n: 'Así se ven los dos gráficos de una discreta con los libros. Los bastones: una barra fina en cada valor, con altura su frecuencia relativa.' },
          { g: [{ ln: [[0, 0], [1, 0], [1, 0.05], [2, 0.05], [2, 0.283], [3, 0.283], [3, 0.583], [4, 0.583], [4, 0.8], [5, 0.8], [5, 0.917], [6, 0.917], [6, 1], [7, 1]], c: 'acc', lab: 'F(x)', at: [6.2, 1] }], t: 'La acumulada es una **escalera**: salta en cada valor y se queda plana entre valores. Acaba en 1.', n: 'Y la acumulada es una escalera: salta en cada valor y se queda plana entre valores, hasta llegar a uno.' }
        ] },
      { k: 'cards', h: 'Stem-and-leaf (tallo y hojas)', cols: 2, items: [
        { t: 'Cómo funciona', d: 'Cada dato se parte en **tallo** (cifras de la izquierda) y **hoja** (última cifra).', n: 'El diagrama de tallo y hojas: cada dato se parte en tallo, las cifras de la izquierda, y hoja, la última cifra.' },
        { t: '★ Leaf unit', d: 'Si dice «1 | 2 represents 12», el dato es 12; si dice «represents 1200», es 1.200.', c: 'err', n: 'Atención al leaf unit: si dice uno barra dos representa 12, el dato es 12; si dice que representa 1.200, el dato es 1.200. Míralo antes de leer ningún número.' },
        { t: 'Columna de la izquierda', d: 'Acumula frecuencias desde arriba y desde abajo hasta la mitad; el número entre **paréntesis** es la clase de la mediana.', n: 'La columna de la izquierda acumula frecuencias desde arriba y desde abajo hasta la mitad, y el número entre paréntesis es la clase de la mediana, con sus casos sin acumular.' },
        { t: 'Para qué', d: 'Sacar mínimo, máximo y cuantiles a mano.', n: 'Sirve para sacar a mano el mínimo, el máximo y los cuantiles.' }
      ] },
      { k: 'example', x: true, h: 'Tutorial: leer un tallo y hojas', given: 'Leaf unit = 1 · «2 | 3 represents 23»', items: [
        { t: '1 | 5 8 → datos **15, 18**', n: 'Te pongo un ejemplo mío para practicar. El leaf unit es 1, y dos barra tres representa 23. La fila uno barra cinco ocho son los datos 15 y 18.' },
        { t: '2 | 0 3 3 7 → datos **20, 23, 23, 27**', n: 'La fila dos barra cero tres tres siete son 20, 23, 23 y 27.' },
        { t: '3 | 1 → dato **31**', n: 'Y tres barra uno es 31.' }
      ], res: '7 datos · mínimo 15 · máximo 31 · mediana (4.º dato) = **23**', outro: 'En total, 7 datos. El mínimo, 15; el máximo, 31; y la mediana, el dato del medio, el cuarto, es 23.' }
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      { k: 'errors', h: 'Trampas típicas', items: [
        { bad: 'No sé cuánto vale n.', good: 'Léelo en la última fila: **N final = n**, **F final = 1**.', n: 'Trampas típicas. Si no sabes n, búscalo en la última fila: la última acumulada absoluta es n.' },
        { bad: 'Me dan fᵢ y una Nᵢ, pero no n.', good: '**n = Nᵢ / Fᵢ**.', n: 'Si te dan las relativas y una acumulada absoluta, sacas n dividiendo esa acumulada entre su F.' },
        { bad: 'En discretas, «menos de 5» = «5 o menos».', good: '«Menos de 5» es **N(4)**; «5 o menos» es **N(5)**.', n: 'Y en discretas, menos de 5 no es lo mismo que 5 o menos.' },
        { bad: 'Con anchos distintos, la barra más alta es la de más nᵢ.', good: 'Se dibuja la **densidad** nᵢ/aᵢ.', n: 'Con anchos distintos, el histograma se dibuja con densidades.' }
      ] },
      M('Con la tabla de los libros, ¿qué proporción de días se vendieron entre 2 y 4 libros, ambos incluidos?', ['0,75', '0,517', '0,80', '0,45'], 0, 'F(4) − F(1) = 0,80 − 0,05 = **0,75** (o (14 + 18 + 13)/60 = 45/60).', { x: true }),
      M('Una variable cualitativa nominal…', ['Tiene frecuencias acumuladas', 'Se representa con un histograma', 'Solo tiene nᵢ y fᵢ', 'Se representa con una escalera'], 2, 'Sin orden no se puede acumular: **solo nᵢ y fᵢ** (barras o sectores).'),
      Q('¿Por qué con intervalos de distinta anchura se dibuja la densidad en el histograma?', 'Para que el **área** de cada barra (anchura × altura) sea proporcional a su frecuencia. Si dibujaras nᵢ, los intervalos anchos parecerían más llenos de lo que están.', { rv: true }),
      Q('Escribe el truco para «≥ a» y «> a» en una discreta.', '«≥ a» → n − N(anterior a a). «> a» → n − N(a).', { rv: true }),
      { k: 'recap', core: 'Frecuencias', items: [
        { t: 'nᵢ, fᵢ = nᵢ/n, Nᵢ, Fᵢ = Nᵢ/n', n: 'Recapitulamos. Las cuatro frecuencias.' },
        { t: 'Σnᵢ = n · Σfᵢ = 1 · último F = 1', n: 'Sus comprobaciones.' },
        { t: '≤, <, ≥, > con acumuladas', n: 'El truco de las acumuladas en discretas.' },
        { t: 'Intervalos: marca, amplitud, densidad', n: 'Con intervalos: marca de clase, amplitud y densidad.' },
        { t: 'Gráfico según el tipo de variable', n: 'El gráfico adecuado a cada variable.' },
        { t: 'Stem-and-leaf: mira el leaf unit', n: 'Y en el tallo y hojas, el leaf unit. En la próxima clase resumimos los datos con medias, medianas y varianzas.' }
      ] }
    ] }
  ]
});
}
