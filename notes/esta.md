# Estadística I – Apuntes completos

Dec 16, 2026 · @Oscar

## Cómo usar estos apuntes

Estos apuntes juntan las diapositivas oficiales del Campus (prof. E. Rico, grupos A3/B1, curso 2026-27) con los apuntes de Wuolah, y mandan siempre las diapositivas cuando no coinciden. Están en castellano, pero con los términos clave en catalán, que es como salen en el examen.

**Lo que aporta cada fuente**

- **Diapositivas (Campus):** el temario exacto, la notación del profe, las fórmulas "oficiales" (varianza con n−1), Txebixov, las sumas de cuadrados del ajuste, las aproximaciones Poisson/Normal y las funciones de Excel.
- **Wuolah:** muchísimos ejercicios resueltos paso a paso, sobre todo de probabilidad (Bayes, árboles), variables aleatorias continuas, normal y TCL. Los aprovecho como ejemplos.

**Dónde no coinciden (ojo en el examen)**

| Tema | Wuolah dice | El profe (diapositivas) | Qué usar |
| --- | --- | --- | --- |
| Cuartiles (T3) | Posición k·(n+1) | Menor X con F ≥ 0,25 / 0,50 / 0,75; en intervalos, fórmula de interpolación | La del profe |
| Coef. de Pearson (T3) | (media − moda) / S | (media − **mediana**) / S | La del profe |
| Varianza | Mezcla n y n−1 | Muestral S² con **n−1**; DQM con n | S² (n−1) salvo que pidan DQM |
| Sumas de cuadrados (T4) | No aparecen | SQT = SQE + SQR; R² = SQE/SQT | Añadido aquí |
| Txebixov (T3) | No aparece | Sí entra | Añadido aquí |
| Aproximaciones (T7) | Falta Moivre y Poisson≈Binomial | Sí entran (con sus condiciones) | Añadido aquí |

**Cómo está montado cada tema:** idea en una frase → conceptos con analogías → fórmulas → ejemplo resuelto → trampas típicas.

## Tema 1. Introducció a l'Estadística

**En una frase:** la estadística es la caja de herramientas para recoger, ordenar, dibujar, analizar e interpretar datos, y así tomar decisiones con menos riesgo de equivocarte.

### Para qué sirve

Analizamos datos para dos cosas: conocer la realidad (que es medible y genera datos) y decidir basándonos en ese conocimiento. Es una ciencia **instrumental e interdisciplinar**: sirve en marketing (¿qué edad tienen mis clientes?), producción (¿qué % de piezas sale defectuoso?), RRHH (¿la productividad depende de la formación?), finanzas, medicina, sociología…

**Experimento determinista vs aleatorio** (Wuolah): en uno determinista sabes el resultado antes (calientas agua a 100 °C → hierve). En uno aleatorio conoces los resultados posibles pero no cuál saldrá (tirar un dado, las ventas del mes que viene). La estadística trabaja con lo aleatorio, que aun así tiene *regularidad estadística* (un patrón a largo plazo).

### Las dos ramas

| Rama | Qué hace | Analogía |
| --- | --- | --- |
| **Estadística descriptiva** | Describe los datos que tienes (tablas, gráficos, medias…) | Hacer una foto de lo que ves |
| **Inferència estadística** | A partir de una muestra, saca conclusiones de toda la población. Necesita descriptiva + probabilidad | Probar una cucharada para saber cómo está toda la olla |

La inferencia tiene dos usos: **estimar** valores de la población y **contrastar hipótesis** (comprobar una afirmación). Eso se ve en Estadística II.

### Conceptos básicos

- **Població (univers):** todos los elementos que te interesan (todos los clientes, todas las piezas de la línea X). Puede ser pequeña, enorme o indeterminada.
- **Variable:** la característica que mides en cada elemento (edad, sector, importe…).
- **Cens vs estudi mostral:** si tienes datos de toda la población haces un **censo** (solo descriptiva). Si no, un **estudio muestral** (inferencia). Los censos son caros si la población es grande, imposibles si la población es un proceso y absurdos si medir destruye el elemento (no puedes probar todos los airbags).
- **Mostra:** un subconjunto de la población. Tiene que ser **representativa**: una "población en miniatura".
- **Mostra aleatòria:** elegida al azar. Probablemente será representativa y además se puede tratar matemáticamente. Las muestras **autoseleccionadas** (la gente decide si responde) o **de conveniencia** (preguntas a quien tienes a mano) no valen para generalizar.
- **Notación:** n minúscula = tamaño de la muestra; N mayúscula = tamaño de la población. En el curso las fórmulas usan **n**, porque se entiende que los datos son una muestra.
- **Paràmetre vs estadístic:** el parámetro es un valor de la población (desconocido); el estadístico se calcula con la muestra y sirve para estimarlo.

### Tipos de variables

| Tipo | Subtipo | Qué la define | Ejemplo | Escala de medida |
| --- | --- | --- | --- | --- |
| **Qualitativa** (categòrica, atribut, *factor* en R) | Nominal | Categorías sin orden | Sexo, nacionalidad | Nominal |
|  | Ordinal | Categorías con orden | Nivel de estudios, talla S-M-L | Ordinal |
| **Quantitativa** | Discreta | Pocos valores, se pueden contar | Nº de hijos | Interval o raó |
|  | Contínua | Infinitos valores en un intervalo | Tiempo de atención, renta | Interval o raó |

Notación del profe: cuantitativas con X, Y; cualitativas con A, B.

Tres matices que caen en examen:

- Ponerle números a una categoría (Hombre=1, Mujer=2) **no** la convierte en cuantitativa.
- Una discreta con muchísimos valores distintos (edad) se trata como continua.
- Una cuantitativa se puede **categorizar** (renta → baja/media/alta).

### Escalas de medida (de menos a más informativa)

1. **Nominal:** solo puedes decir si dos casos son iguales o distintos.
2. **Ordinal:** además puedes ordenarlos, pero las diferencias no significan nada ("Superiores − Básicos" no es un número con sentido).
3. **D'interval:** hay unidad de medida y las diferencias tienen sentido, pero el cero es arbitrario, así que los cocientes no. Ejemplo: temperatura en °C (20 °C no es "el doble de calor" que 10 °C).
4. **De raó (proporció):** hay unidad y **cero absoluto**; diferencias y cocientes tienen sentido (un sueldo de 2.000 € es el doble que uno de 1.000 €).

### Estructura de los datos: el *data frame*

Los datos se guardan en una tabla rectangular: **filas = observaciones** (cada elemento observado), **columnas = variables**, cada celda un dato. *Data set* = datos de una variable; *data frame* = tabla con varias variables.

### Tipos de análisis

- **Univariant:** cada variable por separado (Temas 2 y 3). Ej.: histograma, gráfico de sectores.
- **Bivariant:** relación entre dos variables (Tema 4). Ej.: barras apiladas, box-plot múltiple, scatter-plot.
- **Multivariant:** tres o más variables (Econometría, regresión múltiple).

### Tipos de datos según el tiempo

|  | **Tall transversal** (cross-section) | **Sèrie temporal** (time series) |
| --- | --- | --- |
| Qué observas | Muchos elementos en un mismo momento | Un solo elemento a lo largo del tiempo, a intervalos regulares |
| ¿Importa el orden? | No: puedes desordenar las filas sin perder nada | Sí: no se puede desordenar |
| Ejemplo | Precio de 50 pisos hoy | PIB per cápita de España 2000-2025 |
| Notación | xᵢ, i = 1…n | xₜ, t = 1…T |

Las series con periodicidad inferior al año (mensual, trimestral) pueden tener **estacionalidad** (las pernoctaciones hoteleras suben cada verano).

### Trampas típicas del test

- **Encuesta de una radio muy de derechas** sobre el Gobierno: la media de 1,5 no dice nada de "los españoles", porque la muestra está autoseleccionada y no es representativa.
- **El SOC tiene datos de todos los parados:** es un censo, así que no hace falta inferencia. Edad = cuantitativa; estudios = cualitativa ordinal; cada fila = una persona parada.
- **Word cloud:** es un gráfico de frecuencias de una variable categórica; el tamaño de cada palabra = su frecuencia.
- **Desordenar un data frame transversal:** no pasa nada.

## Tema 2. Distribucions de freqüències

**En una frase:** una distribución de frecuencias es una tabla que dice cuántas veces aparece cada valor, para ver de un vistazo cómo se reparten los datos.

### Las 4 frecuencias (lo que más sale en el examen)

Imagina que cuentas cuántos libros compra la gente en una plataforma durante 60 días (Wuolah).

