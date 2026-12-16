{
const { Q, M } = A.LX;
A.lesson('macro', 2, {
  short: 'Curva IS',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Macroeconomía · Tema 2', h: 'Mercado de bienes y curva IS', sub: 'Qué pasa con la renta cuando el tipo de interés entra en juego', meta: 'Tasa de financiación · interés real · inversión · ecuación, pendiente y desplazamientos de la IS · política fiscal',
        intro: 'Segunda clase de Macroeconomía. En el tema 1 la inversión era fija. Ahora la hacemos depender del tipo de interés, y de ahí sale la primera curva del modelo: la curva IS.' },
      { k: 'key', term: 'Curva IS', def: 'Todas las combinaciones de **tipo de interés (i)** y **renta (Y)** en las que el mercado de bienes está en equilibrio (**Y = DA**).',
        intro: 'La definición de examen: la curva IS reúne todas las combinaciones de tipo de interés y renta en las que el mercado de bienes está en equilibrio, es decir, en las que la renta es igual a la demanda agregada.',
        items: [{ t: 'Pendiente **negativa**: ↑i → ↓I → ↓DA → ↓Y', n: 'Tiene pendiente negativa. Si sube el interés, cae la inversión, cae la demanda y cae la renta. Esa es toda la lógica de la curva.' }] },
      { k: 'flow', h: 'El recorrido de hoy', items: [
        { t: 'Inversión e interés', n: 'El recorrido: primero, cómo depende la inversión del interés.' },
        { t: 'Ecuación de la IS', n: 'Segundo, la ecuación de la IS.' },
        { t: 'Pendiente', n: 'Tercero, de qué depende que sea plana o vertical.' },
        { t: 'Desplazamientos', n: 'Cuarto, qué la desplaza.' },
        { t: 'Política fiscal', n: 'Y quinto, la política fiscal, con la tabla de las cuatro cosas que pide el examen.' }
      ] }
    ] },
    { title: '1. La inversión depende del interés', scenes: [
      { k: 'cards', h: 'Qué es inversión (y qué no)', cols: 3, items: [
        { t: 'Residencial', d: 'Viviendas nuevas.', n: 'Primero, qué es inversión en macro. La residencial: viviendas nuevas.' },
        { t: 'No residencial', d: 'Bienes de equipo, estructuras, software.', n: 'La no residencial: bienes de equipo, estructuras y software.' },
        { t: 'En existencias', d: 'Producción − ventas.', n: 'Y la inversión en existencias: lo producido menos lo vendido.' }
      ], foot: 'Comprar acciones (inversión financiera) o la inversión extranjera directa son **otras cosas**.', outro: 'Ojo: comprar acciones, la inversión financiera, o la inversión extranjera directa son otras cosas.' },
      { k: 'formula', h: 'El coste de endeudarse: la tasa de financiación', f: ['i', '−', 'πᵉ', '+', 'x'], cols: 3,
        intro: 'Quien invierte se financia con fondos propios o ajenos, y en ambos casos mira el coste de oportunidad. El coste relevante de endeudarse, la tasa de financiación, tiene tres piezas.',
        items: [
          { p: 0, tag: 'interés nominal', t: 'i', d: 'El de referencia, sin riesgo.', n: 'i es el tipo de interés nominal, el de referencia, sin riesgo.' },
          { p: 2, tag: 'inflación esperada', t: 'πᵉ (resta)', d: 'Si esperas un 3 % de inflación, devolverás el préstamo con euros que valen menos.', n: 'Pi e es la inflación esperada, y resta: si esperas un 3 por ciento de inflación, devolverás el préstamo con euros que valen menos.' },
          { p: 4, tag: 'prima de riesgo', t: 'x', d: 'Extra por riesgo de impago; depende de la probabilidad de impago y de la aversión al riesgo (en 2008 se disparó).', n: 'Y x es la prima de riesgo: el extra que exige el prestamista por el riesgo de impago. Depende de la probabilidad de impago y de la aversión al riesgo. En 2008 se disparó.' }
        ] },
      { k: 'cards', h: 'El interés real', cols: 2, items: [
        { t: 'r ≈ i − πᵉ', d: 'La **tasa de interés real** es la que cuenta para invertir. Con más inflación esperada, el interés real es **más bajo**.', c: 'def', n: 'El interés real, r, es aproximadamente el nominal menos la inflación esperada. Es el que cuenta para invertir. Con más inflación esperada, el interés real es más bajo.' },
        { t: 'Ex ante y ex post', d: '_Ex ante_ usa la inflación esperada; _ex post_, la que se produjo.', n: 'Ex ante se calcula con la inflación esperada; ex post, con la que realmente se produjo.' },
        { t: 'Límite inferior', d: 'El nominal no puede bajar de 0 → el real no puede bajar de **−π**.', n: 'Y como el interés nominal no puede bajar de cero, el real no puede bajar de menos pi.' },
        { t: 'Ejemplo de clase (2022)', d: 'Mismo tipo del BCE, inflaciones distintas: Países Bajos (16,8 %) tenía el **menor interés real** → más favorable a invertir.', n: 'Un ejemplo de clase: en 2022 el BCE tenía el mismo tipo para todos, pero Países Bajos tenía una inflación del 16,8 por ciento, así que su interés real era el menor, lo que favorecía más la inversión.' }
      ] },
      { k: 'formula', h: 'La función de inversión', f: ['I', '=', 'Ī', '+', 'eY', '−', 'b(i − πᵉ + x)'], cols: 3,
        intro: 'Con todo esto, la inversión queda así: I igual a I barra más e por Y, menos b por la tasa de financiación.',
        items: [
          { p: 2, tag: 'autónoma', t: 'Ī', d: 'Depende de la confianza y las expectativas.', n: 'I barra es la inversión autónoma, que depende de la confianza y las expectativas.' },
          { p: 4, tag: 'sensibilidad a la renta', t: 'e', d: 'Si se vende más, se invierte más.', n: 'e es la sensibilidad de la inversión a la renta: si se vende más, se invierte más.' },
          { p: 6, tag: '★ parámetro estrella', t: 'b', d: 'Sensibilidad de la inversión al interés. Cuanto mayor es b, más reacciona la inversión a los tipos.', c: 'hi', n: 'Y b es la sensibilidad de la inversión al tipo de interés. Es el parámetro estrella del curso: cuanto mayor es b, más reacciona la inversión a los tipos. Aparecerá en la pendiente de la IS y en la eficacia de la política monetaria.' }
        ] }
    ] },
    { title: '2. La ecuación de la IS', scenes: [
      { k: 'calc', h: 'De Y = C + I + G a la IS', items: [
        { d: 'Equilibrio con la nueva inversión', t: 'Y = C₀ + c[(1−t)Y − T₀ + Tr] + Ī + eY − b(i − πᵉ + x) + G', n: 'Metemos esta inversión en la condición de equilibrio, con impuestos y transferencias.' },
        { d: 'Agrupamos lo que no depende de Y ni de i', t: 'Ā = C₀ + cTr − cT₀ + Ī + G', n: 'Agrupamos todo lo que no depende ni de la renta ni del interés en el gasto autónomo, A barra: consumo autónomo, c por transferencias, menos c por impuestos fijos, inversión autónoma y gasto público.' },
        { d: 'Multiplicador, ahora con e', t: 'α = $\\frac{1}{1-c(1-t)-e}$', n: 'El multiplicador lleva ahora también la e restando en el denominador, porque la inversión responde a la renta.' },
        { d: 'La IS', t: 'Y = α [Ā − b(i − πᵉ + x)]', n: 'Y la IS queda: Y igual a alfa por A barra menos b por la tasa de financiación.' }
      ], res: 'Y = α [Ā − b(i − πᵉ + x)]' },
      { k: 'formula', h: 'La IS para dibujar: i en función de Y', f: ['i', '=', '$\\frac{\\bar A}{b}$', '+ πᵉ − x', '−', '$\\frac{1}{\\alpha b}$Y'], cols: 2,
        intro: 'Para dibujarla, con el interés en el eje vertical y la renta en el horizontal, despejamos i.',
        items: [
          { p: [2, 3], tag: 'ordenada', t: 'Si Y = 0 → i = Ā/b + πᵉ − x', n: 'Punto de corte con el eje vertical: si la renta es cero, el interés es A barra entre b, más pi e, menos x.' },
          { p: 5, tag: 'pendiente', t: '−1 / (αb)', d: 'Negativa.', c: 'hi', n: 'La pendiente es menos uno entre alfa por b. Negativa, como esperábamos.' },
          { p: 0, tag: 'corte horizontal', t: 'Si i = 0 → Y = α(Ā + bπᵉ − bx)', n: 'Y el corte con el eje horizontal: si el interés es cero, la renta es alfa por A barra más b pi e menos b x.' }
        ] },
      { k: 'calc', h: 'Ejercicio C1 de tus apuntes', given: ['C = 100 + 0,8·Yd · t = 0,25', 'Tr = 100 · T₀ = 100 · G = 400', 'I = 300 + 0,15·Y − 2.000·(i − πᵉ + x)', 'i = 0,03 · πᵉ = 0,02 · x = 0,01'], items: [
        { d: 'Multiplicador', t: 'α = 1 / [1 − 0,8·0,75 − 0,15] = 1 / 0,25 = **4**', n: 'Vamos con el ejercicio C1. El multiplicador: uno menos 0,6 menos 0,15 es 0,25. Alfa vale 4.' },
        { d: 'Gasto autónomo', t: 'Ā = 100 + 80 − 80 + 300 + 400 = **800**', n: 'El gasto autónomo: 100 de consumo autónomo, más 80 de transferencias, menos 80 de impuestos fijos, más 300 de inversión autónoma, más 400 de gasto: 800.' },
        { d: 'Tasa de financiación', t: '0,03 − 0,02 + 0,01 = 0,02 → b·0,02 = **40**', n: 'La tasa de financiación: 0,03 menos 0,02 más 0,01, es decir, 0,02. Por b, que es 2.000, da 40.' },
        { d: 'Renta de equilibrio', t: 'Y = 4 · (800 − 40) = **3.040**', n: 'La renta: 4 por 800 menos 40: 3.040.' },
        { d: 'Consumo e inversión', t: 'C = **1.924** · I = 300 + 456 − 40 = **716**', n: 'La renta disponible es 2.280, así que el consumo es 1.924. La inversión: 300 más 0,15 por 3.040, que son 456, menos 40: 716. Comprobación: consumo más inversión más gasto, 1.924 más 716 más 400, da 3.040.' },
        { d: 'IS en forma i = f(Y)', t: 'i = 0,41 − 0,000125·Y', n: 'Y la IS para dibujar: i igual a 0,41 menos 0,000125 por Y. La pendiente, menos uno entre 8.000.' }
      ], res: 'Y = 3.040 · SP = 100 + 760 − 400 − 100 = **+360**', outro: 'El saldo público: 100 más 0,25 por 3.040, menos 400, menos 100: un superávit de 360.' }
    ] },
    { title: '3. La pendiente de la IS', scenes: [
      { k: 'graph', h: 'IS plana e IS vertical', ax: { x: [0, 10], y: [0, 10], xl: 'Y', yl: 'i' },
        items: [
          { g: [{ ln: [[1, 9], [9, 1]], c: 'tc', lab: 'IS' }], t: 'La IS tiene pendiente **−1/(αb)**.', n: 'La pendiente de la IS es menos uno entre alfa por b. El truco para recordarlo: cuanto más reacciona la economía, más plana es la IS.' },
          { g: [{ ln: [[0.5, 6.5], [9.8, 3.5]], c: 'green', lab: 'IS plana', dx: -90, dy: -14 }], t: '**Más plana** si ↑α (↑c, ↓t, ↑e) o ↑b: la renta reacciona mucho al interés.', n: 'Es más plana, más horizontal, si el multiplicador es grande, porque sube c, baja t o sube e, o si b es grande: la inversión es muy sensible al interés. Un pequeño cambio del interés mueve mucho la renta.' },
          { g: [{ ln: [[4.2, 9.6], [5.8, 0.4]], c: 'red', lab: 'IS vertical', dx: 8, dy: -4 }], t: '**Más vertical** si ↓α (↓c, ↑t, ↓e) o ↓b: la renta apenas reacciona.', n: 'Es más vertical si el multiplicador es pequeño, porque baja c, sube t o baja e, o si b es pequeño. Entonces la renta apenas reacciona al interés.' }
        ] },
      { k: 'table', h: 'Pendiente de la IS en una tabla', cols: ['', 'Más plana (elástica)', 'Más vertical (rígida)'], items: [
        { c: ['Multiplicador', '↑c, ↓t, ↑e → ↑α', '↓c, ↑t, ↓e → ↓α'], n: 'En una tabla: con multiplicador grande, la IS es plana; con multiplicador pequeño, vertical.' },
        { c: ['Sensibilidad al interés', '↑b', '↓b'], n: 'Con b grande, plana; con b pequeño, vertical.' },
        { c: ['Ojo', 'Un cambio de **t** o **c** **gira** la IS', 'No la desplaza en paralelo'], n: 'Y ojo: un cambio de t o de c cambia la pendiente, gira la IS. No la desplaza en paralelo.' }
      ] },
      M('¿Qué hace que la IS sea más plana?', ['Que suba t', 'Que baje b', 'Que suba c', 'Que suba el tipo de interés'], 2, 'Si sube c, sube α y la pendiente −1/(αb) se acerca a cero: **IS más plana**. Subir t o bajar b la hacen más vertical; un cambio de i es un movimiento a lo largo de la IS.', { x: true })
    ] },
    { title: '4. Desplazamientos de la IS', scenes: [
      { k: 'graph', h: 'Moverse a lo largo frente a desplazarse', ax: { x: [0, 10], y: [0, 10], xl: 'Y', yl: 'i' },
        items: [
          { g: [{ ln: [[1, 9], [7, 1]], c: 'tc', lab: 'IS₀' }, { pt: [3, 6.33], c: 'tc', lab: 'A' }], t: 'Un cambio de **i** es un movimiento **a lo largo** de la IS.', n: 'Distinción clave. Si cambia el tipo de interés, nos movemos a lo largo de la misma IS.' },
          { g: [{ pt: [5, 3.67], c: 'tc', lab: 'B' }, { ar: [[3.3, 5.9], [4.7, 4.1]], c: 'tc' }], t: 'Baja i → de A a B: ↑I, ↑Y.', n: 'Si baja el interés, pasamos de A a B: sube la inversión y la renta, en la misma curva.' },
          { g: [{ ln: [[3, 9], [9, 1]], c: 'acc', lab: 'IS₁' }, { ar: [[3.6, 5], [5.4, 5]], c: 'acc', lab: '↑G', dx: -16, dy: -12 }], t: 'Todo lo que cambia la DA **a un mismo interés** desplaza la IS en paralelo.', n: 'En cambio, todo lo que cambia la demanda agregada a un mismo tipo de interés desplaza la IS en paralelo. Por ejemplo, una subida del gasto público la lleva a la derecha.' }
        ] },
      { k: 'compare', h: 'Qué desplaza la IS', cols: ['IS a la derecha (↑Y)', 'IS a la izquierda (↓Y)'], colc: ['#0f9d76', '#e5484d'], items: [
        { l: 'Política fiscal', c: ['↑G, ↑Tr, ↓T₀', '↓G, ↓Tr, ↑T₀'], n: 'A la derecha: más gasto, más transferencias o menos impuestos fijos. A la izquierda, lo contrario.' },
        { l: 'Confianza', c: ['↑C₀, ↑Ī (más confianza)', '↓C₀, ↓Ī (pesimismo)'], n: 'Más confianza de consumidores o inversores la lleva a la derecha; el pesimismo, a la izquierda.' },
        { l: 'Financiación', c: ['↑πᵉ (baja el interés real)', '↑x (sube la prima de riesgo)'], n: 'Una subida de la inflación esperada la lleva a la derecha, porque baja el interés real. Una subida de la prima de riesgo, a la izquierda.' },
        { l: 'Exterior', c: ['↑X', '↓X'], n: 'Y en economía abierta, más exportaciones a la derecha, menos a la izquierda.' }
      ] },
      M('Sube la prima de riesgo (x) y el banco central no cambia el tipo. ¿Qué pasa con la IS?', ['Se desplaza a la derecha', 'Se desplaza a la izquierda', 'Gira y se hace más plana', 'No cambia: es un movimiento a lo largo'], 1, '↑x → ↑tasa de financiación → ↓I → ↓DA → **IS a la izquierda** (pregunta 3 del test de tus apuntes).')
    ] },
    { title: '5. Política fiscal y la IS', scenes: [
      { k: 'compare', h: 'Política fiscal expansiva y contractiva', cols: ['Expansiva', 'Contractiva'], colc: ['#0f9d76', '#e5484d'], items: [
        { l: 'Medidas', c: ['↑G, ↑Tr, ↓T₀, ↓t', '↓G, ↓Tr, ↑T₀, ↑t'], n: 'La política fiscal son las acciones del gobierno sobre ingresos y gastos para influir en la demanda, la renta y el empleo. Es contracíclica. La expansiva sube el gasto o las transferencias, o baja los impuestos. La contractiva, lo contrario.' },
        { l: 'Efecto', c: ['↑Y, ↓paro', 'Frena la DA'], n: 'La expansiva sube la renta y baja el paro. La contractiva frena la demanda.' },
        { l: 'Peligro', c: ['Inflación y déficit', 'Paro'], n: 'El peligro de la expansiva: inflación y déficit. El de la contractiva: paro.' },
        { l: 'Cuándo', c: ['Recesiones', 'Contra la inflación o para bajar el déficit'], n: 'La expansiva se usa en recesiones; la contractiva, contra la inflación o para reducir el déficit.' }
      ] },
      { k: 'table', h: 'Las cuatro cosas que pide el examen', cols: ['Medida', 'a) ΔY', 'b) IS', 'c) Secuencia', 'd) Saldo público'], items: [
        { c: ['↑G', 'α·ΔG', 'Derecha, α·ΔG', '↑G → ↑DA → ↑Y', 'Empeora menos que ΔG: tΔY − ΔG'], n: 'Para cada medida, el examen pide cuatro cosas: el cálculo, el gráfico, la secuencia causal y el efecto en el saldo público. Subida del gasto: la renta sube alfa por el aumento, la IS va a la derecha, la secuencia es más gasto, más demanda, más renta, y el saldo empeora, pero menos que el gasto.' },
        { c: ['↑Tr', 'α·c·ΔTr', 'Derecha, menos que con G', '↑Tr → ↑Yd → ↑C → ↑DA → ↑Y', 'Empeora más que con G'], n: 'Subida de transferencias: la renta sube alfa por c por el aumento, la IS va a la derecha pero menos, la secuencia pasa por la renta disponible y el consumo, y el saldo empeora más que con el gasto.' },
        { c: ['↓T₀', 'α·c·ΔT₀', 'Derecha (igual que ↑Tr)', '↓T₀ → ↑Yd → ↑C → ↑DA → ↑Y', 'Empeora'], n: 'Bajada del impuesto fijo: el mismo efecto que las transferencias.' },
        { c: ['↓t', '(α₂ − α₁)·[Ā − b(i − πᵉ + x)]', 'Gira: más plana', '↓t → ↑Yd → ↑C → ↑DA → ↑Y', 'Normalmente empeora'], n: 'Y bajada del tipo impositivo: el multiplicador sube, la IS gira y se hace más plana, y el saldo normalmente empeora.' }
      ] },
      { k: 'compare', h: 'G frente a Tr de la misma cuantía', cols: ['↑G', '↑Tr'], items: [
        { l: 'Expansivo', c: ['**Más**: entra entero en la DA', 'Menos: solo entra c·ΔTr'], n: 'Pregunta típica: gasto frente a transferencias de la misma cuantía. El gasto es más expansivo, porque entra entero en la demanda. Las transferencias pasan antes por el bolsillo de las familias, que ahorran una parte.' },
        { l: 'Redistributivo', c: ['Menos', '**Más**: sube la renta de quien lo recibe'], n: 'Las transferencias son más redistributivas: aumentan directamente la renta disponible de quien las recibe.' },
        { l: 'Saldo público', c: ['Empeora menos', 'Empeora **más**'], n: 'Y las transferencias empeoran más el saldo, porque generan menos renta y por tanto menos recaudación para el mismo gasto.' },
        { l: 'Matiz', c: ['Importa en qué: carreteras no es lo mismo que sanitarios', '↑Tr y ↓T₀ igual efecto en Y; las Tr van a quien más lo necesita'], n: 'Dos matices: el tipo de gasto importa para el bienestar, no es lo mismo arreglar carreteras que contratar sanitarios. Y subir transferencias o bajar impuestos fijos tiene el mismo efecto sobre la renta, pero las transferencias se dirigen a quien más lo necesita.' }
      ] },
      { k: 'calc', h: 'Ejercicio C2 d) y e): G frente a Tr', given: ['Economía de C1: α = 4, t = 0,25, c = 0,8'], items: [
        { d: 'ΔG = +50', t: 'ΔY = 4·50 = **+200** · ΔSP = 0,25·200 − 50 = **0**', n: 'Con la economía del ejercicio C1. Si el gasto sube 50, la renta sube 200, y el saldo cambia en 0,25 por 200 menos 50: cero.' },
        { d: 'ΔTr = +50', t: 'ΔY = 4·0,8·50 = **+160** · ΔSP = 0,25·160 − 50 = **−10**', n: 'Si las transferencias suben 50, la renta sube 4 por 0,8 por 50: 160. Y el saldo cambia en 40 menos 50: empeora 10.' }
      ], res: 'Con el mismo dinero, **G sube más la renta** y empeora menos el SP.', outro: 'Con el mismo dinero, el gasto sube más la renta y no empeora el saldo; las transferencias suben menos la renta y sí lo empeoran. Ojo: que el saldo no cambie con el gasto es casual por estos parámetros, porque t por alfa vale uno; lo normal es que empeore algo.' },
      { k: 'cards', h: 'Límites de la política fiscal y deuda', cols: 2, items: [
        { t: 'Límites', d: 'Déficits insostenibles y déficit exterior; tarda en hacer efecto; el multiplicador puede ser bajo; el modelo no recoge inflación ni tipo de cambio.', c: 'err', n: 'Los límites de la política fiscal: puede generar déficits públicos insostenibles y déficit exterior, tarda en hacer efecto, el multiplicador puede ser bajo, y el modelo no recoge ni la inflación ni el tipo de cambio.' },
        { t: 'Deuda sostenible', d: 'Si SP < 0, el gobierno se endeuda. Es **sostenible** si el PIB crece más rápido que la deuda.', c: 'def', n: 'Y la deuda: si hay déficit, el gobierno se endeuda. La deuda se considera sostenible si el PIB crece más rápido que ella.' }
      ] }
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      { k: 'exam', items: [
        { t: 'Definición de la IS y por qué tiene pendiente negativa.', n: 'Para el examen: la definición de la IS y por qué tiene pendiente negativa.' },
        { t: 'Tasa de financiación **i − πᵉ + x** e interés real **r ≈ i − πᵉ**.', n: 'La tasa de financiación y el interés real.' },
        { t: 'Ecuación: Y = α[Ā − b(i − πᵉ + x)], α = 1/[1 − c(1 − t) − e]; pendiente −1/(αb).', n: 'La ecuación, el multiplicador con e y la pendiente.' },
        { t: 'Cambio de i = movimiento a lo largo; cambio de t o c = giro; resto = desplazamiento.', n: 'Distinguir movimiento a lo largo, giro y desplazamiento.' },
        { t: 'Política fiscal: cálculo, gráfico, secuencia causal y saldo público.', n: 'Y para cada medida fiscal, las cuatro cosas: cálculo, gráfico, secuencia y saldo.' }
      ] },
      { k: 'errors', items: [
        { bad: 'Una subida del tipo de interés desplaza la IS a la izquierda.', good: 'Es un movimiento **a lo largo** de la IS.', n: 'Errores habituales. Decir que una subida del interés desplaza la IS: es un movimiento a lo largo.' },
        { bad: 'Una bajada de t desplaza la IS en paralelo.', good: 'La **gira**: la hace más plana.', n: 'Decir que una bajada de t desplaza la IS en paralelo: la gira.' },
        { bad: 'Más inflación esperada encarece la financiación.', good: '↑πᵉ **baja** el interés real → IS a la derecha.', n: 'Y pensar que más inflación esperada encarece la financiación: la abarata, porque baja el interés real.' }
      ] },
      M('Si sube la inflación esperada y el BC no toca los tipos…', ['Sube el interés real y cae la inversión', 'Baja el interés real y la IS va a la derecha', 'La PM baja', 'No cambia nada'], 1, '↑πᵉ → ↓(i − πᵉ + x) → ↑I → **IS a la derecha** (pregunta 4 del test de tus apuntes).'),
      M('Un aumento de las transferencias de 100 frente a un aumento de G de 100…', ['Sube más la renta con Tr', 'Sube más la renta con G y empeora menos el SP', 'Tienen el mismo efecto', 'Tr no afecta a la renta'], 1, 'G entra entero; Tr solo c·ΔTr. **G sube más Y** y, al generar más recaudación, empeora menos el SP.'),
      Q('Escribe la secuencia causal de una subida de las transferencias.', '↑Tr → ↑Yd → ↑C (según c) → ↑DA → ↑Y → ↑Yd → ↑C… IS a la derecha; el SP empeora más que con G.', { rv: true }),
      { k: 'recap', core: 'Curva IS', items: [
        { t: 'Equilibrio del mercado de bienes en (i, Y)', n: 'Recapitulamos. La IS es el equilibrio del mercado de bienes en el plano interés-renta.' },
        { t: 'I = Ī + eY − b(i − πᵉ + x)', n: 'La inversión depende de la renta y de la tasa de financiación.' },
        { t: 'Pendiente −1/(αb): plana si ↑α o ↑b', n: 'La pendiente: más plana cuanto más grandes son alfa y b.' },
        { t: 'Se desplaza con G, Tr, T₀, C₀, Ī, πᵉ, x, X', n: 'Se desplaza con la política fiscal, la confianza, la inflación esperada, la prima de riesgo y las exportaciones.' },
        { t: 'G más expansivo; Tr más redistributivo', n: 'El gasto es más expansivo; las transferencias, más redistributivas.' },
        { t: 'ΔSP = tΔY − Δgasto', n: 'Y el saldo público cambia en t por el aumento de renta menos el aumento del gasto. En la próxima clase: el dinero, el BCE y la curva PM.' }
      ] }
    ] }
  ]
});
}
