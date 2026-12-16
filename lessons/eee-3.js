{
const { Q, M } = A.LX;
const curve = (f, a, b, k = 60) => Array.from({ length: k + 1 }, (_, i) => { const x = a + (b - a) * i / k; return [x, f(x)]; });
A.lesson('eee', 3, {
  short: 'Mercado de trabajo',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Entorn Econòmic Espanyol · Lección 3', h: 'El mercado de trabajo en España', sub: 'El mercat de treball', meta: 'Las tasas y sus denominadores · España vs UE · marco institucional · paro cíclico y estructural · reformas de 2012 y 2021 · Práctica 2',
        intro: 'Tercera clase: el mercado de trabajo, el mercat de treball. Aquí están los cálculos que más caen: las tasas del mercado de trabajo. Vamos despacio con ellos.' },
      { k: 'idea', label: 'En una frase', text: 'Tasa de actividad como la europea, pero **menos empleo**, mucha **temporalidad** y mucho **paro**; la temporalidad hace **volátil** el paro cíclico y el marco institucional hace **alto** el paro estructural.', src: 'Tus apuntes · L3',
        n: 'En una frase: el mercado de trabajo español tiene una tasa de actividad como la europea, pero menos empleo, mucha temporalidad y mucho paro. La temporalidad hace que el paro cíclico sea muy volátil, y el marco institucional, con negociación sectorial, despido caro y políticas activas pobres, hace que el paro estructural sea alto.' }
    ] },
    { title: '1. Las tasas (¡ojo al denominador!)', scenes: [
      { k: 'table', h: 'Las seis tasas (× 100)', cols: ['Tasa', 'Fórmula', 'Ojo'], items: [
        { c: ['**Actividad**', 'activos / población potencialmente activa (16+)', 'Activos = ocupados + parados'], n: 'Las seis tasas, todas por cien. Tasa de actividad: activos entre población potencialmente activa, la de 16 años o más. Los activos son ocupados más parados.' },
        { c: ['**Ocupación** (empleo)', 'ocupados / población potencialmente activa', 'No es 100 − tasa de paro'], n: 'Tasa de ocupación o de empleo: ocupados entre población potencialmente activa. Ojo: no es cien menos la tasa de paro.' },
        { c: ['**Asalarización**', 'asalariados / ocupados', ''], n: 'Tasa de asalarización: asalariados entre ocupados.' },
        { c: ['**Temporalidad**', 'temporales / **asalariados**', 'No sobre ocupados'], n: 'Tasa de temporalidad: temporales entre asalariados. No sobre ocupados.' },
        { c: ['**Paro**', 'parados / **activos**', 'No sobre la población total'], n: 'Tasa de paro: parados entre activos, no sobre la población total.' },
        { c: ['**% paro de larga duración**', 'parados ≥ 1 año / total de parados', ''], n: 'Y porcentaje de paro de larga duración: parados de un año o más, entre el total de parados.' }
      ] },
      { k: 'formula', h: 'El atajo del examen', f: ['tasa de empleo', '=', 'tasa de actividad', '×', '(1 − tasa de paro)'], items: [
        { p: [0, 2, 4], t: 'Ocupados/PPA = (activos/PPA) × (ocupados/activos)', d: 'y ocupados/activos = 1 − parados/activos', n: 'La relación más útil: tasa de empleo igual a tasa de actividad por uno menos la tasa de paro. Sale de que los ocupados sobre la población son los activos sobre la población, por los ocupados sobre los activos, y esto último es uno menos la tasa de paro.' }
      ] },
      { k: 'calc', h: 'Examen tipo: calcula la tasa de empleo', given: 'Edad de trabajar 39.654 (miles) · actividad 58,5 % · paro 14,8 %', items: [
        { d: 'Activos', t: '39.654 × 0,585 = **23.197,6**', n: 'Una pregunta de examen final real. Personas en edad de trabajar, 39.654 miles; tasa de actividad, 58,5; tasa de paro, 14,8. Calcula la tasa de empleo. Activos: 39.654 por 0,585, 23.197,6.' },
        { d: 'Parados', t: '23.197,6 × 0,148 = **3.433,2**', n: 'Parados: los activos por 0,148, 3.433,2.' },
        { d: 'Ocupados', t: '23.197,6 − 3.433,2 = **19.764,3**', n: 'Ocupados: activos menos parados, 19.764,3.' },
        { d: 'Tasa de empleo', t: '19.764,3 / 39.654 = **49,8 %**', n: 'Tasa de empleo: ocupados entre la población en edad de trabajar, 49,8 por ciento.' }
      ], res: 'Atajo: 58,5 × 0,852 = **49,8 %**', outro: 'Con el atajo, en una línea: 58,5 por 0,852, 49,8.' },
      { k: 'calc', h: 'Ejercicio extra 3: todas las tasas', given: 'Población 16+: 40.000 · ocupados 21.000 · parados 2.700 · asalariados 17.500 · temporales 2.800 (miles)', items: [
        { d: 'Activos', t: '21.000 + 2.700 = **23.700**', n: 'El ejercicio extra 3. Población de 16 o más, 40.000; ocupados 21.000; parados 2.700; asalariados 17.500; temporales 2.800. Primero los activos: 23.700.' },
        { d: 'Actividad · Ocupación', t: '23.700/40.000 = **59,25 %** · 21.000/40.000 = **52,5 %**', n: 'Actividad: 23.700 entre 40.000, 59,25. Ocupación: 21.000 entre 40.000, 52,5.' },
        { d: 'Paro', t: '2.700/23.700 = **11,4 %**', n: 'Paro: 2.700 entre los activos, 11,4.' },
        { d: 'Asalarización · Temporalidad', t: '17.500/21.000 = **83,3 %** · 2.800/17.500 = **16,0 %**', n: 'Asalarización: 17.500 entre ocupados, 83,3. Temporalidad: 2.800 entre asalariados, 16.' }
      ] }
    ] },
    { title: '2. Rasgos y comparación con Europa', scenes: [
      { k: 'list', h: 'Rasgos básicos', items: [
        { t: 'La **tasa de actividad** ha subido mucho desde 1985', d: 'incorporación de la **mujer** y flujos **migratorios** (1994-2007 y desde 2022)', n: 'Rasgos básicos. La tasa de actividad ha subido mucho desde 1985, por la incorporación de la mujer y los flujos migratorios, en la expansión de 1994 a 2007 y de nuevo desde 2022.' },
        { t: 'Creación y destrucción de empleo muy **procíclicas** desde 1985', d: 'en crisis el empleo cae más que el PIB; en expansión crece casi tanto como él', n: 'Ritmos muy altos de creación y destrucción de empleo, marcadamente procíclicos desde 1985: en crisis el empleo cae más que el PIB y en expansión crece casi tanto como él.' },
        { t: 'Paro **muy desigual**', d: 'IV T 2025: 9,93 % en España; < 8 % en el norte; > 13 % en Andalucía, Extremadura y Canarias. Y por colectivos: mujeres, jóvenes, sin estudios', n: 'Y un paro muy desigualmente repartido. En el cuarto trimestre de 2025, 9,93 en España: por debajo del 8 en el norte y por encima del 13 en Andalucía, Extremadura y Canarias. Y por colectivos: mujeres, jóvenes y personas sin estudios.' }
      ] },
      { k: 'table', h: '¿Resultados diferentes a Europa? (2025)', cols: ['Indicador', 'España vs UE-27', 'Lectura'], items: [
        { c: ['Actividad', '~75 % vs ~75,5 %', '**Similar**'], n: 'La comparación con Europa en 2025. Tasa de actividad: 75 frente a 75,5. Similar.' },
        { c: ['Empleo', '~67 % vs ~71 %', '**Inferior**: en expansión España crea mucho empleo, pero en recesión es de los que más destruye'], n: 'Tasa de empleo: 67 frente a 71. Inferior. Y no es que no se cree empleo: en expansión España es de los que más crea; es que en recesión es de los que más destruye.' },
        { c: ['Temporalidad', '~15,5 % vs ~12,5 %', '**Superior** (antes de la reforma de 2021, ~25 %)'], n: 'Temporalidad: 15,5 frente a 12,5. Superior, aunque mucho menor que antes de la reforma de 2021, cuando rondaba el 25.' },
        { c: ['Tiempo parcial', '~13,5 % vs ~17,5 %', '**Inferior**, y en buena parte **involuntario**'], n: 'Tiempo parcial: 13,5 frente a 17,5. Inferior, y en buena parte involuntario: la empresa solo ofrece parcial.' },
        { c: ['Paro', '~10,5 % vs ~6 %', '**La más alta de la UE**'], n: 'Paro: 10,5 frente a 6. La tasa más alta de la UE.' },
        { c: ['Paro juvenil (15-24)', '~25 % vs ~15 %', 'De los más altos'], n: 'Y paro juvenil: 25 frente a 15, de los más altos.' }
      ] }
    ] },
    { title: '3. El marco institucional', scenes: [
      { k: 'graph', h: 'a) Negociación salarial: la curva de Calmfors-Driffill', ax: { x: [0, 10], y: [0, 10], xl: 'centralización →', yl: 'paro', xt: [[1.5, 'empresa'], [5, 'sector'], [8.5, 'nacional']] },
        items: [
          { g: [{ ln: curve(x => 2 + 6 * Math.exp(-((x - 5) ** 2) / 6), 0.5, 9.5), c: 'tc', w: 3, lab: 'U invertida', at: [6.8, 6.6], dx: 8 }], t: '**U invertida**: el paro es más alto en el modelo **intermedio**.', n: 'Las diferencias de empleo y paro entre países se explican por instituciones distintas. La primera: el modelo de negociación salarial, con la curva de Calmfors-Driffill. Tiene forma de U invertida: el paro es más alto en el modelo intermedio.' },
          { g: [{ pt: [1.5, 2.78], c: 'green', lab: 'EE. UU., R. Unido, Irlanda', dx: -10, dy: -14 }], t: '**Descentralizado**: cada empresa negocia → salarios ligados a su productividad. Eficiente.', n: 'Descentralizado: cada empresa negocia con sus trabajadores según cómo le va. Estados Unidos, Reino Unido, Irlanda, con cobertura baja. Es eficiente: los salarios se ligan a la productividad de cada empresa.' },
          { g: [{ pt: [5, 8], c: 'red', lab: 'España, Francia, Italia, Portugal', dx: -60, dy: -14 }], t: '**Intermedio (sectorial)**: el menos eficiente. Los sindicatos tienen poder pero no internalizan el paro.', n: 'Intermedio, sectorial: cada sector fija las subidas salariales, sin mirar a la empresa concreta ni a la economía entera. España, Francia, Italia y Portugal, con cobertura del 80 al 100 por cien. El menos eficiente: los sindicatos tienen poder pero no internalizan el efecto sobre el paro.' },
          { g: [{ pt: [8.5, 2.78], c: 'green', lab: 'Nórdicos, Austria, Bélgica…', dx: -120, dy: -14 }], t: '**Centralizado o muy coordinado**: pactan pensando en el país → internalizan el empleo. Eficiente.', n: 'Y centralizado o muy coordinado: sindicatos y patronal pactan a nivel nacional teniendo en cuenta la economía del país. Nórdicos, Austria, Países Bajos, Bélgica. Eficiente: internalizan el efecto sobre el empleo.' }
        ] },
      { k: 'cards', h: 'b), c), d): las otras tres instituciones', cols: 3, items: [
        { t: 'b) Costes de despido', d: 'Altos → se despide menos, **pero también se contrata menos** y cuesta reducir el paro; más poder de los **insiders**. España (~17 semanas, 2019), de las más caras (tras Portugal, Bélgica y Alemania)', n: 'Las otras tres instituciones. b: costes de despido. Si son altos se despide menos, pero también se contrata menos y cuesta reducir el paro. Además aumentan el poder de negociación de los insiders, los indefinidos. España, con unas 17 semanas de indemnización en 2019, está entre los más caros, solo por detrás de Portugal, Bélgica y Alemania.' },
        { t: 'c) Prestaciones por desempleo', d: 'Necesarias, pero si son muy generosas o largas reducen la **intensidad de búsqueda** y elevan el **salario de reserva**. España: sustitución ~55 %, máx. 24 meses (media-alta)', n: 'c: prestaciones por desempleo. Necesarias para buscar empleo bien, pero si son muy generosas o largas reducen la intensidad de búsqueda y elevan el salario de reserva, el mínimo por el que aceptas un trabajo. España: tasa de sustitución del 55 por ciento y duración máxima de 24 meses, en la zona media-alta.' },
        { t: 'd) Políticas activas', d: 'Formación, orientación, subvenciones a la contratación: combaten el paro de larga duración, el **desánimo** y la **obsolescencia**', n: 'Y d: políticas activas, como formación, orientación y subvenciones a la contratación. Combaten los efectos del paro de larga duración, el desánimo y la obsolescencia de las cualificaciones.' }
      ] },
      { k: 'list', h: '¿Cómo era el marco español?', items: [
        { t: 'Negociación', d: 'Colectiva **sectorial**, alta cobertura; hasta 2012 poco **descuelgue** (que una empresa en crisis no aplique el convenio)', n: '¿Cómo era el marco español? Negociación colectiva sectorial, con alta cobertura; y hasta 2012 se aplicaba poco la cláusula de descuelgue, que permite a una empresa en crisis no aplicar el convenio.' },
        { t: 'Despido', d: 'Caro: hasta 2012, improcedente = **45 días por año** (máx. 42 mensualidades). Despedir a un temporal, barato: **dualidad**', n: 'Despido caro: hasta 2012, el improcedente costaba 45 días por año trabajado, con un máximo de 42 mensualidades. Mientras, despedir a un temporal era barato: dualidad.' },
        { t: 'Prestaciones', d: 'Generosas hasta 1992; desde la reforma de 1992, media-alta OCDE', n: 'Prestaciones: generosas hasta 1992; desde entonces, en la media-alta de la OCDE.' },
        { t: 'Políticas activas', d: 'Gasto **insuficiente y mal orientado** (mucha subvención genérica, poca formación y orientación eficaz)', n: 'Y políticas activas: gasto insuficiente y mal orientado, con demasiada subvención genérica y poca formación y orientación eficaz.' }
      ] }
    ] },
    { title: '4. Paro cíclico y estructural', scenes: [
      { k: 'table', h: 'Tres tipos de paro', cols: ['Tipo', 'Qué es'], items: [
        { c: ['**Friccional**', 'Tiempo para encontrar empleo al entrar o cambiar de trabajo (rotación)'], n: 'Tres tipos de paro. Friccional: el tiempo que se tarda en encontrar empleo al entrar al mercado o cambiar de trabajo.' },
        { c: ['**Cíclico**', 'Lo causan las oscilaciones de la **demanda agregada**'], n: 'Cíclico: lo causan las oscilaciones de la demanda agregada; sube en las crisis y baja en las expansiones.' },
        { c: ['**Estructural** (de equilibrio)', 'El que queda aunque la economía vaya bien: **rigideces** del marco regulador e institucional'], n: 'Y estructural, o de equilibrio: el que queda aunque la economía vaya bien. Refleja las rigideces del mercado de trabajo debidas al marco regulador e institucional.' }
      ], outro: 'Desde mediados de los 70 el paro español es persistente y muy superior a la media europea: la UE-15 en torno al 7 a 10 por ciento, y España llegó al 24 en 1994 y al 26 en 2013.' },
      { k: 'flow', h: '¿Por qué es tan volátil el paro cíclico? La temporalidad', items: [
        { s: 'Causa', t: 'Temporalidad enorme', d: 'del ~15 % (1987) a > 30 % (1995-2006)', n: '¿Por qué es tan volátil el paro cíclico? Desde 1985 el empleo es muy sensible al ciclo por la enorme temporalidad: del 15 por ciento en 1987 a más del 30 entre 1995 y 2006.' },
        { s: 'Por qué', t: 'Estructura productiva + despido barato', d: 'turismo, hostelería, construcción (estacionales); despedir a un temporal es **mucho más barato**', n: 'La temporalidad es alta por la estructura productiva, con turismo, hostelería y construcción, muy estacionales, y porque despedir a un temporal es mucho más barato que a un indefinido.' },
        { s: 'Efecto', t: 'Ajuste en masa', d: 'crisis: se despide a los temporales en masa; expansión: se contrata en masa', n: 'Resultado: en las crisis se despide a los temporales en masa, y en las expansiones se contrata en masa.' }
      ] },
      { k: 'table', h: '¿Por qué es tan elevado el paro estructural? Rigidez salarial', cols: ['Factores', 'Efecto'], items: [
        { c: ['Negociación intermedia · despido caro · descuelgue difícil · ultraactividad indefinida', '(1) ↑ poder de los **insiders** (fijos que negocian sin pensar en los parados)'], n: '¿Por qué es tan elevado el paro estructural? La temporalidad genera inequidad, frena la productividad y provoca rotación. Y el marco institucional genera rigidez salarial, los salarios no se ajustan cuando hay paro, por tres vías. Una: negociación intermedia, despido caro, descuelgue difícil y ultraactividad indefinida de los convenios aumentan el poder de los insiders, los que ya tienen empleo fijo y negocian sin pensar en los parados.' },
        { c: ['Economía sumergida · red familiar · desánimo · prestaciones', '(2) ↓ **intensidad de búsqueda**'], n: 'Dos: economía sumergida, red de apoyo familiar, efecto desánimo y prestaciones reducen la intensidad de búsqueda.' },
        { c: ['Obsolescencia · desajuste de cualificaciones (skill mismatch) · poca movilidad (vivienda en propiedad)', '(3) ↓ **capacidad de ocupar** las vacantes'], n: 'Tres: obsolescencia, desajuste de cualificaciones, el skill mismatch, y poca movilidad geográfica por la vivienda en propiedad reducen la capacidad de ocupar las vacantes.' }
      ], foot: '(1) + (2) + (3) → rigidez salarial → paro estructural alto',
        outro: 'Uno más dos más tres: rigidez salarial y paro estructural alto. La prueba: entre 2008 y 2013, en plena crisis, los costes laborales reales por empleado crecieron más en España que en la UE.' },
      { k: 'timeline', h: '¿Por qué no es estable el paro estructural?', items: [
        { y: '1992-2007 ↓', t: 'Shocks de oferta positivos + reformas parciales', d: 'Tipos más bajos, inmigración (moderación salarial), moderación sindical por el euro; menos poder de los insiders, más intensidad de búsqueda', n: 'Además de las instituciones, el paro estructural depende de los shocks y las reformas. De 1992 a 2007 baja: shocks de oferta positivos, como tipos de interés más bajos, inmigración que modera salarios, y moderación sindical por el euro y la inflación baja. Y reformas parciales que reducen algo el poder de los insiders y aumentan la intensidad de búsqueda.' },
        { y: '2008-2013 ↑', t: 'Desajustes de la crisis', d: '① paro de larga duración → desánimo y obsolescencia; ② parados sin estudios; ③ parados de la construcción → desajuste de cualificaciones. Y la mitad del aumento 2008-11: **falta de flexibilidad salarial**', n: 'De 2008 a 2013 sube. No por cambios institucionales, que intentaban reducirlo, sino por desajustes que genera la crisis. Uno: más paro de larga duración, con desánimo y obsolescencia. Dos: más parados sin estudios. Tres: más paro en la construcción. Ambos, desajuste de cualificaciones. Y la mitad del aumento del paro de 2008 a 2011 se explica por la falta de flexibilidad salarial: los salarios pactados no bajaron hasta 2012.' },
        { y: 'Desde 2013 ↓', t: 'Reforma laboral de 2012 + recuperación', n: 'Y desde 2013 baja, gracias a la reforma laboral de 2012 y a la recuperación.' }
      ] }
    ] },
    { title: '5. Las reformas de 2012 y 2021', scenes: [
      { k: 'table', h: 'Reforma laboral de 2012: tres flexibilidades', cols: ['1. Salarial', '2. Interna', '3. Externa'], items: [
        { c: ['**Prioridad del convenio de empresa** sobre el sectorial', 'Distribuir irregularmente el **10 % de la jornada**', 'Improcedente: **33 días por año** (máx. 24 mensualidades)'], n: 'La reforma laboral de 2012 introdujo tres tipos de flexibilidad. Salarial: prioridad del convenio de empresa sobre el sectorial. Interna: la empresa puede distribuir irregularmente el 10 por ciento de la jornada anual. Externa: el despido improcedente baja a 33 días por año, con un máximo de 24 mensualidades.' },
        { c: ['Facilita el **descuelgue** (incluso permanente)', 'Reducción de jornada y suspensión más fáciles', 'ERE **sin autorización administrativa**'], n: 'Además, facilita el descuelgue, incluso permanente; facilita la reducción de jornada y la suspensión temporal; y el ERE ya no necesita autorización administrativa.' },
        { c: ['**Ultraactividad** limitada a 1 año', 'Más movilidad funcional y geográfica', 'Causa económica: caída de ingresos 3 trimestres seguidos'], n: 'Y la ultraactividad de los convenios se limita a un año; más movilidad funcional y geográfica; y la causa económica objetiva es la caída de ingresos tres trimestres seguidos.' }
      ] },
      { k: 'list', h: '¿Qué efectos tuvo la reforma de 2012?', num: true, items: [
        { t: 'Salarios', d: 'más moderación y flexibilidad; responden más al paro (devaluación interna)', n: 'Sus efectos. Uno, salarios: más moderación y flexibilidad; responden más al paro. Es la devaluación interna.' },
        { t: 'Despido', d: 'más barato y fácil; también se ajusta por salario y jornada en vez de despedir', n: 'Dos, despido: más barato y más fácil, aunque también facilitó ajustar por salario y jornada en vez de despedir.' },
        { t: 'Contratación', d: 'se crea empleo antes y con más intensidad', n: 'Tres, contratación: se crea empleo antes y con más intensidad en la recuperación.' },
        { t: 'Umbral para crear empleo', d: '**baja**: de ~2 % de crecimiento a algo más del 1 %', n: 'Cuatro: el umbral de crecimiento para crear empleo baja. Antes hacía falta crecer un 2 por ciento; tras la reforma basta con algo más del 1.' },
        { t: 'Temporalidad', d: '**no se redujo**: el empleo de 2014-19 siguió siendo mayoritariamente temporal', n: 'Y cinco: la temporalidad no se redujo. El empleo creado en 2014-19 siguió siendo mayoritariamente temporal.' }
      ] },
      { k: 'idea', label: 'Covid y mercado de trabajo', text: 'Impacto «aparente» **reducido** (empleo −4,4 % con PIB −10,9 %; paro al 15,5 %) gracias a los **ERTE** y al aumento de la **inactividad**. Después, mucho empleo pero el paro baja poco (inmigración). En 2021 el empleo creado fue sobre todo temporal: la UE exigió reformar como **condición para los fondos NGEU**.',
        n: 'La Covid. El impacto aparente fue reducido: el empleo cayó un 4,4 con el PIB a menos 10,9, y el paro solo subió al 15,5. Gracias a los ERTE, que mantuvieron a los trabajadores hibernados, y al aumento de la población inactiva: quien no podía buscar trabajo no contaba como parado. Después se crea mucho empleo, pero el paro baja poco por la inmigración. En 2021 el grueso del empleo creado fue temporal; por eso la UE exigió reformar el marco laboral como condición para recibir los fondos NGEU.' },
      { k: 'table', h: 'La reforma laboral de 2021 (RDL 32/2021)', cols: ['Ámbito', 'Medidas'], items: [
        { c: ['**Contratación (la clave)**', 'Se **restringe el temporal**: desaparece el de **obra y servicio**; temporal solo por **circunstancias de la producción** y **sustitución** (y formación). El **fijo discontinuo** cubre lo estacional. Penalización de contratos < 30 días'], n: 'La reforma de 2021, el Real Decreto Ley 32 de 2021. La clave es la contratación: se restringe el contrato temporal. Se elimina el contrato por obra y servicio; el temporal solo para circunstancias de la producción, imprevistos o picos, y para sustitución, además de formación. El fijo discontinuo pasa a cubrir los trabajos estacionales. Más control del fraude y penalización de contratos de menos de 30 días.' },
        { c: ['Flexibilidad interna', 'Nuevos **ERTE** y el **mecanismo RED** (reducción o suspensión por crisis cíclica o sectorial)'], n: 'Flexibilidad interna, menos importante: nuevos tipos de ERTE y el mecanismo RED.' },
        { c: ['Negociación colectiva', 'Vuelve la **prioridad del convenio sectorial** en salarios (se mantiene el descuelgue); subcontratas con el convenio de su actividad; **ultraactividad indefinida**'], n: 'Y negociación colectiva: se restablece la prioridad del convenio sectorial en salarios, pero se mantiene el descuelgue; a las subcontratas se les aplica el convenio de su actividad; y se recupera la ultraactividad indefinida.' }
      ], outro: 'La conclusión: en vez de incentivar el contrato indefinido, con un contrato único o la mochila austriaca, se optó por restringir el temporal. ¿Resultado? La temporalidad se ha desplomado, de un 25 a un 15,5 por ciento, cerca de la media europea. Con un matiz: parte se ha convertido en fijos discontinuos y la rotación de los indefinidos ha aumentado.' }
    ] },
    { title: '6. Práctica 2 resuelta', scenes: [
      { k: 'table', h: 'Datos (miles)', cols: ['', 'Año 1', 'Año 6'], items: [
        { c: ['Temporales', '4.906,5', '3.255,5'] }, { c: ['Tasa de actividad', '60,08 %', '60,02 %'] }, { c: ['Tasa de ocupación', '53,32 %', '44,36 %'] },
        { c: ['Asalarización', '82,37 %', '82,09 %'] }, { c: ['Temporalidad', '29,10 %', '23,14 %'] },
        { c: ['Parados ≥ 1 año', '556,6', '3.534,2'], n: 'La Práctica 2. Te dan, para dos años, temporales, tasa de actividad, de ocupación, de asalarización, de temporalidad y parados de larga duración. Piden la tasa de paro y el porcentaje de paro de larga duración. El truco: desenrollar de atrás hacia delante.' }
      ] },
      { k: 'calc', h: '1) Desenrollar de atrás hacia delante', items: [
        { d: '1. Asalariados = temporales / temporalidad', t: '4.906,5 / 0,2910 = **16.860,8** · 3.255,5 / 0,2314 = **14.068,7**', n: 'Paso uno: como la temporalidad es temporales entre asalariados, los asalariados son temporales entre temporalidad. 16.860,8 en el año 1 y 14.068,7 en el 6.' },
        { d: '2. Ocupados = asalariados / asalarización', t: '**20.469,6** · **17.138,2**', n: 'Paso dos: ocupados, asalariados entre asalarización. 20.469,6 y 17.138,2.' },
        { d: '3. Población potencialmente activa = ocupados / ocupación', t: '**38.390,1** · **38.634,4**', n: 'Paso tres: población potencialmente activa, ocupados entre tasa de ocupación. 38.390,1 y 38.634,4.' },
        { d: '4. Activos = PPA × actividad', t: '**23.064,8** · **23.188,4**', n: 'Paso cuatro: activos, población por tasa de actividad. 23.064,8 y 23.188,4.' },
        { d: '5. Parados = activos − ocupados', t: '**2.595,2** · **6.050,2**', n: 'Paso cinco: parados, activos menos ocupados. 2.595,2 y 6.050,2.' },
        { d: '6. Tasa de paro', t: '**11,25 %** · **26,09 %**', n: 'Seis: tasa de paro, parados entre activos. 11,25 y 26,09 por ciento.' },
        { d: '7. % paro de larga duración', t: '556,6 / 2.595,2 = **21,4 %** · 3.534,2 / 6.050,2 = **58,4 %**', n: 'Y siete: paro de larga duración entre parados. 21,4 y 58,4 por ciento.' }
      ] },
      { k: 'cards', h: '2-5) Interpretación', cols: 2, items: [
        { t: '2) ¿Qué periodo es? **2008-2013**', d: 'Destrucción masiva de empleo, cae la temporalidad (se despide primero a los temporales), explota el paro y el de larga duración. No es 1994-99 (el paro bajaba) ni 1999-2004 (se creaba empleo)', c: 'hi', n: 'Dos: qué periodo es. 2008-2013. No es 1994-99, cuando el paro bajaba desde niveles muy altos, ni 1999-2004, cuando se creaba empleo con intensidad. Los datos muestran destrucción masiva de empleo, caída de la temporalidad porque se despide primero a los temporales, y explosión del paro y del paro de larga duración: la Gran Recesión.' },
        { t: '3-5a) Dispersión paro vs larga duración', d: 'Pendiente **positiva**: con más paro hay muchos candidatos por vacante, baja la probabilidad de encontrar empleo y se alarga la búsqueda', n: 'Tres a cinco a: en un gráfico de dispersión con datos de la OCDE de 2013, tasa de paro en horizontal y paro de larga duración en vertical, la tendencia tiene pendiente positiva. Al subir el paro hay muchos candidatos para cada vacante: baja la probabilidad de encontrar empleo y se alarga la búsqueda.' },
        { t: '5b) Paro parecido, larga duración distinta', d: 'Por las **instituciones**: Finlandia (políticas activas potentes), Bélgica (prestaciones indefinidas), Francia e Italia (despido caro), Suecia (activas eficientes)', n: 'Cinco b: países con paro parecido tienen paro de larga duración muy distinto por sus instituciones. Finlandia tiene políticas activas potentes y Bélgica prestaciones indefinidas; Francia e Italia, despido caro, y Suecia, políticas activas eficientes.' },
        { t: '5c) España', d: 'Con Grecia, paro y larga duración más altos; pero **algo por debajo de la tendencia** por la **alta temporalidad**: se rota entre empleo temporal y paro, episodios más cortos', n: 'Y cinco c: España, con Grecia, tiene el paro y el paro de larga duración más altos. Pero está algo por debajo de la línea de tendencia, por la alta temporalidad: los trabajadores rotan entre empleo temporal y paro, así que los episodios de paro son más cortos.' }
      ] }
    ] },
    { title: 'Repaso', scenes: [
      Q('«La tasa de temporalidad se calcula sobre el total de ocupados.»', '**F.** Sobre los asalariados.', { rv: true }),
      Q('«La reforma de 2021 incentivó el contrato indefinido mediante la mochila austriaca.»', '**F.** Optó por restringir el contrato temporal (eliminó el de obra y servicio).', { rv: true }),
      Q('«El impacto de la Covid sobre el paro fue reducido gracias a los ERTE.»', '**V.** Los ERTE «hibernaron» el empleo y además aumentó la inactividad, así que el paro solo subió al 15,5 %.', { rv: true }),
      Q('«El paro estructural subió en 2008-13 por los cambios institucionales.»', '**F.** Subió por los desajustes de la crisis (larga duración, sin estudios, construcción) y la rigidez salarial; las reformas intentaban reducirlo.', { rv: true }),
      M('Negociación sectorial:', ['Liga los salarios a la productividad de cada empresa', 'Es el modelo más eficiente según Calmfors-Driffill', 'Internaliza el efecto sobre el paro', 'Limita la flexibilidad salarial al establecer que el convenio sectorial prevalece sobre el de empresa'], 3, '**d)**.', { nq: 'Del test de la actividad evaluable, sobre la negociación sectorial.' }),
      M('En España…', ['Despedir temporales es caro', 'La temporalidad subió en 2008-13', 'Los salarios son muy sensibles al paro', 'El paro estructural ha sido siempre superior al cíclico'], 3, '**d)**. Despedir temporales es barato; la temporalidad bajó en 2008-13 (se despidió primero a los temporales); los salarios son poco sensibles al paro.'),
      { k: 'recap', core: 'Lección 3', items: [
        { t: 'Paro / activos; temporalidad / asalariados; empleo = actividad × (1 − paro)', n: 'Recapitulamos. Los denominadores: paro sobre activos, temporalidad sobre asalariados, y el atajo de la tasa de empleo.' },
        { t: 'Actividad como la UE; menos empleo; más temporalidad y paro', n: 'Actividad como la europea, menos empleo, más temporalidad y paro.' },
        { t: 'Calmfors-Driffill: lo sectorial es lo peor', n: 'Calmfors-Driffill: la negociación sectorial es la peor.' },
        { t: 'Cíclico volátil (temporalidad); estructural alto (rigidez salarial)', n: 'Paro cíclico volátil por la temporalidad; estructural alto por la rigidez salarial.' },
        { t: '2012: flexibilidad, temporalidad igual · 2021: restringe el temporal → 15,5 %', n: 'Y dos reformas: 2012 dio flexibilidad sin bajar la temporalidad; 2021 restringió el temporal y la bajó al 15,5. En la próxima clase, el sistema financiero.' }
      ] }
    ] }
  ]
});
}