| Símbolo | Nombre | Qué responde | Cómo se calcula |
| --- | --- | --- | --- |
| nᵢ | Freqüència absoluta | ¿Cuántos días se vendieron exactamente xᵢ libros? | Contando |
| fᵢ | Freqüència relativa | ¿Qué proporción de días? | fᵢ = nᵢ / n |
| Nᵢ | Freqüència absoluta acumulada | ¿Cuántos días se vendieron xᵢ libros **o menos**? | Sumar nᵢ desde arriba |
| Fᵢ | Freqüència relativa acumulada | ¿Qué proporción de días xᵢ o menos? | Fᵢ = Nᵢ / n |

Comprobaciones: Σnᵢ = n, Σfᵢ = 1, el último Nᵢ = n y el último Fᵢ = 1.

```latex
f_i = \frac{n_i}{n} \qquad N_i = n_1 + \dots + n_i \qquad F_i = \frac{N_i}{n} = f_1 + \dots + f_i \qquad n_i = N_i - N_{i-1}
```

**Ejemplo resuelto (Wuolah, X = libros vendidos al día, n = 60):**

| xᵢ | nᵢ | fᵢ | Nᵢ | Fᵢ |
| --- | --- | --- | --- | --- |
| 1 | 3 | 0,05 | 3 | 0,05 |
| 2 | 14 | 0,233 | 17 | 0,283 |
| 3 | 18 | 0,30 | 35 | 0,583 |
| 4 | 13 | 0,217 | 48 | 0,80 |
| 5 | 7 | 0,117 | 55 | 0,917 |
| 6 | 5 | 0,083 | 60 | 1 |

Cómo leer preguntas con "menos", "más", "entre" (variable **discreta**, aquí sí importa el ≤ o el <):

- Exactamente 3: n(X = 3) = 18.
- 5 o menos: n(X ≤ 5) = N(5) = 55.
- Menos de 5 (estricto): n(X < 5) = N(4) = 48.
- 3 o más: n(X ≥ 3) = 60 − N(2) = 60 − 17 = 43.
- Entre 3 y 5, ambos incluidos: N(5) − N(2) = 55 − 17 = 38.
- Más de 3 y hasta 5: N(5) − N(3) = 55 − 35 = 20.

**Truco:** "≤ a" → N(a). "< a" → N(valor anterior a a). "≥ a" → n − N(anterior a a). "> a" → n − N(a).

### Datos agrupados en intervalos (variable continua)

Cuando hay muchos valores distintos se agrupan en **classes** \[Lᵢ₋₁, Lᵢ).

- **Marca de classe** xᵢ = punto medio = (Lᵢ₋₁ + Lᵢ)/2. Es el valor que "representa" al intervalo en los cálculos.
- **Amplada** aᵢ = Lᵢ − Lᵢ₋₁.
- **Densitat de freqüència** dᵢ = nᵢ / aᵢ (o fᵢ / aᵢ). Hace falta cuando los intervalos tienen anchos distintos.
- Número de intervalos y anchura (Wuolah): rango = máx − mín; anchura ≈ rango / nº de intervalos.

En continuas da igual ≤ que <: un punto suelto tiene frecuencia 0.

**Ejemplo (diapositivas, importe de tiquets, n = 150):**

| \[Lᵢ₋₁, Lᵢ) | xᵢ | nᵢ | fᵢ | Nᵢ | Fᵢ |
| --- | --- | --- | --- | --- | --- |
| \[0, 25) | 12,5 | 60 | 0,40 | 60 | 0,40 |
| \[25, 50) | 37,5 | 45 | 0,30 | 105 | 0,70 |
| \[50, 75) | 62,5 | 30 | 0,20 | 135 | 0,90 |
| \[75, 100) | 87,5 | 15 | 0,10 | 150 | 1,00 |

Intervalo modal = \[0, 25) (el de más frecuencia, con anchos iguales). Intervalo que contiene la mediana = \[25, 50), el primero con F ≥ 0,50.

**Ejemplo de anchos distintos (edad de trabajadores):**

| Intervalo | Amplada | Marca | nᵢ | dᵢ = nᵢ/aᵢ |
| --- | --- | --- | --- | --- |
| \[18, 30) | 12 | 24 | 48 | 4 |
| \[30, 45) | 15 | 37,5 | 90 | 6 |
| \[45, 65) | 20 | 55 | 60 | 3 |

Aunque \[30, 45) tenga 90 personas, lo que se dibuja en el histograma es la **densidad**: así el área de cada barra es proporcional a su frecuencia. Si dibujaras nᵢ, el intervalo ancho parecería más "lleno" de lo que está.

### Variables cualitativas

- **Nominal** (tipo de alojamiento: hotel 160, cámping 24…): solo nᵢ y fᵢ. **Las acumuladas no tienen sentido** porque no hay orden.
- **Ordinal** (nivel de estudios: nulos 9, básicos 27, secundarios 36, superiores 18; n = 90): sí se pueden acumular. F(Secundarios) = 72/90 = 0,80.

### Gráficos: cuál usar

| Tipo de variable | Gráfico simple | Gráfico acumulado |
| --- | --- | --- |
| Cualitativa nominal | Barras, sectores (pastel), pictograma | No tiene |
| Cualitativa ordinal | Barras | Escalera |
| Cuantitativa discreta | Diagrama de barras (bastones) | **Escalera** (función escalonada) |
| Cuantitativa continua | **Histograma** (área = frecuencia) y polígono de frecuencias | **Polígono de frecuencias acumuladas** (ojiva) |
| Muestras pequeñas | **Stem-and-leaf** (tallo y hojas) | — |

**Stem-and-leaf (tallo y hojas):** cada dato se parte en tallo (cifras de la izquierda) y hoja (última cifra). Fijate en el **leaf unit**: si dice "1 | 2 represents 12", el dato es 12; si dice "represents 1200", es 1.200. La columna de la izquierda acumula frecuencias desde arriba y desde abajo hasta la mitad; el número entre paréntesis es la clase de la mediana (sus casos no acumulados). Sirve para sacar mínimo, máximo y cuantiles a mano.

### Trampas típicas

- Leer n y f de la última fila acumulada: N final = n, F final = 1.
- Si te dan fᵢ y una Nᵢ, sacas n: n = Nᵢ / Fᵢ.
- En discretas, "menos de 5" ≠ "5 o menos".

## Tema 3. Mesures descriptives de síntesi

**En una frase:** resumir muchos datos en pocos números: dónde está el centro (posición), cuánto se separan los datos (dispersión) y qué forma tiene la distribución.

### 1. Medidas de posición central

| Medida | Qué es | Analogía | Ventaja | Pega |
| --- | --- | --- | --- | --- |
| **Mitjana** | Centro de gravedad | El punto donde la regla se equilibra | Usa todos los datos | La arrastran los valores extremos (outliers) |
| **Mediana** | Valor central con los datos ordenados (F = 0,50) | La persona del medio en una fila ordenada por altura | **Robusta**: no le afectan los outliers | Solo usa los valores centrales |
| **Moda** | Valor más frecuente | La talla que más se vende | La única que vale para nominales | Puede haber varias o ninguna |

**Mitjana** (con datos sueltos, con frecuencias absolutas y con relativas):

```latex
\bar{X} = \frac{\sum_{i=1}^{n} X_i}{n} \qquad \bar{X} = \frac{\sum_{i=1}^{k} X_i n_i}{n} \qquad \bar{X} = \sum_{i=1}^{k} X_i f_i
```

Propiedad clave: las desviaciones respecto a la media se anulan, Σ(Xᵢ − X̄)nᵢ = 0. La media está en las unidades de la variable, dentro del rango, y no tiene por qué ser un valor observado.

- Visitas al centro comercial: 6, 1, 5, 0, 3 → X̄ = 15/5 = 3.
- Tiquets agrupados: X̄ = 12,5·0,40 + 37,5·0,30 + 62,5·0,20 + 87,5·0,10 = **37,5 €** (con intervalos, Xᵢ = marca de clase).

**Media total a partir de medias parciales** (o media ponderada): si tienes la media de cada grupo, la media total es la media de las medias **ponderada por el tamaño de cada grupo**.

```latex
\bar{X} = \sum_{j=1}^{m} \bar{X}_j f_j = \frac{\sum \bar{X}_j n_j}{n}
```

Ejemplo: 30 hombres cobran de media 2.000 € y 50 mujeres 1.600 €. Media total = (30·2.000 + 50·1.600)/80 = **1.750 €** (no 1.800, que sería la media sin ponderar).

**Mediana:**

- Datos sueltos, n impar: el de la posición (n+1)/2. Con 10, 12, 15, 17, 20 → 15.
- n par: media de los dos centrales. Con 10, 12, 15, 17, 20, 25 → (15+17)/2 = 16.
- Datos tabulados discretos: el **menor valor con F ≥ 0,50**. Descuentos (5 → F = 0,60) → mediana = 5.
- Datos en intervalos: busca la clase con F ≥ 0,50 e interpola suponiendo que los datos se reparten uniformemente dentro:

```latex
Me = L_{i-1} + \frac{0{,}50\,n - N_{i-1}}{n_i}\, a_i \qquad \text{(con relativas: } Me = L_{i-1} + \frac{0{,}50 - F_{i-1}}{f_i}\, a_i)
```

