{
const { Q, M } = A.LX;
A.lesson('conta', 16, {
  short: 'Moneda extranjera',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Contabilidad II · Tema 16', h: 'Transacciones en moneda extranjera', sub: 'NV 11ª', meta: 'Moneda funcional · partidas monetarias y no monetarias · tipo de la operación, de cierre y de liquidación · 668 / 768 · ¿multiplico o divido? · supuesto de examen · checklist final',
        intro: 'Tema 16, el último: transacciones en moneda extranjera. Llegó por el Aula Inversa 3, que incluía la norma 11ª del plan, los dos documentos del bloque y el vídeo. Al final te dejo el checklist de examen de toda la asignatura.' },
      { k: 'idea', label: 'La idea en una frase', text: 'Todo se apunta en euros al **tipo del día de la operación**, y luego **solo las partidas monetarias** se reajustan al tipo de cierre o de liquidación, con la diferencia a PyG (**668 / 768**).', src: 'Tus apuntes · Tema 16',
        n: 'La idea en una frase. Todo se apunta en euros al tipo del día de la operación, y luego solo las partidas monetarias se reajustan al tipo de cierre o de liquidación, con la diferencia a pérdidas y ganancias: 668 diferencias negativas de cambio o 768 positivas.' },
      { k: 'idea', label: 'Analogía de tus apuntes', text: 'Compras unas zapatillas en EE. UU. que pagarás en dos meses: 100 dólares. **Las zapatillas** valen lo que valieron el día de compra (**no monetaria**). **La deuda** de 100 dólares sí cambia en euros cada día: si el dólar sube, debes más euros (**pérdida**).', src: 'Tus apuntes · Tema 16',
        n: 'La analogía. Compras unas zapatillas en Estados Unidos que pagarás en dos meses: 100 dólares. Las zapatillas valen lo que valieron el día de compra: son una partida no monetaria. Pero la deuda de 100 dólares sí cambia en euros cada día: si el dólar sube, debes más euros, y eso es una pérdida.' }
    ] },
    { title: '1. Conceptos', scenes: [
      { k: 'cards', h: 'Tres conceptos', cols: 3, items: [
        { t: 'Transacción en moneda extranjera', d: 'Importe fijado o pagado en moneda **distinta de la funcional**', c: 'def', n: 'Tres conceptos. Transacción en moneda extranjera: un importe fijado o pagado en una moneda distinta de la funcional.' },
        { t: 'Moneda funcional y de presentación', d: '**Euro** (se presume en España)', c: 'def', n: 'Moneda funcional: el euro, que se presume en España. Y moneda de presentación: también el euro.' },
        { t: 'Zona euro', d: 'Sin diferencias de cambio; **21 países** (Bulgaria desde 1/1/2026)', c: 'hi', n: 'Con la zona euro no hay diferencias de cambio. Son 21 países, con Bulgaria desde el 1 de enero de 2026.' }
      ] },
      { k: 'table', h: 'La clave del tema: monetarias vs no monetarias', cols: ['Tipo', 'Qué son', 'Ejemplos', '¿668/768?'], items: [
        { c: ['**Monetarias**', 'Cantidad **fija** de unidades monetarias', 'Efectivo, clientes, proveedores, deudas, valores de deuda', '**Sí**'], n: 'La clave del tema. Partidas monetarias: una cantidad fija de unidades monetarias. Efectivo, clientes, proveedores, deudas y valores de deuda. Generan diferencias de cambio, 668 o 768.' },
        { c: ['**No monetarias**', 'Sin cantidad fija', 'Inmovilizado, existencias, acciones, anticipos', '**No**'], n: 'No monetarias: sin cantidad fija. Inmovilizado, existencias, acciones y anticipos. No generan diferencias de cambio.' }
      ] },
      { k: 'list', h: 'Valoración', num: true, items: [
        { t: 'Inicial: **todo** al tipo de la fecha de la operación', d: 'Se admite tipo medio, como máximo mensual. Euros = divisa × €/divisa', n: 'La valoración. Inicial: todo al tipo de la fecha de la operación. Se admite un tipo medio, como máximo mensual. Euros igual a divisa por euros por unidad de divisa.' },
        { t: 'Posterior, **monetarias**: al tipo del cierre y de la liquidación → **668 / 768**', d: 'Tesorería en divisa con procedimiento especulativo: solo al cierre. Activos financieros monetarios: separar diferencia de cambio y cambio de valor razonable', n: 'Posterior, monetarias: al cierre y al liquidar, al tipo de ese momento, y la diferencia a 668 o 768. La tesorería en divisa con procedimiento especulativo, solo al cierre. Y en activos financieros monetarios hay que separar la diferencia de cambio del cambio de valor razonable.' },
        { t: 'Posterior, **no monetarias** a coste histórico: **no se reajustan**', d: 'El tipo de cierre solo sirve para el deterioro; amortización sobre el valor inicial', n: 'Posterior, no monetarias a coste histórico: no se reajustan. El tipo de cierre solo sirve para el test de deterioro, y la amortización se calcula sobre el valor inicial.' },
        { t: 'No monetarias a **valor razonable**: tipo de cierre; cambios a PyG o PN según cartera, **nunca a 668/768**', n: 'Y no monetarias a valor razonable: al tipo de cierre, con los cambios a pérdidas y ganancias o a patrimonio neto según la cartera, nunca a 668 o 768.' }
      ] },
      { k: 'key', term: '¿Multiplico o divido?', def: '**€/divisa → multiplicas** · **divisa/€ → divides**', items: [
        { t: '1 CHF = 0,95 € → 50.000 × 0,95', n: 'La duda clásica: ¿multiplico o divido? Si el tipo viene en euros por divisa, multiplicas: un franco igual a 0,95 euros, 50.000 por 0,95.' },
        { t: '1 € = 1,10 USD → 10.000 / 1,10', n: 'Si viene en divisa por euro, divides: un euro igual a 1,10 dólares, 10.000 entre 1,10.' }
      ] }
    ] },
    { title: '2. Ejercicios', scenes: [
      { k: 'calc', h: 'Ejercicio 16.1: máquina de 10.000 USD comprada el 1/11, se paga el 1/3', given: ['1/11: 1 € = 1,10 USD · cierre: 1 € = 1,05 USD · 1/3: 1 € = 1,08 USD'], items: [
        { d: '1/11', t: '10.000 / 1,10 = **9.090,91 €**', n: 'Ejercicio 16.1. El 1 de noviembre se compra una máquina por 10.000 dólares, a pagar en marzo. Tipo: un euro, 1,10 dólares; divides. 10.000 entre 1,10: 9.090,91 euros.' },
        { d: '31/12 · deuda', t: '10.000 / 1,05 = **9.523,81** → sube **432,90**', n: 'Al cierre, un euro vale 1,05 dólares: el dólar se ha apreciado. La deuda vale 10.000 entre 1,05, 9.523,81: sube 432,90. Es una pérdida.' },
        { d: '1/3 · pago', t: '10.000 / 1,08 = **9.259,26** → ganas **264,55**', n: 'El 1 de marzo se paga con un euro igual a 1,08: 9.259,26. La deuda estaba en 9.523,81, así que ganas 264,55.' }
      ] },
      { k: 'entry', h: 'Ejercicio 16.1: asientos', items: [
        { l: '1/11 · compra', dr: [['9.090,91', '213 Maquinaria']], cr: [['9.090,91', '523 Prov. inmovilizado c/p (USD)']], n: 'Los asientos. Compra: 213 maquinaria a 523 proveedores de inmovilizado a corto, en dólares, 9.090,91.' },
        { l: '31/12 · solo la deuda (monetaria); la máquina **no** se ajusta', dr: [['432,90', '668']], cr: [['432,90', '523']], n: 'Al cierre: 668 a 523, 432,90. La máquina no se ajusta: es no monetaria.' },
        { l: '1/3 · pago', dr: [['9.523,81', '523']], cr: [['9.259,26', '572'], ['264,55', '768']], n: 'El pago: 523, 9.523,81, a Bancos 9.259,26 y a 768 264,55.' }
      ] },
      { k: 'entry', h: 'Ejercicio 16.2: venta de 50.000 CHF el 1/12 (1 CHF = 0,95 €); cierre 1 CHF = 0,97 €', items: [
        { l: '1/12 · 50.000 × 0,95 = 47.500', dr: [['47.500', '4304']], cr: [['47.500', '700']], n: 'Ejercicio 16.2. El 1 de diciembre se vende mercancía por 50.000 francos suizos, con un franco igual a 0,95 euros; multiplicas: 47.500. 4304 a 700.' },
        { l: '31/12 · 50.000 × 0,97 = 48.500 → +1.000', dr: [['1.000', '4304']], cr: [['1.000', '768']], n: 'Al cierre, un franco vale 0,97: el cliente vale 48.500, mil más. Es un cliente, monetario: 4304 a 768, 1.000.' }
      ] },
      { k: 'list', h: 'Ejercicio 16.3: ¿se ajustan al cierre?', items: [
        { t: 'a) Existencias compradas en USD', d: '**No**: no monetaria, coste histórico; el tipo de cierre solo para el deterioro', n: 'Ejercicio 16.3: ¿se ajustan al cierre? a) Unas existencias compradas en dólares: no. Son no monetarias a coste histórico; el tipo de cierre solo sirve para el deterioro.' },
        { t: 'b) Un préstamo recibido en libras', d: '**Sí**, con **668 / 768**', n: 'b) Un préstamo recibido en libras: sí, es monetario, con 668 o 768.' },
        { t: 'c) Acciones americanas a VR con cambios en PyG', d: 'Se valoran a VR con el tipo de cierre, pero la diferencia va a **663 / 763**, **no** a 668/768', n: 'c) Acciones de una empresa americana en la cartera de valor razonable con cambios en pérdidas y ganancias: se valoran a valor razonable con el tipo de cierre, pero la diferencia va a 663 o 763, no a 668 o 768.' }
      ] }
    ] },
    { title: '3. Supuesto de examen: apartados Q y R', scenes: [
      { k: 'entry', h: 'Q) Proveedor en pesos chilenos (CLP)', items: [
        { l: '15/12 · 15.000.000 CLP × 0,0011 = 16.500', dr: [['16.500', '600']], cr: [['16.500', '4004']], n: 'Los apartados Q y R del supuesto Conservas ARO. Q: un proveedor en pesos chilenos. El 15 de diciembre se compra por 15 millones de pesos, a 0,0011 euros por peso: 16.500. 600 a 4004.' },
        { l: 'Cierre · × 0,0015 = 22.500 → la deuda sube 6.000', dr: [['6.000', '668']], cr: [['6.000', '4004']], n: 'Al cierre, el peso vale 0,0015: la deuda es de 22.500, 6.000 más. 668 a 4004. Y la 600 no se toca.' }
      ] },
      { k: 'entry', h: 'R) Cliente en dólares (USD)', items: [
        { l: '1/6 · venta', dr: [['31.500', '4304']], cr: [['31.500', '700']], n: 'R: un cliente en dólares. El 1 de junio se vende por 31.500 euros al tipo del día: 4304 a 700.' },
        { l: '1/10 · cobro: 35.000 / 0,93 = 37.634,41', dr: [['37.634,41', '573']], cr: [['31.500', '4304'], ['6.134,41', '768']], n: 'El 1 de octubre se cobra: 35.000 entre 0,93, 37.634,41 euros. 573 a 4304 31.500, y la diferencia positiva, 6.134,41, a 768.' }
      ] }
    ] },
    { title: '4. Checklist de examen (toda la asignatura)', scenes: [
      { k: 'list', h: 'Antes de entregar el supuesto, comprueba…', num: true, items: [
        { t: '¿He clasificado cada inversión en su **cartera** y mirado dónde van los **gastos de compra**?', n: 'El checklist de examen de tus apuntes, para todo el supuesto. Uno: ¿he clasificado cada inversión en su cartera y mirado dónde van los gastos de compra?' },
        { t: '¿He usado el **tipo de interés efectivo** para los intereses de los bonos?', n: 'Dos: ¿he usado el tipo de interés efectivo para los intereses de los bonos?' },
        { t: '¿He separado el **efecto impositivo** de las subvenciones (8301 / 479) y **regularizado** los grupos 8 y 9?', n: 'Tres: ¿he separado el efecto impositivo de las subvenciones y regularizado los grupos 8 y 9?' },
        { t: '¿He **actualizado** las provisiones a l/p y **reclasificado** las que vencen en < 1 año?', n: 'Cuatro: ¿he actualizado las provisiones a largo y reclasificado las que vencen en menos de un año?' },
        { t: '¿He dejado la **473 a cero** y **cuadrado la 630** con la comprobación?', n: 'Cinco: ¿he dejado la 473 a cero y cuadrado la 630 con la comprobación?' },
        { t: '¿He ajustado **solo las partidas monetarias** en moneda extranjera?', n: 'Y seis: ¿he ajustado solo las partidas monetarias en moneda extranjera?' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      { k: 'errors', items: [
        { bad: 'Ajustar al tipo de cierre la máquina o las existencias compradas en divisa', good: 'No monetarias a coste: **no se reajustan**', n: 'Errores habituales. Ajustar al tipo de cierre la máquina o las existencias: no se reajustan.' },
        { bad: 'Multiplicar cuando el tipo viene en divisa por euro', good: '€/divisa → multiplicas · divisa/€ → **divides**', n: 'Multiplicar cuando el tipo viene en divisa por euro: hay que dividir.' },
        { bad: 'Llevar a 668/768 el cambio de valor de unas acciones en VR', good: 'Va a **663/763** (o PN según cartera)', n: 'Y llevar a 668 o 768 el cambio de valor de unas acciones a valor razonable: va a 663 o 763, o a patrimonio neto, según la cartera.' }
      ] },
      M('Deuda de 10.000 USD registrada a 1 € = 1,10 USD. Al cierre 1 € = 1,05 USD. Asiento:', ['D 523 / H 768 432,90', 'D 668 / H 523 432,90', 'D 213 / H 523 432,90', 'No se ajusta'], 1, 'La deuda pasa de 9.090,91 a 9.523,81: sube **432,90** → **D 668 / H 523**.'),
      M('¿Cuál de estas partidas NO es monetaria?', ['Clientes en dólares', 'Un préstamo en libras', 'Existencias compradas en dólares', 'Efectivo en francos'], 2, 'Existencias: **no monetaria** (sin cantidad fija de unidades monetarias).'),
      M('Cliente de 50.000 CHF registrado a 0,95 €/CHF; al cierre 0,97 €/CHF:', ['D 668 / H 4304 1.000', 'D 4304 / H 768 1.000', 'D 4304 / H 700 1.000', 'No se ajusta'], 1, '50.000 × 0,97 = 48.500: el cliente sube **1.000** → **D 4304 / H 768**.'),
      Q('¿Qué cuentas recogen las diferencias de cambio?', '**668** Diferencias negativas de cambio y **768** Diferencias positivas de cambio (solo partidas monetarias).', { rv: true }),
      { k: 'recap', core: 'Tema 16', items: [
        { t: 'Inicial: todo al tipo de la operación', n: 'Recapitulamos. Valoración inicial: todo al tipo de la fecha de la operación.' },
        { t: 'Monetarias (efectivo, clientes, proveedores, deudas): cierre y liquidación → 668 / 768', n: 'Monetarias, efectivo, clientes, proveedores y deudas: al cierre y al liquidar, con 668 o 768.' },
        { t: 'No monetarias a coste: no se tocan · a VR: según cartera, nunca 668/768', n: 'No monetarias a coste no se tocan; a valor razonable, según su cartera, nunca con 668 o 768.' },
        { t: '€/divisa → × · divisa/€ → ÷', n: 'Euros por divisa, multiplicas; divisa por euro, divides. Con esto has terminado Contabilidad II. Repasa el checklist y mucha suerte el 20 de enero.' }
      ] }
    ] }
  ]
});
}
