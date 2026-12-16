{
const { Q, M } = A.LX;
A.lesson('macro', 1, {
  short: 'Macro y renta-gasto',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Macroeconomía · Tema 1', h: 'Qué estudia la macro y el modelo renta-gasto', sub: 'La pieza de base sobre la que se construye toda la asignatura', meta: 'Paradoja del ahorro · Keynes · indicadores · multiplicador · gráfico de 45º · estabilizadores',
        intro: 'Bienvenido a la primera clase de Macroeconomía. En este tema ponemos los cimientos de toda la asignatura: qué estudia la macro, con qué indicadores se mide la economía, y el primer modelo, el modelo renta-gasto, también llamado de 45 grados.' },
      { k: 'idea', label: 'La pregunta de toda la asignatura', text: '¿Qué pasa con la **renta (Y)**, el **consumo**, la **inversión**, el **tipo de interés** y el **saldo público** cuando algo cambia en la economía?', src: 'De «Cómo usar estos apuntes»',
        intro: 'Tus apuntes resumen la asignatura en una sola pregunta: qué pasa con la renta, el consumo, la inversión, el tipo de interés y el saldo público cuando algo cambia en la economía. Todo lo que hagamos este cuatrimestre sirve para responder a esa pregunta.' },
      { k: 'flow', h: 'El modelo se construye como un Lego', items: [
        { s: 'Tema 1', t: 'Renta-gasto', d: 'bienes, interés fijo', n: 'El modelo se construye poco a poco, como un Lego. En el tema 1, el modelo renta-gasto: el mercado de bienes con el tipo de interés fijo.' },
        { s: 'Tema 2', t: 'Curva IS', d: 'el interés entra en la inversión', n: 'En el tema 2 metemos el tipo de interés en la inversión, y sale la curva IS.' },
        { s: 'Tema 3', t: 'Curva PM', d: 'el BCE fija el interés', n: 'En el tema 3, el dinero y el banco central: sale la curva PM, porque el banco central fija el tipo de interés.' },
        { s: 'Tema 4', t: 'IS-PM', d: 'análisis de políticas', n: 'En el tema 4 juntamos las dos curvas en el modelo IS-PM, donde se analizan todas las políticas.' },
        { s: 'Tema 5', t: 'Macro y género', d: 'lo que no ven los modelos', n: 'El tema 5 mira qué no ven el PIB, la EPA y el propio modelo: la perspectiva de género.' },
        { s: 'Tema 6', t: 'Economía abierta', d: 'tipo de cambio', n: 'Y el tema 6 abre la economía al exterior, con el tipo de cambio.' }
      ] },
      { k: 'list', h: 'Dos avisos antes de empezar', items: [
        { t: 'Los exámenes antiguos del campus (2011-2018) usan **IS-LM**', d: 'Ahí el banco central controla la cantidad de dinero. Este curso usa **IS-PM**: el banco central fija el tipo de interés.', n: 'Dos avisos importantes de tus apuntes. Primero: los exámenes antiguos del campus, de 2011 a 2018, usan el modelo IS-LM, donde el banco central controla la cantidad de dinero. Este curso usa el IS-PM, donde el banco central fija el tipo de interés. Las preguntas de renta-gasto y de la IS te sirven tal cual; las de la LM, solo como contraste.' },
        { t: 'El truco para cualquier pregunta de examen', d: '1) qué curva se mueve · 2) **secuencia causal** con flechas · 3) gráfico · 4) resultados: Y, i, C, I, S, SP (y XN)', n: 'Segundo: el truco para cualquier pregunta. Uno, di qué curva se mueve y hacia dónde. Dos, escribe la secuencia causal con flechas. Tres, dibuja el gráfico. Y cuatro, da los resultados finales: renta, interés, consumo, inversión, ahorro y saldo público, y el saldo exterior si la economía es abierta. Lo vamos a practicar en todas las clases.' }
      ] }
    ] },
    { title: '1. Qué estudia la macro', scenes: [
      { k: 'compare', h: 'Micro y macro', cols: ['Micro', 'Macro'], items: [
        { l: 'Mira…', c: ['Un consumidor o una empresa', 'La economía **en su conjunto** y su evolución'], n: 'La microeconomía mira a un consumidor o a una empresa. La macroeconomía estudia la economía en su conjunto y cómo evoluciona en el tiempo.' },
        { l: 'Con…', c: ['Precios y cantidades de un mercado', 'Magnitudes **agregadas**: PIB, empleo, precios, saldo público y exterior'], n: 'Para eso usa magnitudes agregadas: el PIB, el empleo, los precios, el saldo público y el saldo exterior. Es decir, el resultado de sumar a todos.' }
      ] },
      { k: 'flow', h: 'La paradoja del ahorro', items: [
        { t: '↓Consumo', d: 'millones de familias ahorran más a la vez', n: 'Pero ojo: la macro no es la micro multiplicada por millones. El ejemplo de tus apuntes es la paradoja del ahorro. Ahorrar es sensato para una familia. Pero si millones de familias ahorran más a la vez, baja el consumo.' },
        { t: '↓Ventas', n: 'Si baja el consumo, bajan las ventas de las empresas.' },
        { t: '↓Producción', n: 'Con menos ventas, se produce menos.' },
        { t: '↓Empleo', n: 'Con menos producción, hace falta menos empleo.' },
        { t: '↓Renta', n: 'Y con menos empleo, baja la renta de todos.' }
      ], foot: 'Lo racional para uno puede ser malo para todos → hay que estudiar las **interrelaciones entre variables**.', outro: 'Conclusión: lo racional para uno puede ser malo para todos. Por eso la macro estudia las interrelaciones entre variables. Volveremos a esta paradoja al final de la clase, ya con el modelo.' },
      { k: 'compare', h: 'De dónde sale la macro', cols: ['Visión clásica (antes de 1930)', 'Keynes (Gran Depresión)'], items: [
        { l: 'Se mira…', c: ['La **oferta**: la oferta crea su propia demanda (**Ley de Say**)', 'La **insuficiencia de demanda agregada** a corto plazo'], n: 'Antes de 1930 dominaba la visión clásica. Miraba la oferta: la oferta crea su propia demanda, que es la ley de Say. Keynes, durante la Gran Depresión de los años treinta, cambia el foco: el problema es la insuficiencia de demanda agregada a corto plazo.' },
        { l: 'Precios y salarios', c: ['Flexibles: si cae la demanda, bajan y todo vuelve al equilibrio', '**No bajan** fácilmente → puede haber equilibrio **con paro**'], n: 'Para los clásicos, precios y salarios son flexibles: si cae la demanda, bajan y todo vuelve al equilibrio. Para Keynes no bajan fácilmente, así que la economía puede quedarse en un equilibrio con paro.' },
        { l: 'El dinero', c: ['**Neutral**: solo afecta a los precios', 'Se puede gestionar la DA con G y política monetaria'], n: 'Para los clásicos el dinero es neutral: solo afecta a los precios. Para Keynes se puede, y se debe, gestionar la demanda agregada con el gasto público y la política monetaria.' },
        { l: 'El Estado', c: ['Casi no interviene (defensa, justicia, infraestructuras)', 'Interviene: nacen las **políticas macroeconómicas**'], n: 'Y el Estado: para los clásicos casi no interviene, solo defensa, justicia e infraestructuras. Con Keynes, gobierno y banco central intervienen. Nacen las políticas macroeconómicas.' }
      ], foot: 'Keynes: _The General Theory_. Hicks (1937): modelo **IS-LM**, antecesor del IS-PM.', outro: 'Keynes publica la Teoría General, y en 1937 Hicks crea el modelo IS-LM, el antecesor del IS-PM que usamos nosotros.' },
      { k: 'compare', h: 'Largo plazo y corto plazo', cols: ['Largo plazo', 'Corto plazo'], items: [
        { l: 'Pregunta', c: ['¿Por qué España produce hoy mucho más que hace 50 años?', '¿Por qué un país con capacidad productiva entra en recesión?'], n: 'Hay dos horizontes. El largo plazo pregunta por qué España produce hoy mucho más que hace cincuenta años. El corto plazo pregunta por qué un país con capacidad productiva entra en recesión.' },
        { l: 'Mira', c: ['**PIB potencial** y su crecimiento', '**PIB efectivo** y sus fluctuaciones'], n: 'El largo plazo mira el PIB potencial y su crecimiento. El corto plazo mira el PIB efectivo y cómo fluctúa alrededor del potencial.' },
        { l: 'Depende de', c: ['Recursos y cambio técnico', 'Demanda agregada y políticas (fiscal y monetaria)'], n: 'El largo plazo depende de la cantidad de recursos y del cambio técnico. El corto plazo, de la demanda agregada y de las políticas fiscal y monetaria. Esta asignatura es, sobre todo, de corto plazo.' }
      ], foot: 'Analogía de tus apuntes: el PIB potencial es la **velocidad máxima** del coche; el efectivo, la velocidad a la que **va de verdad**.', outro: 'La analogía de tus apuntes: el PIB potencial es la velocidad máxima de un coche, y el PIB efectivo, la velocidad a la que va de verdad. A largo plazo nos preguntamos cómo hacer el motor más potente; a corto, por qué hoy vamos más lento de lo que podríamos.' },
      { k: 'graph', h: 'El ciclo económico', ax: { x: [0, 10], y: [0, 10], xl: 'tiempo', yl: 'PIB' },
        items: [
          { g: [{ ln: [[0, 3], [10, 8]], c: 'mute', dash: true, lab: 'potencial', w: 2.5 }], t: 'El **PIB potencial** crece de forma estable.', n: 'Mira el gráfico. La línea discontinua es el PIB potencial, que crece de forma estable.' },
          { g: [{ fn: 'poly', p: [3, .5], c: 'tc', r: [0, 10] }].map(() => ({ ln: Array.from({ length: 41 }, (_, k) => { const x = k / 4; return [x, 3 + .5 * x + 1.1 * Math.sin(x * 1.35)]; }), c: 'tc', lab: 'efectivo' })), t: 'El **PIB efectivo** oscila alrededor del potencial.', n: 'Y la línea de color es el PIB efectivo, que oscila a su alrededor. Ese vaivén es el ciclo económico.' },
          { g: [{ tx: 'expansión', at: [1.2, 6.4], c: 'green' }, { tx: 'recesión', at: [3.6, 2.2], c: 'red' }], t: '**Expansión**: crecen PIB, inversión, consumo y empleo; puede subir la inflación. **Recesión**: caen inversión, consumo y empleo; los precios no suelen bajar, solo crecen menos.', n: 'En la expansión crecen el PIB, la inversión, el consumo y el empleo, y puede subir la inflación. En la recesión caen la inversión, el consumo y el empleo; los precios no suelen bajar, solo crecen menos.' },
          { g: [], t: 'La política macro busca **suavizar** el ciclo: frenar expansiones (inflación) y empujar en recesiones (paro).', n: 'La política macroeconómica intenta suavizar el ciclo: frenar las expansiones para evitar inflación, y empujar en las recesiones para frenar el paro.' }
        ] },
      { k: 'flow', h: 'Los modelos de la asignatura', items: [
        { s: 'Mercado de bienes', t: 'Curva **IS**', n: 'Una teoría económica se apoya en modelos: simplificaciones útiles basadas en hipótesis. Sus predicciones valen si se cumplen las hipótesis. El mapa del curso es este: el mercado de bienes da la curva IS.' },
        { s: 'Mercado de dinero', t: 'Curva **PM**', n: 'El mercado de dinero da la curva PM.' },
        { s: 'Juntos', t: 'Modelo **IS-PM**', d: 'demanda agregada', n: 'Juntas forman el modelo IS-PM, que es un modelo de demanda agregada.' }
      ], foot: 'Fuera de este curso: el mercado de trabajo y la oferta agregada (OA-DA).', outro: 'El mercado de trabajo y la oferta agregada quedan fuera de este curso.' }
    ] },
    { title: '2. Objetivos e indicadores', scenes: [
      { k: 'table', h: 'Los cuatro objetivos de la política macro', cols: ['Objetivo', 'Qué se busca', 'Indicador'], items: [
        { c: ['Crecimiento económico', 'Más producción y renta', 'PIB real y su tasa de crecimiento'], n: 'La política macroeconómica persigue cuatro objetivos. El crecimiento económico, que se mide con el PIB real y su tasa de crecimiento.' },
        { c: ['Alto nivel de empleo', 'Más ocupación, menos paro', 'Tasa de ocupación y de paro (EPA)'], n: 'Un alto nivel de empleo, medido con las tasas de ocupación y de paro de la EPA.' },
        { c: ['Estabilidad de precios', 'Ni inflación alta ni deflación', 'Inflación (IPC); objetivo ≈ 2 %'], n: 'La estabilidad de precios, ni inflación alta ni deflación, medida con el IPC. El objetivo está alrededor del 2 por ciento.' },
        { c: ['Equilibrios macro', 'Evitar desequilibrios peligrosos', 'Saldo presupuestario, deuda pública, saldo exterior'], n: 'Y los equilibrios macro: evitar desequilibrios peligrosos en el saldo presupuestario, la deuda pública y el saldo exterior.' }
      ] },
      { k: 'cards', h: 'Matices que caen en el examen', cols: 2, items: [
        { t: 'Crecimiento ≠ bienestar', d: 'Debe ser sostenible, compatible con el medio ambiente y reducir la desigualdad.', n: 'Cuatro matices. Primero: crecimiento no es lo mismo que bienestar. Debe ser sostenible, compatible con el medio ambiente y reducir la desigualdad.' },
        { t: 'Y = N × p', d: 'Mucha productividad: poco empleo pero de calidad. Poca productividad: mucho empleo, peor pagado. Crear empleo no siempre baja el paro: depende de la población activa.', n: 'Segundo, el empleo. La producción es empleo por productividad. Si se crece con mucha productividad se crea poco empleo, pero de calidad; con poca productividad, mucho empleo pero peor pagado. Y crear empleo no siempre baja el paro: depende de la población activa.' },
        { t: 'Precios estables', d: 'Protegen el salario real (W/P), las pensiones, la competitividad y la planificación. Inflación **de demanda** o **de oferta** (energía, cosechas, guerras); el BC responde igual: subiendo tipos.', n: 'Tercero, los precios estables protegen el salario real y las pensiones, la competitividad frente al exterior y la planificación de familias y empresas. La inflación puede ser de demanda, cuando la demanda crece demasiado, o de oferta, por shocks como la energía, malas cosechas o guerras. Aunque la causa sea de oferta, los bancos centrales responden igual: subiendo tipos.' },
        { t: 'Los objetivos chocan', d: '↑G → ↑Y y ↑empleo, pero ↓SP, ↑IM y, si dura, inflación. Si el BC sube tipos contra la inflación: ↓I → ↓DA → ↓Y y empleo.', n: 'Y cuarto, los objetivos chocan entre sí. Si sube el gasto público, sube la renta y el empleo, pero empeora el saldo público, suben las importaciones y, si dura, aparece inflación. Y si el banco central sube los tipos para bajar la inflación, cae la inversión, la demanda, la renta y el empleo.' }
      ] },
      { k: 'key', term: 'PIB', alt: 'Producte Interior Brut', def: 'Valor **monetario** de los bienes y servicios **finales** producidos **dentro** de un país durante un **periodo**.',
        intro: 'Primera definición de examen: el PIB. Es el valor monetario de los bienes y servicios finales producidos dentro de un país durante un periodo. Cada palabra cuenta.',
        items: [
          { t: '**Monetario**: para poder sumar cosas distintas', n: 'Monetario, para poder sumar cosas distintas: coches y cortes de pelo.' },
          { t: '**Finales**: para no contar dos veces los intermedios', n: 'Finales, para no contar dos veces los bienes intermedios.' },
          { t: '**Dentro**: importa dónde se produce, no la nacionalidad', n: 'Dentro, porque importa dónde se produce, no la nacionalidad de quien produce.' },
          { t: '**Periodo**: es una variable **flujo** (trimestre o año)', n: 'Y durante un periodo: el PIB es una variable flujo, de un trimestre o de un año.' },
          { t: 'Nominal (precios de cada año) · **real** (quita el efecto precios: volumen)', n: 'El PIB nominal va a precios de cada año, así que cambia si cambian las cantidades o los precios. El real quita el efecto de los precios y mide el volumen. La tasa de crecimiento se calcula siempre con el PIB real.' }
        ] },
      { k: 'calc', h: 'La EPA con números (ejercicio A1)', given: ['Población en edad de trabajar: **40 M**', 'Ocupados: **21 M**', 'Parados: **2,5 M**'], items: [
        { d: 'Activos = ocupados + parados', t: '21 + 2,5 = **23,5 M**', n: 'Vamos con la EPA, con el ejercicio A1 de tus apuntes. La población en edad de trabajar se divide en activos, que son ocupados más parados, e inactivos, que ni trabajan ni buscan. Datos: 40 millones en edad de trabajar, 21 millones de ocupados y 2,5 de parados. Los activos son 21 más 2,5: 23,5 millones.' },
        { d: 'Tasa de actividad = activos / pob. en edad de trabajar', t: '23,5 / 40 = **58,75 %**', n: 'La tasa de actividad es activos entre población en edad de trabajar: 23,5 entre 40, un 58,75 por ciento.' },
        { d: 'Tasa de ocupación = ocupados / pob. en edad de trabajar', t: '21 / 40 = **52,5 %**', n: 'La tasa de ocupación es ocupados entre población en edad de trabajar: 21 entre 40, un 52,5 por ciento.' },
        { d: 'Tasa de paro = parados / **población activa**', t: '2,5 / 23,5 = **10,64 %**', n: 'Y la tasa de paro, atención, se calcula sobre la población activa, no sobre la población en edad de trabajar: 2,5 entre 23,5, un 10,64 por ciento.' }
      ], res: 'Ocupación + paro ≠ 100: tienen **denominadores distintos**.', outro: 'Trampa típica: la tasa de ocupación y la de paro no suman cien, porque tienen denominadores distintos.' },
      { k: 'calc', h: 'Inflación, déficit y deuda (A2 y A3)', given: ['IPC: de **110** a **114,4**', 'Déficit: del **4 %** al **2 %** del PIB'], items: [
        { d: 'Inflación = (IPCt − IPCt−1) / IPCt−1 × 100', t: '(114,4 − 110) / 110 × 100 = **4 %**', n: 'La inflación es el aumento generalizado y sostenido del nivel de precios, medido con el IPC. Si el IPC pasa de 110 a 114,4, la inflación es 4,4 entre 110 por cien: un 4 por ciento.' },
        { d: 'Si al año siguiente la inflación baja al 2 %…', t: 'Los precios **siguen subiendo**, solo más despacio', n: 'Si al año siguiente la inflación baja al 2 por ciento, ¿han bajado los precios? No. Siguen subiendo, solo que más despacio. Para que bajen, la inflación tendría que ser negativa: eso es deflación.' },
        { d: 'Déficit = **flujo** (un año) · deuda = **stock** (acumulada)', t: 'Si el déficit baja del 4 % al 2 %, la deuda **sigue creciendo**', n: 'Lo mismo con el déficit y la deuda. El déficit es un flujo, de un año; la deuda es un stock, lo acumulado. Si el déficit baja del 4 al 2 por ciento del PIB, la deuda sigue creciendo, solo que más despacio. Como porcentaje del PIB solo bajaría si el PIB nominal crece más rápido que la deuda.' },
        { d: 'En el modelo', t: 'SP = T − G − Tr · XN = X − IM', n: 'En el modelo simplificamos: el saldo público es impuestos menos gasto menos transferencias, y el saldo exterior son las exportaciones netas, exportaciones menos importaciones.' }
      ] },
      { k: 'stats', h: 'España en 2025 (diapositivas de clase)', cols: 3, items: [
        { v: '+2,8 %', l: 'PIB real', s: 'zona euro: 1,4 %', n: 'Una foto de España en 2025, según las diapositivas de clase. El PIB real creció un 2,8 por ciento, el doble que la zona euro.' },
        { v: '10,5 %', l: 'Paro', s: 'zona euro: 6,3 %', n: 'Pero el paro, un 10,5 por ciento, está muy por encima del 6,3 de la zona euro.' },
        { v: '2,7 %', l: 'Inflación', n: 'La inflación, un 2,7 por ciento.' },
        { v: '−2,4 %', l: 'Saldo público (% PIB)', n: 'El saldo público, un déficit del 2,4 por ciento del PIB.' },
        { v: '100,7 %', l: 'Deuda pública (% PIB)', s: 'zona euro: 87,8 %', n: 'La deuda pública, un 100,7 por ciento del PIB, frente al 87,8 de la zona euro.' },
        { v: '+2,8 %', l: 'Cuenta corriente (% PIB)', n: 'Y un superávit por cuenta corriente del 2,8 por ciento del PIB.' }
      ] },
      M('Un país tiene 30 M en edad de trabajar, 18 M de ocupados y 2 M de parados. ¿Cuál es la tasa de paro?', ['6,67 %', '10 %', '11,1 %', '60 %'], 1, 'Activos = 18 + 2 = 20 M. Paro = 2 / 20 = **10 %**. El 6,67 % sale de dividir entre la población en edad de trabajar, que es el error típico.', { x: true, nq: 'Ahora tú, con un ejercicio mío que no está en tus apuntes. Un país tiene 30 millones en edad de trabajar, 18 millones de ocupados y 2 de parados. ¿Cuál es la tasa de paro? a: 6,67 por ciento. b: 10 por ciento. c: 11,1 por ciento. d: 60 por ciento.', na: 'La correcta es la b. Los activos son 18 más 2, 20 millones. La tasa de paro es 2 entre 20: un 10 por ciento. El 6,67 sale de dividir entre la población en edad de trabajar, que es justo el error típico.' })
    ] },
    { title: '3. El modelo renta-gasto', scenes: [
      { k: 'key', term: 'Y = DA', alt: 'model renda-despesa · modelo de 45º', def: '**Las empresas producen lo que se les demanda.** La renta de equilibrio iguala producción y demanda agregada.',
        intro: 'Entramos en el modelo renta-gasto. Su idea central cabe en una frase: las empresas producen lo que se les demanda. La renta de equilibrio es la que iguala la producción con la demanda agregada: Y igual a DA.',
        items: [{ t: 'DA = C + I + G + X − IM', n: 'La demanda agregada tiene cinco componentes: consumo, inversión, gasto público, exportaciones, menos importaciones.' }] },
      { k: 'cards', h: 'Hipótesis del modelo (si no se cumplen, no vale)', cols: 3, items: [
        { t: 'Oferta agregada ilimitada', d: 'Hay capacidad productiva de sobra.', n: 'El modelo tiene tres hipótesis, y si no se cumplen, el modelo no vale. Primera: la oferta agregada es ilimitada; hay capacidad de sobra.' },
        { t: 'Precios y salarios fijos', n: 'Segunda: precios y salarios fijos.' },
        { t: 'Sin dinero ni tipo de interés', d: 'La inversión es fija.', n: 'Tercera: no hay dinero ni tipo de interés, así que la inversión es fija. Esta hipótesis la quitaremos en el tema 2.' }
      ], foot: 'Agentes: hogares, empresas, sector público y sistema financiero, conectados por el flujo circular de la renta.', outro: 'Los agentes son los hogares, que trabajan, consumen, ahorran y pagan impuestos; las empresas, que producen, invierten y pagan salarios; el sector público, que cobra impuestos, gasta y da transferencias; y el sistema financiero, que recoge depósitos y presta. Se relacionan en los mercados de trabajo, de bienes y financiero: el flujo circular de la renta.' },
      { k: 'formula', h: 'Paso 1 · Economía cerrada sin sector público', f: ['C', '=', 'C₀', '+', 'c·Y'], cols: 3,
        intro: 'Construimos el modelo en tres pasos. Paso uno: economía cerrada y sin sector público. La demanda agregada es solo consumo más inversión. Y el consumo es C igual a C cero más c por Y.',
        items: [
          { p: 2, tag: 'consumo autónomo', t: 'C₀', d: 'Lo que consumes aunque tu renta sea cero.', n: 'C cero es el consumo autónomo: lo que consumes aunque tu renta sea cero.' },
          { p: 4, tag: 'PMgC', t: 'c · propensión marginal a consumir', d: 'Entre 0 y 1: de cada euro extra de renta, cuánto gastas.', n: 'c minúscula es la propensión marginal a consumir, entre cero y uno: de cada euro extra de renta, cuánto gastas. Si c es 0,8, de cada euro extra gastas 80 céntimos.' },
          { p: 4, tag: 'PMgS', t: 's = 1 − c', d: 'Lo que no gastas, lo ahorras.', n: 'Lo que no gastas lo ahorras: la propensión marginal a ahorrar es uno menos c.' }
        ] },
      { k: 'calc', h: 'De Y = DA al multiplicador', items: [
        { d: 'Inversión fija', t: 'I = I₀', n: 'La inversión, de momento, es fija: I cero.' },
        { d: 'Equilibrio', t: 'Y = C₀ + c·Y + I₀', n: 'En equilibrio, la renta es igual a la demanda: Y igual a C cero más c por Y más I cero.' },
        { d: 'Pasamos c·Y a la izquierda', t: 'Y − c·Y = C₀ + I₀ → Y(1 − c) = C₀ + I₀', n: 'Pasamos c por Y a la izquierda y sacamos factor común: Y por uno menos c es igual a C cero más I cero.' },
        { d: 'Despejamos', t: 'Y = $\\frac{1}{1-c}$ (C₀ + I₀)', n: 'Y despejamos: Y es igual a uno entre uno menos c, por el gasto autónomo.' }
      ], res: 'Multiplicador: α = $\\frac{1}{1-c}$', outro: 'Ese uno entre uno menos c es el multiplicador, alfa. Dice cuánto sube la renta por cada euro extra de gasto autónomo.' },
      { k: 'example', h: '¿Por qué el multiplicador es mayor que 1?', label: 'Ejemplo de tus apuntes · c = 0,8', items: [
        { t: 'El Estado encarga **100 €** de obras: el constructor ingresa 100', n: '¿Por qué el multiplicador es mayor que uno? Porque tu gasto es la renta de otro, que a su vez gasta una parte. Con c igual a 0,8: el Estado encarga 100 euros de obras. El constructor ingresa 100.' },
        { t: 'El constructor gasta **80** (el 80 %) → otro ingresa 80', n: 'El constructor gasta el 80 por ciento: 80 euros, que son la renta de otra persona.' },
        { t: 'Ese gasta **64** → luego **51,2** → …', n: 'Esa persona gasta el 80 por ciento de 80, que son 64. La siguiente, 51,2. Y así sucesivamente.' },
        { t: 'Cada ronda es más pequeña: una parte **se ahorra** y se escapa del circuito', n: 'Cada ronda es más pequeña porque una parte se ahorra, se escapa del circuito.' }
      ], res: '100 × $\\frac{1}{1-0{,}8}$ = 100 × 5 = **500 €**', outro: 'La suma de todas las rondas es 100 por uno entre uno menos 0,8, es decir, 100 por 5: 500 euros. Cien euros de gasto acaban generando quinientos de renta.' },
      { k: 'graph', h: 'El gráfico de 45º (cruz keynesiana)', ax: { x: [0, 10], y: [0, 10], xl: 'Y', yl: 'DA' },
        items: [
          { g: [{ ln: [[0, 0], [9.6, 9.6]], c: 'mute', w: 2.5, lab: '45º: DA = Y', dx: -150, dy: -14 }], t: 'La **bisectriz de 45º** son todos los puntos donde DA = Y.', n: 'Ahora, el gráfico. Eje vertical, demanda agregada; eje horizontal, renta. La bisectriz de 45 grados son todos los puntos donde la demanda es igual a la renta.' },
          { g: [{ ln: [[0, 2], [10, 8]], c: 'tc', lab: 'DA₀', dx: -40, dy: 26 }, { pt: [0, 2], c: 'tc', r: 5, lab: 'gasto autónomo', dx: 10, dy: 22 }], t: 'La recta **DA = C₀ + I + cY** corta el eje en el gasto autónomo y tiene pendiente **c < 1** (más plana que la de 45º).', n: 'La recta de demanda agregada corta el eje vertical en el gasto autónomo y tiene pendiente c, menor que uno. Por eso es más plana que la de 45 grados.' },
          { g: [{ pt: [5, 5], c: 'tc', guide: true, gx: 'Y₀', lab: 'E₀', dx: -36, dy: -10 }], t: 'El **equilibrio** está en el cruce.', n: 'El equilibrio está donde se cruzan: ahí la producción es igual a la demanda.' },
          { g: [{ ln: [[0, 3], [10, 9]], c: 'acc', lab: 'DA₁', dx: -40, dy: -14 }, { ar: [[1.2, 2.75], [1.2, 3.7]], c: 'acc', lab: '↑I', dx: 10, dy: 6 }], t: 'Si sube I, la DA se desplaza **en paralelo hacia arriba**.', n: 'Si sube la inversión, la recta de demanda se desplaza en paralelo hacia arriba.' },
          { g: [{ pt: [7.5, 7.5], c: 'acc', guide: true, gx: 'Y₁', lab: 'E₁', dx: -36, dy: -10 }, { ar: [[5, .6], [7.5, .6]], c: 'acc', lab: 'ΔY > ΔI', dx: -40, dy: -10 }], t: 'La renta sube **más** que I: **ΔY > ΔI**. Es el multiplicador en el dibujo.', n: 'Y el nuevo equilibrio está mucho más a la derecha: la renta sube más que la inversión. Eso es el multiplicador dibujado.' }
        ] },
      { k: 'flow', h: 'Ahorro e inversión: ¿quién manda?', items: [
        { t: '↑Expectativas', n: 'En equilibrio, el ahorro es igual a la inversión. La visión habitual dice que sin ahorro previo no hay inversión. El curso defiende lo contrario mirando el ajuste. Si la inversión supera al ahorro, la demanda supera a la producción, las empresas producen más, sube la renta y sube el ahorro hasta igualar la inversión. La causalidad empieza en las expectativas.' },
        { t: '↑I', n: 'Mejores expectativas de beneficio hacen subir la inversión.' },
        { t: '↑Y', n: 'La inversión hace subir la renta.' },
        { t: '↑S', n: 'Y la renta hace subir el ahorro.' }
      ], foot: 'Causalidad **↑I → ↑Y → ↑S** (no ↑S → ↑I). La inversión se financia con **creación de dinero/deuda** (Tema 3), no con ahorro previo.', outro: 'Así que la causalidad va de la inversión al ahorro, no al revés. La inversión se financia con creación de dinero y deuda, como veremos en el tema 3, no con un ahorro previo.' }
    ] },
    { title: '4. Sector público y economía abierta', scenes: [
      { k: 'formula', h: 'Paso 2 · Con sector público: la renta disponible', f: ['Yd', '=', '(1 − t)Y', '−', 'T₀', '+', 'Tr'], cols: 3,
        intro: 'Paso dos: metemos el sector público. Aparecen los impuestos, T igual a T cero más t por Y, el gasto público G y las transferencias Tr, como pensiones y subsidios. Ahora el consumo depende de la renta disponible.',
        items: [
          { p: 2, tag: 'impuesto proporcional', t: 't', d: 'Tipo impositivo sobre la renta.', n: 't es el tipo impositivo: una parte de cada euro de renta se va en impuestos.' },
          { p: 4, tag: 'impuesto fijo', t: 'T₀', d: 'Parte fija de los impuestos.', n: 'T cero es la parte fija de los impuestos.' },
          { p: 6, tag: 'transferencias', t: 'Tr', d: 'Pensiones, subsidios: dinero que va a las familias.', n: 'Y Tr son las transferencias, dinero que va a las familias, que suma a su renta disponible.' }
        ] },
      { k: 'formula', h: 'El multiplicador con sector público', f: ['Y', '=', '$\\frac{1}{1-c(1-t)}$', '·', '(C₀ + I₀ + **G** + **c**Tr − **c**T₀)'], cols: 3,
        intro: 'Metiendo esa renta disponible en el consumo y resolviendo igual que antes, sale esta expresión.',
        items: [
          { p: 2, tag: 'α', t: 'El tipo t **reduce** el multiplicador', d: 'Cada ronda se escapa también vía impuestos.', n: 'El multiplicador es ahora uno entre uno menos c por uno menos t. El tipo impositivo reduce el multiplicador, porque en cada ronda una parte se escapa también vía impuestos.' },
          { p: 4, tag: 'clave', t: '**G entra entero**', d: 'Tr y T₀ entran **multiplicados por c**: la familia solo gasta una parte.', c: 'hi', n: 'Y fíjate en lo más importante: el gasto público G entra entero en el gasto autónomo, pero las transferencias y los impuestos fijos entran multiplicados por c, porque la familia solo gasta una parte de lo que recibe.' },
          { p: 0, tag: 'saldo público', t: 'SP = T₀ + tY − G − Tr', d: 'Relación: S + T = I + G + Tr', n: 'El saldo presupuestario es T cero más t por Y, menos G, menos Tr. Y se cumple que ahorro más impuestos es igual a inversión más gasto más transferencias.' }
        ] },
      { k: 'calc', h: 'Ejercicio B1 de tus apuntes', given: ['C = 100 + 0,8·Yd', 'I = 200 · G = 150', 'Tr = 50 · T₀ = 50 · t = 0,25'], items: [
        { d: 'Multiplicador', t: 'α = 1 / [1 − 0,8·0,75] = 1 / 0,4 = **2,5**', n: 'Vamos con el ejercicio B1 de tus apuntes. Consumo, 100 más 0,8 por la renta disponible. Inversión 200, gasto 150, transferencias 50, impuesto fijo 50 y tipo 0,25. El multiplicador: uno entre uno menos 0,8 por 0,75. 0,8 por 0,75 es 0,6, uno menos 0,6 es 0,4, y uno entre 0,4 es 2,5.' },
        { d: 'Gasto autónomo', t: 'A = 100 + 200 + 150 + 0,8·50 − 0,8·50 = **450**', n: 'El gasto autónomo: 100 más 200 más 150, más 0,8 por 50 de transferencias, menos 0,8 por 50 de impuestos fijos. Esos dos últimos se anulan: 450.' },
        { d: 'Renta', t: 'Y = 2,5 · 450 = **1.125**', n: 'La renta de equilibrio es 2,5 por 450: 1.125.' },
        { d: 'Renta disponible, consumo y ahorro', t: 'Yd = 843,75 · C = **775** · S = **68,75**', n: 'La renta disponible es 0,75 por 1.125, menos 50, más 50: 843,75. El consumo, 100 más 0,8 por 843,75: 775. Y el ahorro, renta disponible menos consumo: 68,75.' },
        { d: 'Saldo público', t: 'SP = 50 + 0,25·1.125 − 150 − 50 = **+131,25**', n: 'El saldo presupuestario: 50 más 281,25, menos 150, menos 50: un superávit de 131,25.' },
        { d: 'Si G sube 100', t: 'ΔY = 2,5·100 = **+250** · ΔSP = 0,25·250 − 100 = **−37,5**', n: 'Y si el gasto sube en 100, la renta sube 2,5 por 100: 250. El saldo cambia en t por el aumento de renta menos el aumento del gasto: 62,5 menos 100, menos 37,5.' }
      ], res: 'El SP empeora, pero **mucho menos** que los 100 de gasto: la mayor renta recauda más.', outro: 'El saldo empeora, pero mucho menos que los cien de gasto, porque la mayor renta genera más recaudación. Esta idea va a salir una y otra vez.' },
      { k: 'formula', h: 'Paso 3 · Economía abierta', f: ['α', '=', '$\\frac{1}{1-c(1-t)+m}$'], cols: 2,
        intro: 'Paso tres: abrimos la economía. Las exportaciones son fijas, porque dependen de la renta del exterior. Las importaciones son m por Y, donde m es la propensión marginal a importar: la parte de cada euro que se va a productos de fuera.',
        items: [
          { p: 2, tag: 'propensión a importar', t: 'Cuanto más importa un país, **menor** es su multiplicador', d: 'Parte del gasto «se va fuera».', n: 'Ahora el multiplicador lleva m sumando en el denominador. Cuanto más importa un país, menor es su multiplicador, porque parte del gasto se va fuera.' },
          { p: 0, tag: 'relación clave', t: 'X − IM = (S − I) + (T − G)', d: 'Déficit exterior = el ahorro privado más el saldo público no cubren la inversión.', n: 'Y una relación clave: el saldo exterior es igual al ahorro privado menos la inversión, más el saldo público. Si un país tiene déficit exterior es porque su ahorro privado más el saldo público no llega a cubrir su inversión.' }
        ] },
      { k: 'calc', h: 'Ejercicio B2: la misma economía, abierta', given: ['Datos de B1', 'X = 150 · IM = 0,1·Y'], items: [
        { d: 'Multiplicador', t: 'α = 1 / [1 − 0,6 + 0,1] = 1 / 0,5 = **2**', n: 'Ejercicio B2: la economía de B1 se abre, con exportaciones de 150 e importaciones de 0,1 por Y. El multiplicador: uno entre uno menos 0,6 más 0,1, es decir, uno entre 0,5: 2.' },
        { d: 'Renta y saldo exterior', t: 'Y = 2 · (450 + 150) = **1.200** · XN = 150 − 120 = **+30**', n: 'La renta: 2 por 450 más 150 de exportaciones: 1.200. El saldo exterior: 150 menos 0,1 por 1.200, que son 120: superávit de 30.' },
        { d: 'Saldo público', t: 'SP = 50 + 300 − 150 − 50 = **+150**', n: 'El saldo público: 50 más 300 menos 150 menos 50: 150.' },
        { d: 'Si G sube 100', t: 'ΔY = 2·100 = **+200** (antes +250)', n: 'Y si el gasto sube 100, la renta sube 200, frente a 250 en la economía cerrada.' }
      ], res: 'Cuanto más abierta la economía, **menor el multiplicador**.', outro: 'Parte del gasto se va en importaciones. Cuanto más abierta la economía, menor el multiplicador.' }
    ] },
    { title: '5. Tres ideas que caen siempre', scenes: [
      { k: 'cards', h: '1 · Estabilizadores automáticos', cols: 2, items: [
        { t: 'Qué son', d: 'Partidas fiscales que se mueven **solas** con el ciclo y lo suavizan, sin que nadie decida nada.', c: 'def', n: 'Tres ideas que caen siempre. La primera: los estabilizadores automáticos. Son partidas fiscales que se mueven solas con el ciclo y lo suavizan, sin que nadie tome ninguna decisión.' },
        { t: 'Impuestos (tY)', d: 'Recaudan más en expansión (frenan) y menos en recesión (alivian).', n: 'Los impuestos proporcionales recaudan más en las expansiones, y eso frena, y menos en las recesiones, y eso alivia.' },
        { t: 'Subsidios de paro', d: 'Suben en recesión y bajan en expansión.', n: 'Los subsidios de paro suben en las recesiones y bajan en las expansiones.' },
        { t: 'Resultado', d: 'El SP **empeora solo** en recesión y **mejora solo** en expansión.', c: 'hi', n: 'Resultado: el saldo público empeora solo en las recesiones y mejora solo en las expansiones.' }
      ] },
      { k: 'calc', h: '2 · Multiplicador del presupuesto equilibrado', given: ['¿Se puede subir Y sin empeorar el déficit?', 'Sí: **ΔG = ΔT** (impuestos fijos)'], items: [
        { d: 'Efecto de G menos efecto de T', t: 'ΔY = $\\frac{1}{1-c}$ΔG − $\\frac{c}{1-c}$ΔT', n: 'Segunda idea: el multiplicador del presupuesto equilibrado. ¿Se puede subir la renta sin empeorar el déficit? Sí: subiendo el gasto y los impuestos en la misma cuantía. Con impuestos fijos, el efecto es el del gasto, uno entre uno menos c, menos el de los impuestos, c entre uno menos c.' },
        { d: 'Como ΔG = ΔT', t: 'ΔY = $\\frac{1-c}{1-c}$ΔG = **ΔG**', n: 'Como los dos cambios son iguales, queda uno menos c entre uno menos c: uno. La renta sube exactamente lo que sube el gasto.' },
        { d: 'Ejercicio B3: c = 0,75, ΔG = ΔT = 40', t: 'ΔY = 4·40 − 3·40 = 160 − 120 = **+40**', n: 'En el ejercicio B3 de tus apuntes, con c igual a 0,75 y subidas de 40: el gasto suma 4 por 40, 160; los impuestos restan 3 por 40, 120. La renta sube 40. Multiplicador uno.' },
        { d: '¿Y con transferencias en vez de G?', t: 'ΔY = 4·0,75·40 − 4·0,75·40 = **0**', n: '¿Y si en vez del gasto subieran las transferencias? No funciona: transferencias e impuestos entran los dos multiplicados por c, y se anulan. La renta no cambia.' }
      ], res: 'Funciona porque **G entra entero** y T solo resta **c** veces. Solo con G, no con Tr.' },
      { k: 'calc', h: '3 · Paradoja del ahorro (ejercicio B4)', given: ['Economía de B1', 'c baja de **0,8** a **0,75**'], items: [
        { d: 'Nuevo multiplicador', t: 'α = 1 / [1 − 0,75·0,75] = 1 / 0,4375 ≈ **2,286**', n: 'Tercera idea, la paradoja del ahorro, ahora con números. En la economía de B1, las familias quieren ahorrar más y la propensión a consumir baja de 0,8 a 0,75. El multiplicador baja a uno entre 0,4375, unos 2,286.' },
        { d: 'Gasto autónomo', t: 'A = 450 (Tr y T₀ se siguen anulando)', n: 'El gasto autónomo sigue en 450, porque transferencias e impuestos fijos se siguen anulando.' },
        { d: 'Nueva renta', t: 'Y ≈ 2,286 · 450 ≈ **1.028,6** (antes 1.125)', n: 'La renta cae a unos 1.028,6, frente a los 1.125 de antes.' }
      ], res: 'Si todos ahorran más: ↓c → ↓α → ↓Y. Con menos renta, el ahorro total puede **no subir**.', outro: 'Al querer ahorrar más, cae el consumo, la demanda y la renta. Y con menos renta, el ahorro total puede no subir. Lo racional para cada familia es malo para el conjunto: la paradoja del ahorro, o de la austeridad.' }
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      { k: 'exam', items: [
        { t: 'Definición de **PIB** palabra por palabra: monetario, finales, dentro, periodo (flujo).', n: 'Para el examen. La definición de PIB, palabra por palabra.' },
        { t: 'Tasas de la EPA: el paro va sobre **activos**; paro + ocupación ≠ 100.', n: 'Las tasas de la EPA, recordando que el paro se calcula sobre los activos.' },
        { t: 'Inflación que baja ≠ precios que bajan · déficit que baja ≠ deuda que baja.', n: 'Que baje la inflación no significa que bajen los precios, y que baje el déficit no significa que baje la deuda.' },
        { t: 'Multiplicadores: $\\frac{1}{1-c}$ · $\\frac{1}{1-c(1-t)}$ · $\\frac{1}{1-c(1-t)+m}$', n: 'Los tres multiplicadores: sin sector público, con sector público y en economía abierta.' },
        { t: '**G** entra entero; **Tr** y **T₀** multiplicados por c. ΔSP = tΔY − ΔG.', n: 'Que el gasto entra entero y transferencias e impuestos multiplicados por c. Y que el saldo cambia en t por el aumento de renta menos el aumento de gasto.' },
        { t: 'Estabilizadores automáticos, presupuesto equilibrado (multiplicador = 1) y paradoja del ahorro.', n: 'Y las tres ideas: estabilizadores automáticos, presupuesto equilibrado y paradoja del ahorro.' }
      ] },
      { k: 'errors', items: [
        { bad: 'La tasa de paro = parados / población en edad de trabajar.', good: 'Parados / **población activa**.', n: 'Errores habituales. Calcular el paro sobre la población en edad de trabajar: es sobre la activa.' },
        { bad: 'Si el déficit baja, la deuda baja.', good: 'La deuda sigue creciendo mientras haya déficit (flujo vs stock).', n: 'Pensar que si baja el déficit, baja la deuda. Mientras haya déficit, la deuda sigue creciendo.' },
        { bad: 'Subir Tr y T en la misma cuantía sube la renta.', good: 'El presupuesto equilibrado **solo funciona con G**: con Tr el efecto es 0.', n: 'Aplicar el presupuesto equilibrado a las transferencias. Solo funciona con el gasto.' },
        { bad: 'Hace falta ahorro previo para invertir.', good: 'En el curso: ↑I → ↑Y → ↑S; la inversión se financia con creación de dinero.', n: 'Y decir que hace falta ahorro previo para invertir. En este curso, la inversión hace subir la renta y la renta hace subir el ahorro.' }
      ] },
      M('Con c = 0,8 y sin sector público, el gasto en obras sube 100. ¿Cuánto sube la renta?', ['80', '100', '400', '500'], 3, 'α = 1/(1 − 0,8) = 5 → ΔY = 5 · 100 = **500**.'),
      M('Una reducción del tipo impositivo t…', ['Reduce el multiplicador', 'Aumenta el multiplicador', 'No afecta al multiplicador', 'Solo cambia el gasto autónomo'], 1, 'α = 1/[1 − c(1 − t)]: si t baja, el denominador baja y **α sube**. Se escapa menos renta vía impuestos en cada ronda.'),
      M('El multiplicador del presupuesto equilibrado (ΔG = ΔT, impuestos fijos) vale…', ['0', '1', '1/(1 − c)', 'c/(1 − c)'], 1, 'ΔY = ΔG: el multiplicador es **1** (pregunta 10 del test de tus apuntes).'),
      Q('¿Por qué, al subir G en 100, el saldo público empeora menos de 100?', 'Porque la mayor renta genera más recaudación: **ΔSP = tΔY − ΔG**. En B1: 0,25 · 250 − 100 = −37,5.', { rv: true, na: 'Porque al subir la renta se recauda más. El saldo cambia en t por el aumento de renta, menos el aumento del gasto. En el ejercicio B1: 0,25 por 250, menos 100: menos 37,5.' }),
      Q('Explica la paradoja del ahorro con la secuencia causal.', 'Todos ahorran más: ↑s, ↓c → ↓C → ↓DA → ↓Y (baja α). Con menos renta, el ahorro total puede no subir.', { rv: true }),
      { k: 'recap', core: 'Tema 1', items: [
        { t: 'Macro = economía en su conjunto; paradoja del ahorro', n: 'Recapitulemos el tema 1. La macro estudia la economía en su conjunto, y la paradoja del ahorro muestra que no es la micro multiplicada.' },
        { t: 'Keynes: insuficiencia de DA; equilibrio con paro', n: 'Keynes pone el foco en la insuficiencia de demanda y en el equilibrio con paro.' },
        { t: 'Indicadores: PIB, EPA, IPC, SP, deuda, XN', n: 'Los indicadores: PIB, EPA, IPC, saldo público, deuda y saldo exterior.' },
        { t: 'Y = DA; α = 1/(1 − c)', n: 'El modelo renta-gasto: Y igual a DA y el multiplicador.' },
        { t: 'Con t y m, el multiplicador se reduce', n: 'Con impuestos e importaciones, el multiplicador se reduce.' },
        { t: 'Estabilizadores · presupuesto equilibrado · paradoja', n: 'Y las tres ideas estrella. En la próxima clase metemos el tipo de interés en la inversión y nace la curva IS.' }
      ] }
    ] }
  ]
});
}