Tiquets: Me = 25 + (75 − 60)/45 · 25 = **33,3 €**. No hace falta conocer n si trabajas con frecuencias relativas.

- Ordinal (tallas S 20, M 60, L 80, XL 40; n = 200): F(S) = 0,10; F(M) = 0,40; F(L) = 0,80 → categoría mediana = **L**.

**Mediana vs media con un outlier:** quejas diarias 0, 1, 1, 2, 2, 2, 3 → media 1,57; mediana 2. Si el último día hubo 20 quejas: media 4, mediana sigue en 2.

**Mitjana retallada (trimmed mean):** quitas un % (5 %, 10 %) de los datos de cada extremo y haces la media del resto. Salarios (miles €): 50 operarios a 20, 20 administrativos a 30, 5 técnicos a 40, 4 subdirectores a 80, 1 director a 120 (n = 80). Media = 28; mediana = 20; media recortada al 10 % (fuera 8 de abajo y 8 de arriba) ≈ 21,1.

**Moda:** con intervalos, se da el intervalo modal y la moda = su marca de clase. Puede ser unimodal, bimodal o multimodal; con variables continuas sin repetidos no hay moda (NA en R).

**Relación media-mediana-moda:** en distribuciones simétricas, media = mediana; si además es campaniforme, las tres coinciden. Con asimetría positiva (cola a la derecha): moda < mediana < media. Con asimetría negativa: media < mediana < moda.

### 2. Quantils (los "cortes")

Un cuantil es el valor que deja por debajo un % concreto de los datos. Se buscan mirando la F.

| Cuantil | % acumulado |
| --- | --- |
| Q1 (primer quartil) | 25 % |
| Mediana (Q2) | 50 % |
| Q3 | 75 % |
| Decil 1 / Decil 9 | 10 % / 90 % |
| Percentil 5 / 95 / 99 | 5 % / 95 % / 99 % |
| Quintils | 20 %, 40 %, 60 %, 80 % |

- **Discreta tabulada:** el menor X con F(X) ≥ F\* (F\* = 0,25, 0,75…).
- **En intervalos:** la misma fórmula de la mediana cambiando 0,50 por F\*:

```latex
Q_{F^*} = L_{i-1} + \frac{F^* - F_{i-1}}{f_i}\, a_i
```

**Ojo, Wuolah usa la posición k(n+1)** (Q1 en la posición 0,25·(n+1)). Es otro método válido con datos sueltos, pero en este curso con tablas usa el criterio de F. Ejemplo descuentos: Q1 = 5 (F = 0,60 ≥ 0,25) y Q3 = 10 (F = 0,90 ≥ 0,75).

Interpretación tipo examen: "Q1 = 15.000 €" → el 25 % que menos gana cobra **como máximo** 15.000 €. "Q3 = 26.000 €" → el 25 % que más gana cobra **como mínimo** 26.000 €.

### 3. Medidas de dispersión

**Rang (recorregut) = Màx − Mín.** Facilísimo, pero solo mira los dos extremos. X = 1, 3, 5, 7, 9 e Y = 1, 2, 5, 8, 9 tienen el mismo rango (8), pero Y está más dispersa (S² = 12,5 frente a 10).

**Rang interquartílic RIQ (IQR) = Q3 − Q1:** la anchura del 50 % central de los datos.

**Box-plot (diagrama de caja, Tukey):** dibuja los 5 números: Mín, Q1, Mediana, Q3, Màx.

- La caja va de Q1 a Q3; la mediana la parte en dos.
- Los bigotes (*whiskers*) llegan al mín y al máx **si no hay outliers**.
- **Valores atípicos (outliers):** fuera de las vallas. Los bigotes llegan hasta el último valor no atípico y los atípicos se dibujan sueltos.

```latex
\text{Vallas: } \; Q_1 - 1{,}5\,RIQ \quad \text{y} \quad Q_3 + 1{,}5\,RIQ \qquad \text{(extremos: } Q_1 - 3\,RIQ,\; Q_3 + 3\,RIQ)
```

Ejercicio de diapositivas (15 datos: 5, 15, 20, 40, 42, 45, 50, 55, 56, 57, 59, 60, 85, 100, 130… con Q1 = 40, Me = 55, Q3 = 60): RIQ = 20 → vallas 10 y 90. Atípicos: 5 (abajo), 100 y 130 (arriba). Bigotes hasta 15 y 85.

Lectura de un box-plot: caja más larga = más dispersión; mediana pegada a Q1 y bigote derecho largo = asimetría positiva.

**Variància mostral (S²)**: la media de las desviaciones al cuadrado, pero dividiendo entre **n − 1**.

```latex
S^2 = \frac{\sum (X_i - \bar{X})^2 n_i}{n-1} = \frac{\sum X_i^2 n_i - n\bar{X}^2}{n-1}
```

¿Por qué al cuadrado? Porque si sumas las desviaciones tal cual se anulan (siempre dan 0). ¿Por qué n − 1? Porque con una muestra, la S² acierta "en promedio" con la varianza de la población (estimador **no sesgado**), mientras que dividir entre n se queda corto. Con muestras grandes da casi igual.

**DQM (desviació quadràtica mitjana)** = la misma suma dividida entre **n** (es la fórmula de la varianza poblacional σ²). Relación: S² = n/(n−1) · DQM.

```latex
DQM = \frac{\sum (X_i - \bar{X})^2 n_i}{n} = \sum X_i^2 f_i - \bar{X}^2
```

Características de la varianza: solo para cuantitativas; nunca negativa; vale 0 si todos los datos son iguales; se mide en unidades al cuadrado (€²); le afectan los cambios de escala pero no los de origen.

**Ejemplos (comprueba tú):**

- Ventas de 5 oficinas: 3, 0, 4, 2, 1 → X̄ = 2; Σ(X − X̄)² = 10; S² = 10/4 = **2,5**.
- Data set con n = 12, ΣX = 60, ΣX² = 344 → X̄ = 5; S² = (344 − 12·25)/11 = **4**; S = 2.
- Microempresas (X = 2, 3, 4 con f = 0,6, 0,3, 0,1; n = 20) → X̄ = 2,5; DQM = 6,7 − 6,25 = 0,45; S² = 0,45·20/19 = **0,474**. Para la media no hace falta n; para S² sí.
- Tiquets agrupados → S² = **629,2 €²**.

**Desviació estàndard S = +√S².** Como la varianza, pero en las unidades de la variable, así que se interpreta mejor.

**Teorema (desigualdad) de Txebixov:** para *cualquier* distribución, la proporción de datos a menos de k desviaciones de la media es, como mínimo:

```latex
f\left(\bar{X} - kS \le X \le \bar{X} + kS\right) \ge 1 - \frac{1}{k^2}
```

k = 2 → al menos el 75 %; k = 3 → al menos el 88,9 %. Ejemplo: gasto en un centro comercial, media 50 €, varianza 64 (S = 8). Al menos el 75 % gastó entre 34 y 66 €, y al menos el 88,9 % entre 26 y 74 €.

**Coeficient de variació (dispersión relativa):**

```latex
CV(X) = \frac{S_X}{|\bar{X}|} \quad (\times 100 \text{ en \%})
```

No tiene unidades, así que permite comparar variables de magnitudes distintas. Menor CV → datos más homogéneos → media más representativa. CV = 25 %: la desviación típica es una cuarta parte de la media; CV = 110 % o 200 %: dispersión enorme, la media representa mal.

Ejemplo de las 3 tiendas: S = 337, 265, 53 y medias 900, 450, 125. Mayor dispersión **absoluta**: la grande (337); menor: la pequeña (53). Pero los CV son 37 %, 59 % y 42 %: la más dispersa en **relativo** es la mediana y la menos, la grande.

### 4. Transformación lineal Y = a + bX

Sumar a = **cambio de origen** (mover todo). Multiplicar por b = **cambio de escala** (estirar). Ejemplo: agua X (m³) y factura Y = 20 + 4X.

| Medida | Efecto | ¿Le afecta el origen (a)? | ¿Le afecta la escala (b)? |
| --- | --- | --- | --- |
| Media, mediana, moda, cuantiles | Ȳ = a + bX̄ | Sí | Sí |
| Varianza | S²ᵧ = b² S²ₓ | No | Sí (al cuadrado) |
| Desviación típica, rango, RIQ | Sᵧ = \|b\| Sₓ | No | Sí |
| CV | Cambia | **Sí** | No (si b > 0) |
| Correlación r (Tema 4) | Igual (salvo el signo si b < 0) | No | No |

X = 10, 8, 11, 12, 9 → X̄ = 10, S² = 2,5. Y = 20 + 4X → Ȳ = 60, S²ᵧ = 16·2,5 = 40.

### 5. Tipificació (estandardització)

