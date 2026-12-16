{
const { Q, M } = A.LX;
A.lesson('esta', 1, {
  short: 'Introducción',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Estadística I · Tema 1', h: "Introducció a l'Estadística", sub: 'El vocabulario básico para todo el curso, desde cero', meta: 'Descriptiva e inferencia · población y muestra · tipos de variables · escalas · data frame · transversal y serie temporal',
        intro: 'Bienvenido a la primera clase de Estadística. Empezamos desde cero, sin dar nada por sabido. En esta clase no hay cálculos difíciles: es el vocabulario que usarás en todos los temas, y en el test cae mucho.' },
      { k: 'idea', label: 'El tema en una frase', text: 'La estadística es la **caja de herramientas** para recoger, ordenar, dibujar, analizar e interpretar datos, y así **tomar decisiones con menos riesgo** de equivocarte.', src: 'De tus apuntes, Tema 1',
        intro: 'Tus apuntes lo dicen en una frase: la estadística es la caja de herramientas para recoger, ordenar, dibujar, analizar e interpretar datos, y así tomar decisiones con menos riesgo de equivocarte.' },
      { k: 'list', x: true, h: 'Cómo aprovechar estas clases si empiezas de cero', items: [
        { t: 'Para el vídeo en cada pregunta y contesta tú antes', n: 'Antes de empezar, tres consejos para quien parte de cero, que no están en tus apuntes. Uno: cuando salga una pregunta, para el vídeo y contesta tú antes de ver la solución. Así se aprende de verdad.' },
        { t: 'Los términos en catalán son los del examen', d: 'població, mostra, variable qualitativa…', n: 'Dos: los términos clave van en catalán, porque es como salen en el examen. Población es població, muestra es mostra.' },
        { t: 'Usa «Mis notas» para guardar dudas en su minuto', n: 'Y tres: si algo no te queda claro, guarda una nota en la pestaña Mis notas; queda ligada al minuto exacto del vídeo.' }
      ] }
    ] },
    { title: '1. Para qué sirve', scenes: [
      { k: 'cards', h: 'Dos razones para analizar datos', cols: 2, items: [
        { t: 'Conocer la realidad', d: 'La realidad es medible y genera datos.', n: 'Analizamos datos para dos cosas. Primero, conocer la realidad, que es medible y genera datos.' },
        { t: 'Decidir', d: 'Basándonos en ese conocimiento.', n: 'Y segundo, decidir basándonos en ese conocimiento.' }
      ], foot: 'Ciencia **instrumental e interdisciplinar**: marketing, producción, RRHH, finanzas, medicina, sociología…', outro: 'Es una ciencia instrumental e interdisciplinar. En marketing: ¿qué edad tienen mis clientes? En producción: ¿qué porcentaje de piezas sale defectuoso? En recursos humanos: ¿la productividad depende de la formación?' },
      { k: 'compare', h: 'Experimento determinista frente a aleatorio', cols: ['Determinista', 'Aleatorio'], items: [
        { l: 'Qué sabes', c: ['El resultado **antes** de hacerlo', 'Los resultados posibles, pero **no cuál saldrá**'], n: 'En un experimento determinista sabes el resultado antes de hacerlo. En uno aleatorio conoces los resultados posibles, pero no cuál saldrá.' },
        { l: 'Ejemplo', c: ['Calientas agua a 100 °C → hierve', 'Tirar un dado; las ventas del mes que viene'], n: 'Determinista: calientas agua a 100 grados y hierve. Aleatorio: tirar un dado, o las ventas del mes que viene.' }
      ], foot: 'La estadística trabaja con lo aleatorio, que aun así tiene **regularidad estadística** (un patrón a largo plazo).', outro: 'La estadística trabaja con lo aleatorio, que aun así tiene regularidad estadística: un patrón a largo plazo. Un dado es impredecible en cada tirada, pero en mil tiradas cada cara sale más o menos una sexta parte de las veces.' },
      { k: 'compare', h: 'Las dos ramas', cols: ['Estadística descriptiva', 'Inferència estadística'], items: [
        { l: 'Qué hace', c: ['**Describe** los datos que tienes: tablas, gráficos, medias…', 'A partir de una **muestra**, saca conclusiones de **toda la población**'], n: 'La estadística tiene dos ramas. La descriptiva describe los datos que tienes, con tablas, gráficos y medias. La inferencia, a partir de una muestra, saca conclusiones de toda la población.' },
        { l: 'Analogía', c: ['Hacer una **foto** de lo que ves', 'Probar **una cucharada** para saber cómo está toda la olla'], n: 'La analogía de tus apuntes: la descriptiva es hacer una foto de lo que ves. La inferencia es probar una cucharada para saber cómo está toda la olla.' },
        { l: 'Necesita', c: ['Los datos', 'Descriptiva + **probabilidad**'], n: 'La inferencia necesita la descriptiva y la probabilidad. Por eso este curso tiene las dos partes: temas 2 a 4 de descriptiva, y 5 a 7 de probabilidad.' }
      ], foot: 'Dos usos de la inferencia: **estimar** valores de la población y **contrastar hipótesis**. Se ven en Estadística II.', outro: 'La inferencia tiene dos usos: estimar valores de la población y contrastar hipótesis, es decir, comprobar una afirmación. Eso se ve en Estadística dos.' }
    ] },
    { title: '2. Población, muestra y variable', scenes: [
      { k: 'cards', h: 'Los conceptos básicos', cols: 2, items: [
        { t: 'Població (univers)', d: 'Todos los elementos que te interesan: todos los clientes, todas las piezas de la línea X. Puede ser pequeña, enorme o indeterminada.', c: 'def', n: 'La población, o universo, son todos los elementos que te interesan: todos los clientes, todas las piezas de una línea. Puede ser pequeña, enorme o indeterminada.' },
        { t: 'Variable', d: 'La característica que mides en cada elemento: edad, sector, importe…', c: 'def', n: 'La variable es la característica que mides en cada elemento: la edad, el sector, el importe.' },
        { t: 'Mostra', d: 'Subconjunto de la población. Debe ser **representativa**: una «población en miniatura».', c: 'def', n: 'La muestra es un subconjunto de la población. Tiene que ser representativa: una población en miniatura.' },
        { t: 'Notación', d: '**n** = tamaño de la muestra · **N** = tamaño de la población. Las fórmulas del curso usan **n**.', n: 'Notación: n minúscula es el tamaño de la muestra; N mayúscula, el de la población. En el curso las fórmulas usan n, porque se entiende que los datos son una muestra.' }
      ] },
      { k: 'compare', h: 'Censo frente a estudio muestral', cols: ['Cens', 'Estudi mostral'], items: [
        { l: 'Datos', c: ['De **toda** la población', 'De una muestra'], n: 'Si tienes datos de toda la población haces un censo. Si no, un estudio muestral.' },
        { l: 'Análisis', c: ['Solo descriptiva', 'Inferencia'], n: 'Con un censo basta la descriptiva; con una muestra hace falta inferencia.' },
        { l: 'Cuándo no se hace censo', c: ['', 'Caro si la población es grande · imposible si es un proceso · absurdo si medir **destruye** el elemento'], n: '¿Por qué no hacer siempre un censo? Porque es caro si la población es grande, imposible si la población es un proceso, y absurdo si medir destruye el elemento: no puedes probar todos los airbags.' }
      ] },
      { k: 'compare', h: 'Qué muestras valen para generalizar', cols: ['Sí vale', 'No vale'], colc: ['#0f9d76', '#e5484d'], items: [
        { l: 'Tipo', c: ['**Mostra aleatòria**: elegida al azar', '**Autoseleccionada** (la gente decide si responde) o **de conveniencia** (preguntas a quien tienes a mano)'], n: 'Una muestra aleatoria, elegida al azar, probablemente será representativa y además se puede tratar matemáticamente. Las autoseleccionadas, donde la gente decide si responde, o las de conveniencia, donde preguntas a quien tienes a mano, no valen para generalizar.' }
      ] },
      { k: 'compare', h: 'Parámetro frente a estadístico', cols: ['Paràmetre', 'Estadístic'], items: [
        { l: 'De dónde', c: ['De la **población**', 'Se calcula con la **muestra**'], n: 'El parámetro es un valor de la población, normalmente desconocido. El estadístico se calcula con la muestra.' },
        { l: 'Para qué', c: ['Es lo que queremos saber (desconocido)', 'Sirve para **estimarlo**'], n: 'Y el estadístico sirve para estimar el parámetro.' },
        { l: 'Ejemplo', c: ['Edad media de **todos** los clientes', 'Edad media de 200 clientes encuestados'], x: true, n: 'Un ejemplo mío: la edad media de todos tus clientes es un parámetro; la edad media de los 200 que has encuestado es un estadístico, y la usas para estimar la primera.' }
      ] },
      M('Una radio muy de derechas pide a sus oyentes que valoren al Gobierno de 1 a 10, y la media sale 1,5. ¿Qué podemos decir?', ['Los españoles suspenden al Gobierno', 'Nada de «los españoles»: la muestra está autoseleccionada', 'Es un censo', 'La media está mal calculada'], 1, 'Trampa típica de tus apuntes: la muestra es **autoseleccionada** y no es representativa, así que no se puede generalizar.')
    ] },
    { title: '3. Tipos de variables', scenes: [
      { k: 'table', h: 'Tipos de variables', cols: ['Tipo', 'Subtipo', 'Qué la define', 'Ejemplo'], items: [
        { c: ['**Qualitativa** (categòrica, atribut, *factor* en R)', 'Nominal', 'Categorías **sin orden**', 'Sexo, nacionalidad'], n: 'Las variables son de dos grandes tipos. Cualitativas, también llamadas categóricas, atributos, o factores en R. Dentro, las nominales tienen categorías sin orden: sexo, nacionalidad.' },
        { c: ['', 'Ordinal', 'Categorías **con orden**', 'Nivel de estudios, talla S-M-L'], n: 'Las ordinales tienen categorías con orden: nivel de estudios, o la talla S, M, L.' },
        { c: ['**Quantitativa**', 'Discreta', 'Pocos valores, se pueden **contar**', 'Nº de hijos'], n: 'Y las cuantitativas, que son números. Las discretas toman pocos valores que se pueden contar: número de hijos.' },
        { c: ['', 'Contínua', 'Infinitos valores en un intervalo', 'Tiempo de atención, renta'], n: 'Las continuas pueden tomar infinitos valores en un intervalo: tiempo de atención, renta.' }
      ], foot: 'Notación del profe: cuantitativas con **X, Y**; cualitativas con **A, B**.', outro: 'Notación del profe: las cuantitativas con X e Y, las cualitativas con A y B.' },
      { k: 'flow', x: true, h: 'Tutorial: cómo clasificar una variable en 2 preguntas', items: [
        { s: 'Pregunta 1', t: '¿Sus valores son números con los que tiene sentido **operar**?', d: 'No → cualitativa · Sí → cuantitativa', n: 'Un truco mío para clasificar cualquier variable con dos preguntas. Primera: ¿sus valores son números con los que tiene sentido hacer cuentas, como sumar o hacer la media? Si no, es cualitativa. Si sí, cuantitativa.' },
        { s: 'Pregunta 2 (cualitativa)', t: '¿Las categorías tienen un **orden** natural?', d: 'No → nominal · Sí → ordinal', n: 'Si es cualitativa, segunda pregunta: ¿las categorías tienen un orden natural? Si no, nominal. Si sí, ordinal.' },
        { s: 'Pregunta 2 (cuantitativa)', t: '¿Se **cuentan** (0, 1, 2…) o se **miden**?', d: 'Se cuentan → discreta · se miden → continua', n: 'Si es cuantitativa: ¿se cuentan, cero, uno, dos, o se miden con decimales? Si se cuentan, discreta; si se miden, continua.' }
      ] },
      { k: 'list', h: 'Tres matices que caen en el examen', num: true, items: [
        { t: 'Ponerle números a una categoría **no** la convierte en cuantitativa', d: 'Hombre = 1, Mujer = 2 sigue siendo cualitativa.', n: 'Tres matices de examen. Uno: ponerle números a una categoría no la convierte en cuantitativa. Si codificas hombre igual a uno y mujer igual a dos, sigue siendo cualitativa: la media de esos códigos no significa nada.' },
        { t: 'Una discreta con muchísimos valores se trata como **continua**', d: 'La edad.', n: 'Dos: una discreta con muchísimos valores distintos, como la edad, se trata como continua.' },
        { t: 'Una cuantitativa se puede **categorizar**', d: 'Renta → baja / media / alta.', n: 'Y tres: una cuantitativa se puede categorizar. La renta se puede convertir en baja, media o alta.' }
      ] },
      { k: 'list', h: 'Escalas de medida (de menos a más informativa)', num: true, items: [
        { t: 'Nominal', d: 'Solo puedes decir si dos casos son **iguales o distintos**.', n: 'Las escalas de medida, de menos a más informativa. Nominal: solo puedes decir si dos casos son iguales o distintos.' },
        { t: 'Ordinal', d: 'Además puedes **ordenarlos**, pero las diferencias no significan nada («Superiores − Básicos» no es un número con sentido).', n: 'Ordinal: además puedes ordenarlos, pero las diferencias no significan nada. Estudios superiores menos estudios básicos no es un número con sentido.' },
        { t: "D'interval", d: 'Hay unidad y las **diferencias** tienen sentido, pero el **cero es arbitrario**: los cocientes no. 20 °C no es «el doble de calor» que 10 °C.', n: 'De intervalo: hay unidad de medida y las diferencias tienen sentido, pero el cero es arbitrario, así que los cocientes no. 20 grados no es el doble de calor que 10 grados, porque cero grados no significa ausencia de temperatura.' },
        { t: 'De raó (proporció)', d: 'Unidad y **cero absoluto**: diferencias y cocientes tienen sentido. 2.000 € es el doble que 1.000 €.', n: 'Y de razón: hay unidad y cero absoluto, así que tienen sentido las diferencias y los cocientes. Un sueldo de 2.000 euros es el doble que uno de 1.000.' }
      ] },
      M('¿Qué tipo de variable es el «nivel de estudios» (nulos, básicos, secundarios, superiores)?', ['Cuantitativa discreta', 'Cualitativa nominal', 'Cualitativa ordinal', 'Cuantitativa continua'], 2, 'Son categorías con un **orden** natural: **cualitativa ordinal**.')
    ] },
    { title: '4. Cómo se organizan los datos', scenes: [
      { k: 'table', h: 'El data frame', cols: ['', 'Edad', 'Sector', 'Gasto (€)'], x: true, items: [
        { c: ['Cliente 1', '34', 'Servicios', '52,30'], n: 'Los datos se guardan en una tabla rectangular. Te pongo un ejemplo inventado para verlo. Cada fila es una observación, un elemento observado: aquí, un cliente.' },
        { c: ['Cliente 2', '27', 'Industria', '18,90'], n: 'Cada columna es una variable: edad, sector y gasto.' },
        { c: ['Cliente 3', '45', 'Servicios', '76,00'], n: 'Y cada celda, un dato. Fíjate: en una misma tabla conviven variables cuantitativas, como la edad y el gasto, y cualitativas, como el sector.' }
      ], foot: '**Filas = observaciones** · **columnas = variables** · cada celda un dato. *Data set* = datos de una variable; *data frame* = tabla con varias variables.', outro: 'Resumiendo lo de tus apuntes: filas, observaciones; columnas, variables. Un data set son los datos de una variable; un data frame, la tabla con varias variables.' },
      { k: 'cards', h: 'Tipos de análisis', cols: 3, items: [
        { t: 'Univariant', d: 'Cada variable por separado (Temas 2 y 3). Histograma, sectores.', n: 'Tipos de análisis. Univariante: cada variable por separado, en los temas 2 y 3. Por ejemplo, un histograma o un gráfico de sectores.' },
        { t: 'Bivariant', d: 'Relación entre dos variables (Tema 4). Barras apiladas, box-plot múltiple, scatter-plot.', n: 'Bivariante: la relación entre dos variables, en el tema 4. Barras apiladas, box-plot múltiple o gráfico de dispersión.' },
        { t: 'Multivariant', d: 'Tres o más variables (Econometría, regresión múltiple).', n: 'Y multivariante: tres o más variables, que se ve en Econometría.' }
      ] },
      { k: 'compare', h: 'Corte transversal frente a serie temporal', cols: ['Tall transversal', 'Sèrie temporal'], items: [
        { l: 'Qué observas', c: ['**Muchos elementos** en un mismo momento', '**Un elemento** a lo largo del tiempo, a intervalos regulares'], n: 'Según el tiempo, hay dos tipos de datos. Corte transversal: muchos elementos en un mismo momento. Serie temporal: un solo elemento a lo largo del tiempo, a intervalos regulares.' },
        { l: '¿Importa el orden?', c: ['**No**: puedes desordenar las filas', '**Sí**: no se puede desordenar'], n: 'En el corte transversal puedes desordenar las filas sin perder nada. En la serie temporal, no.' },
        { l: 'Ejemplo', c: ['Precio de 50 pisos hoy', 'PIB per cápita de España 2000-2025'], n: 'Ejemplo transversal: el precio de 50 pisos hoy. Serie temporal: el PIB per cápita de España de 2000 a 2025.' },
        { l: 'Notación', c: ['xᵢ, i = 1…n', 'xₜ, t = 1…T'], n: 'La notación: x sub i en el corte transversal, x sub t en la serie temporal.' }
      ], foot: 'Series con periodicidad inferior al año pueden tener **estacionalidad** (pernoctaciones hoteleras en verano).', outro: 'Las series mensuales o trimestrales pueden tener estacionalidad: las pernoctaciones hoteleras suben cada verano.' }
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      { k: 'errors', h: 'Trampas típicas del test', items: [
        { bad: 'El SOC tiene datos de todos los parados: hace falta inferencia.', good: 'Es un **censo**: no hace falta inferencia. Edad = cuantitativa; estudios = ordinal; cada fila = una persona parada.', n: 'Trampas típicas del test. El SOC tiene datos de todos los parados: es un censo, así que no hace falta inferencia. La edad es cuantitativa, los estudios cualitativa ordinal, y cada fila es una persona parada.' },
        { bad: 'Un word cloud no es un gráfico estadístico.', good: 'Es un gráfico de **frecuencias** de una variable categórica: tamaño de la palabra = su frecuencia.', n: 'El word cloud, la nube de palabras, es un gráfico de frecuencias de una variable categórica: el tamaño de cada palabra es su frecuencia.' },
        { bad: 'Desordenar un data frame transversal estropea los datos.', good: '**No pasa nada**: el orden no importa en un corte transversal.', n: 'Y desordenar un data frame transversal no estropea nada.' }
      ] },
      M('Precio de 50 pisos medido hoy. ¿Qué tipo de datos son?', ['Serie temporal', 'Corte transversal', 'Censo', 'Variable cualitativa'], 1, 'Muchos elementos en un mismo momento: **tall transversal**.'),
      M('La temperatura en grados Celsius se mide en escala…', ['Nominal', 'Ordinal', 'De intervalo', 'De razón'], 2, 'Las diferencias tienen sentido pero el cero es arbitrario: **escala de intervalo**.'),
      Q('¿Por qué no se hace un censo para comprobar los airbags de una fábrica?', 'Porque medir **destruye** el elemento. Se usa una muestra (estudio muestral) y se hace inferencia.', { rv: true }),
      Q('¿Qué diferencia hay entre parámetro y estadístico?', 'El **parámetro** es un valor de la población (desconocido); el **estadístico** se calcula con la muestra y sirve para estimarlo.', { rv: true }),
      { k: 'recap', core: 'Tema 1', items: [
        { t: 'Descriptiva (foto) e inferencia (cucharada)', n: 'Recapitulamos. Dos ramas: la descriptiva, la foto, y la inferencia, la cucharada.' },
        { t: 'Población, muestra representativa y aleatoria', n: 'La muestra debe ser representativa, y mejor aleatoria.' },
        { t: 'Cualitativa (nominal, ordinal) · cuantitativa (discreta, continua)', n: 'Variables cualitativas, nominales u ordinales, y cuantitativas, discretas o continuas.' },
        { t: 'Escalas: nominal, ordinal, intervalo, razón', n: 'Cuatro escalas: nominal, ordinal, intervalo y razón.' },
        { t: 'Filas = observaciones; columnas = variables', n: 'En el data frame, filas son observaciones y columnas variables.' },
        { t: 'Transversal frente a serie temporal', n: 'Y corte transversal frente a serie temporal. En la próxima clase hacemos nuestras primeras tablas de frecuencias.' }
      ] }
    ] }
  ]
});
}
