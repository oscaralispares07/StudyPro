{
const { Q, M } = A.LX;
A.lesson('macro', 5, {
  short: 'Macro y género',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Macroeconomía · Tema 5', h: 'Macroeconomía y género', sub: 'Lo que el PIB, la EPA y el IS-PM no ven', meta: 'Trabajo ≠ empleo · flujo circular ampliado · EUT y cuentas satélite · políticas no neutrales · presupuestos con perspectiva de género',
        intro: 'Quinta clase: macroeconomía y género. Es un tema más conceptual, pero cae en el examen y combina muy bien con el IS-PM.' },
      { k: 'idea', label: 'La idea central', text: 'Los indicadores y los modelos macro **no son neutrales al género**: miden solo lo que pasa por el mercado y dejan fuera el **trabajo doméstico y de cuidados no remunerado**, que hacen sobre todo mujeres.', src: 'De tus apuntes, Tema 5',
        intro: 'La idea central: los indicadores y los modelos macro no son neutrales al género. Miden solo lo que pasa por el mercado y dejan fuera el trabajo doméstico y de cuidados no remunerado, que hacen sobre todo mujeres. Y las políticas diseñadas con esos indicadores pueden reducir o reforzar las desigualdades.' },
      { k: 'idea', label: '¿Quién hacía la cena a Adam Smith?', text: 'Smith: la comida llega a la mesa gracias al interés propio del carnicero, el cervecero y el panadero. **Katrine Marçal**: para que ellos trabajaran, sus madres, esposas o hermanas cocinaban, limpiaban y cuidaban. La economía de mercado **se sostiene sobre un trabajo que no se ve**.',
        intro: 'La pregunta de partida. Adam Smith decía que la comida llega a la mesa gracias al interés propio del carnicero, el cervecero y el panadero. Katrine Marçal responde que se olvidó de algo: para que ellos pudieran trabajar, sus madres, esposas o hermanas cocinaban, limpiaban y cuidaban cada día. La economía de mercado se sostiene sobre un trabajo que no se ve.' }
    ] },
    { title: '1. Trabajo no es empleo', scenes: [
      { k: 'key', term: 'Trabajo ≠ empleo', def: 'Para la economía convencional, trabajo = empleo remunerado. Pero cuidar a un familiar, cocinar o criar **es trabajo aunque no se cobre**.',
        intro: 'Para la economía convencional, trabajo es igual a empleo remunerado. Pero cuidar a un familiar, cocinar o criar es trabajo aunque no se cobre. Es la pregunta de Nancy Folbre: ¿la remuneración define si algo es trabajo?',
        items: [{ t: 'Pregunta de **Nancy Folbre**: ¿la remuneración define si algo es trabajo?', n: 'Retén el nombre: Nancy Folbre.' }] },
      { k: 'compare', h: 'Qué ve el PIB', cols: ['Entra en el PIB', 'Fuera del PIB'], items: [
        { l: 'Cuidados', c: ['Contratas a una cuidadora (servicio remunerado)', 'Te cuida tu hija sin cobrar'], n: 'El PIB mide el valor de lo que se produce para el mercado. La misma actividad cuenta o no según cómo se organice. Si contratas a una cuidadora, entra en el PIB. Si te cuida tu hija sin cobrar, queda fuera, aunque la necesidad cubierta sea la misma.' },
        { l: 'Paella', c: ['En un restaurante: cuenta', 'En casa: solo cuentan los ingredientes'], n: 'Una paella en un restaurante cuenta entera. La misma paella en casa: solo cuentan los ingredientes.' }
      ], foot: 'Otras críticas al PIB: suma igual armamento que educación o cuidados; no mide la distribución ni los costes ambientales.', outro: 'Otras críticas al PIB: suma igual armamento que educación o cuidados, y no mide la distribución ni los costes ambientales. Crecer no garantiza que mejoren todos.' },
      { k: 'cards', h: 'Qué ve la EPA', cols: 2, items: [
        { t: 'Inactividad ≠ ausencia de trabajo', d: 'Quien cuida 6 horas al día a un familiar sin buscar empleo es **inactiva**.', c: 'hi', n: 'La EPA clasifica según la relación con el mercado laboral. Quien cuida seis horas al día a un familiar sin buscar empleo es inactiva. Pero inactividad laboral no es ausencia de trabajo.' },
        { t: 'Ejemplo de tus apuntes', d: 'Una mujer que cuida 12 h al día a su madre de 88 años y a su hijo parado de 30 es «inactiva»; el hijo, «activo».', n: 'El ejemplo de tus apuntes: una mujer que cuida doce horas al día a su madre de 88 años y a su hijo parado de 30 es inactiva; el hijo, activo.' }
      ] },
      { k: 'bars', h: 'Inactivos que dan los cuidados como motivo (Catalunya, 2024, Idescat)', max: 40, items: [
        { l: 'Mujeres', v: 35.8, lab: '35,8 %', hi: true, n: 'Un dato de Catalunya en 2024, del Idescat. De las personas inactivas, dan las responsabilidades de cuidados como motivo el 35,8 por ciento de las mujeres.' },
        { l: 'Hombres', v: 9.8, lab: '9,8 %', n: 'Frente al 9,8 por ciento de los hombres.' }
      ] },
      M('Una persona cuida 8 horas al día a su madre y no busca empleo. Para la EPA es…', ['Ocupada', 'Parada', 'Inactiva', 'Activa'], 2, 'Pregunta 9 del test: **inactiva**. Pero inactividad no es ausencia de trabajo.')
    ] },
    { title: '2. El flujo circular ampliado', scenes: [
      { k: 'cycle', h: 'El circuito ampliado del trabajo (Cristina Carrasco)', items: [
        { t: 'Familias', d: 'ofrecen trabajo', n: 'El flujo circular clásico solo tiene familias y empresas intercambiando trabajo, bienes y dinero. Las familias ofrecen trabajo.' },
        { t: 'Empresas', d: 'pagan salarios y venden bienes', n: 'Las empresas pagan salarios y venden bienes. Como si comprar comida bastara para que las personas estén alimentadas, sanas y listas para trabajar.' },
        { t: 'Esfera doméstica y de cuidados', d: 'alimentar, criar, limpiar, cuidar, apoyo emocional', n: 'Cristina Carrasco añade la esfera doméstica y de cuidados: alimentar, criar, limpiar, cuidar, transmitir valores, dar apoyo emocional.' },
        { t: 'Fuerza de trabajo', d: 'producida y reproducida en casa', n: 'Ese trabajo produce y reproduce la fuerza de trabajo que luego usa el mercado.' }
      ] },
      { k: 'list', h: 'Tres ideas clave', num: true, items: [
        { t: 'Trabajo ≠ ocupación', n: 'Tres ideas clave. Una: trabajo no es ocupación.' },
        { t: 'La esfera mercantil y la doméstica son **interdependientes**', n: 'Dos: la esfera mercantil y la doméstica son interdependientes.' },
        { t: 'El trabajo de cuidados es **económicamente relevante**', d: 'Que no esté en el PIB no es un error de cálculo: es una **delimitación estadística** que condiciona lo que vemos.', n: 'Tres: el trabajo de cuidados es económicamente relevante. No es residual, hace posible la actividad económica. Que no esté en el PIB no es un error de cálculo: es una delimitación estadística que condiciona lo que vemos.' }
      ] },
      { k: 'cards', h: 'División sexual del trabajo', cols: 2, items: [
        { t: 'Qué es', d: 'La socialización asigna los cuidados a las mujeres.', n: 'La división sexual del trabajo: la socialización asigna los cuidados a las mujeres.' },
        { t: 'Consecuencias', d: 'Más carga total de trabajo, peor acceso al empleo, segregación sectorial, brechas salariales y de pensiones. Igualdad formal ≠ igualdad real.', c: 'err', n: 'Consecuencias: más carga total de trabajo, peor acceso al empleo, segregación sectorial y brechas salariales y de pensiones. La igualdad formal no es igualdad real en la vida cotidiana.' }
      ] }
    ] },
    { title: '3. Hacer visible el trabajo no remunerado', scenes: [
      { k: 'table', h: 'Los dos instrumentos', cols: ['Instrumento', 'Qué mide', 'Unidad', 'Complementa a'], items: [
        { c: ['Encuestas de usos del tiempo (**EUT**)', 'Horas de trabajo remunerado y no remunerado, y su reparto entre mujeres y hombres', '**Tiempo**', 'La EPA'], n: 'Dos instrumentos para hacerlo visible. Las encuestas de usos del tiempo miden las horas dedicadas a trabajo remunerado y no remunerado, y su reparto entre mujeres y hombres. Su unidad es el tiempo y complementan a la EPA.' },
        { c: ['**Cuentas satélite** de la producción doméstica', 'Valor monetario estimado de la producción del hogar', '**Euros**', 'El PIB'], n: 'Las cuentas satélite de la producción doméstica estiman el valor monetario de lo que se produce en el hogar. Su unidad son los euros, y complementan al PIB.' }
      ], foot: 'No se suman al PIB oficial: son **estimaciones complementarias**.', outro: 'Ojo: no se suman al PIB oficial. Son estimaciones complementarias.' },
      { k: 'stats', h: 'Datos de clase: Euskadi, 2023', cols: 3, items: [
        { v: '3 h 06', l: 'Mujeres: hogar y cuidados al día', n: 'Datos de clase de Euskadi en 2023. Las mujeres dedican 3 horas y 6 minutos al día al hogar y los cuidados.' },
        { v: '2 h 22', l: 'Hombres', s: '44 min menos', n: 'Los hombres, 2 horas y 22 minutos: 44 minutos menos.' },
        { v: '26.856 M€', l: 'Producción doméstica no remunerada', n: 'El valor de la producción doméstica no remunerada se estima en 26.856 millones de euros.' },
        { v: '28,8 %', l: 'del PIB', n: 'Es el 28,8 por ciento del PIB.' },
        { v: '63,5 %', l: 'lo aportan mujeres', n: 'Y el 63,5 por ciento lo aportan mujeres.' },
        { v: '30-40 %', l: 'del PIB (Durán, 2013)', n: 'Otros estudios lo sitúan entre el 30 y el 40 por ciento del PIB, según Durán, 2013.' }
      ] },
      M('Las encuestas de usos del tiempo y las cuentas satélite miden, respectivamente…', ['Euros y horas', 'Horas y euros', 'Empleo y paro', 'Las dos, el PIB'], 1, 'Las **EUT** miden **tiempo** (complementan la EPA); las **cuentas satélite**, **valor monetario** (complementan el PIB).')
    ] },
    { title: '4. ¿Son neutrales las políticas?', scenes: [
      { k: 'flow', h: 'De lo que medimos sale lo que decidimos', items: [
        { t: 'Indicadores', n: 'De lo que medimos sale lo que decidimos: indicadores.' },
        { t: 'Diagnóstico', n: 'Diagnóstico.' },
        { t: 'Políticas', n: 'Políticas.' },
        { t: 'Evaluación', n: 'Y evaluación. Si no medimos todo el trabajo, dejamos efectos fuera de las decisiones.' }
      ], foot: 'El IS-PM no ve: el reparto desigual de los cuidados, la segregación laboral por sectores ni las desigualdades de salarios, renta y patrimonio.', outro: 'El modelo IS-PM no ve el reparto desigual de los cuidados, la segregación por sectores ni las desigualdades de salarios, renta y patrimonio. Y la relación es bidireccional: las desigualdades condicionan la economía, y las políticas pueden reducirlas o reforzarlas.' },
      { k: 'cards', h: 'Fiscal contractiva: recorte en sanidad o dependencia', cols: 2, items: [
        { t: 'Lo que dice el IS-PM', d: '↓G → ↓DA → IS ← → ↓Y, ↓empleo.', c: 'def', n: 'Primer caso: una política fiscal contractiva, un recorte en sanidad o dependencia. El IS-PM dice: baja G, baja la demanda, la IS va a la izquierda, bajan la renta y el empleo.' },
        { t: 'Empleo', d: 'Se destruye en sectores muy **feminizados** (sanidad, educación, servicios sociales).', n: 'Lo que el modelo no ve. El empleo se destruye en sectores muy feminizados: sanidad, educación, servicios sociales.' },
        { t: 'Cuidados', d: 'Las necesidades **persisten**: pasan a los hogares, sin cobrar, sobre todo a mujeres.', n: 'Las necesidades de cuidados persisten: pasan a los hogares, sin cobrar, sobre todo a las mujeres.' },
        { t: 'Tiempo', d: 'Más trabajo no remunerado y posible salida del mercado laboral. Impacto **doble**.', c: 'err', n: 'Y el tiempo: más carga de trabajo no remunerado y posible salida del mercado laboral. El modelo presupone una oferta ilimitada de trabajo no remunerado. Para las mujeres el impacto es doble: más pérdida de empleo y más trabajo gratuito.' }
      ] },
      { k: 'compare', h: 'Fiscal expansiva: ¿da igual en qué se gaste?', cols: ['A · Infraestructuras físicas', 'B · Infraestructuras sociales'], items: [
        { l: 'Ejemplo', c: ['Carreteras, construcción', 'Dependencia, escuelas infantiles'], n: 'Segundo caso: el mismo aumento de G, en dos opciones. A, infraestructuras físicas como carreteras. B, infraestructuras sociales como dependencia o escuelas infantiles.' },
        { l: 'IS-PM', c: ['IS →, ↑Y', 'IS →, ↑Y'], n: 'Para el IS-PM son iguales: IS a la derecha y sube la renta.' },
        { l: 'Empleo', c: ['Sobre todo **masculino**', 'Sobre todo **femenino**'], n: 'Pero las carreteras crean empleo sobre todo masculino, y las infraestructuras sociales, sobre todo femenino.' },
        { l: 'Cuidados', c: ['No cambia su reparto', '**Reduce la carga** en los hogares y facilita que las mujeres trabajen fuera'], n: 'Y las sociales reducen la carga de cuidados en los hogares y facilitan que las mujeres trabajen fuera de casa. Es la pregunta H3: efectos sectoriales y distributivos distintos aunque el agregado sea parecido.' }
      ], foot: 'Países pobres (Seguino): las infraestructuras físicas (agua, energía, transporte) también ahorran tiempo a mujeres y niñas. Tanzania (Fontana y Natali, 2008): ingresos potenciales de las mujeres **+17,7 %** frente a +1,6 % de los hombres.', outro: 'Un matiz: en países pobres, Seguino muestra que las infraestructuras físicas, como agua, energía o transporte, también ahorran tiempo de trabajo no remunerado a mujeres y niñas. En una simulación para Tanzania, de Fontana y Natali en 2008, el potencial de ingresos de las mujeres subía un 17,7 por ciento, frente al 1,6 de los hombres.' },
      { k: 'compare', h: 'Monetaria: una subida de tipos, dos hogares', cols: ['Hogar A', 'Hogar B'], items: [
        { l: 'Situación', c: ['Hipoteca variable y responsabilidades de cuidados', 'Sin deudas y con ahorros remunerados'], n: 'Tercer caso: una subida de tipos. En el IS-PM, sube i, caen consumo e inversión, la demanda, la renta y el empleo. Pero no afecta a todos igual. Hogar A: hipoteca variable y responsabilidades de cuidados. Hogar B: sin deudas y con ahorros remunerados.' },
        { l: 'Efecto', c: ['↑cuota, ↓renta disponible', 'Puede **ganar** con la subida'], n: 'Al hogar A le sube la cuota y le baja la renta disponible. El hogar B puede ganar con la subida.' }
      ], foot: 'Depende de la riqueza y el endeudamiento de cada familia y de qué sectores se contraen. La evidencia **no da un resultado único**.', outro: 'El efecto final depende de la riqueza y el endeudamiento de cada familia y de qué sectores se contraen más. La evidencia empírica no da un resultado único. Y la prioridad de los bancos centrales por la inflación también tiene efectos desiguales.' },
      { k: 'compare', h: 'Políticas reproductoras frente a transformadoras', cols: ['Reproductoras', 'Transformadoras'], items: [
        { l: 'Ejemplos', c: ['«Conciliación»: prestaciones por cuidar en casa, reducciones de jornada, permisos de maternidad más largos que los de paternidad', 'Cambiar los roles que sostienen la desigualdad'], n: 'Las políticas de conciliación, como prestaciones por cuidar en casa, reducciones de jornada o permisos de maternidad más largos que los de paternidad, pueden facilitar los cuidados pero mantener el reparto desigual. Las transformadoras buscan cambiar los roles que sostienen la desigualdad.' },
        { l: 'Efecto', c: ['Las usan sobre todo mujeres: menos carrera, menos cotización, más brecha', 'Reducen la desigualdad de fondo'], n: 'Las reproductoras las usan sobre todo mujeres: menos carrera, menos cotización, más brecha salarial y de pensiones.' }
      ] },
      { k: 'key', term: 'Presupuestos con perspectiva de género', def: 'Introducen el género en la planificación, diseño y evaluación de ingresos y gastos públicos. Pregunta clave: **¿quién se beneficia, quién paga y qué efectos no se miden?**',
        intro: 'El nuevo instrumento: los presupuestos con perspectiva de género.',
        items: [{ t: '**No** son presupuestos para mujeres: son presupuestos para avanzar en la **igualdad**', n: 'Ojo, trampa de examen: no son presupuestos para mujeres, sino presupuestos para avanzar en la igualdad.' }] },
      { k: 'cards', h: 'Lo que dice Seguino (2019)', cols: 2, items: [
        { t: 'Brechas y crecimiento', d: 'Las brechas en educación, salud, cuidados, empleo y salarios afectan al crecimiento: por la **oferta** (productividad) y por la **demanda** (gasto, inversión, exportaciones).', n: 'Seguino, 2019: las brechas de género en educación, salud, cuidados, empleo y salarios afectan al crecimiento, por la oferta, vía productividad, y por la demanda, vía gasto, inversión y exportaciones.' },
        { t: 'Tres dimensiones', d: 'Capacidades (educación, salud), medios de vida (salarios, empleo, crédito) y capacidad de decidir.', n: 'Distingue tres dimensiones de la desigualdad: capacidades, medios de vida y capacidad de decidir.' },
        { t: 'Formar no basta', d: 'Formar más a las mujeres no basta si no hay empleos de calidad. Invertir en educación reduce a medio plazo la segregación y las brechas.', n: 'Formar más a las mujeres no basta si no hay empleos de calidad; invertir en educación reduce a medio plazo la segregación ocupacional y las brechas salariales.' }
      ] }
    ] },
    { title: '5. Ejercicios H', scenes: [
      { k: 'calc', h: 'H1: la hija sustituye a la cuidadora pagada', given: ['Una hija deja su empleo y presta las mismas horas de cuidado que la cuidadora pagada'], items: [
        { d: 'PIB', t: '**Baja**: desaparece un servicio remunerado', n: 'Ejercicio H1. Una familia sustituye a una cuidadora pagada por una hija que deja su empleo y presta las mismas horas de cuidado. El PIB baja, porque desaparece un servicio remunerado.' },
        { d: 'EPA', t: 'La hija pasa de ocupada a **inactiva** (si no busca empleo)', n: 'En la EPA, la hija pasa de ocupada a inactiva, si no busca empleo.' },
        { d: 'Trabajo total', t: '**No cambia**: las horas se mantienen, pero se vuelven invisibles', n: 'Y el trabajo total no cambia: las horas de cuidado se mantienen, pero se vuelven invisibles para las estadísticas.' }
      ], res: 'Cambia cómo se organiza y se mide, **no la necesidad**', outro: 'Lo que cambia no es la necesidad, sino cómo se organiza y se mide.' },
      { k: 'calc', h: 'H2: recorte del 15 % en dependencia', items: [
        { d: 'a) IS-PM', t: '↓G → ↓DA → IS ← → ↓Y, ↓empleo; el SP mejora', n: 'H2: el gobierno recorta un 15 por ciento el gasto en dependencia para reducir el déficit. Según el IS-PM: baja G, baja la demanda, IS a la izquierda, bajan renta y empleo, y el saldo mejora.' },
        { d: 'b) Lo que no ve', t: 'Los cuidados **persisten** y pasan a los hogares, sobre todo a mujeres; se destruye empleo feminizado', n: 'Lo que el modelo no ve: las necesidades de cuidados persisten y se trasladan a los hogares, sobre todo a mujeres: más trabajo no remunerado, posible salida del mercado laboral, menos ingresos y cotizaciones. Y se destruye empleo en un sector muy feminizado.' },
        { d: 'Para el análisis completo', t: 'EUT, cuentas satélite y presupuestos con perspectiva de género', n: 'Para el análisis completo hacen falta las encuestas de usos del tiempo, las cuentas satélite y los presupuestos con perspectiva de género.' }
      ] }
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      { k: 'exam', items: [
        { t: 'Trabajo ≠ empleo; qué ve el PIB y qué ve la EPA (ejemplos de la cuidadora y la paella).', n: 'Para el examen: trabajo no es empleo, y qué ven el PIB y la EPA.' },
        { t: 'Flujo circular ampliado (Carrasco) y las tres ideas clave.', n: 'El flujo circular ampliado de Carrasco.' },
        { t: 'EUT (tiempo, complementa la EPA) frente a cuentas satélite (euros, complementan el PIB).', n: 'Las encuestas de usos del tiempo y las cuentas satélite.' },
        { t: 'Políticas fiscal y monetaria: lo que dice el IS-PM + lo que **no ve**.', n: 'Cada política con lo que dice el modelo y lo que no ve.' },
        { t: 'Presupuestos con perspectiva de género: **no** son para mujeres.', n: 'Y los presupuestos con perspectiva de género.' }
      ] },
      { k: 'errors', items: [
        { bad: 'Si no está en el PIB, no es trabajo.', good: 'Es una **delimitación estadística**, no ausencia de trabajo.', n: 'Errores habituales: pensar que lo que no está en el PIB no es trabajo.' },
        { bad: 'Las cuentas satélite se suman al PIB.', good: 'Son **estimaciones complementarias**.', n: 'Pensar que las cuentas satélite se suman al PIB.' },
        { bad: 'Presupuestos de género = presupuestos para mujeres.', good: 'Presupuestos para avanzar en la **igualdad**.', n: 'Y confundir los presupuestos con perspectiva de género con presupuestos para mujeres.' }
      ] },
      Q('Compara dos expansiones fiscales del mismo importe: carreteras o escuelas infantiles públicas.', 'En el IS-PM las dos llevan la IS a la derecha y suben Y. Pero las carreteras crean sobre todo empleo masculino; las escuelas infantiles, empleo femenino, y **reducen la carga de cuidados**. Efectos sectoriales y distributivos distintos con efecto agregado parecido (H3).', { rv: true }),
      { k: 'recap', core: 'Macro y género', items: [
        { t: 'Los indicadores no son neutrales', n: 'Recapitulamos. Los indicadores y los modelos no son neutrales al género.' },
        { t: 'Trabajo ≠ empleo · inactividad ≠ no trabajar', n: 'Trabajo no es empleo, e inactividad no es no trabajar.' },
        { t: 'Los cuidados sostienen la fuerza de trabajo', n: 'Los cuidados sostienen la fuerza de trabajo.' },
        { t: 'EUT + cuentas satélite lo hacen visible', n: 'Las encuestas de usos del tiempo y las cuentas satélite lo hacen visible.' },
        { t: 'Mismo efecto agregado ≠ mismos efectos distributivos', n: 'Y un mismo efecto agregado puede esconder efectos sectoriales y distributivos muy distintos. Los modelos agregados son necesarios pero no suficientes. En la última clase, la economía abierta.' }
      ] }
    ] }
  ]
});
}
