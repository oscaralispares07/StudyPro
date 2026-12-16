# Matemàtiques II – Apuntes completos

Dec 16, 2026 · @Oscar

Apuntes de toda la asignatura (Temas 1–4) hechos a partir del material del Campus Virtual del prof. Francisco Robles: diapositivas de los 4 temas, Prácticas 1–6 con soluciones, formulario de integrales y ejercicios de aplicaciones de EDO. Los términos clave se quedan en el idioma original (castellano/catalán) para que te suenen en el examen.

## 0. Cómo funciona la asignatura

La idea de toda la asignatura en una frase: **primero aprendes a elegir lo mejor posible con recursos limitados (Temas 1–2) y luego a sumar cambios y a predecir cómo evolucionan las cosas en el tiempo (Temas 3–4).**

| Tema | De qué va | Herramienta estrella | Práctica |
| --- | --- | --- | --- |
| 1. Optimización con restricciones de igualdad | Maximizar/minimizar gastando *todo* el recurso | Lagrange y λ | P1 (Lagrange) |
| 2. Optimización con restricciones de desigualdad | Maximizar/minimizar *sin* obligación de gastarlo todo | Programación lineal, método gráfico, Solver | P2 (gráfico), P3 (Solver) |
| 3. Integración | Pasar de “marginal” a “total” y calcular áreas | Primitivas, Barrow, excedentes | P4 (primitivas), P5 (aplicaciones) |
| 4. Ecuaciones diferenciales (EDO) | Encontrar una función sabiendo cómo cambia | Separables, lineales, 2º orden | P6 (EDO) |

### Evaluación continua

- **NS (Nota de Seguimiento)** = 2 parciales: el 1º de los Temas 1–2 (50 % de NS) y el 2º de los Temas 3–4 (50 % de NS).
- **NEF** = nota del Examen Final de la convocatoria ordinaria.
- Si NEF ≥ 3: la nota final es el máximo entre la media y el final. Si NEF < 3: suspendes con QF = NEF.
- Apruebas con QF ≥ 5.

```latex
QF = \max\left\{ \frac{NEF + NS}{2},\; NEF \right\} \quad \text{(si } NEF \ge 3\text{)}
```

Traducción: el final **nunca te baja** la nota si te sale mejor que la media, pero necesitas al menos un 3 en el final para que cuente la evaluación continua. Ejemplo: NS = 6 y NEF = 4 → media 5 → QF = 5 (aprobado). Con NS = 6 y NEF = 2,8 → QF = 2,8 (suspenso).

## Tema 1 · Optimización con restricciones de igualdad

**La idea:** quieres el mejor resultado posible (máximo beneficio, mínimo coste…) pero estás **obligado a gastar exactamente** un recurso. Es como hacer la compra con 50 € que tienes que gastar sí o sí: no eliges lo que más te gusta del súper, eliges lo mejor *que cabe justo en 50 €*.

Tres tipos de optimización en economía:

1. **Optimización libre** (sin restricciones) → Mates I.
2. **Restricciones de igualdad** (hay que usar todos los recursos) → este tema.
3. **Restricciones de desigualdad** (no hace falta usarlos todos) → Tema 2.

**Ejemplo que lo explica todo:** f(x, y) = −x² − y² + 10 tiene su máximo libre en (0, 0) con f = 10. Si obligas a que x + y = 4, el nuevo óptimo es (2, 2) con f = 2. Poner una restricción **cambia el óptimo y casi siempre lo empeora** (o lo deja igual, nunca lo mejora).

### 1.1 Planteamiento formal

```latex
\text{Opt } z = f(x_1,\dots,x_n) \quad \text{s.a.} \quad g_1(\vec x)=b_1,\; \dots,\; g_m(\vec x)=b_m, \qquad m<n
```

| Término | Qué es en cristiano |
| --- | --- |
| Función objetivo f | Lo que quieres maximizar o minimizar |
| Variables instrumentales o de decisión | Las n cosas que tú eliges (x₁,…,xₙ) |
| Funciones de restricción gᵢ | Cómo se gastan los recursos |
| Constantes de restricción bᵢ | Cuánto recurso hay |
| Conjunto factible B | Todos los puntos que cumplen las restricciones |
| Óptimo | El punto factible que da el mejor valor |
| Valor óptimo | El número f en ese óptimo |

Ojo: **m < n** (menos restricciones que variables). Si no, no quedaría nada que elegir.

Ejemplo: min x² + 4y² s.a. x + y = 5 → óptimo (4, 1), valor óptimo 20.

### 1.2 Método directo (y gráfico)

Consiste en **despejar y sustituir**: aíslas m variables con las restricciones, las metes en f y te queda un problema libre de n − m variables (el de Mates I: derivar, igualar a 0, mirar la segunda derivada/hessiana).

1. Resuelve el sistema de restricciones y aísla m variables.
2. Sustitúyelas en f.
3. Resuelve la optimización libre resultante.

Va genial si las restricciones son **lineales** (fáciles de despejar). Ejemplo: max xy s.a. x + y = 4 → y = 4 − x → f(x) = 4x − x² → f′ = 4 − 2x = 0 → x = 2, y = 2; f″ = −2 < 0 → máximo, f = 4.

**Método gráfico** (2 variables): el óptimo está donde la curva de la restricción g(x, y) = b es **tangente** a una curva de nivel de f. Imagina las curvas de nivel como las líneas de un mapa de montaña y la restricción como un camino: el punto más alto del camino es donde el camino "roza" una línea de nivel sin cruzarla.

### 1.3 Método de los multiplicadores de Lagrange

Ventajas sobre el directo: funciona con muchas variables y restricciones (aunque no se puedan despejar) y te regala los **λ**, que tienen significado económico.

