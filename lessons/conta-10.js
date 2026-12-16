{
const { Q, M } = A.LX;
A.lesson('conta', 10, {
  short: 'Subvenciones',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Contabilidad II · Tema 10', h: 'Subvenciones, donaciones y legados', sub: 'NV 18ª', meta: 'Tipos · quién la da · cuándo pasa a PyG · efecto impositivo (479) · asientos PGC PYMES y PGC normal (grupos 8 y 9) · supuesto de examen',
        intro: 'Tema 10: subvenciones, donaciones y legados. Entra en el supuesto práctico y el profe lo hace con el PGC normal, con los grupos 8 y 9. Lo veremos con los dos planes para que lo entiendas, y nos quedaremos con el del profe.' },
      { k: 'idea', label: 'La idea en una frase', text: 'Una subvención **no reintegrable** no se mete de golpe en beneficios: se **reparte como ingreso al mismo ritmo que el gasto** que financia.', src: 'Tus apuntes · Tema 10',
        n: 'La idea en una frase: una subvención no reintegrable no se mete de golpe en beneficios. Se reparte como ingreso al mismo ritmo que el gasto que financia.' },
      { k: 'idea', label: 'Analogía de tus apuntes', text: 'Tus padres te pagan el coche (12.000 €). No "ganaste" 12.000 € ese año: el coche lo **amortizas en 6 años**, así que el regalo también lo vas "cobrando" en 6 años. Lo que queda está en el **PN, como en una hucha**.', src: 'Tus apuntes · Tema 10',
        n: 'La analogía. Tus padres te pagan el coche para ir a la uni, 12.000 euros. No ganaste 12.000 euros ese año: el coche lo gastas, lo amortizas, en seis años, así que el regalo también lo vas cobrando en seis años. Mientras, lo que queda del regalo está en el patrimonio neto, como en una hucha.' }
    ] },
    { title: '1. Conceptos y tipos', scenes: [
      { k: 'key', term: 'Subvención', def: 'Dinero o bienes **sin contraprestación directa**, para un **fin concreto**, que hay que **devolver** si no se cumplen las condiciones.', items: [
        { t: '**Donación** (regalo aceptado) y **legado** (testamento): se tratan como subvención no reintegrable', n: 'Subvención: dinero o bienes sin contraprestación directa, para un fin concreto, que hay que devolver si no se cumplen las condiciones. La donación, un regalo aceptado, y el legado, por testamento, se tratan como subvención no reintegrable.' }
      ] },
      { k: 'compare', h: 'Dos clasificaciones', cols: ['Por su finalidad', 'Por la obligación de devolver'], items: [
        { l: '', c: ['**De capital**: financia la estructura fija', '**Reintegrable**: condiciones pendientes → **pasivo** (172 / 522)'], n: 'Dos clasificaciones. Por su finalidad: de capital, que financia la estructura fija. Por la obligación de devolverla: reintegrable, si hay condiciones pendientes, y entonces es un pasivo, cuentas 172 o 522.' },
        { l: '', c: ['**De explotación**: rentabilidad mínima, déficit', '**No reintegrable**: condiciones cumplidas o sin dudas razonables'], n: 'De explotación: para asegurar una rentabilidad mínima o cubrir un déficit. Y no reintegrable: condiciones cumplidas o sin dudas razonables de que se cumplirán.' }
      ] },
      { k: 'table', h: '¿Quién la da? Cambia el registro', cols: ['Quién', 'Cómo se registra'], items: [
        { c: ['**Socios o propietarios**', '**No es ingreso**: 118 Aportaciones de socios. D 57 / H 118'], n: 'Quién la da cambia el registro. Si la dan los socios o propietarios, no es ingreso: es la 118, aportaciones de socios. Tesorería a 118.' },
        { c: ['Terceros, no reintegrable', 'Ingreso a **PN** y de ahí a PyG poco a poco'], n: 'Si la da un tercero y no es reintegrable: ingreso a patrimonio neto y de ahí a pérdidas y ganancias poco a poco.' },
        { c: ['Terceros, de explotación', 'Ingreso directo en PyG (**740**)'], n: 'Si es de explotación: ingreso directo en pérdidas y ganancias, la 740.' },
        { c: ['Terceros, reintegrable', 'Pasivo (172 / 522)'], n: 'Y si es reintegrable: un pasivo, 172 o 522.' }
      ], foot: 'Valoración: dinero → importe concedido; bien → valor razonable.', outro: 'Valoración: si es dinero, el importe concedido; si es un bien, su valor razonable.' },
      { k: 'entry', h: 'Ejercicio 10.3: un socio aporta 10.000 € a fondo perdido', items: [
        { l: '¿Subvención? No: no es ingreso, son fondos propios', dr: [['10.000', '572']], cr: [['10.000', '118 Aportaciones de socios o propietarios']], n: 'Ejercicio 10.3: un socio aporta 10.000 euros a fondo perdido. ¿Es una subvención? No: no es ingreso. Bancos a 118 aportaciones de socios o propietarios, 10.000. Son fondos propios.' }
      ] }
    ] },
    { title: '2. Cuándo pasa a PyG', scenes: [
      { k: 'table', h: 'La imputación sigue a la finalidad', cols: ['Finalidad', 'Imputación a PyG'], items: [
        { c: ['Rentabilidad mínima / déficit', 'Ejercicio de concesión (salvo déficits futuros). **740**'], n: '¿Cuándo pasa a pérdidas y ganancias? Depende de la finalidad. Para rentabilidad mínima o déficit: en el ejercicio de concesión, salvo que sea para déficits futuros. Cuenta 740.' },
        { c: ['Gastos concretos', 'Cuando se devenguen los gastos'], n: 'Para gastos concretos: cuando se devenguen esos gastos.' },
        { c: ['**Inmovilizado amortizable**', 'En proporción a la **amortización**'], n: 'Para inmovilizado amortizable: en proporción a la amortización. Este es el caso estrella.' },
        { c: ['Terreno, existencias, activos financieros', 'Al **vender, deteriorar o dar de baja**'], n: 'Para un terreno, existencias o activos financieros: al venderlos, deteriorarlos o darlos de baja.' },
        { c: ['Cancelar deudas', 'Al cancelarlas (salvo financiación específica)'], n: 'Para cancelar deudas: al cancelarlas, salvo financiación específica.' },
        { c: ['Sin finalidad concreta', 'Ejercicio en que se reconoce'], n: 'Y sin finalidad concreta: en el ejercicio en que se reconoce.' }
      ], foot: 'Deterioros de la parte financiada gratis: **irreversibles**. En PyG: 746 → partida 9; 740 y 747 → partida 5 "Otros ingresos de explotación".',
        outro: 'Dos detalles. Los deterioros de la parte financiada gratis son irreversibles. Y en la cuenta de pérdidas y ganancias, la 746 va a la partida 9, y la 740 y la 747 a la partida 5, otros ingresos de explotación.' },
      { k: 'compare', h: 'Ejercicio 10.2: déficit de 5.000 € y terreno de 30.000 €', cols: ['5.000 € para el déficit del año', '30.000 € para comprar un terreno'], items: [
        { l: 'Registro', c: ['Ingreso directo: **D 4708 / H 740** 5.000', 'A **PN** (130, con su 479)'], n: 'Ejercicio 10.2. Se reciben 5.000 euros para compensar el déficit de explotación del año y 30.000 para comprar un terreno. ¿Cuándo pasa cada una a pérdidas y ganancias? La del déficit del año, ingreso directo: 4708 a 740, 5.000. La del terreno va a patrimonio neto, a la 130 con su 479.' },
        { l: 'A PyG', c: ['Este ejercicio', '**No** pasa hasta que el terreno se **venda, deteriore o dé de baja** (no se amortiza)'], n: 'Y como el terreno no se amortiza, no pasa a pérdidas y ganancias hasta que se venda, se deteriore o se dé de baja.' }
      ] }
    ] },
    { title: '3. Efecto impositivo y asientos', scenes: [
      { k: 'key', term: 'Efecto impositivo', def: 'La subvención de capital **tributará cuando pase a PyG** → al reconocerla se **separa el impuesto (25 %) en la 479**.', items: [
        { t: 'Cada año, al imputar, se **revierte** la parte proporcional', n: 'El efecto impositivo. La subvención de capital tributará cuando pase a pérdidas y ganancias. Por eso, al reconocerla, se separa el impuesto, el 25 por ciento, en la 479, pasivo por diferencias temporarias imponibles. Y cada año, al imputar a resultados, se revierte la parte proporcional.' },
        { t: 'Por eso **la 130 sale siempre neta del impuesto**', n: 'Por eso la 130 sale siempre neta del impuesto.' }
      ] },
      { k: 'flow', h: 'PGC PYMES (sin grupos 8 y 9)', vert: true, items: [
        { s: '1', t: 'Concesión', d: 'D 4708 / H 130 (o 132) · impuesto: D 130 / H 479', n: 'Con el PGC de pymes, sin grupos 8 y 9. Uno, concesión: 4708 Hacienda deudora por subvenciones, a 130. Y el impuesto: 130 a 479.' },
        { s: '2', t: 'Cobro', d: 'D 57 / H 4708', n: 'Dos, cobro: tesorería a 4708.' },
        { s: '3', t: 'Cierre', d: 'D 681 / H 281 (amortización) · D 130 / H 746 (imputación) · D 479 / H 130 (25 % de lo imputado)', n: 'Tres, al cierre: la amortización, 681 a 281; la imputación, 130 a 746; y la reversión del impuesto, 479 a 130, por el 25 por ciento de lo imputado.' }
      ], outro: 'Si es de explotación: 4708 a 740, y el cobro, tesorería a 4708.' },
      { k: 'flow', h: 'PGC normal (grupos 8 y 9): el del profe', vert: true, items: [
        { s: '1', t: 'Concesión', d: 'D 4708 (o 572) / H **940** (942 si es otra) · impuesto: D **8301** / H **479**', n: 'Y el del profe, el PGC normal con grupos 8 y 9. Uno, concesión: 4708 o Bancos, a 940 ingresos de subvenciones oficiales de capital, o 942 si es otra. Impuesto: 8301 impuesto diferido, a 479.' },
        { s: '2', t: 'Cobro', d: 'D 57 / H 4708', n: 'Dos, cobro: tesorería a 4708.' },
        { s: '3', t: 'Imputación', d: 'D **840** / H 746 · reversión: D 479 / H 8301', n: 'Tres, imputación: 840 transferencia de subvenciones, a 746. Y la reversión: 479 a 8301.' },
        { s: '4', t: 'Regularización', d: 'D 940 / H 130 · D 130 / H 8301 + H 840', n: 'Cuatro, regularización: los grupos 8 y 9 se cierran contra la 130. 940 a 130, y 130 a 8301 y 840.' }
      ], outro: 'Los pasos uno y dos, solo el año de concesión; el tres y el cuatro, todos los años hasta que el saldo llegue a cero.' }
    ] },
    { title: '4. Ejercicio 10.1 completo', scenes: [
      { k: 'calc', h: 'Ejercicio 10.1: 60.000 € para una máquina de 120.000 € (10 años) · IS 25 %', given: 'Subvención oficial no reintegrable recibida y cobrada el 1/1', items: [
        { d: 'Amortización', t: '120.000 × 10 % = **12.000**', n: 'Ejercicio 10.1. El 1 de enero se recibe y cobra una subvención oficial no reintegrable de 60.000 euros para una máquina de 120.000, con vida útil de 10 años. Impuesto del 25 por ciento. Amortización: 12.000, el 10 por ciento.' },
        { d: 'Imputación', t: '60.000 × 10 % = **6.000**', n: 'La subvención se imputa al mismo ritmo, el 10 por ciento: 6.000.' },
        { d: 'Impuesto inicial', t: '60.000 × 25 % = **15.000**', n: 'Impuesto separado al reconocerla: 15.000.' },
        { d: 'Impuesto revertido', t: '6.000 × 25 % = **1.500**', n: 'Y el impuesto revertido este año: el 25 por ciento de 6.000, 1.500.' }
      ] },
      { k: 'entry', h: 'Ejercicio 10.1 con PGC PYMES', items: [
        { l: 'Concesión', dr: [['60.000', '4708']], cr: [['60.000', '130']] , n: 'Con el plan de pymes. Concesión: 4708 a 130, 60.000.' },
        { l: 'Impuesto', dr: [['15.000', '130']], cr: [['15.000', '479']], n: 'Impuesto: 130 a 479, 15.000.' },
        { l: 'Cobro', dr: [['60.000', '572']], cr: [['60.000', '4708']], n: 'Cobro: Bancos a 4708.' },
        { l: 'Amortización', dr: [['12.000', '681']], cr: [['12.000', '281']], n: 'Amortización: 681 a 281, 12.000.' },
        { l: 'Imputación', dr: [['6.000', '130']], cr: [['6.000', '746']], n: 'Imputación: 130 a 746, 6.000.' },
        { l: 'Reversión del impuesto', dr: [['1.500', '479']], cr: [['1.500', '130']], n: 'Reversión: 479 a 130, 1.500.' }
      ] },
      { k: 'entry', h: 'Ejercicio 10.1 con PGC normal (el del profe)', items: [
        { l: 'Concesión, impuesto y cobro', dr: [['60.000', '4708'], ['15.000', '8301'], ['60.000', '572']], cr: [['60.000', '940'], ['15.000', '479'], ['60.000', '4708']], n: 'Con el plan normal. Concesión: 4708 a 940, 60.000. Impuesto: 8301 a 479, 15.000. Cobro: Bancos a 4708.' },
        { l: 'Cierre', dr: [['12.000', '681'], ['6.000', '840'], ['1.500', '479']], cr: [['12.000', '281'], ['6.000', '746'], ['1.500', '8301']], n: 'Al cierre: amortización, 681 a 281, 12.000; imputación, 840 a 746, 6.000; reversión, 479 a 8301, 1.500.' },
        { l: 'Regularización', dr: [['60.000', '940'], ['1.500', '8301']], cr: [['40.500', '130'], ['6.000', '840'], ['15.000', '8301']], n: 'Y la regularización: 940, 60.000, y 8301, 1.500, a 130 40.500, a 840 6.000 y a 8301 15.000. Así se cierran los grupos 8 y 9 y la 130 queda neta.' }
      ] },
      { k: 'calc', h: '¿Qué saldo tiene la 130 al cierre?', given: 'Comprobación del ejercicio 10.1', items: [
        { d: 'Saldo de la 130', t: '(60.000 − 6.000) × 75 % = **40.500 €**', n: '¿Qué saldo tiene la 130 al cierre? La subvención pendiente de imputar, 60.000 menos 6.000, por el 75 por ciento: 40.500. Neta del impuesto.' },
        { d: 'Saldo de la 479', t: '54.000 × 25 % = **13.500 €**', n: 'Y la 479: 54.000 por el 25 por ciento, 13.500. Fíjate: 40.500 más 13.500 son los 54.000 pendientes.' }
      ] }
    ] },
    { title: '5. Supuesto de examen: apartado N', scenes: [
      { k: 'calc', h: 'N) Subvenciones (PGC normal) · 1/4/2019', given: ['15.000 para gastos de 2 años (7.500 cada uno)', '12.000 para una máquina · IS 25 %'], items: [
        { d: 'Gastos de 2019', t: '7.500 → **740** (directo a PyG)', n: 'El apartado N del supuesto Conservas ARO. El 1 de abril de 2019 se reciben 15.000 euros para gastos de dos años, 7.500 cada uno, y 12.000 para una máquina. La parte de los gastos de este año, 7.500, va directa a pérdidas y ganancias, a la 740.' },
        { d: 'Gastos de 2020', t: '7.500 → **942** (otra subvención, grupo 9)', n: 'La parte de los gastos del año que viene, 7.500, va a la 942, otras subvenciones, en el grupo 9.' },
        { d: 'Máquina', t: '12.000 → **940**', n: 'Y la de la máquina, 12.000, a la 940.' },
        { d: 'Impuesto', t: '(12.000 + 7.500) × 25 % = 19.500 × 25 % = **4.875**', n: 'El impuesto se separa sobre lo que va al grupo 9: 19.500 por el 25 por ciento, 4.875.' },
        { d: 'Amortización e imputación', t: '12.000 × 16,67 % × 4/12 = **667** → reversión 667 × 25 % = **167**', n: 'Amortización de la máquina: 12.000 por el 16,67 por ciento por cuatro doceavos, 667. Se imputa lo mismo de subvención, y se revierte el 25 por ciento: 167.' }
      ] },
      { k: 'entry', h: 'N) Los asientos de la solución oficial: cobro e impuesto', items: [
        { l: 'Cobro', dr: [['27.000', '572']], cr: [['7.500', '740'], ['12.000', '940'], ['7.500', '942']], n: 'Los asientos de la solución oficial. Cobro: Bancos, 27.000, a 740 7.500, 940 12.000 y 942 7.500.' },
        { l: 'Impuesto', dr: [['4.875', '8301']], cr: [['4.875', '479']], n: 'Impuesto: 8301 a 479, 4.875.' }
      ] },
      { k: 'entry', h: 'N) Cierre: imputación y regularización', items: [
        { l: 'Amortización e imputación', dr: [['667', '681'], ['667', '840'], ['167', '479']], cr: [['667', '281'], ['667', '746'], ['167', '8301']], n: 'Amortización, 681 a 281, 667; imputación, 840 a 746, 667; reversión, 479 a 8301, 167.' },
        { l: 'Regularización', dr: [['12.000', '940'], ['7.500', '942'], ['167', '8301']], cr: [['8.500', '130'], ['5.625', '132'], ['667', '840'], ['4.875', '8301']], n: 'Y la regularización: 940, 942 y 8301, a 130 8.500, 132 5.625, 840 667 y 8301 4.875. La 132 es la subvención de gastos de 2020 neta del impuesto: 7.500 por 0,75.' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      { k: 'errors', items: [
        { bad: 'Meter la subvención de capital entera en PyG el año que se recibe', good: 'Va a **PN** y pasa a PyG al ritmo de la **amortización**', n: 'Errores habituales. Meter la subvención de capital entera en pérdidas y ganancias el año que se recibe: va a patrimonio neto y pasa a resultados al ritmo de la amortización.' },
        { bad: 'Tratar como subvención la aportación de un socio', good: '**118 Aportaciones de socios**: fondos propios, no ingreso', n: 'Tratar como subvención la aportación de un socio: es la 118, fondos propios.' },
        { bad: 'Olvidar el efecto impositivo', good: 'Separar el 25 % en la **479** (8301 en el PGC normal) y revertirlo al imputar', n: 'Olvidar el efecto impositivo: hay que separar el 25 por ciento en la 479 y revertirlo al imputar.' },
        { bad: 'No regularizar los grupos 8 y 9', good: 'Al cierre se llevan a la **130/132**, que queda **neta** del impuesto', n: 'Y no regularizar los grupos 8 y 9: al cierre se llevan a la 130 o la 132, que queda neta del impuesto.' }
      ] },
      M('Una subvención no reintegrable para comprar un terreno pasa a PyG…', ['El año de concesión', 'En proporción a la amortización', 'Cuando el terreno se venda, se deteriore o se dé de baja', 'Nunca'], 2, 'El terreno **no se amortiza**: pasa a PyG al **venderlo, deteriorarlo o darlo de baja**.'),
      M('Subvención de 60.000 € para una máquina amortizable en 10 años, IS 25 %. Saldo de la 130 al final del año 1:', ['60.000', '54.000', '45.000', '40.500'], 3, '(60.000 − 6.000) × 75 % = **40.500**.'),
      M('En el PGC normal, la reversión anual del impuesto de la subvención es:', ['D 8301 / H 479', 'D 479 / H 8301', 'D 840 / H 746', 'D 130 / H 746'], 1, 'Reversión: **D 479 / H 8301** (en la concesión era D 8301 / H 479).'),
      Q('¿Qué cuentas recogen en el PGC normal el ingreso de la subvención y su transferencia a resultados?', '**940** (942 si es otra) para el ingreso en PN y **840** / **746** para la transferencia a PyG.', { rv: true }),
      { k: 'recap', core: 'Tema 10', items: [
        { t: 'No reintegrable de terceros: a PN y a PyG al ritmo del gasto que financia', n: 'Recapitulamos. Subvención no reintegrable de terceros: a patrimonio neto y a resultados al ritmo del gasto que financia.' },
        { t: 'Socios → 118 · explotación → 740 · reintegrable → 172/522', n: 'De socios, a la 118; de explotación, a la 740; reintegrable, a pasivo.' },
        { t: 'Impuesto: 25 % en la 479; la 130 siempre neta', n: 'El impuesto, en la 479; la 130 siempre neta.' },
        { t: 'PGC normal: 940/8301-479 → 840-746 / 479-8301 → regularizar contra 130', n: 'PGC normal: 940 y 8301 al conceder; 840 a 746 y 479 a 8301 al imputar; y regularizar contra la 130. Próximo tema: provisiones.' }
      ] }
    ] }
  ]
});
}