```latex
Z_i = \frac{X_i - \bar{X}}{S_X} \qquad\Rightarrow\qquad \bar{Z} = 0,\; S_Z = 1 \qquad X_i = \bar{X} + Z_i S_X
```

Z dice **a cuántas desviaciones típicas de la media** está un dato, sin unidades. Sirve para comparar valores de distribuciones distintas. Z > 0 → por encima de la media; Z < 0 → por debajo.

- Un 7 en Estadística (media 4, S 1,7) → Z = 1,76. Un 8 en Mates (media 6, S 1,5) → Z = 1,33. Relativamente le fue **mejor en Estadística**, aunque la nota sea más baja.
- Endeudamiento: pequeña 23 (media 20, S 3) → Z = 1; mediana 15 (12, 2) → 1,5; grande 11 (8, 1) → **3**. La grande está en peor situación relativa.

### 6. Medidas de forma

**Asimetría:** simétrica (espejo, media = mediana); asimétrica **positiva** (datos concentrados abajo y cola larga a la derecha, media > mediana); **negativa** (al revés).

```latex
g_1 = \frac{\sum (X_i - \bar{X})^3 / n}{S^3} \qquad A_{Pearson} = \frac{\bar{X} - Me}{S}
```

g₁ = 0 o A = 0 → simétrica; > 0 → asimétrica positiva; < 0 → negativa. **Wuolah escribe Pearson con la moda: el profe usa la mediana.**

**Curtosi (apuntamiento):** se compara con la normal.

```latex
g_2 = \frac{\sum (X_i - \bar{X})^4 / n}{S^4} - 3
```

g₂ = 0 **mesocúrtica** (como la normal); g₂ > 0 **leptocúrtica** (más puntiaguda); g₂ < 0 **platicúrtica** (más aplanada). Truco: lepto = "delgadito y alto", plati = "plato, plano".

### Trampas típicas

- Media de medias sin ponderar → mal. Siempre pondera por n de cada grupo.
- Con intervalos de distinta anchura, el intervalo modal es el de mayor **densidad**, no el de mayor nᵢ.
- S² con n − 1, DQM con n. Si el enunciado dice "varianza" a secas, es la muestral S².
- Al sumar una constante, la varianza **no** cambia. Al multiplicar por b, se multiplica por b².

## Tema 4. Distribucions bivariants

**En una frase:** estudiar dos variables a la vez para ver si están relacionadas: con tablas de contingencia si son categóricas, y con correlación y recta de regresión si son cuantitativas.

### Parte 1. Taules de contingència (dos variables categóricas)

Una tabla de doble entrada: filas = valores de X, columnas = valores de Y, y en cada celda cuántas veces se da esa **combinación**.

**Ejemplo (Wuolah): X = miembros de la familia, Y = habitaciones del piso, n = 50.**

| X \\ Y | 1 | 2 | 3 | **n(X)** |
| --- | --- | --- | --- | --- |
| 1 | 2 | 3 | 5 | **10** |
| 2 | 8 | 5 | 5 | **18** |
| 3 | 6 | 7 | 9 | **22** |
| **n(Y)** | **16** | **15** | **19** | **50** |

Los cuatro tipos de frecuencia:

| Tipo | Qué pregunta responde | Cálculo con el ejemplo |
| --- | --- | --- |
| **Conjunta** nᵢⱼ / fᵢⱼ | ¿Qué % de familias tiene 2 miembros **y** 3 habitaciones? | 5/50 = 10 % |
| **Marginal** (los bordes) | ¿Qué % de familias tiene 3 miembros? | 22/50 = 44 % |
| **Condicionada** Y/X | De las familias de 2 miembros, ¿qué % vive en 3 habitaciones? | 5/18 = 27,8 % |
| **Condicionada** X/Y | De los pisos de 2 habitaciones, ¿qué % son de 3 miembros? | 7/15 = 46,7 % |

**Clave para no liarse:** en la condicionada, el denominador es siempre el total del grupo que "ya sabes" (la palabra que va detrás de "de los…" o "si sabemos que…"). Las condicionadas son siempre relativas.

```latex
f_{(Y_j / X_i)} = \frac{n_{ij}}{n_{i\cdot}} = \frac{f_{ij}}{f_{i\cdot}} \qquad\Rightarrow\qquad n_{ij} = n_{i\cdot}\, f_{(Y_j/X_i)}
```

La segunda fórmula sirve para sacar la conjunta a partir de la condicionada y la marginal adecuada (absoluta con absoluta, relativa con relativa).

**Tablas de proporciones fila y columna:** dividir cada fila por su total (salen las condicionadas Y/X, cada fila suma 100 %) o cada columna por su total (X/Y).

**Gráficos:** barras agrupadas, barras apiladas y barras apiladas al 100 % (la mejor para ver si las condicionadas cambian).

**Independencia estadística:** X e Y son independientes si saber una no te dice nada de la otra. Se nota en que **todas las condicionadas son iguales entre sí e iguales a la marginal** (en las barras al 100 %, todas las barras son iguales). Entonces la conjunta sale de multiplicar marginales:

```latex
f_{ij} = f_{i\cdot}\, f_{\cdot j} \qquad\qquad n^{esperada}_{ij} = \frac{n_{i\cdot}\, n_{\cdot j}}{n}
```

**Cómo comprobarlo en el examen:** calcula la frecuencia esperada de una celda y compárala con la observada. Si alguna no coincide, no son independientes. En el ejemplo: esperada (1 miembro, 1 habitación) = 10·16/50 = 3,2, pero se observan 2 → **no son independientes**.

Pregunta típica: "Si fueran independientes, ¿qué % de individuos de 25-45 años vería 30-40 h de tele?" → calcula nᵢⱼ esperada = nᵢ· n·ⱼ / n y divídela entre n.

**Media condicionada:** la media de Y solo para un valor de X. Si las variables son independientes, todas las medias condicionadas coinciden con la media marginal (al revés no siempre).

### Parte 2. Correlació i ajust lineal (dos variables cuantitativas)

**Scatter-plot (gráfico de dispersión):** cada punto es una observación (Xᵢ, Yᵢ). X = variable **independent** (explicativa, exógena); Y = **dependent** (explicada, endógena). Sirve para ver si hay relación lineal y en qué sentido: positiva (sube X, sube Y), negativa, no lineal (curva) o ninguna. Se puede añadir una tercera variable con colores (experiencia-salario coloreado por sexo).

**Covariància Sₓᵧ:** mide si X e Y se mueven juntas.

```latex
S_{XY} = \frac{\sum (X_i - \bar{X})(Y_i - \bar{Y})}{n-1} = \frac{\sum X_i Y_i - n\bar{X}\bar{Y}}{n-1}
```

Idea gráfica: parte el gráfico en 4 cuadrantes con cruces en (X̄, Ȳ). Los puntos arriba-derecha y abajo-izquierda suman positivo; los otros dos restan. Si ganan los primeros, Sₓᵧ > 0.

- Sₓᵧ > 0 → asociación lineal positiva; < 0 → negativa; = 0 → no hay asociación **lineal**.
- **No está acotada**, así que no mide la intensidad. Le afectan los cambios de escala (S de aX+b, cY+d = a·c·Sₓᵧ), no los de origen.
- La varianza es la covarianza de una variable consigo misma.
- Independientes → Sₓᵧ = 0. Pero **Sₓᵧ = 0 no implica independencia** (puede haber una relación en forma de U).

**Coeficient de correlació lineal de Pearson:**

```latex
r_{XY} = \frac{S_{XY}}{S_X S_Y} \qquad -1 \le r_{XY} \le 1
```

r = 1: relación lineal positiva perfecta; r = −1: negativa perfecta; r = 0: sin relación lineal. Cuanto más cerca de ±1, más intensa. No le afectan las transformaciones lineales (ni origen ni escala) y equivale a la covarianza de las variables tipificadas. **r no se expresa en %.**

**Resumen matricial (generalizable a más variables):** vector de medias, matriz de varianzas-covarianzas (varianzas en la diagonal, covarianzas fuera) y matriz de correlaciones (unos en la diagonal).

**Ajust lineal per MQO (Mínims Quadrats Ordinaris):** buscamos la recta Ŷ = a + bX que mejor pasa por la nube. "Mejor" = la que hace mínima la suma de los **residus** al cuadrado (SQR). El residuo es la distancia vertical de cada punto a la recta: eᵢ = Yᵢ − Ŷᵢ.

Derivando la SQR respecto a a y b e igualando a 0 sale el **sistema d'equacions normals**:

```latex
\sum Y_i = n a + b \sum X_i \qquad\qquad \sum X_i Y_i = a \sum X_i + b \sum X_i^2
```

O directamente, primero b y luego a:

```latex
b = \frac{S_{XY}}{S_X^2} = \frac{\sum X_iY_i - n\bar{X}\bar{Y}}{\sum X_i^2 - n\bar{X}^2} = r_{XY}\frac{S_Y}{S_X} \qquad\qquad a = \bar{Y} - b\bar{X}
```

