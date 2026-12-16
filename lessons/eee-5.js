{
const { Q, M } = A.LX;
A.lesson('eee', 5, {
  short: 'Estructura productiva',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Entorn Econòmic Espanyol · Lección 5', h: 'Estructura productiva y empresarial', sub: 'Estructura productiva i empresarial', meta: 'Terciarización y desindustrialización · precios corrientes vs constantes · Baumol · especialización y tasa de cobertura · productividad comparada · formulario y firmas de las series',
        intro: 'Última clase de Entorn Econòmic Espanyol: la estructura productiva i empresarial. Al final te dejo el formulario completo y las firmas de las series que suelen darte sin nombre en el examen.' },
      { k: 'idea', label: 'En una frase', text: 'España es una **economía de servicios** (78 % del empleo), con **poca industria** y especializada en actividades intensivas en **mano de obra poco cualificada** (turismo, comercio, manufacturas de baja y media tecnología); por eso su **productividad**, sobre todo la de los **servicios**, es inferior a la europea.', src: 'Tus apuntes · L5',
        n: 'En una frase. España es hoy una economía de servicios, con el 78 por ciento del empleo, con poca industria y especializada en actividades intensivas en mano de obra poco cualificada: turismo, comercio, manufacturas de baja y media tecnología. Por eso su productividad, sobre todo la de los servicios, es inferior a la europea.' }
    ] },
    { title: '1. Determinantes y tendencias', scenes: [
      { k: 'table', h: 'Peso de cada sector (%): 1985 · 1995 · 2005 · 2024', cols: ['Sector', 'VAB precios corrientes', 'VAB precios constantes', 'Empleo'], items: [
        { c: ['**Agricultura**', '5,7 · 4,2 · 3,1 · **2,8**', '3,2 · 2,8 · 2,6 · **2,5**', '14,1 · 7,1 · 4,8 · **3,5**'], n: '¿Qué cambios ha registrado la estructura productiva en los últimos 40 años? Cada celda tiene cuatro años: 1985, 1995, 2005 y 2024. Agricultura: a precios corrientes, de 5,7 a 2,8; a precios constantes, de 3,2 a 2,5; en empleo, de 14,1 a 3,5.' },
        { c: ['**Industria** (con energía)', '27,0 · 21,3 · 18,4 · **15,6**', '20,9 · 19,9 · 19,3 · **15,1**', '21,5 · 18,5 · 15,4 · **11,3**'], n: 'Industria, incluida la energía: a precios corrientes, de 27 a 15,6; constantes, de 20,9 a 15,1; empleo, de 21,5 a 11,3.' },
        { c: ['**Construcción**', '7,8 · 9,3 · **11,9** · 5,8', '9,5 · 10,5 · 10,5 · 5,5', '7,3 · 9,0 · **12,5** · 7,1'], n: 'Construcción: sube hasta 2005, con un 11,9 del VAB corriente y un 12,5 del empleo, y cae a 5,8 y 7,1.' },
        { c: ['**Servicios**', '59,5 · 65,2 · 66,6 · **75,8**', '66,4 · 66,8 · 67,6 · **76,9**', '57,1 · 65,3 · 67,3 · **78,1**'], n: 'Servicios: a precios corrientes, de 59,5 a 75,8; constantes, de 66,4 a 76,9; empleo, de 57,1 a 78,1.' }
      ] },
      { k: 'key', term: 'El truco clave para leer la tabla', def: '**Precios corrientes** = el peso incluye la evolución de los **precios** del sector. **Precios constantes** = solo la **cantidad** producida.', items: [
        { t: 'Si un sector pierde **más** peso a precios corrientes que a constantes → **sus precios crecen menos** que la media', n: 'El truco clave para leer esta tabla. A precios corrientes, el peso incluye la evolución de los precios del sector; a precios constantes, solo la cantidad producida. Por tanto: si un sector pierde más peso a precios corrientes que a constantes, es que sus precios crecen menos que la media.' }
      ], intro: 'Antes de comentar sector por sector, el truco.' },
      { k: 'cards', h: 'Las cuatro tendencias', cols: 2, items: [
        { t: 'Agricultura', d: 'Pierde mucho en **empleo** (14,1 → 3,5) y en VAB corriente (5,7 → 2,8), pero **apenas en VAB constante** (3,2 → 2,5): produce casi lo mismo con muchos menos trabajadores (mecanización, gran aumento de la productividad) y **sus precios crecen menos** (pregunta de examen)', c: 'hi', n: 'Las cuatro tendencias. Agricultura: pierde mucho peso en empleo, de 14,1 a 3,5, y en VAB a precios corrientes, de 5,7 a 2,8, pero apenas a precios constantes, de 3,2 a 2,5. Es decir: produce casi lo mismo en proporción con muchos menos trabajadores, por la mecanización y el gran aumento de productividad, y sus precios crecen menos que los del resto. Esto es pregunta de examen.' },
        { t: 'Industria: desindustrialización', d: 'Pierde peso en todo (como Francia, Alemania, Italia). Causas: **competencia de los emergentes** (deslocalización), **externalización** de servicios (limpieza, transporte, contabilidad: ahora cuentan como servicios) y precios industriales que suben menos', c: 'err', n: 'Industria: pierde peso en todo, VAB corriente, real y empleo. Es la desindustrialización, como en Francia, Alemania o Italia. Causas: la competencia de los países emergentes, con deslocalización hacia mano de obra más barata; la externalización de servicios que antes hacía la propia empresa industrial, como limpieza, transporte o contabilidad, que ahora cuentan como servicios; y precios industriales que suben menos.' },
        { t: 'Construcción', d: 'Gana peso hasta el boom (12,5 % del empleo en 2005); la crisis la devuelve a niveles europeos (~5,5-7 %)', c: 'def', n: 'Construcción: gana peso desde mediados de los 80 hasta el boom, con un 12,5 por ciento del empleo en 2005. La crisis rompe la tendencia y la devuelve a niveles similares a Europa, entre un 5,5 y un 7.' },
        { t: 'Servicios: terciarización', d: 'Ganan peso en todo. Causas: con más renta se demandan más servicios (ocio, salud, educación, turismo), externalización, Estado del bienestar y turismo', c: 'ok', n: 'Y servicios: ganan peso en todo. Es la terciarización. Causas: al crecer la renta se demandan más servicios, como ocio, salud, educación y turismo; la externalización; el Estado del bienestar; y el turismo.' }
      ] },
      { k: 'bars', h: 'Servicios: índice 1985 = 100, en 2020', max: 140, items: [
        { l: 'Empleo', v: 137, lab: '~137', hi: true, n: '¿Por qué el peso de los servicios en el empleo ha crecido más que en la producción? Con índice 1985 igual a 100, en 2020 el empleo de los servicios está en 137,' },
        { l: 'VAB nominal', v: 125, lab: '~125', n: 'el VAB nominal en 125' },
        { l: 'VAB real', v: 113, lab: '~113', n: 'y el VAB real solo en 113.' }
      ] },
      { k: 'idea', label: '¿Por qué crece más el empleo que la producción?', text: 'Muchas actividades terciarias son **intensivas en trabajo** y en ellas es difícil introducir progreso técnico: para producir más servicios hace falta contratar **proporcionalmente más gente**.', src: 'Tus apuntes · 5.1',
        n: 'La razón: muchas actividades terciarias son intensivas en trabajo y en ellas es difícil introducir progreso técnico. Para producir más servicios hace falta contratar proporcionalmente más gente. El ejemplo de tus apuntes: un peluquero o un camarero atiende más o menos a los mismos clientes por hora que hace 40 años; una cosechadora hace el trabajo de decenas de jornaleros.' },
      { k: 'bars', h: 'Productividad del trabajo 2000-2024 (tasa anual acumulativa, %)', max: 2.2, items: [
        { l: 'Agricultura', v: 1.9, lab: '1,9', n: '¿Por qué la productividad de los servicios crece menos? Mira las tasas anuales acumulativas de 2000 a 2024. Agricultura, 1,9 por ciento: la que más, porque se puede mecanizar mucho y aprovechar economías de escala.' },
        { l: 'Industria', v: 1.5, lab: '1,5', n: 'Industria, 1,5.' },
        { l: 'Construcción', v: 0, lab: '0,0', n: 'Construcción, cero.' },
        { l: 'Servicios', v: 0.6, lab: '0,6', hi: true, n: 'Servicios, 0,6, por ese mismo carácter intensivo en trabajo y en trato personal. Ojo: además, la productividad de los servicios es difícil de medir.' },
        { l: 'Total', v: 0.8, lab: '0,8', n: 'Y el total, 0,8.' }
      ] },
      { k: 'flow', h: 'Productividad y precios: la enfermedad de costes de Baumol', items: [
        { s: '1', t: 'Productividad de los servicios crece poco', d: '', n: '¿Hay relación entre la productividad y los precios de los servicios? Sí: es la llamada enfermedad de costes de Baumol. Paso uno: la productividad de los servicios crece poco.' },
        { s: '2', t: 'Salarios suben parecido en toda la economía', d: '→ sus **costes unitarios** suben más', n: 'Paso dos: los salarios suben de forma parecida en toda la economía, así que los costes unitarios de los servicios suben más.' },
        { s: '3', t: '+ menos competencia', d: 'Servicios no comercializables con el exterior, regulados', n: 'Paso tres: a eso se suma menos competencia en algunos servicios, no comercializables con el exterior o regulados.' },
        { s: '4', t: 'Sus precios crecen más que los industriales', d: 'Deflactor de servicios casi siempre por encima del industrial (excepción: shock energético 2021-22)', n: 'Resultado: sus precios crecen más que los industriales. El deflactor del VAB de los servicios ha crecido casi siempre por encima del de la industria; la excepción es el shock energético de 2021-2022, que disparó los precios industriales.' }
      ], outro: 'Por eso la ganancia de peso de los servicios es mucho mayor en el VAB nominal que en el real.' }
    ] },
    { title: '2. Especialización y comercio exterior', scenes: [
      { k: 'table', h: 'España vs UE (% del VAB, 2024): sectores', cols: ['', 'España', 'Alemania', 'Francia', 'Italia', 'UE-27'], items: [
        { c: ['Agricultura', '**2,8**', '0,9', '1,6', '2,3', '1,8'], n: '¿Cómo es la estructura productiva española comparada con la UE? Similar a la de los grandes países europeos, con algo más de agricultura, 2,8 frente a 1,8,' },
        { c: ['Industria y energía', '**15,6**', '23,1', '14,2', '18,6', '19,1'], n: 'bastante menos industria, 15,6 frente a 19,1,' },
        { c: ['Construcción', '5,8', '5,4', '5,5', '5,7', '5,6'] },
        { c: ['Servicios', '**75,8**', '70,6', '78,8', '73,4', '73,5'], n: 'y algo más de servicios, 75,8 frente a 73,5.' },
        { c: ['· Comercio y reparación', '**23,9**', '16,4', '16,2', '20,9', '18,8'], n: 'Dentro de los servicios: comercio y reparación, 23,9 frente a 18,8;' },
        { c: ['· Hostelería', '**6,7**', '1,5', '1,9', '4,2', '2,7'], n: 'hostelería, 6,7 frente a 2,7;' },
        { c: ['· Servicios empresariales', '**8,8**', '12,1', '15,1', '10,8', '11,9'], n: 'y servicios empresariales, 8,8 frente a 11,9.' }
      ] },
      { k: 'table', h: 'Manufacturas por intensidad tecnológica (% del VAB, 2024)', cols: ['', 'España', 'Alemania', 'Francia', 'Italia', 'UE-27'], items: [
        { c: ['**Manufacturas**', '11,8', '19,6', '10,5', '16,3', '15,6'], n: 'Y las manufacturas por intensidad tecnológica. Total de manufacturas: 11,8 en España, 15,6 en la UE.' },
        { c: ['· Alta', '**0,8**', '2,1', '1,0', '1,1', '**1,6**'], n: 'Alta tecnología: 0,8 frente a 1,6.' },
        { c: ['· Media-alta', '**3,2**', '10,0', '3,0', '4,9', '**5,7**'], n: 'Media-alta: 3,2 frente a 5,7.' },
        { c: ['· Media-baja', '3,7', '4,4', '3,5', '5,4', '4,5'], n: 'Media-baja: 3,7 frente a 4,5.' },
        { c: ['· Baja', '**4,1**', '3,1', '3,0', '4,9', '**3,8**'], n: 'Y baja: 4,1 frente a 3,8.' }
      ] },
      { k: 'compare', h: '¿Dónde está España infra y sobreespecializada?', cols: ['Infraespecializada', 'Sobreespecializada'], items: [
        { l: 'Industria', c: ['Intensidad **alta** (0,8 vs 1,6) y **media-alta** (3,2 vs 5,7)', 'Intensidad **baja** (4,1 vs 3,8), pese a que el total de manufacturas pesa mucho menos: ~35 % de la industria frente a ~24 % en la UE'], n: 'En la industria, España está infraespecializada en las ramas de intensidad tecnológica alta y media-alta, y sobreespecializada en las de intensidad baja: 4,1 frente a 3,8, aunque el total de manufacturas pesa mucho menos. Dentro de la industria española, las manufacturas de baja tecnología son un 35 por ciento, frente a un 24 en la UE.' },
        { l: 'Servicios', c: ['**Servicios empresariales** (8,8 vs 11,9), intensivos en conocimiento', '**Comercio** (23,9 vs 18,8) y sobre todo **hostelería** (6,7 vs 2,7), por el **turismo**'], n: 'En los servicios, sobreespecializada en comercio y sobre todo en hostelería, por el peso del turismo; e infraespecializada en servicios empresariales, que son intensivos en conocimiento.' }
      ] },
      { k: 'list', h: '¿Por qué esa especialización industrial?', num: true, items: [
        { t: 'Dotación de factores', d: 'Abundancia relativa de mano de obra poco cualificada', n: 'Las causas de esa especialización industrial. Una: la dotación de factores, con abundancia relativa de mano de obra poco cualificada.' },
        { t: 'Reducido tamaño de las empresas', d: '', n: 'Dos: el reducido tamaño de las empresas.' },
        { t: 'Atraso tecnológico relativo', d: 'Las actividades basadas en el conocimiento siguen pesando menos que en Europa', n: 'Y tres: el atraso tecnológico relativo. Las actividades basadas en el conocimiento siguen pesando menos que en Europa.' }
      ] },
      { k: 'formula', h: 'Especialización y exportaciones: la tasa de cobertura', f: ['tasa de cobertura', '=', 'exportaciones', '/', 'importaciones', '× 100'], items: [
        { p: [2, 4], t: 'Cuánto exportamos por cada 100 que importamos', d: '', n: '¿Hay relación entre la especialización productiva y las exportaciones? Sí, y se mide con la tasa de cobertura: exportaciones entre importaciones, por cien.' },
        { p: 0, t: '> 100 → superávit (ventaja comparativa) · < 100 → déficit', d: '', tag: 'lectura', n: 'Si es mayor que 100 hay superávit, ventaja comparativa; si es menor que 100, déficit.' }
      ] },
      { k: 'table', h: 'Tasa de cobertura: bienes', cols: ['', '2000', '2005', '2010', '2015', '2024'], items: [
        { c: ['Agricultura', '120,8', '115,0', '128,2', '137,7', '**115,0**'], n: 'Los datos. Agricultura: siempre por encima de 100; 115 en 2024.' },
        { c: ['Industria y energía', '70,4', '64,0', '74,0', '86,2', '87,7'], n: 'Industria y energía: déficit, 87,7.' },
        { c: ['· Manufacturas', '79,2', '72,8', '87,0', '98,6', '100,0'], n: 'Manufacturas: de 79 a 100.' },
        { c: ['· · Tecnología alta', '42,5', '43,6', '46,9', '50,6', '**57,3**'], n: 'Por intensidad: alta tecnología, solo 57,3, un fuerte déficit;' },
        { c: ['· · Media-alta', '81,8', '77,1', '100,5', '105,9', '**103,6**'], n: 'media-alta, 103,6, gracias al automóvil;' },
        { c: ['· · Media-baja', '99,6', '86,1', '103,6', '134,6', '**129,1**'], n: 'media-baja, 129,1;' },
        { c: ['· · Baja', '84,8', '72,6', '79,3', '92,6', '98,0'], n: 'y baja, 98.' }
      ] },
      { k: 'table', h: 'Tasa de cobertura: servicios y total', cols: ['', '2000', '2005', '2010', '2015', '2024'], items: [
        { c: ['Servicios', '163,1', '155,4', '174,8', '195,3', '197,4'], n: 'Servicios: casi 200.' },
        { c: ['· **Turismo y viajes**', '527,6', '342,9', '347,0', '358,1', '**326,6**'], n: 'Turismo y viajes: 326,6. Exportamos tres veces lo que importamos.' },
        { c: ['· Otros servicios no turísticos', '**80,4**', '91,6', '114,7', '131,9', '**144,1**'], n: 'Y la novedad: los servicios no turísticos, consultoría, ingeniería, TIC, pasaron de déficit, 80, a un gran superávit, 144.' },
        { c: ['**Total bienes y servicios**', '**90,6**', '83,9', '96,2', '109,9', '**113,2**'], n: 'En conjunto, España pasó de déficit, 90,6 en 2000, a superávit, 113,2 en 2024.' }
      ] },
      { k: 'key', term: 'Lectura de la tasa de cobertura', def: 'Las ventajas comparativas están donde está la especialización.', items: [
        { t: 'Ventajas: **turismo** (×3), **agricultura**, manufacturas **media-baja** y **media-alta** (automóvil)', n: 'La lectura. Las ventajas comparativas se concentran en el turismo, la agricultura y las manufacturas de intensidad media-baja, y media-alta gracias al automóvil.' },
        { t: 'Fuerte déficit en **alta tecnología** (57)', n: 'En alta tecnología hay un fuerte déficit.' },
        { t: 'Novedad: **servicios no turísticos** 80 → 144', n: 'Y la novedad son los servicios no turísticos, que pasan de déficit a gran superávit.' }
      ] },
      { k: 'calc', h: 'Ejercicio extra 5: saldo, cobertura y CAE', given: 'X = 430 · M = 400 · PIB = 1.500', items: [
        { d: 'Saldo', t: '430 − 400 = **+30** (superávit)', n: 'Ejercicio extra 5. Exportaciones 430, importaciones 400 y PIB 1.500. Calcula el saldo, la tasa de cobertura y el coeficiente de apertura. Saldo: 430 menos 400, más 30: superávit.' },
        { d: 'Tasa de cobertura', t: '430 / 400 × 100 = **107,5 %**', n: 'Tasa de cobertura: 430 entre 400, por cien: 107,5 por ciento. Mayor que 100, cuadra con el superávit.' },
        { d: 'CAE', t: '(430 + 400) / 1.500 × 100 = **55,3 %**', n: 'Coeficiente de apertura externa: exportaciones más importaciones, 830, entre el PIB, 1.500, por cien: 55,3 por ciento.' }
      ] }
    ] },
    { title: '3. Eficiencia productiva comparada', scenes: [
      { k: 'table', h: 'Productividad del trabajo 2024 (UEM = 100)', cols: ['', 'España', 'Alemania', 'Francia', 'Italia'], items: [
        { c: ['Agricultura', '**138,0**', '146,0', '116,3', '95,9'], n: 'Por último, la eficiencia productiva comparada. Productividad del trabajo en 2024, con la UEM igual a 100. Agricultura: España, 138; el único sector por encima de la media.' },
        { c: ['Industria', '96,2', '112,2', '109,8', '78,2'], n: 'Industria: 96,2.' },
        { c: ['Construcción', '94,4', '128,8', '93,9', '93,8'], n: 'Construcción: 94,4.' },
        { c: ['**Servicios**', '**90,3**', '110,9', '107,5', '95,0'], n: 'Servicios: 90,3, el peor.' },
        { c: ['**Total economía**', '**91,3**', '115,0', '105,9', '91,4'], n: 'Y el total: 91,3. España es un 9 por ciento menos productiva que la media de la UEM.' }
      ] },
      { k: 'bars', h: 'España por sectores (UEM = 100)', max: 140, items: [
        { l: 'Agricultura', v: 138, lab: '138,0' },
        { l: 'Industria', v: 96.2, lab: '96,2' },
        { l: 'Construcción', v: 94.4, lab: '94,4' },
        { l: 'Servicios', v: 90.3, lab: '90,3', hi: true, n: 'Visto en barras. El peor sector son los servicios, que además son el 76 por ciento de la economía: por eso arrastran a la baja la productividad total.' },
        { l: 'Total', v: 91.3, lab: '91,3' }
      ] },
      { k: 'list', h: '¿Por qué es baja la productividad de los servicios? (cae casi todos los años)', num: true, items: [
        { t: 'Especialización en actividades intensivas en mano de obra **no cualificada**', d: 'Comercio minorista, hostelería, turismo; poco peso de los servicios intensivos en conocimiento (a empresas, TIC, finanzas)', n: '¿Por qué la productividad de los servicios en España es baja en términos comparativos? Uno, la principal: la especialización en actividades intensivas en mano de obra no cualificada, comercio minorista, hostelería y turismo, y el escaso peso de los servicios intensivos en conocimiento: servicios a empresas, TIC y finanzas.' },
        { t: '**Reducido tamaño** de las empresas', d: 'Muchas microempresas, que invierten menos en tecnología, formación e innovación', n: 'Dos: el reducido tamaño de las empresas. Muchas microempresas, que invierten menos en tecnología, formación e innovación.' },
        { t: 'Escasa inversión en **TIC e I+D**', d: '', n: 'Tres: la escasa inversión en TIC e I más D.' },
        { t: 'La **temporalidad**', d: 'Poca formación del trabajador', n: 'Cuatro: la temporalidad, que implica poca formación del trabajador.' },
        { t: 'Menor **competencia** en algunos servicios regulados', d: '', n: 'Y cinco: menor competencia en algunos servicios regulados.' }
      ] },
      { k: 'idea', label: 'Conecta con la Lección 1', text: 'Esta es la razón por la que, **desde 1986**, el crecimiento se apoya en el **empleo** y no en la **productividad**.', src: 'Tus apuntes · 5.3',
        n: 'Y conecta con la lección 1: esta es la razón por la que, desde 1986, el crecimiento se apoya en el empleo y no en la productividad. Todo el temario cierra el círculo.' }
    ] },
    { title: '4. Para el examen: formulario y series sin nombre', scenes: [
      { k: 'table', h: 'Formulario (1/2): demanda y sector exterior', cols: ['Concepto', 'Fórmula'], items: [
        { c: ['PIB por el lado de la demanda', 'PIB = Cpriv + Cpúb + FBK + X − M'], n: 'El formulario completo de la asignatura. PIB por el lado de la demanda: consumo privado más consumo público más formación bruta de capital más exportaciones menos importaciones.' },
        { c: ['Demanda interna', 'DI = Cpriv + Cpúb + FBK'], n: 'Demanda interna: consumo privado, público y formación bruta de capital.' },
        { c: ['Demanda externa neta', 'DE = X − M'], n: 'Demanda externa neta: exportaciones menos importaciones.' },
        { c: ['Coeficiente de apertura externa', 'CAE = (X + M) / PIB × 100'], n: 'Coeficiente de apertura: exportaciones más importaciones, entre el PIB, por cien.' },
        { c: ['Tasa de cobertura', '(X / M) × 100 (> 100 = superávit)'], n: 'Tasa de cobertura: exportaciones entre importaciones, por cien.' },
        { c: ['Aportación de la DI', 'crecimiento de la DI × (DI / PIB inicial)'], n: 'Aportación de la demanda interna al crecimiento: su crecimiento por su peso en el PIB inicial.' },
        { c: ['Aportación de la DE', 'crecimiento del PIB − aportación de la DI'], n: 'Y aportación de la demanda externa: crecimiento del PIB menos la aportación de la demanda interna.' }
      ] },
      { k: 'table', h: 'Formulario (2/2): crecimiento, trabajo y banca', cols: ['Concepto', 'Fórmula'], items: [
        { c: ['Tasa anual acumulativa', 'r = [(Yn / Y0)^(1/n) − 1] × 100; n = años transcurridos (2013→2019: n = 6)'], n: 'Tasa de variación anual acumulativa: Y final entre Y inicial, elevado a uno entre n, menos uno, por cien; n son los años transcurridos: de 2013 a 2019, n es 6.' },
        { c: ['Descomposición del PIBpc', 'Y/N = (L/N) × (Y/L) → g(PIBpc) ≈ g(empleo pc) + g(productividad)'], n: 'Descomposición del PIB per cápita: empleo per cápita por productividad; en tasas, se suman.' },
        { c: ['Tasa de empleo (atajo)', 'tasa de actividad × (1 − tasa de paro)'], n: 'El atajo de la tasa de empleo: actividad por uno menos el paro.' },
        { c: ['Ratio de eficiencia bancaria', 'gastos de explotación / margen bruto × 100 (más bajo = más eficiente)'], n: 'Y la ratio de eficiencia bancaria: gastos de explotación entre margen bruto; cuanto más baja, más eficiente.' }
      ], foot: '**Crecimientos reales** → precios **constantes** · **pesos, saldos y CAE** de un año → precios **corrientes**',
        outro: 'Y recuerda: para crecimientos reales, precios constantes; para pesos, saldos y coeficiente de apertura de un año, precios corrientes.' },
      { k: 'table', h: 'Firmas de las series que suelen dar sin nombre', cols: ['Serie', 'Qué la delata'], items: [
        { c: ['Saldo de la cuenta corriente (% PIB)', 'Mínimo de casi **−10 % en 2007**; superávit desde **2012-13**'], n: 'En el examen suelen darte un gráfico sin nombre. Estas son las firmas que delatan cada serie. Saldo de la cuenta corriente: mínimo de casi menos 10 en 2007 y superávit desde 2012-2013.' },
        { c: ['Saldo de las AAPP (% PIB)', 'Superávit ~+2 % en **2005-07**; mínimo ~−11 % en **2009** (−10 % en 2012 por el rescate); **−10 % en 2020**'], n: 'Saldo de las administraciones públicas: superávit de un 2 por ciento en 2005-2007, mínimo de menos 11 en 2009, menos 10 en 2012 por el rescate bancario, y menos 10 en 2020.' },
        { c: ['Deuda pública (% PIB)', '~35 % en 2007, ~100 % en 2014, ~120 % en 2020, ~101 % en 2025'], n: 'Deuda pública: 35 en 2007, 100 en 2014, 120 en 2020 y 101 en 2025.' },
        { c: ['Tasa de paro', 'Picos ~24 % en 1994 y ~26 % en 2013; ~10 % en 2025'], n: 'Tasa de paro: picos del 24 en 1994 y del 26 en 2013; un 10 en 2025.' },
        { c: ['IPC', 'Negativo en 2014-16 y 2020; pico en **2022**'], n: 'IPC: negativo en 2014-2016 y en 2020, pico en 2022.' },
        { c: ['Morosidad bancaria', 'Picos ~9 % en 1994 y ~13,6 % en 2013; ~4,5 % en 2020'], n: 'Morosidad bancaria: picos del 9 en 1994 y del 13,6 en 2013; 4,5 en 2020.' },
        { c: ['PTF', 'Sube hasta inicios de los 90 y luego plana'], n: 'Y la PTF: sube hasta inicios de los 90 y luego plana.' }
      ] },
      { k: 'exam', h: 'Examen resuelto: «La serie A (1985-2019) recoge el saldo presupuestario.»', items: [
        { t: '**FALSO.** Es el **saldo de la balanza por cuenta corriente**', n: 'Úsalo con este ejemplo de examen final resuelto. La serie A, de 1985 a 2019, recoge el saldo presupuestario. Falso: es el saldo de la balanza por cuenta corriente.' },
        { t: 'Déficit creciente hasta casi **−10 % en 2007** (boom financiado con deuda exterior) y **superávit desde 2012-13** (devaluación interna, turismo, petróleo barato)', n: 'Déficit creciente hasta casi el menos 10 por ciento del PIB en 2007, un boom financiado con deuda exterior, y superávit desde 2012-2013 gracias a la devaluación interna, el turismo y el petróleo barato.' },
        { t: 'El saldo presupuestario tuvo **superávit en 2005-07** y su peor dato en **2009-12**: justo al revés', n: 'El saldo presupuestario tuvo superávit en 2005-2007 y su peor dato en 2009-2012: justo al revés.' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      Q('«La agricultura ha perdido mucho peso en el VAB a precios constantes.»', '**F.** Apenas (3,2 % → 2,5 %); lo pierde en empleo y a precios corrientes porque sus precios crecen menos.', { rv: true }),
      Q('«El peso de los servicios ha crecido más en el VAB real que en el empleo.»', '**F.** Al revés: son intensivos en trabajo y su productividad crece poco, así que el empleo crece más que la producción real.', { rv: true }),
      Q('«España está sobreespecializada en manufacturas de alta tecnología.»', '**F.** Infraespecializada (0,8 % del VAB frente a 1,6 % en la UE) y con una tasa de cobertura de solo el 57 %.', { rv: true }),
      Q('«La baja productividad española se explica sobre todo por la industria.»', '**F.** El sector peor situado son los servicios (90,3 frente a 100 de la UEM), que pesan el 76 % del VAB: especialización en actividades intensivas en mano de obra poco cualificada y empresas pequeñas.', { rv: true }),
      Q('Un gráfico sin nombre tiene un mínimo de casi −10 % del PIB en 2007 y superávit desde 2012-13. ¿Qué serie es?', 'El **saldo de la cuenta corriente** (no el saldo presupuestario, que tuvo superávit en 2005-07).', { rv: true }),
      { k: 'recap', core: 'Lección 5', items: [
        { t: 'Terciarización (78 % empleo) y desindustrialización', n: 'Recapitulamos la lección. Terciarización, con el 78 por ciento del empleo en servicios, y desindustrialización.' },
        { t: 'Más caída a precios corrientes que constantes → precios relativos que crecen menos (agricultura)', n: 'El truco: si un sector cae más a precios corrientes que constantes, sus precios crecen menos. Es el caso de la agricultura.' },
        { t: 'Servicios: intensivos en trabajo → productividad 0,6 % y Baumol', n: 'Los servicios son intensivos en trabajo: productividad del 0,6 anual y enfermedad de costes de Baumol.' },
        { t: 'Infra en alta y media-alta tecnología; sobre en baja, comercio y hostelería', n: 'Infraespecializados en alta y media-alta tecnología, sobreespecializados en baja tecnología, comercio y hostelería.' },
        { t: 'Cobertura: turismo 327, alta tecnología 57; total 113,2', n: 'Tasa de cobertura: turismo 327, alta tecnología 57 y un total de 113,2.' },
        { t: 'Productividad 91,3 (UEM = 100); servicios 90,3 → crecimiento basado en empleo', n: 'Y productividad del 91,3, arrastrada por los servicios: por eso desde 1986 crecemos con empleo. Con esto has terminado Entorn Econòmic Espanyol. Repasa en el apartado de repaso las preguntas marcadas y mucha suerte el 18 de enero.' }
      ] }
    ] }
  ]
});
}
