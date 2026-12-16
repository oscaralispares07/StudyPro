{
const { Q, M } = A.LX;
A.lesson('conta', 15, {
  short: 'IVA',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Contabilidad II · Tema 15', h: 'Contabilización del IVA', sub: 'Ley 37/1992', meta: '472, 477, 4700, 4750 · asientos tipo · liquidación trimestral · IVA no deducible · prorrata general y especial · comercio exterior · regímenes especiales',
        intro: 'Tema 15: la contabilización del IVA. Muchas cuentas pero una idea muy sencilla.' },
      { k: 'idea', label: 'La idea en una frase', text: 'La empresa cobra IVA a sus clientes (**repercutido**), paga IVA a sus proveedores (**soportado**) y le da a Hacienda la **diferencia**; normalmente el IVA **no es ni gasto ni ingreso**.', src: 'Tus apuntes · Tema 15',
        n: 'La idea en una frase. La empresa cobra IVA a sus clientes, el IVA repercutido; paga IVA a sus proveedores, el soportado; y le da a Hacienda la diferencia. Normalmente el IVA no es ni gasto ni ingreso.' },
      { k: 'idea', label: 'Analogía de tus apuntes', text: 'Eres el **tesorero de una cena de clase**: cobras a cada uno y pagas el restaurante. El dinero pasa por tus manos **pero no es tuyo**.', src: 'Tus apuntes · Tema 15',
        n: 'La analogía: eres el tesorero de una cena de clase. Cobras a cada uno y pagas el restaurante. El dinero pasa por tus manos, pero no es tuyo.' }
    ] },
    { title: '1. Lo básico y las cuentas', scenes: [
      { k: 'list', h: 'Lo básico', items: [
        { t: 'Impuesto **indirecto** sobre el consumo', d: 'Entregas de bienes y servicios, adquisiciones intracomunitarias, importaciones. **No** grava exportaciones', n: 'Lo básico. El IVA es un impuesto indirecto sobre el consumo, de la Ley 37 de 1992. Grava las entregas de bienes y servicios, las adquisiciones intracomunitarias y las importaciones. No grava las exportaciones.' },
        { t: 'Sujeto pasivo: **quien vende**', d: 'Salvo inversión del sujeto pasivo', n: 'El sujeto pasivo es quien vende, salvo en la inversión del sujeto pasivo.' },
        { t: 'Base: contraprestación − descuentos en factura', d: 'Descuentos, rappels o devoluciones **fuera de factura** → se corrige el IVA', n: 'La base es la contraprestación menos los descuentos en factura. Si hay descuentos, rappels o devoluciones fuera de factura, se corrige el IVA.' },
        { t: 'Tipos 2026: **21 % / 10 % / 4 %**', n: 'Tipos en 2026: 21, 10 y 4 por ciento.' },
        { t: 'Devengo', d: 'Bienes al ponerlos a disposición; servicios al prestarlos; anticipos al cobrar o pagar', n: 'Y el devengo: los bienes, al ponerlos a disposición; los servicios, al prestarlos; los anticipos, al cobrar o pagar.' }
      ] },
      { k: 'table', h: 'Las cuatro cuentas', cols: ['Cuenta', 'Qué recoge', 'Naturaleza'], items: [
        { c: ['**472** IVA soportado', 'Compras y gastos', 'Activo'], n: 'Las cuatro cuentas. 472, IVA soportado: el de compras y gastos. Es un activo.' },
        { c: ['**477** IVA repercutido', 'Ventas', 'Pasivo'], n: '477, IVA repercutido: el de las ventas. Pasivo.' },
        { c: ['**4700** HP deudora por IVA', 'Te deben', 'Activo'], n: '4700, Hacienda pública deudora por IVA: Hacienda te debe. Activo.' },
        { c: ['**4750** HP acreedora por IVA', 'Debes', 'Pasivo'], n: 'Y 4750, Hacienda pública acreedora por IVA: tú le debes. Pasivo.' }
      ] },
      { k: 'table', h: 'Asientos tipo', cols: ['Operación', 'Asiento'], items: [
        { c: ['Compra / gasto / inmovilizado', 'D 6xx o 2xx + D **472** / H 400 o 41x'], n: 'Los asientos tipo. Compra, gasto o inmovilizado: la cuenta de gasto o de inmovilizado más 472, a proveedor o acreedor.' },
        { c: ['Anticipo a proveedor', 'D 407 + D **472** / H 572'], n: 'Anticipo a proveedor: 407 y 472, a Bancos. El IVA se devenga al pagar el anticipo.' },
        { c: ['Rappel/descuento de compra fuera de factura', 'D 572 / H 60x + H **472**'], n: 'Rappel o descuento de compra fuera de factura: Bancos a la 60 correspondiente y a 472. Se corrige el soportado.' },
        { c: ['Venta', 'D 430 / H 7xx + H **477**'], n: 'Venta: clientes, a ventas y a 477.' },
        { c: ['Anticipo de cliente', 'D 572 / H 437 + H **477**'], n: 'Anticipo de cliente: Bancos a 437 y a 477.' },
        { c: ['Rappel/descuento de venta fuera de factura', 'D 70x + D **477** / H 572'], n: 'Y rappel o descuento de venta fuera de factura: la 70 correspondiente y 477, a Bancos.' }
      ] }
    ] },
    { title: '2. Liquidación trimestral', scenes: [
      { k: 'timeline', h: 'Calendario', items: [
        { y: 'T1', t: 'Final de marzo', d: 'Pago hasta el 20 de abril', n: 'La liquidación es trimestral. Se contabiliza a final de marzo, junio, septiembre y diciembre, y se paga hasta el 20 de abril,' },
        { y: 'T2', t: 'Final de junio', d: 'Pago hasta el 20 de julio', n: 'el 20 de julio,' },
        { y: 'T3', t: 'Final de septiembre', d: 'Pago hasta el 20 de octubre', n: 'el 20 de octubre' },
        { y: 'T4', t: 'Final de diciembre', d: 'Pago hasta el **30 de enero** · única con devolución', n: 'y el 30 de enero el cuarto trimestre, que es el único en que se puede pedir la devolución.' }
      ] },
      { k: 'entry', h: 'Los tres casos', items: [
        { l: 'Repercutido > soportado (a pagar)', dr: [['repercutido', '477']], cr: [['soportado', '472'], ['diferencia', '4750']], n: 'Los tres casos. Si el repercutido es mayor que el soportado, sale a pagar: 477 a 472 y a 4750 por la diferencia. Y al pagar, 4750 a Bancos.' },
        { l: 'Soportado > repercutido (a compensar)', dr: [['repercutido', '477'], ['diferencia', '4700']], cr: [['soportado', '472']], n: 'Si el soportado es mayor: 477 y 4700 por la diferencia, a 472. Se compensa en los trimestres siguientes: 477 a 472, a 4700 y a 4750.' },
        { l: 'Devolución (solo en el 4º trimestre)', dr: [['importe', '572']], cr: [['importe', '4700']], n: 'Y la devolución, solo en el cuarto trimestre: al cobrarla, Bancos a 4700.' }
      ] },
      { k: 'entry', h: 'Ejercicio 15.1: compras 20.000, ventas 35.000 y un rappel a cliente de 1.000 (todo + IVA 21 %)', items: [
        { l: 'Compras', dr: [['20.000', '600'], ['4.200', '472']], cr: [['24.200', '400']], n: 'Ejercicio 15.1. En el trimestre: compras de mercaderías de 20.000 más IVA; ventas de 35.000 más IVA; y un rappel a un cliente, fuera de factura, de 1.000 más IVA, pagado por banco. Compras: 600, 20.000, y 472, 4.200, a proveedores 24.200.' },
        { l: 'Ventas', dr: [['42.350', '430']], cr: [['35.000', '700'], ['7.350', '477']], n: 'Ventas: clientes, 42.350, a 700 35.000 y 477 7.350.' },
        { l: 'Rappel fuera de factura', dr: [['1.000', '709 Rappels sobre ventas'], ['210', '477']], cr: [['1.210', '572']], n: 'Rappel: 709 rappels sobre ventas, 1.000, y 477, 210, a Bancos 1.210. El rappel corrige el IVA repercutido.' },
        { l: 'Liquidación: 7.350 − 210 = 7.140 repercutido; 4.200 soportado', dr: [['7.140', '477']], cr: [['4.200', '472'], ['2.940', '4750']], n: 'Liquidación: el repercutido neto es 7.350 menos 210, 7.140; el soportado, 4.200. 477, 7.140, a 472 4.200 y a 4750 2.940, a pagar.' }
      ] }
    ] },
    { title: '3. IVA no deducible y prorrata', scenes: [
      { k: 'key', term: 'IVA no deducible', def: 'Es **más coste** del bien o servicio (NV 12ª).', items: [
        { t: 'En el **leasing**, el IVA no deducible de cada cuota va a **631 Otros tributos**', n: 'El IVA no deducible es más coste del bien o servicio, según la norma 12ª. Una excepción: en el leasing, el IVA no deducible de cada cuota va a la 631, otros tributos.' }
      ] },
      { k: 'compare', h: 'Prorrata general vs especial', cols: ['General', 'Especial'], items: [
        { l: 'Cómo', c: ['% deducible = ventas con derecho a deducir / ventas totales × 100', 'Bienes solo para actividades con IVA → 100 %; solo exentas → 0 %; mixtos → prorrata general'], n: 'La prorrata, para empresas con ventas con IVA y ventas exentas. General: el porcentaje deducible es ventas con derecho a deducir entre ventas totales, por cien. Especial: el IVA de bienes usados solo en actividades con IVA se deduce al 100; solo en exentas, al 0; y en los mixtos, la prorrata general.' },
        { l: 'Cuándo', c: ['Durante el año, la definitiva del año anterior (provisional); en el 4º trimestre, la definitiva y se **regulariza**', 'Obligatoria si la general supera en **más del 10 %** el deducible de la especial'], n: 'Durante el año se usa como provisional la definitiva del año anterior; en el cuarto trimestre se calcula la definitiva y se regulariza. La especial es obligatoria si la general supera en más del 10 por ciento lo deducible con la especial.' }
      ], foot: 'Ajuste: **menos** deducible → D 634 (6341/6342) / H 472 · **más** deducible → D 472 / H 639 (6391/6392)',
        outro: 'Y el ajuste: si al final puedes deducir menos, 634 ajustes negativos, a 472. Si puedes deducir más, 472 a 639 ajustes positivos.' },
      { k: 'calc', h: 'Ejercicio 15.2: ventas con IVA 600.000, exentas 400.000; provisional 70 %; soportado 50.000', given: 'Calcula la regularización', items: [
        { d: 'Prorrata definitiva', t: '600.000 / 1.000.000 = **60 %**', n: 'Ejercicio 15.2. Ventas con IVA de 600.000 y exentas de 400.000. La prorrata provisional, del año anterior, era el 70 por ciento. IVA soportado del año, 50.000. Prorrata definitiva: 600.000 entre un millón, 60 por ciento.' },
        { d: 'Deducido durante el año', t: '50.000 × 70 % = **35.000**', n: 'Durante el año se dedujo el 70 por ciento: 35.000.' },
        { d: 'Correcto', t: '50.000 × 60 % = **30.000**', n: 'Lo correcto es el 60: 30.000.' },
        { d: 'Regularización', t: 'Sobran 5.000 deducidos → **D 634 / H 472 5.000**', n: 'Se dedujeron 5.000 de más: 634 ajustes negativos en la imposición indirecta, a 472, 5.000.' }
      ] }
    ] },
    { title: '4. Comercio exterior y regímenes especiales', scenes: [
      { k: 'table', h: 'Comercio exterior', cols: ['Operación', 'Tratamiento', 'Asiento'], items: [
        { c: ['Exportación', 'Exenta plena', 'D 4304 / H 700'], n: 'Comercio exterior. Exportación: exenta plena. 4304 clientes en moneda extranjera, a 700, sin IVA.' },
        { c: ['Importación (proveedor)', 'Sin IVA', 'D 600 / H 4004'], n: 'Importación, la factura del proveedor: sin IVA. 600 a 4004.' },
        { c: ['Importación (transitario)', 'IVA de importación + sus servicios; sus gastos son más valor de la mercancía', 'D 600 + D 472 / H 410'], n: 'Importación, la factura del transitario: incluye el IVA de importación y sus servicios, y sus gastos son más valor de la mercancía. 600 y 472, a 410.' },
        { c: ['Entrega intracomunitaria', 'Exenta plena', 'Venta sin 477'], n: 'Entrega intracomunitaria: exenta plena, una venta sin 477.' },
        { c: ['Adquisición intracomunitaria', '**Autofactura**', 'D 472 / H 477 (intracomunitario)'], n: 'Y adquisición intracomunitaria: autofactura. 472 a 477, IVA intracomunitario.' }
      ] },
      { k: 'entry', h: 'Ejercicio 15.3: compra a un proveedor alemán por 10.000 €', items: [
        { l: 'Compra', dr: [['10.000', '600']], cr: [['10.000', '400']], n: 'Ejercicio 15.3. Se compra mercancía a un proveedor alemán por 10.000 euros. Es una adquisición intracomunitaria. La compra: 600 a 400, 10.000.' },
        { l: 'Autofactura (21 %): efecto neto cero', dr: [['2.100', '472']], cr: [['2.100', '477']], n: 'Y la autofactura: 472 a 477, 2.100. Soportas y repercutes lo mismo: efecto neto cero.' }
      ] },
      { k: 'cards', h: 'Regímenes especiales', cols: 2, items: [
        { t: 'Recargo de equivalencia', d: 'Minoristas personas físicas: IVA + recargo (**5,2 % / 1,4 % / 0,5 %**) son **más coste**; en la venta, el IVA es **más ingreso** (D 430 / H 700 con IVA)', c: 'def', n: 'Dos regímenes especiales. Recargo de equivalencia, para minoristas personas físicas: el IVA y el recargo, 5,2, 1,4 o 0,5 por ciento, son más coste; y en la venta, el IVA es más ingreso: clientes a 700, con el IVA incluido.' },
        { t: 'Criterio de caja', d: 'Opcional, facturación < 2 M€: **4729 / 4779** → **4720 / 4770** al pagar o cobrar (como tarde el 31/12 del año siguiente)', c: 'def', n: 'Y criterio de caja, opcional para facturación menor de 2 millones: se usan la 4729 y la 4779, que pasan a la 4720 y la 4770 al pagar o cobrar, como tarde el 31 de diciembre del año siguiente.' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      { k: 'errors', items: [
        { bad: 'Tratar el IVA como gasto o ingreso', good: 'Normalmente **ni gasto ni ingreso**: 472 activo, 477 pasivo', n: 'Errores habituales. Tratar el IVA como gasto o ingreso: normalmente no lo es.' },
        { bad: 'Pedir devolución en cualquier trimestre', good: 'Solo en el **4º trimestre**; antes se compensa (4700)', n: 'Pedir la devolución en cualquier trimestre: solo en el cuarto; antes se compensa.' },
        { bad: 'Olvidar corregir el IVA en un rappel fuera de factura', good: 'Venta: D 70x + **D 477** · compra: H 60x + **H 472**', n: 'Olvidar corregir el IVA en un rappel fuera de factura.' },
        { bad: 'No hacer autofactura en la compra intracomunitaria', good: '**D 472 / H 477**: efecto neto cero', n: 'Y no hacer la autofactura en una adquisición intracomunitaria.' }
      ] },
      M('Repercutido 7.140 y soportado 4.200 en el trimestre. La liquidación es:', ['D 472 / H 477 + H 4700', 'D 477 7.140 / H 472 4.200 + H 4750 2.940', 'D 477 + D 4700 / H 472', 'D 4750 / H 572 7.140'], 1, 'Repercutido > soportado: **D 477 / H 472 + H 4750** por la diferencia.'),
      M('Prorrata provisional 70 %, definitiva 60 %, soportado 50.000. Regularización:', ['D 472 / H 639 5.000', 'D 634 / H 472 5.000', 'D 634 / H 472 15.000', 'No hay ajuste'], 1, 'Deducido 35.000, correcto 30.000 → sobran 5.000: **D 634 / H 472**.'),
      M('El IVA no deducible de una compra de maquinaria…', ['Va a 631', 'Es más coste de la máquina', 'Va a 472', 'Va a 634'], 1, 'Es **más coste** (NV 12ª). Solo en el **leasing** va a 631.'),
      Q('¿Qué asiento hace la empresa por el IVA en una adquisición intracomunitaria de 10.000 € (21 %)?', 'Autofactura: **D 472 / H 477 2.100**. Efecto neto cero.', { rv: true }),
      { k: 'recap', core: 'Tema 15', items: [
        { t: '472 soportado (activo) · 477 repercutido (pasivo)', n: 'Recapitulamos. 472 soportado, activo; 477 repercutido, pasivo.' },
        { t: 'Liquidación: D 477 / H 472 + H 4750 (o D 4700); devolución solo en el 4T', n: 'Liquidación trimestral contra 4750 o 4700, con devolución solo en el cuarto trimestre.' },
        { t: 'No deducible: más coste (leasing → 631)', n: 'El no deducible, más coste, salvo en el leasing.' },
        { t: 'Prorrata: ventas con derecho / totales; regularizar con 634 / 639', n: 'Prorrata y su regularización con 634 o 639.' },
        { t: 'Exportación exenta; intracomunitaria → autofactura', n: 'Y exportación exenta, adquisición intracomunitaria con autofactura. Último tema: moneda extranjera.' }
      ] }
    ] }
  ]
});
}