**Función de Lagrange (lagrangiana):** la función objetivo menos λ por cada restricción puesta en forma "= 0".

```latex
L(\vec x, \vec\lambda) = f(\vec x) - \lambda_1\,(g_1(\vec x)-b_1) - \dots - \lambda_m\,(g_m(\vec x)-b_m)
```

Propiedad clave: en cualquier punto factible, gᵢ − bᵢ = 0, así que **L = f**. Por eso optimizar L equivale a optimizar f con las restricciones.

Intuición geométrica: en el óptimo, el gradiente de f es **proporcional** al gradiente de la restricción: ∇f = λ·∇g. En max xy s.a. x + y = 4: ∇f(2,2) = (2, 2) y ∇g = (1, 1), así que λ = 2.

#### Paso 1 · Condición necesaria (puntos críticos)

Derivas L respecto a **todo** (cada x y cada λ) e igualas a cero: ∇L = 0. Las derivadas respecto a λ te devuelven las restricciones.

```latex
\frac{\partial L}{\partial x}=f_x-\lambda g_x=0,\qquad \frac{\partial L}{\partial y}=f_y-\lambda g_y=0,\qquad \frac{\partial L}{\partial \lambda}=-(g(x,y)-b)=0
```

Los puntos que salen se llaman **puntos críticos (o estacionarios)**. Es condición *necesaria pero no suficiente*: pueden ser máximo, mínimo o **punto de silla**.

Truco: casi siempre conviene despejar λ en las dos primeras ecuaciones e igualar (λ = f\_x/g\_x = f\_y/g\_y). Así sale una relación entre x e y que metes en la restricción.

#### Paso 2 · Condición suficiente (¿máximo o mínimo?)

Calcula la **hessiana restringida** = la hessiana de L **solo respecto a las x** (no respecto a λ), evaluada en el punto crítico:

```latex
H_{\vec x}L=\begin{pmatrix} L_{x_1x_1} & \cdots & L_{x_1x_n}\\ \vdots & \ddots & \vdots \\ L_{x_nx_1} & \cdots & L_{x_nx_n}\end{pmatrix}
```

1. Si H es **definida negativa** → **máximo** condicionado. Si es **definida positiva** → **mínimo**. Ya está, no hace falta más.
2. Si es semidefinida o **indefinida**, restringe la forma cuadrática a los **desplazamientos factibles** v, que cumplen ∇gᵢ(x₀)·v = 0, y estudia el signo de v·H·vᵀ:
   - definida positiva → mínimo;
   - definida negativa → máximo;
   - indefinida → punto de silla.

La idea de los desplazamientos factibles: solo te importa cómo se curva f **moviéndote por el camino** de la restricción, no en todas direcciones.

#### Ejemplo resuelto completo: max xy s.a. x + y = 4

1. L = xy − λ(x + y − 4).
2. L\_x = y − λ = 0; L\_y = x − λ = 0; L\_λ = −(x + y − 4) = 0 → x = y = λ → 2λ = 4 → **x = y = 2, λ = 2**.
3. H = \[\[0, 1\], \[1, 0\]\] → determinante −1 < 0 → **indefinida**, hay que restringir.
4. ∇g = (1, 1) → v₁ + v₂ = 0 → v = (h, −h).
5. v·H·vᵀ = 2·v₁·v₂ = 2·h·(−h) = **−2h² < 0** → definida negativa → **máximo**, f(2, 2) = 4.

Esto mismo es lo que las soluciones de la Pràctica 1 llaman "desenvolupament llarg de la condició suficient" (por ejemplo, llegar a −4(Δx)² < 0 → màxim condicionat).

Recordatorio de Mates I para 2×2: H definida positiva si H₁₁ > 0 y det H > 0; definida negativa si H₁₁ < 0 y det H > 0; indefinida si det H < 0.

### 1.4 Interpretación económica de λ

Esto **cae seguro**. En el óptimo se cumple:

```latex
\frac{\partial f^*}{\partial b_i}=\lambda_i \qquad\Longrightarrow\qquad \Delta f^* \approx \lambda_i\cdot \Delta b_i
```

**λ es el "precio sombra" del recurso:** cuánto mejora (o empeora) el valor óptimo si te dan una unidad más de ese recurso. Es lo **máximo que pagarías** por esa unidad extra.

Analogía: si λ = 20 en tu restricción de horas, una hora más de trabajo te da unos 20 € más de beneficio. Si alguien te vende esa hora a 12 €, compras; si te la vende a 25 €, no.

Ejemplo con el de arriba: λ = 2. Si x + y = 4,1 (Δb = 0,1) → Δf ≈ 2·0,1 = 0,2 → f\* ≈ 4,2 (el valor exacto es 2,05² = 4,2025: la aproximación es muy buena para cambios pequeños).

#### Patrones de ejercicio (Pràctica 1)

| Pregunta típica | Cómo se resuelve | Ejemplo |
| --- | --- | --- |
| ¿Cuánto varía el valor óptimo si b cambia? | Δf ≈ λ·Δb | λ = 2, b: 90 → 89,5 → Δf ≈ −1 |
| ¿Cuánto debe subir b para que f suba X? | Δb = X/λ | Subir f 0,3 con λ = 2 → Δb = 0,15 |
| Nuevo valor óptimo | f\* nuevo = f\* + λ·Δb | 135.000 + 4·1 = 135.004 |
| ¿Compro una unidad de input a precio p? (max beneficio/ingreso) | Sí si λ > p | λ₁ = 20 > 12 → sí; λ₂ = 10 < 12 → no |
| Máximo dispuesto a pagar | λ (en valor absoluto) | λ = 4 → como mucho 4 u.m. |
| Función de **costes** (mínimo) con λ < 0 | Subir b **baja** el coste | λ |

