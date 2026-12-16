{
const { Q, M } = A.LX;
const curve = (f, a, b, k = 60) => Array.from({ length: k + 1 }, (_, i) => { const x = a + (b - a) * i / k; return [x, f(x)]; });
A.lesson('esta', 3, {
  short: 'Medidas de síntesis',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Estadística I · Tema 3', h: 'Mesures descriptives de síntesi', sub: 'Resumir muchos datos en pocos números', meta: 'Media, mediana y moda · cuantiles · box-plot · varianza y DQM · Txebixov · CV · transformación lineal · tipificación · forma',
        intro: 'Tercera clase de Estadística, la más larga del bloque descriptivo. Vamos a resumir muchos datos en pocos números. Te recomiendo verla en dos sesiones: hasta los cuantiles, y desde la dispersión.' },
      { k: 'cards', h: 'Tres preguntas sobre unos datos', cols: 3, items: [
        { t: '¿Dónde está el centro?', d: 'Medidas de **posición**: media, mediana, moda, cuantiles.', n: 'En una frase: resumir muchos datos en pocos números, que responden a tres preguntas. ¿Dónde está el centro? Medidas de posición.' },
        { t: '¿Cuánto se separan?', d: 'Medidas de **dispersión**: rango, RIQ, varianza, desviación, CV.', n: '¿Cuánto se separan los datos? Medidas de dispersión.' },
        { t: '¿Qué forma tienen?', d: 'Medidas de **forma**: asimetría y curtosis.', n: '¿Y qué forma tiene la distribución? Medidas de forma.' }
      ] }
    ] },
    { title: '1. Media, mediana y moda', scenes: [
      { k: 'table', h: 'Las tres medidas de posición central', cols: ['Medida', 'Qué es', 'Analogía', 'Ventaja', 'Pega'], items: [
        { c: ['**Mitjana**', 'Centro de gravedad', 'Donde la regla se equilibra', 'Usa todos los datos', 'La arrastran los **outliers**'], n: 'Tres medidas de centro. La media es el centro de gravedad: el punto donde una regla con los datos encima se equilibraría. Usa todos los datos, pero la arrastran los valores extremos, los outliers.' },
        { c: ['**Mediana**', 'Valor central con los datos ordenados (F = 0,50)', 'La persona del medio en una fila ordenada por altura', '**Robusta**', 'Solo usa los centrales'], n: 'La mediana es el valor central con los datos ordenados: la persona del medio en una fila ordenada por altura. Es robusta, no le afectan los outliers, pero solo usa los valores centrales.' },
        { c: ['**Moda**', 'Valor más frecuente', 'La talla que más se vende', 'Única para **nominales**', 'Puede haber varias o ninguna'], n: 'Y la moda es el valor más frecuente: la talla que más se vende. Es la única que vale para variables nominales, pero puede haber varias o ninguna.' }
      ] },
      { k: 'formula', h: 'La media: tres versiones de la misma idea', f: ['X̄ = $\\frac{\\sum X_i}{n}$', '=', '$\\frac{\\sum X_i n_i}{n}$', '=', '$\\sum X_i f_i$'], cols: 3, items: [
        { p: 0, tag: 'datos sueltos', t: 'Suma y divide', d: 'Visitas: 6, 1, 5, 0, 3 → 15/5 = **3**', n: 'La media tiene tres versiones de la misma idea. Con datos sueltos, sumas y divides: visitas al centro comercial 6, 1, 5, 0 y 3; suman 15, entre 5, media 3.' },
        { p: 2, tag: 'con frecuencias absolutas', t: 'Cada valor × las veces que sale', d: 'Y divides entre n.', n: 'Con una tabla de frecuencias absolutas, multiplicas cada valor por las veces que sale, sumas y divides entre n.' },
        { p: 4, tag: 'con relativas', t: 'Cada valor × su proporción', d: 'Tiquets: 12,5·0,40 + 37,5·0,30 + 62,5·0,20 + 87,5·0,10 = **37,5 €**', n: 'Y con relativas, multiplicas cada valor por su proporción y sumas, sin dividir. Los tiquets, con las marcas de clase: 12,5 por 0,40, más 37,5 por 0,30, más 62,5 por 0,20, más 87,5 por 0,10. Media: 37,5 euros.' }
      ], outro: 'Propiedad clave: las desviaciones respecto a la media se anulan, siempre suman cero. La media está en las unidades de la variable, dentro del rango, y no tiene por qué ser un valor observado.' },
      { k: 'calc', h: 'Media de medias: siempre ponderada', given: ['30 hombres cobran de media 2.000 €', '50 mujeres cobran de media 1.600 €'], items: [
        { d: 'Error típico (sin ponderar)', t: '(2.000 + 1.600) / 2 = 1.800 € ✗', n: 'Si te dan la media de cada grupo, la media total es la media de las medias ponderada por el tamaño de cada grupo. Ejemplo: 30 hombres cobran 2.000 de media y 50 mujeres, 1.600. El error típico es hacer la media de 2.000 y 1.600: 1.800. Mal.' },
        { d: 'Bien: ponderando por nⱼ', t: '(30·2.000 + 50·1.600) / 80 = 140.000 / 80 = **1.750 €**', n: 'Bien hecho: 30 por 2.000 más 50 por 1.600, que son 140.000, entre las 80 personas: 1.750 euros. Hay más mujeres, así que la media total se acerca más a su media.' }
      ] },
      { k: 'calc', h: 'La mediana, caso por caso', items: [
        { d: 'n impar: el de la posición (n+1)/2', t: '10, 12, **15**, 17, 20 → Me = **15**', n: 'La mediana, caso por caso. Con datos sueltos y n impar: ordenas y coges el de la posición n más uno entre dos. 10, 12, 15, 17, 20: la mediana es 15.' },
        { d: 'n par: media de los dos centrales', t: '10, 12, **15, 17**, 20, 25 → (15+17)/2 = **16**', n: 'Con n par, la media de los dos centrales. 10, 12, 15, 17, 20, 25: 15 más 17 entre dos, 16.' },
        { d: 'Tabla discreta: el menor valor con F ≥ 0,50', t: 'Descuentos: 5 → F = 0,60 → Me = **5**', n: 'Con una tabla discreta: el menor valor cuya F llega a 0,50. En el ejemplo de descuentos, el 5 tiene F igual a 0,60: la mediana es 5.' },
        { d: 'Ordinal: tallas S 20, M 60, L 80, XL 40 (n = 200)', t: 'F(S) = 0,10 · F(M) = 0,40 · F(L) = 0,80 → **L**', n: 'Con una ordinal, igual. Tallas: S 20, M 60, L 80, XL 40. F de S, 0,10; de M, 0,40; de L, 0,80. La primera que llega a 0,50 es la L.' }
      ] },
      { k: 'formula', h: 'La mediana con intervalos: interpolar', f: ['Me', '=', 'Lᵢ₋₁', '+', '$\\frac{0{,}50 - F_{i-1}}{f_i}$', '·', 'aᵢ'], cols: 2,
        intro: 'Con intervalos, buscas la clase donde F llega a 0,50 e interpolas, suponiendo que los datos se reparten uniformemente dentro del intervalo.',
        items: [
          { p: 2, tag: 'dónde empieza', t: 'Límite inferior del intervalo de la mediana', n: 'Partes del límite inferior del intervalo de la mediana.' },
          { p: 4, tag: 'qué fracción del intervalo', t: 'Lo que falta hasta 0,50 / lo que aporta el intervalo', n: 'Y avanzas la fracción del intervalo que necesitas: lo que falta hasta 0,50, dividido entre lo que aporta ese intervalo, por su ancho.' }
        ] },
      { k: 'calc', h: 'Mediana de los tiquets', given: ['Intervalo de la mediana: [25, 50)', 'F anterior = 0,40 · fᵢ = 0,30 · aᵢ = 25'], items: [
        { d: '¿Cuánto falta hasta 0,50?', t: '0,50 − 0,40 = 0,10', n: 'La mediana de los tiquets. El intervalo es el de 25 a 50. Hasta 25 euros ya tenemos el 40 por ciento; faltan 0,10 para llegar al 50.' },
        { d: '¿Qué fracción del intervalo es?', t: '0,10 / 0,30 = 1/3', n: 'Ese intervalo aporta 0,30, así que necesitamos un tercio de él.' },
        { d: 'Avanzamos un tercio del ancho', t: 'Me = 25 + (1/3)·25 = **33,3 €**', n: 'Un tercio de 25 es 8,33. La mediana es 25 más 8,33: 33,3 euros. Con absolutas sale igual: 25 más 75 menos 60 entre 45, por 25.' }
      ], res: 'No hace falta conocer n si trabajas con relativas', outro: 'Fíjate: con relativas no hace falta conocer n.' },
      { k: 'compare', h: 'Media frente a mediana con un outlier', cols: ['Quejas sin outlier', 'El último día, 20 quejas'], items: [
        { l: 'Datos', c: ['0, 1, 1, 2, 2, 2, 3', '0, 1, 1, 2, 2, 2, **20**'], n: 'Por qué la mediana es robusta. Quejas diarias: 0, 1, 1, 2, 2, 2, 3. Y ahora el último día hubo 20 quejas.' },
        { l: 'Media', c: ['1,57', '**4**'], n: 'La media pasa de 1,57 a 4: el outlier la arrastra.' },
        { l: 'Mediana', c: ['2', '**2**'], n: 'La mediana sigue en 2.' }
      ] },
      { k: 'calc', h: 'Media recortada (trimmed mean)', given: ['Salarios (miles €), n = 80: 50 a 20 · 20 a 30 · 5 a 40 · 4 a 80 · 1 a 120'], items: [
        { d: 'Media', t: '(1.000 + 600 + 200 + 320 + 120) / 80 = **28**', n: 'La media recortada: quitas un porcentaje de datos de cada extremo y haces la media del resto. Ejemplo de salarios en miles: 50 operarios a 20, 20 administrativos a 30, 5 técnicos a 40, 4 subdirectores a 80 y un director a 120. La media es 28.' },
        { d: 'Mediana', t: '**20**', n: 'La mediana es 20, porque más de la mitad son operarios.' },
        { d: 'Recortada al 10 %: fuera 8 de abajo y 8 de arriba', t: 'Quedan 42 a 20, 20 a 30, 2 a 40 → 1.520 / 64 = **23,75**', x: true, n: 'Recortada al 10 por ciento: quitas 8 de abajo, que son operarios, y 8 de arriba: el director, los 4 subdirectores y 3 técnicos. Quedan 42 a 20, 20 a 30 y 2 a 40, que suman 1.520, entre 64: 23,75. Ojo: tus apuntes dan aproximadamente 21,1, pero al recalcularlo con estos datos sale 23,75. Revísalo con el profe.' }
      ], res: 'Media 28 > recortada > mediana 20: los sueldos altos tiran de la media', outro: 'La media recortada queda entre la mediana y la media: quita el efecto de los sueldos más altos.' },
      { k: 'graph', h: 'Media, mediana y moda según la forma', ax: { x: [0, 10], y: [0, 1], xl: 'x', yl: '' },
        items: [
          { g: [{ ln: curve(x => .9 * Math.exp(-((x - 5) ** 2) / 3), 0.5, 9.5), c: 'tc' }, { ln: [[5, 0], [5, 0.9]], c: 'ink', dash: true, lab: 'media = mediana = moda', at: [5, 0.94], dx: -80 }], t: '**Simétrica** y campaniforme: las tres coinciden.', n: 'La relación entre las tres depende de la forma. En una distribución simétrica, media y mediana coinciden; si además es campaniforme, las tres coinciden.' },
          { g: [{ ln: curve(x => 1.35 * (x / 2) * Math.exp(-x / 2), 0, 10), c: 'acc', w: 2.5 }, { tx: 'moda < mediana < media', at: [7.6, 0.38], c: 'acc' }], t: '**Asimetría positiva** (cola a la derecha): moda < mediana < media.', n: 'Con asimetría positiva, con la cola larga a la derecha, la media es la mayor: moda, mediana, media. La cola tira de la media. Con asimetría negativa, al revés: media, mediana, moda.' }
        ] },
      M('Las medias salariales de dos departamentos son 2.000 € (10 personas) y 3.000 € (30 personas). ¿Media total?', ['2.500 €', '2.750 €', '2.250 €', '2.667 €'], 1, '(10·2.000 + 30·3.000) / 40 = 110.000 / 40 = **2.750 €**. Siempre **ponderada**.', { x: true })
    ] },
    { title: '2. Cuantiles y box-plot', scenes: [
      { k: 'table', h: 'Los cuantiles: los «cortes»', cols: ['Cuantil', '% acumulado'], items: [
        { c: ['Q1 (primer quartil)', '25 %'], n: 'Un cuantil es el valor que deja por debajo un porcentaje concreto de los datos. El primer cuartil deja el 25 por ciento.' },
        { c: ['Mediana (Q2)', '50 %'], n: 'La mediana, el 50.' },
        { c: ['Q3', '75 %'], n: 'El tercer cuartil, el 75.' },
        { c: ['Decil 1 / Decil 9', '10 % / 90 %'], n: 'Los deciles van de 10 en 10.' },
        { c: ['Percentil 5 / 95 / 99', '5 % / 95 % / 99 %'], n: 'Los percentiles, de uno en uno.' },
        { c: ['Quintils', '20 %, 40 %, 60 %, 80 %'], n: 'Y los quintiles, de 20 en 20.' }
      ], foot: 'Discreta: el menor X con **F(X) ≥ F***. Intervalos: la fórmula de la mediana con **F*** en lugar de 0,50.', outro: 'Se buscan igual que la mediana. En una discreta, el menor valor con F mayor o igual que el porcentaje buscado. Con intervalos, la misma fórmula cambiando 0,50 por ese porcentaje. Ejemplo de descuentos: Q1 es 5, porque su F es 0,60, y Q3 es 10, con F 0,90. Ojo: Wuolah usa la posición k por n más uno; en este curso, con tablas, usa el criterio de F.' },
      { k: 'cards', h: 'Cómo se interpretan en el examen', cols: 2, items: [
        { t: 'Q1 = 15.000 €', d: 'El 25 % que **menos** gana cobra **como máximo** 15.000 €.', n: 'La interpretación tipo examen. Si Q1 son 15.000 euros: el 25 por ciento que menos gana cobra como máximo 15.000.' },
        { t: 'Q3 = 26.000 €', d: 'El 25 % que **más** gana cobra **como mínimo** 26.000 €.', n: 'Si Q3 son 26.000: el 25 por ciento que más gana cobra como mínimo 26.000.' }
      ] },
      { k: 'cards', h: 'Rango y rango intercuartílico', cols: 2, items: [
        { t: 'Rang = Màx − Mín', d: 'Facilísimo, pero solo mira los dos extremos. X = 1, 3, 5, 7, 9 e Y = 1, 2, 5, 8, 9: mismo rango (8), pero Y más dispersa (S² 12,5 frente a 10).', n: 'Entramos en la dispersión con las más sencillas. El rango es máximo menos mínimo. Facilísimo, pero solo mira los dos extremos. X igual a 1, 3, 5, 7, 9 e Y igual a 1, 2, 5, 8, 9 tienen el mismo rango, 8, pero Y está más dispersa.' },
        { t: 'RIQ = Q3 − Q1', d: 'La anchura del **50 % central** de los datos.', c: 'def', n: 'El rango intercuartílico es Q3 menos Q1: la anchura del 50 por ciento central de los datos. No le afectan los extremos.' }
      ] },
      { k: 'graph', h: 'El box-plot del ejercicio de las diapositivas', ax: { x: [0, 140], y: [0, 4], xl: 'valor', yl: '', xt: [0, 10, 40, 55, 60, 90, 130] },
        intro: 'El box-plot, o diagrama de caja de Tukey, dibuja cinco números: mínimo, Q1, mediana, Q3 y máximo. Lo construimos con el ejercicio de las diapositivas: 15 datos, con Q1 igual a 40, mediana 55 y Q3 60.',
        items: [
          { g: [{ area: [[40, 1.2], [60, 1.2], [60, 2.8], [40, 2.8]], c: 'tc', op: .25 }, { ln: [[40, 1.2], [60, 1.2], [60, 2.8], [40, 2.8], [40, 1.2]], c: 'tc' }, { ln: [[55, 1.2], [55, 2.8]], c: 'ink', w: 3 }], t: 'La **caja** va de Q1 = 40 a Q3 = 60; la **mediana** (55) la parte en dos.', n: 'La caja va de Q1 a Q3, de 40 a 60, y la mediana, 55, la parte en dos. Fíjate que la mediana está más cerca de Q3.' },
          { g: [{ ln: [[10, 0.5], [10, 3.5]], c: 'red', dash: true, lab: 'valla 10', at: [10, 3.6], dx: -20 }, { ln: [[90, 0.5], [90, 3.5]], c: 'red', dash: true, lab: 'valla 90', at: [90, 3.6], dx: -20 }], t: 'RIQ = 20 → **vallas**: 40 − 1,5·20 = **10** y 60 + 1,5·20 = **90**.', n: 'El rango intercuartílico es 20. Las vallas están a 1,5 veces el RIQ de la caja: 40 menos 30, 10; y 60 más 30, 90. Lo que quede fuera es atípico.' },
          { g: [{ ln: [[15, 2], [40, 2]], c: 'tc' }, { ln: [[60, 2], [85, 2]], c: 'tc' }, { ln: [[15, 1.6], [15, 2.4]], c: 'tc' }, { ln: [[85, 1.6], [85, 2.4]], c: 'tc' }], t: 'Los **bigotes** llegan hasta el último valor **no atípico**: 15 y 85.', n: 'Los bigotes llegan hasta el último valor no atípico: 15 por abajo y 85 por arriba.' },
          { g: [{ pt: [5, 2], c: 'red', r: 6 }, { pt: [100, 2], c: 'red', r: 6 }, { pt: [130, 2], c: 'red', r: 6, lab: 'atípicos', dx: -40, dy: -14 }], t: '**Atípicos**: 5 (abajo), 100 y 130 (arriba), dibujados sueltos.', n: 'Y los atípicos se dibujan sueltos: el 5 por abajo, y el 100 y el 130 por arriba.' }
        ] },
      { k: 'cards', h: 'Leer un box-plot', cols: 2, items: [
        { t: 'Caja más larga', d: '= más dispersión.', n: 'Para leer un box-plot: una caja más larga significa más dispersión.' },
        { t: 'Mediana pegada a Q1 y bigote derecho largo', d: '= asimetría **positiva**.', n: 'Y si la mediana está pegada a Q1 y el bigote derecho es largo, hay asimetría positiva.' },
        { t: 'Vallas extremas', d: 'Q1 − 3·RIQ y Q3 + 3·RIQ.', n: 'Hay también vallas extremas, a tres veces el RIQ.' }
      ] }
    ] },
    { title: '3. Varianza y desviación', scenes: [
      { k: 'formula', h: 'La varianza muestral S²', f: ['S²', '=', '$\\frac{\\sum (X_i - \\bar X)^2 n_i}{n-1}$', '=', '$\\frac{\\sum X_i^2 n_i - n\\bar X^2}{n-1}$'], cols: 2,
        intro: 'La varianza mide cuánto se separan los datos de la media. Es la media de las desviaciones al cuadrado, pero dividiendo entre n menos uno.',
        items: [
          { p: 2, tag: '¿por qué al cuadrado?', t: 'Porque sin cuadrado las desviaciones se **anulan** (siempre suman 0)', n: '¿Por qué al cuadrado? Porque si sumas las desviaciones tal cual, siempre dan cero: unas son positivas y otras negativas.' },
          { p: 2, tag: '¿por qué n − 1?', t: 'Así S² acierta «en promedio» con la varianza de la población: estimador **no sesgado**', d: 'Dividir entre n se queda corto. Con muestras grandes da casi igual.', n: '¿Por qué n menos uno? Porque con una muestra, S cuadrado acierta en promedio con la varianza de la población: es un estimador no sesgado. Dividir entre n se queda corto. Con muestras grandes da casi igual.' },
          { p: 4, tag: 'atajo', t: 'Σ de cuadrados − n·media²', d: 'Más rápida con calculadora.', n: 'La segunda fórmula es un atajo: suma de cuadrados menos n por la media al cuadrado. Es más rápida con calculadora.' }
        ] },
      { k: 'calc', h: 'Tutorial paso a paso: ventas de 5 oficinas', given: ['Datos: 3, 0, 4, 2, 1'], items: [
        { d: 'Paso 1 · la media', t: 'X̄ = 10 / 5 = **2**', n: 'Lo hacemos paso a paso con el ejemplo de tus apuntes: ventas de 5 oficinas, 3, 0, 4, 2 y 1. Paso uno, la media: suman 10, entre 5, 2.' },
        { d: 'Paso 2 · desviaciones (X − X̄)', t: '+1, −2, +2, 0, −1 (suman 0 ✓)', n: 'Paso dos: resta la media a cada dato. 3 menos 2, más uno. 0 menos 2, menos dos. Luego más dos, cero y menos uno. Comprueba: suman cero.' },
        { d: 'Paso 3 · al cuadrado y sumar', t: '1 + 4 + 4 + 0 + 1 = **10**', n: 'Paso tres: elévalas al cuadrado y suma. 1, 4, 4, 0, 1: 10.' },
        { d: 'Paso 4 · dividir entre n − 1', t: 'S² = 10 / 4 = **2,5**', n: 'Paso cuatro: divide entre n menos uno, que es 4. La varianza es 2,5.' },
        { d: 'Paso 5 · la desviación típica', t: 'S = √2,5 ≈ **1,58**', x: true, n: 'Y si quieres la desviación típica, haces la raíz: unos 1,58. Este último paso lo añado yo.' }
      ] },
      { k: 'calc', h: 'Con el atajo (data set de tus apuntes)', given: ['n = 12 · ΣX = 60 · ΣX² = 344'], items: [
        { d: 'Media', t: 'X̄ = 60 / 12 = **5**', n: 'Otro ejemplo, ahora con el atajo. n es 12, la suma de los datos 60, la suma de sus cuadrados 344. La media es 5.' },
        { d: 'Varianza', t: 'S² = (344 − 12·25) / 11 = 44 / 11 = **4**', n: 'La varianza: 344 menos 12 por 25, que son 300, da 44; entre 11, 4.' },
        { d: 'Desviación', t: 'S = **2**', n: 'Y la desviación típica, 2.' }
      ] },
      { k: 'compare', h: 'S² frente a DQM', cols: ['Variància mostral S²', 'DQM (desviació quadràtica mitjana)'], items: [
        { l: 'Divide entre', c: ['**n − 1**', '**n**'], n: 'La DQM es la misma suma de cuadrados, pero dividida entre n. Es la fórmula de la varianza poblacional.' },
        { l: 'Atajo', c: ['(ΣXᵢ²nᵢ − nX̄²)/(n−1)', 'ΣXᵢ²fᵢ − X̄²'], n: 'Su atajo con relativas: suma de x cuadrado por f, menos la media al cuadrado.' },
        { l: 'Relación', c: ['S² = n/(n−1) · DQM', ''], n: 'Y la relación entre las dos: S cuadrado es n entre n menos uno por la DQM.' },
        { l: 'Cuándo', c: ['Si dicen «varianza» a secas', 'Solo si piden DQM'], n: 'Si el enunciado dice varianza a secas, es la muestral, con n menos uno.' }
      ] },
      { k: 'calc', h: 'Microempresas: cuándo hace falta n', given: ['X = 2, 3, 4 con f = 0,6 · 0,3 · 0,1 · n = 20'], items: [
        { d: 'Media (no hace falta n)', t: 'X̄ = 1,2 + 0,9 + 0,4 = **2,5**', n: 'Ejemplo de las microempresas. La media no necesita n: 2 por 0,6, más 3 por 0,3, más 4 por 0,1. 2,5.' },
        { d: 'DQM', t: 'ΣX²f = 2,4 + 2,7 + 1,6 = 6,7 → 6,7 − 6,25 = **0,45**', n: 'La DQM: x cuadrado por f, 4 por 0,6, 9 por 0,3 y 16 por 0,1, suman 6,7. Menos la media al cuadrado, 6,25: 0,45.' },
        { d: 'S² (aquí sí hace falta n)', t: '0,45 · 20/19 = **0,474**', n: 'Y la varianza muestral, que sí necesita n: 0,45 por 20 entre 19, 0,474.' }
      ], res: 'Tiquets agrupados (tus apuntes): S² = **629,2 €²**', outro: 'Con los tiquets agrupados, tus apuntes dan una varianza de 629,2 euros al cuadrado.' },
      { k: 'cards', h: 'Características de la varianza', cols: 2, items: [
        { t: 'Solo para cuantitativas', n: 'Características de la varianza: solo existe para cuantitativas.' },
        { t: 'Nunca negativa', d: 'Si te sale negativa, has fallado una cuenta.', n: 'Nunca es negativa.' },
        { t: 'Vale 0 si todos los datos son iguales', n: 'Vale cero si todos los datos son iguales.' },
        { t: 'En unidades al cuadrado (€²)', d: 'Por eso se usa **S = +√S²**, en las unidades de la variable.', n: 'Se mide en unidades al cuadrado, euros al cuadrado, que no se interpretan bien. Por eso se usa la desviación típica, la raíz positiva, que está en las unidades de la variable.' }
      ] }
    ] },
    { title: '4. Txebixov y coeficiente de variación', scenes: [
      { k: 'formula', h: 'Desigualdad de Txebixov', f: ['f(X̄ − kS ≤ X ≤ X̄ + kS)', '≥', '1 − $\\frac{1}{k^2}$'], cols: 2,
        intro: 'El teorema de Txebixov vale para cualquier distribución: la proporción de datos a menos de k desviaciones de la media es, como mínimo, uno menos uno entre k al cuadrado.',
        items: [
          { p: 2, tag: 'k = 2', t: 'Al menos el **75 %**', n: 'Con k igual a 2, al menos el 75 por ciento.' },
          { p: 2, tag: 'k = 3', t: 'Al menos el **88,9 %**', n: 'Con k igual a 3, al menos el 88,9 por ciento.' }
        ] },
      { k: 'calc', h: 'Gasto en un centro comercial', given: ['X̄ = 50 € · S² = 64 → S = 8'], items: [
        { d: 'k = 2: 50 ± 2·8', t: 'Entre **34 y 66 €** → al menos el 75 %', n: 'Ejemplo: gasto medio 50 euros, varianza 64, así que S es 8. Con k igual a 2: 50 más y menos 16. Al menos el 75 por ciento gastó entre 34 y 66 euros.' },
        { d: 'k = 3: 50 ± 3·8', t: 'Entre **26 y 74 €** → al menos el 88,9 %', n: 'Con k igual a 3: 50 más y menos 24. Al menos el 88,9 por ciento gastó entre 26 y 74.' }
      ] },
      { k: 'formula', h: 'Coeficiente de variación: dispersión relativa', f: ['CV', '=', '$\\frac{S_X}{|\\bar X|}$', '(× 100 en %)'], cols: 2, items: [
        { p: 2, tag: 'sin unidades', t: 'Permite comparar variables de magnitudes distintas', n: 'El coeficiente de variación es la desviación típica entre el valor absoluto de la media. No tiene unidades, así que permite comparar variables de magnitudes distintas.' },
        { p: 0, tag: 'interpretación', t: 'Menor CV → más homogéneo → media más representativa', d: 'CV = 25 %: S es una cuarta parte de la media. CV = 110 % o 200 %: dispersión enorme.', n: 'Menor CV significa datos más homogéneos y una media más representativa. Un CV del 25 por ciento: la desviación es una cuarta parte de la media. Un 110 o un 200 por ciento: dispersión enorme, la media representa mal.' }
      ] },
      { k: 'table', h: 'Las 3 tiendas: absoluta frente a relativa', cols: ['Tienda', 'Media', 'S', 'CV'], items: [
        { c: ['Grande', '900', '**337** (mayor absoluta)', '37 % (**menor relativa**)'], n: 'Ejemplo de las tres tiendas. La grande: media 900, desviación 337, la mayor dispersión absoluta. Pero su CV es 37 por ciento: la menor dispersión relativa.' },
        { c: ['Mediana', '450', '265', '**59 %** (mayor relativa)'], n: 'La mediana: media 450, desviación 265, CV 59 por ciento: la más dispersa en relativo.' },
        { c: ['Pequeña', '125', '**53** (menor absoluta)', '42 %'], n: 'La pequeña: desviación 53, la menor absoluta, pero un CV del 42 por ciento.' }
      ] },
      M('Notas de dos grupos: A con media 6 y S = 1,2; B con media 4 y S = 1. ¿Cuál es más homogéneo?', ['A, porque su CV es menor (20 % frente a 25 %)', 'B, porque su S es menor', 'Iguales', 'No se puede saber'], 0, 'CV_A = 1,2/6 = **20 %**; CV_B = 1/4 = **25 %**. En relativo, **A** es más homogéneo.', { x: true })
    ] },
    { title: '5. Transformaciones, tipificación y forma', scenes: [
      { k: 'table', h: 'Transformación lineal Y = a + bX', cols: ['Medida', 'Efecto', '¿Origen (a)?', '¿Escala (b)?'], items: [
        { c: ['Media, mediana, moda, cuantiles', 'Ȳ = a + bX̄', 'Sí', 'Sí'], n: 'Sumar a es un cambio de origen: mover todo. Multiplicar por b es un cambio de escala: estirar. Ejemplo: agua en metros cúbicos y factura igual a 20 más 4X. A las medidas de posición les afecta todo: la media de Y es a más b por la media de X.' },
        { c: ['Varianza', 'S²ᵧ = b²·S²ₓ', '**No**', 'Sí (al cuadrado)'], n: 'A la varianza no le afecta el origen, y la escala la multiplica por b al cuadrado.' },
        { c: ['Desviación, rango, RIQ', 'Sᵧ = |b|·Sₓ', '**No**', 'Sí'], n: 'A la desviación, el rango y el RIQ, solo la escala, por el valor absoluto de b.' },
        { c: ['CV', 'Cambia', '**Sí**', 'No (si b > 0)'], n: 'El CV, al revés: le afecta el origen, porque cambia la media, y no la escala, si b es positivo.' },
        { c: ['Correlación r (Tema 4)', 'Igual (salvo signo si b < 0)', 'No', 'No'], n: 'Y la correlación del tema 4 no cambia, salvo el signo si b es negativo.' }
      ] },
      { k: 'calc', h: 'Ejemplo: la factura del agua', given: ['X = 10, 8, 11, 12, 9 → X̄ = 10, S² = 2,5', 'Y = 20 + 4X'], items: [
        { d: 'Media', t: 'Ȳ = 20 + 4·10 = **60**', n: 'Con datos: X igual a 10, 8, 11, 12 y 9, media 10 y varianza 2,5. La factura es 20 más 4X. Su media: 20 más 40, 60.' },
        { d: 'Varianza', t: 'S²ᵧ = 4²·2,5 = 16·2,5 = **40**', n: 'Su varianza: 4 al cuadrado, 16, por 2,5: 40. El 20 no cuenta.' }
      ] },
      { k: 'formula', h: 'Tipificación', f: ['Zᵢ', '=', '$\\frac{X_i - \\bar X}{S_X}$', '→', 'Z̄ = 0, S_Z = 1'], cols: 2, items: [
        { p: 2, tag: 'qué dice', t: '**A cuántas desviaciones típicas** de la media está un dato', d: 'Sin unidades. Z > 0: por encima de la media; Z < 0: por debajo.', n: 'Tipificar es restar la media y dividir entre la desviación. Z dice a cuántas desviaciones típicas de la media está un dato, sin unidades. Z positivo, por encima; negativo, por debajo. Al revés: X es la media más Z por S.' },
        { p: 4, tag: 'para qué', t: 'Comparar valores de **distribuciones distintas**', n: 'Sirve para comparar valores de distribuciones distintas. Las variables tipificadas siempre tienen media cero y desviación uno.' }
      ] },
      { k: 'calc', h: '¿Dónde le fue mejor?', given: ['Estadística: nota 7 · media 4 · S 1,7', 'Mates: nota 8 · media 6 · S 1,5'], items: [
        { d: 'Estadística', t: 'Z = (7 − 4) / 1,7 = **1,76**', n: 'Un estudiante saca un 7 en Estadística, donde la media es 4 y la desviación 1,7: Z es 3 entre 1,7, 1,76.' },
        { d: 'Mates', t: 'Z = (8 − 6) / 1,5 = **1,33**', n: 'Y un 8 en Mates, con media 6 y desviación 1,5: Z es 2 entre 1,5, 1,33.' }
      ], res: 'Relativamente, **mejor en Estadística**, aunque la nota sea más baja', outro: 'Relativamente le fue mejor en Estadística, aunque la nota sea más baja. Otro ejemplo de tus apuntes, con endeudamiento: la empresa grande, con 11 frente a una media de 8 y desviación 1, tiene Z igual a 3, la peor situación relativa.' },
      { k: 'cards', h: 'Medidas de forma', cols: 2, items: [
        { t: 'Asimetría: g₁ o Pearson', d: 'g₁ = [Σ(X − X̄)³/n] / S³ · **A = (X̄ − Me) / S**. = 0 simétrica; > 0 positiva; < 0 negativa.', c: 'def', n: 'Medidas de forma. La asimetría se mide con g uno, basado en desviaciones al cubo, o con el coeficiente de Pearson: media menos mediana, entre S. Cero, simétrica; positivo, asimetría positiva; negativo, negativa.' },
        { t: '★ Ojo', d: 'Wuolah escribe Pearson con la **moda**; el profe usa la **mediana**.', c: 'err', n: 'Ojo: Wuolah escribe Pearson con la moda, y el profe usa la mediana. Usa la del profe.' },
        { t: 'Curtosis g₂', d: 'g₂ = [Σ(X − X̄)⁴/n] / S⁴ − 3. Se compara con la normal.', c: 'def', n: 'La curtosis, el apuntamiento, se compara con la normal: g dos es la media de las desviaciones a la cuarta entre S a la cuarta, menos 3.' },
        { t: 'Lepto, meso, plati', d: 'g₂ = 0 **mesocúrtica** · > 0 **leptocúrtica** («delgadito y alto») · < 0 **platicúrtica** («plato, plano»).', n: 'Cero, mesocúrtica, como la normal. Positiva, leptocúrtica, más puntiaguda: delgadito y alto. Negativa, platicúrtica, más aplanada: plato, plano.' }
      ] },
      { k: 'graph', h: 'Curtosis: tres formas', ax: { x: [-4, 4], y: [0, 0.8], xl: 'x', yl: '' },
        items: [
          { g: [{ fn: 'normal', p: [0, 1], r: [-4, 4], c: 'tc', lab: 'meso', at: [0.9, 0.3] }], t: '**Mesocúrtica** (g₂ = 0): como la normal.', n: 'Así se ven. La mesocúrtica, como la normal.' },
          { g: [{ ln: curve(x => 0.75 * Math.exp(-Math.abs(x) * 1.5), -4, 4, 80), c: 'red', lab: 'lepto', at: [0.2, 0.75] }], t: '**Leptocúrtica** (g₂ > 0): más puntiaguda.', n: 'La leptocúrtica, más puntiaguda.' },
          { g: [{ ln: curve(x => 0.26 * Math.exp(-((x / 2.2) ** 4)), -4, 4, 80), c: 'green', lab: 'plati', at: [2.4, 0.22] }], t: '**Platicúrtica** (g₂ < 0): más aplanada.', n: 'Y la platicúrtica, más aplanada.' }
        ] }
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      { k: 'errors', items: [
        { bad: 'Media de medias sin ponderar.', good: 'Pondera **siempre** por el n de cada grupo.', n: 'Trampas típicas. La media de medias, siempre ponderada.' },
        { bad: 'Con anchos distintos, el intervalo modal es el de más nᵢ.', good: 'Es el de mayor **densidad**.', n: 'Con anchos distintos, el intervalo modal es el de mayor densidad.' },
        { bad: 'Varianza con n.', good: 'S² con **n − 1**; DQM con n.', n: 'La varianza, con n menos uno; la DQM, con n.' },
        { bad: 'Si sumo una constante, cambia la varianza.', good: 'La varianza **no** cambia; al multiplicar por b se multiplica por **b²**.', n: 'Y sumar una constante no cambia la varianza; multiplicar por b la multiplica por b al cuadrado.' }
      ] },
      M('Si a todos los sueldos se les suma 100 €, la varianza…', ['Aumenta en 100', 'Aumenta en 100²', 'No cambia', 'Se multiplica por 100'], 2, 'Cambio de origen: la varianza **no cambia** (los datos se mueven todos igual).'),
      M('En una distribución con asimetría positiva…', ['media < mediana < moda', 'moda < mediana < media', 'las tres coinciden', 'mediana < moda < media'], 1, 'La cola a la derecha arrastra la media: **moda < mediana < media**.'),
      Q('¿Qué valores atípicos tiene un box-plot con Q1 = 40, Q3 = 60 y datos 5 y 130?', 'RIQ = 20 → vallas 10 y 90. Son atípicos el **5** y el **130**.', { rv: true }),
      Q('Txebixov con k = 2: ¿qué proporción mínima de datos hay a menos de 2 desviaciones de la media?', 'Al menos 1 − 1/4 = **75 %**, en cualquier distribución.', { rv: true }),
      { k: 'recap', core: 'Medidas de síntesis', items: [
        { t: 'Media (ponderada), mediana (robusta), moda', n: 'Recapitulamos. Media, siempre ponderada; mediana, robusta; moda.' },
        { t: 'Cuantiles con F*; interpolar en intervalos', n: 'Cuantiles con el criterio de F, interpolando en intervalos.' },
        { t: 'Box-plot: vallas Q1 − 1,5·RIQ y Q3 + 1,5·RIQ', n: 'El box-plot con sus vallas.' },
        { t: 'S² con n − 1; DQM con n; S = √S²', n: 'La varianza con n menos uno.' },
        { t: 'Txebixov 1 − 1/k²; CV = S/|X̄|', n: 'Txebixov y el coeficiente de variación.' },
        { t: 'Z = (X − X̄)/S; asimetría y curtosis', n: 'La tipificación y la forma. En la próxima clase, dos variables a la vez.' }
      ] }
    ] }
  ]
});
}
