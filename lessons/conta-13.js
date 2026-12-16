{
const { Q, M } = A.LX;
A.lesson('conta', 13, {
  short: 'Periodificaciones',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Contabilidad II · Tema 13', h: 'Periodificaciones', sub: 'Principio de devengo', meta: 'Gastos pagados y ingresos cobrados por anticipado · 480, 485, 567, 568 · parte a periodificar · tres ejercicios resueltos',
        intro: 'Tema 13: periodificaciones. Es un tema corto y muy mecánico: si entiendes el devengo y la regla de los meses, lo tienes.' },
      { k: 'idea', label: 'La idea en una frase', text: 'Si pagas o cobras algo **por adelantado** y una parte es **del año siguiente**, al cierre la "devuelves" al año que toca con una **cuenta de ajuste**.', src: 'Tus apuntes · Tema 13',
        n: 'La idea en una frase: si pagas o cobras algo por adelantado y una parte es del año siguiente, al cierre la devuelves al año que toca con una cuenta de ajuste.' },
      { k: 'idea', label: 'Analogía de tus apuntes', text: 'Pagas el **1 de octubre** el gimnasio de un año, **1.200 €**. Este año solo usas 3 meses (**300 €**); los **900 €** restantes son del año que viene. Al cierre los apartas como "gasto pagado por adelantado" y el año siguiente los conviertes en gasto.', src: 'Tus apuntes · Tema 13',
        n: 'La analogía: pagas el 1 de octubre el gimnasio de un año, 1.200 euros. Este año solo usas tres meses, 300 euros; los 900 restantes son del año que viene. Al cierre los apartas como gasto pagado por adelantado, y el año siguiente los conviertes en gasto.' }
    ] },
    { title: '1. El principio de devengo', scenes: [
      { k: 'key', term: 'Principio de devengo', def: 'Gastos e ingresos al año en que **ocurren**, no cuando se pagan o cobran.', items: [
        { t: 'Si el pago o cobro va **antes** y el cierre queda en medio → **se periodifica**', n: 'El principio de devengo: los gastos y los ingresos se imputan al año en que ocurren, no cuando se pagan o cobran. Si el pago o el cobro va antes y el cierre del ejercicio queda en medio, se periodifica.' },
        { t: 'Casos: seguros, mantenimiento, cuotas de colegios, alquileres, intereses por descuento de efectos', n: 'Casos típicos: seguros, mantenimiento, cuotas de colegios, alquileres e intereses por descuento de efectos.' }
      ] },
      { k: 'table', h: '¿Cuándo se periodifica?', cols: ['Año X', 'Año X+1', 'Cuenta', 'Dónde'], items: [
        { c: ['**Pago**', 'Gasto', '**480** Gastos anticipados; **567** Intereses pagados por anticipado', 'Activo corriente'], n: 'Cuatro combinaciones. Pagas en el año X y el gasto es del X más 1: se periodifica con la 480 gastos anticipados, o la 567 si son intereses pagados por anticipado. Es un activo corriente.' },
        { c: ['**Cobro**', 'Ingreso', '**485** Ingresos anticipados; **568** Intereses cobrados por anticipado', 'Pasivo corriente'], n: 'Cobras en el año X y el ingreso es del X más 1: 485 ingresos anticipados, o 568 intereses cobrados por anticipado. Pasivo corriente.' },
        { c: ['Gasto', 'Pago', 'No procede (acreedor normal)', '—'], n: 'Si el gasto va antes y el pago después: no procede periodificar, es un acreedor normal.' },
        { c: ['Ingreso', 'Cobro', 'No procede (deudor normal)', '—'], n: 'Y si el ingreso va antes y el cobro después: un deudor normal.' }
      ], foot: 'En balance: "Periodificaciones a corto plazo". La 181 (anticipos a l/p) **no entra**.', outro: 'En el balance aparecen como periodificaciones a corto plazo. Y la 181, anticipos a largo plazo, no entra.' }
    ] },
    { title: '2. Los asientos', scenes: [
      { k: 'formula', h: 'Cuánto se periodifica', f: ['Parte a periodificar', '=', 'importe', '×', 'meses del año siguiente', '/', 'meses totales'], items: [
        { p: [2, 4, 6], t: 'Gimnasio: 1.200 × 9/12 = 900', d: '', n: 'La parte a periodificar es el importe por los meses del año siguiente entre los meses totales. En el gimnasio: 1.200 por 9 entre 12, 900.' }
      ] },
      { k: 'flow', h: 'Gasto pagado por adelantado', items: [
        { s: 'Pago', t: 'D 62x/66x / H 57x', d: 'Todo a gasto', n: 'Gasto pagado por adelantado, tres asientos. Al pagar: todo a gasto, una cuenta del 62 o del 66, a tesorería.' },
        { s: '31/12', t: 'D 480/567 / H 62x/66x', d: 'Sacas la parte del año siguiente', n: 'Al cierre: sacas del gasto la parte del año siguiente, 480 o 567 a la cuenta de gasto.' },
        { s: '1/1', t: 'D 62x/66x / H 480/567', d: 'Vuelve a ser gasto', n: 'Y el 1 de enero, al revés: vuelve a ser gasto.' }
      ] },
      { k: 'flow', h: 'Ingreso cobrado por adelantado', items: [
        { s: 'Cobro', t: 'D 57x / H 75x/76x', d: 'Todo a ingreso', n: 'Ingreso cobrado por adelantado. Al cobrar: tesorería a una cuenta de ingreso del 75 o del 76.' },
        { s: '31/12', t: 'D 75x/76x / H 485/568', d: 'Sacas la parte del año siguiente', n: 'Al cierre: sacas la parte del año siguiente, ingreso a 485 o 568.' },
        { s: '1/1', t: 'D 485/568 / H 75x/76x', d: 'Vuelve a ser ingreso', n: 'Y el 1 de enero, al revés.' }
      ] }
    ] },
    { title: '3. Ejercicios', scenes: [
      { k: 'entry', h: 'Ejercicio 13.1: el 1/9 se paga la prima anual del seguro, 1.800 €', items: [
        { l: '1/9 · pago', dr: [['1.800', '625 Primas de seguros']], cr: [['1.800', '572']], n: 'Ejercicio 13.1. El 1 de septiembre se paga la prima anual del seguro, 1.800 euros. Pago: 625 primas de seguros, a Bancos, 1.800.' },
        { l: '31/12 · 8 meses del año siguiente: 1.800 × 8/12 = 1.200', dr: [['1.200', '480 Gastos anticipados']], cr: [['1.200', '625']], n: 'De septiembre a agosto, ocho meses son del año siguiente: 1.800 por 8 entre 12, 1.200. Al cierre: 480 a 625, 1.200.' },
        { l: '1/1 · revertir', dr: [['1.200', '625']], cr: [['1.200', '480']], n: 'Y el 1 de enero: 625 a 480, 1.200.' }
      ] },
      { k: 'entry', h: 'Ejercicio 13.2: el 1/11 se cobran 6.000 € por alquilar un local 6 meses', items: [
        { l: '1/11 · cobro', dr: [['6.000', '572']], cr: [['6.000', '752 Ingresos por arrendamientos']], n: 'Ejercicio 13.2. El 1 de noviembre la empresa cobra 6.000 euros por alquilar un local seis meses. Cobro: Bancos a 752 ingresos por arrendamientos.' },
        { l: '31/12 · 4 meses del año siguiente = 4.000', dr: [['4.000', '752']], cr: [['4.000', '485 Ingresos anticipados']], n: 'Noviembre y diciembre son de este año; los otros cuatro meses, del siguiente: 4.000. Al cierre: 752 a 485.' },
        { l: '1/1 · revertir', dr: [['4.000', '485']], cr: [['4.000', '752']], n: 'Y el 1 de enero: 485 a 752.' }
      ] },
      { k: 'entry', h: 'Ejercicio 13.3: el 1/12 se descuenta una letra; el banco cobra por adelantado 300 € de intereses por 3 meses', items: [
        { l: '31/12 · 2 meses del año siguiente = 200', dr: [['200', '567 Intereses pagados por anticipado']], cr: [['200', '665 Intereses por descuento de efectos']], n: 'Ejercicio 13.3. El 1 de diciembre se descuenta una letra y el banco cobra por adelantado 300 euros de intereses por tres meses. Dos de esos meses son del año siguiente: 200. Ajuste al cierre: 567 intereses pagados por anticipado, a 665 intereses por descuento de efectos, 200.' },
        { l: '1/1 · al revés', dr: [['200', '665']], cr: [['200', '567']], n: 'El 1 de enero, al revés.' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      { k: 'errors', items: [
        { bad: 'Periodificar un gasto que se paga después (gasto en X, pago en X+1)', good: 'No procede: es un **acreedor normal**', n: 'Errores habituales. Periodificar un gasto que se paga después: no procede, es un acreedor normal.' },
        { bad: 'Contar mal los meses', good: 'Meses **del año siguiente** / meses totales', n: 'Contar mal los meses: son los meses del año siguiente entre los meses totales.' },
        { bad: 'Usar la 480 para intereses', good: 'Intereses pagados por anticipado: **567**; cobrados: **568**', n: 'Y usar la 480 para intereses: los intereses van a la 567 o la 568.' }
      ] },
      M('El 1/9 pagas 1.800 € de seguro anual. ¿Cuánto llevas a la 480 al cierre?', ['600 €', '1.200 €', '1.800 €', '0 €'], 1, '8 meses del año siguiente: 1.800 × 8/12 = **1.200 €**.'),
      M('Cobras por adelantado un alquiler de 6 meses el 1/11 (6.000 €). Al cierre:', ['D 485 / H 752 4.000', 'D 752 / H 485 4.000', 'D 752 / H 485 2.000', 'D 480 / H 752 4.000'], 1, 'Sacas del ingreso los 4 meses del año siguiente: **D 752 / H 485 4.000**.'),
      Q('¿En qué masa del balance aparecen la 480 y la 485?', '480 (y 567): **activo corriente**; 485 (y 568): **pasivo corriente**. En balance: "Periodificaciones a corto plazo".', { rv: true }),
      { k: 'recap', core: 'Tema 13', items: [
        { t: 'Devengo: al año en que ocurre', n: 'Recapitulamos. Devengo: cada gasto e ingreso al año en que ocurre.' },
        { t: 'Pago antes → 480/567 (activo) · cobro antes → 485/568 (pasivo)', n: 'Pago por adelantado, 480 o 567, activo; cobro por adelantado, 485 o 568, pasivo.' },
        { t: 'Importe × meses del año siguiente / meses totales; el 1/1 se revierte', n: 'Importe por meses del año siguiente entre meses totales, y el 1 de enero se revierte. Próximo tema: el impuesto sobre beneficios.' }
      ] }
    ] }
  ]
});
}