b, Sₓᵧ y r siempre tienen el **mismo signo**.

**Interpretación:**

- **b (pendiente):** cuánto cambia Ŷ cuando X sube 1 unidad. Pisos: Ŷ = 122,14 + 3,35X → cada m² extra sube el precio estimado 3,35 mil €. b **no es una elasticidad**.
- **a (ordenada en el origen):** el valor de Ŷ cuando X = 0. A menudo no tiene sentido (un piso de 0 m²), por eso es secundario.

**Lo que siempre se cumple en MQO:** Σeᵢ = 0 (los residuos se anulan); ̄Ŷ = Ȳ; la recta pasa por (X̄, Ȳ); ΣXᵢeᵢ = 0 y ΣŶᵢeᵢ = 0 (los residuos no están correlacionados con X).

**Residuo:** e > 0 → el punto está por encima de la recta (lo real supera lo estimado); e < 0 → por debajo.

**Predicció:** metes X₀ en la recta: Ŷ₀ = a + bX₀. Se interpreta como el valor esperado de Y. **No extrapoles**: no predigas para X fuera del rango observado. Pisos: un piso de 105 m² → 122,14 + 3,35·105 ≈ 473,9 mil €. Uno de 180 m², si queda fuera del rango de la muestra, no se debe predecir.

**Bondad del ajuste: coeficient de determinació R².** Qué parte de la variación de Y explica la recta.

```latex
SQT = \sum (Y_i - \bar{Y})^2 = (n-1)S_Y^2 \qquad SQE = \sum (\hat{Y}_i - \bar{Y})^2 = b^2 (n-1) S_X^2 \qquad SQR = \sum e_i^2
```

```latex
SQT = SQE + SQR \qquad\qquad R^2 = \frac{SQE}{SQT} = 1 - \frac{SQR}{SQT} = r_{XY}^2 \quad (0 \le R^2 \le 1)
```

R² = 1: todos los puntos sobre la recta. R² = 0,79 se lee "el 79 % de la variación de Y queda explicada por la variación de X". (R² = r² solo en regresión simple.)

**Ejemplo completo (Wuolah, X = gasto en publicidad, Y = ingresos, n = 10):** ΣX = 65, ΣY = 150, Σ(X−X̄)² = 82,5, ΣY² = 2.466, Σ(X−X̄)(Y−Ȳ) = 126.

1. Medias: X̄ = 6,5; Ȳ = 15.
2. S²ₓ = 82,5/9 = 9,167; S²ᵧ = (2.466 − 10·225)/9 = 24; Sₓᵧ = 126/9 = 14.
3. r = 14/(3,028·4,899) = **0,944** (asociación lineal positiva muy intensa).
4. b = 14/9,167 = 1,527; a = 15 − 1,527·6,5 = 5,07 → **Ŷ = 5,07 + 1,527X**. Cada unidad más de publicidad sube los ingresos estimados 1,527.
5. R² = 0,944² = **0,891** → el 89,1 % de la variación de los ingresos la explica la publicidad. SQT = 216 = SQE 192,4 + SQR 23,6.

**Ojo, errata en Wuolah:** pone r = 0,89, pero 0,89 es R²; r = 0,944. Y su predicción con X = 14 (26,45) es una **extrapolación**, porque X solo va de 2 a 11.

Otra trampa del Wuolah que sí está bien: si quieres saber qué X hace falta para conseguir Y = 18, despejar X = (18 − a)/b "no es una predicción": la recta está pensada para predecir Y a partir de X, no al revés.

**En Excel:** INTERSECCIO.EIX (a), PENDENT (b), "Afegir línia de tendència" en el gráfico, o Anàlisi de dades > Regressió.

## Tema 5. Probabilitat

**En una frase:** la probabilidad mide de 0 a 1 lo posible que es que pase algo, y tiene unas reglas (suma, producto, condicionada, Bayes) para combinar sucesos.

### Conceptos básicos

- **Experiment aleatori:** se puede repetir en condiciones parecidas, conoces todos los resultados posibles, pero no cuál saldrá.
- **Espai mostral (E u Ω):** el conjunto de todos los resultados posibles. Un dado: E = {1, 2, 3, 4, 5, 6}. Dos dados: 36 parejas.
- **Succés:** un subconjunto de E ("sacar par" = {2, 4, 6}).

| Tipo de suceso | Qué es | Ejemplo con un dado | Probabilidad |
| --- | --- | --- | --- |
| Elemental (simple) | Un solo resultado | Sacar un 3 | 1/6 |
| Compost | Más de un resultado | Sacar par | 3/6 |
| Segur | Todo E | Sacar menos de 7 | 1 |
| Impossible (nul, buit ∅) | Ningún resultado | Sacar más de 6 | 0 |
| Complementari (Ā) | Lo que no es A | No sacar 3 = {1,2,4,5,6} | 1 − P(A) |

### Operaciones (piensa en diagramas de Venn)

- **Unió A ∪ B** = "A **o** B" (al menos uno).
- **Intersecció A ∩ B** = "A **y** B" (los dos a la vez).
- **Incompatibles (disjunts):** A ∩ B = ∅, no pueden pasar a la vez (par e impar).
- **Partició de E:** sucesos A₁…Aₙ incompatibles dos a dos que juntos cubren todo E (exhaustivos). Ej.: par e impar.

### Tres formas de asignar probabilidades

1. **Clàssica / Laplace (a priori):** solo si todos los resultados son igual de probables. P(A) = casos favorables / casos posibles. P(par) = 3/6 = 0,5.
2. **Freqüencialista (a posteriori):** la probabilidad es el límite de la frecuencia relativa cuando repites muchísimo. Si tiras una moneda 10 veces puede salir 0,7 caras; con 100.000, sale casi 0,5.
3. **Axiomàtica (Kolmogorov):** P(A) ≥ 0; P(E) = 1; si los sucesos son incompatibles, P(A₁ ∪ A₂ ∪ …) = P(A₁) + P(A₂) + …

De los axiomas sale: P(∅) = 0; 0 ≤ P(A) ≤ 1; P(Ā) = 1 − P(A); si A ⊆ B, P(A) ≤ P(B).

### Llei additiva (la suma)

```latex
P(A \cup B) = P(A) + P(B) - P(A \cap B)
```

Se resta la intersección porque si no la contarías dos veces. Con tres sucesos: suma las tres, resta las tres intersecciones de dos en dos y suma la triple.

**Ejemplo (Wuolah):** P(leer periódico general G) = 0,4; P(deportivo D) = 0,2; P(ambos) = 0,05.

- G o D: 0,4 + 0,2 − 0,05 = **0,55**.
- Solo G (G y no D): 0,4 − 0,05 = **0,35**.
- Ni G ni D: 1 − 0,55 = **0,45**.

**Truco:** monta una **tabla de doble entrada** (como en el Tema 4) con G/no G en columnas y D/no D en filas, rellena lo que sabes y completa por resta. Casi todos los problemas de dos sucesos salen así.

|  | G | No G | Total |
| --- | --- | --- | --- |
| **D** | 0,05 | 0,15 | 0,20 |
| **No D** | 0,35 | 0,45 | 0,80 |
| **Total** | 0,40 | 0,60 | 1 |

### Probabilitat condicionada y regla del producto

P(A/B) = probabilidad de A **sabiendo que** ya ha pasado B. Es como reducir el mundo solo a B.

```latex
P(A/B) = \frac{P(A \cap B)}{P(B)} \qquad\Rightarrow\qquad P(A \cap B) = P(B)\,P(A/B) = P(A)\,P(B/A)
```

En el denominador va **siempre el suceso que condiciona** (el que ya sabes). Con dos dados: P(suma 7) = 6/36; pero P(suma 7 / el primero es impar) = 3/18 = 1/6.

**Regla de la cadena** (sacar cosas una tras otra):

```latex
P(A \cap B \cap C) = P(A)\,P(B/A)\,P(C/A \cap B)
```

Ejemplo de urna con 6 azules y 4 verdes, **sin reposición**: P(azul y azul) = 6/10 · 5/9 = 1/3. **Con reposición**: 6/10 · 6/10 = 0,36 (la segunda extracción no depende de la primera).

### Teorema de la probabilitat total

Si A puede ocurrir por varias "causas" Cᵢ que forman una partición (no se solapan y cubren todo):

```latex
P(A) = \sum_{i=1}^{n} P(C_i)\,P(A/C_i)
```

En un **árbol**: multiplicas por cada rama hasta A y sumas todas las ramas que acaban en A.

### Teorema de Bayes (ir "hacia atrás")

Ya sabes que ha pasado A; ¿cuál es la probabilidad de que la causa fuera Cᵢ?

```latex
P(C_i/A) = \frac{P(C_i)\,P(A/C_i)}{\sum_j P(C_j)\,P(A/C_j)} = \frac{P(C_i)\,P(A/C_i)}{P(A)}
```

