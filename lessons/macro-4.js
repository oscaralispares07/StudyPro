{
const { Q, M } = A.LX;
A.lesson('macro', 4, {
  short: 'Modelo IS-PM',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Macroeconomía · Tema 4', h: 'El equilibrio macroeconómico: modelo IS-PM', sub: 'El tema donde se juega el examen: qué curva se mueve y qué pasa con todo', meta: 'Equilibrio · efectividad de las políticas · tabla de casos · respuesta modelo · preguntas resueltas',
        intro: 'Cuarta clase: el modelo IS-PM. Aquí juntamos todo lo anterior, y es donde se juega la mayor parte del examen de análisis.' },
      { k: 'key', term: 'Equilibrio IS-PM', def: 'Donde **la IS corta a la PM**: el BC pone el tipo de interés (altura de la PM) y la IS dice qué renta corresponde a ese interés.',
        intro: 'El equilibrio está donde la IS corta a la PM. El banco central pone el tipo de interés, que es la altura de la PM, y la IS dice qué renta corresponde a ese interés.',
        items: [{ t: 'Y* = α [Ā − b(i del BC − πᵉ + x)]', n: 'Basta con meter el interés del banco central en la ecuación de la IS.' }] }
    ] },
    { title: '1. Qué curva se mueve', scenes: [
      { k: 'graph', h: 'El gráfico IS-PM', ax: { x: [0, 10], y: [0, 10], xl: 'Y', yl: 'i' },
        items: [
          { g: [{ ln: [[1, 9], [7, 1]], c: 'tc', lab: 'IS' }, { ln: [[0, 6], [10, 6]], c: 'ink', lab: 'PM', dx: -30, dy: -10 }, { pt: [3.25, 6], guide: true, lab: 'E₀' }], t: 'IS con pendiente negativa, PM horizontal en i del BC; el cruce da **Y***.', n: 'El gráfico: interés en el eje vertical, renta en el horizontal. La IS con pendiente negativa, la PM horizontal en el interés del banco central. El cruce, E cero, da la renta de equilibrio.' },
          { g: [{ ln: [[0, 3.5], [10, 3.5]], c: 'green', dash: true, lab: 'PM′', dx: -30, dy: 16 }, { pt: [5.1, 3.5], guide: true, c: 'green', lab: 'E₁' }], t: 'Si el BC **baja el tipo**: de E₀ a E₁ **a lo largo** de la misma IS.', n: 'Si el banco central baja el tipo, la PM baja y la economía pasa de E cero a E uno, a lo largo de la misma IS.' },
          { g: [{ ln: [[3, 9], [9, 1]], c: 'acc', lab: 'IS′' }, { pt: [5.25, 6], guide: true, c: 'acc', lab: 'E₂' }], t: 'Si cambia el gasto: la **IS se desplaza** y el equilibrio pasa a E₂ **con el mismo interés**.', n: 'Si cambia el gasto, por ejemplo sube G o la confianza, la IS se desplaza y el equilibrio pasa a E dos con el mismo interés.' }
        ] },
      { k: 'compare', h: 'Todo el análisis: ¿qué curva se mueve?', cols: ['Se mueve la IS', 'Se mueve la PM'], items: [
        { l: 'Cuándo', c: ['Gasto, confianza, prima de riesgo, inflación esperada, política fiscal', 'Decisión del banco central (inflación, paro)'], n: 'Todo el análisis consiste en ver qué curva se mueve. Cambios en el gasto, la confianza, la prima de riesgo, la inflación esperada o la política fiscal mueven la IS. Cambios en la decisión del banco central, por inflación o paro, mueven la PM.' },
        { l: 'El interés', c: ['**No cambia**', 'Cambia: la economía se desliza por la IS'], n: 'Si se mueve la IS, el interés no cambia. Si se mueve la PM, cambia el interés y la economía se desliza a lo largo de la IS.' }
      ] }
    ] },
    { title: '2. Efectividad de las políticas', scenes: [
      { k: 'compare', h: 'Fiscal frente a monetaria', cols: ['Política fiscal', 'Política monetaria'], items: [
        { l: 'Efecto', c: ['**ΔY = α·ΔG**', '**ΔY = −α·b·Δi**'], n: 'La política fiscal tiene efectividad máxima: la renta sube alfa por el aumento del gasto. La monetaria: la renta cambia menos alfa por b por el cambio del interés.' },
        { l: 'Por qué', c: ['El interés lo fija el BC: al subir G **no sube i** y no se frena la inversión. **No hay efecto expulsión** (sí lo había en IS-LM).', 'Depende de α y de b'], n: '¿Por qué la fiscal es máxima? Porque el interés está fijado por el banco central: al subir G no sube el interés y no se frena la inversión privada. No hay efecto expulsión, el crowding out, que sí había en el IS-LM. La monetaria depende de alfa y de b.' },
        { l: 'Gráfico', c: ['Todo el multiplicador actúa', '**Cuanto más plana la IS, más efectiva**'], n: 'Dicho con el gráfico: cuanto más plana es la IS, más efectiva es la política monetaria, porque al bajar la PM el corte se va más lejos a la derecha. Con una IS casi vertical, bajar tipos apenas mueve la renta.' }
      ] },
      { k: 'graph', h: 'Misma bajada de tipos, dos IS', ax: { x: [0, 10], y: [0, 10], xl: 'Y', yl: 'i' },
        items: [
          { g: [{ ln: [[0, 6], [10, 6]], c: 'ink', lab: 'PM', dx: -30, dy: -10 }, { ln: [[0, 4], [10, 4]], c: 'ink', dash: true, lab: 'PM′', dx: -30, dy: 16 }], t: 'El BC baja el tipo igual en los dos casos.', n: 'Un gráfico para verlo. El banco central baja el tipo lo mismo en los dos casos.' },
          { g: [{ ln: [[3.3, 9.5], [4.7, 0.5]], c: 'red', lab: 'IS vertical', dx: 6, dy: 0 }, { pt: [3.85, 6], c: 'red' }, { pt: [4.16, 4], c: 'red' }], t: 'IS **vertical** (α y b pequeños): la renta apenas se mueve.', n: 'Con una IS vertical, de alfa y b pequeños, la renta apenas se mueve.' },
          { g: [{ ln: [[0.5, 8], [9.5, 2]], c: 'green', lab: 'IS plana', dx: -60, dy: -10 }, { pt: [3.5, 6], c: 'green' }, { pt: [6.5, 4], c: 'green' }, { ar: [[3.8, 3.6], [6.2, 3.6]], c: 'green', lab: 'ΔY grande', dy: 16 }], t: 'IS **plana** (α y b grandes): gran aumento de la renta.', n: 'Con una IS plana, de alfa y b grandes, la misma bajada de tipos sube mucho la renta.' }
        ] },
      { k: 'calc', h: 'Ejercicio 7 del campus (C3)', given: ['A: c = 0,8 · t = 0,25 · e = 0,15 · b = 300', 'B: c = 0,6 · t = 0,3 · e = 0,08 · b = 200'], items: [
        { d: 'Economía A', t: 'α = 1 / (1 − 0,6 − 0,15) = 1/0,25 = **4** → αb = **1.200**', n: 'El ejercicio 7 del campus. Economía A: el multiplicador es uno entre 0,25, igual a 4, y alfa por b, 1.200.' },
        { d: 'Economía B', t: 'α = 1 / (1 − 0,42 − 0,08) = 1/0,5 = **2** → αb = **400**', n: 'Economía B: uno entre 0,5, alfa igual a 2, y alfa por b, 400.' },
        { d: 'Bajada de 1 punto (Δi = −0,01)', t: 'ΔY_A = **12** · ΔY_B = **4**', n: 'Con una bajada de un punto, la renta de A sube 12 y la de B, 4.' }
      ], res: 'Política monetaria **tres veces más eficaz en A**: IS más plana', outro: 'La política monetaria es tres veces más eficaz en A, por tener un multiplicador mayor y una inversión más sensible al interés: una IS más plana. Un detalle de tus apuntes: el enunciado no muestra el símbolo del tercer parámetro; por cómo funciona la IS del curso, es e.' },
      M('La política monetaria es más eficaz cuando…', ['La IS es muy vertical', 'b es pequeño', 'La IS es plana', 'El multiplicador es bajo'], 2, 'Pregunta 5 del test: ΔY = −αbΔi → con α y b grandes la **IS es plana** y la política monetaria es más eficaz.')
    ] },
    { title: '3. La tabla de casos de examen', scenes: [
      { k: 'table', h: 'Shocks fiscales y de gasto', cols: ['Shock', 'Curva', 'Y', 'i', 'C', 'I', 'SP'], items: [
        { c: ['↑G', 'IS →', '↑', '=', '↑', '↑', 'Empeora (menos que ΔG)'], n: 'La tabla de casos típicos de tus apuntes. Consumo y ahorro siguen a la renta; la inversión depende de la renta y de la tasa de financiación. Subida de G: IS a la derecha, sube la renta, el interés igual, suben consumo e inversión, y el saldo empeora menos que el gasto.' },
        { c: ['↑Tr o ↓T₀', 'IS → (menos)', '↑', '=', '↑', '↑', 'Empeora'], n: 'Subida de transferencias o bajada de impuestos fijos: IS a la derecha, menos que con G, y el saldo empeora.' },
        { c: ['↓t', 'IS gira, más plana', '↑', '=', '↑', '↑', 'Normalmente empeora'], n: 'Bajada de t: la IS gira y se hace más plana, sube todo, y el saldo normalmente empeora.' },
        { c: ['↓G (austeridad)', 'IS ←', '↓', '=', '↓', '↓', 'Mejora'], n: 'Austeridad, bajada de G: IS a la izquierda, baja todo, y el saldo mejora porque el recorte pesa más que la menor recaudación.' },
        { c: ['↑G = ↑T₀', 'IS →', '↑', '=', '↑', '↑', 'Mejora (sube t·Y)'], n: 'Subir G y T cero en la misma cuantía: IS a la derecha, y el saldo mejora gracias a la mayor recaudación.' }
      ] },
      { k: 'table', h: 'Shocks de confianza, riesgo y del banco central', cols: ['Shock', 'Curva', 'Y', 'i', 'C', 'I', 'SP'], items: [
        { c: ['↑C₀ (confianza)', 'IS →', '↑', '=', '↑', '↑', 'Mejora'], n: 'Más confianza del consumidor: IS a la derecha, sube todo, y el saldo mejora.' },
        { c: ['↓Ī (pesimismo)', 'IS ←', '↓', '=', '↓', '↓', 'Empeora'], n: 'Pesimismo inversor: IS a la izquierda, baja todo, y el saldo empeora.' },
        { c: ['↑x (prima de riesgo)', 'IS ←', '↓', '=', '↓', '↓', 'Empeora'], n: 'Subida de la prima de riesgo: igual, IS a la izquierda y el saldo empeora.' },
        { c: ['↑πᵉ', 'IS → (↓r)', '↑', '=', '↑', '↑', 'Mejora'], n: 'Subida de la inflación esperada: baja el interés real, IS a la derecha, y el saldo mejora.' },
        { c: ['π > objetivo', 'PM ↑', '↓', '↑', '↓', '↓', 'Empeora'], n: 'Inflación por encima del objetivo: la PM sube, baja la renta, sube el interés, y el saldo empeora.' },
        { c: ['Paro alto', 'PM ↓', '↑', '↓', '↑', '↑', 'Mejora'], n: 'Y paro alto en recesión: la PM baja, sube la renta, baja el interés, y el saldo mejora.' }
      ] },
      { k: 'calc', h: 'Ejercicio C2: cinco shocks sobre la economía de C1', given: ['α = 4 · b = 2.000 · t = 0,25 · c = 0,8'], items: [
        { d: 'a) El BCE sube 1 punto · PM sube', t: 'ΔY = −4·2.000·0,01 = **−80** · ΔSP = **−20**', n: 'El ejercicio C2, con la economía del tema 2. a: el BCE sube un punto. Se mueve la PM. La renta cae 4 por 2.000 por 0,01: 80. El saldo empeora 0,25 por 80: 20.' },
        { d: 'b) La prima sube 0,5 puntos · IS ←', t: 'ΔY = −4·2.000·0,005 = **−40** · ΔSP = **−10**', n: 'b: la prima de riesgo sube medio punto. IS a la izquierda. La renta cae 40 y el saldo empeora 10.' },
        { d: 'c) πᵉ sube 1 punto · IS →', t: 'ΔY = **+80** · ΔSP = **+20**', n: 'c: la inflación esperada sube un punto. IS a la derecha. La renta sube 80 y el saldo mejora 20.' },
        { d: 'd) ΔG = +50 · IS →', t: 'ΔY = **+200** · ΔSP = **0**', n: 'd: el gasto sube 50. La renta sube 200 y el saldo no cambia.' },
        { d: 'e) ΔTr = +50 · IS →', t: 'ΔY = **+160** · ΔSP = **−10**', n: 'e: las transferencias suben 50. La renta sube 160 y el saldo empeora 10.' }
      ], res: 'ΔSP = t·ΔY − Δgasto', outro: 'Todo sale con la misma regla: el saldo cambia en t por el cambio de renta, menos el cambio del gasto.' }
    ] },
    { title: '4. Cómo se redacta una respuesta', scenes: [
      { k: 'list', h: 'Respuesta modelo: crisis con aumento del paro en la eurozona', num: true, items: [
        { t: 'Diagnóstico', d: 'u > uₙ. Según su función de reacción (regla de Taylor), el BCE aplica política monetaria **expansiva**: baja el tipo.', n: 'Así se redacta una respuesta, con el ejemplo de tus apuntes: crisis con aumento del paro en la eurozona. Uno, diagnóstico: el paro supera al natural; según su función de reacción, la regla de Taylor, el BCE aplica política monetaria expansiva y baja el tipo.' },
        { t: 'Gráfico', d: 'La PM se desplaza hacia abajo; el nuevo corte con la IS está más a la derecha.', n: 'Dos, gráfico: la PM baja y el nuevo corte con la IS está más a la derecha.' },
        { t: 'Secuencia causal', d: '↓i → ↓coste de financiación → ↑I → ↑DA → ↑Y → ↑Yd → ↑C → ↑DA → ↑Y…', n: 'Tres, secuencia causal: baja el interés, baja el coste de financiación, sube la inversión, la demanda y la renta; sube la renta disponible y el consumo, y otra vez la demanda y la renta, en rondas sucesivas del multiplicador.' },
        { t: 'Resultados', d: '↑Y, ↓i, ↑C, ↑I, ↑S, G no cambia; el SP **mejora** (se recauda más).', n: 'Y cuatro, resultados: sube la renta, baja el interés, suben el consumo, la inversión y el ahorro, el gasto no cambia, y el saldo público mejora porque al subir la renta se recauda más.' }
      ] },
      { k: 'list', h: 'Método para cualquier pregunta de análisis', num: true, items: [
        { t: 'Identifica el shock', d: 'G, Tr, T₀, t, C₀, Ī, x, πᵉ, i del BC, X, i*', n: 'El método general del formulario. Uno, identifica el shock.' },
        { t: '¿Qué curva se mueve?', d: 'Gasto, confianza, riesgo, πᵉ, fiscal → IS. Banco central → PM.', n: 'Dos, qué curva se mueve.' },
        { t: 'Secuencia causal con flechas', d: 'incluyendo las rondas del multiplicador', n: 'Tres, secuencia causal con flechas, incluyendo las rondas del multiplicador.' },
        { t: 'Gráfico', d: 'ejes i e Y, curvas y equilibrios inicial y final', n: 'Cuatro, gráfico con curvas y equilibrios inicial y final.' },
        { t: 'Resultados en orden', d: 'Y, i, C, I, S, G, SP (y XN y E si es abierta)', n: 'Cinco, resultados siempre en el mismo orden: Y, i, C, I, S, G, saldo público.' },
        { t: 'Explica el SP', d: 'compara la recaudación tY con el cambio inicial de G, Tr o T', n: 'Seis, explica el saldo público comparando la recaudación con el cambio inicial.' },
        { t: 'Si aplica, la mirada de género', n: 'Y siete, si aplica, añade la mirada de género, que veremos en el tema 5.' }
      ] },
      { k: 'calc', h: 'G2: subir G y T₀ en la misma cuantía', items: [
        { d: 'Efecto en la renta', t: 'ΔY = α·ΔG − α·c·ΔT₀ = **α(1 − c)·ΔG > 0**', n: 'Pregunta de desarrollo G2: para no aumentar el déficit, el gobierno sube G y T cero en la misma cuantía. La renta cambia alfa por el gasto menos alfa por c por el impuesto: alfa por uno menos c por el gasto, positivo. El efecto expansivo del gasto supera al contractivo de los impuestos, porque estos solo reducen el consumo en c veces.' },
        { d: 'Curva', t: '**IS a la derecha**, interés constante', n: 'La IS va a la derecha con el interés constante.' },
        { d: 'Resultados', t: '↑Y, i igual, ↑C, ↑I, ↑G', n: 'Sube la renta, el interés igual, suben consumo, inversión y gasto.' }
      ], res: 'El **SP mejora**: ΔG y ΔT₀ se compensan y además sube t·ΔY', outro: 'Y el saldo público mejora: el gasto y el impuesto se compensan, y además sube la recaudación por la mayor renta.' }
    ] },
    { title: '5. Preguntas resueltas en clase', scenes: [
      { k: 'cards', h: 'G1: la inflación supera ampliamente a la esperada', cols: 2, items: [
        { t: 'Diagnóstico', d: 'π > π*: el BCE aplica política **contractiva**: sube los tres tipos oficiales.', n: 'G1: durante meses la inflación efectiva ha superado ampliamente a la esperada. Diagnóstico: el BCE aplica política contractiva y sube los tres tipos oficiales.' },
        { t: 'Gráfico', d: 'La PM sube; nuevo corte más a la izquierda.', n: 'Gráfico: la PM sube y el nuevo corte está más a la izquierda.' },
        { t: 'Secuencia', d: '↑tipos oficiales → ↑€STR y tipos de mercado → ↑coste de financiación → ↓I → ↓DA → ↓Y → ↓Yd → ↓C…', n: 'Secuencia: suben los tipos oficiales, el €STR y los tipos de mercado, sube el coste de financiación, cae la inversión, la demanda y la renta, y con ella el consumo.' },
        { t: 'Resultados', d: '↓Y, ↑i, ↓C, ↓I, ↓S, G constante, **SP empeora**. Menos presión inflacionista, a costa de producción y empleo.', c: 'hi', n: 'Resultados: baja la renta, sube el interés, bajan consumo, inversión y ahorro, G constante, y el saldo empeora. Menos presión inflacionista, a costa de producción y empleo.' }
      ] },
      { k: 'flow', h: 'G3: el sur de Europa tras 2008', items: [
        { s: 'Golpe 1', t: '↓G', d: 'IS ←: ↓Y, C e I. El SP **mejora** (pesa más el recorte)', n: 'G3: tras 2008, los gobiernos del sur de Europa recortaron el gasto y a la vez subieron las primas de riesgo. Dos desplazamientos de la IS a la izquierda. Primero, el recorte de gasto: cae la renta, el consumo y la inversión, y el saldo mejora porque el recorte pesa más que la menor recaudación.' },
        { s: 'Golpe 2', t: '↑x', d: '↑(i − πᵉ + x) → ↓I → IS ←. El SP **empeora**', n: 'Segundo, la subida de la prima de riesgo: sube la tasa de financiación, cae la inversión, y la IS vuelve a ir a la izquierda. Nueva caída de renta, inversión y consumo, y ahora el saldo empeora por la menor recaudación.' },
        { s: 'Resultado', t: 'Recesión profunda', d: 'Respuesta posible: el BC baja tipos (PM ↓)', n: 'El interés del banco central no cambia, pero el coste de financiarse sí. Resultado: recesión profunda. Respuesta posible: que el banco central baje los tipos.' }
      ] },
      { k: 'cards', h: 'Otras pistas de clase', cols: 2, items: [
        { t: 'Subir Y sin empeorar el déficit', d: 'a) Política monetaria expansiva. b) ↑G = ↑T₀: el SP incluso mejora.', n: 'Otras preguntas resueltas en clase. Subir la producción sin empeorar el déficit: dos vías. Política monetaria expansiva, que sube la renta y la recaudación, o subir G y T cero en la misma cuantía.' },
        { t: 'Rebaja de AAA a BBB', d: '↑riesgo percibido → ↑x → ↓I → IS ←. El BC puede bajar tipos.', n: 'Una agencia rebaja la calificación de triple A a triple B: sube el riesgo percibido y la prima, cae la inversión, y la IS va a la izquierda. El banco central podría bajar tipos.' },
        { t: 'Saturación de mercados', d: 'Caen beneficios → ↑primas → IS ←, ↓Y. El BC debería bajar tipos.', n: 'Saturación de mercados y caída de beneficios con subida de primas: IS a la izquierda, baja la renta; el interés del banco central no cambia, y debería bajar tipos para reanimar la inversión.' },
        { t: 'EEUU 2001', d: 'La Fed baja tipos (PM ↓) y el gobierno baja t (IS más plana): Y sube mucho. SP **ambiguo**.', n: 'Estados Unidos en 2001: la Fed baja tipos y el gobierno baja t. Dos políticas expansivas: la PM baja y la IS se hace más plana. La renta sube mucho. El saldo queda ambiguo: bajar t resta ingresos, pero la mayor renta suma.' }
      ] },
      M('En el modelo IS-PM, un aumento de G…', ['Sube el tipo de interés y expulsa inversión', 'Desplaza la IS a la derecha con el interés constante', 'Desplaza la PM hacia arriba', 'No afecta a la renta si se financia con deuda'], 1, 'Pregunta 1 del test: **IS a la derecha, i constante**. No hay efecto expulsión porque el BC fija el interés.')
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      { k: 'exam', items: [
        { t: 'Equilibrio: Y* = α[Ā − b(i del BC − πᵉ + x)]; gráfico con IS y PM.', n: 'Para el examen: la ecuación del equilibrio y el gráfico.' },
        { t: 'Qué mueve la IS y qué mueve la PM.', n: 'Qué mueve cada curva.' },
        { t: 'Fiscal: ΔY = αΔG, **sin efecto expulsión**. Monetaria: ΔY = −αbΔi, más eficaz con IS plana.', n: 'La efectividad de la política fiscal y de la monetaria.' },
        { t: 'La tabla de casos: Y, i, C, I y SP en cada shock.', n: 'La tabla de casos.' },
        { t: 'Respuesta en 4 partes: diagnóstico, gráfico, secuencia, resultados.', n: 'Y la respuesta en cuatro partes.' }
      ] },
      { k: 'errors', items: [
        { bad: 'Al subir G sube el interés y cae la inversión.', good: 'Eso era el IS-LM. En IS-PM **no hay efecto expulsión**.', n: 'Errores habituales. Decir que al subir G sube el interés: eso era el IS-LM.' },
        { bad: 'Una subida de tipos del BC desplaza la IS.', good: 'Se mueve la **PM**; la economía se desliza por la IS.', n: 'Decir que una subida de tipos mueve la IS: se mueve la PM.' },
        { bad: 'Si la economía crece, el SP siempre empeora.', good: 'Si crece por confianza o política monetaria, el SP **mejora** (↑tY).', n: 'Y pensar que si la economía crece el saldo empeora: si crece por confianza o por política monetaria, el saldo mejora por la mayor recaudación.' }
      ] },
      Q('Sube la prima de riesgo. ¿Qué curva se mueve y qué pasa con Y, i, C, I y SP?', 'IS a la izquierda. ↓Y, i igual, ↓C, ↓I, el SP empeora (menos recaudación).', { rv: true }),
      Q('¿Por qué la política fiscal tiene efectividad máxima en el IS-PM?', 'Porque el BC fija el interés: al subir G no sube i y no se expulsa inversión privada. Actúa todo el multiplicador: ΔY = αΔG.', { rv: true }),
      { k: 'recap', core: 'IS-PM', items: [
        { t: 'Equilibrio donde la IS corta a la PM', n: 'Recapitulamos. El equilibrio está donde la IS corta a la PM.' },
        { t: 'Gasto y fiscal → IS; banco central → PM', n: 'El gasto y la fiscal mueven la IS; el banco central mueve la PM.' },
        { t: 'Fiscal: ΔY = αΔG (sin expulsión)', n: 'La fiscal actúa con todo el multiplicador.' },
        { t: 'Monetaria: ΔY = −αbΔi (IS plana = más eficaz)', n: 'La monetaria es más eficaz cuanto más plana es la IS.' },
        { t: 'Responder: diagnóstico, gráfico, secuencia, resultados', n: 'Y siempre se responde en cuatro partes. En la próxima clase, la mirada de género.' }
      ] }
    ] }
  ]
});
}
