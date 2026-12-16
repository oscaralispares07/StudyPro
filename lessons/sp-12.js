{
const { Q, M } = A.LX;
A.lesson('sp', 12, {
  short: 'Mercados incompletos e información',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Sector Público · Tema 12', h: 'Mercados incompletos y fallo de la información', sub: 'Cuando el mercado no existe aunque sería rentable', meta: 'Mercados incompletos · mercados complementarios · selección adversa · riesgo moral · regulación · Práctica 8 · chuleta final',
        intro: 'Última clase de Sector Público: mercados incompletos y fallo de la información. Y al final, la chuleta con todas las fórmulas y las trampas del verdadero o falso.' },
      { k: 'key', term: 'Mercado incompleto', def: 'El sector privado **no ofrece** un bien o servicio **aunque sea rentable** (MgB > MgC).', items: [
        { t: '**Fallo de la información**: compradores y vendedores no saben lo mismo (asimetrías)', n: 'Hay un mercado incompleto cuando el sector privado no ofrece un bien o servicio aunque sea rentable: el beneficio marginal supera al coste marginal. Tres causas. Fallo de la información: compradores y vendedores no saben lo mismo, asimetrías de información.' },
        { t: '**Costes de transacción**: gestionar mercados, hacer cumplir contratos y lanzar productos es caro', n: 'Costes de transacción: gestionar mercados, hacer cumplir contratos y lanzar productos es caro.' },
        { t: '**Innovaciones**: crear mercados y productos nuevos es arriesgado → pocas innovaciones', n: 'E innovaciones: crear mercados y productos nuevos es arriesgado, así que el mercado ofrece pocas innovaciones.' }
      ] }
    ] },
    { title: '1. Mercados incompletos', scenes: [
      { k: 'cards', h: 'Ejemplos y respuesta del Estado', cols: 3, items: [
        { t: 'Seguros', d: 'No hay seguro privado para muchos riesgos: ciertos seguros de enfermedad, financieros, de catástrofes naturales o humanas, del mercado laboral', n: 'Ejemplos. Seguros: no hay seguro privado para muchos riesgos, como ciertos seguros de enfermedad, financieros, de catástrofes naturales o humanas, o del mercado laboral.' },
        { t: 'Capitales', d: 'Faltan préstamos que la gente necesita (préstamos para estudiantes)', n: 'Capitales: faltan préstamos que la gente necesita, como los préstamos para estudiantes.' },
        { t: 'El Estado responde', d: 'Ofrece "seguros" (sanidad pública, garantía de depósitos, seguros agrarios, desempleo) y subvenciona el mercado de capitales (garantías de préstamos). La Seguridad Social, de las mayores partidas del gasto español', c: 'hi', n: 'Y el Estado responde ofreciendo muchos seguros, como la sanidad pública, la garantía de depósitos, los seguros agrarios o la prestación por desempleo, y subvencionando el mercado de capitales con garantías de préstamos. La Seguridad Social es una de las mayores partidas del gasto público español.' }
      ] },
      { k: 'key', term: 'Mercados complementarios', def: 'Mercados que **no arrancan por separado** porque la rentabilidad de cada inversión depende de que otros también inviertan; juntos sí serían rentables. El problema del **huevo y la gallina**.', items: [] ,
        intro: 'Un caso especial: los mercados complementarios. No arrancan por separado porque la rentabilidad de cada inversión depende de que otros también inviertan; juntos sí serían rentables. Es el problema del huevo y la gallina.' },
      { k: 'table', h: 'Tres ejemplos de bloqueo', cols: ['Ejemplo', 'El bloqueo', 'Qué puede hacer el Estado'], items: [
        { c: ['Coches eléctricos y cargadores', 'Nadie compra eléctrico porque hay pocos cargadores; nadie instala cargadores porque hay pocos coches', 'Subvencionar cargadores en zonas estratégicas; incentivos a la compra'], n: 'Tres ejemplos. Coches eléctricos y cargadores: nadie compra coche eléctrico porque hay pocos cargadores, y nadie instala cargadores porque hay pocos coches. El Estado puede subvencionar cargadores en zonas estratégicas e incentivar la compra.' },
        { c: ['Polígono industrial y tren de mercancías', 'Las empresas no se instalan sin tren; el operador no aumenta frecuencias sin demanda', 'Incentivos fiscales a las empresas; subvención temporal de los servicios ferroviarios'], n: 'Polígono industrial y tren de mercancías: las empresas no se instalan sin tren, y el operador no aumenta frecuencias sin demanda. Incentivos fiscales a las empresas y subvención temporal de los nuevos servicios.' },
        { c: ['Turismo y vuelos', 'Las aerolíneas no abren rutas sin turistas; los hoteles no invierten sin vuelos', 'Subvencionar temporalmente nuevas rutas; coordinar la promoción'], n: 'Turismo y vuelos: las aerolíneas no abren rutas sin turistas y los hoteles no invierten sin vuelos. Subvencionar temporalmente nuevas rutas y coordinar la promoción con las aerolíneas.' }
      ], outro: 'En general, el Estado debe identificar las complementariedades, coordinar a los agentes y, si hace falta, invertir directamente. Es uno de los objetivos de las agencias de desarrollo, como AECID, IDB, ADB o AfDB. Y ojo para el test: crear el mercado que falta no es la única solución.' }
    ] },
    { title: '2. Fallo de la información', scenes: [
      { k: 'table', h: '¿Quién sabe menos?', cols: ['Situación', 'Parte menos informada', 'Qué no sabe'], items: [
        { c: ['Seguro de enfermedad', 'El asegurador', 'Hábitos y enfermedades previas del cliente'], n: 'El fallo de la información: la información relevante no la conocen por igual todas las partes. ¿Quién sabe menos? En un seguro de enfermedad, el asegurador: no conoce los hábitos ni las enfermedades previas del cliente.' },
        { c: ['Bolsa', 'El inversor', 'Riesgo y planes de negocio de la empresa'], n: 'En bolsa, el inversor: no conoce bien el riesgo ni los planes de la empresa.' },
        { c: ['Entrevista de trabajo', 'El empresario', 'La productividad real del candidato'], n: 'En una entrevista de trabajo, el empresario: no conoce la productividad real del candidato.' },
        { c: ['Préstamo', 'El prestamista', 'El riesgo de impago del prestatario'], n: 'Y en un préstamo, el prestamista: no conoce el riesgo de impago.' }
      ] },
      { k: 'key', term: 'Selección adversa (antes del contrato)', def: 'La parte más informada participa **selectivamente** y la menos informada sale perdiendo.', items: [
        { t: '**Seguros**: prima alta → se van los de bajo riesgo ("buenos"); prima baja → entran muchos de alto riesgo. "Tú ganas, yo pierdo". Si la asimetría es muy grande, el seguro **no llega a existir**', n: 'La selección adversa ocurre antes del contrato: la parte más informada participa selectivamente y la menos informada sale perdiendo. En seguros: si la prima es alta, los clientes de bajo riesgo, los buenos, se van; si es baja, entran muchos de alto riesgo. El asegurador está en un tú ganas, yo pierdo. Si la asimetría es muy grande, el seguro no llega a existir: mercado incompleto.' },
        { t: '**Préstamos**: un interés alto echa a los buenos prestatarios; los malos (poco sensibles al tipo) lo aceptan igual. Sube la morosidad y, en el extremo, el préstamo desaparece', n: 'En préstamos: un tipo de interés alto echa a los buenos prestatarios, mientras los malos, poco sensibles al tipo, lo aceptan igual. Sube la morosidad y, en el extremo, el préstamo desaparece.' },
        { t: 'Clásico: los **coches de segunda mano**, donde el vendedor sabe si el coche es un "cacharro"', n: 'El ejemplo clásico: el mercado de coches de segunda mano, donde el vendedor sabe si el coche es un cacharro.' }
      ] },
      { k: 'flow', h: 'Tutorial: la espiral de la selección adversa', x: true, loop: true, items: [
        { s: '1', t: 'Prima media', d: 'calculada para clientes buenos y malos', n: 'Un tutorial para verlo como una espiral. Uno: el asegurador pone una prima media, pensada para clientes buenos y malos.' },
        { s: '2', t: 'Se van los buenos', d: 'para ellos la prima es cara', n: 'Dos: para los clientes de bajo riesgo es cara, y se van.' },
        { s: '3', t: 'Quedan más malos', d: 'el coste medio sube', n: 'Tres: quedan más clientes de alto riesgo y el coste medio sube.' },
        { s: '4', t: 'Sube la prima', d: 'y vuelta a empezar', n: 'Cuatro: el asegurador sube la prima, y vuelta a empezar. En el extremo, el seguro desaparece.' }
      ] },
      { k: 'key', term: 'Riesgo moral (después del contrato)', def: 'Quien asume el riesgo sabe mejor que nadie qué va a hacer y, como **no paga todo el coste** de sus actos, **se arriesga más**.', items: [
        { t: 'Una familia sin seguro cuida mucho su casa; asegurada, se relaja', n: 'El riesgo moral ocurre después del contrato: quien asume el riesgo sabe mejor que nadie qué va a hacer y, como no paga todo el coste de sus actos, se arriesga más. Una familia sin seguro cuida mucho su casa; asegurada, se relaja, y el asegurador afronta más riesgo del previsto.' },
        { t: '**Too big to fail**: en la Gran Recesión, EE. UU. rescató (*bailouts*) a grandes empresas; sus directivos, sintiéndose protegidos, asumieron riesgos excesivos (2007–2008)', n: 'Too big to fail: en la Gran Recesión, Estados Unidos rescató a grandes empresas, los bailouts. Sus directivos, sintiéndose protegidos, asumieron riesgos excesivos, agravando la crisis de 2007 y 2008.' }
      ] },
      { k: 'compare', h: 'Selección adversa frente a riesgo moral', cols: ['Selección adversa', 'Riesgo moral'], items: [
        { l: 'Cuándo', c: ['**Antes** del acuerdo (ex ante)', '**Después** del acuerdo (ex post)'], n: 'La comparación que cae seguro. Selección adversa: la asimetría se explota antes del acuerdo, ex ante. Riesgo moral: después, ex post.' },
        { l: 'Qué se oculta', c: ['**Características** (tipo de riesgo)', '**Acciones** (comportamiento)'], n: 'En la selección adversa se ocultan características, el tipo de riesgo. En el riesgo moral, acciones, el comportamiento.' },
        { l: 'Ejemplos', c: ['Ocultar defectos al vender un coche; seguro de vida sabiéndote enfermo terminal', 'Aseguras la bici y dejas de ponerle candado'], n: 'Ejemplos: ocultar defectos al vender un coche, o contratar un seguro de vida sabiéndote enfermo terminal, es selección adversa. Asegurar la bici y dejar de ponerle candado es riesgo moral.' }
      ], outro: 'Y por eso los big data valen tanto: permiten deducir con precisión características que no se observan, reduciendo las asimetrías.' }
    ] },
    { title: '3. Regulación', scenes: [
      { k: 'idea', label: '¿Cuándo es plausible la información perfecta?', text: 'Cuando hay **interacciones repetidas** o **no hay incentivos a ocultar** información. Si no, el Estado interviene.',
        n: 'La información perfecta es plausible cuando hay interacciones repetidas o no hay incentivos a ocultar información. Si no, el Estado interviene.' },
      { k: 'cards', h: 'Cómo interviene el Estado', cols: 2, items: [
        { t: 'Normas de divulgación', d: 'KID (Key Information Document) para inversores; pruebas para compradores de coches usados; etiquetado de alimentos', c: 'ok', n: 'Con normas de divulgación: el KID, Key Information Document, para inversores; pruebas para compradores de coches usados; etiquetado de alimentos.' },
        { t: 'Incentivos a crear conocimiento', d: 'que en muchos aspectos es un **bien público** (I+D)', c: 'ok', n: 'Y con incentivos a crear conocimiento, que en muchos aspectos es un bien público: la I más D.' },
        { t: 'Lo que NO corrige un fallo de información', d: '**Fijar precios** en mercados competitivos', c: 'err', n: 'Lo que no corrige un fallo de información: fijar precios en mercados competitivos. Sale en la Práctica 8.' }
      ] },
      Q('V/F: La única solución a un mercado incompleto es que el Estado cree el mercado que falta.', '**Falso**: también puede coordinar, subvencionar, garantizar préstamos u obligar a revelar información.', { rv: true, nq: 'Práctica 8, verdadero o falso. La única solución a un mercado incompleto es que el Estado cree el mercado que falta.' }),
      M('Las intervenciones contra fallos de información NO incluyen…', ['Normas de divulgación', 'Etiquetado de alimentos', 'Fijar los precios en mercados competitivos', 'Incentivos a la I+D'], 2, '**(C)**.'),
      M('¿Cuál es riesgo moral?', ['Aseguras la bici y dejas de usar el candado', 'Ocultas defectos al vender tu coche', 'Contratas un seguro de vida sabiéndote enfermo', 'Ocultas información sobre lo que vendes'], 0, '**(A)**: cambias tu conducta **después** del contrato. Ocultar información al vender o al contratar es selección adversa.')
    ] },
    { title: '4. Chuleta final de la asignatura', scenes: [
      { k: 'table', h: 'Fórmulas (1/2)', cols: ['Concepto', 'Fórmula o regla'], items: [
        { c: ['Coste de oportunidad de x', 'pₓ / pᵧ unidades de y'] }, { c: ['MgRS', '−MgUₓ / MgUᵧ (pendiente de la curva de indiferencia)'] },
        { c: ['MgRTS', '−MgP(L) / MgP(K) (pendiente de la isocuanta)'] }, { c: ['MgRT', 'Δy / Δx (pendiente de la P.P.F.)'] },
        { c: ['Elasticidad', '(Δq/Δp)·(p/q); |ε| = 1 en el punto medio'] }, { c: ['Costes', 'TC = FC + VC; AC = AFC + AVC; MgC corta AVC y AC en su mínimo'] },
        { c: ['Excedentes', 'CS: demanda − precio; PS: precio − oferta; TS = CS + PS'] },
        { c: ['Eficiencia', 'Un mercado: MgB = MgC · General: MgRSᴬ = MgRSᴮ; MgRTSˣ = MgRTSʸ; MgRT = MgRS = pₓ/pᵧ'] },
        { c: ['Edgeworth · Gini', 'Ancho x̄, alto ȳ; perímetro 2(x̄ + ȳ) · Gini = (0,5 − B)/0,5'], n: 'Para terminar, la chuleta final de tus apuntes, en dos tablas. Párate aquí y repásala: coste de oportunidad, MgRS, MgRTS, MgRT, elasticidad, costes, excedentes, las condiciones de eficiencia, la caja de Edgeworth y el Gini.' }
      ] },
      { k: 'table', h: 'Fórmulas (2/2)', cols: ['Concepto', 'Fórmula o regla'], items: [
        { c: ['Monopolio', 'MgR = MgC; con p = a − bq, MgR = a − 2bq; precio en la demanda'] }, { c: ['MgR y elasticidad', 'MgR = p(1 − 1/|ε|)'] },
        { c: ['Margen y Lerner', 'p = MgC·|ε|/(|ε| − 1); L = (p − MgC)/p = 1/|ε|'] }, { c: ['Subvención al monopolista', 's = MgC(qᶜ) − MgR(qᶜ)'] },
        { c: ['Monopolio natural', 'TC(q) < Σ TC(qₙ); p = AC da π = 0'] }, { c: ['Price cap', 'Δp ≤ (ΔI − ΔX) + βΔQ'] },
        { c: ['Bien público / privado', 'Suma **vertical** de inversas; MgRT = MgRSᴬ + MgRSᴮ / suma **horizontal** de directas'] },
        { c: ['Externalidad · Pigou', 'SMgC = PMgC + MgD; eficiente SMgB = SMgC · t = MgD en qᴼ'] },
        { c: ['Mínimo coste de reducción', 'MgCᴬ = MgCᴮ (= tasa f*)'], n: 'Y la segunda: monopolio, MgR y elasticidad, Lerner, la subvención, el monopolio natural, el price cap, bienes públicos, externalidades y la reducción al mínimo coste.' }
      ] },
      { k: 'errors', h: 'Trampas típicas del verdadero/falso', items: [
        { bad: 'Smith quería un gobierno activo · Privatizar = el Estado compra', good: 'Gobierno **limitado** · Privatizar = de **público a privado**', n: 'Y las trampas típicas del verdadero o falso. Smith defendía un gobierno limitado, y privatizar es de público a privado.' },
        { bad: 'Eficiencia: MgB > MgC · El monopolio sobreofrece', good: 'MgB **igual** a MgC · El monopolio **sub**ofrece y nunca produce en la zona inelástica', n: 'Eficiencia es beneficio marginal igual a coste marginal, no mayor. El monopolio subofrece y nunca produce en la zona inelástica.' },
        { bad: 'Gini mayor = menos desigualdad · Rawls trata a todos igual', good: 'Gini **mayor** = **más** desigualdad · Es el **utilitarismo** el que trata a todos igual', n: 'Un Gini mayor es más desigualdad. El utilitarismo trata a todos igual; Rawls no.' },
        { bad: 'Bien público = lo da el Estado · Gratis + demanda inelástica = más pérdida', good: 'Público ≠ suministrado por el Estado · Gratis + demanda **elástica** = más pérdida', n: 'Bien público no significa suministrado por el Estado. Y dar gratis con demanda elástica causa más pérdida.' },
        { bad: 'Solo las negativas son fallo · Coase con costes altos', good: 'Las **positivas** también; un efecto vía precios no es externalidad · Coase necesita costes **nulos**', n: 'Las externalidades positivas también son fallo del mercado, y un efecto vía precios no es externalidad. Coase necesita costes de transacción nulos.' },
        { bad: 'Selección adversa después · riesgo moral antes', good: 'Selección adversa **antes**; riesgo moral **después**', n: 'Y selección adversa es antes del contrato; riesgo moral, después.' }
      ] },
      { k: 'recap', core: 'Sector Público', items: [
        { t: 'El mercado es eficiente en condiciones ideales (F.F.W.T.)', n: 'Y cerramos la asignatura con la idea de la primera clase. El mercado es eficiente en condiciones ideales, por el primer teorema.' },
        { t: '5 fallos: competencia, incompletos, información, bienes públicos, externalidades', n: 'Cuando falla una condición, aparece uno de los cinco fallos.' },
        { t: 'Redistribución: eficiencia ≠ equidad (Gini, Rawls)', n: 'Y aunque sea eficiente, el reparto puede ser injusto: redistribución.' },
        { t: '5 ejercicios fijos: excedentes, monopolio, Gini, bien público, externalidad', n: 'En el examen, cinco ejercicios fijos: excedentes, monopolio, Gini, bien público y externalidad.' },
        { t: 'Las prácticas son el modelo exacto del examen', n: 'Y las prácticas son el modelo exacto. Repasa las ocho, y mucha suerte el 14 de enero.' }
      ] }
    ] }
  ]
});
}