Dudas típicas:

- **¿Por qué λ sale negativo?** Porque más recurso empeora (o, en costes, abarata) f. Con la convención L = f − λ(g − b), el signo de λ ya te dice la dirección.
- **¿Vale para cambios grandes?** No: es una aproximación lineal, solo fiable para cambios pequeños.
- **Con varias restricciones**, cada λᵢ habla solo de su bᵢ.

## Tema 2 · Optimización con restricciones de desigualdad

**La idea:** igual que el Tema 1, pero ahora los recursos son un **tope**, no una obligación (≤ o ≥). Es la compra con *como mucho* 50 €: puedes sobrar dinero. Esto se parece mucho más a una empresa real.

Si en el óptimo un recurso se gasta entero, esa restricción está **saturada** (se comporta como una igualdad). Si sobra, tiene **holgura** (excedente).

### 2.1 Planteamiento y conceptos

Forma canónica: **max con ≤** o **min con ≥**, normalmente con x, y ≥ 0.

- **Programación lineal (PL):** función objetivo y todas las restricciones lineales (rectas/planos).
- **Programación no lineal (PNL):** al menos una función no lineal (x², xy, …).

Conjunto factible, variables de decisión, funciones y constantes de restricción: igual que en el Tema 1.

Un programa factible puede tener:

- **Óptimo finito (acotado):** existe un punto que da el mejor valor.
- **Óptimo infinito (no acotado):** la función puede crecer (o bajar) sin límite; no hay valor óptimo.
- Si el conjunto factible está **vacío**, no hay solución.

#### Cómo plantear un problema (lo más importante del examen)

1. **Variables:** "x = unidades de A, y = unidades de B" (escríbelo siempre).
2. **Función objetivo:** beneficio unitario × cantidad (o coste, ingreso…). Si te dan precio y costes, beneficio = precio − costes variables.
3. **Restricciones:** una por recurso: (uso por unidad de A)·x + (uso por unidad de B)·y ≤ disponible. Cuidado con unidades (horas vs minutos, kg vs toneladas).
4. **No negatividad:** x, y ≥ 0.

Ejemplo de la teoría: A requiere 3 h de preparación y 3 h de acabado; B, 5 h y 3 h; hay 150 h y 120 h; beneficio 3 € y 4 €:

```latex
\max B = 3x+4y \quad \text{s.a.}\quad 3x+5y\le 150,\quad 3x+3y\le 120,\quad x,y\ge 0
```

Con demanda y costes no lineales pasa a PNL: si p\_A = 103 − 0,5x, p\_B = 107 − 0,5y y C = 3x + 5y + 377, entonces B = x·p\_A + y·p\_B − C = 100x + 102y − 0,5x² − 0,5y² − 377.

### 2.2 Teorema fundamental de la PL

**Si un programa lineal tiene solución finita, hay un óptimo en un vértice del conjunto factible.** Si dos vértices son óptimos, todo el segmento (arista) entre ellos también: **solución múltiple**.

Propiedades que te pueden preguntar:

- El conjunto factible de una PL es siempre un **poliedro convexo** (puede no estar acotado).
- Los óptimos de una PL son siempre **absolutos (globales)**.
- Conjunto **compacto** (cerrado y acotado) → por **Weierstrass** existe óptimo seguro.
- No acotado → no puedes asegurar óptimo; hay que dibujar curvas de nivel.
- Solución múltiple ⇔ la pendiente de la función objetivo coincide con la de una restricción.

En PNL todo esto **no vale**: el óptimo puede estar en el interior o en cualquier punto de la frontera, y puede haber óptimos solo relativos.

### 2.3 Método gráfico (2 variables)

1. Dibuja cada restricción como recta (pon "=" y saca los cortes con los ejes) y sombrea el lado que cumple la desigualdad (prueba con el (0, 0)).
2. Calcula los **vértices** (cortes entre rectas).
3. Dibuja curvas de nivel de f (rectas paralelas 3x + 4y = k).
4. Max → la curva de nivel con k más grande que aún toca la región; min → la de k más pequeño.

Atajo si la región está acotada: **evalúa f en todos los vértices** y quédate con el mejor.

Ejemplo resuelto (el de arriba):

| Vértice | Cómo sale | B = 3x + 4y |
| --- | --- | --- |
| (0, 0) | origen | 0 |
| (0, 30) | 5y = 150 | 120 |
| (40, 0) | 3x = 120 | 120 |
| (25, 15) | restando las dos rectas: 2y = 30 | **135** ← máximo |

Solución: 25 unidades de A y 15 de B, beneficio 135 €. Ambas restricciones saturadas.

En **PNL** el método es el mismo, pero las curvas de nivel pueden ser circunferencias: f = (x − 2)² + (y − 5)² mide la **distancia al cuadrado** al punto (2, 5). El mínimo es el punto de la región **más cercano** a (2, 5) y el máximo el **más lejano**. Si (2, 5) está dentro de la región, el mínimo es ese mismo punto con valor 0.

### 2.4 Análisis de sensibilidad con Solver

Para más de 2 variables se usa el **método Símplex** (Dantzig, 1947), en la práctica con el Solver de Excel. Al examen le importa **plantear e interpretar las tablas**, no hacer el Símplex.

#### Tabla 1 · Celdas variables (coeficientes de la función objetivo)

| Columna | Qué significa |
| --- | --- |
| Valor final | El óptimo (cuánto producir de cada cosa) |
| Coste reducido (gradiente reducido) | Para una variable que vale 0: cuánto empeora el valor óptimo si la obligas a valer 1. Si la variable es > 0, vale 0 |
| Coeficiente objetivo | El c actual (beneficio unitario) |
| Permisible aumentar / reducir | Cuánto puede cambiar ese c **sin que cambie el punto óptimo** |

