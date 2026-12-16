{
const { Q, M } = A.LX;
A.lesson('conta', 14, {
  short: 'Impuesto sobre beneficios',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Contabilidad II · Tema 14', h: 'Impuesto sobre beneficios', sub: 'Corriente (6300) y diferido (6301)', meta: 'Liquidación del IS · ajustes a la base imponible · permanentes y temporarias · 473, 4752, 4709 · 4740, 4742, 4745, 479 · método del balance · comprobación de la 630 · supuesto de examen',
        intro: 'Tema 14: el impuesto sobre beneficios. Es el más largo del supuesto práctico, pero tiene una lógica muy clara. Vamos paso a paso.' },
      { k: 'idea', label: 'La idea en una frase', text: 'El gasto por impuesto (**630**) = lo que pagas a Hacienda por este año (**corriente, 6300**) ± el efecto de los desfases entre contabilidad y Hacienda que pagarás o ahorrarás en el futuro (**diferido, 6301**).', src: 'Tus apuntes · Tema 14',
        n: 'La idea en una frase. El gasto por impuesto, la 630, es lo que pagas a Hacienda por este año, el impuesto corriente, 6300, más o menos el efecto de los desfases entre contabilidad y Hacienda que pagarás o ahorrarás en el futuro: el impuesto diferido, 6301.' },
      { k: 'compare', h: 'Analogía: dos árbitros con reglamentos algo distintos', cols: ['Diferencia permanente', 'Diferencia temporaria'], items: [
        { l: '', c: ['Uno pita una falta que el otro **nunca** pitará', 'Los dos la pitan, pero uno en el **minuto 10** y otro en el **80**: al final coinciden, pero mientras hay que llevar la cuenta'], n: 'La analogía: contabilidad y Hacienda son dos árbitros con reglamentos algo distintos. A veces uno pita una falta que el otro nunca pitará: es una diferencia permanente. Otras veces los dos la pitan, pero uno en el minuto 10 y otro en el 80: es una diferencia temporaria. Al final coinciden, pero mientras tanto hay que llevar la cuenta, y esa cuenta es el impuesto diferido.' }
      ] }
    ] },
    { title: '1. La liquidación del IS', scenes: [
      { k: 'flow', h: 'De RCAI a cuota diferencial', vert: true, items: [
        { s: '1-3', t: 'RCAI ± ajustes extracontables = base imponible previa', d: 'RCAI: resultado contable antes de impuestos', n: 'La liquidación del impuesto. Partes del RCAI, el resultado contable antes de impuestos, le sumas o restas los ajustes extracontables y obtienes la base imponible previa.' },
        { s: '4-5', t: '− BIN de años anteriores = **base imponible (BI)**', d: '', n: 'Restas las bases imponibles negativas de años anteriores y tienes la base imponible.' },
        { s: '6', t: '× tipo = **cuota íntegra**', d: 'Nunca negativa', n: 'Por el tipo, la cuota íntegra, que nunca es negativa.' },
        { s: '7', t: '− deducciones y bonificaciones = **cuota líquida**', d: '= **impuesto corriente**', n: 'Menos deducciones y bonificaciones, la cuota líquida: ese es el impuesto corriente.' },
        { s: '8', t: '− retenciones y pagos a cuenta = **cuota diferencial**', d: 'Puede ser negativa: a devolver', n: 'Y menos retenciones y pagos a cuenta, la cuota diferencial, que puede ser negativa: a devolver.' }
      ] },
      { k: 'stats', h: 'Tipos 2026', cols: 4, items: [
        { v: '25 %', l: 'General', n: 'Los tipos de 2026. General, 25 por ciento.' },
        { v: '23 %', l: 'Reducida dimensión', n: 'Empresas de reducida dimensión, 23.' },
        { v: '15 %', l: 'Nueva creación y emergentes', n: 'Nueva creación y emergentes, 15.' },
        { v: '19 % / 21 %', l: 'Micropymes (< 1 M€ de cifra de negocios)', s: '19 % hasta 50.000 € de BI, 21 % el resto', n: 'Y micropymes, con cifra de negocios menor de un millón: 19 por ciento hasta 50.000 euros de base y 21 el resto. Las deducciones pendientes se pueden aplicar hasta 15 años, 18 en I más D.' }
      ], foot: 'Deducciones pendientes: hasta **15 años** (18 en I+D).' },
      { k: 'table', h: 'Ajustes a la base imponible', cols: ['Situación', 'Efecto en la BI'], items: [
        { c: ['Gasto contable **>** fiscal', '**+**'], n: 'Los ajustes a la base imponible. Si el gasto contable es mayor que el fiscal, sumas: Hacienda deja deducir menos.' },
        { c: ['Gasto contable **<** fiscal', '**−**'], n: 'Si el gasto contable es menor que el fiscal, restas.' },
        { c: ['Ingreso contable **>** fiscal', '**−**'], n: 'Si el ingreso contable es mayor que el fiscal, restas.' },
        { c: ['Ingreso contable **<** fiscal', '**+**'], n: 'Y si el ingreso contable es menor que el fiscal, sumas.' }
      ] },
      { k: 'cards', h: 'Tres tipos de diferencias', cols: 3, items: [
        { t: 'Permanentes', d: 'P. ej. **multas**. **No generan diferidos**', c: 'def', n: 'Tres tipos de diferencias. Permanentes, por ejemplo las multas: no generan diferidos.' },
        { t: 'Temporales', d: 'Amortización acelerada, provisión deducible al pagar. Generan diferidos contra **6301**', c: 'hi', n: 'Temporales, como la amortización acelerada o una provisión que solo es deducible al pagarse: generan diferidos contra la 6301.' },
        { t: 'Temporarias (PGC-07)', d: 'Diferencia entre **valor contable y base fiscal**; incluyen las de PN (subvenciones, ajustes de valor) contra **8301** (o 130 en PYMES). **Todas las temporales son temporarias, no al revés**', c: 'def', n: 'Y temporarias, el concepto del plan de 2007: la diferencia entre valor contable y base fiscal. Incluyen las de patrimonio neto, como subvenciones o ajustes de valor, contra la 8301, o la 130 en pymes. Todas las temporales son temporarias, pero no al revés.' }
      ] }
    ] },
    { title: '2. Impuesto corriente', scenes: [
      { k: 'entry', h: 'El asiento del impuesto corriente (la 473 se deja a cero)', items: [
        { l: 'A pagar', dr: [['cuota líquida', '6300 Impuesto corriente']], cr: [['retenciones', '473 Retenciones y pagos a cuenta'], ['cuota diferencial', '4752 HP acreedora por IS']], n: 'El impuesto corriente. La 473, retenciones y pagos a cuenta, se deja a cero al cierre. Si sale a pagar: 6300 por la cuota líquida, a 473 por las retenciones y a 4752 Hacienda acreedora por la cuota diferencial.' },
        { l: 'A devolver', dr: [['cuota líquida', '6300'], ['a devolver', '4709 HP deudora por devolución']], cr: [['retenciones', '473']], n: 'Si sale a devolver: 6300 y 4709 Hacienda deudora por devolución de impuestos, a 473.' }
      ] }
    ] },
    { title: '3. Impuesto diferido', scenes: [
      { k: 'table', h: 'Cómo nace y revierte cada diferido', cols: ['Origen', 'Nace', 'Revierte', 'Importe'], items: [
        { c: ['Diferencia **deducible**', 'D **4740** / H 6301', 'D 6301 / H 4740', 'Diferencia × tipo'], n: 'El impuesto diferido. Una diferencia deducible, pagas más ahora y menos después: nace un activo, 4740 a 6301, por la diferencia por el tipo; al revertir, al revés.' },
        { c: ['**BIN**', 'D **4745** / H 6301', 'D 6301 / H 4745', 'BIN × tipo'], n: 'Una base imponible negativa: crédito por pérdidas a compensar, 4745 a 6301, por la base negativa por el tipo.' },
        { c: ['**Deducciones** no aplicadas', 'D **4742** / H 6301', 'D 6301 / H 4742', 'Importe **tal cual** (no × tipo)'], n: 'Deducciones no aplicadas: 4742 a 6301, por el importe tal cual, sin multiplicar por el tipo.' },
        { c: ['Diferencia **imponible**', 'D 6301 / H **479**', 'D 479 / H 6301', 'Diferencia × tipo'], n: 'Una diferencia imponible, pagas menos ahora y más después: nace un pasivo, 6301 a 479.' },
        { c: ['Subvención de capital (PYMES)', 'D 130 / H 479', 'D 479 / H 130', 'Subvención en PN × tipo'], n: 'Y la subvención de capital en pymes: 130 a 479, y al revertir 479 a 130.' }
      ], foot: 'Al **tipo esperado en la reversión**; **no se descuentan**.', outro: 'Se valoran al tipo esperado en el momento de la reversión, y no se descuentan.' },
      { k: 'table', h: 'Método del balance: valor contable (VC) vs base fiscal (BF)', cols: ['Elemento', 'Si…', 'Resultado'], items: [
        { c: ['Activo', 'VC **>** BF', 'Imponible → **479**'], n: 'El método del balance compara el valor contable con la base fiscal de cada elemento. Un activo con valor contable mayor que su base fiscal: diferencia imponible, 479.' },
        { c: ['Activo', 'VC **<** BF', 'Deducible → **4740**'], n: 'Un activo con valor contable menor: deducible, 4740.' },
        { c: ['Pasivo', 'VC **<** BF', 'Imponible → **479**'], n: 'Con los pasivos, al revés. Pasivo con valor contable menor que la base fiscal: imponible.' },
        { c: ['Pasivo', 'VC **>** BF', 'Deducible → **4740**'], n: 'Pasivo con valor contable mayor: deducible.' }
      ], foot: 'Asiento del año = saldo que debe tener al cierre − saldo que ya tenía.', outro: 'Y el asiento de cada año es el saldo que debe tener la cuenta al cierre menos el saldo que ya tenía.' },
      { k: 'table', h: 'Ejemplo: máquina de 120, vida contable 3 años, fiscal 2, tipo 30 %', cols: ['Año', 'VC', 'BF', 'Imponible', 'Saldo 479', 'Asiento'], items: [
        { c: ['2008', '80', '60', '20', '6', 'D 6301 / H 479 **6**'], n: 'Ejemplo del tema. Máquina de 120, con vida contable de tres años y fiscal de dos, tipo del 30 por ciento. 2008: valor contable 80, base fiscal 60; diferencia imponible 20; la 479 debe tener 6. Asiento: 6301 a 479, 6.' },
        { c: ['2009', '40', '0', '40', '12', 'D 6301 / H 479 **6**'], n: '2009: 40 frente a 0; imponible 40; la 479 debe tener 12 y ya tenía 6: 6301 a 479, 6.' },
        { c: ['2010', '0', '0', '0', '0', 'D 479 / H 6301 **12**'], n: '2010: los dos a cero; la 479 debe quedar a cero: 479 a 6301, 12. Revierte.' }
      ] },
      { k: 'cards', h: 'Otros dos ejemplos del tema (tipo 30 %)', cols: 2, items: [
        { t: 'Provisión de 600 no deducible hasta pagar', d: '2008: **D 4740 / H 6301 180** · 2009: **D 6301 / H 4740 180**', c: 'def', n: 'Otros dos ejemplos del tema, al 30 por ciento. Una provisión de 600 que no es deducible hasta que se pague: en 2008, 4740 a 6301, 180; en 2009, al pagarse, revierte: 6301 a 4740, 180.' },
        { t: 'Subvención de 1.200, se imputa 400/año', d: '2008: **D 130 / H 479 240** · 2009: **D 479 / H 130 120** · 2010: **D 479 / H 130 120**', c: 'def', n: 'Y una subvención de 1.200 que se imputa a 400 por año: en 2008, 130 a 479, 240; en 2009 y 2010, 479 a 130, 120 cada año.' }
      ] }
    ] },
    { title: '4. Gasto, resultado y comprobación', scenes: [
      { k: 'formula', h: 'Las tres fórmulas que cierran el tema', f: ['630', '=', '6300', '± 6301'], items: [
        { p: [0, 2, 3], t: 'Gasto por impuesto = corriente ± diferido', d: '', n: 'Las fórmulas que cierran el tema. 630 igual a 6300 más o menos 6301.' },
        { p: 0, t: 'Resultado (129) = RCAI − saldo deudor de la 630', d: '', n: 'El resultado del ejercicio, la 129, es el RCAI menos el saldo deudor de la 630.' },
        { p: 0, t: 'Comprobación: 630 = (RCAI ± dif. permanentes) × tipo − deducciones generadas en el ejercicio', d: '', tag: 'úsala siempre', n: 'Y la comprobación, que debes hacer siempre: la 630 es igual al RCAI más o menos las diferencias permanentes, por el tipo, menos las deducciones generadas en el ejercicio.' }
      ], cols: 3 },
      { k: 'key', term: 'Deducciones pendientes de años anteriores', def: 'Reducen la **6300**, pero se compensan con **D 6301 / H 4742**: **no bajan el gasto total**.', items: [],
        intro: 'Un matiz importante: las deducciones pendientes de años anteriores reducen la 6300, pero se compensan con 6301 a 4742, así que no bajan el gasto total. Por eso en la comprobación solo restas las deducciones generadas en el ejercicio.' }
    ] },
    { title: '5. Ejercicios resueltos', scenes: [
      { k: 'table', h: 'Ejercicio 14.1: liquidación (tipo 25 %)', cols: ['Concepto', '€'], items: [
        { c: ['RCAI', '100.000'], n: 'Ejercicio 14.1. RCAI de 100.000. Incluye una multa de 2.000, no deducible, y una provisión de 10.000 que Hacienda solo deja deducir cuando se pague. Fiscalmente se amortizan 8.000 más que en contabilidad. Deducciones generadas y aplicadas este año, 1.000. Retenciones, 15.000. Tipo, 25.' },
        { c: ['+ Multa (permanente)', '+2.000'], n: 'Más la multa, permanente: 2.000.' },
        { c: ['+ Provisión (temporal deducible)', '+10.000'], n: 'Más la provisión, temporal deducible: 10.000.' },
        { c: ['− Amortización acelerada (temporal imponible)', '−8.000'], n: 'Menos la amortización acelerada, temporal imponible: 8.000.' },
        { c: ['**= BI**', '**104.000**'], n: 'Base imponible: 104.000.' },
        { c: ['Cuota íntegra (25 %)', '26.000'] },
        { c: ['− Deducciones', '−1.000'] },
        { c: ['**= Cuota líquida**', '**25.000**'], n: 'Cuota íntegra, 26.000; menos 1.000 de deducciones, cuota líquida de 25.000.' },
        { c: ['− Retenciones', '−15.000'] },
        { c: ['**= Cuota diferencial**', '**10.000**'], n: 'Menos 15.000 de retenciones: cuota diferencial de 10.000.' }
      ] },
      { k: 'entry', h: 'Ejercicio 14.1: asientos', items: [
        { l: 'Corriente', dr: [['25.000', '6300']], cr: [['15.000', '473'], ['10.000', '4752']], n: 'Los asientos. Corriente: 6300, 25.000, a 473 15.000 y a 4752 10.000.' },
        { l: 'Diferencia deducible: 10.000 × 25 %', dr: [['2.500', '4740']], cr: [['2.500', '6301']], n: 'La provisión es una diferencia deducible: 10.000 por el 25 por ciento, 2.500. 4740 a 6301.' },
        { l: 'Diferencia imponible: 8.000 × 25 %', dr: [['2.000', '6301']], cr: [['2.000', '479']], n: 'La amortización acelerada es una diferencia imponible: 8.000 por el 25 por ciento, 2.000. 6301 a 479.' }
      ] },
      { k: 'calc', h: 'Ejercicio 14.1: la 630 y el resultado', given: '6300 = 25.000 · 6301 = −2.500 + 2.000', items: [
        { d: '630', t: '25.000 − 2.500 + 2.000 = **24.500 €**', n: 'La 630: 25.000, menos 2.500, más 2.000: 24.500.' },
        { d: 'Comprobación', t: '(100.000 + 2.000) × 25 % − 1.000 = **24.500** ✓', n: 'Comprobación: RCAI más la multa, 102.000, por el 25 por ciento, 25.500, menos las deducciones generadas, 1.000: 24.500. Cuadra.' },
        { d: 'Resultado', t: '100.000 − 24.500 = **75.500 €**', n: 'Y el resultado: 100.000 menos 24.500, 75.500.' }
      ] },
      { k: 'calc', h: 'Ejercicio 14.2: año 1 con pérdidas (−40.000), año 2 con RCAI 60.000', given: 'Sin ajustes · retenciones año 2: 1.000 · tipo 25 %', items: [
        { d: 'Año 1', t: 'BI negativa → cuota 0. Crédito: 40.000 × 25 % = 10.000 → **D 4745 / H 6301 10.000**', n: 'Ejercicio 14.2. Año 1: RCAI de menos 40.000, sin ajustes. La base es negativa, cuota cero. Pero nace un crédito por pérdidas a compensar: 40.000 por el 25 por ciento, 10.000. 4745 a 6301.' },
        { d: 'Año 1: 630 y resultado', t: 'La 630 queda con saldo **acreedor** (ingreso) de 10.000 · resultado = −40.000 + 10.000 = **−30.000**', n: 'La 630 queda con saldo acreedor, un ingreso, de 10.000. Resultado: menos 40.000 más 10.000, menos 30.000.' },
        { d: 'Año 2: liquidación', t: 'BI = 60.000 − 40.000 = 20.000 · cuota 5.000 · diferencial 4.000', n: 'Año 2: RCAI de 60.000. Base imponible: 60.000 menos la base negativa de 40.000, 20.000. Cuota, 5.000; menos 1.000 de retenciones, diferencial de 4.000.' },
        { d: 'Año 2: asientos', t: 'D 6300 5.000 / H 473 1.000 + H 4752 4.000 · **D 6301 / H 4745 10.000**', n: 'Asientos: 6300, 5.000, a 473 1.000 y a 4752 4.000. Y el crédito se aplica: 6301 a 4745, 10.000.' },
        { d: 'Año 2: comprobación', t: '630 = 15.000 = 60.000 × 25 % ✓ · resultado **45.000**', n: 'La 630: 5.000 más 10.000, 15.000, que es 60.000 por el 25 por ciento. Cuadra. Resultado, 45.000.' }
      ] },
      { k: 'table', h: 'Ejercicio 14.3: máquina de 90.000 € (contable 3 años; fiscal: entera en X1) · 25 %', cols: ['Año', 'VC', 'BF', 'Imponible', 'Saldo 479', 'Asiento'], items: [
        { c: ['X1', '60.000', '0', '60.000', '15.000', 'D 6301 / H 479 **15.000**'], n: 'Ejercicio 14.3. Máquina de 90.000 comprada el 1 de enero de X1: vida contable de tres años, pero fiscalmente se amortiza entera en X1, por libertad de amortización. Tipo del 25. Método del balance. X1: valor contable 60.000, base fiscal cero. Imponible 60.000; la 479 debe tener 15.000: 6301 a 479, 15.000.' },
        { c: ['X2', '30.000', '0', '30.000', '7.500', 'D 479 / H 6301 **7.500**'], n: 'X2: valor contable 30.000, imponible 30.000; la 479 debe tener 7.500 y tenía 15.000: 479 a 6301, 7.500.' },
        { c: ['X3', '0', '0', '0', '0', 'D 479 / H 6301 **7.500**'], n: 'X3: todo a cero: 479 a 6301, 7.500.' }
      ] }
    ] },
    { title: '6. Supuesto de examen: apartado P', scenes: [
      { k: 'table', h: 'P) Liquidación de Conservas ARO (2019, IS 25 %)', cols: ['Concepto', '€'], items: [
        { c: ['RCAI', '150.000'], n: 'El apartado P del supuesto Conservas ARO. RCAI de 150.000.' },
        { c: ['− Temporal 1 (amortización acelerada: contable 2.000, fiscal 20.000)', '−18.000'], n: 'Temporal 1: amortización acelerada, contable 2.000 y fiscal 20.000. Hacienda deja deducir 18.000 más: se restan.' },
        { c: ['− Temporal 2 (revierte activo diferido de 2018)', '−3.600'], n: 'Temporal 2: revierte un activo diferido de 2018: menos 3.600.' },
        { c: ['+ Permanente', '+5.000'], n: 'Más una diferencia permanente de 5.000.' },
        { c: ['**= BI**', '**133.400**'], n: 'Base imponible: 133.400.' },
        { c: ['Cuota íntegra 25 %', '33.350'] },
        { c: ['− Deducciones pendientes', '−4.000'] },
        { c: ['**= Cuota líquida**', '**29.350**'], n: 'Cuota íntegra, 33.350; menos 4.000 de deducciones pendientes, cuota líquida de 29.350.' },
        { c: ['− Retenciones', '−2.000'] },
        { c: ['**= Cuota diferencial**', '**27.350**'], n: 'Menos 2.000 de retenciones: diferencial de 27.350.' }
      ] },
      { k: 'entry', h: 'P) Los asientos de la solución oficial', items: [
        { l: 'Corriente', dr: [['29.350', '6300']], cr: [['27.350', '4752'], ['2.000', '473']], n: 'Asientos. Corriente: 6300, 29.350, a 4752 27.350 y a 473 2.000.' },
        { l: 'Temporal 1: 18.000 × 25 % (imponible)', dr: [['4.500', '6301']], cr: [['4.500', '479']], n: 'Temporal 1, imponible: 18.000 por el 25 por ciento, 4.500. 6301 a 479.' },
        { l: 'Temporal 2: revierte 3.600 × 25 %', dr: [['900', '6301']], cr: [['900', '4740']], n: 'Temporal 2, revierte el activo diferido: 3.600 por el 25 por ciento, 900. 6301 a 4740.' },
        { l: 'Deducciones pendientes aplicadas', dr: [['4.000', '6301']], cr: [['4.000', '4742']], n: 'Y las deducciones pendientes aplicadas: 6301 a 4742, 4.000. Recuerda: reducen la 6300 pero no el gasto total.' }
      ] },
      { k: 'calc', h: 'P) La 630 y la comprobación', given: '29.350 + 4.500 + 900 + 4.000', items: [
        { d: '630', t: '**38.750**', n: 'La 630: 29.350 más 4.500 más 900 más 4.000: 38.750.' },
        { d: 'Comprobación', t: '(150.000 + 5.000) × 25 % − 0 = **38.750** ✓', n: 'Comprobación: RCAI más la permanente, 155.000, por el 25 por ciento, menos cero deducciones generadas en el ejercicio: 38.750. Cuadra.' },
        { d: 'Resultado', t: '150.000 − 38.750 = **111.250**', n: 'Resultado del ejercicio: 111.250.' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      { k: 'errors', items: [
        { bad: 'Generar diferidos por una multa', good: 'Es **permanente**: no genera diferidos', n: 'Errores habituales. Generar diferidos por una multa: es una diferencia permanente.' },
        { bad: 'Multiplicar por el tipo las deducciones pendientes', good: 'Van a la **4742** por el **importe tal cual**', n: 'Multiplicar por el tipo las deducciones pendientes: van a la 4742 por el importe tal cual.' },
        { bad: 'Dejar saldo en la 473', good: 'Se deja **a cero** al cierre', n: 'Dejar saldo en la 473: se deja a cero.' },
        { bad: 'Restar las deducciones de años anteriores en la comprobación', good: 'Solo las **generadas en el ejercicio**', n: 'Y restar en la comprobación las deducciones de años anteriores: solo se restan las generadas en el ejercicio.' }
      ] },
      M('Una provisión de 10.000 € solo será deducible cuando se pague (tipo 25 %). Este año:', ['D 6301 / H 479 2.500', 'D 4740 / H 6301 2.500', 'D 4745 / H 6301 2.500', 'No genera diferido'], 1, 'Temporal **deducible**: nace un activo, **D 4740 / H 6301** por 10.000 × 25 %.'),
      M('Fiscalmente se amortizan 8.000 € más que en contabilidad (25 %). Diferido:', ['D 4740 / H 6301 2.000', 'D 6301 / H 479 2.000', 'D 479 / H 6301 2.000', 'D 6301 / H 4742 8.000'], 1, 'Temporal **imponible**: **D 6301 / H 479** por 8.000 × 25 % = 2.000.'),
      M('RCAI 100.000; multa de 2.000; deducciones generadas 1.000; tipo 25 %. La 630 debe valer:', ['24.000', '24.500', '25.000', '25.500'], 1, '(100.000 + 2.000) × 25 % − 1.000 = **24.500**.'),
      Q('Año 1: RCAI −40.000 (25 %). ¿Qué asiento de impuesto haces y qué resultado queda?', '**D 4745 / H 6301 10.000**; la 630 queda acreedora y el resultado es **−30.000**.', { rv: true }),
      { k: 'recap', core: 'Tema 14', items: [
        { t: 'RCAI ± ajustes − BIN = BI → × tipo − deducciones = cuota líquida (6300) − retenciones = diferencial', n: 'Recapitulamos. La liquidación: RCAI, ajustes, bases negativas, base imponible, cuota íntegra, cuota líquida, que es el corriente, y diferencial.' },
        { t: 'Corriente: D 6300 / H 473 + H 4752 (o D 4709)', n: 'Corriente: 6300 a 473 y 4752, o con 4709 si sale a devolver.' },
        { t: 'Deducible → 4740 · BIN → 4745 · deducciones → 4742 (sin × tipo) · imponible → 479', n: 'Diferidos: deducible, 4740; bases negativas, 4745; deducciones, 4742 sin multiplicar; imponible, 479.' },
        { t: 'Método del balance: asiento = saldo final − saldo previo', n: 'Método del balance: el asiento es el saldo que debe quedar menos el que ya había.' },
        { t: '630 = (RCAI ± permanentes) × tipo − deducciones del ejercicio', n: 'Y comprueba siempre la 630. Próximo tema: el IVA.' }
      ] }
    ] }
  ]
});
}