Vocabulario del profe: P(Cᵢ) = probabilidades **a priori** (suman 1); P(A/Cᵢ) = **versemblances** (no tienen por qué sumar 1); P(Cᵢ/A) = probabilidades **a posteriori** (suman 1). Si P(A/Cᵢ) > P(A), la causa Cᵢ gana peso tras ver A; si es menor, lo pierde.

**Ejemplo (Wuolah): 4 plantas fabrican el 40 %, 35 %, 15 % y 10 %, con un 3 %, 2 %, 4 % y 1 % de defectuosos.**

1. Total: P(Def) = 0,4·0,03 + 0,35·0,02 + 0,15·0,04 + 0,1·0,01 = 0,012 + 0,007 + 0,006 + 0,001 = **0,026**.
2. Bayes: si el producto es defectuoso, P(planta A / Def) = 0,012/0,026 = **0,4615**. La A pasa de un 40 % a priori a un 46 % a posteriori, porque tiene más defectos que la media.

### Independencia de sucesos

A y B son independientes si saber uno no cambia la probabilidad del otro: P(A/B) = P(A). Entonces:

```latex
P(A \cap B) = P(A)\,P(B) \qquad (\text{y con más sucesos: } P(A\cap B\cap C) = P(A)P(B)P(C))
```

**No confundas independientes con incompatibles.** Incompatibles: P(A ∩ B) = 0, así que si pasa uno el otro seguro que no → se condicionan totalmente → **no son independientes**. Dos sucesos independientes (con probabilidades > 0) nunca son incompatibles.

Ejemplo de Wuolah: de 500 personas, 225 hombres; 135 hombres y 165 mujeres no usan internet. P(no usa) = 0,6; P(no usa / hombre) = 135/225 = 0,6 = P(no usa / mujer) → uso de internet y sexo son **independientes**.

### Trampas típicas

- "Si sabemos que…" o "de los que…" = condicionada. El denominador es lo que sabes.
- "Al menos uno" → casi siempre más fácil como 1 − P(ninguno).
- Sin reposición, las probabilidades de la segunda extracción cambian.
- Bayes = "me dan el efecto y me preguntan la causa". Primero probabilidad total para el denominador.

## Tema 6. Variables aleatòries

**En una frase:** una variable aleatoria es la versión "de probabilidad" de una variable estadística: en vez de frecuencias observadas tiene probabilidades teóricas, y en vez de media muestral tiene esperanza.

### Qué es

Una variable que toma valores al azar. Antes de observarla no sabes qué valor x tomará, pero sí qué valores puede tomar y con qué probabilidad (su **distribució de probabilitat**). Es el paralelo teórico de la distribución de frecuencias del Tema 2.

| Muestra (Temas 2-3) | Variable aleatoria (Temas 6-7) |
| --- | --- |
| Frecuencia relativa fᵢ | Probabilidad P(x) |
| Frecuencia acumulada Fᵢ | Función de distribución F(x) |
| Media muestral X̄ | Esperanza E(X) = μ |
| Varianza S² | Varianza V(X) = σ² |

- **Discreta:** en un intervalo solo puede tomar un número finito de valores (puntuación de un dado, nº de quejas hoy).
- **Contínua:** puede tomar infinitos valores en un intervalo (duración de una consulta, ingresos anuales).

### Variable discreta

**Funció de quantia** P(x) = Pr(X = x) (en inglés *pmf*): la probabilidad de cada valor. Se cumple P(x) ≥ 0 y ΣP(x) = 1. Se dibuja con barras.

**Funció de distribució** F(x) = Pr(X ≤ x) (*cdf*): se obtiene sumando P de forma acumulada. Su gráfica es una **escalera**. Sirve para sacar cuantiles (mediana: el primer x con F ≥ 0,5).

```latex
\mu = E(X) = \sum x_i P(x_i) \qquad \sigma^2 = V(X) = \sum (x_i - \mu)^2 P(x_i) = \sum x_i^2 P(x_i) - \mu^2
```

**Ejemplo (Wuolah): X = suma de dos dados de 4 caras.**

| x | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P(x) | 1/16 | 2/16 | 3/16 | 4/16 | 3/16 | 2/16 | 1/16 |
| F(x) | 0,0625 | 0,1875 | 0,375 | 0,625 | 0,8125 | 0,9375 | 1 |

- E(X) = 5; V(X) = 2,5; σ = 1,58. Moda = mediana = media = 5 (simétrica).
- P(3 < X ≤ 6) = F(6) − F(3) = 0,8125 − 0,1875 = 0,625.
- P(X < 7 / X > 3) = \[F(6) − F(3)\] / \[1 − F(3)\] = 0,625/0,8125 = 0,769.

Truco con F en discretas: P(X < a) = F(valor anterior a a); P(X ≥ a) = 1 − F(anterior a a).

### Variable continua

**Funció de densitat f(x)** (*pdf*): no da probabilidades directamente; la probabilidad es el **área** bajo la curva. Piensa en un histograma con intervalos cada vez más estrechos: al final se convierte en una curva.

```latex
f(x) \ge 0 \qquad \int_{-\infty}^{+\infty} f(x)\,dx = 1 \qquad P(x_0 \le X \le x_1) = \int_{x_0}^{x_1} f(x)\,dx
```

Consecuencia: **P(X = a) = 0** en una continua, así que ≤ y < dan lo mismo.

**Funció de distribució F(x)** = Pr(X ≤ x): se obtiene integrando f desde el mínimo hasta x. Es continua y nunca baja. Con ella sacas probabilidades sin integrar (P(a < X < b) = F(b) − F(a)) y cuantiles (resuelves F(x) = 0,25, 0,5…).

Propiedades de F: va de 0 (en −∞) a 1 (en +∞), es no decreciente y P(X > a) = 1 − F(a).

```latex
\mu = E(X) = \int x f(x)\,dx \qquad \sigma^2 = \int x^2 f(x)\,dx - \mu^2
```

**Ejemplo (Wuolah): retraso de trenes en horas, f(x) = 2 − 2x en \[0, 1\].**

1. ¿Es densidad? f ≥ 0 en \[0, 1\] y ∫₀¹(2 − 2x)dx = \[2x − x²\]₀¹ = 1. Sí.
2. F(x) = 2x − x² en \[0, 1\] (0 antes, 1 después).
3. P(X ≤ 0,5) = F(0,5) = 0,75 (retraso de media hora como máximo).
4. E(X) = ∫ x(2 − 2x)dx = 1 − 2/3 = 1/3 h = 20 min. V(X) = 1/6 − 1/9 = 0,0556; σ = 0,236 h.
5. Mediana: 2x − x² = 0,5 → x = 1 − √0,5 = 0,293 h. (De las dos soluciones de la ecuación, coge la que cae dentro de \[0, 1\].)

### Transformación lineal Y = a + bX

Igual que en el Tema 3:

```latex
E(a + bX) = a + b\,E(X) \qquad V(a + bX) = b^2 V(X) \qquad \sigma_Y = |b|\,\sigma_X
```

Otras propiedades (Wuolah): E(constante) = constante; V(constante) = 0; E(X + Y) = E(X) + E(Y) siempre; V(X ± Y) = V(X) + V(Y) **solo si son independientes** (ojo: con resta también se suman las varianzas).

Ejemplo: X = suma de los dados (E = 5, V = 2,5). Y = 3X + 2 → E(Y) = 17; V(Y) = 9·2,5 = 22,5.

### Trampas típicas

- En continuas, P(X = a) = 0; en discretas, no.
- Para que una f sea densidad: no negativa e integral total = 1. Si hay una k, sale de imponer que la integral (o la suma) valga 1.
- La varianza nunca puede salir negativa: si te sale, revisa Σx²P − μ².
- Probabilidad condicionada con F: P(A/B) = P(A ∩ B)/P(B), y la intersección se dibuja en la recta para no liarse.

## Tema 7. Models de distribució de probabilitat

**En una frase:** muchas variables aleatorias siguen "patrones" conocidos (binomial, Poisson, uniforme, normal); si reconoces el patrón, ya tienes las fórmulas y las tablas hechas.

Un **model** es una familia de distribuciones que queda definida por unos **paràmetres** (n y p, λ, μ y σ…).

### Resumen de los modelos

| Modelo | Tipo | Cuándo usarlo | Parámetros | Media | Varianza |
| --- | --- | --- | --- | --- | --- |
| Bernoulli | Discreto | Un solo intento: éxito (1) o fracaso (0) | p | p | p(1−p) |
| Binomial | Discreto | Nº de éxitos en n intentos independientes con la misma p | n, p | np | np(1−p) |
| Poisson | Discreto | Nº de sucesos raros en un tiempo/espacio dado | λ | λ | λ |
| Uniforme | Continuo | Cualquier valor entre a y b es igual de probable | a, b | (a+b)/2 | (b−a)²/12 |
| Normal | Continuo | Campana de Gauss simétrica | μ, σ | μ | σ² |