Regla: si el nuevo c está en \[c − reducir, c + aumentar\] → **mismo punto óptimo**, recalculas f con el nuevo c. Si se sale → no se puede decir nada con esa tabla.

#### Tabla 2 · Restricciones (constantes b)

| Columna | Qué significa |
| --- | --- |
| Valor final | Cuánto recurso se usa. Si = disponible → saturada; si no, sobra |
| Precio sombra | El λ del Tema 1: cuánto cambia el valor óptimo por cada unidad más de recurso. Recurso que sobra → precio sombra 0 |
| Permisible aumentar / reducir | Cuánto puede cambiar b **sin que cambie el precio sombra** (estructura de la solución) |

Regla: si el nuevo b está en el rango → Δf = precio sombra × Δb. El punto óptimo **sí cambia**, pero el valor se calcula con λ.

#### Ejemplo de la teoría

max 25x + 30y s.a. 6x + 10y ≤ 600, 9x + 3y ≤ 720 → óptimo (75, 15), valor 2.325.

- c₁ = 25 con rango \[18, 90\]. Si c₁ = 20 → sigue (75, 15) → f = 20·75 + 30·15 = 1.950. Si c₁ = 15 → fuera del rango → no se puede decir nada.
- b₁ = 600 con rango \[480, 2.400\] y λ₁ = 2,708. Si b₁ = 1.200 (+600) → Δf = 2,708·600 = 1.624,8 → nuevo valor 3.949,8. Si b₁ = 300 → fuera del rango.

#### Ejemplo de examen tipo (Pràctica 3, Gutchi)

Solver da: bolsos 0, carteras 36, mochilas 2; precios sombra piel 1 (aumentar 18 / reducir 2), costura 21 (aumentar 2 / reducir 12), acabado 0 (usa 20 de 45 h).

1. Beneficio óptimo: 22·36 + 45·2 = **882 €**.
2. Piel 45 m (+3, dentro del aumento 18) → 882 + 1·3 = **885 €**.
3. Piel −1 m (dentro del reducir 2) → **881 €**.
4. ¿Pagar 15 €/h extra de costura? Su precio sombra es 21 > 15 → **sí**, ganas unos 6 € por hora (válido para hasta 2 h extra).
5. Acabado tiene precio sombra 0: sobran 25 h, así que una hora más no vale nada.

### 2.5 Modelos económicos de PL

**Modelo de producción:** maximizar beneficio (o minimizar coste) con recursos limitados. Ejemplo: P y Q con hierro, madera y plástico, costes fijos 100.000 u.m.:

```latex
\max B=22x+18y-100000\quad\text{s.a.}\quad 3x+6y\le 54000,\; 6x+4y\le 48000,\; 5x+5y\le 50000,\; x,y\ge0
```

Solución: 4.000 de P y 6.000 de Q, beneficio 96.000 u.m. (las toneladas se pasan a kg: 54 t = 54.000 kg). Sensibilidad: si el beneficio de P sube 4 (26 ∈ \[18, 27\]) → 112.000; si el plástico sube 2 t (52.000 ∈ \[40.000, 52.500\], λ₃ = 2) → 96.000 + 2·2.000 = 100.000.

**Modelo de transporte:** minimizar el coste de enviar desde almacenes (con oferta máxima, ≤) a clientes (con demanda mínima, ≥). Variables x\_ij = unidades del origen i al destino j.

```latex
\min z=\sum_{i,j} c_{ij}\,x_{ij}\quad\text{s.a.}\quad \sum_j x_{ij}\le \text{oferta}_i,\qquad \sum_i x_{ij}\ge \text{demanda}_j,\qquad x_{ij}\ge0
```

Ejemplo (almacenes M, N → minoristas A, B, C): óptimo (x\_MA, x\_MB, x\_MC, x\_NA, x\_NB, x\_NC) = (50, 250, 200, 150, 0, 0) con coste 2.300 u.m.

Ejemplo Pràctica 3 (MG Auto): coste mínimo 80·1.000 + 100·1.300 + 68·1.400 = **305.200 $**. Si LA→Denver sube 10 $ (dentro del aumento de 20) → misma solución, coste +10·1.000 = 315.200 $. Si la demanda de Denver sube 50 (precio sombra 100, rango +200) → coste +5.000 $.

Dudas típicas:

- **En un min, el precio sombra de una demanda es positivo:** más demanda = más coste. En un max, el de un recurso es lo que ganas.
- **"Precio sombra" = "multiplicador" = λ.** Es lo máximo que pagarías por una unidad extra de recurso.
- **Coeficientes de f → cambian el valor, no el punto. Constantes b → cambian el punto y el valor, pero no el precio sombra** (dentro de los rangos).

## Tema 3 · Integración

**La idea:** integrar es **derivar al revés**. Si la derivada te dice "a qué velocidad cambia algo", la integral te devuelve "cuánto se ha acumulado". Analogía: el velocímetro te da la velocidad (derivada); el cuentakilómetros suma todo lo recorrido (integral).

- **Integral indefinida** = buscar la función que, al derivarla, da la que tienes (antiderivar). Resultado: una función + C.
- **Integral definida** = sumar/calcular un área entre a y b. Resultado: un número.

### 3.1 Integral indefinida

F es **primitiva** de f si F′(x) = f(x). Si f es continua en \[a, b\], es integrable.

```latex
\int f(x)\,dx = F(x)+C
```

¿Por qué + C? Porque la derivada de una constante es 0: x² + 5 y x² − 3 tienen la misma derivada 2x. Todas las primitivas se diferencian en una constante (la **constante de integración**).

Propiedades (linealidad):

