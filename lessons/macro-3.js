{
const { Q, M } = A.LX;
A.lesson('macro', 3, {
  short: 'Dinero, BCE y PM',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Macroeconomía · Tema 3', h: 'Dinero, política monetaria y curva PM', sub: 'Quién crea el dinero y cómo fija el BCE el tipo de interés', meta: 'Funciones del dinero · balance del BCE · multiplicador monetario · dinero endógeno · tipos oficiales · €STR · regla de Taylor',
        intro: 'Tercera clase de Macroeconomía: el dinero y el banco central. Es el tema con más trampas conceptuales, así que vamos despacio.' },
      { k: 'idea', label: 'El tema en una frase', text: 'Hoy el banco central **no controla la cantidad de dinero**: **fija el tipo de interés**, y el dinero lo crean los bancos **al dar préstamos**.', src: 'De tus apuntes, Tema 3',
        intro: 'Tus apuntes lo resumen en una frase: hoy el banco central no controla la cantidad de dinero. Fija el tipo de interés, y el dinero lo crean los bancos al dar préstamos. Por eso usamos la curva PM, horizontal al interés que fija el BCE, y no la antigua LM.' },
      { k: 'flow', h: 'El recorrido de hoy', items: [
        { t: 'Qué es el dinero', n: 'El recorrido: qué es el dinero.' },
        { t: 'Visión convencional', d: 'el BC controla M', n: 'La visión convencional, en la que el banco central controla la cantidad de dinero.' },
        { t: 'Críticas', n: 'Sus críticas.' },
        { t: 'Dinero endógeno', d: 'los préstamos crean depósitos', n: 'La visión actual: el dinero endógeno.' },
        { t: 'Tipos del BCE y PM', n: 'Y cómo fija el BCE el tipo de interés, que nos da la curva PM.' }
      ] }
    ] },
    { title: '1. El dinero y el sistema financiero', scenes: [
      { k: 'cards', h: 'Las tres funciones del dinero (a la vez)', cols: 3, items: [
        { t: 'Medio de cambio', d: 'Sirve para comprar cosas.', n: 'El dinero es cualquier activo aceptado por todos como medio de pago, y tiene que cumplir tres funciones a la vez. Medio de cambio: sirve para comprar.' },
        { t: 'Unidad de cuenta', d: 'Sirve para poner precio y comparar valores o deudas.', n: 'Unidad de cuenta: sirve para poner precios y comparar valores o deudas.' },
        { t: 'Depósito de valor', d: 'Sirve para guardar riqueza para el futuro.', n: 'Y depósito de valor: sirve para guardar riqueza para el futuro.' }
      ], foot: '¿Bitcoin es dinero? Según tu guía, **no**: no cumple bien las tres funciones.', outro: '¿Es Bitcoin dinero? Según tu guía, no, porque no cumple bien las tres funciones.' },
      { k: 'list', h: 'Tipos de dinero', items: [
        { t: 'Dinero mercancía', d: 'Oro, sal: vale por sí mismo.', n: 'Tipos de dinero. El dinero mercancía, como el oro o la sal, vale por sí mismo.' },
        { t: 'Dinero representativo', d: 'Convertible en un activo.', n: 'El representativo es convertible en un activo.' },
        { t: 'Dinero **fiduciario** o fiat', d: 'Euro, dólar: vale porque el Estado lo declara y la gente confía.', n: 'El fiduciario o fiat, como el euro o el dólar, vale porque el Estado lo declara y la gente confía.' },
        { t: 'Dinero **bancario**', d: 'Los apuntes de tus cuentas.', n: 'El dinero bancario son los apuntes de tus cuentas.' },
        { t: 'Cuasidinero', d: 'Tarjetas, apps.', n: 'Y el cuasidinero: tarjetas y aplicaciones.' }
      ] },
      { k: 'cards', h: 'Sistema financiero y banco central', cols: 2, items: [
        { t: 'Sistema financiero', d: 'Canaliza el ahorro hacia la inversión. Los activos se valoran por **liquidez**, **riesgo** y **rentabilidad**.', n: 'El sistema financiero son las instituciones, mercados y activos que canalizan el ahorro hacia la inversión. Los activos se valoran por liquidez, que es la rapidez para convertirse en efectivo sin perder valor, por riesgo y por rentabilidad.' },
        { t: 'Mercados', d: '**Monetario**: menos de 1 año (dentro, el **interbancario**). **Capitales**: medio y largo plazo. Solo las instituciones bancarias crean dinero.', n: 'El mercado monetario es el de activos a menos de un año; dentro está el interbancario, donde los bancos se prestan reservas. El de capitales es el de medio y largo plazo. Y solo las instituciones bancarias, banco central y banca comercial, crean dinero.' },
        { t: 'Banco central', d: 'Banco del gobierno y de los bancos: supervisa, diseña la política monetaria, gestiona divisas, emite moneda y vigila los pagos.', n: 'El banco central es el banco del gobierno y de los bancos. Supervisa el sistema financiero, diseña la política monetaria, gestiona las reservas de divisas, emite moneda y vigila los pagos.' },
        { t: 'Eurosistema', d: 'BCE + bancos centrales nacionales. Objetivo prioritario: **inflación cerca del 2 % a medio plazo**.', c: 'hi', n: 'En la zona euro manda el Eurosistema, el BCE más los bancos centrales nacionales, y su objetivo prioritario es la estabilidad de precios: inflación cerca del 2 por ciento a medio plazo.' }
      ] },
      { k: 'cards', h: 'Por qué se demanda dinero (Keynes)', cols: 3, items: [
        { t: 'Transacción', d: 'Pagos habituales.', n: 'Keynes distingue tres motivos para demandar dinero. Transacción: los pagos habituales.' },
        { t: 'Precaución', d: 'Imprevistos.', n: 'Precaución: los imprevistos.' },
        { t: 'Especulación', d: 'Alternativa a otros activos.', n: 'Y especulación: como alternativa a otros activos.' }
      ], foot: 'Modelo convencional: **Ld = kY − hi** (más renta, más dinero; más interés, menos dinero).', outro: 'En el modelo convencional, la demanda de dinero es k por Y menos h por i: con más renta se quiere más dinero, y con más interés, menos, porque tener efectivo te hace perder intereses.' }
    ] },
    { title: '2. La visión convencional', scenes: [
      { k: 'table', h: 'El balance del BCE (tu guía)', cols: ['Activo', 'Pasivo'], items: [
        { c: ['Reservas exteriores (oro y divisas)', 'Efectivo en manos del público (**EMP**)'], n: 'Empezamos por la visión convencional, con el balance del BCE de tu guía. En el activo, las reservas exteriores, oro y divisas. En el pasivo, el efectivo en manos del público.' },
        { c: ['Crédito al sector bancario (CSB)', 'Efectivo en caja de los bancos (**ECB**)'], n: 'En el activo, el crédito al sector bancario. En el pasivo, el efectivo en caja de los bancos.' },
        { c: ['Crédito al sector público (CSP)', 'Depósitos de los bancos en el BC (**DSB**)'], n: 'Y en el activo, el crédito al sector público. En el pasivo, los depósitos de los bancos en el banco central.' }
      ] },
      { k: 'formula', h: 'Oferta monetaria y base monetaria', f: ['M = EMP + D', '·', 'BM = EMP + R', '·', 'R = ECB + DSB'], cols: 2, items: [
        { p: 0, tag: 'oferta monetaria', t: 'M', d: 'Efectivo del público + depósitos.', n: 'M, la oferta monetaria, es el efectivo del público más los depósitos.' },
        { p: 2, tag: '«dinero de alta potencia»', t: 'BM', d: 'Efectivo del público + reservas de los bancos.', n: 'La base monetaria, el dinero de alta potencia, es el efectivo del público más las reservas de los bancos. Y las reservas son el efectivo en caja más los depósitos de los bancos en el banco central.' },
        { p: 2, tag: 'lo decide el público', t: 'e = EMP / D', d: 'Coeficiente de efectivo.', n: 'Dos coeficientes. e es el coeficiente de efectivo, lo que el público guarda en efectivo por cada euro de depósitos. Lo decide el público, no el banco central. Ojo: esta e no es la de la IS.' },
        { p: 4, tag: 'lo fija el BC', t: 'r = R / D', d: 'Coeficiente de reservas (Eurosistema: **1 %**).', n: 'Y r es el coeficiente de caja o de reservas, que lo fija el banco central. En el Eurosistema es del 1 por ciento.' }
      ] },
      { k: 'formula', h: 'El multiplicador monetario', f: ['M', '=', '$\\frac{e+1}{e+r}$', '·', 'BM'], cols: 2, items: [
        { p: 2, tag: 'mm', t: 'Siempre > 1', d: 'Si ↑r o ↑e → ↓mm → ↓M.', n: 'La oferta monetaria es el multiplicador monetario por la base monetaria. El multiplicador, e más uno entre e más r, siempre es mayor que uno. Si sube r o sube e, baja el multiplicador y baja M.' },
        { p: 4, tag: 'instrumentos', t: 'Cómo cambia M el BC', d: 'Operaciones de mercado abierto (comprar bonos ↑BM, vender ↓BM), coeficiente de reservas, crédito a los bancos.', n: 'Según esta visión, el banco central cambia M con operaciones de mercado abierto, comprando bonos para subir la base o vendiéndolos para bajarla, con el coeficiente de reservas o con el crédito a los bancos. Hay factores de la base que no controla: la balanza de pagos y el presupuesto público.' }
      ], outro: 'La secuencia convencional: sube M, la oferta supera a la demanda de dinero, baja el interés, sube la inversión, la demanda y la renta. Los parámetros que importan son h y b.' },
      { k: 'calc', h: 'Ejercicio D1 de tus apuntes', given: ['e = 0,2 (efectivo = 20 % de los depósitos)', 'r = 0,05', 'BM = 1.000'], items: [
        { d: 'Multiplicador', t: 'mm = (0,2 + 1) / (0,2 + 0,05) = 1,2 / 0,25 = **4,8**', n: 'Ejercicio D1. El multiplicador: 1,2 entre 0,25, igual a 4,8.' },
        { d: 'Oferta monetaria', t: 'M = 4,8 · 1.000 = **4.800**', n: 'La oferta monetaria: 4,8 por 1.000, 4.800.' },
        { d: 'Los bancos, por miedo, guardan r = 0,15', t: 'mm = 1,2 / 0,35 ≈ 3,43 → M ≈ **3.429**', n: 'Ahora los bancos, por miedo, guardan reservas del 15 por ciento. El multiplicador baja a 1,2 entre 0,35, unos 3,43, y M cae a unos 3.429.' }
      ], res: 'El BC no ha tocado la BM y aun así M cae → **el BC no controla M**.', outro: 'El banco central no ha tocado la base monetaria y aun así la oferta monetaria cae. Es la crítica clave a esta visión: el banco central no controla M. Depende de lo que hagan los bancos y el público.' },
      { k: 'cards', h: 'Teoría cuantitativa (clásicos y monetaristas)', cols: 2, items: [
        { t: 'M·V = P·Y', d: 'Con V constante y pleno empleo: **inflación = crecimiento de M − crecimiento de Y**. Equivale a suponer h = 0.', c: 'def', n: 'La teoría cuantitativa de clásicos y monetaristas: M por V igual a P por Y. Si la velocidad del dinero es constante y estamos en pleno empleo, la inflación es el crecimiento del dinero menos el crecimiento de la producción. Equivale a suponer h igual a cero.' },
        { t: 'Ejemplo (D3)', d: 'Y crece 2 %, M crece 6 % → π = **4 %**. Crítica: supone V constante, pleno empleo y que el BC controla M.', n: 'Ejercicio D3: la producción crece un 2 y el dinero un 6, así que la teoría predice un 4 por ciento de inflación. La crítica del curso: supone V constante, pleno empleo y que el banco central controla M.' }
      ] }
    ] },
    { title: '3. Críticas y dinero endógeno', scenes: [
      { k: 'list', h: 'Críticas a la visión convencional', num: true, items: [
        { t: 'La demanda de dinero no es previsible', d: 'Hay dinero para comprar bienes (circuito real) y para comprar activos financieros.', n: 'Dos críticas. Primera: la demanda de dinero no es previsible, porque hay dinero para comprar bienes y dinero para comprar activos financieros.' },
        { t: 'El BC **no puede controlar M**', d: 'Aunque suba la BM, el dinero solo sale si los bancos quieren prestar y hay demanda **solvente** de crédito. Asimetría: puede forzar una contracción, **no una expansión**.', n: 'Segunda, la importante: el banco central no puede controlar M. Aunque aumente la base monetaria, el dinero solo sale a la economía si los bancos quieren prestar y hay demanda solvente de crédito. Hay una asimetría: puede forzar una contracción, pero no una expansión.' },
        { t: 'Evidencia', d: 'Tras 2008, en la expansión cuantitativa de 2014-2019 y con la Covid: la BM se disparó y **M3 creció mucho menos**.', n: 'Se vio tras 2008, con la expansión cuantitativa de 2014 a 2019 y con la Covid: la base monetaria se disparó y M3 creció mucho menos. Los bancos guardaban reservas de sobra, así que el multiplicador real era menor que el teórico.' }
      ] },
      { k: 'key', term: 'Los préstamos crean depósitos', alt: 'diner endogen · dinero endógeno', def: 'Cuando un banco te presta 1.000 €, no usa el ahorro de otro cliente: apunta +1.000 de préstamo en su activo y +1.000 de depósito en su pasivo. **Se ha creado dinero**, y el balance del banco central ni se ha enterado.',
        intro: 'La visión actual, el dinero endógeno, se resume en una frase: los préstamos crean depósitos, no al revés.',
        items: [{ t: 'Al final ha aumentado el dinero, pero también **la deuda**', n: 'Al final ha aumentado el dinero, pero también la deuda.' }] },
      { k: 'table', h: 'Ejercicio D2: préstamo de 5.000 € a una empresa', cols: ['', 'Activo', 'Pasivo'], items: [
        { c: ['Banco', '+5.000 Préstamo', '+5.000 Depósito'], n: 'Ejercicio D2. Un banco concede a una empresa un préstamo de 5.000 euros. En el banco: más 5.000 de préstamo en el activo, más 5.000 de depósito en el pasivo.' },
        { c: ['Empresa', '+5.000 Depósito', '+5.000 Préstamo (deuda)'], n: 'En la empresa, al revés: más 5.000 de depósito en el activo y más 5.000 de deuda en el pasivo.' },
        { c: ['¿Dinero?', '**Sí**: ΔM = ΔD = +5.000', 'El balance del BCE **no cambia**'], n: '¿Se ha creado dinero? Sí, 5.000 euros de depósitos. ¿Ha cambiado el balance del BCE? No.' },
        { c: ['Paga a un proveedor de otro banco', 'Su banco pierde 5.000 de depósitos y de reservas', 'El otro los gana: **no se crea dinero**'], n: 'Y si la empresa paga los 5.000 a un proveedor de otro banco, su banco pierde 5.000 de depósitos y 5.000 de reservas, y el otro banco los gana. No se crea dinero: solo se mueven reservas. Si al primer banco le faltan reservas, las pide en el interbancario o al BCE, pagando interés.' }
      ] },
      { k: 'flow', h: 'Etapas de la creación de dinero', items: [
        { t: 'El sector privado pide crédito', n: 'Las etapas: uno, el sector privado pide crédito.' },
        { t: 'El banco lo aprueba y crea un depósito', n: 'Dos, el banco lo aprueba y crea un depósito.' },
        { t: 'El dinero circula', n: 'Tres, el dinero circula.' },
        { t: 'El banco ajusta reservas **después**', d: 'interbancario o BCE, pagando interés', n: 'Y cuatro, el banco ajusta sus reservas después, si las necesita, en el interbancario o pidiéndolas al BCE.' }
      ], foot: 'Zona euro: los depósitos son el **90,7 % de M3** (2024).', outro: 'En la zona euro, los depósitos son el 90,7 por ciento de M3 en 2024.' },
      { k: 'cards', h: 'Por qué «endógeno» y qué lo limita', cols: 2, items: [
        { t: 'Endógeno', d: 'Sale de dentro de la economía: depende de la demanda de crédito y de si el banco ve **solvente** al cliente.', n: 'Se llama endógeno porque la cantidad de dinero sale de dentro de la economía: depende de la demanda de crédito, que depende de las expectativas, y de si el banco ve solvente al cliente.' },
        { t: 'Límites', d: 'Regulación prudencial (solvencia) y rentabilidad.', n: 'Qué limita la creación de dinero: la regulación prudencial, los requisitos de solvencia, y la rentabilidad.' },
        { t: 'Procíclico', d: 'Expansión: más crédito, más dinero. Recesión: ↑riesgo de impago y prima de riesgo → el crédito y el dinero se contraen.', c: 'hi', n: 'Y el dinero es procíclico: en expansión hay más demanda de crédito y se crea más dinero; en recesión sube el riesgo de impago y la prima de riesgo, y el crédito y el dinero se contraen.' }
      ] },
      { k: 'compare', h: 'Dos tipos de dinero que no hay que confundir', cols: ['Dinero bancario (D)', 'Reservas bancarias (RB)'], items: [
        { l: 'Qué es', c: ['Depósitos de familias y empresas', 'Saldo de los bancos en el banco central'], n: 'Dos tipos de dinero que no hay que confundir. El dinero bancario son los depósitos de familias y empresas. Las reservas son el saldo de los bancos en el banco central.' },
        { l: 'Para qué', c: ['Pagar y ahorrar', '**Liquidar pagos entre bancos**'], n: 'Los depósitos sirven para pagar y ahorrar. Las reservas, para liquidar pagos entre bancos.' },
        { l: 'Dónde cuenta', c: ['En M', 'En la BM'], n: 'Los depósitos se miden en M; las reservas forman parte de la base monetaria.' },
        { l: 'Ojo', c: ['', 'Las reservas **nunca** se prestan a las familias'], n: 'Y ojo: las reservas nunca se prestan a las familias.' }
      ] },
      { k: 'table', h: 'Visión convencional frente a dinero endógeno', cols: ['', 'Convencional (IS-LM)', 'Endógeno (IS-PM)'], items: [
        { c: ['El BC controla', 'La cantidad de dinero (M exógena)', 'El tipo de interés (i exógeno)'], n: 'Resumen. En la visión convencional el banco central controla la cantidad de dinero; en la endógena, el tipo de interés.' },
        { c: ['El dinero', 'Desde arriba: M = mm·BM', 'Depende del crédito y la actividad'], n: 'En la convencional, el dinero se fija desde arriba con el multiplicador; en la endógena, depende del crédito y de la actividad.' },
        { c: ['Causalidad', 'Depósitos → préstamos', 'Préstamos → depósitos → reservas'], n: 'La causalidad: depósitos a préstamos, frente a préstamos, depósitos y, si hacen falta, reservas.' },
        { c: ['Curva', 'LM (pendiente positiva)', '**PM (horizontal)**'], n: 'Y la curva: la LM con pendiente positiva, frente a la PM horizontal.' }
      ] },
      M('Según el enfoque de dinero endógeno…', ['Los depósitos crean préstamos', 'El BC controla la cantidad de dinero', 'Los préstamos crean depósitos', 'Las reservas se prestan a las familias'], 2, 'Pregunta 7 del test de tus apuntes: **los préstamos crean depósitos**.')
    ] },
    { title: '4. Cómo fija el BCE el tipo de interés', scenes: [
      { k: 'table', h: 'Los tres tipos oficiales del BCE', cols: ['Tipo oficial', 'Qué es', 'Papel'], items: [
        { c: ['Facilidad marginal de crédito', 'Interés al que el BCE presta reservas **a un día** a un banco que las pida (con garantías)', '**Techo** del corredor'], n: 'El BCE no decide cuántos préstamos se dan; condiciona su coste. Tiene tres tipos oficiales, que son tipos de sus operaciones con los bancos, no con el público. La facilidad marginal de crédito: el interés al que presta reservas a un día a un banco que las pida. Es el techo del corredor.' },
        { c: ['Operaciones principales de financiación (OPF)', 'Subastas semanales: presta reservas **a una semana**; desde 2008 atiende toda la demanda', 'Tipo central'], n: 'Las operaciones principales de financiación: subastas semanales donde presta reservas a una semana. Desde 2008 atiende toda la demanda. Es el tipo central.' },
        { c: ['Facilidad de depósito', 'Interés que el BCE **paga** por las reservas que los bancos dejan en él a un día', '**Suelo** del corredor'], n: 'Y la facilidad de depósito: el interés que el BCE paga a los bancos por las reservas que dejan en él a un día. Es el suelo.' }
      ], foot: 'El Consejo de Gobierno decide los tipos aproximadamente **cada 6 semanas**.', outro: 'El Consejo de Gobierno decide los tipos aproximadamente cada seis semanas.' },
      { k: 'graph', h: 'El €STR: corredor y sistema suelo', ax: { x: [0, 10], y: [0, 10], xl: 'reservas en el sistema', yl: 'interés' },
        items: [
          { g: [{ ln: [[0, 8], [10, 8]], c: 'red', lab: 'techo · facilidad marginal', at: [0.3, 8], dy: -8 }, { ln: [[0, 5], [10, 5]], c: 'ochre', dash: true, lab: 'OPF', at: [0.3, 5], dy: -8 }, { ln: [[0, 2], [10, 2]], c: 'green', lab: 'suelo · facilidad de depósito', at: [0.3, 2], dy: -8 }], t: 'El **€STR** (antes EONIA) es el interés del interbancario a un día. **No lo fija el BCE**: se calcula con operaciones reales.', n: 'El interés del interbancario a un día se llama €STR, antes EONIA. No lo fija el BCE: se calcula con operaciones reales. Dónde se sitúa depende de cuántas reservas haya.' },
          { g: [{ pt: [2.5, 5], c: 'tc', lab: '€STR antes de 2008', dy: 18 }], t: '**Sistema corredor** (reservas escasas, antes de 2008): el €STR se mueve **cerca del tipo de las OPF**.', n: 'En el sistema corredor, con reservas escasas, antes de 2008, los bancos necesitan reservas y las piden en las OPF, así que el €STR se mueve cerca del tipo de las OPF, entre el suelo y el techo.' },
          { g: [{ pt: [8, 2], c: 'tc', lab: '€STR hoy', dy: 18 }, { ar: [[3, 4.7], [7.6, 2.3]], c: 'tc' }], t: '**Sistema suelo** (reservas abundantes, hoy): el €STR se pega a la **facilidad de depósito** (a veces un poco por debajo).', n: 'Tras 2008 y las compras masivas de activos, los bancos tienen reservas de sobra y pueden dejarlas en el BCE cobrando la facilidad de depósito. Es el sistema suelo: el €STR se pega al tipo de la facilidad de depósito, a veces incluso un poco por debajo, porque operan entidades sin acceso a ella. Hoy la facilidad de depósito es el ancla.' }
        ] },
      { k: 'example', h: 'Ejemplo de clase: septiembre de 2026', items: [
        { t: 'El 10 de septiembre el BCE anuncia **+0,25 puntos**, efectivos el día 16', n: 'Un ejemplo de clase. El 10 de septiembre de 2026 el BCE anunció una subida de 0,25 puntos, efectiva el 16.' },
        { t: '€STR: **2,190 %** (día 15) → **2,441 %** (día 16)', n: 'El €STR pasó del 2,190 por ciento el día 15 al 2,441 el día 16.' },
        { t: 'El **euríbor a 12 meses** y otros tipos siguen al €STR por arbitraje', n: 'Y los tipos a corto y medio plazo, como el euríbor a doce meses, siguen al €STR por arbitraje. Para mover los tipos, el BCE sube o baja los tres a la vez.' }
      ] },
      { k: 'flow', h: 'Mecanismo de transmisión', items: [
        { t: '↑Tipos oficiales', n: 'El mecanismo de transmisión: el BCE sube los tipos oficiales.' },
        { t: '↑€STR y tipos de mercado', n: 'Sube el €STR y los tipos de mercado.' },
        { t: '↑Coste de financiación', n: 'Sube el coste de financiación.' },
        { t: '↓I', d: 'según b', n: 'Cae la inversión, según b.' },
        { t: '↓DA', n: 'Cae la demanda agregada.' },
        { t: '↓Y, empleo e inflación', n: 'Y caen la renta, el empleo y la presión inflacionista.' }
      ] },
      { k: 'errors', h: 'Tres confusiones típicas', items: [
        { bad: 'El BCE decide la cantidad de préstamos.', good: 'Decide **su coste**.', n: 'Tres confusiones típicas. El BCE no decide la cantidad de préstamos: decide su coste.' },
        { bad: 'Las reservas se prestan a las familias.', good: 'Solo sirven para pagos **entre bancos**.', n: 'Las reservas no se prestan a las familias.' },
        { bad: 'El €STR lo fija el BCE.', good: 'Se calcula con operaciones reales; hoy se pega a la **facilidad de depósito**.', n: 'Y el €STR no lo fija el BCE.' }
      ] },
      { k: 'flow', h: 'Instrumentos → variables intermedias → objetivo', items: [
        { s: 'Instrumentos', t: 'Mercado abierto, coeficiente de reservas, crédito a bancos', n: 'El esquema de tu guía: los instrumentos son las operaciones de mercado abierto, el coeficiente de reservas y el crédito a los bancos.' },
        { s: 'Variables intermedias', t: 'Agregados monetarios y tipo de interés', n: 'Actúan sobre variables intermedias: los agregados monetarios y el tipo de interés.' },
        { s: 'Objetivo final', t: 'Inflación por debajo pero cerca del 2 %', d: 'secundarios: crecimiento y empleo', n: 'Y el objetivo final es una inflación por debajo pero cerca del 2 por ciento, con el crecimiento y el empleo como objetivos secundarios.' }
      ] }
    ] },
    { title: '5. La curva PM', scenes: [
      { k: 'graph', h: 'La PM es horizontal', ax: { x: [0, 10], y: [0, 10], xl: 'Y', yl: 'i' },
        items: [
          { g: [{ ln: [[0, 5], [10, 5]], c: 'tc', w: 3, lab: 'PM (i del BC)', dx: -80, dy: -10 }], t: 'El BC fija el interés → la PM es una **recta horizontal** a esa altura. El dinero se adapta a lo que pida la economía.', n: 'Como el banco central fija el tipo de interés, la PM es una recta horizontal a la altura de ese interés. El dinero se adapta a lo que pida la economía.' },
          { g: [{ ln: [[0, 7], [10, 7]], c: 'red', dash: true, lab: 'PM contractiva', dx: -110, dy: -10 }, { ar: [[5, 5.2], [5, 6.8]], c: 'red' }], t: 'PM más **alta** = política **contractiva**.', n: 'Una PM más alta es política monetaria contractiva.' },
          { g: [{ ln: [[0, 3], [10, 3]], c: 'green', dash: true, lab: 'PM expansiva', dx: -100, dy: 16 }, { ar: [[6, 4.8], [6, 3.2]], c: 'green' }], t: 'PM más **baja** = política **expansiva**.', n: 'Y una PM más baja, expansiva.' }
        ] },
      { k: 'formula', h: 'La función de reacción: regla de Taylor', f: ['i', '=', 'i*', '+', 'a₁(π − π*)', '−', 'a₂(u − uₙ)'], cols: 2,
        intro: '¿Cómo decide el banco central el interés? Con una función de reacción al estilo de la regla de Taylor.',
        items: [
          { p: 2, tag: 'neutral', t: 'i*', d: 'Interés objetivo.', n: 'i asterisco es el interés objetivo o neutral. π es la inflación efectiva y π asterisco la objetivo, el 2 por ciento. u es el paro efectivo y u n el natural, el de pleno empleo. a uno y a dos miden cuánto reacciona el banco central.' },
          { p: 4, tag: 'inflación alta', t: 'π > π* → ↑i → **PM sube**', c: 'err', n: 'Si la inflación está por encima del objetivo, sube el interés: la PM sube.' },
          { p: 6, tag: 'paro alto', t: 'u > uₙ → ↓i → **PM baja**', c: 'ok', n: 'Si el paro está por encima del natural, baja el interés: la PM baja.' }
        ] },
      { k: 'calc', h: 'Ejercicio C4: regla de Taylor', given: ['i = i* + 0,5(π − π*) − 0,5(u − uₙ)', 'i* = 2 % · π* = 2 % · uₙ = 8 %'], items: [
        { d: 'a) π = 4 %, u = 10 %', t: 'i = 2 + 0,5·2 − 0,5·2 = **2 %**', n: 'Ejercicio C4. Si la inflación es del 4 y el paro del 10: 2 más 0,5 por 2 menos 0,5 por 2. El tipo es del 2 por ciento: las dos presiones se compensan.' },
        { d: 'b) π = 5 %, u = 10 %', t: 'i = 2 + 0,5·3 − 0,5·2 = **2,5 %**', n: 'Si la inflación sube al 5 y el paro sigue en 10: 2 más 1,5 menos 1, un 2,5 por ciento. El banco central sube medio punto.' },
        { d: 'Efectos', t: 'PM **sube** → ↑coste de financiación → ↓I → ↓DA → ↓Y → ↓Yd → ↓C…', n: 'La PM se desplaza hacia arriba. Secuencia: sube el coste de financiación, cae la inversión, la demanda y la renta, cae la renta disponible y el consumo.' }
      ], res: '↓Y, ↑i, ↓C, ↓I, ↓S, G igual, **SP empeora** (menos recaudación)', outro: 'Resultados: baja la renta, sube el interés, bajan el consumo, la inversión y el ahorro, el gasto no cambia y el saldo público empeora por la menor recaudación.' }
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      { k: 'exam', items: [
        { t: 'Las **tres funciones** del dinero y por qué Bitcoin no es dinero según tu guía.', n: 'Para el examen: las tres funciones del dinero.' },
        { t: 'M = EMP + D, BM = EMP + R, mm = (e + 1)/(e + r): saber calcular (D1).', n: 'Las fórmulas de la base, la oferta y el multiplicador monetario, con el ejercicio D1.' },
        { t: 'Críticas: el BC **no controla M**; asimetría; BM disparada y M3 no.', n: 'Las críticas a la visión convencional.' },
        { t: 'Dinero endógeno: **los préstamos crean depósitos**, con el balance (D2).', n: 'El dinero endógeno, con los apuntes del balance.' },
        { t: 'Tres tipos oficiales, €STR, corredor frente a suelo, transmisión.', n: 'Los tres tipos oficiales, el €STR, corredor y suelo, y la transmisión.' },
        { t: 'PM horizontal y regla de Taylor (C4).', n: 'Y la PM con la regla de Taylor.' }
      ] },
      M('Con reservas abundantes en el sistema, el €STR se sitúa…', ['En el tipo de la facilidad marginal de crédito', 'Cerca del tipo de la facilidad de depósito', 'Donde lo fije el BCE cada día', 'Por encima del techo del corredor'], 1, 'Es el **sistema suelo**: los bancos dejan las reservas sobrantes en el BCE cobrando la facilidad de depósito (D4, afirmación 2).'),
      M('¿Qué pasa con la PM si la inflación supera claramente el objetivo?', ['Baja: política expansiva', 'Sube: el BC sube el tipo', 'Gira y se hace vertical', 'No cambia: se mueve la IS'], 1, 'π > π* → ↑i → **la PM sube** (política contractiva).'),
      Q('Cuando un banco concede un préstamo, ¿crea reservas o depósitos?', 'Crea **depósitos** (dinero bancario). Las reservas no cambian en ese momento; el banco las ajusta después si las necesita.', { rv: true }),
      Q('¿Quién fija el €STR?', 'Nadie lo fija: se calcula con operaciones reales del interbancario. Con reservas abundantes, se pega a la facilidad de depósito.', { rv: true }),
      { k: 'recap', core: 'Dinero y PM', items: [
        { t: 'Dinero: medio de cambio, unidad de cuenta, depósito de valor', n: 'Recapitulamos. El dinero cumple tres funciones.' },
        { t: 'Convencional: M = mm·BM… pero el BC no controla M', n: 'La visión convencional dice que M es el multiplicador por la base, pero el banco central no controla M.' },
        { t: 'Endógeno: préstamos → depósitos → reservas', n: 'Visión actual: los préstamos crean depósitos, y las reservas se ajustan después.' },
        { t: 'Tres tipos oficiales; hoy el ancla es la facilidad de depósito', n: 'El BCE tiene tres tipos oficiales, y hoy el ancla es la facilidad de depósito.' },
        { t: 'PM horizontal en i del BC; regla de Taylor', n: 'La PM es horizontal al interés del banco central, que decide con la regla de Taylor. En la próxima clase juntamos IS y PM.' }
      ] }
    ] }
  ]
});
}