### Bernoulli

Variable dicotómica: 1 = éxito con probabilidad p, 0 = fracaso con q = 1 − p. Ejemplo de diapositivas: el 40 % de las mujeres fuma → X\_D \~ Bernoulli(0,4): media 0,4, varianza 0,24. El 30 % de los hombres → media 0,3, varianza 0,21.

### Binomial

X = número de éxitos en n repeticiones de un Bernoulli. **Condiciones:** repeticiones independientes y p constante. Valores posibles: 0, 1, …, n.

```latex
P(X = x) = \binom{n}{x} p^x (1-p)^{n-x} \qquad \binom{n}{x} = \frac{n!}{x!\,(n-x)!} \qquad x = 0, 1, \dots, n
```

Por qué el número combinatorio: cuenta de cuántas formas pueden repartirse los x éxitos entre los n intentos (sacar 2 caras en 4 tiradas puede ser CCXX, CXCX…: 6 formas).

**Ejemplo (diapositivas):** el 10 % de los clientes está insatisfecho; muestra de 4 → X \~ Binomial(4; 0,10).

| x | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| P(x) | 0,6561 | 0,2916 | 0,0486 | 0,0036 | 0,0001 |

F(2) = P(X ≤ 2) = 0,9963 (como mucho 2 insatisfechos). Media = 0,4; varianza = 0,36; σ = 0,6.

- p = 0,5 → simétrica; p < 0,5 → asimétrica positiva; p > 0,5 → asimétrica negativa.
- **Binomiales simétricas entre sí:** misma n y p complementarias. P(X = x) en B(n; p) = P(X = n − x) en B(n; 1−p). Así las tablas solo necesitan p ≤ 0,5.
- **Aditividad:** si X₁ \~ B(n₁; p) y X₂ \~ B(n₂; p) independientes, X₁ + X₂ \~ B(n₁ + n₂; p).
- **Excel:** DISTR.BINOM.N(x; n; p; 0) da P(X = x); con 1 da F(x) = P(X ≤ x).

### Poisson ("la de los sucesos raros")

Cuenta cuántas veces pasa algo en un área de oportunidad (una hora, una página, un km, un año) en un **procés de Poisson**: la media por área es constante (proceso estable) y los sucesos son aleatorios e independientes (sin memoria). Ejemplos: accidentes mortales al año en una planta, defectos en una carrocería, llamadas cada 15 minutos.

```latex
P(X = x) = e^{-\lambda} \frac{\lambda^x}{x!} \qquad x = 0, 1, 2, \dots \qquad E(X) = V(X) = \lambda
```

- Un solo parámetro, λ = número medio por área (no tiene por qué ser entero). Es discreta aunque pueda tomar infinitos valores; casi toda la probabilidad está en los primeros valores (asimétrica positiva).
- **Fórmula recursiva** (para ir rápido): P(x) = (λ/x)·P(x − 1). Si λ es entero, P(λ) = P(λ − 1) y la distribución es bimodal.
- **Ejemplo:** 4 accidentes graves de media por fin de semana. Con e⁻⁴ = 0,0183: P(0) = 0,0183; P(1) = 0,0733; P(2) = 0,1465; P(3) = 0,1954; P(4) = 0,1954; P(5) = 0,1563.
- **Ejemplo con tablas:** 1,5 erratas por página. P(X > 3) = 1 − F(3) = 1 − 0,93436 = **0,0656**.
- **Cambiar el área:** si el área se multiplica por k, λ también. 2 hipotecas/semana → en un mes (4 semanas) λ = 8. P(ninguna) = e⁻⁸ = 0,0003; P(3 o más) = 1 − F(2) = **0,986**.
- **Aditividad:** la suma de Poisson independientes es Poisson con λ = suma de las λ. Tres fábricas con 2,5 + 1 + 1,5 incidencias/día → λ = 5 → P(exactamente 1) = 5e⁻⁵ = **0,0337**.
- **Excel:** DISTR.POISSON(x; λ; 0) puntual; con 1, acumulada.

**Aproximar una Binomial con una Poisson:** si n es grande y p pequeña (**n ≥ 30 y p ≤ 0,1**), B(n; p) ≈ Poisson(λ = np). Ejemplo: probabilidad de morir en un año a los 60 = 1/1.000; en un grupo de 2.000 → B(2.000; 0,001) ≈ Poisson(2). P(0) = 0,1353; P(1) = 0,2707.

### Uniforme continua U(a, b)

La probabilidad se reparte igual por todo el intervalo: la densidad es una línea horizontal y F una recta que sube a velocidad constante.

```latex
f(x) = \frac{1}{b-a} \;\; (a \le x \le b) \qquad F(x) = \frac{x-a}{b-a} \qquad E(X) = \frac{a+b}{2} \qquad V(X) = \frac{(b-a)^2}{12}
```

Cuantiles: despejas x de F(x) = p → x = a + p(b − a). **Ejemplo (Wuolah):** tiempo de producción U(2, 4) h. P(X < 2,5) = 0,25; P(X > 3,2) = 0,4; media 3 h; varianza 4/12 = 0,333. Con demanda U(50, 90): mediana 70 y decil 7 = 50 + 0,7·40 = 78.

### Normal N(μ; σ)

La campana de Gauss. Va de −∞ a +∞ (la curva nunca toca el eje), es simétrica respecto a μ (media = mediana = moda) y queda totalmente definida por μ y σ. **Ojo con la notación:** el profe escribe N(μ; σ) o N(μ; σ²); mira siempre si te dan desviación o varianza.

**Regla empírica (vale para cualquier normal):**

| Intervalo | Probabilidad |
| --- | --- |
| μ ± 1σ | 68,3 % |
| μ ± 2σ | 95,5 % |
| μ ± 3σ | 99,7 % |

Por eso μ ± 3σ es el **rango práctico** para dibujarla. N(30; σ² = 25), σ = 5: el 68,3 % está entre 25 y 35, el 95,5 % entre 20 y 40.

**Normal estàndard Z \~ N(0; 1):** sus tablas dan Φ(z) = P(Z ≤ z). Lo que necesitas saber usar:

```latex
P(Z > z) = 1 - \Phi(z) \qquad \Phi(-z) = 1 - \Phi(z) \qquad P(-z \le Z \le z) = 2\Phi(z) - 1
```

Ejercicio básico con Φ(2,33) = 0,99: P(Z ≤ 2,33) = 0,99; P(Z > 2,33) = 0,01; P(Z ≤ −2,33) = 0,01; P(|Z| ≤ 2,33) = 0,98.

**Buscar al revés (cuantiles):** buscas la probabilidad dentro de la tabla y lees z. Último decil: Φ(z) = 0,90 → z = 1,28; primer decil → −1,28. Cuartiles: ±0,67 (exactamente 0,6745). Otros útiles: 1,645 (95 %), 1,96 (97,5 %), 2,33 (99 %).

**Excel:** DISTR.NORM.ESTAND.N(z; 1) da Φ(z); INV.NORM.ESTAND(p) da el z que acumula p.

**Trabajar con una normal cualquiera: tipifica siempre.** Todas las normales son iguales si las mides en desviaciones típicas desde la media.

```latex
P(x_0 \le X \le x_1) = P\left(\frac{x_0 - \mu}{\sigma} \le Z \le \frac{x_1 - \mu}{\sigma}\right) = \Phi(z_1) - \Phi(z_0) \qquad\qquad x = \mu + z\sigma
```

- N(5; 2), P(7 ≤ X ≤ 9) = P(1 ≤ Z ≤ 2) = 0,9772 − 0,8413 = **0,1359**.
- x = 10 en N(5; 2) y x = 22 en N(12; 4) acumulan la misma probabilidad: los dos tienen z = 2,5.
- **Cuantiles:** N(100; 20) → mediana 100; Q1 = 100 − 0,6745·20 = 86,5; Q3 = 113,5; D1 = 74,4; D9 = 125,6.
- **Salarios N(1.500; 500) (Wuolah):** P(X > 2.250) = P(Z > 1,5) = 0,0668. Salario mínimo del 70 % que más cobra: P(X > x) = 0,7 → z = −0,52 → x ≈ 1.237 €.

**No separarse de la media más de q** (fundamental para Estadística II): no hace falta conocer μ.

```latex
P(|X - \mu| \le q) = P\left(|Z| \le \frac{q}{\sigma}\right) = 2\Phi\left(\frac{q}{\sigma}\right) - 1
```

σ = 5, q = 10 → 2Φ(2) − 1 = 0,9545. Notas con σ = 1,8: a menos de 3 puntos de la media está el 2Φ(1,67) − 1 ≈ **90,4 %**.

**Transformación lineal de una normal:** sigue siendo normal.