- ∫(f ± g) dx = ∫f dx ± ∫g dx
- ∫k·f dx = k·∫f dx (las constantes salen fuera)
- Ejemplo: ∫(3x + 5) dx = 3x²/2 + 5x + C; ∫(2eˣ + x) dx = 2eˣ + x²/2 + C.

### 3.2 Tabla de integrales inmediatas (formulario del curso)

La columna de la derecha es la misma regla pero con una función dentro (**inmediatas generalizadas**): sirve si al lado está **su derivada** f′(x). Es la regla de la cadena al revés.

| # | Inmediata | Generalizada (con f′ al lado) |
| --- | --- | --- |
| 0 | ∫k dx = kx + C | — |
| 1 | ∫xᵏ dx = xᵏ⁺¹/(k+1) + C, k ≠ −1 | ∫fᵏ·f′ dx = fᵏ⁺¹/(k+1) + C |
| 2 | ∫1/x dx = ln\|x\| + C | ∫f′/f dx = ln\|f\| + C |
| 3 | ∫eˣ dx = eˣ + C | ∫e^f·f′ dx = e^f + C |
| 4 | ∫aˣ dx = aˣ/ln a + C | ∫a^f·f′ dx = a^f/ln a + C |
| 5 | ∫cos x dx = sin x + C | ∫cos(f)·f′ dx = sin(f) + C |
| 6 | ∫sin x dx = −cos x + C | ∫sin(f)·f′ dx = −cos(f) + C |
| 7 | ∫1/cos²x dx = tan x + C | ∫f′/cos²(f) dx = tan(f) + C |
| 8 | ∫1/(a² + x²) dx = (1/a)·arctan(x/a) + C | ∫f′/(a² + f²) dx = (1/a)·arctan(f/a) + C |

**Truco para las generalizadas: "falta un número".** Si tienes ∫x³/(1 + x⁴) dx, la derivada de 1 + x⁴ es 4x³. Te falta un 4: multiplica y divide → (1/4)∫4x³/(1 + x⁴) dx = (1/4)·ln(1 + x⁴) + C. Solo puedes "inventar" **constantes**, nunca x.

Más ejemplos: ∫x·e^(−x²) dx = −(1/2)e^(−x²) + C; ∫sin³x·cos x dx = sin⁴x/4 + C; ∫2x(x² + 1)³ dx = (x² + 1)⁴/4 + C.

### 3.3 Métodos de integración

#### Integrales racionales P(x)/Q(x)

Si el grado de arriba es **≥** que el de abajo, primero **divide** polinomios:

```latex
\frac{P(x)}{Q(x)} = C(x)+\frac{R(x)}{Q(x)}\quad\Longrightarrow\quad \int\frac{P}{Q}\,dx=\int C(x)\,dx+\int\frac{R(x)}{Q(x)}\,dx
```

Ejemplo: x³/(x + 1) = x² − x + 1 − 1/(x + 1) → ∫ = x³/3 − x²/2 + x − ln|x + 1| + C.

#### Integración por partes

Sale de la derivada de un producto. Úsala cuando tienes **un producto de dos funciones de distinto tipo**.

```latex
\int u\,dv = u\cdot v-\int v\,du
```

Cómo elegir u (la que derivas) y dv (la que integras):

| Tipo de integral | u | dv |
| --- | --- | --- |
| Polinomio · eᵃˣ | P(x) | eᵃˣ dx |
| Polinomio · sin o cos | P(x) | sin(ax+b) dx o cos(ax+b) dx |
| Polinomio · ln x | ln x | P(x) dx |
| eˣ · sin o cos | da igual | da igual (partes **dos veces** y despejas la integral) |

Regla mental: u = lo que **se simplifica al derivar** (polinomios bajan de grado, ln x se vuelve 1/x).

Ejemplo: ∫x·eˣ dx → u = x, dv = eˣ dx → du = dx, v = eˣ → x·eˣ − ∫eˣ dx = **eˣ(x − 1) + C**. Si el polinomio es de grado 2, aplicas partes dos veces.

#### Cambio de variable (sustitución)

Sustituyes un trozo "molesto" por t para que la integral quede más fácil.

1. Elige t = (trozo de x), por ejemplo t = eˣ o t = x − 4.
2. Calcula dx en función de dt (deriva: dt = t′(x) dx).
3. Sustituye todo: no puede quedar **ninguna x**.
4. Integra en t.
5. **Deshaz el cambio** (vuelve a x). Error típico: olvidarlo.

Ejemplo: ∫eˣ/(1 + eˣ) dx con t = eˣ → dt = eˣ dx → ∫dt/(1 + t) = ln(1 + t) = **ln(1 + eˣ) + C**.

### 3.4 Integral definida

Idea: partes el área en rectángulos cada vez más finos; si la suma superior y la inferior tienden al mismo número, eso es la integral definida (de Cauchy).

- Si f ≥ 0 → la integral = el **área** bajo la curva.
- Si f ≤ 0 → la integral da **menos** el área (sale negativa).
- Si cambia de signo → hay que partir por los cortes con el eje.

**Teorema fundamental del cálculo:** la función integral F(x) = ∫ₐˣ f(t) dt es continua y, si f es continua, F′(x) = f(x). Es decir, integrar y derivar son operaciones inversas.

**Regla de Barrow** (la que usas para calcular):

```latex
\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b)-F(a)
```

Propiedades: ∫ₐᵃ f = 0; cambiar el orden de los límites cambia el signo; puedes partir la integral en un punto c intermedio y sumar los trozos; las constantes salen fuera; si f ≥ 0, la integral es ≥ 0. En la definida **no** se pone + C (se cancela).

### 3.5 Cálculo de áreas

**Tipo I · área entre f, el eje X y x = a, x = b:**

