{
const { Q, M } = A.LX;
A.lesson('conta', 11, {
  short: 'Provisiones',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Contabilidad II · Tema 11', h: 'Provisiones y contingencias', sub: 'NV 15ª', meta: 'Prudencia · las 3 condiciones · provisión, memoria o nada · valor actual y actualización (660) · tipos 141-145 · exceso (795) · supuesto de examen',
        intro: 'Tema 11: provisiones y contingencias. Otro tema fijo del supuesto práctico. La clave aquí es el valor actual y la actualización de cada año.' },
      { k: 'idea', label: 'La idea en una frase', text: 'Una provisión es una deuda que **seguramente pagarás** pero de la que **no sabes cuánto ni cuándo**; por **prudencia** se apunta ya, por su **valor actual**.', src: 'Tus apuntes · Tema 11',
        n: 'La idea en una frase: una provisión es una deuda que seguramente pagarás, pero de la que no sabes cuánto ni cuándo. Por prudencia se apunta ya, y por su valor actual.' },
      { k: 'idea', label: 'Analogía de tus apuntes', text: 'Te ponen una multa y la recurres. Casi seguro la pagarás, pero no sabes si 200 o 300 € ni cuándo: **apartas ya el dinero** (provisión). Si existe la posibilidad de que te devuelvan algo, **no lo cuentas hasta tenerlo** (activo contingente: no se apunta).', src: 'Tus apuntes · Tema 11',
        n: 'La analogía: te ponen una multa y la recurres. Casi seguro la pagarás, pero no sabes si 200 o 300 euros ni cuándo: apartas ya el dinero, eso es la provisión. Y si existe la posibilidad de que te devuelvan algo, no lo cuentas hasta tenerlo: es un activo contingente y no se apunta.' }
    ] },
    { title: '1. Conceptos y las 3 condiciones', scenes: [
      { k: 'cards', h: 'Conceptos', cols: 3, items: [
        { t: 'Prudencia', d: 'Pérdidas en cuanto son previsibles; beneficios no. **Los activos contingentes nunca se contabilizan**', c: 'hi', n: 'Los conceptos. Prudencia: las pérdidas se reconocen en cuanto son previsibles; los beneficios no. Por eso los activos contingentes nunca se contabilizan.' },
        { t: 'Obligación legal vs implícita', d: '**Legal**: contrato, ley. **Implícita**: lo que la empresa ha hecho siempre o ha anunciado y crea una expectativa válida', c: 'def', n: 'Obligación legal: la que viene de un contrato o una ley. Implícita: la que nace de lo que la empresa ha hecho siempre o ha anunciado, y crea una expectativa válida.' },
        { t: 'Pasivo contingente', d: 'Obligación **posible**, o presente pero **no probable** o **no medible**', c: 'def', n: 'Pasivo contingente: una obligación posible, o presente pero no probable o no medible.' }
      ] },
      { k: 'list', h: 'Las 3 condiciones para dotar una provisión', num: true, items: [
        { t: '**Obligación presente** (legal o implícita) por un **suceso pasado**', n: 'Las tres condiciones para dotar una provisión. Una: obligación presente, legal o implícita, por un suceso pasado.' },
        { t: '**Probable** salida de recursos', n: 'Dos: probable salida de recursos.' },
        { t: '**Estimación fiable** del importe', n: 'Tres: estimación fiable del importe.' }
      ] },
      { k: 'table', h: 'Según la probabilidad', cols: ['Probabilidad', 'Qué se hace'], items: [
        { c: ['**Mayor** que la de no existir', '**Provisión** (pasivo)'], n: 'Según la probabilidad. Si es mayor que la de no existir: provisión, un pasivo.' },
        { c: ['**Menor**', '**Memoria** (pasivo contingente)'], n: 'Si es menor: se informa en la memoria, como pasivo contingente.' },
        { c: ['**Remota**', 'Nada'], n: 'Si es remota: nada.' }
      ] },
      { k: 'list', h: 'Ejercicio 11.3: clasifica', items: [
        { t: 'a) Un juicio que la empresa casi seguro **ganará**', d: 'Remota → **nada**', n: 'Ejercicio 11.3, clasifica. a) Un juicio que la empresa casi seguro ganará: la salida de recursos es remota, así que nada.' },
        { t: 'b) Una reclamación con probabilidad de pago del **30 %**', d: 'Menos probable que no → **pasivo contingente en la memoria**', n: 'b) Una reclamación con probabilidad de pago del 30 por ciento: es menos probable que no, así que pasivo contingente en la memoria.' },
        { t: 'c) Un posible **cobro** de una indemnización de un seguro', d: 'Activo contingente → **no se contabiliza** (prudencia)', n: 'c) Un posible cobro de una indemnización de un seguro: activo contingente, no se contabiliza, por prudencia.' }
      ] }
    ] },
    { title: '2. Valoración', scenes: [
      { k: 'formula', h: 'Valor actual de la mejor estimación al cierre', f: ['Provisión inicial', '=', 'Importe estimado', '×', '(1 + i)^(−n)'], items: [
        { p: [2, 4], t: 'Descuentas lo que pagarás dentro de n años', d: '', n: 'La provisión se valora por el valor actual de la mejor estimación al cierre: provisión inicial igual a importe estimado por uno más i elevado a menos n.' },
        { p: 0, t: 'Cada año, actualización: **D 660 / H 14x**', d: '660 Gastos financieros por actualización de provisiones', n: 'Y cada año se actualiza, porque te acercas al pago: 660 gastos financieros por actualización de provisiones, a la provisión.' }
      ] },
      { k: 'list', h: 'Reglas de valoración', items: [
        { t: '≤ 1 año y efecto financiero no significativo: **no se actualiza** (529)', n: 'Reglas de valoración. Si vence en un año o menos y el efecto financiero no es significativo, no se actualiza: va a la 529, a corto.' },
        { t: 'Seguros y reembolsos de terceros: **no reducen** la provisión', d: 'Activo aparte si el cobro es seguro. Si el riesgo está transferido y la empresa no responde, se provisiona **solo su parte**', n: 'Los seguros y reembolsos de terceros no reducen la provisión: se registra un activo aparte si el cobro es seguro. Pero si el riesgo está transferido y la empresa no responde, se provisiona solo su parte.' },
        { t: 'Al pagar: si sobra → **795** (7951, 7952, 7955); si falta → **gasto**', n: 'Y al pagar: si sobra provisión, exceso a la 795; si falta, la diferencia es gasto.' },
        { t: 'Cuando le queda ≤ 1 año: **reclasificar** D 142 / H 529', n: 'Y cuando a una provisión a largo le queda un año o menos, se reclasifica a corto: 142 a 529.' }
      ] },
      { k: 'table', h: 'Tipos de provisión', cols: ['Cuenta (l/p / c/p)', 'Para qué', 'Contra qué', 'Exceso'], items: [
        { c: ['**141 / 5291** Impuestos', 'Deudas tributarias inciertas', '631 cuotas (no IS), 669 intereses de demora, 678 sanciones, 113 años anteriores', '7951'], n: 'Los tipos. 141, o 5291 a corto: impuestos, deudas tributarias inciertas. Contra 631 si son cuotas que no son del impuesto de sociedades, 669 los intereses de demora, 678 las sanciones y 113 lo de años anteriores. Exceso, 7951.' },
        { c: ['**142 / 5292** Otras responsabilidades', 'Productos defectuosos, avales, litigios', 'Grupo 6, habitualmente **678**', '7952'], n: '142 o 5292, otras responsabilidades: productos defectuosos, avales, litigios. Contra el grupo 6, habitualmente la 678. Exceso, 7952.' },
        { c: ['**143 / 5293** Desmantelamiento', 'Desmontar o restaurar', '**21 Inmovilizado material** (se amortiza)', '—'], n: '143 o 5293, desmantelamiento: desmontar o restaurar. Ojo: no va contra un gasto sino contra el inmovilizado material, que se amortiza.' },
        { c: ['**145 / 5295** Medioambientales', 'Descontaminar, residuos', '622 / 623', '7955'], n: 'Y 145 o 5295, medioambientales: descontaminar, residuos. Contra 622 o 623. Exceso, 7955.' }
      ] }
    ] },
    { title: '3. Ejemplos y ejercicios', scenes: [
      { k: 'calc', h: 'Ejemplo del tema: demanda de 4.000.000 € con seguro', given: '3 años · el seguro paga el 80 % directamente · interés 4,25 %', items: [
        { d: 'Parte de la empresa', t: '4.000.000 × 20 % = **800.000**', n: 'El ejemplo del tema. Demanda de 4 millones, a pagar dentro de tres años. El seguro paga el 80 por ciento directamente: el riesgo está transferido, así que se provisiona solo la parte de la empresa, 800.000.' },
        { d: 'Valor actual', t: '800.000 × 1,0425⁻³ = **706.092,82 €** → D 678 / H 142', n: 'Valor actual: 800.000 por 1,0425 elevado a menos 3, 706.092,82. 678 a 142.' },
        { d: 'Actualizaciones (D 660 / H 142)', t: 'Año 1: **30.008,94** · año 2: **31.284,33** · año 3: **32.613,91**', n: 'Al cierre de cada año, la actualización: 660 a 142. Año 1, 30.008,94; año 2, 31.284,33; año 3, 32.613,91.' },
        { d: 'Pago', t: 'D 142 800.000 / H 572 800.000', n: 'Con las tres actualizaciones la provisión llega a 800.000, y se paga: 142 a Bancos.' }
      ] },
      { k: 'calc', h: 'Ejercicio 11.1: instalación de 200.000 € con desmantelamiento de 30.000 € (5 años, 4 %)', given: 'Compra el 1/1/X1', items: [
        { d: 'Valor actual', t: '30.000 × 1,04⁻⁵ = 30.000 / 1,21665 = **24.657,81 €**', n: 'Ejercicio 11.1. El 1 de enero de X1 se compra una instalación por 200.000 euros. Al acabar su vida útil, cinco años, habrá que desmontarla con un coste estimado de 30.000. Tipo del 4 por ciento. Valor actual: 30.000 entre 1,04 a la quinta, 1,21665: 24.657,81.' },
        { d: 'Actualización X1', t: '24.657,81 × 4 % = **986,31**', n: 'La actualización de X1: 24.657,81 por el 4 por ciento, 986,31.' },
        { d: 'Amortización', t: '224.657,81 / 5 = **44.931,56**', n: 'Y la amortización: la instalación vale 224.657,81, porque incluye el desmantelamiento; entre cinco años, 44.931,56.' }
      ] },
      { k: 'entry', h: 'Ejercicio 11.1: asientos de X1', items: [
        { l: '1/1/X1 · el desmantelamiento va al coste del inmovilizado', dr: [['224.657,81', '21x Instalaciones']], cr: [['200.000', '572'], ['24.657,81', '143 Prov. desmantelamiento']], n: 'Los asientos. 1 de enero: instalaciones, 224.657,81, a Bancos 200.000 y a 143 provisión por desmantelamiento, 24.657,81.' },
        { l: '31/12/X1 · actualización', dr: [['986,31', '660']], cr: [['986,31', '143']], n: '31 de diciembre: actualización, 660 a 143, 986,31.' },
        { l: '31/12/X1 · amortización', dr: [['44.931,56', '681']], cr: [['44.931,56', '281']], n: 'Y amortización: 681 a 281, 44.931,56.' }
      ] },
      { k: 'entry', h: 'Ejercicio 11.2: demanda el 31/12/X1; probable pago de 50.000 € en 2 años (5 %); se pagan 46.000 €', items: [
        { l: '31/12/X1 · VA = 50.000 / 1,05² = 45.351,47', dr: [['45.351,47', '678']], cr: [['45.351,47', '142']], n: 'Ejercicio 11.2. El 31 de diciembre de X1 un cliente demanda a la empresa. Los abogados creen probable perder y pagar 50.000 euros dentro de dos años. Tipo del 5 por ciento. Valor actual: 50.000 entre 1,05 al cuadrado, 45.351,47. 678 a 142.' },
        { l: '31/12/X2 · actualización (saldo 47.619,04)', dr: [['2.267,57', '660']], cr: [['2.267,57', '142']], n: '31 de diciembre de X2: actualización de 2.267,57, 660 a 142. El saldo queda en 47.619,04.' },
        { l: '31/12/X2 · reclasificar (queda ≤ 1 año)', dr: [['47.619,04', '142']], cr: [['47.619,04', '5292']], n: 'Como ya le queda un año o menos, se reclasifica a corto: 142 a 5292, 47.619,04.' },
        { l: '31/12/X3 · actualización (saldo 50.000)', dr: [['2.380,96', '660']], cr: [['2.380,96', '5292']], n: '31 de diciembre de X3: actualización de 2.380,96, 660 a 5292. Saldo, 50.000.' },
        { l: 'Pago de 46.000 → sobra 4.000', dr: [['50.000', '5292']], cr: [['46.000', '572'], ['4.000', '7952 Exceso de provisión']], n: 'Y se paga 46.000: sobran 4.000. 5292, 50.000, a Bancos 46.000 y a 7952 exceso de provisión, 4.000.' }
      ] }
    ] },
    { title: '4. Supuesto de examen: apartado O', scenes: [
      { k: 'entry', h: 'O.1) Otras responsabilidades (2018: D 678 / H 142 30.000; tipo 3 %)', items: [
        { l: '2019 · actualización', dr: [['900', '660']], cr: [['900', '142']], n: 'El apartado O del supuesto Conservas ARO. Uno: una provisión por otras responsabilidades dotada en 2018 por 30.000, 678 a 142, con un tipo del 3 por ciento. En 2019, actualización: 30.000 por 3 por ciento, 900. 660 a 142.' },
        { l: '2019 · reclasificación a c/p', dr: [['30.900', '142']], cr: [['30.900', '529']], n: 'Y como vence en menos de un año, reclasificación: 142 a 529, 30.900.' },
        { l: '2020 · actualización', dr: [['927', '660']], cr: [['927', '529']], n: 'En 2020, actualización: 660 a 529, 927.' },
        { l: 'Pago 32.827 vs provisión 31.827 → defecto de 1.000: gasto', dr: [['31.827', '529'], ['1.000', 'gasto']], cr: [['32.827', '572']], x: true, n: 'Se pagan 32.827 y la provisión es de 31.827: falta 1.000, que es gasto. Este asiento lo he montado yo con esos importes; tus apuntes solo dicen que el defecto de 1.000 es gasto, sin indicar la cuenta.' }
      ] },
      { k: 'entry', h: 'O.2) Medioambiental a c/p (no se actualiza)', items: [
        { l: '2018 · dotación', dr: [['12.000', '622']], cr: [['12.000', '529']], n: 'Dos: una provisión medioambiental a corto plazo, que no se actualiza. En 2018: 622 a 529, 12.000.' },
        { l: '1/8/2019 · coste 11.400 + IVA 2.394 → sobran 600', dr: [['12.000', '529'], ['2.394', '472 IVA soportado']], cr: [['13.794', '572'], ['600', '795']], n: 'El 1 de agosto de 2019 se paga: coste de 11.400 más IVA de 2.394. 529, 12.000, y 472 IVA soportado, 2.394, a Bancos 13.794 y a 795 exceso de provisiones, 600.' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      { k: 'errors', items: [
        { bad: 'Contabilizar un posible cobro de un seguro o un juicio que vas a ganar', good: '**Activo contingente: nunca** se contabiliza (prudencia)', n: 'Errores habituales. Contabilizar un posible cobro: es un activo contingente, nunca se contabiliza.' },
        { bad: 'Dotar provisión con una probabilidad del 30 %', good: 'Menos probable que no → **memoria**', n: 'Dotar provisión con una probabilidad del 30 por ciento: va a la memoria.' },
        { bad: 'Llevar el desmantelamiento a gasto', good: 'Va al **coste del inmovilizado** (21) y se amortiza', n: 'Llevar el desmantelamiento a gasto: va al coste del inmovilizado.' },
        { bad: 'Olvidar actualizar y reclasificar', good: 'Cada cierre **D 660 / H 14x**; con ≤ 1 año, **14x → 529**', n: 'Y olvidar actualizar cada cierre y reclasificar a corto cuando queda un año.' }
      ] },
      M('Una reclamación tiene una probabilidad de pago del 30 %. ¿Qué se hace?', ['Provisión por el 30 %', 'Provisión por el total', 'Se informa en la memoria (pasivo contingente)', 'Nada'], 2, 'Menos probable que no → **pasivo contingente en la memoria**.'),
      M('Al pagar una provisión de 50.000 € se pagan 46.000 €. Los 4.000 restantes van a…', ['678', '660', '7952 Exceso de provisión', '113'], 2, 'Si sobra → **795** (aquí 7952, otras responsabilidades).'),
      M('La provisión por desmantelamiento de una instalación se registra contra…', ['678', '622', 'El inmovilizado material (21)', '660'], 2, 'Contra el **21 Inmovilizado material**, que se amortiza.'),
      Q('Se estima pagar 50.000 € dentro de 2 años al 5 %. ¿Por cuánto se dota la provisión hoy?', '50.000 / 1,05² = **45.351,47 €**.', { rv: true }),
      { k: 'recap', core: 'Tema 11', items: [
        { t: 'Obligación presente por suceso pasado + probable + estimable → provisión', n: 'Recapitulamos. Obligación presente por un suceso pasado, probable y estimable: provisión.' },
        { t: 'Menos probable → memoria · remota → nada · activo contingente → nunca', n: 'Menos probable, memoria; remota, nada; activo contingente, nunca.' },
        { t: 'Valor actual: importe × (1 + i)⁻ⁿ; cada año D 660 / H 14x', n: 'Valor actual y actualización anual con la 660.' },
        { t: '≤ 1 año: 529 (reclasificar); al pagar, sobra → 795, falta → gasto', n: 'A un año, se reclasifica a la 529; al pagar, si sobra, 795; si falta, gasto.' },
        { t: 'Desmantelamiento: al coste del inmovilizado', n: 'Y el desmantelamiento, al coste del inmovilizado. Próximo tema: periodificaciones.' }
      ] }
    ] }
  ]
});
}
