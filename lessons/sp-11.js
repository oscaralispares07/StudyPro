{
const { Q, M } = A.LX;
A.lesson('sp', 11, {
  short: 'Externalidades',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Sector Público · Tema 11', h: 'Las externalidades y el medio ambiente', sub: 'Costes y beneficios que nadie paga', meta: 'Tipos · sobreoferta y suboferta · Coase · Pigou · tasas y permisos · regulación · fábrica y pescador · Práctica 7',
        intro: 'Undécima clase: las externalidades. Es el quinto ejercicio fijo del examen, junto con excedentes, monopolio, Gini y bien público.' },
      { k: 'key', term: 'Externalidad', def: 'Tus acciones imponen a otros un **coste** o les dan un **beneficio** **no internalizado**: no compensas por el daño ni te pagan por el favor.', items: [
        { t: 'El vecino que hace fiesta hasta las 4 no te paga por tu noche sin dormir', n: 'Hay una externalidad cuando tus acciones imponen a otros un coste o les dan un beneficio no internalizado: no compensas por el daño ni te pagan por el favor. Ejemplo: el vecino que hace fiesta hasta las cuatro no te paga por tu noche sin dormir.' }
      ] }
    ] },
    { title: '1. Tipos y consecuencias', scenes: [
      { k: 'table', h: 'Los cuatro tipos (P = privado, S = social)', cols: ['', 'Lado del coste', 'Lado del beneficio'], items: [
        { c: ['**Negativa**', 'PMgC < SMgC (de la **producción**): producción contaminante, granjas, plaguicidas', 'PMgB > SMgB (del **consumo**): beber en exceso, fumar, congestión'], n: 'Los cuatro tipos. P es privado y S social. Negativa del lado del coste: el coste marginal privado es menor que el social. Es una externalidad negativa de la producción: producción contaminante, granjas, plaguicidas. Negativa del lado del beneficio: el beneficio privado es mayor que el social. Negativa del consumo: beber en exceso, fumar, congestión.' },
        { c: ['**Positiva**', 'PMgC > SMgC (de la **producción**): economías de aglomeración, infraestructuras, tecnologías', 'PMgB < SMgB (del **consumo**): educación, vacunas, movilidad verde'], n: 'Positiva del lado del coste: el coste privado es mayor que el social. Positiva de la producción: economías de aglomeración, infraestructuras, tecnologías. Positiva del lado del beneficio: el beneficio social supera al privado. Positiva del consumo: educación, vacunas, movilidad verde.' }
      ], outro: 'Muchas externalidades nacen de recursos comunes, como el agua o el aire, con derechos de propiedad mal definidos.' },
      { k: 'idea', label: 'Trampa: lo que NO es externalidad', text: 'Si una familia llega al barrio, compra mucho helado y **sube el precio**, no es externalidad: es un efecto que pasa por el precio del mercado (**efecto pecuniario**).', src: 'Tus apuntes · Tema 11 · Práctica 7',
        n: 'Una trampa del test: si una familia llega al barrio, compra mucho helado de vainilla y sube el precio, no es una externalidad. Es un efecto que pasa por el precio del mercado, un efecto pecuniario. El mercado funciona como debe.' },
      { k: 'cards', h: 'Consecuencias', cols: 2, items: [
        { t: 'Equilibrio competitivo', d: 'PMgB(qᶜ) = PMgC(qᶜ)', c: 'def', n: 'Las consecuencias. El equilibrio competitivo iguala beneficio y coste privados, en q C.' },
        { t: 'Eficiente de Pareto', d: 'SMgB(qᴼ) = SMgC(qᴼ)', c: 'def', n: 'Lo eficiente iguala beneficio y coste sociales, en q O.' },
        { t: 'Negativa → **sobreoferta**', d: 'qᶜ > qᴼ', c: 'err', n: 'Externalidad negativa: sobreoferta, q C mayor que q O.' },
        { t: 'Positiva → **suboferta**', d: 'qᶜ < qᴼ', c: 'err', n: 'Externalidad positiva: suboferta, q C menor que q O. Ojo: ambos tipos causan fallo del mercado, no solo las negativas.' }
      ] }
    ] },
    { title: '2. Soluciones privadas', scenes: [
      { k: 'list', h: 'Tres soluciones privadas', items: [
        { t: 'Internalizar', d: 'Formar unidades grandes (fusionar la fábrica que contamina y la pesquería afectada) para que la decisión tenga en cuenta todo el coste', n: 'Soluciones privadas. Una: internalizar. Formar unidades económicas grandes, por ejemplo fusionar la fábrica que contamina y la pesquería afectada, para que la decisión tenga en cuenta todo el coste.' },
        { t: 'Teorema de Coase', d: 'Con derechos bien definidos y negociación **sin coste**, se llega a la asignación eficiente, **dé igual a quién** se asignen los derechos. Con costes de transacción altos, **no funciona**', n: 'Dos: el teorema de Coase. Si los derechos de propiedad están bien definidos y negociar no cuesta nada, las partes negociarán hasta la asignación eficiente de Pareto. Y da igual a quién se le asignen los derechos, al que contamina o al afectado, siempre que se asignen a alguien. Si los costes de transacción son altos, no funciona.' },
        { t: 'Sistema jurídico', d: 'Sancionar legalmente las conductas dañinas', n: 'Tres: el sistema jurídico, que sanciona legalmente las conductas dañinas.' }
      ] },
      { k: 'compare', h: 'La analogía de Coase: música en el piso', cols: ['El piso da derecho a la música', 'El piso da derecho al silencio'], items: [
        { l: 'Quién paga', c: ['**Tú** le pagas para que la baje', '**Él** te paga para poner música'], n: 'La analogía de tus apuntes. Tu compañero de piso pone música alta. Si el piso le da derecho a la música, tú puedes pagarle para que la baje. Si te da derecho al silencio, él puede pagarte para poner música.' },
        { l: 'Resultado', c: ['Mismo nivel eficiente', 'Mismo nivel eficiente'], n: 'En ambos casos acabáis en el mismo nivel eficiente; solo cambia quién paga a quién.' }
      ] }
    ] },
    { title: '3. Soluciones del sector público', scenes: [
      { k: 'cards', h: 'Basadas en el mercado (incentivos, pero incertidumbre sobre el nivel final)', cols: 2, items: [
        { t: 'Impuesto / subvención pigouviano', d: 'Iguala costes y beneficios privados y sociales; **por unidad de producción**. Impuesto = **daño marginal en qᴼ**. Si la externalidad es positiva: subvención', c: 'hi', n: 'Soluciones públicas basadas en el mercado: dan incentivos, pero hay incertidumbre sobre el nivel final de externalidad. Primera: impuestos y subvenciones pigouvianos. Igualan costes y beneficios privados y sociales, y se cobran por unidad de producción. El impuesto pigouviano es igual al daño marginal en el nivel eficiente, q O. Si la externalidad es positiva, subvención pigouviana.' },
        { t: 'Doble dividendo', d: '(1) corrige la externalidad y (2) **recauda**, reduciendo la necesidad de otros impuestos', n: 'El impuesto pigouviano tiene doble dividendo: corrige la externalidad y recauda, así que reduce la necesidad de otros impuestos.' },
        { t: 'Tasas de emisiones', d: 'Por **unidad de contaminación**, no de producción', n: 'Segunda: tasas de emisiones, que se cobran por unidad de contaminación, no de producción.' },
        { t: 'Permisos transferibles (cap and trade)', d: 'El Estado fija un **límite**, reparte permisos y crea un mercado para comerciarlos. Por los teoremas del bienestar, se llega a la asignación eficiente con ese nivel de contaminación', n: 'Y tercera: permisos transferibles, cap and trade. El Estado fija un límite máximo, reparte permisos y crea un mercado competitivo para comerciarlos. Por los teoremas del bienestar, se llega a la asignación eficiente con ese nivel de contaminación.' }
      ] },
      { k: 'list', h: 'Problemas de los permisos', items: [
        { t: 'Asignación inicial', d: 'equidad', n: 'Problemas de los permisos. La asignación inicial, por equidad.' },
        { t: 'Incentivos perversos', d: 'quien vende permisos presiona para que haya más', n: 'Incentivos perversos: quien vende permisos presiona para que haya más.' },
        { t: 'Distribución espacial', d: 'la contaminación puede bajar en media pero subir en algunas zonas', n: 'Y la distribución espacial: la contaminación puede bajar en media pero subir en algunas zonas.' }
      ] },
      { k: 'compare', h: 'No basadas en el mercado: regulación', cols: ['Basada en resultados', 'Sobre factores productivos'], items: [
        { l: 'Qué regula', c: ['Objetivos sobre el **nivel de externalidad** (reducir la contaminación por carbón)', 'Reglas sobre los **inputs** (prohibir el carbón con mucho azufre)'], n: 'Las soluciones no basadas en el mercado, la regulación, dan más certeza sobre el resultado e incentivos fuertes a cumplir, pero ningún incentivo a reducir más allá del objetivo, aunque sea barato. Hay dos tipos. Basada en resultados: objetivos sobre el nivel de externalidad, como reducir la contaminación por carbón. Sobre factores productivos: reglas sobre los inputs, como prohibir el carbón con mucho azufre.' },
        { l: 'Mejor cuando', c: ['La externalidad es **fácil de medir**', '**Menores costes de supervisión**'], n: 'La basada en resultados es mejor cuando la externalidad es fácil de medir; la de factores suele tener menores costes de supervisión.' }
      ] }
    ] },
    { title: '4. Gráfico: fábrica y pescador', scenes: [
      { k: 'graph', h: 'Externalidad negativa (Práctica 7, ej. 1: las bravas)', ax: { x: [0, 15], y: [0, 32], xl: 'q (kg/día)', yl: '€', xt: [[8, 'qᴼ = 8'], [10, 'qᶜ = 10']], yt: [[10, '10'], [14, '14'], [30, '30']] },
        items: [
          { g: [{ ln: [[0, 30], [15, 0]], c: 'tc', w: 3, lab: 'Demanda = MgB', at: [0.3, 29.4], dx: 10 }], t: 'Demanda p = 30 − 2q (beneficio marginal).', n: 'El gráfico, con el ejercicio 1 de la Práctica 7: las patatas bravas de El Tomás, en Sarrià. La demanda, p igual a 30 menos 2q, es el beneficio marginal.' },
          { g: [{ ln: [[0, 10], [15, 10]], c: 'red', w: 2.5, lab: 'PMgC = 10', at: [15, 10], dx: -70, dy: 16 }, { pt: [10, 10], c: 'red', guide: true, lab: 'qᶜ', dx: 8, dy: 16 }], t: 'El bar decide con su coste privado: **qᶜ = 10**.', n: 'El bar decide con su coste privado, 10 euros por kilo: 30 menos 2q igual a 10, q C igual a 10 kilos al día.' },
          { g: [{ ln: [[0, 14], [15, 14]], c: 'ochre', w: 2.5, lab: 'SMgC = 14', at: [15, 14], dx: -64, dy: -8 }, { pt: [8, 14], c: 'green', guide: true, lab: 'qᴼ', dx: -26, dy: -8 }], t: 'Con el daño (olor, 4 €/kg): SMgC = 14 → **qᴼ = 8**.', n: 'Pero el olor molesta a los vecinos: 4 euros por kilo. El coste marginal social es el privado más el daño marginal: 14. Lo eficiente: 30 menos 2q igual a 14, q O igual a 8. Sobreoferta: se producen 10 en lugar de 8.' },
          { g: [{ area: [[8, 14], [10, 14], [10, 10]], c: 'ochre', op: 0.6, lab: 'DWL = 4', at: [10.3, 13], dx: 4 }], t: 'El triángulo entre SMgC y la demanda, de 8 a 10: la pérdida que se elimina.', n: 'El triángulo entre el coste social y la demanda, de 8 a 10, es la pérdida de bienestar que se elimina al pasar de q C a q O.' },
          { g: [{ ar: [[4, 10], [4, 14]], c: 'violet', lab: 'impuesto = 4', dx: 6 }], t: '**Impuesto pigouviano** = MgD en qᴼ = **4 €/kg**.', n: 'Y el impuesto pigouviano, igual al daño marginal en q O, 4 euros por kilo, sube el coste privado hasta el social, y el bar elige 8 por sí solo.', x: true }
        ] },
      { k: 'cards', h: 'La lógica general (Rosen y Gayer, 2009, cap. 5)', cols: 2, items: [
        { t: 'Curvas', d: 'MgB decreciente; daño marginal MgD creciente; **SMgC = PMgC + MgD**', n: 'La lógica general de tus apuntes, con la fábrica A que contamina el río del que vive el pescador B. El beneficio marginal es decreciente, el daño marginal creciente, y el coste social es el privado más el daño.' },
        { t: 'Decisiones', d: 'A: MgB = PMgC → qᶜ. Eficiente: MgB = SMgC → qᴼ < qᶜ (**sobreoferta**)', n: 'A produce donde beneficio marginal igual a coste privado, q C. Lo eficiente es igualarlo al coste social, q O, menor: sobreoferta.' },
        { t: 'Ganancia', d: 'Pasar de qᶜ a qᴼ da una **ganancia neta** de bienestar (el triángulo que se elimina)', c: 'ok', n: 'Pasar de q C a q O da una ganancia neta de bienestar: el triángulo de pérdida que se elimina.' },
        { t: 'Corrección', d: '**Impuesto pigouviano** = MgD en qᴼ, por unidad', c: 'hi', n: 'Y el impuesto pigouviano es el daño marginal en q O, por cada unidad.' }
      ] },
      { k: 'calc', h: 'Práctica 7 · ejercicio 1 completo', given: 'p = 30 − 2q · TC = 10q · olor = 4 €/kg', items: [
        { d: '1. Sin corrección', t: '30 − 2q = 10 → **qᶜ = 10 kg/día**', n: 'El ejercicio completo. Uno, sin corrección: 10 kilos al día.' },
        { d: '2. Eficiente', t: '30 − 2q = 14 → **qᴼ = 8 kg/día**', n: 'Dos, eficiente: 8 kilos.' },
        { d: '3a. Pérdida del bar y clientes', t: 'excedente de esas 2 unidades: ½·2·(14 − 10) = **4**', n: 'Tres. Al pasar de 10 a 8 kilos, la pérdida para el bar y sus clientes es el excedente de esas dos unidades: el triángulo, un medio por 2 por 4, 4.' },
        { d: '3b. Ganancia de los vecinos', t: 'daño evitado: 4 € × 2 kg = **8**', n: 'La ganancia para los vecinos es el daño evitado: 4 euros por 2 kilos, 8.' },
        { d: 'Ganancia neta', t: '8 − 4 = **4** (la DWL eliminada)', n: 'Ganancia neta para la sociedad: 8 menos 4, 4. Justo la DWL eliminada.' }
      ] },
      { k: 'calc', h: 'Práctica 7 · ejercicio 2: pescadores en el río', given: 'Precio 24 €/kg · TCᴬ = 6qᴬ² · TCᴮ = 2qᴮ² + 12qᴬ (A contamina a B)', items: [
        { d: '1. A sin corrección', t: 'max 24qᴬ − 6qᴬ² → 24 = 12qᴬ → **qᴬ = 2**', n: 'El ejercicio 2: dos pescadores en el río. El precio es 24 euros el kilo. El coste de A es 6 q A al cuadrado; el de B incluye 12 por cada kilo que pesca A, porque A le contamina. Uno: A sin corrección maximiza su beneficio. Iguala precio a su coste marginal, 12 q A: 24 igual a 12 q A, q A igual a 2.' },
        { d: '2. Socialmente eficiente', t: 'cuenta el daño a B (12 por kg de A): 24 = 12qᴬ + 12 → **qᴬ = 1**', n: 'Dos, lo socialmente eficiente: hay que contar el daño a B, 12 por cada kilo de A. 24 igual a 12 q A más 12: q A igual a 1.' },
        { d: '3. Impuesto pigouviano', t: '= daño marginal en el óptimo = **12 €/kg** → A elige 24 − 12 = 12qᴬ → qᴬ = 1', n: 'Tres: el impuesto pigouviano es el daño marginal en el óptimo, 12 euros por kilo. Con él, A iguala 24 menos 12 a 12 q A, y elige 1 por sí solo.' }
      ] },
      { k: 'idea', label: 'Tutorial: de dónde sale el "12" del daño', text: 'El daño marginal es la derivada del coste de B respecto a qᴬ: ∂(2qᴮ² + 12qᴬ)/∂qᴬ = **12**. Cada kilo de A sube el coste de B en 12 €.', x: true,
        n: 'Un tutorial: de dónde sale el 12 del daño. Es la derivada del coste de B respecto a lo que pesca A. Del coste 2 q B al cuadrado más 12 q A, derivando respecto a q A, queda 12: cada kilo de A sube el coste de B en 12 euros.' }
    ] },
    { title: '5. Varias empresas: tasas y permisos', scenes: [
      { k: 'example', label: 'Reducir la contaminación al mínimo coste', given: 'A y C emiten 90 cada una (180); hay que bajar a 80 → reducir **100**. A reduce más barato (MgCᴬ < MgCᶜ)', items: [
        { t: 'Reducir 50 cada una', d: '**no** es lo más barato', n: 'Con varias empresas. A y C emiten 90 unidades cada una, 180 en total, y hay que bajar a 80: reducir 100. A reduce más barato que C. Reducir 50 cada una no es lo más barato.' },
        { t: 'Coste total mínimo', d: 'cuando **MgCᴬ = MgCᶜ**: reduce más quien lo hace más barato', n: 'El coste total es mínimo cuando los costes marginales de reducción se igualan: que reduzca más quien lo hace más barato.' },
        { t: 'Una tasa f* por unidad de contaminación', d: 'lo logra sola: cada empresa reduce hasta que su coste marginal iguala f*', n: 'Una tasa f asterisco por unidad de contaminación lo logra sola: cada empresa reduce hasta que su coste marginal de reducción iguala la tasa.' },
        { t: 'Con 80 permisos transferibles', d: 'mismo resultado sea cual sea el reparto inicial: si A tiene los 80, vende a C hasta MgCᴬ = MgCᶜ', n: 'Y con 80 permisos transferibles se llega al mismo resultado sea cual sea el reparto inicial: si A tiene los 80, vende a C hasta que sus costes marginales se igualan.' }
      ] },
      { k: 'compare', h: 'Tasas frente a permisos', cols: ['Tasas de emisiones', 'Permisos transferibles'], items: [
        { l: 'Inflación', c: ['Si no se actualizan, la tasa real baja y se reduce menos', 'Se ajustan solos en el mercado, sin cambiar leyes'], n: 'Tasas frente a permisos. Con inflación: si las tasas no se actualizan, la tasa real baja y se reduce menos; los permisos se ajustan solos en el mercado, sin cambiar leyes.' },
        { l: 'Reparto', c: ['Las empresas pagan y el Estado **recauda**', 'Si se regalan, el Estado **no ingresa** (salvo que los venda)'], n: 'En el reparto: con tasas, las empresas pagan y el Estado recauda; con permisos regalados, el Estado no ingresa, salvo que los venda.' }
      ] }
    ] },
    { title: '6. Práctica 7 · teoría', scenes: [
      Q('V/F: Solo las externalidades negativas provocan fallos del mercado.', '**Falso**: las positivas también (suboferta).', { rv: true }),
      Q('V/F: Una familia llega al barrio, compra mucho helado de vainilla y sube el precio: externalidad negativa del consumo.', '**Falso**: el efecto pasa por el precio del mercado (externalidad pecuniaria); el mercado funciona como debe.', { rv: true }),
      M('El teorema de Coase implica todo excepto…', ['Derechos de propiedad bien definidos', 'Si los costes de transacción son lo suficientemente elevados', 'Da igual a quién se asignen los derechos', 'Se llega a la asignación eficiente'], 1, '**(B)**: Coase necesita negociación **sin costes**.'),
      M('MgB decreciente, costes marginales privado y social crecientes: la externalidad es…', ['Negativa del consumo', 'Positiva del consumo', 'Negativa de la producción', 'De la producción'], 3, '**(D) de la producción**: afecta a los costes, pero con el enunciado no se sabe si es positiva o negativa.')
    ] },
    { title: 'Repaso', scenes: [
      { k: 'list', h: 'Receta del ejercicio de externalidad', num: true, items: [
        { t: 'qᶜ con el coste **privado**', n: 'La receta de tus apuntes. Uno: q C con el coste privado.' },
        { t: 'qᴼ con el coste **social** (privado + daño)', n: 'Dos: q O con el coste social, privado más daño.' },
        { t: 'Impuesto = **daño marginal en qᴼ**', n: 'Tres: el impuesto, el daño marginal en q O.' }
      ] },
      { k: 'recap', core: 'Externalidades', items: [
        { t: 'Negativa → sobreoferta; positiva → suboferta', n: 'Recapitulamos. Negativa, sobreoferta; positiva, suboferta.' },
        { t: 'Efecto vía precios ≠ externalidad', n: 'Un efecto vía precios no es externalidad.' },
        { t: 'Coase: derechos + negociación sin coste', n: 'Coase necesita derechos definidos y negociación sin coste.' },
        { t: 'Pigou: impuesto = MgD en qᴼ; doble dividendo', n: 'Pigou: impuesto igual al daño marginal en el óptimo, con doble dividendo.' },
        { t: 'Mínimo coste: MgCᴬ = MgCᴮ (tasa o permisos)', n: 'Y reducir al mínimo coste igualando costes marginales, con tasas o permisos. En la próxima clase, la última: información y mercados incompletos.' }
      ] }
    ] }
  ]
});
}