1. Busca dónde f(x) = 0 dentro de \[a, b\].
2. Integra cada trozo por separado.
3. Suma los **valores absolutos** (el área nunca es negativa).

Ejemplo (Pr. 5): y = 3x² − 3 entre x = −2 y x = 2. Cortes en x = ±1. Con F = x³ − 3x: trozo \[−2, −1\] = 4; trozo \[−1, 1\] = −4 → 4; trozo \[1, 2\] = 4. **Área = 12 u²** (si integras de golpe de −2 a 2 sale 4, que está mal).

**Tipo II · área entre dos funciones f y g:**

1. Iguala f(x) = g(x) para encontrar los cortes.
2. Integra (la de arriba − la de abajo) entre cortes consecutivos.

Ejemplo (Pr. 5): y = 2x + 5 e y = x² + 2. Cortes: x² − 2x − 3 = 0 → x = −1 y x = 3. Arriba está la recta: ∫₋₁³ (−x² + 2x + 3) dx = 9 − (−5/3) = **32/3 u²**.

### 3.6 Aplicaciones económicas

#### 1. De marginal a total (costes, ingresos, beneficios)

Marginal = derivada del total. Para volver al total, **integras el marginal** y usas un dato para encontrar C.

```latex
CT(q)=\int CMg(q)\,dq,\qquad I(q)=\int IMg(q)\,dq,\qquad B(q)=I(q)-CT(q)=\int BMg(q)\,dq
```

Ojo: al derivar, los **costes fijos desaparecen** (son constantes), por eso hay que recuperarlos con el dato CT(0) = CF. La C de integración **no siempre es igual al CF**: depende de la primitiva.

Ejemplo de la teoría: CMg = e^(0,2q) y CT(0) = 110. Primitiva: CT = (1/0,2)e^(0,2q) + C = 5e^(0,2q) + C. CT(0) = 5 + C = 110 → C = 105. **CT(q) = (1/0,2)·e^(0,2q) + 105** (respuesta A). Fíjate: C = 105, no 110.

#### 2. Excedente del consumidor y del productor

- **Excedente del consumidor (EC):** lo que los consumidores estaban dispuestos a pagar menos lo que pagan. Área **entre la demanda y el precio** de equilibrio.
- **Excedente del productor (EP):** lo que reciben menos el mínimo al que estaban dispuestos a vender. Área **entre el precio y la oferta**.

```latex
EC=\int_0^{q_e}\big(D(q)-p_e\big)\,dq,\qquad EP=\int_0^{q_e}\big(p_e-S(q)\big)\,dq
```

Pasos: (1) iguala D(q) = S(q) para sacar q\_e; (2) p\_e = D(q\_e); (3) integra.

Ejemplo de la teoría: D = 9 − q/10, S = q/10 + 7 → q\_e = 10, p\_e = 8. EP = ∫₀¹⁰ (1 − q/10) dq = 10 − 5 = **5** (respuesta D).

Ejemplo Pr. 5: D = 100 − q², S = 52 + 2q → q² + 2q − 48 = 0 → q\_e = 6, p\_e = 64. EC = ∫₀⁶ (36 − q²) dq = 216 − 72 = **144**. EP = ∫₀⁶ (12 − 2q) dq = 72 − 36 = **36**.

#### 3. Acumulación a lo largo del tiempo

Si te dan una **tasa** (por año, por semana…), lo acumulado entre t₁ y t₂ es ∫ de t₁ a t₂ de la tasa.

- Mantenimiento C(t) = 20t + 100: ¿cuándo se acumulan 750 €? ∫₀ᵀ (20t + 100) dt = 10T² + 100T = 750 → T² + 10T − 75 = 0 → **T = 5 años** (respuesta C).
- Ingresos I′(t) = 9√t entre t = 4 y t = 8: \[6t^(3/2)\]₄⁸ = 6·(22,63 − 8) ≈ **87,76 u.m.**
- Ventas v′(t) = −20t² + 400t: en 3 semanas, ∫₀³ = −180 + 1.800 = **1.620 unidades**.
- "¿En cuántos años se agotan las reservas?" → iguala ∫₀ᵀ (consumo) dt a las reservas y despeja T (con exponenciales, usa ln).

Dudas típicas:

- **¿Pongo + C?** En la indefinida, siempre. En la definida, nunca.
- **¿Por qué mi área sale negativa o pequeña?** Porque no partiste en los cortes con el eje.
- **¿El dato "cuando no se produce el coste es 46"?** Es CT(0) = 46: sirve para sacar C.

## Tema 4 · Ecuaciones diferenciales

**La idea:** normalmente conoces una función y calculas su derivada. Aquí es al revés: te dicen **cómo cambia** algo (su derivada) y tienes que averiguar **la función**. Analogía: sabes que tus ahorros crecen un 5 % al año y quieres la fórmula de cuánto tendrás en cada momento.

### 4.1 Concepto y tipos de solución

Una **ecuación diferencial** relaciona x, una función y(x) y sus derivadas: F(x, y, y′, y″, …) = 0.

- **EDO (ordinaria):** una sola variable x. Es lo que estudiamos.
- **EDP (en derivadas parciales):** varias variables.
- **Orden:** la derivada más alta que aparece.
- **Grado:** el exponente de esa derivada más alta.
- Ejemplo: (y″)³ + 2x(y′)⁴ − xy = 0 → orden 2, grado 3.

Tipos de solución:

- **General:** todas las soluciones, con tantas constantes (C₁, C₂…) como el orden.
- **Particular:** una concreta, obtenida con **condiciones iniciales** (tantas como el orden), por ejemplo y(0) = 1.
- **Singular:** no sale de la general (casi no se usa).