```latex
X \sim N(\mu_X; \sigma_X) \;\Rightarrow\; Y = a + bX \sim N(a + b\mu_X;\; |b|\sigma_X)
```

Ejemplo: unidades diarias N(800; 50); coste = 1.000 + 5X → coste \~ N(5.000; 250). P(coste > 5.500) = P(Z > 2) = **0,0228**.

**Suma de normales independientes** (Wuolah): también es normal, con media la suma de medias y varianza la suma de varianzas (se suman las **varianzas**, no las desviaciones).

### Teorema Central del Límit (TCL)

La idea: **si sumas muchas variables independientes, la suma acaba siendo normal, aunque cada una no lo sea.** Por eso la normal aparece en todas partes.

```latex
X = \sum_{i=1}^{n} X_i \;\xrightarrow{n\uparrow}\; N\left(\sum \mu_i;\; \sqrt{\sum \sigma_i^2}\right) \qquad \text{(idénticas: } N(n\mu;\; \sigma\sqrt{n}))
```

En la práctica (Wuolah): con n > 30 ya se aplica.

**Ejemplo (diapositivas):** incidentes por supermercado \~ Poisson(2); 36 supermercados independientes. Suma: media 72, varianza 72, σ = 8,49. P(total > 80) = P(Z > 0,94) ≈ **0,173**.

**Ejemplo (Wuolah):** consumo diario de agua con media 39 y varianza 400; 60 días → suma N(2.340; √24.000 = 154,9). P(suma < 2.400) = P(Z < 0,39) = 0,652.

### Teorema de Moivre: aproximar la Binomial con la Normal

Caso particular del TCL (una binomial es una suma de Bernoullis). Si n es grande y la binomial no está muy torcida:

```latex
B(n; p) \approx N\left(\mu = np;\; \sigma = \sqrt{np(1-p)}\right) \qquad \text{válida si } np(1-p) \ge 5 \;\; (\text{o, menos estricto: } np \ge 5 \text{ y } n(1-p) \ge 5)
```

- Con p = 0,10: el primer criterio pide n ≥ 56; el segundo, n ≥ 50.
- B(25; 0,30) ≈ N(7,5; 2,29).
- **Overbooking:** el 5 % de los pasajeros no se presenta; se venden 200 billetes para 194 plazas. Hay overbooking si se presentan 195 o más, es decir, si fallan 5 o menos: Y \~ B(200; 0,05), media 10, σ = 3,08. Normal: P(Y ≤ 5) ≈ P(Z ≤ −1,62) ≈ 0,052. Exacta con Excel: 0,062.

### Trampas típicas

- **Reconocer el modelo:** "n intentos, cuántos éxitos" → binomial. "Media de X por unidad de tiempo/espacio" → Poisson. "Igual de probable en \[a, b\]" → uniforme. "Media y desviación, campana" → normal. "Suma de muchos" → TCL.
- En Poisson, si cambia la duración, cambia λ.
- ¿Te dan σ o σ²? En la normal, mira bien la notación.
- En la suma (TCL) se suman las **varianzas** y luego haces la raíz.
- P(Z < −z) = 1 − Φ(z): las tablas solo traen z positivos.

## R-Commander y Excel

**R** es un lenguaje gratuito para análisis estadístico, ampliable con paquetes (CRAN). Se usa desde la consola, RStudio o **R-Commander** (menús, paquete R-UCA en Windows). En R las variables cualitativas se llaman **factors**. La práctica de R-Commander no era evaluable, pero en el test pueden salir salidas de R para interpretar.

Cómo leer las salidas típicas:

- **Resumen numérico (numSummary):** mean, sd, IQR, 0 % (mínimo), 25 % (Q1), 50 % (mediana), 75 % (Q3), 100 % (máximo), n.
- **Histograma:** breaks = límites de los intervalos; counts = nᵢ; mids = marcas de clase; density = densidades.
- **Stem-and-leaf:** mira el *leaf unit* antes de leer ningún número.
- **Tabla cruzada (Table # Counts):** con la opción de porcentajes por filas o columnas te da las condicionadas.
- **Skewness / kurtosis:** asimetría g₁ y curtosis g₂ (comparadas con 0).

**Excel:**

| Para | Función |
| --- | --- |
| Ordenada en el origen a / pendiente b | INTERSECCIO.EIX / PENDENT (o Anàlisi de dades > Regressió) |
| Binomial puntual / acumulada | DISTR.BINOM.N(x; n; p; 0) / (…; 1) |
| Poisson puntual / acumulada | DISTR.POISSON(x; λ; 0) / (…; 1) |
| Φ(z) de la normal estándar | DISTR.NORM.ESTAND.N(z; 1) |
| z que acumula una probabilidad p | INV.NORM.ESTAND(p) |

## Chuleta final

**Las fórmulas que tienes que saber de memoria:**

| Tema | Qué | Fórmula |
| --- | --- | --- |
| T2 | Frecuencias | fᵢ = nᵢ/n; Fᵢ = Nᵢ/n; nᵢ = Nᵢ − Nᵢ₋₁ |
| T2 | Densidad | dᵢ = nᵢ / aᵢ |
| T3 | Media | X̄ = ΣXᵢnᵢ/n = ΣXᵢfᵢ |
| T3 | Mediana / cuantil en intervalos | Lᵢ₋₁ + (F\* − Fᵢ₋₁)/fᵢ · aᵢ |
| T3 | Varianza muestral | S² = (ΣXᵢ²nᵢ − nX̄²)/(n−1) |
| T3 | DQM | ΣXᵢ²fᵢ − X̄²; S² = n/(n−1)·DQM |
| T3 | Txebixov | f(X̄ ± kS) ≥ 1 − 1/k² |
| T3 | CV | S / \|X̄\| |
| T3 | Vallas box-plot | Q1 − 1,5 RIQ; Q3 + 1,5 RIQ |
| T3 | Tipificar | Z = (X − X̄)/S |
| T3 | Pearson asimetría | (X̄ − Me)/S |
| T4 | Esperada si independientes | nᵢ· · n·ⱼ / n |
| T4 | Covarianza | (ΣXᵢYᵢ − nX̄Ȳ)/(n−1) |
| T4 | Correlación | r = Sₓᵧ/(SₓSᵧ) |
| T4 | Recta MQO | b = Sₓᵧ/S²ₓ; a = Ȳ − bX̄ |
| T4 | Bondad | R² = SQE/SQT = r² |
| T5 | Suma | P(A∪B) = P(A) + P(B) − P(A∩B) |
| T5 | Condicionada | P(A/B) = P(A∩B)/P(B) |
| T5 | Total / Bayes | P(A) = ΣP(Cᵢ)P(A/Cᵢ); P(Cᵢ/A) = P(Cᵢ)P(A/Cᵢ)/P(A) |
| T5 | Independencia | P(A∩B) = P(A)P(B) |
| T6 | Esperanza / varianza | μ = ΣxP(x); σ² = Σx²P(x) − μ² (o con integrales) |
| T6-7 | Transformación lineal | E(a+bX) = a + bE(X); V(a+bX) = b²V(X) |
| T7 | Binomial | C(n,x)pˣqⁿ⁻ˣ; μ = np; σ² = npq |
| T7 | Poisson | e⁻λλˣ/x!; μ = σ² = λ |
| T7 | Uniforme | (x−a)/(b−a); μ = (a+b)/2; σ² = (b−a)²/12 |
| T7 | Normal | Z = (X − μ)/σ; x = μ + zσ; P(\|Z\| ≤ z) = 2Φ(z) − 1 |
| T7 | TCL (n idénticas) | ΣXᵢ ≈ N(nμ; σ√n) |
| T7 | Aproximaciones | Bin ≈ Poisson(np) si n ≥ 30 y p ≤ 0,1; Bin ≈ N(np; √npq) si npq ≥ 5 |

**Las 10 trampas que más caen:**

1. Discreta: "menos de 5" es N(4), no N(5).
2. Media de medias: siempre ponderada por el tamaño de cada grupo.
3. Intervalos de distinta anchura: histograma y moda con **densidades**.
4. Varianza con **n − 1** (salvo que pidan DQM).
5. Sumar una constante no cambia varianza ni desviación; sí la media y el CV.
6. r no va en %; R² sí se interpreta en %. R² = r² (no confundirlos, como hace Wuolah).
7. Covarianza 0 no significa independencia; independencia sí implica covarianza 0.
8. Incompatibles ≠ independientes (de hecho, incompatibles implica dependientes).
9. Poisson: si cambia el periodo, cambia λ proporcionalmente.
10. Normal: comprobar si te dan σ o σ²; en sumas (TCL) se suman varianzas.

**Fuentes:** diapositivas del Campus Virtual UB, curso "Estadística I (A3-B1) 2026-27" (Temas 1-7, R i R-Commander, fórmulas de E. Rico) y apuntes de Wuolah "ESTADÍSTICA I" (64 pág.). Los ejemplos con números se han recalculado para comprobarlos.
