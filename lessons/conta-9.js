{
const { Q, M } = A.LX;
A.lesson('conta', 9, {
  short: 'Fondos propios',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Contabilidad II · Tema 9', h: 'Patrimonio neto: fondos propios', sub: 'Constitución de la SA · ampliaciones · reducciones · acciones propias · aplicación del resultado', meta: 'Llegó por el Aula Inversa 2 · los tres valores de una acción · derecho de suscripción · reserva legal · dividendo a cuenta',
        intro: 'Tema 9: patrimonio neto, fondos propios. Llegó por el Aula Inversa 2. Veremos cómo entra el patrimonio, cómo sale y cómo se reparte el beneficio.' },
      { k: 'idea', label: 'La idea en una frase', text: 'El patrimonio neto es lo que quedaría para los socios si vendieras todos los activos y pagaras todas las deudas: aquí ves cómo **entra** (constitución, ampliaciones), cómo **sale** (reducciones, acciones propias) y cómo se **reparte** el beneficio.', src: 'Tus apuntes · Tema 9',
        n: 'La idea en una frase. El patrimonio neto es lo que quedaría para los socios si vendieras todos los activos y pagaras todas las deudas. Aquí ves cómo entra, con la constitución y las ampliaciones; cómo sale, con reducciones y acciones propias; y cómo se reparte el beneficio.' },
      { k: 'cards', h: 'Analogía: un bote común entre amigos', cols: 3, items: [
        { t: 'Capital social', d: 'Lo que cada uno se comprometió a poner (escrito ante notario)', c: 'def', n: 'La analogía: una sociedad anónima es un bote común entre amigos. El capital social es lo que cada uno se comprometió a poner, escrito ante notario.' },
        { t: 'Reservas', d: 'Ahorros que el grupo decide no repartirse', c: 'def', n: 'Las reservas son ahorros que el grupo decide no repartirse.' },
        { t: 'Beneficio', d: 'Se reparte o se guarda según vote la junta', c: 'hi', n: 'Y el beneficio de cada año se reparte o se guarda según vote la junta.' }
      ] },
      { k: 'compare', h: 'Qué entra y qué no (Aula Inversa 2)', cols: ['Entra', 'No entra'], items: [
        { l: '', c: ['Constitución de la **SA** (no la SL)', 'Clasificar patrimonio / pasivo / instrumento compuesto'], n: 'Qué entra y qué no. Entra la constitución de la sociedad anónima, no la limitada. No entra clasificar entre patrimonio, pasivo o instrumento compuesto.' },
        { l: '', c: ['Ampliaciones', 'Aportaciones a fin de año con inscripción al año siguiente'], n: 'Entran las ampliaciones. No entran las aportaciones a fin de año con inscripción al año siguiente.' },
        { l: '', c: ['Acciones propias', 'Cálculo del PN para repartir dividendos'], n: 'Entran las acciones propias. No entra el cálculo del patrimonio neto para repartir dividendos.' },
        { l: '', c: ['Aplicación del resultado', 'Reservas de nivelación'], n: 'Y entra la aplicación del resultado; no entran las reservas de nivelación. Además, se acepta usar las cuentas 103 y 104 sin subcuentas.' }
      ], foot: 'Se acepta usar **103 y 104 sin subcuentas**.' }
    ] },
    { title: '1. Qué es el patrimonio neto', scenes: [
      { k: 'formula', h: 'Las tres partes del patrimonio neto', f: ['PN', '=', '1) Fondos propios', '+', '2) Ajustes por cambios de valor', '+', '3) Subvenciones, donaciones y legados'], items: [
        { p: 2, t: 'Este tema', d: '', n: 'El patrimonio neto tiene tres partes: uno, fondos propios, que es este tema;' },
        { p: 4, t: 'Lo viste en el tema 6 (VR con cambios en PN)', d: '', n: 'dos, ajustes por cambios de valor, como los de la cartera de valor razonable con cambios en patrimonio neto del tema 6;' },
        { p: 6, t: 'Tema 10', d: '', n: 'y tres, subvenciones, donaciones y legados, que es el tema 10.' }
      ] },
      { k: 'compare', h: 'Fondos propios: qué suma y qué resta', cols: ['Suma (+)', 'Resta (−)'], items: [
        { l: '1', c: ['Capital', 'Capital no exigido'], n: 'Los fondos propios. Suman: el capital. Restan: el capital no exigido.' },
        { l: '2', c: ['Reservas', 'Acciones propias'], n: 'Suman las reservas; restan las acciones propias.' },
        { l: '3', c: ['Remanente', 'Resultados negativos'], n: 'Suma el remanente; restan los resultados negativos de ejercicios anteriores.' },
        { l: '4', c: ['Aportaciones de socios', 'Resultado (−)'], n: 'Suman las aportaciones de socios; resta el resultado si es negativo.' },
        { l: '5', c: ['Resultado (+)', 'Dividendo a cuenta'], n: 'Y suma el resultado si es positivo; resta el dividendo a cuenta.' }
      ] },
      { k: 'cards', h: 'Dos conceptos', cols: 2, items: [
        { t: 'Instrumento de patrimonio', d: 'Participación residual (acciones, participaciones). **Sin obligación de devolverlo**', c: 'def', n: 'Dos conceptos. Instrumento de patrimonio: una participación residual, como acciones o participaciones, sin obligación de devolverlo.' },
        { t: 'PN "mercantil"', d: 'La ley lo compara con el capital para **limitar dividendos**, obligar a **reducir capital** o **disolver**', c: 'def', n: 'Y el patrimonio neto mercantil: la ley lo compara con el capital para limitar dividendos, obligar a reducir capital o disolver la sociedad.' }
      ] },
      { k: 'table', h: 'Los tres valores de una acción', cols: ['Valor', 'Qué es', 'Fórmula'], items: [
        { c: ['**Nominal (VN)**', 'Parte del capital de cada acción', 'Capital social / nº acciones'], n: 'Los tres valores de una acción. El nominal: la parte del capital de cada acción, capital social entre número de acciones.' },
        { c: ['**Emisión (VE)**', 'Precio al que se emite; **nunca menor que el VN**. Si es mayor, hay **prima**', 'VE − VN = prima por acción'], n: 'El de emisión: el precio al que se emite, nunca menor que el nominal. Si es mayor, hay prima: emisión menos nominal es la prima por acción.' },
        { c: ['**Teórico contable (VTC)**', 'Lo que "vale" según el balance', 'PN / nº acciones en circulación'], n: 'Y el teórico contable: lo que vale según el balance, patrimonio neto entre número de acciones en circulación.' }
      ] }
    ] },
    { title: '2. Constitución de una SA', scenes: [
      { k: 'cards', h: 'Las reglas', cols: 3, items: [
        { t: 'Existe con escritura + inscripción', d: 'Escritura pública + **Registro Mercantil**; hasta inscribir **no se usa la 100**', c: 'hi', n: 'La sociedad anónima existe con escritura pública e inscripción en el Registro Mercantil. Hasta inscribir no se usa la cuenta 100.' },
        { t: 'Desembolso mínimo 25 %', d: 'Se puede dejar pendiente parte del **nominal**…', c: 'def', n: 'En la anónima se puede dejar pendiente parte del nominal: el desembolso mínimo es el 25 por ciento.' },
        { t: '…pero la prima se paga entera', d: '', c: 'err', n: 'Pero la prima se paga entera.' }
      ] },
      { k: 'flow', h: 'Los tres pasos de la constitución', items: [
        { s: '1', t: 'Emisión', d: 'D **190** Acciones emitidas / H **194** Capital emitido pendiente de inscripción (incluye prima)', n: 'Los tres pasos. Uno, emisión: 190 acciones emitidas, a 194 capital emitido pendiente de inscripción, incluida la prima.' },
        { s: '2', t: 'Suscripción y desembolso', d: 'D 572 (o el bien) + D **103** Socios por desembolsos no exigidos (+ D 104 aportaciones no dinerarias pendientes) / H **190**', n: 'Dos, suscripción y desembolso: Bancos o el bien aportado, más 103 socios por desembolsos no exigidos, y 104 si hay aportaciones no dinerarias pendientes, a 190.' },
        { s: '3', t: 'Inscripción', d: 'D **194** / H **100** + H **110** Prima de emisión', n: 'Tres, inscripción: 194 a 100 capital social y 110 prima de emisión.' }
      ] },
      { k: 'compare', h: 'Gastos de constitución vs de primer establecimiento', cols: ['Constitución y ampliación', 'Primer establecimiento'], items: [
        { l: 'Qué son', c: ['Notario, registro, comisiones', 'Gastos económicos'], n: 'Y los gastos. Los de constitución y ampliación, notario, registro y comisiones,' },
        { l: 'Asiento', c: ['**Contra reservas**, sin pasar por PyG: D **113** / H 572', 'A **PyG**: D 62x / H 572'], n: 'van contra reservas, sin pasar por pérdidas y ganancias: 113 a Bancos. Los de primer establecimiento, que son gastos económicos, van a pérdidas y ganancias: una cuenta del 62 a Bancos.' }
      ] },
      { k: 'calc', h: 'Ejercicio 9.1: 10.000 acciones de VN 10 € emitidas a 12 €, desembolso mínimo', given: 'Gastos de notario y registro: 3.000 €', items: [
        { d: 'Capital', t: '10.000 × 10 = **100.000**', n: 'Ejercicio 9.1, de práctica. Se constituye una anónima con 10.000 acciones de 10 euros de nominal emitidas a 12. Los socios desembolsan el mínimo legal en efectivo, y hay 3.000 de gastos de notario y registro. Capital: 100.000.' },
        { d: 'Prima', t: '10.000 × 2 = **20.000**', n: 'Prima: 2 euros por acción, 20.000.' },
        { d: 'Desembolso', t: '25 % × 100.000 + 100 % de la prima = 25.000 + 20.000 = **45.000**', n: 'Desembolso: el 25 por ciento del nominal más toda la prima, 25.000 más 20.000, 45.000.' },
        { d: 'Pendiente (103)', t: '120.000 − 45.000 = **75.000**', n: 'Queda pendiente, en la 103, 75.000.' }
      ] },
      { k: 'entry', h: 'Ejercicio 9.1: asientos', items: [
        { l: 'Emisión', dr: [['120.000', '190 Acciones emitidas']], cr: [['120.000', '194 Capital emitido pte. inscripción']], n: 'Los asientos. Emisión: 190 a 194, 120.000.' },
        { l: 'Suscripción y desembolso', dr: [['45.000', '572 Bancos'], ['75.000', '103 Socios desembolsos no exigidos']], cr: [['120.000', '190']], n: 'Suscripción y desembolso: Bancos 45.000 y 103 75.000, a 190, 120.000.' },
        { l: 'Inscripción', dr: [['120.000', '194']], cr: [['100.000', '100 Capital social'], ['20.000', '110 Prima de emisión']], n: 'Inscripción: 194 a 100 capital, 100.000, y 110 prima, 20.000.' },
        { l: 'Gastos', dr: [['3.000', '113 Reservas voluntarias']], cr: [['3.000', '572']], n: 'Y los gastos, contra reservas: 113 a Bancos, 3.000.' }
      ] }
    ] },
    { title: '3. Ampliaciones de capital', scenes: [
      { k: 'cards', h: 'Para qué y qué riesgo tienen', cols: 3, items: [
        { t: 'Ventajas', d: 'Mejoran la **garantía** frente a terceros y dan **financiación**', c: 'ok', n: 'Las ampliaciones de capital mejoran la garantía frente a terceros y dan financiación.' },
        { t: 'Riesgo: efecto dilución', d: 'Los socios antiguos pierden valor', c: 'err', n: 'El riesgo es el efecto dilución de los socios antiguos.' },
        { t: 'Protección', d: '**Derecho de suscripción preferente**: VT antes − VT después · **Prima de emisión**: emitir al VTC para no diluir', c: 'hi', n: 'La protección: el derecho de suscripción preferente, cuyo valor teórico es el valor teórico de la acción antes menos el de después; y la prima de emisión, emitir al valor teórico contable para no diluir.' }
      ] },
      { k: 'table', h: 'Ejemplo: capital 1.000 (1.000 acciones de 1 €) + reservas 500 → PN 1.500, VT 1,5 €', cols: ['Caso', 'Asiento', 'PN después', 'VT después', 'Socio antiguo'], items: [
        { c: ['**A la par** (1×1, VE = 1 €)', 'D 572 1.000 / H 100 1.000', '2.500', '1,25 €', 'Pierde 0,25 € → derecho de suscripción = **0,25 €**'], n: 'El ejemplo del tema. Capital de 1.000, mil acciones de un euro, más 500 de reservas: patrimonio neto de 1.500 y valor teórico de 1,5. Ampliación una por una a la par, a un euro: Bancos a capital, 1.000. El patrimonio queda en 2.500 entre 2.000 acciones: 1,25. El socio antiguo pierde 0,25 por acción: ese es el valor del derecho de suscripción.' },
        { c: ['**Con prima** (VE = 1,5 €)', 'D 572 1.500 / H 100 1.000 + H 110 500', '3.000', '1,5 €', '**No pierde**'], n: 'Con prima, emitiendo a 1,5: Bancos 1.500, a capital 1.000 y prima 500. Patrimonio de 3.000 entre 2.000 acciones: 1,5. El socio antiguo no pierde.' }
      ] },
      { k: 'list', h: 'Tipos de ampliación', items: [
        { t: 'Dinerarias y no dinerarias', d: 'Como la constitución', n: 'Tipos de ampliación. Dinerarias y no dinerarias: igual que la constitución.' },
        { t: 'Compensación de créditos (suele haber prima)', d: 'D 16/17 o 51/52 / H 194; al inscribir D 194 / H 100 + H 110', n: 'Por compensación de créditos, que suele llevar prima: la deuda, cuentas 16, 17, 51 o 52, a 194; al inscribir, 194 a 100 y 110.' },
        { t: 'Con cargo a reservas o resultados (sin prima)', d: 'D 11 o 12 / H 194; al inscribir D 194 / H 100', n: 'Y con cargo a reservas o resultados, sin prima: reservas o resultados, cuentas 11 o 12, a 194; al inscribir, 194 a 100.' }
      ] },
      { k: 'calc', h: 'Ejercicio 9.2: capital 200.000 (20.000 acciones de 10 €) + reservas 100.000; amplía 1 × 4', given: 'Se emiten 5.000 acciones nuevas', items: [
        { d: 'VT antes', t: '300.000 / 20.000 = **15 €**', n: 'Ejercicio 9.2. Capital de 200.000, 20.000 acciones de 10 euros, y reservas de 100.000. Se amplía con 5.000 acciones, una nueva por cada cuatro antiguas. Valor teórico antes: 300.000 entre 20.000, 15 euros.' },
        { d: 'a) A la par: VT después', t: '(300.000 + 50.000) / 25.000 = **14 €**', n: 'a) Si se emite a la par, a 10: valor teórico después, 350.000 entre 25.000, 14 euros.' },
        { d: 'a) Derecho de suscripción', t: '15 − 14 = **1 €**', n: 'Derecho de suscripción: 15 menos 14, un euro. El asiento, tras los pasos de la 190 y la 194: Bancos a capital, 50.000.' },
        { d: 'b) Para no diluir', t: 'Emitir a **15 €** (prima de 5 €): (300.000 + 75.000) / 25.000 = 15 €', n: 'b) Para no diluir, hay que emitir a 15 euros, con una prima de 5 por acción: 375.000 entre 25.000, 15. El valor teórico no cambia.' }
      ] }
    ] },
    { title: '4. Reducciones y acciones propias', scenes: [
      { k: 'cards', h: 'Reducciones: perjudican a los acreedores', cols: 2, items: [
        { t: 'Protección de los acreedores', d: '**Derecho de oposición** o reserva indisponible **1142 Reserva por capital amortizado**', c: 'hi', n: 'Las reducciones de capital perjudican a los acreedores, porque baja la garantía. Su protección: el derecho de oposición o una reserva indisponible, la 1142 reserva por capital amortizado.' },
        { t: 'Cuándo se contabilizan', d: 'Al **inscribir el acuerdo**', c: 'def', n: 'Y se contabilizan al inscribir el acuerdo.' }
      ] },
      { k: 'table', h: 'Asientos de reducción según el motivo', cols: ['Motivo', 'Asiento'], items: [
        { c: ['Devolver aportaciones', 'D 100 / H 572'], n: 'Según el motivo. Devolver aportaciones: capital a Bancos.' },
        { c: ['Condonar dividendos pasivos (solo SA)', 'D 100 / H 103'], n: 'Condonar dividendos pasivos, solo en la anónima: capital a 103, socios por desembolsos no exigidos.' },
        { c: ['Dotar reserva legal o voluntaria', 'D 100 / H 112 o 113'], n: 'Dotar reserva legal o voluntaria: capital a 112 o 113.' },
        { c: ['Restablecer equilibrio por pérdidas', 'D 113 + D 112 + D 100 / H 121'], n: 'Y restablecer el equilibrio por pérdidas: reservas voluntarias, reserva legal y capital, a 121 resultados negativos.' }
      ], foot: 'Por pérdidas es **obligatorio** si PN < 2/3 del capital y pasa más de un ejercicio sin recuperarse. Orden: 1) reservas libres, 2) reserva legal (no puede quedar > 10 % del capital tras reducir), 3) capital.',
        outro: 'La reducción por pérdidas es obligatoria si el patrimonio neto es menor que dos tercios del capital y pasa más de un ejercicio sin recuperarse. El orden: primero reservas libres, después reserva legal, que no puede quedar por encima del 10 por ciento del capital tras reducir, y por último capital.' },
      { k: 'key', term: 'Acciones propias', def: '**Restan** fondos propios; **no** son activo financiero; **nunca** dan resultado en PyG.', items: [
        { t: 'Compra: D 108 o 109 / H 572', n: 'Las acciones propias restan fondos propios, no son activo financiero y nunca dan resultado en pérdidas y ganancias. Compra: 108, situaciones especiales, o 109, para reducción de capital, a Bancos.' },
        { t: 'Venta con beneficio: D 572 / H 108 + H 113 (con pérdida: D 113)', n: 'Venta con beneficio: Bancos a 108, y la diferencia a 113 reservas voluntarias. Con pérdida, la diferencia va al debe de la 113.' },
        { t: 'Reducción de capital si VN < coste: D 100 + D 113 (diferencia) / H 109', n: 'Y si se amortizan para reducir capital y el nominal es menor que el coste: capital y 113 por la diferencia, a 109.' }
      ] },
      { k: 'entry', h: 'Ejercicio 9.4: 1.000 acciones propias a 15 €, vendidas a 18 €', items: [
        { l: 'Compra (situaciones especiales)', dr: [['15.000', '108 Acciones propias']], cr: [['15.000', '572']], n: 'Ejercicio 9.4. Se compran mil acciones propias a 15 euros, para situaciones especiales: 108 a Bancos, 15.000.' },
        { l: 'Venta', dr: [['18.000', '572']], cr: [['15.000', '108'], ['3.000', '113 Reservas voluntarias']], n: 'Se venden a 18: Bancos 18.000, a 108 15.000 y a 113 reservas voluntarias 3.000. El beneficio va a reservas, no a pérdidas y ganancias.' }
      ] }
    ] },
    { title: '5. Aplicación del resultado', scenes: [
      { k: 'table', h: 'Se reparte en N+1, cuando lo aprueba la junta', cols: ['Destino', 'Regla'], items: [
        { c: ['**112 Reserva legal**', 'Al menos **10 % del beneficio** hasta llegar al **20 % del capital**'], n: 'La aplicación del resultado se hace en N más 1, cuando la aprueba la junta. Si hay pérdidas: 121 a 129. Si hay beneficio, los destinos. Reserva legal, la 112: al menos el 10 por ciento del beneficio hasta llegar al 20 por ciento del capital.' },
        { c: ['1141 Reserva estatutaria', 'Lo que digan los estatutos'], n: 'Reserva estatutaria: lo que digan los estatutos.' },
        { c: ['1143 Reserva por fondo de comercio', 'Si hay fondo de comercio (regla antigua: 5 % de su importe)'], n: 'Reserva por fondo de comercio, si lo hay; la regla antigua era el 5 por ciento de su importe.' },
        { c: ['113 Reservas voluntarias', 'Libre disposición'], n: 'Reservas voluntarias: libre disposición.' },
        { c: ['121 Compensar pérdidas', 'Obligatorio si PN < capital'], n: 'Compensar pérdidas anteriores: obligatorio si el patrimonio neto es menor que el capital.' },
        { c: ['120 Remanente', 'Lo que queda sin destino'], n: 'Remanente: lo que queda sin destino.' },
        { c: ['526 Dividendo activo a pagar', 'Lo que se reparte'], n: '526, dividendo activo a pagar: lo que se reparte.' },
        { c: ['557 Dividendo activo a cuenta', 'Se cancela en el reparto'], n: 'Y la 557, dividendo activo a cuenta, que se cancela en el reparto.' }
      ], foot: 'Pérdidas: **D 121 / H 129**' },
      { k: 'entry', h: 'El dividendo a cuenta y el reparto', items: [
        { l: 'Dividendo a cuenta (en N), bruto', dr: [['bruto', '557 Dividendo activo a cuenta']], cr: [['bruto', '526 Dividendo activo a pagar']], n: 'El dividendo a cuenta se acuerda en el año N: 557 a 526, por el bruto.' },
        { l: 'Pago (retención 19 %)', dr: [['bruto', '526']], cr: [['neto', '572'], ['19 %', '4751 HP acreedora por retenciones']], n: 'El pago: 526 a Bancos por el neto y a 4751 Hacienda acreedora por retenciones, el 19 por ciento.' },
        { l: 'Reparto (N+1)', dr: [['beneficio', '129 Resultado del ejercicio']], cr: [['', '112, 1141, 1143, 113, 120, 121'], ['', '526 / 557']], n: 'Y el reparto en N más 1: 129 a todos los destinos, incluida la 557, que así se cancela. Ojo: la 557 resta del patrimonio neto, no es un activo.' }
      ] },
      { k: 'calc', h: 'Ejercicio 9.3: beneficio 80.000 · capital 300.000 · reserva legal 52.000', given: ['Dividendo a cuenta pagado en N: 20.000', 'Junta N+1: reserva legal obligatoria, dividendo total 50.000, resto a voluntarias · retención 19 %'], items: [
        { d: 'Reserva legal', t: '10 % × 80.000 = 8.000; límite 20 % × 300.000 = 60.000; tiene 52.000 → dota **8.000** (llega justo)', n: 'Ejercicio 9.3. Beneficio de 80.000, capital de 300.000 y reserva legal de 52.000. En N se pagó un dividendo a cuenta de 20.000. En N más 1 la junta acuerda la reserva legal obligatoria, un dividendo total de 50.000 y el resto a voluntarias. Reserva legal: el 10 por ciento de 80.000 son 8.000. El límite es el 20 por ciento del capital, 60.000, y ya tiene 52.000, así que dota 8.000 y llega justo a 60.000.' },
        { d: 'Dividendo complementario', t: '50.000 − 20.000 = **30.000**', n: 'Dividendo complementario: 50.000 menos los 20.000 a cuenta, 30.000.' },
        { d: 'Voluntarias', t: '80.000 − 8.000 − 50.000 = **22.000**', n: 'Voluntarias: 80.000 menos 8.000 menos 50.000, 22.000.' }
      ] },
      { k: 'entry', h: 'Ejercicio 9.3: asientos', items: [
        { l: 'Reparto', dr: [['80.000', '129']], cr: [['8.000', '112 Reserva legal'], ['22.000', '113 Reservas voluntarias'], ['20.000', '557 Dividendo a cuenta'], ['30.000', '526 Dividendo a pagar']], n: 'El reparto: 129, 80.000, a 112 8.000, 113 22.000, 557 20.000 y 526 30.000.' },
        { l: 'Pago del complementario', dr: [['30.000', '526']], cr: [['24.300', '572'], ['5.700', '4751']], n: 'Y el pago: 526, 30.000, a Bancos 24.300 y 4751 5.700, que es el 19 por ciento.' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      { k: 'errors', items: [
        { bad: 'Usar la 100 antes de inscribir', good: 'Hasta la inscripción: **190 / 194**', n: 'Errores habituales. Usar la 100 antes de inscribir: hasta la inscripción se usan la 190 y la 194.' },
        { bad: 'Dejar pendiente parte de la prima', good: 'La prima se paga **entera**; solo el nominal admite el 25 % mínimo', n: 'Dejar pendiente parte de la prima: la prima se paga entera.' },
        { bad: 'Llevar a PyG los gastos de notario y registro de la constitución', good: '**Contra reservas**: D 113 / H 572', n: 'Llevar a pérdidas y ganancias los gastos de notario y registro: van contra reservas.' },
        { bad: 'Llevar a PyG el beneficio en la venta de acciones propias', good: 'Va a **113** (reservas); nunca dan resultado', n: 'Y llevar a pérdidas y ganancias el beneficio de vender acciones propias: va a reservas.' }
      ] },
      M('Se constituye una SA con acciones de 10 € de nominal emitidas a 12 €. ¿Cuánto deben desembolsar como mínimo por acción?', ['2,50 €', '4,50 €', '10 €', '12 €'], 1, '25 % del nominal (2,50) + **toda la prima** (2) = **4,50 €**.'),
      M('PN 300.000 y 20.000 acciones; se amplía con 5.000 acciones a la par (VN 10 €). Valor teórico del derecho de suscripción:', ['0 €', '1 €', '5 €', '15 €'], 1, 'VT antes 15; VT después (300.000 + 50.000) / 25.000 = 14 → derecho **1 €**.'),
      M('Las acciones propias…', ['Son un activo financiero', 'Su venta con beneficio va a 763', 'Restan fondos propios y nunca dan resultado en PyG', 'Se registran en la 100'], 2, 'Restan fondos propios, no son activo financiero y **nunca** dan resultado en PyG.'),
      Q('Beneficio 80.000; capital 300.000; reserva legal 52.000. ¿Cuánto se dota a reserva legal?', '10 % = 8.000, y el límite 20 % × 300.000 = 60.000 permite exactamente 8.000 → **8.000**.', { rv: true }),
      Q('¿La 557 Dividendo activo a cuenta es un activo?', '**No**: resta del PN y se cancela en el reparto (D 129 / H 557).', { rv: true }),
      { k: 'recap', core: 'Tema 9', items: [
        { t: 'PN = fondos propios + ajustes por cambios de valor + subvenciones', n: 'Recapitulamos. Patrimonio neto: fondos propios, ajustes por cambios de valor y subvenciones.' },
        { t: 'Constitución: 190/194 → 572 + 103 → 194 a 100 + 110; mínimo 25 % del nominal + toda la prima', n: 'Constitución en tres pasos, con el 25 por ciento del nominal y toda la prima.' },
        { t: 'Gastos de constitución y ampliación contra 113', n: 'Gastos de constitución y ampliación, contra reservas.' },
        { t: 'Derecho de suscripción = VT antes − VT después; emitir al VTC no diluye', n: 'Derecho de suscripción: valor teórico antes menos después; emitir al valor teórico contable no diluye.' },
        { t: 'Acciones propias: 108/109, resultado a 113', n: 'Acciones propias en la 108 o 109, con el resultado contra reservas.' },
        { t: 'Reserva legal: 10 % del beneficio hasta el 20 % del capital; 557 se cancela en el reparto', n: 'Y la reserva legal: 10 por ciento del beneficio hasta el 20 por ciento del capital. Próximo tema: subvenciones.' }
      ] }
    ] }
  ]
});
}