**Comprobar una solución** = derivarla y sustituir. Ejemplo: xy′ = 2y. Si y = Cx², y′ = 2Cx → x·2Cx = 2Cx² ✓. Particular por (1, 2): 2 = C·1² → **y = 2x²**.

### 4.2 EDO de variables separables

Forma: y′ = f(x)·g(y). Método: **todo lo que tiene y con dy a un lado, todo lo que tiene x con dx al otro**, e integras.

```latex
\frac{dy}{dx}=f(x)\,g(y)\;\Longrightarrow\;\int\frac{dy}{g(y)}=\int f(x)\,dx
```

Recuerda: y′ = dy/dx, y puedes "pasar" el dx multiplicando.

Ejemplo: y′ + 3xy = 0 → dy/y = −3x dx → ln y = −3x²/2 + C → **y = K·e^(−3x²/2)** (K = e^C).

Ejemplo tipo test: 2x²y dy = x⁵(1 + y²) dx → 2y/(1 + y²) dy = x³ dx → ln(1 + y²) = x⁴/4 + C, que es lo mismo que (1/2)ln(y² + 1) = x⁴/8 + C (respuesta A).

Ojo: después de integrar, la constante puede "cambiar de forma" (C, 2C, e^C = K). Es normal.

### 4.3 EDO lineales de primer orden

Forma: **y′ + f(x)·y = g(x)**. Primero ponla siempre en esta forma (divide si delante de y′ hay algo) para identificar f y g.

- Si g(x) = 0 (homogénea) → es separable.
- Si g = k·f (proporcionales) → también es separable.

**Método del curso: cambio y = u·v.**

1. Resuelve **u′ + f(x)·u = 0** (separable). Toma una u sin constante.
2. Resuelve **u·v′ = g(x)** → v′ = g/u → v = ∫(g/u) dx + C.
3. Solución: **y = u·v**.

Fórmula directa equivalente:

```latex
y=e^{-\int f(x)dx}\left(\int g(x)\,e^{\int f(x)dx}\,dx+C\right)
```

**Caso con coeficientes constantes** (el más usado en economía): y′ + A·y = B →

```latex
y(t)=\frac{B}{A}+C\,e^{-At}
```

Apréndete esta: B/A es el **equilibrio** y el término C·e^(−At) es cómo te acercas (si A > 0) o te alejas (si A < 0).

Ejemplo de la teoría: y′ − y/x = x·cos x. Paso 1: u′ = u/x → u = x. Paso 2: x·v′ = x cos x → v = sin x + C. **y = x(sin x + C)**.

Ejemplo test: y′ + 3y/x = 1/x. u′ = −3u/x → u = x⁻³; x⁻³·v′ = 1/x → v′ = x² → v = x³/3 + C → **y = 1/3 + C/x³** (respuesta A).

Ejemplo test: y′ + 2xy = x con y(0) = 1. Como g = (1/2)·f, es separable: y = 1/2 + C·e^(−x²); y(0) = 1 → C = 1/2 → **y = (1/2)e^(−x²) + 1/2**.

### 4.4 EDO lineales de segundo orden con coeficientes constantes

Forma: **y″ + b·y′ + c·y = d** (b, c, d números). Solución = **parte homogénea + parte particular**: y = y\_H + y\_P.

**Paso 1 · Homogénea.** Escribe la **ecuación característica** (cambia y″ → r², y′ → r, y → 1):

```latex
r^2+b\,r+c=0
```

| Raíces | y\_H |
| --- | --- |
| Dos reales distintas r₁ ≠ r₂ | A·e^(r₁x) + B·e^(r₂x) |
| Una doble r | A·e^(rx) + B·x·e^(rx) |
| Complejas | No entra en el curso |

**Paso 2 · Particular.** Prueba una constante y ajusta:

| Situación | Prueba |
| --- | --- |
| Ninguna raíz es 0 | y\_P = α |
| Una raíz es 0 | y\_P = α·x |
| Las dos raíces son 0 | y\_P = α·x² |

Sustituye y\_P, y\_P′, y\_P″ en la ecuación y despeja α. Con y\_P = α: 0 + 0 + c·α = d → **α = d/c**.

**Paso 3 (si hay condiciones iniciales):** deriva la solución, sustituye y(0) e y′(0) y resuelve el sistema para A y B.

Ejemplo de la teoría: y″ − 3y′ + 2y = 4. r² − 3r + 2 = 0 → r = 1, 2. y\_P = α → 2α = 4 → α = 2. **y = A·e^(2x) + B·eˣ + 2**.

Ejemplo Pr. 6: y″ − y′ − 6y = 5 con y(0) = 1, y′(0) = 3. Raíces 3 y −2; α = −5/6. y = A·e^(3x) + B·e^(−2x) − 5/6. Condiciones: A + B = 11/6 y 3A − 2B = 3 → **A = 4/3, B = 1/2**.

Ejemplo Pr. 6 (Phillips): π″ + 4π′ + 4π = 4m. r² + 4r + 4 = 0 → r = −2 doble. y\_P = α → 4α = 4m → α = m. **π(t) = A·e^(−2t) + B·t·e^(−2t) + m**.

### 4.5 Aplicaciones económicas

#### 1. Ajuste dinámico del precio

El precio sube si hay exceso de demanda y baja si hay exceso de oferta, proporcionalmente (k > 0 es la velocidad de ajuste):

```latex
\frac{dp}{dt}=k\,\big(D(p)-S(p)\big)
```

Ejemplo de la teoría: D = 80 − 4p, S = 2p − 10, ajuste del 50 % (k = 0,5).

1. p′ = 0,5·(90 − 6p) → p′ + 3p = 45 (lineal con A = 3, B = 45).
2. General: p(t) = 15 + C·e^(−3t). Con p(0) = 3 → C = −12 → **p(t) = 15 − 12e^(−3t)**.
3. Estabilidad: cuando t → ∞, e^(−3t) → 0, así que p → 15 = **precio de equilibrio** (el mismo que sale de D = S). El mercado es **estable**.

