{
const { Q, M } = A.LX;
A.lesson('sp', 6, {
  short: 'Intervenciones estatales',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Sector Público · Tema 6', h: 'Introducción a las intervenciones estatales', sub: 'Por qué y cuándo interviene el Estado', meta: 'Derechos de propiedad y contratos · los 5 fallos del mercado · redistribución · bienes preferentes · paternalismo',
        intro: 'Sexta clase. Según el primer teorema, en condiciones ideales el mercado es eficiente. Pero en la práctica los mercados producen demasiado de algunas cosas, como contaminación, y demasiado poco de otras, como investigación de enfermedades raras. Y pueden dejar sociedades muy desiguales.' },
      { k: 'cards', h: 'Las dos grandes justificaciones para intervenir', cols: 2, items: [
        { t: '1. Fallos del mercado', d: 'No se dan las condiciones de competencia perfecta', c: 'hi', n: 'De ahí las dos grandes justificaciones para intervenir. Una: fallos del mercado. No se dan las condiciones de competencia perfecta.' },
        { t: '2. Redistribución', d: 'Aunque el mercado sea eficiente, el reparto puede ser injusto', c: 'hi', n: 'Dos: redistribución. Aunque el mercado sea eficiente, el reparto puede ser injusto.' }
      ] }
    ] },
    { title: '1. Lo que el F.F.W.T. da por supuesto', scenes: [
      { k: 'cards', h: 'Antes de todo, el Estado debe garantizar…', cols: 2, items: [
        { t: 'Derechos de propiedad', d: 'Si la propiedad es **colectiva**, hay incentivos a agotar el recurso (todos pescan en el lago común hasta vaciarlo). Si no está **protegida**, nadie invierte en mantener o acumular.', c: 'def', n: 'Antes de todo, el Estado debe garantizar dos condiciones que el teorema da por hechas. Una: derechos de propiedad. Si la propiedad es colectiva, hay incentivos a agotar el recurso: todos pescan en el lago común hasta vaciarlo. Y si no está protegida, nadie invierte en mantener o acumular.' },
        { t: 'Cumplimiento de los contratos', d: 'Si no se pueden hacer cumplir, **nadie presta**.', c: 'def', n: 'Dos: cumplimiento de los contratos. Si no se pueden hacer cumplir, nadie presta.' }
      ] }
    ] },
    { title: '2. Los 5 fallos del mercado', scenes: [
      { k: 'table', h: 'Cada fallo es una condición de la competencia perfecta que se rompe', cols: ['Condición ideal', 'Fallo del mercado', 'Consecuencia típica'], items: [
        { c: ['Agentes precio-aceptantes', '**Fallo de la competencia** (monopolio, oligopolio)', 'Suboferta y precios altos'], n: 'La tabla más importante del tema. Cada fallo del mercado es una condición de la competencia perfecta que se rompe. Si los agentes no son precio-aceptantes: fallo de la competencia, monopolio u oligopolio. Consecuencia: suboferta y precios altos.' },
        { c: ['Mercados completos', '**Mercados incompletos**', 'No se ofrece un bien aunque sea rentable'], n: 'Si los mercados no son completos: mercados incompletos. No se ofrece un bien aunque sea rentable.' },
        { c: ['Información perfecta', '**Fallo de la información**', 'Selección adversa, riesgo moral'], n: 'Si no hay información perfecta: fallo de la información. Selección adversa y riesgo moral.' },
        { c: ['No hay bienes públicos', '**Bienes públicos**', 'Subconsumo y suboferta (o no oferta)'], n: 'Si hay bienes públicos: subconsumo y suboferta, o directamente no oferta.' },
        { c: ['No hay externalidades', '**Externalidades**', 'Sobreoferta de las negativas, suboferta de las positivas'], n: 'Y si hay externalidades: sobreoferta de las negativas y suboferta de las positivas.' }
      ], foot: 'Cada fila es un tema: 8 competencia · 12 incompletos e información · 10 bienes públicos · 11 externalidades',
        outro: 'Cada fila es un tema que veremos a fondo: el 8, competencia; el 9, monopolio natural; el 10, bienes públicos; el 11, externalidades; y el 12, mercados incompletos e información.' },
      { k: 'idea', label: 'Truco para recordarlos', text: 'Relee la lista de supuestos del F.F.W.T. (precio-aceptantes, mercados completos, información perfecta, sin bienes públicos, sin externalidades): cada supuesto roto = un fallo.', x: true,
        n: 'Un truco: no memorices los fallos por separado. Relee la lista de supuestos del primer teorema, precio-aceptantes, mercados completos, información perfecta, sin bienes públicos y sin externalidades. Cada supuesto roto es un fallo.' },
      { k: 'cards', h: 'Resumen breve de cada uno', cols: 2, items: [
        { t: 'Fallo de la competencia', d: 'Una o pocas empresas. Causas: **barreras de entrada** (naturales, del sector, estatales o estratégicas), **economías de escala** (monopolio natural) y **patentes**. Restringen la producción para mantener precios altos.', n: 'Un resumen de cada uno. Fallo de la competencia: una o pocas empresas abastecen el mercado. Causas: barreras de entrada, que pueden ser naturales, del sector, estatales o estratégicas; economías de escala, que dan el monopolio natural; y patentes. Restringen la producción para mantener los precios altos.' },
        { t: 'Mercados incompletos y fallo de información', d: 'El privado no ofrece algo rentable porque la información no es común (**asimetrías**) o porque gestionar el mercado es caro (**costes de transacción**).', n: 'Mercados incompletos y fallo de información: el sector privado no ofrece algo rentable porque la información no es común a todos, asimetrías, o porque gestionar el mercado es caro, costes de transacción.' },
        { t: 'Bienes públicos', d: 'Excluir no es **factible** (no excluible) ni **deseable** (no rival). El mercado los infraofrece.', n: 'Bienes públicos: excluir a alguien no es factible, porque no son excluibles, ni deseable, porque no son rivales. El mercado los infraofrece.' },
        { t: 'Externalidades', d: 'Tus acciones imponen costes o dan beneficios a otros **sin compensación**. Demasiadas negativas, pocas positivas.', n: 'Externalidades: tus acciones imponen costes o dan beneficios a otros sin compensación. Se producen demasiadas negativas y pocas positivas.' }
      ] },
      { k: 'flow', h: 'Los fallos no son excluyentes', items: [
        { s: '→', t: 'Fallos de información', d: 'suelen generar mercados incompletos', n: 'Y los fallos no son excluyentes. Los fallos de información suelen generar mercados incompletos.' },
        { s: '→', t: 'Externalidades', d: 'suelen nacer de mercados incompletos', n: 'Las externalidades suelen nacer de mercados incompletos.' },
        { s: '→', t: 'Bienes públicos', d: 'a veces se ven como un caso extremo de externalidad', n: 'Y los bienes públicos se ven a veces como un caso extremo de externalidad.' }
      ] }
    ] },
    { title: '3. Redistribución y bienes preferentes', scenes: [
      { k: 'idea', label: 'La clave', text: 'Que una economía sea eficiente de Pareto **no dice nada** sobre el reparto de la renta.', src: 'Tus apuntes · Tema 6',
        n: 'La segunda justificación. Que una economía sea eficiente de Pareto no dice nada sobre el reparto de la renta. Por eso hay intervenciones deseables incluso con eficiencia.' },
      { k: 'cards', h: 'Intervenciones deseables incluso con eficiencia', cols: 2, items: [
        { t: 'Asistencia social', d: 'Programas para reducir la desigualdad (cupones de comida, Medicaid)', n: 'Programas de asistencia social para reducir la desigualdad, como los cupones de comida o Medicaid.' },
        { t: 'Bienes preferentes (merit goods)', d: 'Educación obligatoria, programas de salud, museos y bibliotecas', c: 'hi', n: 'Y la provisión de bienes preferentes, en inglés merit goods: educación obligatoria, programas de salud, museos y bibliotecas.' }
      ] },
      { k: 'key', term: 'Bienes preferentes', def: 'Bienes que el Estado **obliga** o anima a consumir porque los considera beneficiosos según una idea de **necesidad**, independientemente de la disposición a pagar.', items: [
        { t: 'La gente puede **no actuar en su propio interés**', n: 'Los bienes preferentes son bienes que el Estado obliga o anima a consumir porque los considera beneficiosos según una idea de necesidad, independientemente de la disposición a pagar. Se justifican porque la gente puede no actuar en su propio interés,' },
        { t: 'El mercado los **infraconsume**: suelen generar **externalidades positivas** y la gente es **miope** (piensa en el corto plazo)', n: 'y porque el mercado tiende a infraconsumirlos: normalmente generan externalidades positivas, y la gente es miope, piensa en el corto plazo.' }
      ] },
      { k: 'compare', h: 'Paternalismo frente a pensamiento libertario', cols: ['Paternalismo', 'Pensamiento libertario'], items: [
        { l: 'Idea', c: ['El Estado **sabe mejor que tú** lo que te conviene', 'El Estado **no debe meterse** en tus decisiones'], n: 'Detrás hay un debate. Paternalismo: el Estado sabe mejor que tú lo que te conviene. Pensamiento libertario: el Estado no debe meterse en tus decisiones.' },
        { l: 'La economía', c: ['—', 'Tiende al **libertario**, con advertencias'], n: 'La ciencia económica tiende al pensamiento libertario, con advertencias.' },
        { l: 'Advertencias', c: ['', 'No vale para quien **no puede decidir** (niños); si la gente decide mal (no ahorra para la jubilación) puede ser una **carga** para la sociedad'], n: 'No vale para quien no puede decidir, como los niños. Y si la gente decide mal, por ejemplo no ahorra para la jubilación, puede acabar siendo una carga para la sociedad.' }
      ], outro: 'Por eso incluso el Estado más libertario obliga o fomenta algunos bienes preferentes, como las vacunas, y normas de precaución, como las de seguridad.' }
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      M('¿Qué condición de la competencia perfecta se rompe con un monopolio?', ['Información perfecta', 'Agentes precio-aceptantes', 'Mercados completos', 'Ausencia de externalidades'], 1, 'El monopolio no es precio-aceptante: **fallo de la competencia**.', { x: true }),
      M('Los bienes preferentes se justifican porque…', ['Son bienes públicos puros', 'La gente es miope y generan externalidades positivas', 'Son siempre no excluibles', 'Los ofrece solo el sector público'], 1, 'La gente puede no actuar en su interés; el mercado los infraconsume por **externalidades positivas** y **miopía**.', { x: true }),
      Q('Di los 5 fallos del mercado y qué condición rompe cada uno.', 'Competencia (precio-aceptantes); mercados incompletos (mercados completos); información (información perfecta); bienes públicos (sin bienes públicos); externalidades (sin externalidades).', { rv: true }),
      { k: 'recap', core: 'Intervenir', items: [
        { t: 'Dos razones: fallos del mercado y redistribución', n: 'Recapitulamos. Dos razones para intervenir: fallos del mercado y redistribución.' },
        { t: 'Base: derechos de propiedad y contratos', n: 'La base: derechos de propiedad y cumplimiento de contratos.' },
        { t: '5 fallos = 5 supuestos rotos', n: 'Cinco fallos, cada uno un supuesto roto.' },
        { t: 'Eficiencia no dice nada del reparto', n: 'La eficiencia no dice nada del reparto.' },
        { t: 'Bienes preferentes; libertario con advertencias', n: 'Y los bienes preferentes, que incluso el Estado más libertario fomenta. En la próxima clase, eficiencia y equidad: Lorenz y Gini.' }
      ] }
    ] }
  ]
});
}
