{
const { Q, M } = A.LX;
A.lesson('sp', 10, {
  short: 'Bienes públicos',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Sector Público · Tema 10', h: 'Los bienes públicos y los bienes privados suministrados por el Estado', sub: 'Lo que nadie paga si no le obligan', meta: 'No rival y no excluible · polizón · tipos de bienes · bienes gratis y racionamiento · suma vertical · Práctica 6 (quitanieves)',
        intro: 'Décima clase: los bienes públicos. Otro ejercicio fijo del examen, el de la suma vertical de demandas, así que lo haremos paso a paso.' },
      { k: 'key', term: 'Bien público puro', def: '**No rival** y **no excluible**. Ejemplos: defensa nacional, un faro, el alumbrado de las calles.', items: [
        { t: '**No rival**: que yo lo use no impide que lo uses tú. **Coste marginal de uso** nulo o casi nulo (un barco más que ve el faro no cuesta nada)', n: 'Un bien público puro es no rival y no excluible. No rival: que yo lo use no impide que lo uses tú. El coste marginal de uso es nulo o casi nulo: que un barco más vea el faro no cuesta nada.' },
        { t: '**No excluible**: no se puede impedir que alguien lo disfrute, o el **coste de excluir** es altísimo (no puedes proteger a todo el país menos a tu vecino)', n: 'No excluible: no se puede impedir que alguien lo disfrute, o el coste de excluir es altísimo. No puedes proteger a todo el país menos a tu vecino.' }
      ] }
    ] },
    { title: '1. Por qué falla el mercado', scenes: [
      { k: 'compare', h: 'Para verlo, bienes con solo una de las dos propiedades', cols: ['No rival pero excluible', 'Rival pero no excluible'], items: [
        { l: 'Ejemplo', c: ['Canal de TV de pago por visión', 'Calle urbana concurrida'], n: 'Para ver por qué falla el mercado, miramos bienes que solo tienen una de las dos propiedades. Un bien no rival pero excluible, como un canal de televisión de pago por visión. Y uno rival pero no excluible, como una calle urbana concurrida.' },
        { l: 'Excluir', c: ['Como el coste de un espectador más es cero, excluir **no es deseable**', 'Como excluir es carísimo, la exclusión **no es factible** y nadie cobra'], n: 'En el canal, como el coste de un espectador más es cero, excluir a alguien no es deseable. En la calle, como excluir es carísimo, la exclusión no es factible y nadie cobra.' },
        { l: 'Resultado', c: ['Con precio → quien lo valora poco se queda fuera: **subconsumo**. Sin precio → nadie lo ofrece: **suboferta o no oferta**', 'Sin precio no hay incentivo a ofrecerlo → **suboferta**'], n: 'Resultado en el canal: si se cobra precio, quien lo valora poco se queda fuera, subconsumo; si no se cobra, nadie tiene incentivos a ofrecerlo, suboferta o no oferta. En la calle: sin precio no hay incentivo a ofrecerla, suboferta.' }
      ] },
      { k: 'key', term: 'El problema del polizón (free rider)', def: 'Quien se **beneficia sin contribuir**. Si no te pueden excluir, ¿por qué vas a pagar? Si todos piensan así, el bien no se financia y el privado no lo ofrece (o poco).', items: [
        { t: '**Showrooming**: miras el producto en la tienda física y lo compras online más barato', n: 'El problema del polizón, en inglés free rider: quien se beneficia sin contribuir. Si no te pueden excluir, ¿por qué vas a pagar? Si todos piensan así, el bien no se financia. Ejemplos de clase: el showrooming, miras el producto en la tienda física y lo compras online más barato;' },
        { t: '**Wikipedia**: todos la usan, pocos donan', n: 'Wikipedia: todos la usan, pocos donan;' },
        { t: '**Vacunas**: te beneficias de que los demás se vacunen', n: 'y las vacunas: te beneficias de que los demás se vacunen.' }
      ] },
      { k: 'idea', label: 'Dilema del prisionero (Dani y Adel)', text: 'Cada uno decide si aporta **6 €** a un bien público que da un beneficio de **10 €**. Aunque el beneficio social supera el coste, a cada uno le conviene **no aportar** y aprovecharse del otro. Resultado: **nadie aporta** y el bien no existe.', src: 'Tus apuntes · Tema 10',
        n: 'El ejemplo de clase del dilema del prisionero: Dani y Adel deciden si aportan 6 euros a un bien público que da un beneficio de 10. Aunque el beneficio social supera el coste, a cada uno le conviene no aportar y aprovecharse del otro. Resultado: nadie aporta y el bien no existe.' },
      { k: 'cards', h: 'Soluciones del Estado', cols: 3, items: [
        { t: 'Obligar a pagar', d: 'con **impuestos**', c: 'ok', n: 'Las soluciones del Estado: obligar a pagar con impuestos,' },
        { t: 'Apelar al altruismo', c: 'ok', n: 'apelar al altruismo,' },
        { t: 'Convertirlo en privado', d: 'cuando se pueda', c: 'ok', n: 'o convertir el bien en privado cuando se pueda.' }
      ], outro: 'Una excepción: a veces el sector privado sí ofrece bienes no excluibles, cuando hay consumidores ricos con grandes beneficios directos del bien.' }
    ] },
    { title: '2. Tipos de bienes', scenes: [
      { k: 'table', h: 'La tabla de los cuatro tipos', cols: ['', 'Excluible', 'No excluible'], items: [
        { c: ['**Rival** (coste marginal de uso alto)', '**Bien privado** (sanidad, educación, electricidad)', '**Bien común** (calle concurrida, pesca recreativa)'], n: 'La tabla de los cuatro tipos de bienes. Rival y excluible: bien privado, como los servicios sanitarios, la educación o la electricidad. Rival y no excluible: bien común, como una calle concurrida o la pesca recreativa.' },
        { c: ['**No rival** (coste marginal de uso ≈ 0)', '**Bien de club** (TV de pago por visión, biblioteca pública)', '**Bien público puro** (defensa, faro, alumbrado, fuegos artificiales)'], n: 'No rival y excluible: bien de club, como la televisión de pago o la biblioteca pública. Y no rival y no excluible: bien público puro, como la defensa, el faro, el alumbrado o los fuegos artificiales.' }
      ], outro: 'Los bienes de club y los comunes son bienes públicos impuros. Y los casos intermedios del ejercicio de clase, como la autopista congestionada o los servicios telefónicos, caen entre casillas: se sitúan por grado de rivalidad y de facilidad de exclusión, no en categorías cerradas.' },
      { k: 'idea', label: 'Trampa del test', text: 'Que un bien sea público o privado **no dice quién lo suministra**. El Estado ofrece muchos bienes privados (sanidad, educación), y un bien público puro no lo suministra solo el sector público.', src: 'Tus apuntes · Tema 10',
        n: 'La trampa del test: que un bien sea público o privado no dice quién lo suministra. El Estado también ofrece muchos bienes privados, como sanidad y educación, e impuros. Y un bien público puro no lo suministra solo el sector público.' },
      { k: 'cards', h: 'Más categorías', cols: 2, items: [
        { t: 'Bienes públicos locales', d: 'Se disfrutan en una zona (policía local)', n: 'Más categorías. Bienes públicos locales: se disfrutan en una zona, como la policía local.' },
        { t: 'Bienes públicos globales', d: 'Medio ambiente global, salud global. Problema: **no existe un gobierno mundial**; WHO, WFP o WTO intentan proveerlos', n: 'Bienes públicos globales: los disfruta todo el mundo, como el medio ambiente o la salud global. El problema: no existe un gobierno mundial que los financie; organizaciones como WHO, WFP o WTO intentan proveerlos y protegerlos.' },
        { t: 'Males públicos', d: 'Aire contaminado: no rival y no excluible', c: 'err', n: 'También existen males públicos: el aire contaminado, no rival y no excluible.' },
        { t: 'Administración eficiente', d: 'Tiene rasgos de bien público: beneficios no rivales y no excluibles', n: 'Y una administración eficiente tiene características de bien público: sus beneficios son no rivales y no excluibles.' }
      ] }
    ] },
    { title: '3. Bienes privados gratis', scenes: [
      { k: 'graph', h: 'Dar gratis un bien privado: sobreconsumo', ax: { x: [0, 10], y: [0, 10], xl: 'q', yl: 'p', xt: [[4, 'qᶜ'], [8, 'qᶠ']] },
        items: [
          { g: [{ ln: [[0, 8], [8, 0]], c: 'tc', w: 3, lab: 'Demanda', at: [0.3, 7.7], dx: 10 }, { ln: [[0, 4], [10, 4]], c: 'red', w: 2.5, lab: 'MgC', at: [10, 4], dx: -36, dy: -8 }, { pt: [4, 4], guide: true, c: 'red', lab: 'p = MgC', dx: 8, dy: -8 }], t: 'Con precio = MgC se consume **qᶜ**.', n: 'Si el Estado da gratis un bien privado, con precio cero en lugar de precio igual al coste marginal, ¿qué pasa? Con precio igual al coste marginal se consume q C.' },
          { g: [{ pt: [8, 0], c: 'ink', lab: 'gratis: p = 0', dx: -40, dy: -14 }], t: 'Gratis: se consume hasta que el beneficio marginal es **cero**: qᶠ.', n: 'Gratis, la gente consume hasta que su beneficio marginal es cero: q F. Sobreconsumo.' },
          { g: [{ area: [[4, 4], [8, 4], [8, 0]], c: 'ochre', op: 0.5, lab: 'pérdida', at: [6.2, 3.2] }], t: 'Pérdida: triángulo entre MgC y demanda, de qᶜ a qᶠ.', n: 'Se pierde bienestar en el triángulo entre el coste marginal y la demanda, desde q C hasta q F: esas unidades cuestan más de lo que valen para quien las consume.' }
        ] },
      { k: 'cards', h: 'Cuánto se pierde y cuándo compensa', cols: 2, items: [
        { t: 'Elasticidad', d: 'La pérdida es **mayor cuanto más elástica** es la demanda: al bajar el precio a cero, la cantidad se dispara. Con demanda inelástica casi no cambia.', c: 'hi', n: 'La pérdida es mayor cuanto más elástica es la demanda: con demanda elástica, al bajar el precio a cero la cantidad se dispara. Con demanda inelástica, casi no cambia. Es un verdadero o falso de la Práctica 6.' },
        { t: '¿Nunca gratis? No', d: 'Cobrar tiene **costes de transacción t** (cobrar, recaudar, aplicar tasas): el precio pasa a ser MgC + t. Si esa pérdida supera la del sobreconsumo, mejor gratis y con impuestos.', c: 'ok', n: '¿Entonces nunca hay que darlos gratis? No. Cobrar precio tiene costes de transacción, t: cobrar, recaudar, aplicar tasas. El precio pasa a ser coste marginal más t. Si la pérdida por costes de transacción es mayor que la pérdida por sobreconsumo, es más eficiente darlo gratis y financiarlo con impuestos. Regla: gratis cuando los costes de transacción son altos.' }
      ] },
      { k: 'table', h: 'Sistemas de racionamiento', cols: ['Sistema', 'Ventaja', 'Desventajas'], items: [
        { c: ['**Provisión uniforme** (todos lo mismo)', 'Ahorra costes de transacción', 'Unos consumen de menos y otros de más; quien quiere más lo compra en el privado y aumentan los costes de transacción'], n: 'Para limitar el sobreconsumo, el Estado raciona. Provisión uniforme, todos reciben lo mismo: ahorra costes de transacción, pero unos consumen de menos y otros de más, y quien quiere más lo compra en el privado, con lo que aumentan los costes de transacción.' },
        { c: ['**Colas** (orden de llegada)', 'Los beneficiarios no son necesariamente los más ricos', 'Benefician a quien tiene más tiempo libre; se malgasta tiempo'], n: 'Colas, por orden de llegada: los beneficiarios no son necesariamente los más ricos, pero benefician a quien tiene más tiempo libre, y se malgasta tiempo.' }
      ] }
    ] },
    { title: '4. Condición de eficiencia: suma vertical', scenes: [
      { k: 'compare', h: 'Bien privado frente a bien público', cols: ['Bien privado', 'Bien público'], items: [
        { l: 'Eficiencia', c: ['MgRT = MgRSᴬ = MgRSᴮ', '**MgRT = MgRSᴬ + MgRSᴮ**'], n: 'La condición de eficiencia. Con un bien privado, la MgRT es igual a la MgRS de cada uno: cada uno consume su cantidad al mismo precio. Con un bien público, todos consumen la misma cantidad, así que se suman las disposiciones a pagar: la MgRT igual a la suma de las MgRS.' },
        { l: 'Demanda de mercado', c: ['Suma **horizontal** de demandas **directas** (a cada precio, sumo cantidades)', 'Suma **vertical** de demandas **inversas** (a cada cantidad, sumo disposiciones a pagar)'], n: 'Por eso la demanda de mercado de un bien privado es la suma horizontal de demandas directas: a cada precio, sumo cantidades. La de un bien público es la suma vertical de demandas inversas: a cada cantidad, sumo disposiciones a pagar. Equivale a cortar la curva de demanda colectiva con la oferta.' }
      ] },
      { k: 'idea', label: 'La analogía del robot aspirador', text: 'Si tú y tu compañero de piso pagaríais **30 €** y **20 €** al mes por un robot compartido, la casa lo valora en **50 €**. Merece la pena si cuesta menos de 50 €, aunque a ninguno de los dos solo le compensara.', src: 'Tus apuntes · Tema 10',
        n: 'La analogía de tus apuntes: si tú y tu compañero de piso pagaríais 30 y 20 euros al mes por un robot aspirador compartido, la casa lo valora en 50. Merece la pena si cuesta menos de 50 euros, aunque a ninguno de los dos solo le compensara.' },
      { k: 'example', label: 'Práctica 6 · ejercicio 1: el quitanieves de Andorra', given: 'TC = 12q (MgC = 12) · Laia: qᴸ = 6 − p/3 · Adel: qᴬ = 3 − p/2', items: [
        { t: 'Pasa a inversa (p en función de q)', d: 'Laia: **p = 18 − 3q** · Adel: **p = 6 − 2q**', n: 'El ejercicio 1 de la Práctica 6: el quitanieves de Andorra. El coste es 12 por hora. Las demandas vienen en forma directa; el primer paso es pasarlas a inversa. Laia: q igual a 6 menos p entre 3; despejando, p igual a 18 menos 3q. Adel: p igual a 6 menos 2q.' },
        { t: '1. ¿Qué tipo de bien es?', d: 'La plaza limpia es un **bien común** para ambos porque **no es excluible**: si se limpia, la disfrutan los dos', n: 'Primera pregunta: la plaza limpia es un bien común para ambos porque no es excluible. Si se limpia, la disfrutan los dos. Así lo resuelven tus apuntes.' }
      ] },
      { k: 'calc', h: 'Quitanieves · por separado', items: [
        { d: 'Laia sola', t: '18 − 3q = 12 → **q = 2** · CSᴸ = ½·2·6 = **6**', n: 'Por separado. Laia compra donde su disposición a pagar iguala al coste: 18 menos 3q igual a 12, q igual a 2. Su excedente: un medio por 2 por 6, 6.' },
        { d: 'Adel solo', t: '6 − 2q = 12 no tiene solución positiva → **compra 0**', n: 'Adel: 6 menos 2q igual a 12 no tiene solución positiva. Su disposición máxima, 6, no llega a 12, así que no compra nada.' },
        { d: 'Pero Adel disfruta las 2 horas de Laia', t: 'CSᴬ = área bajo su demanda de 0 a 2 = 6·2 − 2² = **8**', n: 'Pero Adel disfruta gratis las dos horas de Laia. Su excedente es el área bajo su demanda de 0 a 2: 6 por 2 menos 2 al cuadrado, 8. ¡Más que Laia, que es quien paga!' }
      ], res: '¡Adel es un **polizón**!' },
      { k: 'graph', h: 'Quitanieves · suma vertical', ax: { x: [0, 6], y: [0, 26], xl: 'q (horas)', yl: 'p', xt: [[2, '2'], [2.4, '2,4'], [3, '3']], yt: [[12, '12'], [24, '24']] },
        items: [
          { g: [{ ln: [[0, 18], [6, 0]], c: 'tc', w: 2.5, lab: 'Laia: 18 − 3q', at: [5.2, 2.4], dx: 6 }, { ln: [[0, 6], [3, 0]], c: 'violet', w: 2.5, lab: 'Adel: 6 − 2q', at: [1.6, 2.8], dx: 10 }], t: 'Las dos demandas inversas.', n: 'Lo vemos en el gráfico. Las dos demandas inversas: Laia, 18 menos 3q, y Adel, 6 menos 2q, que llega a cero en 3 horas.' },
          { g: [{ ln: [[0, 24], [3, 9], [6, 0]], c: 'ink', w: 3.5, lab: 'colectiva', at: [0.2, 24], dx: 10, dy: 0 }], t: 'Suma **vertical**: 24 − 5q hasta q = 3; después, solo Laia.', n: 'La demanda colectiva es la suma vertical: a cada cantidad, sumamos las disposiciones a pagar. Hasta 3 horas, 18 menos 3q más 6 menos 2q: 24 menos 5q. A partir de 3, Adel ya no valora más horas y solo queda Laia, 18 menos 3q. Por eso tiene un quiebro en q igual a 3.' },
          { g: [{ ln: [[0, 12], [6, 12]], c: 'red', w: 2.5, lab: 'MgC = 12', at: [6, 12], dx: -60, dy: -8 }, { pt: [2, 12], c: 'tc', lab: 'Laia sola', dx: -60, dy: 18 }, { pt: [2.4, 12], c: 'ink', guide: true, lab: 'eficiente', dx: 8, dy: -10 }], t: 'Eficiente: 24 − 5q = 12 → **q = 2,4**.', n: 'Lo eficiente: la colectiva corta al coste marginal, 24 menos 5q igual a 12, en q igual a 12 entre 5: 2,4 horas. Por separado solo se limpiaban 2.' }
        ] },
      { k: 'calc', h: 'Quitanieves · colectivamente', items: [
        { d: 'Demanda colectiva', t: 'Pᴰ = 24 − 5q si q ≤ 3 · 18 − 3q si q > 3', n: 'Colectivamente: la demanda colectiva por tramos, 24 menos 5q hasta 3 horas, y 18 menos 3q después.' },
        { d: 'Eficiente', t: '24 − 5q = 12 → **q = 12/5 = 2,4 horas**', n: 'Lo eficiente: 2,4 horas.' },
        { d: 'Excedente total', t: 'CS = ½·2,4·(24 − 12) = **14,4** → **7,2** a cada uno si se reparte a partes iguales', n: 'El excedente total, un medio por 2,4 por 12: 14,4, que repartido a partes iguales da 7,2 a cada uno.' }
      ], res: 'Por separado: 2 horas; eficiente: 2,4. La **suboferta** viene del polizón', outro: 'La moraleja: por separado se limpian 2 horas; lo eficiente son 2,4. La suboferta viene del problema del polizón.' }
    ] },
    { title: '5. Práctica 6 · teoría', scenes: [
      Q('V/F: Si se dan gratis, los bienes privados con demanda elástica causan más pérdida de bienestar que los inelásticos.', '**Verdadero**: con demanda elástica, al bajar el precio a cero la cantidad (y el sobreconsumo) se dispara.', { rv: true }),
      M('¿Qué NO es verdad de un bien público puro?', ['Es no rival', 'Es no excluible', 'Solo lo suministra el sector público', 'Su coste marginal de uso es casi nulo'], 2, '**(C)**: que un bien sea público no dice quién lo ofrece.'),
      M('La provisión uniforme entre consumidores distintos lleva a…', ['Eficiencia de Pareto', 'Colas', 'Sobreconsumo de algunos y subconsumo de otros', 'Más costes de exclusión'], 2, '**(C)**.')
    ] },
    { title: 'Repaso', scenes: [
      { k: 'list', h: 'Receta del ejercicio de bien público', num: true, items: [
        { t: 'Pasa cada demanda a **inversa**', d: 'p en función de q', n: 'La receta de tus apuntes para el ejercicio de bien público. Uno: pasa cada demanda a inversa, p en función de q.' },
        { t: 'Súmalas en **vertical**, por tramos', d: 'ojo cuando una llega a cero', n: 'Dos: súmalas en vertical, por tramos, con cuidado cuando una llega a cero.' },
        { t: 'Iguala al **MgC**', n: 'Tres: iguala al coste marginal.' },
        { t: 'Compara con lo que compraría cada uno solo', d: 'y detecta al polizón', x: true, n: 'Y un cuarto paso que yo añadiría: compara con lo que compraría cada uno solo, para detectar al polizón.' }
      ] },
      { k: 'recap', core: 'Bienes públicos', items: [
        { t: 'Puro: no rival y no excluible', n: 'Recapitulamos. Bien público puro: no rival y no excluible.' },
        { t: 'Polizón → suboferta', n: 'El polizón provoca suboferta.' },
        { t: 'Privado, común, club, público puro', n: 'Los cuatro tipos de bienes.' },
        { t: 'Gratis: sobreconsumo, peor con demanda elástica', n: 'Dar gratis un bien privado causa sobreconsumo, peor con demanda elástica.' },
        { t: 'Suma vertical: MgRT = MgRSᴬ + MgRSᴮ', n: 'Y la suma vertical de disposiciones a pagar. En la próxima clase, las externalidades.' }
      ] }
    ] }
  ]
});
}
