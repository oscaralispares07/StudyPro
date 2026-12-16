{
const { Q, M } = A.LX;
const yrs = [1960, 1970, 1980, 1990, 2000, 2010, 2020, 2024], pib = [6.4, 11.7, 14.9, 19.2, 24.2, 25.8, 25.1, 29.3];
A.lesson('eee', 1, {
  short: 'Crecimiento y cambio estructural',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Entorn Econòmic Espanyol · Lección 1', h: 'Crecimiento y cambio estructural', sub: 'Creixement i canvi estructural', meta: 'Rasgos del crecimiento · Y/N = L/N × Y/L · productividad y PTF · el cambio de 1986 · apertura · la UEM y sus costes',
        intro: 'Primera clase de Entorn Econòmic Espanyol. Lección 1: crecimiento y cambio estructural, en catalán creixement i canvi estructural. Es la base de todo el curso.' },
      { k: 'table', h: 'El examen: 18 de enero · prova de síntesi', cols: ['Formato', 'Qué hacer'], items: [
        { c: ['**Verdadero / falso** con argumento de ~4 líneas', 'V o F + idea clave + porqué + dato'], n: 'El examen final es el 18 de enero y, para ti, vale el 60 por ciento, con un mínimo de 4. El formato: afirmaciones de verdadero o falso con un argumento de unas cuatro líneas,' },
        { c: ['Preguntas sobre un **gráfico o un cuadro**', 'Identificar la serie por sus años clave'], n: 'preguntas sobre un gráfico o un cuadro,' },
        { c: ['**Cálculos**', 'Tasas del mercado de trabajo, PIB, tasas acumulativas. **Lleva calculadora**'], n: 'y cálculos: tasas del mercado de trabajo, PIB y tasas acumulativas. Lleva calculadora.' }
      ] },
      { k: 'idea', label: 'La idea que lo une todo', text: 'España ha crecido mucho desde 1960, pero de forma **más volátil** que Europa. Desde 1986 crece más con **empleo** que con **productividad**, en sectores intensivos en mano de obra. Dentro del euro, sin política monetaria ni tipo de cambio, los ajustes se hacen con **salarios y empleo**.', src: 'Tus apuntes · Cómo usar estos apuntes',
        n: 'Y la idea que une las cinco lecciones, de tus apuntes: España ha crecido mucho desde 1960, pero de forma más volátil que Europa. Cuando Europa crece, España crece más; cuando cae, España cae más. Desde 1986 el crecimiento se apoya más en crear empleo que en la productividad, en sectores intensivos en mano de obra, como servicios, turismo y construcción. Y dentro del euro no tiene política monetaria ni tipo de cambio propios, así que los ajustes se hacen con salarios y empleo. Eso explica la crisis y la salida, lección 2; un mercado de trabajo temporal, lección 3; un sistema financiero de bancos, lección 4; y una estructura productiva de baja productividad, lección 5.' }
    ] },
    { title: '1. Rasgos básicos del crecimiento', scenes: [
      { k: 'bars', h: 'PIB per cápita (miles de € constantes de 2020)', max: 30, items: yrs.map((y, i) => ({ l: String(y), v: pib[i], lab: String(pib[i]).replace('.', ','), hi: i === 0 || i === 7, ...(i === 0 ? { n: '¿Ha crecido la economía española en los últimos 60 años? Sí, muchísimo. El PIB per cápita, en miles de euros constantes de 2020, era de 6,4 en 1960,' } : i === 7 ? { n: 'y de 29,3 en 2024. Se ha multiplicado por más de cuatro. Fíjate también en el estancamiento entre 2010 y 2020: la gran crisis y la Covid.' } : {}) })) },
      { k: 'stats', h: 'Más que Europa…', cols: 3, items: [
        { v: '2,4 %', l: 'España', s: 'PIBpc, tasa anual acumulativa 1961-2024', n: 'Entre 1961 y 2024 el PIB per cápita creció un 2,4 por ciento anual acumulativo,' },
        { v: '2,0 %', l: 'Eurozona', n: 'frente al 2,0 de la Eurozona' },
        { v: '1,8 %', l: 'UE-27', n: 'y el 1,8 de la UE-27. Solo crecieron más Irlanda, Japón y Portugal: todos partían de niveles de renta bajos y tenían más margen. Es la convergencia.' }
      ] },
      { k: 'timeline', h: '…pero con convergencia incompleta (PPA, UE-15 = 100)', items: [
        { y: '1960', t: '~62', n: 'Pero la convergencia es incompleta. Medido en paridad de poder adquisitivo, con la UE-15 igual a 100, España estaba en torno a 62 en 1960,' },
        { y: '2007', t: '~91 (máximo)', n: 'llegó a un máximo de 91 en 2007,' },
        { y: 'Crisis', t: '~81', n: 'la crisis la devolvió a 81' },
        { y: 'Hoy', t: '~87', d: 'Se acerca, pero **nunca llega a la media**; la convergencia se ha estancado en dos décadas', n: 'y hoy está en torno a 87. Se acerca a Europa, pero nunca llega a la media, y en las dos últimas décadas la convergencia se ha estancado.' }
      ] },
      { k: 'list', h: '¿Cuáles son los rasgos distintivos del crecimiento español?', num: true, items: [
        { t: 'Tasa media **más alta** que la UE', d: 'unos 0,5 puntos más al año: lo esperable en un país más atrasado', n: 'Los cuatro rasgos distintivos, mirando el gráfico de tasas del PIB de España y la UE-15: las dos líneas van casi en paralelo, pero la española oscila más. Uno: tasa media más alta que la UE, unos 0,5 puntos más al año. Era lo esperable: un país más atrasado crece más cuando su ahorro e inversión se parecen a los de los avanzados.' },
        { t: '**Mismo perfil temporal** que la UE', d: '"Edad dorada" hasta 1974 · petróleo y shock salarial (1974-85) · ~20 años de crecimiento con el bache de 1993 · gran crisis 2008-13 · recuperación · Covid · rebote', n: 'Dos: mismo perfil temporal que la UE. Edad dorada hasta 1974; crisis del petróleo y shock salarial, de 1974 a 1985; unos veinte años de crecimiento con el bache de 1993, hasta 2008; la gran crisis de 2008 a 2013; recuperación; Covid; y rebote.' },
        { t: '**Crisis más profundas**', d: 'Años 70, 1993 (corta), 2008-13 (la más larga e intensa). 2020: −10,9 % frente a −6,5 % UE-15', n: 'Tres: crisis más profundas. Los años 70, 1993, que fue corta, y 2008-13, la más larga e intensa. En 2020 cayó un 10,9 por ciento, frente al 6,5 de la UE-15.' },
        { t: '**Amplifica el ciclo europeo**', d: 'En expansión crece más que Europa; en crisis cae más', n: 'Y cuatro: amplifica el ciclo europeo. En expansión crece más que Europa; en crisis cae más.' }
      ], outro: 'La analogía de tus apuntes: España es como un velero ligero al lado de un transatlántico, la UE. Con buen viento corre más; con tormenta se zarandea mucho más.' }
    ] },
    { title: '2. Determinantes del crecimiento', scenes: [
      { k: 'formula', h: 'La descomposición del PIB per cápita', f: ['$\\frac{Y}{N}$', '=', '$\\frac{L}{N}$', '×', '$\\frac{Y}{L}$'], items: [
        { p: 0, t: 'PIB per cápita', d: 'producción / población', n: 'La herramienta clave de la lección. El PIB per cápita, Y entre N,' },
        { p: 2, t: 'Empleo per cápita', d: 'ocupados / población', n: 'es igual al empleo per cápita, ocupados entre población,' },
        { p: 4, t: 'Productividad del trabajo', d: 'producción / ocupado', n: 'por la productividad del trabajo, producción entre ocupado.' }
      ], outro: 'Así que un país solo puede enriquecerse de dos formas: más gente trabajando, o cada trabajador produciendo más. En tasas: el crecimiento del PIB per cápita es aproximadamente el crecimiento de la productividad más el del empleo per cápita.' },
      { k: 'idea', label: 'Tutorial: por qué las tasas se suman', text: 'Si un producto de dos factores crece, su tasa ≈ suma de las tasas. Ej.: si el empleo pc sube un 1 % y la productividad un 0,6 %, el PIBpc sube ≈ 1,01 × 1,006 − 1 ≈ **1,6 %**.', x: true,
        n: 'Un tutorial rápido de por qué las tasas se suman. Si el empleo per cápita sube un 1 por ciento y la productividad un 0,6, el PIB per cápita se multiplica por 1,01 por 1,006: sube aproximadamente un 1,6 por ciento. Con tasas pequeñas, sumar es una aproximación muy buena.' },
      { k: 'table', h: 'España: tasas anuales acumulativas (%)', cols: ['Periodo', 'PIBpc', 'Productividad (Y/L)', 'Empleo pc (L/N)'], items: [
        { c: ['1961-2024', '2,4', '**2,3**', '0,1'], n: 'Los datos de España, en tasas anuales acumulativas. 1961-2024: PIB per cápita 2,4; productividad 2,3; empleo per cápita 0,1. Casi todo es productividad; el empleo aporta prácticamente cero, igual que en la mayoría de países europeos.' },
        { c: ['1961-1985', '3,6', '**4,9**', '−1,3'], n: 'Pero hay dos etapas muy distintas. 1961-85: PIB per cápita 3,6, productividad 4,9, y el empleo per cápita cae un 1,3.' },
        { c: ['1986-2024', '1,6', '0,6', '**1,0**'], n: 'Y 1986-2024: PIB per cápita 1,6, productividad solo 0,6, y el empleo per cápita sube un 1,0.' }
      ] },
      { k: 'cards', h: '¿Qué explica la productividad del trabajo?', cols: 3, items: [
        { t: '1. Capital físico por trabajador', d: '**K/L, capital deepening**: de ~60.000 € (1970) a ~210.000 € (2024); máximo ~225.000 en 2020', n: 'Tres factores explican la productividad del trabajo. Uno: más capital físico por trabajador, el capital deepening. Pasó de unos 60.000 euros por empleado en 1970 a unos 210.000 en 2024.' },
        { t: '2. Capital humano', d: 'Años medios de estudio de los ocupados: de ~5,5 (1961) a ~12 (2024)', n: 'Dos: más capital humano. Los años medios de estudio de los ocupados pasaron de 5,5 en 1961 a 12 en 2024.' },
        { t: '3. PTF (A)', d: 'Eficiencia al combinar K y L: **progreso técnico**. Sube de ~68 (1971) a ~99 (inicios 90) y **desde mediados de los 90, estancada** (~100-104). Tecnología sobre todo **importada**', c: 'hi', n: 'Y tres: más PTF, productividad total de los factores, la A: la eficiencia con que se combinan capital y trabajo, es decir, el progreso técnico. Subió mucho de 1971 a principios de los 90, pero desde mediados de los 90 está prácticamente estancada. Y ese progreso técnico vino sobre todo importado: compra de maquinaria y tecnología, e inversión extranjera.' }
      ] },
      { k: 'compare', h: '¿Cambió el patrón a partir de 1986? Sí, por completo', cols: ['1961-1985', '1986-2024'], items: [
        { l: 'PIBpc', c: ['3,6 %', '1,6 % · menos margen de convergencia'], n: '¿Cambió el patrón de crecimiento a partir de 1986? Sí, por completo. El PIB per cápita pasa de 3,6 a 1,6: hay menos margen de convergencia.' },
        { l: 'Productividad', c: ['4,9 %', '0,6 % · K y capital humano crecen más despacio; la PTF se frena: **se agotó la imitación** y hace falta **innovar** (I+D, TIC), donde España invierte poco'], n: 'La productividad, de 4,9 a 0,6. Por qué: el capital físico y humano crecen lógicamente más despacio una vez alcanzado cierto nivel, y la PTF se frena porque se agotó la imitación de tecnología extranjera. Ahora hace falta innovar, en I más D y TIC, donde España invierte poco.' },
        { l: 'Empleo pc', c: ['−1,3 %', '+1,0 % · se potencian **sectores intensivos en mano de obra** (servicios, turismo, construcción), de baja productividad'], n: 'Y el empleo per cápita, de menos 1,3 a más 1,0: para combatir el paro se potencian sectores intensivos en mano de obra, servicios, turismo y construcción, de baja productividad.' }
      ], outro: 'La idea clave: antes de 1986 España crecía porque cada trabajador producía mucho más, aunque se destruía empleo. Después crece porque trabaja más gente, pero cada uno produce poco más.' },
      { k: 'idea', label: 'Novedad reciente (CES 2026)', text: 'Hasta la pandemia la productividad era **anticíclica** (se estancaba en expansiones con mucho empleo y subía en recesiones). Ahora España combina empleo **y** productividad: la PTF aportó el 9,6 % del crecimiento del VAB en 2014-19 y el **30 % en 2025**.', src: 'Tus apuntes · L1 · CES 2026',
        n: 'Una novedad reciente, del CES de 2026. Hasta la pandemia la productividad era anticíclica: se estancaba en expansiones con mucho empleo y subía en recesiones, al destruirse empleo. En los últimos años España combina creación de empleo y mejora de productividad: la PTF aportó el 9,6 por ciento del crecimiento del VAB en 2014-19, y el 30 por ciento en 2025.' },
      { k: 'calc', h: 'Ejercicios extra 1 y 2', items: [
        { d: 'Tasa acumulativa del PIBpc 1960-2024', t: 'r = (29,3 / 6,4)^(1/64) − 1 = **2,4 %**', n: 'Dos ejercicios de tus apuntes. Uno: el PIB per cápita pasó de 6,4 a 29,3. La tasa anual acumulativa: 29,3 entre 6,4, elevado a uno entre 64 años, menos uno. Da 2,4 por ciento, que cuadra con la tabla.' },
        { d: '1986-2024: productividad 0,6 %, empleo pc 1,0 %', t: 'PIBpc ≈ 0,6 + 1,0 = **1,6 %** → crecimiento basado en el **empleo**', n: 'Dos: si en 1986-2024 la productividad creció un 0,6 y el empleo per cápita un 1,0, el PIB per cápita creció aproximadamente 1,6. Un crecimiento basado en el empleo, no en la productividad, al revés que en 1961-85.' }
      ] },
      { k: 'formula', h: 'Tutorial: la tasa anual acumulativa', f: ['r', '=', '$\\left[\\left(\\frac{Y_n}{Y_0}\\right)^{1/n} - 1\\right]$', '× 100'], items: [
        { p: 2, t: 'Cociente final / inicial, raíz n-ésima, menos 1', d: 'n = años transcurridos (2013 → 2019: n = 6)', n: 'Como esta fórmula sale en todos los exámenes, un tutorial. La tasa anual acumulativa es el cociente entre el valor final y el inicial, elevado a uno entre n, menos uno, por cien. n son los años transcurridos: de 2013 a 2019, n es 6, no 7.' },
        { p: 0, t: 'En la calculadora', d: '29,3 ÷ 6,4 = 4,578 → x^(1/64) → 1,024 → 2,4 %', x: true, n: 'En la calculadora: 29,3 entre 6,4 da 4,578. Lo elevas a uno entre 64, con la tecla de potencia: 1,024. Le restas uno: 0,024, el 2,4 por ciento.' },
        { p: 3, t: '¿Por qué no la media simple?', d: 'crecer un 20 % en 5 años no es 4 % al año (daría 121,7, no 120)', n: 'Y por qué no la media simple: si algo crece un 20 por ciento en 5 años, no crece un 4 por ciento al año, porque eso daría 121,7 y no 120. La tasa acumulativa es la tasa constante que, compuesta año a año, lleva del valor inicial al final.' }
      ] }
    ] },
    { title: '3. Apertura e integración', scenes: [
      { k: 'idea', label: '¿Cómo ha evolucionado la apertura exterior?', text: 'Comercio de bienes: de ~**12 % del PIB** (1960) a ~**60 %** (2022): exportaciones ~28 %, importaciones ~32 %. Las importaciones siempre superan a las exportaciones de bienes. Consecuencia: España es **más sensible al ciclo internacional**.',
        n: '¿Cómo ha evolucionado la apertura exterior? El comercio de bienes pasó de un 12 por ciento del PIB en 1960 a un 60 por ciento en 2022: exportaciones un 28, importaciones un 32. Las importaciones de bienes siempre superan a las exportaciones: déficit comercial de bienes. Consecuencia: España es más sensible al ciclo internacional, para lo bueno y para lo malo.' },
      { k: 'timeline', h: 'La apertura avanza a saltos', items: [
        { y: 'Ene 1986', t: 'Entrada en la CEE', d: 'Libre comercio de bienes sin aranceles dentro; arancel común hacia fuera', n: 'La apertura avanza a saltos, con la integración. Enero de 1986: entrada en la CEE. Libre comercio de bienes sin aranceles dentro, y arancel común hacia fuera.' },
        { y: 'Jun 1989', t: 'Sistema Monetario Europeo (SME)', d: 'Bandas de fluctuación de la peseta', n: 'Junio de 1989: Sistema Monetario Europeo, con bandas de fluctuación de la peseta.' },
        { y: 'Ene 1993', t: 'Mercado Único', d: 'Libre circulación de mercancías, personas y capitales', n: 'Enero de 1993: Mercado Único, libre circulación de mercancías, personas y capitales.' },
        { y: 'Ene 1999', t: 'Unión Económica y Monetaria (UEM)', d: 'Tipos de cambio fijados irrevocablemente: el euro', n: 'Y enero de 1999: Unión Económica y Monetaria, con los tipos de cambio fijados irrevocablemente: el euro.' }
      ] },
      { k: 'compare', h: 'Integración monetaria: beneficios y costes', cols: ['Beneficios', 'Costes'], items: [
        { l: '1', c: ['**Eficiencia**: desaparecen los costes de transacción (cambiar moneda)', 'Se pierde la **política monetaria** propia: tipos del BCE'], n: 'Beneficios y costes de la integración monetaria. Beneficios: ganancias de eficiencia, porque desaparecen los costes de transacción de cambiar moneda. Coste: se pierde la política monetaria propia; los tipos de interés los fija el BCE.' },
        { l: '2', c: ['Menos **costes de información**: comparar precios y salarios es inmediato; los precios tienden a igualarse a la baja', 'Se renuncia a la **política de tipo de cambio**: ya no se puede devaluar'], n: 'Beneficio: menos costes de información; comparar precios y salarios es inmediato, y los precios tienden a igualarse a la baja. Coste: se renuncia a la política de tipo de cambio; ya no se puede devaluar.' },
        { l: '3', c: ['Desaparece el **riesgo de tipo de cambio**', ''], n: 'Y beneficio: desaparece el riesgo de tipo de cambio.' }
      ] },
      { k: 'compare', h: '¿Es grave perder esos instrumentos? Depende del shock', cols: ['Shock simétrico', 'Shock asimétrico'], items: [
        { l: 'Qué es', c: ['Afecta a **todos** (cae la demanda de coches en toda Europa)', 'Afecta solo a **algunos** (la gente deja de ir a la playa: solo sufren los países con costa)'], n: '¿Es grave perder esos instrumentos? Depende de dos cosas. Primero, del tipo de shock. Simétrico, afecta a todos: cae la demanda de coches en toda Europa. Asimétrico, afecta solo a algunos: la gente deja de ir a la playa, y solo sufren los países con costa.' },
        { l: 'El BCE', c: ['**Puede** actuar para todos', '**No puede** ayudar a un solo país'], n: 'Con un shock simétrico, el BCE puede actuar para todos; con uno asimétrico, no puede ayudar a un solo país.' },
        { l: 'Debate', c: ['Defensores: las estructuras convergerían y los asimétricos serían raros', 'Críticos: la integración puede concentrar la producción, y un shock simétrico puede tener efectos asimétricos'], n: 'Los defensores de la UEM decían que las estructuras productivas convergerían y los shocks asimétricos serían raros. Los críticos, que la integración puede concentrar la producción, y que un shock simétrico puede tener efectos asimétricos. Y segundo, depende de los instrumentos alternativos que tenga el país.' }
      ], outro: '¿Cómo minimizar los costes? Centralizando la política fiscal: una hacienda común que transfiera dinero al país golpeado. Y si no es posible, con mercados de factores muy flexibles y autonomía fiscal nacional.' },
      { k: 'table', h: '¿Qué principios se siguieron al diseñar la UEM?', cols: ['Decisión', 'Por qué'], items: [
        { c: ['**No** se centralizó la política fiscal', 'Falta de voluntad política'], n: 'Los principios con que se diseñó la UEM. No se centralizó la política fiscal, por falta de voluntad política.' },
        { c: ['Se limitó la autonomía fiscal: **déficit ≤ 3 %** del PIB (y deuda ≤ 60 %)', 'Evitar el **riesgo moral**: que un país derrochador perjudique a los demás'], n: 'Se limitó la autonomía fiscal: déficit máximo del 3 por ciento del PIB y deuda del 60, para evitar el riesgo moral: que un país derrochador perjudique a los demás.' },
        { c: ['Se prohibió al BCE financiar a los Estados + cláusula de **no rescate** (no bail-out)', 'Que no se endeuden a costa del BCE y que no haya presiones políticas'], n: 'Y se prohibió al BCE financiar a los Estados, con una cláusula de no rescate, el no bail-out: que los gobiernos no se endeuden a costa del BCE y que no haya presiones políticas.' }
      ] },
      { k: 'idea', label: 'Conclusión: ante un shock asimétrico solo quedan dos herramientas', text: '**Movilidad de factores** (emigrar) y **devaluación interna** (bajar salarios y precios para ganar competitividad).', src: 'Tus apuntes · L1',
        n: 'La conclusión, muy preguntada: dentro del euro, sin unión fiscal y con la política fiscal limitada, ante un shock asimétrico solo quedan dos herramientas: la movilidad de factores, es decir, emigrar, y la devaluación interna, bajar salarios y precios para ganar competitividad.' },
      { k: 'flow', h: '¿Qué pasó en la periferia tras entrar en la UEM?', items: [
        { s: '1', t: 'Tipos de interés alemanes', d: 'Los mercados trataron la Eurozona como una unión "de verdad"', n: '¿Cómo se comportaron los equilibrios macro de la periferia tras entrar en la UEM? En la primera década, los mercados trataron la Eurozona como una unión monetaria de verdad: la periferia se financiaba a tipos de interés alemanes.' },
        { s: '2', t: 'Se dispara crédito y demanda', d: 'tipos muy bajos para su situación', n: 'Con tipos muy bajos para su situación, se disparó el crédito y la demanda.' },
        { s: '3', t: 'Inflación', d: 'Deflactor del PIB: +47 % España vs +32 % Alemania (1999-2020) → pérdida de competitividad', n: 'Como las estructuras y la flexibilidad eran distintas: inflación. El deflactor del PIB español subió un 47 por ciento entre 1999 y 2020, frente a un 32 en Alemania. Pérdida de competitividad.' },
        { s: '4', t: 'Déficit exterior', d: 'Cuenta corriente: casi **−10 % del PIB en 2007** (Alemania +6-8 %)', n: 'Y déficit exterior: el saldo por cuenta corriente español llegó a casi menos 10 por ciento del PIB en 2007, mientras Alemania tenía superávits del 6 al 8.' },
        { s: '5', t: '2008: todo estalla', d: 'Endeudamiento exterior impensable; desde 2013, superávit por la devaluación interna', n: 'Hasta 2007 esos déficits se financiaron sin problemas, a cambio de un endeudamiento exterior impensable. En 2008 todo estalla, con Grecia sin poder pagar su deuda. Desde 2013 España tiene superávit exterior gracias a la devaluación interna.' }
      ] }
    ] },
    { title: '4. V/F de examen resueltos', scenes: [
      { k: 'list', h: 'Cómo contestar un V/F en 4 líneas', num: true, items: [
        { t: 'Marca V o F y la **idea clave** en una frase', d: '«Falso: la PTF está prácticamente estancada desde mediados de los 90»', n: 'Antes de practicar, el método de tus apuntes para el verdadero o falso en cuatro líneas. Uno: marca V o F y empieza con la idea clave en una frase.' },
        { t: 'El **porqué** con conectores causales', d: '«porque…», «debido a…», «lo que provoca…»', n: 'Dos: da el porqué con conectores causales.' },
        { t: 'Apóyalo con un **dato**', d: '2,4 % / 0,6 % / 26 % de paro en 2013…', n: 'Tres: apóyalo con un dato, del gráfico o de memoria.' },
        { t: 'Si hay gráfico, identifícalo por su **forma**', d: 'años clave: 2007-08, 2012-13, 2020, 2022', n: 'Y cuatro: si hay gráfico, identifícalo por su forma, mirando los años clave: 2007-08, 2012-13, 2020 y 2022.' }
      ] },
      Q('«Gracias a la introducción de progreso técnico, desde principios de los 90 la PTF ha crecido significativamente en España.»', '**FALSO.** La PTF creció mucho hasta principios de los 90 gracias a la importación de tecnología, pero desde entonces está prácticamente estancada. Agotada la imitación, solo puede crecer innovando, y España invierte poco en I+D y TIC; por eso desde 1986 la productividad crece apenas un 0,6 % anual.', { rv: true, nq: 'Una pregunta de examen final real. Verdadero o falso: gracias a la introducción de progreso técnico, desde principios de los 90 la PTF ha crecido significativamente en España. Piensa la respuesta en cuatro líneas.' }),
      Q('«Entre 1961 y 2024 el crecimiento del PIBpc español se debió sobre todo a la creación de empleo.»', '**F.** Se debió a la productividad (2,3 de 2,4 puntos); el empleo per cápita aportó 0,1. Solo desde 1986 gana peso el empleo.', { rv: true }),
      Q('«La economía española amplifica el ciclo europeo.»', '**V.** Sigue el mismo perfil que la UE-15 pero crece más en las expansiones y cae más en las crisis (2020: −10,9 % frente a −6,5 %).', { rv: true }),
      Q('«Dentro de la UEM, ante un shock asimétrico España puede devaluar la moneda.»', '**F.** Renunció a la política de tipo de cambio y a la monetaria; sin unión fiscal solo le quedan la devaluación interna y la movilidad de factores.', { rv: true }),
      Q('«En la primera década del euro la periferia mejoró su competitividad.»', '**F.** Financiarse a tipos alemanes disparó el crédito y la demanda: la inflación fue mayor que en Alemania y el déficit exterior español llegó al −10 % del PIB en 2007.', { rv: true }),
      M('Productividad 1985-2022:', ['Ha reducido su ritmo reflejando el mal comportamiento de la PTF', 'Es procíclica', 'Creció más que en 1961-85', 'Fue el motor del crecimiento'], 0, '**a)**. No es b (es anticíclica), ni c (creció menos), ni d (el motor fue el empleo).', { nq: 'Una del test de la actividad evaluable, sobre la productividad entre 1985 y 2022.' })
    ] },
    { title: 'Repaso', scenes: [
      { k: 'recap', core: 'Lección 1', items: [
        { t: 'PIBpc ×4,5 (6,4 → 29,3); 2,4 % anual; convergencia incompleta', n: 'Recapitulamos. El PIB per cápita se multiplicó por más de cuatro, al 2,4 por ciento anual, con una convergencia incompleta.' },
        { t: 'Más volátil: amplifica el ciclo europeo', n: 'Crecimiento más volátil: amplifica el ciclo europeo.' },
        { t: 'Y/N = L/N × Y/L: hasta 1985 productividad; desde 1986 empleo', n: 'Hasta 1985 creció por productividad; desde 1986, por empleo.' },
        { t: 'PTF estancada desde mediados de los 90: se agotó la imitación', n: 'La PTF, estancada desde mediados de los 90 porque se agotó la imitación.' },
        { t: 'En el euro, ante shocks asimétricos: movilidad y devaluación interna', n: 'Y en el euro, ante un shock asimétrico, solo quedan la movilidad y la devaluación interna. En la próxima clase, la crisis, la recuperación y la Covid.' }
      ] }
    ] }
  ]
});
}