Regla rápida: si el coeficiente del exponente es **negativo** (e^(−3t)), converge al equilibrio → estable. Si es **positivo** (e^(2t)), se dispara → inestable. Ejemplo: x′ = 2x − 10 con x(0) = 50 → x = 5 + 45e^(2t) → no se estabiliza.

#### 2. Interés compuesto continuo

El saldo crece proporcional a sí mismo: C′ = i·C (separable).

```latex
C(t)=C_0\,e^{i\,t}\qquad\Big(\text{en general } C(t)=C_0\,e^{\int_0^t i(s)ds}\Big)
```

Ejemplo: 10.000 € al 6 % instantáneo durante 7 años → C(7) = 10.000·e^(0,42) ≈ **15.219,6 €**.

¿Cuánto tarda en llegar a 15.000 € al 3 %? 15.000 = 10.000·e^(0,03t) → t = ln(1,5)/0,03 ≈ **13,5 años**.

#### 3. Modelo de inflación y paro de Phillips

Tres ecuaciones que relacionan inflación esperada π, inflación real p, paro U, productividad T y crecimiento monetario m:

1. p = α − T − βU + hπ (Phillips con expectativas)
2. π′ = j(p − π) (expectativas adaptativas)
3. U′ = −k(m − p) (política monetaria)

Combinándolas sale una EDO de **segundo orden** en π:

```latex
\pi''+\big(\beta k-j(h-1)\big)\,\pi'+(j\beta k)\,\pi=j\beta k\,m
```

Se resuelve con el método de 4.4. La particular siempre es **π\_P = m** (la inflación esperada tiende al crecimiento del dinero). Luego p(t) = (1/j)·π′ + π y U(t) se despeja de la ecuación 1. Ejemplo de la teoría: π″ + 2π′ + π = m → r = −1 doble → **π(t) = A·e^(−t) + B·t·e^(−t) + m**.

Dudas típicas:

- **¿Cómo sé qué tipo de EDO es?** ¿Tiene y″? → 2º orden. ¿Puedo separar x e y? → separable. ¿Es y′ + f(x)·y = g(x)? → lineal de 1er orden.
- **¿Las constantes se calculan antes o después?** Siempre al final, sobre la solución general.
- **"Equilibrio" = el límite cuando t → ∞.** Si existe y es finito, el sistema es estable.

## Chuleta final y errores típicos

### Qué hacer según lo que te pidan

| Te piden… | Haces… |
| --- | --- |
| Optimizar con "=" | Lagrange: L = f − λ(g − b), ∇L = 0, hessiana restringida |
| "Demuestra que el punto es óptimo" | Comprueba ∇L = 0 en ese punto y luego la condición suficiente |
| "¿Cuánto varía el valor óptimo si…?" | Δf ≈ λ·Δb |
| "¿Pagarías p por una unidad más?" | Sí si λ (precio sombra) > p |
| Optimizar con "≤ / ≥" y 2 variables | Dibuja la región, calcula vértices, evalúa f |
| Tablas de Solver | Coeficiente c dentro del rango → mismo punto; b dentro del rango → Δf = precio sombra·Δb |
| Pasar de marginal a total | Integra y usa CT(0) para la C |
| Área | Busca cortes, integra por trozos, suma valores absolutos |
| Excedentes | D = S → (q\_e, p\_e); EC = ∫(D − p\_e), EP = ∫(p\_e − S) |
| Acumulado en el tiempo | Integral definida de la tasa entre los dos instantes |
| EDO y′ + Ay = B | y = B/A + C·e^(−At) |
| EDO y″ + by′ + cy = d | Raíces de r² + br + c = 0, y\_P = d/c, y = y\_H + y\_P |
| Estabilidad / equilibrio | Límite cuando t → ∞ |

### Errores que restan puntos

1. **Hessiana con λ dentro.** La hessiana restringida es solo respecto a las variables x, no a λ.
2. **Indefinida ≠ punto de silla automáticamente.** Primero restringe a los desplazamientos factibles.
3. **Unidades mezcladas en PL** (horas y minutos, kg y toneladas). Pásalo todo a la misma unidad antes de plantear.
4. **Olvidar x, y ≥ 0** en el planteamiento.
5. **Salirse del rango de Solver** y aun así calcular. Si te sales, la respuesta correcta es "no se puede saber con esta información".
6. **Confundir los rangos:** el de los coeficientes c mantiene el *punto*; el de las constantes b mantiene el *precio sombra*.
7. **Olvidar + C** en la indefinida o ponerlo en la definida.
8. **Asumir que C = coste fijo** sin calcularlo con CT(0).
9. **Área sin partir por los cortes** con el eje: te sale un número más pequeño o negativo.
10. **No deshacer el cambio de variable.**
11. **En EDO, no poner la ecuación en forma estándar** (y′ + f·y = g) antes de identificar f y g.
12. **Calcular las constantes A y B antes de sumar y\_P.** Primero la general completa, luego las condiciones.

### Material de la asignatura en el Campus Virtual

- Método de evaluación; Temas 1–4 (diapositivas del prof. Robles).
- Pràctica 1 (Lagrange), Pràctica 2 (programació dues variables), Pràctica 3 (PL vàries variables), Pràctica 4 (càlcul primitives), Pràctica 5 (aplicacions integrals), Pràctica 6 (EDO): todas con solución.
- Formulario de integrales inmediatas y ejercicios de aplicaciones económicas de EDO con solución.
- También tienes en el campus el Metacampus de Matemàtiques II y la Simulació Qüestionaris 2026/2027 para practicar tipo test.
