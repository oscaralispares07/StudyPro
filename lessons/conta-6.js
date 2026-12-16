{
const { Q, M } = A.LX;
A.lesson('conta', 6, {
  short: 'Inversiones financieras',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Contabilidad II · Tema 6', h: 'Inversiones financieras', sub: 'Activos financieros · NV 9ª.2', meta: 'Las 4 carteras · gastos de transacción · coste amortizado y TIE · valor razonable con cambios en PN · deterioro · dividendos · ejercicios resueltos',
        intro: 'Tema 6: inversiones financieras. Es uno de los temas fuertes del supuesto práctico, así que vamos a hacer muchos asientos.' },
      { k: 'idea', label: 'La idea en una frase', text: 'Cuando la empresa compra acciones, bonos o presta dinero, lo mete en uno de **4 "cajones" (carteras)**, y **el cajón decide** por cuánto lo registras y qué haces con los cambios de valor al cierre.', src: 'Tus apuntes · Tema 6',
        n: 'La idea en una frase. Cuando la empresa compra acciones, bonos o presta dinero, lo mete en uno de cuatro cajones, las carteras. Y el cajón decide por cuánto lo registras y qué haces con los cambios de valor al cierre.' },
      { k: 'cards', h: 'Analogía de tus apuntes: tu armario', cols: 2, items: [
        { t: 'Ropa para revender en Vinted', d: 'Precio de mercado cada semana → **valor razonable con cambios en PyG**', c: 'hi', n: 'La analogía de tus apuntes: tu armario. La ropa que compras para revender en Vinted la valoras a precio de mercado cada semana: valor razonable con cambios en pérdidas y ganancias.' },
        { t: 'Dinero prestado a un amigo', d: 'Lo apuntas por lo que te debe, con intereses → **coste amortizado**', c: 'def', n: 'El dinero que prestas a un amigo y te devolverá con intereses lo apuntas por lo que te debe: coste amortizado.' },
        { t: 'Lo que guardas "por si acaso"', d: 'Lo miras de vez en cuando sin tocar resultados → **valor razonable con cambios en PN**', c: 'def', n: 'Lo que guardas por si acaso lo miras de vez en cuando sin tocar resultados: valor razonable con cambios en patrimonio neto.' },
        { t: 'La parte del negocio con tu primo', d: '→ **a coste**', c: 'def', n: 'Y la parte de un negocio que compartes con tu primo: a coste.' }
      ] },
      { k: 'idea', label: 'Truco general de examen', text: 'Antes de cada asiento: ¿en qué **cartera**? ¿por cuánto **entra** (valoración inicial)? ¿qué le pasa al **cierre** (valoración posterior)?', src: 'Tus apuntes · Cómo usar',
        n: 'Y el truco general de examen, que vale para toda la asignatura: antes de hacer un asiento pregúntate en qué cartera o categoría va, por cuánto entra, que es la valoración inicial, y qué le pasa al cierre, la valoración posterior.' }
    ] },
    { title: '1. Conceptos base', scenes: [
      { k: 'key', term: 'Instrumento financiero', alt: 'financial instrument', def: 'Contrato que crea a la vez un **activo financiero** en una empresa y un **pasivo financiero** o **instrumento de patrimonio** en otra.', items: [
        { t: 'Ejemplo: préstamo hipotecario → el banco tiene un derecho de cobro (activo) y tú una obligación de pago (pasivo)', n: 'Instrumento financiero: un contrato que crea a la vez un activo financiero en una empresa y un pasivo financiero o un instrumento de patrimonio en otra. Ejemplo: en un préstamo hipotecario, el banco tiene un derecho de cobro, un activo, y tú una obligación de pago, un pasivo.' }
      ] },
      { k: 'list', h: '¿Qué es activo financiero?', items: [
        { t: 'Dinero en caja y bancos', n: 'Son activos financieros: el dinero en caja y bancos;' },
        { t: 'Acciones de otra empresa', n: 'las acciones de otra empresa;' },
        { t: 'Bonos o pagarés de otra empresa', n: 'bonos o pagarés de otra empresa;' },
        { t: 'Derechos a cobrar (clientes, créditos)', n: 'los derechos a cobrar, como clientes o créditos;' },
        { t: 'Algunos contratos poco comunes que se liquidan con acciones propias', n: 'y algunos contratos poco comunes que se liquidan con acciones propias.' }
      ] },
      { k: 'cards', h: 'Dos ideas más', cols: 2, items: [
        { t: 'Derivados', d: 'Swap, opciones call/put, cap, floor, collar…: pueden ser **activo o pasivo** según cómo valgan en cada momento', c: 'def', n: 'Dos ideas más. Los derivados, como swaps, opciones call y put, cap, floor o collar, pueden ser activo o pasivo según cómo valgan en cada momento.' },
        { t: 'Modelo mixto', d: 'Unas cosas van a **coste** y otras a **valor razonable** (lo que pagaría el mercado hoy)', c: 'hi', n: 'Y la norma es un modelo mixto: unas cosas van a coste y otras a valor razonable, que es lo que pagaría el mercado hoy.' }
      ] }
    ] },
    { title: '2. Las 4 carteras (desde 2021)', scenes: [
      { k: 'table', h: 'Qué va en cada cartera y por cuánto entra', cols: ['Cartera', 'Qué va aquí', 'Valoración inicial'], items: [
        { c: ['**1. VR con cambios en PyG** (antes "mantenidos para negociar")', 'Acciones cotizadas para vender a c/p; híbridos; lo que se designe al inicio para evitar asimetrías contables', 'Valor razonable (precio pagado). **Gastos de transacción a PyG (669)**'], n: 'Las cuatro carteras, desde 2021. Uno: valor razonable con cambios en pérdidas y ganancias, antes mantenidos para negociar. Van aquí las acciones cotizadas compradas para vender a corto plazo, los híbridos y lo que la empresa designe al inicio para evitar asimetrías contables. Entra a valor razonable, el precio pagado, y los gastos de transacción van a pérdidas y ganancias, a la 669.' },
        { c: ['**2. Coste amortizado** (antes "préstamos y partidas a cobrar" + "mantenidas hasta vencimiento")', 'Clientes, deudores, créditos a empleados; bonos y pagarés hasta vencimiento', 'Valor razonable **+ gastos de transacción**. Créditos comerciales a c/p: se pueden dejar por el nominal'], n: 'Dos: coste amortizado, que reúne los antiguos préstamos y partidas a cobrar y las inversiones mantenidas hasta el vencimiento. Clientes, deudores, créditos a empleados, y bonos y pagarés que piensas mantener hasta vencimiento. Entra a valor razonable más gastos de transacción; los créditos comerciales a corto plazo se pueden dejar por el nominal.' },
        { c: ['**3. VR con cambios en PN** (antes "disponibles para la venta")', 'Lo que no encaja en las otras: p. ej. acciones cotizadas sin intención de venderlas pronto', 'Valor razonable **+ gastos de transacción**'], n: 'Tres: valor razonable con cambios en patrimonio neto, antes disponibles para la venta. Lo que no encaja en las otras, por ejemplo acciones cotizadas sin intención de venderlas pronto. Entra a valor razonable más gastos de transacción.' },
        { c: ['**4. A coste** (antes "grupo, multigrupo y asociadas")', 'Participaciones con control o influencia significativa (**≥ 20 %**)', 'Valor razonable **+ gastos de transacción**'], n: 'Y cuatro: a coste, antes grupo, multigrupo y asociadas. Participaciones con control o influencia significativa, a partir del 20 por ciento. Entra a valor razonable más gastos de transacción.' }
      ] },
      { k: 'table', h: 'Qué pasa al cierre y con el deterioro', cols: ['Cartera', 'Valoración posterior', 'Deterioro'], items: [
        { c: ['**1. VR con cambios en PyG**', 'Valor razonable; diferencias a **PyG** (663 / 763)', 'No aplica'], n: 'Al cierre. Cartera uno: valor razonable, con las diferencias a pérdidas y ganancias, cuentas 663 y 763. El deterioro no aplica.' },
        { c: ['**2. Coste amortizado**', 'Coste amortizado con el **tipo de interés efectivo**', 'Valor en libros vs valor actual de los flujos esperados; a PyG; test al menos al cierre'], n: 'Cartera dos: coste amortizado con el tipo de interés efectivo. Deterioro: comparas el valor en libros con el valor actual de los flujos esperados, a pérdidas y ganancias, con un test al menos al cierre.' },
        { c: ['**3. VR con cambios en PN**', 'Valor razonable; diferencias a **PN** hasta que se venda o se deteriore (entonces a PyG). Dividendos a PyG', 'Coste vs valor razonable. En acciones se presume si cae **un 40 %** o lleva **1 año y medio** sin recuperarse'], n: 'Cartera tres: valor razonable, con las diferencias a patrimonio neto hasta que se venda o se deteriore, y entonces a pérdidas y ganancias. Los dividendos van a pérdidas y ganancias. Deterioro: coste frente a valor razonable; en acciones se presume si la cotización cae un 40 por ciento o lleva un año y medio sin recuperarse.' },
        { c: ['**4. A coste**', 'Coste menos deterioro', 'Valor en libros − importe recuperable; a PyG; **reversible** con el límite del coste'], n: 'Cartera cuatro: coste menos deterioro. El deterioro es valor en libros menos importe recuperable, a pérdidas y ganancias, y es reversible con el límite del coste.' }
      ] },
      { k: 'key', term: 'Duda típica: ¿los gastos de compra van al coste o a gastos?', def: '**Solo en la cartera 1** van a gastos (**669**). En las otras tres **se suman** al valor de la inversión.', items: [],
        intro: 'La duda típica: ¿los gastos de compra van al coste o a gastos? Solo en la cartera uno, valor razonable con cambios en pérdidas y ganancias, van a gastos, a la 669. En las otras tres se suman al valor de la inversión.' },
      { k: 'cards', h: 'Importe recuperable (cartera 4)', cols: 3, items: [
        { t: 'Definición', d: 'El **mayor** entre (valor razonable − costes de venta) y el valor actual de los flujos futuros', c: 'def', n: 'Para el deterioro de la cartera cuatro necesitas el importe recuperable: el mayor entre el valor razonable menos los costes de venta y el valor actual de los flujos futuros.' },
        { t: 'Si no hay mejor evidencia', d: '**PN de la participada + plusvalías tácitas**', c: 'def', n: 'Si no hay mejor evidencia: el patrimonio neto de la participada más las plusvalías tácitas.' },
        { t: 'En el supuesto del profe', d: '**VTC** = PN / nº acciones × acciones que tienes', c: 'hi', n: 'Y en el supuesto del profe se calcula con el valor teórico contable: patrimonio neto entre número de acciones, por las acciones que tienes.' }
      ] }
    ] },
    { title: '3. Coste amortizado y tipo de interés efectivo', scenes: [
      { k: 'formula', h: 'Coste amortizado', f: ['Coste amortizado', '=', 'Coste inicial', '− Cobros de principal', '± Intereses imputados (TIE)', '− Deterioros'], items: [
        { p: [2, 3], t: 'Partes de lo que pagaste y restas lo que te devuelven de principal', d: '', n: 'Coste amortizado: coste inicial, menos cobros de principal, más o menos intereses imputados con el tipo efectivo, menos deterioros.' },
        { p: 4, t: 'TIE: iguala lo que pagaste con todo lo que vas a cobrar', d: 'Intereses del año = valor al inicio × TIE. El cupón (interés explícito) puede ser distinto: la diferencia (interés implícito) sube o baja el valor del bono', n: 'El tipo de interés efectivo, el TIE, iguala lo que pagaste con todo lo que vas a cobrar. Los intereses del año son el valor al inicio por el TIE. Lo que cobras de cupón, el interés explícito, puede ser distinto: la diferencia, el interés implícito, sube o baja el valor del bono.' }
      ] },
      { k: 'table', h: 'Ejemplo del tema: bono comprado por 1.137 € (TIE 7 %)', cols: ['Año', 'Cobro', 'Valor inicial', 'Ingreso fin. (× 7 %)', 'Valor final'], items: [
        { c: ['2007', '60', '1.137', '79,59', '1.156,59'], n: 'El ejemplo del tema. Compras un bono el 1 de enero de 2007 por 1.137 euros; te devolverán 1.200 el 31 de diciembre de 2009; cupón del 5 por ciento sobre 1.200, 60 euros al año; TIE del 7 por ciento. 2007: cobras 60. El valor inicial es 1.137, el ingreso financiero es 1.137 por 0,07, 79,59, y el valor final es 1.137 más 79,59 menos 60: 1.156,59.' },
        { c: ['2008', '60', '1.156,59', '80,97', '1.177,56'], n: '2008: partes de 1.156,59, ingreso de 80,97, cobras 60, valor final 1.177,56.' },
        { c: ['2009', '1.260', '1.177,56', '82,43', '0'], n: '2009: ingreso de 82,43 y cobras 1.260, el último cupón más los 1.200 del reembolso. El valor queda a cero.' },
        { c: ['**Total**', '**1.380**', '', '**243**', ''], n: 'Totales: cobras 1.380 e imputas 243 de ingresos.' }
      ] },
      { k: 'entry', h: 'Los asientos del bono', items: [
        { l: '1/1/07 · Compra', dr: [['1.137', 'Activo fin. a coste amortizado']], cr: [['1.137', '572 Bancos']], n: 'Los asientos. Compra: Activo financiero a coste amortizado, 1.137, a Bancos.' },
        { l: '31/12/07 · Intereses', dr: [['19,59', 'Activo fin. a coste amortizado'], ['60', 'Intereses a cobrar / Bancos']], cr: [['79,59', 'Ingresos financieros']], n: 'A 31 de diciembre de 2007: el ingreso financiero es 79,59. Cobras 60, a intereses a cobrar o bancos, y la diferencia, 19,59, que es el interés implícito, aumenta el valor del activo.' },
        { l: '2008 y 2009', dr: [['20,97 / 22,43', 'Activo fin. a coste amortizado'], ['60', 'Intereses a cobrar / Bancos']], cr: [['80,97 / 82,43', 'Ingresos financieros']], n: 'En 2008 y 2009, igual: 20,97 más 60, y 22,43 más 60.' },
        { l: 'Reembolso', dr: [['1.200', '572 Bancos']], cr: [['1.200', 'Activo fin. a coste amortizado']], n: 'Y el reembolso: Bancos, 1.200, a Activo financiero a coste amortizado.' }
      ] },
      { k: 'key', term: 'Truco de comprobación', def: 'Total de ingresos = total cobrado − precio pagado', items: [
        { t: '243 = 1.380 − 1.137', n: 'El truco para comprobar el cuadro: el total de ingresos es el total cobrado menos el precio pagado. 243 igual a 1.380 menos 1.137. Si no te cuadra, revisa los redondeos.' }
      ] }
    ] },
    { title: '4. Valor razonable con cambios en PN', scenes: [
      { k: 'table', h: 'Ejemplo: acciones en VR con cambios en PN', cols: ['Año', 'Cotización', 'Asiento', 'Por qué'], items: [
        { c: ['1', '100', 'D Activos financieros 100 / H Bancos 100', 'Compra'], n: 'Ejemplo de acciones en la cartera de valor razonable con cambios en patrimonio neto. Año 1: compras por 100. Activos financieros a Bancos, 100.' },
        { c: ['2', '130', 'D Activos financieros 30 / H PN 30', 'Sube: a PN'], n: 'Año 2: cotizan a 130. Sube 30, y la subida va a patrimonio neto: Activos financieros a patrimonio neto, 30.' },
        { c: ['3', '115', 'D PN 15 / H Activos financieros 15', 'Baja 11,5 %: **no es deterioro**'], n: 'Año 3: baja a 115. Es una bajada del 11,5 por ciento: no es deterioro. Patrimonio neto a Activos financieros, 15.' },
        { c: ['4', '50', 'D PN 15 + D PyG 50 / H Activos financieros 65', 'Cae 61,5 % en 2 años: **deterioro**. Se quita lo acumulado en PN y el resto a PyG'], n: 'Año 4: cae a 50. Ha caído un 61,5 por ciento en dos años: es deterioro. Se quita lo que quedaba acumulado en patrimonio neto, 15, y el resto, 50, va a pérdidas y ganancias. En total, 65 menos de activo.' },
        { c: ['5', '110', 'D Activos financieros 60 / H PN 60', 'Acciones: la recuperación va a **PN**. Si fuera deuda: 50 a PyG y 10 a PN'], n: 'Año 5: se recupera a 110. En acciones, la recuperación va a patrimonio neto: Activos financieros a patrimonio neto, 60. Ojo: si fuera un valor de deuda, 50 irían a pérdidas y ganancias, revirtiendo el deterioro, y 10 a patrimonio neto.' }
      ] },
      { k: 'list', h: 'Intereses, dividendos y bajas', items: [
        { t: 'Intereses', d: 'Método del tipo de interés efectivo', n: 'Intereses, dividendos y bajas. Los intereses, por el método del tipo de interés efectivo.' },
        { t: 'Dividendos: cuando se **declara el derecho**', d: 'Acuerdo de la junta, no al cobrar: **D 545 / H 760**', n: 'Los dividendos se registran cuando se declara el derecho, con el acuerdo de la junta, no al cobrar: 545 dividendo a cobrar, a 760 ingresos de participaciones.' },
        { t: 'En la compra, aparte', d: 'Los intereses devengados no vencidos y los dividendos ya acordados', n: 'En la compra, los intereses devengados no vencidos y los dividendos ya acordados se apuntan aparte.' },
        { t: 'Dividendo de beneficios **anteriores a tu compra**', d: 'No es ingreso: **reduce el coste**', n: 'Un dividendo que viene de beneficios anteriores a tu compra no es ingreso: reduce el coste.' },
        { t: 'Baja', d: 'Se extinguen los derechos; se ceden con sus riesgos y beneficios; o no se ceden ni retienen los riesgos pero sí el **control**. Fondo sobre forma', n: 'La baja: cuando se extinguen los derechos, cuando se ceden con sus riesgos y beneficios, o cuando no se ceden ni retienen los riesgos pero sí el control. Fondo sobre forma.' },
        { t: 'Reclasificaciones', d: 'NV 9ª.2.5 (cambió en 2021)', n: 'Y las reclasificaciones, en la norma 9ª, apartado 2.5, que cambió en 2021.' }
      ] }
    ] },
    { title: '5. Ejercicios resueltos', scenes: [
      { k: 'entry', h: 'Ejercicio 6.1: 1.000 acciones a 10 € para vender pronto · comisión 50 € · cierre a 11 €', items: [
        { l: 'Cartera 1 (VR con cambios en PyG) → la comisión es gasto', dr: [['10.000', '540 Inv. fin. instr. patrimonio c/p'], ['50', '669 Otros gastos financieros']], cr: [['10.050', '572 Bancos']], n: 'Ejercicio 6.1, de práctica, con su solución en tus apuntes. La empresa compra mil acciones cotizadas a 10 euros para venderlas en pocos meses, con una comisión de 50 euros. Al cierre cotizan a 11. Primero, la cartera: para vender pronto, valor razonable con cambios en pérdidas y ganancias, así que la comisión es gasto. Compra: 540, 10.000, y 669, 50, a Bancos, 10.050.' },
        { l: 'Cierre: 11.000 − 10.000 = +1.000', dr: [['1.000', '540']], cr: [['1.000', '763 Beneficios por valoración a VR']], n: 'Al cierre valen 11.000, mil más: 540 a 763 beneficios por valoración a valor razonable, 1.000.' }
      ] },
      { k: 'entry', h: 'Ejercicio 6.2: mismos datos, sin intención de vender pronto', items: [
        { l: 'Cartera 3 (VR con cambios en PN) → la comisión **se suma** al coste', dr: [['10.050', '250 Inv. fin. l/p instr. patrimonio']], cr: [['10.050', '572 Bancos']], n: 'Ejercicio 6.2: mismos datos, pero sin intención de venderlas pronto y no son del grupo. Cartera tres, valor razonable con cambios en patrimonio neto: la comisión se suma al coste. 250, 10.050, a Bancos.' },
        { l: 'Cierre: 11.000 − 10.050 = +950', dr: [['950', '250']], cr: [['950', '(PN) Ajustes por cambios de valor']], n: 'Al cierre: 11.000 menos 10.050, 950. 250 a Ajustes por cambios de valor, en el patrimonio neto. No pasa por pérdidas y ganancias.' }
      ] },
      { k: 'compare', h: '6.1 vs 6.2: lo que cambia por la cartera', cols: ['6.1 · VR con cambios en PyG', '6.2 · VR con cambios en PN'], items: [
        { l: 'Comisión', c: ['Gasto: **669** 50', 'Mayor coste: **250** 10.050'], n: 'Compara los dos. La comisión: en el 6.1 es gasto, en el 6.2 mayor coste.' },
        { l: 'Cierre', c: ['+1.000 a **763** (PyG)', '+950 a **Ajustes por cambios de valor** (PN)'], n: 'El cierre: en el 6.1, más mil a pérdidas y ganancias; en el 6.2, más 950 a patrimonio neto. Mismos hechos, distinta cartera, distintos asientos.' }
      ] },
      { k: 'table', h: 'Ejercicio 6.3: bono comprado por 950 €, reembolso 1.000 €, cupón 4 %, TIE 6,76 %', cols: ['Año', 'Cobro', 'Valor inicial', 'Ingreso (× 6,76 %)', 'Valor final'], items: [
        { c: ['X1', '40', '950,00', '64,22', '974,22'], n: 'Ejercicio 6.3. El 1 de enero de X1 se compra un bono por 950 euros que se reembolsará por 1.000 el 31 de diciembre de X2, con cupón anual del 4 por ciento sobre 1.000, 40 euros. Se mantiene hasta el vencimiento: coste amortizado. TIE del 6,76. X1: ingreso, 950 por 0,0676, 64,22; cobras 40; valor final 974,22.' },
        { c: ['X2', '1.040', '974,22', '65,78*', '0'], n: 'X2: ingreso de 65,78, ajustado por redondeo, y cobras 1.040.' },
        { c: ['**Total**', '**1.080**', '', '**130,00**', ''], n: 'Comprobación: total de ingresos, 130, igual a 1.080 cobrados menos 950 pagados.' }
      ], foot: '*Ajustado por redondeo para que cuadre: 1.080 − 950 = 130.' },
      { k: 'entry', h: 'Ejercicio 6.3: asientos', items: [
        { l: '1/1/X1', dr: [['950', '251 Valores repr. de deuda l/p']], cr: [['950', '572']], n: 'Asientos. 1 de enero de X1: 251 valores representativos de deuda a largo, 950, a Bancos.' },
        { l: '31/12/X1', dr: [['24,22', '251'], ['40', '572']], cr: [['64,22', '761 Ingresos de valores de deuda']], n: '31 de diciembre de X1: 251, 24,22, y Bancos, 40, a 761 ingresos de valores representativos de deuda, 64,22. Y al cierre de X1, como vence en un año, se reclasifica a corto plazo, a la 541.' },
        { l: '31/12/X2', dr: [['25,78', '251'], ['40', '572']], cr: [['65,78', '761']], n: '31 de diciembre de X2: 25,78 y 40, a 761, 65,78.' },
        { l: 'Reembolso (antes, reclasificar a c/p 541 al cierre de X1)', dr: [['1.000', '572']], cr: [['1.000', '251']], n: 'Y el reembolso: Bancos a 251, 1.000. Tus apuntes lo dejan en la 251 recordando que antes hay que reclasificar a corto plazo.' }
      ] },
      { k: 'calc', h: 'Ejercicio 6.4: ¿hay deterioro en la participación del 30 %?', given: '3.000 de 10.000 acciones · coste 50.000 € · PN de la participada al cierre 120.000 €', items: [
        { d: 'Cartera', t: 'Participación del 30 % → **a coste**', n: 'Ejercicio 6.4. La empresa tiene el 30 por ciento de otra, 3.000 de sus 10.000 acciones, que le costó 50.000 euros. El patrimonio neto de la participada al cierre es de 120.000. ¿Hay deterioro? Primero la cartera: con el 30 por ciento hay influencia significativa, cartera a coste.' },
        { d: 'VTC por acción', t: '120.000 / 10.000 = **12 €**', n: 'Valor teórico contable por acción: 120.000 entre 10.000, 12 euros.' },
        { d: 'Importe recuperable', t: '12 × 3.000 = **36.000 €**', n: 'Por tus 3.000 acciones: 36.000 euros.' },
        { d: 'Comparación', t: '50.000 > 36.000 → deterioro de **14.000 €**', n: 'Valor en libros, 50.000, mayor que 36.000: deterioro de 14.000.' }
      ] },
      { k: 'entry', h: 'Ejercicio 6.4: el asiento de deterioro', items: [
        { l: 'Deterioro', dr: [['14.000', '696 Pérdidas por deterioro de participaciones l/p']], cr: [['14.000', '293 Deterioro de valor de participaciones l/p']], n: 'El asiento: 696 pérdidas por deterioro de participaciones a largo plazo, a 293 deterioro de valor de participaciones a largo plazo, 14.000.' }
      ] }
    ] },
    { title: '6. Supuesto de examen (Conservas ARO): apartado M', scenes: [
      { k: 'idea', label: 'Supuesto solucionado del Campus', text: '"Conservas ARO", 2019, IS 25 %. Apartado **M) Activos financieros**: tres inversiones, tres carteras distintas. Importes de la solución oficial.', src: 'Tus apuntes · Supuesto tipo examen',
        n: 'Ahora el supuesto solucionado del Campus, Conservas ARO, ejercicio 2019. El apartado M son activos financieros: tres inversiones, cada una en una cartera distinta. Los importes son los de la solución oficial.' },
      { k: 'entry', h: 'M.1) Acciones BNP para rendimiento a c/p → VR con cambios en PyG', items: [
        { l: 'Compra: 12.000 × 4,70 = 56.400 + 385 de gastos', dr: [['56.400', '540'], ['385', '669']], cr: [['56.785', '572']], n: 'Uno: acciones BNP compradas para obtener rendimiento a corto plazo. Cartera de valor razonable con cambios en pérdidas y ganancias. 12.000 acciones a 4,70, 56.400, más 385 de gastos, que van a la 669. 540 y 669 a Bancos, 56.785.' },
        { l: 'Dividendo anunciado: 12.000 × 0,52 = 6.240 (se cobra en 2020)', dr: [['6.240', '545 Dividendo a cobrar']], cr: [['6.240', '760']], n: 'Se anuncia un dividendo de 0,52 por acción, 6.240, que se cobra en 2020: se registra ya, al declararse el derecho. 545 a 760.' },
        { l: 'Cierre a 4,30 → 51.600', dr: [['4.800', '663 Pérdidas por valoración a VR']], cr: [['4.800', '540']], n: 'Al cierre cotizan a 4,30: valen 51.600, 4.800 menos. 663 a 540, 4.800.' }
      ] },
      { k: 'entry', h: 'M.2) Bonos a mantener hasta vencimiento → coste amortizado', items: [
        { l: 'Compra: 24.700 + 500 de gastos = 25.200', dr: [['25.200', '251']], cr: [['25.200', '572']], n: 'Dos: bonos que se mantendrán hasta el vencimiento. Coste amortizado, así que los gastos se suman: 24.700 más 500, 25.200. 251 a Bancos.' },
        { l: 'Cupón 2019 = 24.700 × 5 % × 230/365 = 778; interés efectivo 681; implícito −97', dr: [['778', '546 Intereses c/p de valores de deuda']], cr: [['681', '761'], ['97', '251']], n: 'Al cierre: el cupón devengado en 2019 es 24.700 por el 5 por ciento por 230 entre 365 días, 778. Pero el interés efectivo es solo 681: el interés implícito es negativo, menos 97, porque el bono costó 25.200, más que los 24.700 sobre los que se calcula el cupón. Por eso: 546 a 761, 681, y a 251, 97, que baja el valor del bono.' }
      ] },
      { k: 'calc', h: 'M.3) 40 % de una PYME → a coste', given: '40.000 acciones × 2 € + 2.500 de gastos · PN de la participada 250.000 · 100.000 acciones', items: [
        { d: 'Coste', t: '40.000 × 2 + 2.500 = **82.500** → D 240 / H 572', n: 'Tres: el 40 por ciento de una pyme, cartera a coste. 40.000 acciones a 2 euros más 2.500 de gastos: 82.500. 240 participaciones en partes vinculadas, a Bancos.' },
        { d: 'VTC', t: '250.000 / 100.000 = 2,5 × 40.000 = **100.000**', n: 'Test de deterioro con el valor teórico contable: 250.000 entre 100.000 acciones, 2,5, por 40.000: 100.000.' },
        { d: 'Comparación', t: '100.000 > 82.500 → **sin deterioro**', n: 'Como 100.000 es mayor que 82.500, no hay deterioro.' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      { k: 'errors', items: [
        { bad: 'Sumar la comisión al coste en la cartera de VR con cambios en PyG', good: 'Solo ahí va a gasto (**669**); en las otras tres se suma', n: 'Errores habituales. Sumar la comisión al coste en la cartera de valor razonable con cambios en pérdidas y ganancias: ahí va a gasto, a la 669; en las otras tres se suma.' },
        { bad: 'Llevar a PyG la subida de valor de unas acciones en VR con cambios en PN', good: 'Va a **PN** (Ajustes por cambios de valor) hasta la venta o el deterioro', n: 'Llevar a pérdidas y ganancias la subida de unas acciones de la cartera de patrimonio neto: va a patrimonio neto hasta la venta o el deterioro.' },
        { bad: 'Registrar el dividendo cuando se cobra', good: 'Cuando se **declara el derecho** (junta): D 545 / H 760', n: 'Registrar el dividendo cuando se cobra: se registra cuando se declara el derecho.' },
        { bad: 'Calcular los intereses del bono con el cupón', good: 'Ingreso = valor al inicio × **TIE**; el cupón es solo el cobro', n: 'Y calcular el ingreso del bono con el cupón: el ingreso es el valor al inicio por el tipo efectivo; el cupón es solo lo que cobras.' }
      ] },
      M('Compras acciones cotizadas para venderlas en pocos meses y pagas 50 € de comisión. La comisión…', ['Se suma al coste de la inversión', 'Va a 669 Otros gastos financieros', 'Va a patrimonio neto', 'Se registra como deterioro'], 1, 'Cartera de **VR con cambios en PyG**: los gastos de transacción van a **PyG (669)**.'),
      M('Unas acciones en VR con cambios en PN caen un 11,5 % en un año. ¿Qué haces?', ['Deterioro a PyG', 'Bajas el valor contra PN; no es deterioro', 'Nada, se quedan a coste', 'Lo llevas a 663'], 1, 'Una caída del 11,5 % **no es deterioro** (se presume con un 40 % o año y medio sin recuperarse): la bajada va a **PN**.'),
      M('Un dividendo procede de beneficios generados antes de que compraras las acciones. ¿Cómo se registra?', ['Ingreso en 760', 'Ingreso en 763', 'Reduce el coste de la inversión', 'Va a reservas'], 2, '**No es ingreso: reduce el coste.**'),
      Q('Tienes el 30 % de una sociedad (3.000 de 10.000 acciones), coste 50.000 €, PN de la participada 120.000 €. ¿Deterioro?', 'VTC = 12 € × 3.000 = 36.000 → deterioro de **14.000 €**: D 696 / H 293.', { rv: true }),
      Q('Bono comprado por 1.137 €, cobrarás en total 1.380 €. ¿Cuántos ingresos financieros imputarás en total?', '**243 €** = 1.380 − 1.137.', { rv: true }),
      { k: 'recap', core: 'Tema 6', items: [
        { t: 'Cartera → valoración inicial → cierre', n: 'Recapitulamos. Antes de cada asiento: cartera, valoración inicial y cierre.' },
        { t: 'Gastos de transacción: a 669 solo en VR con cambios en PyG', n: 'Gastos de transacción: a gasto solo en la cartera de valor razonable con cambios en pérdidas y ganancias.' },
        { t: 'Coste amortizado: ingreso = valor inicial × TIE; total ingresos = cobrado − pagado', n: 'Coste amortizado: ingreso igual a valor inicial por TIE, y el total de ingresos es lo cobrado menos lo pagado.' },
        { t: 'VR con cambios en PN: diferencias a PN; deterioro (40 % o 1,5 años) a PyG', n: 'Valor razonable con cambios en patrimonio neto: las diferencias a patrimonio neto, y el deterioro, que se presume con un 40 por ciento o año y medio, a pérdidas y ganancias.' },
        { t: 'A coste: deterioro = libros − recuperable (VTC); D 696 / H 293', n: 'Y a coste: deterioro igual a valor en libros menos importe recuperable, con el valor teórico contable en el supuesto del profe. Próximo tema: fondos propios.' }
      ] }
    ] }
  ]
});
}
