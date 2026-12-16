{
const { Q, M } = A.LX;
A.lesson('sp', 1, {
  short: 'Papel del sector público',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Sector Público · Tema 1', h: 'Papel y dimensiones del sector público', sub: 'Qué es el Estado, por qué interviene, cómo lo analiza un economista y cómo se mide', meta: 'Estado · economía mixta · fallos del mercado y del Estado · modelos · positiva y normativa · 5 actividades · Práctica 1',
        intro: 'Primera clase de Economía del Sector Público. Empezamos por lo más básico: qué es el Estado, por qué interviene en la economía, cómo lo analiza un economista y cómo se mide su tamaño.' },
      { k: 'idea', label: 'La idea de toda la asignatura', text: 'Los mercados competitivos funcionan bien en condiciones ideales; el Estado interviene cuando esas condiciones **fallan** (fallos del mercado) o cuando el resultado es **demasiado desigual** (redistribución).', src: 'Tus apuntes · Cómo usar estos apuntes',
        n: 'Antes de nada, la frase que resume toda la asignatura: los mercados competitivos funcionan bien en condiciones ideales, y el Estado interviene cuando esas condiciones fallan, que son los fallos del mercado, o cuando el resultado es demasiado desigual, que es la redistribución. Todo lo que veremos cuelga de esta idea.' },
      { k: 'flow', h: 'El mapa de los 12 temas', items: [
        { s: 'Temas 1–3', t: 'Herramientas', d: 'Qué es el sector público; repaso de consumidor y productor', n: 'El mapa mental. Temas uno a tres: qué es el sector público y repaso de las herramientas, consumidor y productor.' },
        { s: 'Temas 4–5', t: '¿Cuándo es eficiente el mercado?', d: 'Pareto, teoremas del bienestar, excedentes, Edgeworth', n: 'Temas cuatro y cinco: cuándo el mercado es eficiente, con Pareto, los teoremas del bienestar, los excedentes y la caja de Edgeworth.' },
        { s: 'Temas 6–7', t: '¿Por qué interviene el Estado?', d: 'Fallos, redistribución, bienes preferentes; eficiencia vs equidad', n: 'Temas seis y siete: por qué interviene el Estado, y cómo se equilibra eficiencia y equidad.' },
        { s: 'Temas 8–12', t: 'Cada fallo a fondo', d: 'Competencia, monopolio natural, bienes públicos, externalidades, información', n: 'Y temas ocho a doce: cada fallo del mercado en detalle.' }
      ] },
      { k: 'table', h: 'El examen · 14 de enero · 90 minutos', cols: ['Sección', 'Preguntas', 'Puntos', 'Ojo'], items: [
        { c: ['Verdadero o falso', '10', '2', 'Los fallos no restan'], n: 'El examen es el 14 de enero, 90 minutos, a libro cerrado, con calculadora. Diez verdadero o falso que valen 2 puntos.' },
        { c: ['Opción múltiple', '10', '3', 'Los fallos no restan'], n: 'Diez de opción múltiple que valen 3 puntos. En ninguna de las dos los fallos restan, así que contesta siempre.' },
        { c: ['Preguntas abiertas y ejercicios', '3', '5', 'Créditos parciales'], n: 'Y tres preguntas abiertas o ejercicios que valen 5 puntos, con créditos parciales.' }
      ], foot: 'Truco de tus apuntes: la mitad de la nota son ejercicios; las prácticas son el modelo exacto.',
        outro: 'El truco: la mitad de la nota son ejercicios, y las prácticas son el modelo exacto de lo que caerá. Por eso en estas clases resolvemos todas las prácticas.' }
    ] },
    { title: '1. Qué es un Estado', scenes: [
      { k: 'key', term: 'Estado (democrático)', def: 'Sistema o grupo de personas que **gobierna una comunidad organizada**.',
        intro: 'Primera pregunta: qué es un Estado democrático. Un sistema o grupo de personas que gobierna una comunidad organizada. Tres rasgos lo definen.',
        items: [
          { t: 'Líderes **elegidos** directamente, o nombrados por alguien elegido', n: 'Uno: los líderes son elegidos directamente, o nombrados por alguien elegido.' },
          { t: '**Separación de poderes**: legislativo, ejecutivo y judicial', n: 'Dos: hay separación de poderes, legislativo, ejecutivo y judicial.' },
          { t: '**Derechos exclusivos de coacción**: impuestos, expropiación para uso público', n: 'Y tres, el más importante en economía: derechos exclusivos de coacción. Puede cobrarte impuestos o expropiar bienes para uso público. Tú no puedes obligar a tu vecino a pagarte; el Estado sí.' }
        ] },
      { k: 'timeline', h: 'Del debate a la economía mixta', items: [
        { y: 'Un extremo', t: 'Liberalismo extremo', d: 'Laissez faire', n: 'Con el tiempo, el debate osciló entre dos extremos. Por un lado el liberalismo extremo, el laissez faire.' },
        { y: 'El otro', t: 'Intervencionismo', d: 'Las ideas dominantes cambiaban según cómo iba la economía', n: 'Por otro, el intervencionismo. Las ideas dominantes cambiaban según cómo iba la economía.' },
        { y: 'Hoy', t: 'Economía mixta', d: 'Cierta convergencia: ninguno de los extremos lo resolvió solo', n: 'Al final hubo cierta convergencia, porque ninguno de los dos extremos resolvió solo los problemas. Hoy casi todos los países son economías mixtas.' }
      ] },
      { k: 'cards', h: 'Economía mixta', cols: 3, items: [
        { t: 'Sector privado', d: 'Hace muchas actividades', n: 'En una economía mixta, el sector privado hace muchas actividades,' },
        { t: 'Estado', d: 'Hace otras', n: 'el Estado hace otras,' },
        { t: 'Estado que modifica', d: 'Cambia la conducta privada con **normas, impuestos y subvenciones**', c: 'hi', n: 'y además el Estado modifica la conducta privada con normas, impuestos y subvenciones.' },
        { t: 'Planificadas hoy', d: 'Corea del Norte y Cuba', c: 'err', n: 'Las excepciones actuales, economías planificadas: Corea del Norte y Cuba.' },
        { t: 'Planificadas antes', d: 'China y la URSS en la Guerra Fría', c: 'err', n: 'En el pasado, China y la Unión Soviética durante la Guerra Fría.' }
      ] },
      { k: 'table', h: 'Pregunta de clase: ¿Estado o privado?', cols: ['Caso', 'Respuesta'], items: [
        { c: ['Empresa estatal cuyo director lo nombra la **mayoría de accionistas**', '**Privado**'], n: 'Una pregunta de clase. Una empresa estatal cuyo director lo nombra la mayoría de accionistas: privado.' },
        { c: ['La misma empresa, pero el director lo nombra el **presidente del país**', '**Estado**'], n: 'Si el director lo nombra el presidente del país: Estado.' },
        { c: ['Agencia reguladora autónoma con director nombrado por el **Ministro**', '**Estado**'], n: 'Y una agencia reguladora autónoma con director nombrado por el Ministro: Estado.' }
      ], foot: 'El criterio que se ve en los tres casos: quién nombra al que manda.',
        outro: 'Fíjate en el criterio que sale de los tres casos: lo que decide es quién nombra al que manda. Esta lectura del criterio es mía, como ayuda para casos nuevos.' }
    ] },
    { title: '2. Fallos del mercado y del Estado', scenes: [
      { k: 'compare', h: 'Dos tipos de fallo', cols: ['Fallo del mercado', 'Fallo del Estado'], items: [
        { l: 'Qué es', c: ['El mercado libre asigna de forma **ineficiente**', 'La intervención para corregir un fallo del mercado acaba en una asignación ineficiente o con **consecuencias no deseadas**'], n: 'Dos conceptos simétricos. Fallo del mercado: el mercado libre asigna bienes y servicios de forma ineficiente. Fallo del Estado: la intervención pensada para corregir un fallo del mercado acaba en una asignación ineficiente, o con consecuencias no deseadas.' },
        { l: 'Origen / ejemplo', c: ['Se descubrió viendo crisis, pobreza y desigualdad en épocas de laissez faire; "pedía" intervención', 'Plan de renovación urbana en Barcelona que **sube el precio del m²**'], n: 'El fallo del mercado se descubrió viendo crisis, pobreza y desigualdad en épocas de laissez faire, y eso pedía intervención. El ejemplo de clase de fallo del Estado: un plan de renovación urbana en Barcelona que acaba subiendo el precio del metro cuadrado.' }
      ] },
      { k: 'list', h: '¿Por qué puede fallar el Estado?', num: true, items: [
        { t: 'Información limitada', d: 'No sabe bien a quién dirigir la política', n: 'Cuatro razones por las que falla el Estado. Una: información limitada. No sabe bien a quién dirigir la política.' },
        { t: 'Control limitado de las respuestas privadas', d: 'La gente reacciona y crea distorsiones', n: 'Dos: control limitado de las respuestas privadas. La gente reacciona y crea distorsiones.' },
        { t: 'Control limitado de la burocracia', d: 'Los trámites se vuelven un freno', n: 'Tres: control limitado de la burocracia. Los trámites se vuelven un freno.' },
        { t: 'Limitaciones del proceso político', d: 'Lobbies que empujan políticas ineficaces; incentivos electorales que impiden pensar a largo plazo', n: 'Y cuatro: limitaciones del proceso político. Lobbies que empujan políticas ineficaces, e incentivos electorales que impiden pensar a largo plazo.' }
      ], outro: 'Pero ojo: la intervención no es inútil. Sigue sirviendo para paliar fallos del mercado. La solución es diseñar mejor las políticas.' },
      { k: 'idea', label: 'Truco para recordarlas', text: '**I-R-B-P**: Información, Respuestas privadas, Burocracia, Política.', x: true,
        n: 'Un truco mío para recordarlas: I, R, B, P. Información, respuestas privadas, burocracia y política.' }
    ] },
    { title: '3. Pensar como un economista del sector público', scenes: [
      { k: 'table', h: 'Las cuatro preguntas clásicas', cols: ['Pregunta', 'En el sector público'], items: [
        { c: ['¿Qué producir?', '¿Más bienes públicos o privados?'], n: 'Las cuatro preguntas clásicas de la economía, aplicadas al Estado. Qué producir: más bienes públicos o privados.' },
        { c: ['¿Cómo producir?', '¿Empresa privada o pública?'], n: 'Cómo producir: lo produce una empresa privada o una pública.' },
        { c: ['¿Para quién?', '¿Cuál es la población destinataria?'], n: 'Para quién: cuál es la población destinataria.' },
        { c: ['¿Cómo se decide?', '¿Cuál es el proceso de decisión **colectiva**?'], n: 'Y cómo se decide: cuál es el proceso de decisión colectiva. Esta última es mucho más importante en economía pública que en otras áreas, porque las decisiones públicas son colectivas: votaciones y procesos políticos. Es una pregunta de la Práctica 1.' }
      ] },
      { k: 'flow', h: 'Los 4 pasos del análisis · ejemplo: la Superilla de Barcelona', items: [
        { s: '1', t: 'Describir', d: 'Cortar el tráfico en manzanas', n: 'Y el análisis sigue cuatro pasos, con el ejemplo de la Superilla de Barcelona para reducir CO2. Uno, describir lo que hace el Estado: cortar el tráfico en manzanas.' },
        { s: '2', t: 'Analizar', d: 'Menos emisiones; tráfico desviado a calles vecinas', n: 'Dos, analizar sus consecuencias: menos emisiones, pero tráfico desviado a las calles vecinas.' },
        { s: '3', t: 'Evaluar', d: 'Comparar con peajes o zonas de bajas emisiones', n: 'Tres, evaluar las alternativas: compararla con peajes o con zonas de bajas emisiones.' },
        { s: '4', t: 'Interpretar', d: 'Presión de vecinos y comercios', n: 'Cuatro, interpretar las fuerzas políticas detrás: la presión de vecinos y comercios.' }
      ] }
    ] },
    { title: '4. Modelos económicos', scenes: [
      { k: 'key', term: 'Modelo económico', def: 'Descripción **simplificada (estilizada)** de la economía; normalmente un sistema de ecuaciones con un equilibrio. Predice cosas tipo "si x sube, y baja".',
        intro: 'Los economistas trabajan con modelos.',
        items: [
          { t: '**Endógenas**: las que el modelo **resuelve** (de elección o de equilibrio)', n: 'Variables endógenas: las que el modelo resuelve, de elección o de equilibrio.' },
          { t: '**Exógenas**: vienen **dadas desde fuera** y determinan las endógenas', n: 'Variables exógenas: vienen dadas desde fuera y determinan las endógenas.' },
          { t: '**Estática comparativa**: comparar el equilibrio antes y después de cambiar una exógena', n: 'Y la estática comparativa: comparar el equilibrio antes y después de cambiar una variable exógena.' }
        ], outro: 'La analogía de tus apuntes: en una receta, los ingredientes y el horno son exógenos; el pastel que sale es endógeno.' },
      { k: 'example', label: 'Ejemplo IS-LM de tus apuntes', given: 'Y = C + I + G · C = a₁Y · I = I₀ − a₂r · G = G₀ · dinero: M₀ + a₃Y − a₄r = M₁', items: [
        { t: 'Endógenas', d: '**Y, r, C, I, Mᴰ**', n: 'El ejemplo de tus apuntes, un IS-LM: Y igual a C más I más G, el consumo a uno por Y, la inversión I cero menos a dos por r, el gasto G cero, y el mercado de dinero. Las endógenas son Y, r, C, I y la demanda de dinero.' },
        { t: 'Exógenas', d: '**a₁, a₂, a₃, a₄, I₀, G₀, M₀, M₁**', n: 'Las exógenas: los parámetros a uno a a cuatro, I cero, G cero, M cero y M uno.' },
        { t: '¿Tiene solución?', d: 'Sí: **2 ecuaciones** (IS y LM) y **2 incógnitas** (Y, r)', n: 'Y tiene solución porque hay dos ecuaciones, IS y LM, y dos incógnitas, Y y r.' }
      ], res: 'Truco: lo que lleva subíndice 0 o es un parámetro "a" → exógena', x: true,
        outro: 'Un truco para identificarlas, mío: lo que lleva subíndice cero o es un parámetro a, viene de fuera, es exógeno.' }
    ] },
    { title: '5. Positiva frente a normativa', scenes: [
      { k: 'compare', h: 'Economía positiva y normativa', cols: ['Positiva', 'Normativa'], items: [
        { l: 'Qué hace', c: ['Describe **cómo es** y cómo cambiará la economía', 'Juzga **qué debería hacerse**: lleva juicios de valor'], n: 'Dos tipos de economía. La positiva describe cómo es y cómo cambiará la economía. La normativa juzga qué debería hacerse, y lleva juicios de valor.' },
        { l: 'Ejemplo', c: ['"Los impuestos sobre el consumo suben el precio y bajan la cantidad demandada"', '"Para minimizar la pérdida de bienestar, **deberíamos** gravar los bienes más inelásticos"'], n: 'Ejemplo positivo: los impuestos sobre el consumo suben el precio y bajan la cantidad demandada. Ejemplo normativo: para minimizar la pérdida de bienestar, deberíamos gravar los bienes más inelásticos.' },
        { l: 'Relación', c: ['Base', 'La normativa **usa** la positiva'], n: 'Y la normativa usa la positiva: antes de opinar sobre una política hay que saber qué efectos tiene.' }
      ] },
      { k: 'idea', label: 'Truco del test', text: 'Si lleva **"debería", "lo ideal", "es más importante"** → normativa. Si describe un hecho **comprobable** (aunque sea falso) → positiva.', src: 'Tus apuntes · Tema 1',
        n: 'El truco del test: si la frase lleva debería, lo ideal o es más importante, es normativa. Si describe un hecho comprobable, aunque sea falso, es positiva. Esa última parte es la trampa: una frase falsa puede ser positiva.' },
      M('¿Cuál de estas afirmaciones NO es normativa?', ['Se debería subir el salario mínimo', 'La escolarización integrada ha aumentado la alfabetización de las minorías', 'Lo ideal es reducir la desigualdad', 'Es más importante la sanidad que la defensa'], 1, 'Práctica 1: describe un **hecho comprobable**. Las demás llevan "debería", "lo ideal" o "es más importante".', { nq: 'Práctica 1, pregunta de opción múltiple. Cuál de estas afirmaciones no es normativa.' }),
      M('¿Cuál de estas afirmaciones es positiva?', ['Deberíamos ahorrar más', 'Un aumento de los ingresos provoca un aumento del ahorro', 'Es injusto que los ricos ahorren más', 'El Estado debería fomentar el ahorro'], 1, 'Práctica 1: **(B)** describe una relación causa-efecto comprobable.')
    ] },
    { title: '6. Las 5 actividades del Estado', scenes: [
      { k: 'table', h: 'Qué hace el Estado y cómo se mide', cols: ['Actividad', 'Qué es', 'Cómo se mide'], items: [
        { c: ['Marco jurídico', 'Leyes de propiedad, contratos, antimonopolio', '—'], n: 'Las cinco actividades del Estado. Uno, el marco jurídico: leyes de propiedad, de contratos, antimonopolio.' },
        { c: ['Producción de bienes y servicios', 'Electricidad, agua, correos…', '**Empleo** público'], n: 'Dos, producción de bienes y servicios: electricidad, agua, correos. Se mide con el empleo público.' },
        { c: ['Compra de bienes y servicios', 'Profesores, policía, defensa, carreteras', '**Gasto** público'], n: 'Tres, compra de bienes y servicios: profesores, policía, defensa, carreteras. Se mide con el gasto público.' },
        { c: ['Influencia en el sector privado', 'Subvenciones, impuestos, regulación', '—'], n: 'Cuatro, influencia en el sector privado: subvenciones, impuestos y regulación.' },
        { c: ['Redistribución de la renta', 'Transferencias: asistencia social y Seguridad Social', '—'], n: 'Y cinco, redistribución de la renta, con transferencias: asistencia social y Seguridad Social.' }
      ] },
      { k: 'cards', h: 'Conceptos que caen en el V/F', cols: 2, items: [
        { t: 'Privatización', d: 'De empresas **públicas a privadas**', c: 'def', n: 'Conceptos que caen en el verdadero o falso. Privatización: convertir empresas públicas en privadas.' },
        { t: 'Nacionalización', d: 'Al revés: de privadas a públicas', c: 'def', n: 'Nacionalización: al revés.' },
        { t: 'Subvenciones', d: 'Pagos directos, indirectos o gastos ocultos (cuotas y aranceles)', n: 'Las subvenciones pueden ser pagos directos, indirectos o gastos ocultos, por ejemplo cuotas y aranceles.' },
        { t: 'Transferencias', d: 'Asistencia social (pobres, pocos ingresos) y Seguridad Social (jubilados, discapacitados, enfermos, parados)', n: 'Y transferencias: asistencia social, para personas pobres y con pocos ingresos, y Seguridad Social, para jubilados, discapacitados, enfermos y parados.' }
      ] },
      { k: 'idea', label: '¿Por qué las transferencias son distintas del gasto en bienes?', text: 'Solo cambian **cómo se reparte** la renta: no cambian la cantidad de bienes privados disponibles ni absorben recursos adicionales. Es pasar dinero de un bolsillo a otro, no comprar nada.', src: 'Tus apuntes · Tema 1',
        n: 'Una pregunta típica: por qué las transferencias son distintas del gasto en bienes. Porque solo cambian cómo se reparte la renta entre personas. No cambian la cantidad de bienes privados disponibles ni absorben recursos adicionales. Es pasar dinero de un bolsillo a otro, no comprar nada.' },
      { k: 'idea', label: 'Comparaciones internacionales', text: 'No sirven los **valores absolutos** (un país grande siempre tendrá más funcionarios): se usan **porcentajes e índices**, como el gasto público en % del PIB, con gráficos de series, barras o circulares.',
        n: 'Y para comparar países no sirven los valores absolutos: un país grande siempre tendrá más funcionarios. Se usan porcentajes e índices, como el gasto público en porcentaje del PIB.' }
    ] },
    { title: '7. Práctica 1 resuelta', scenes: [
      Q('V/F: Adam Smith sostenía que el gobierno debía tener un papel activo en promover comercio e industria.', '**Falso.** Defendía un papel **limitado** y confiar en la mano invisible.', { rv: true, nq: 'Práctica 1, verdadero o falso. Adam Smith sostenía que el gobierno debía tener un papel activo en promover el comercio y la industria.' }),
      Q('V/F: La privatización es cuando el sector privado vende empresas privadas al Estado.', '**Falso.** Es al revés: el Estado vende empresas públicas al sector privado. Lo del enunciado se parece a una nacionalización.', { rv: true }),
      Q('V/F: La economía normativa implica juicios de valor sobre opciones políticas.', '**Verdadero.**'),
      M('¿Qué pregunta es mucho más importante en economía pública que en otras áreas?', ['¿Qué producir?', '¿Cómo se toman estas decisiones?', '¿Cómo producir?', '¿Para quién?'], 1, 'Las decisiones públicas son **colectivas** (votaciones, procesos políticos), a diferencia de las de mercado.'),
      { k: 'cards', h: 'Preguntas abiertas: consecuencias no deseadas', cols: 2, items: [
        { t: 'Bajar 10 km/h el límite en autopistas (ahorrar combustible)', d: 'Menos accidentes mortales; más gente a tren o avión; viajes más largos (tiempo, horas de camioneros); posible más congestión', n: 'Las preguntas abiertas de la Práctica 1 van de consecuencias no deseadas. Bajar 10 kilómetros por hora el límite en autopistas para ahorrar combustible: menos accidentes mortales, más gente que se pasa al tren o al avión, viajes más largos, con coste de tiempo y más horas de camioneros, y posible más congestión.' },
        { t: 'Prestaciones de desempleo generosas', d: 'Protegen, pero pueden **alargar la búsqueda** de empleo', n: 'Prestaciones de desempleo generosas: protegen, pero pueden alargar la búsqueda de empleo, con menos incentivos a aceptar ofertas.' },
        { t: 'Campaña antitabaco', d: 'Efecto rebote o desplazamiento a otros productos (vapeo)', n: 'Campaña antitabaco: puede tener efecto rebote o desplazar el consumo a otros productos, como el vapeo.' },
        { t: 'Nuevas autopistas contra la congestión', d: '**Demanda inducida**: más carriles animan a usar el coche y la congestión vuelve', c: 'hi', n: 'Y nuevas autopistas contra la congestión: demanda inducida. Al haber más carriles se anima a más gente a usar el coche y la congestión vuelve.' }
      ] }
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      { k: 'errors', items: [
        { bad: 'Smith quería un Estado activo.', good: 'Smith defendía un gobierno **limitado**.', n: 'Errores habituales. Pensar que Smith quería un Estado activo: lo quería limitado.' },
        { bad: 'Privatizar = el Estado compra empresas privadas.', good: 'Privatizar = de **público a privado**.', n: 'Confundir privatizar con nacionalizar.' },
        { bad: 'Una frase falsa no puede ser positiva.', good: 'Positiva = **comprobable**, aunque resulte falsa.', n: 'Y pensar que una frase falsa no puede ser positiva: positiva significa comprobable, aunque resulte falsa.' }
      ] },
      Q('¿Qué diferencia hay entre variable endógena y exógena?', 'Endógena: la resuelve el modelo. Exógena: viene dada desde fuera y determina las endógenas.', { rv: true }),
      Q('¿Por qué puede fallar el Estado? Di las cuatro razones.', 'Información limitada; control limitado de las respuestas privadas; control limitado de la burocracia; limitaciones del proceso político.', { rv: true }),
      { k: 'recap', core: 'Sector público', items: [
        { t: 'Estado: elegido, separación de poderes, coacción', n: 'Recapitulamos. El Estado: líderes elegidos, separación de poderes y derechos exclusivos de coacción.' },
        { t: 'Economía mixta: casi todos los países', n: 'Casi todos los países son economías mixtas.' },
        { t: 'Fallo del mercado → intervención; fallo del Estado → mejor diseño', n: 'Los fallos del mercado piden intervención; los fallos del Estado, un mejor diseño.' },
        { t: 'Positiva describe; normativa juzga', n: 'La positiva describe; la normativa juzga.' },
        { t: '5 actividades; transferencias solo redistribuyen', n: 'Y cinco actividades del Estado, donde las transferencias solo redistribuyen. En la próxima clase, repaso de la teoría del consumidor.' }
      ] }
    ] }
  ]
});
}
