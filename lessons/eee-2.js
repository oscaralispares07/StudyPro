{
const { Q, M } = A.LX;
A.lesson('eee', 2, {
  short: 'Comportamiento reciente',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Entorn Econòmic Espanyol · Lección 2', h: 'Comportamiento reciente de la economía española', sub: 'Comportament recent', meta: 'Crisis 2008-13 · recuperación 2014-19 · Covid 2020 · pospandemia 2021-25 · Práctica 1 resuelta',
        intro: 'Segunda clase: el comportamiento reciente de la economía española, en catalán comportament recent. Cuatro etapas: la crisis de 2008 a 2013, la recuperación de 2014 a 2019, la Covid en 2020 y la pospandemia.' },
      { k: 'idea', label: 'En una frase', text: 'La crisis 2008-13 fue **financiera, económica y de deuda soberana** a la vez, agravada por los desequilibrios del boom; la recuperación 2014-19 la impulsaron el **BCE**, el **«viento de cola»** y la **devaluación interna**, con la demanda interna como motor y, por primera vez, sin que el sector exterior restara; tras la Covid, los motores han sido el **consumo** y las **exportaciones de servicios**.', src: 'Tus apuntes · L2',
        n: 'La lección en una frase. La crisis de 2008 a 2013 fue financiera, económica y de deuda soberana a la vez, agravada por los desequilibrios del boom. La recuperación de 2014 a 2019 la impulsaron el BCE, el viento de cola y la devaluación interna, con la demanda interna como motor y, por primera vez, sin que el sector exterior restara. Y tras la Covid, los motores han sido el consumo y las exportaciones de servicios.' },
      { k: 'list', h: 'Las tres preguntas para cada etapa', num: true, items: [
        { t: '¿Por qué pasa?', n: 'Para cada etapa el profesor pregunta lo mismo. Uno: por qué pasa.' },
        { t: 'Patrón de crecimiento', d: 'qué componentes de la demanda tiran', n: 'Dos: el patrón de crecimiento, qué componentes de la demanda tiran.' },
        { t: 'Desequilibrios', d: 'empleo/paro, inflación, saldo exterior, déficit y deuda pública', n: 'Y tres: cómo se comportan los desequilibrios: empleo y paro, inflación, saldo exterior, y déficit y deuda pública.' }
      ] }
    ] },
    { title: 'La tabla resumen', scenes: [
      { k: 'table', h: 'España: tasa media anual (%)', cols: ['', '1994-07', '2008-13', '2014-19', '2020', '2021-25'], items: [
        { c: ['Consumo privado', '3,4', '−2,0', '2,2', '−12,1', '4,0'] },
        { c: ['Consumo público', '3,4', '0,6', '1,3', '3,5', '2,9'] },
        { c: ['FBK (inversión)', '6,0', '−7,9', '5,8', '−11,9', '5,0'] },
        { c: ['**Demanda interna**', '4,0', '−3,0', '**2,7**', '−9,0', '4,0'] },
        { c: ['Exportaciones', '7,5', '1,8', '4,0', '−20,1', '7,3'] },
        { c: ['Importaciones', '9,0', '−4,1', '4,4', '−15,1', '6,4'] },
        { c: ['**PIB**', '**3,5**', '**−1,3**', '**2,6**', '**−10,9**', '**4,4**'], n: 'La tabla resumen de tus apuntes. Si te la aprendes, sabrás leer cualquier cuadro del examen. Arriba, los componentes de la demanda: consumo privado, consumo público, inversión, demanda interna, exportaciones e importaciones. El PIB: 3,5 en el boom, menos 1,3 en la crisis, 2,6 en la recuperación, menos 10,9 en 2020 y 4,4 tras la pandemia.' },
      ] },
      { k: 'table', h: 'España: los desequilibrios', cols: ['', '1994-07', '2008-13', '2014-19', '2020', '2021-25'], items: [
        { c: ['Empleo (%)', '3,2', '−2,8', '2,3', '−4,4', '2,9'] },
        { c: ['Tasa de paro (nivel medio)', '14,9', '20,2', '18,8', '15,5', '12,4'] },
        { c: ['Precios de consumo', '3,2', '2,1', '0,6', '−0,3', '4,1'] },
        { c: ['Saldo cuenta corriente (% PIB)', '−3,3', '−2,4', '2,7', '1,2', '3,0'] },
        { c: ['Saldo AAPP (% PIB)', '−1,7', '−9,0', '−4,0', '−9,9', '−4,0'], n: 'Abajo, los desequilibrios: empleo, paro, precios, saldo por cuenta corriente y saldo de las administraciones públicas. Volveremos a cada columna.' }
      ] },
      { k: 'idea', label: 'Truco de lectura', text: '**Si la demanda interna crece más que el PIB, la demanda externa neta resta** (y al revés). 2014-19: DI 2,7 y PIB 2,6 → el exterior casi no restó (−0,1). 2008-13: DI −3,0 y PIB −1,3 → el exterior **sumó** (las importaciones se hundieron).', src: 'Tus apuntes · L2',
        n: 'Y el truco de lectura más útil: si la demanda interna crece más que el PIB, la demanda externa neta resta, y al revés. En 2014-19 la interna creció 2,7 y el PIB 2,6: el sector exterior casi no restó, menos 0,1. En 2008-13 la interna cayó 3,0 y el PIB solo 1,3: el sector exterior sumó, porque las importaciones se hundieron.' },
      { k: 'idea', label: 'Tutorial: por qué funciona el truco', text: 'PIB = DI + (X − M). Si la DI "explica" más crecimiento del que tuvo el PIB, la diferencia la tuvo que quitar el sector exterior.', x: true,
        n: 'Por qué funciona, por si te lo preguntas: el PIB es la demanda interna más exportaciones menos importaciones. Si la demanda interna explica más crecimiento del que tuvo el PIB, la diferencia la tuvo que quitar el sector exterior.' }
    ] },
    { title: '1. La crisis 2008-2013', scenes: [
      { k: 'flow', h: '¿Por qué sufrió España una crisis tan severa?', vert: true, items: [
        { s: '1', t: 'Crisis financiera internacional (2008)', d: 'Cae el crecimiento mundial y las exportaciones', n: 'Por qué sufrió España una crisis tan severa. En cadena. Uno: la crisis financiera internacional de 2008. Cae el crecimiento mundial y las exportaciones.' },
        { s: '2', t: 'Se cierran los mercados financieros', d: 'Los bancos habían financiado el boom con **deuda exterior** (crédito ≫ depósitos) y no pueden refinanciarla', n: 'Dos: se cierran los mercados financieros. Los bancos españoles habían financiado el boom con deuda exterior, el crédito crecía mucho más que los depósitos, y no pueden refinanciarla.' },
        { s: '3', t: 'La construcción se paraliza', d: 'Sin crédito y con menos demanda: las viviendas iniciadas se desploman', n: 'Tres: sin crédito y con menos demanda, la construcción se paraliza. Las viviendas iniciadas se desploman.' },
        { s: '4', t: 'Pérdidas en los bancos', d: 'Morosidad + caída del precio de la vivienda. Grave: construcción y promoción llegaron a ~**60 % del crédito** total', n: 'Cuatro: morosidad y caída del precio de la vivienda causan pérdidas en los bancos. Era grave porque el crédito a la construcción y la promoción inmobiliaria llegó a ser cerca del 60 por ciento del crédito total.' }
      ] },
      { k: 'cards', h: '¿Por qué la Eurozona empeoró en 2010-12 si el mundo ya se recuperaba?', cols: 3, items: [
        { t: 'Déficit disparado', d: 'La crisis, las medidas y el **rescate de bancos con dinero público** disparan el déficit en la periferia: mucha deuda emitida', n: 'En 2010, Estados Unidos, los emergentes y los estímulos fiscales ya sacaban al mundo de la crisis. ¿Por qué empeoró la Eurozona? Primero: la crisis, las medidas para combatirla y el rescate de bancos con dinero público dispararon el déficit público, sobre todo en la periferia. Los Estados emitieron mucha deuda.' },
        { t: 'El diseño de la UEM', d: 'Sin política monetaria ni tipo de cambio, sin unión fiscal, BCE que no financia: los mercados dudan → **prima de riesgo** disparada en 2012', n: 'Segundo: el diseño de la UEM. Sin política monetaria ni tipo de cambio propios, sin unión fiscal y con un BCE que no puede financiar a los Estados, los mercados dudaron de que la periferia pudiera pagar. Le exigían tipos altísimos: la prima de riesgo, el diferencial con el bono alemán a 10 años, se disparó en 2012.' },
        { t: 'Círculo vicioso banco-soberano', d: 'Los bancos tenían mucha deuda de su propio país: se duda también de ellos. Casi rompe el euro a mediados de 2012', c: 'err', n: 'Y tercero: como los bancos tenían mucha deuda pública de su propio país, se dudó también de los bancos. El círculo vicioso banco-soberano casi rompe el euro a mediados de 2012.' }
      ], outro: 'Resumen: crisis financiera, más económica, más de deuda soberana, más los desequilibrios acumulados en la expansión anterior: endeudamiento privado, dependencia de financiación externa, pérdida de competitividad y burbuja inmobiliaria.' }
    ] },
    { title: '2. La recuperación 2014-2019', scenes: [
      { k: 'list', h: '¿Qué factores la hicieron posible?', num: true, items: [
        { t: 'El BCE: «whatever it takes»', d: 'Draghi, julio 2012: bajan las primas de riesgo y se evita la ruptura', n: 'Desde finales de 2013 España creció más que la Eurozona: 2,6 frente a 1,9 de la UE-15. ¿Gracias a qué? Uno: el BCE. Haremos todo lo necesario para salvar el euro, el whatever it takes de Draghi, en julio de 2012. Bajaron las primas de riesgo y se evitó la ruptura.' },
        { t: 'Política monetaria ultraexpansiva', d: 'Tipos en mínimos (depósito negativo) y compras masivas de deuda (**APP**, quantitative easing)', n: 'Dos: política monetaria ultraexpansiva. Tipos en mínimos, con el tipo de depósito negativo, y compras masivas de deuda, el programa APP o quantitative easing. Mucha liquidez y crédito barato.' },
        { t: '«Viento de cola»', d: 'Petróleo barato (2014-16) y euro depreciado frente al dólar', n: 'Tres: el viento de cola. Caída del precio del petróleo entre 2014 y 2016, y depreciación del euro frente al dólar.' },
        { t: 'Devaluación interna', d: 'Bajan los **CLU** (moderación salarial, destrucción de empleo, productividad) → competitividad', n: 'Cuatro: devaluación interna. Bajaron los costes laborales unitarios, por moderación salarial, destrucción de empleo y mejora de productividad. Más competitividad exterior: las exportaciones españolas ya crecieron más que las de Alemania, Francia, Reino Unido o Italia en 2008-13.' },
        { t: 'Reformas y política fiscal (BdE 2017)', d: 'Reforma laboral 2012, saneamiento bancario, pensiones, reglas fiscales; fiscal expansiva en 2015-16', n: 'Y cinco, según el Banco de España: reformas estructurales en la recesión, la reforma laboral de 2012, el saneamiento bancario, pensiones y reglas fiscales, y una política fiscal expansiva en 2015 y 2016.' }
      ] },
      { k: 'table', h: 'Pregunta estrella: el patrón de crecimiento 2014-19', cols: ['Componente', 'Cómo y por qué'], items: [
        { c: ['Consumo privado ↑ (2,2 %)', 'Empleo y renta (**efecto renta**), tipos bajos y crédito, patrimonio (**efecto riqueza**), desaparece el **ahorro por precaución**. Menos que antes de la crisis: hogares aún endeudados (**desapalancamiento**)'], n: 'La pregunta estrella: el patrón de crecimiento de 2014 a 2019. La demanda interna fue el motor y, a diferencia de otras expansiones, la demanda externa neta prácticamente no restó: funcionaron los dos motores a la vez. El Banco de España la llama una recuperación equilibrada e intensiva en empleo. Componente a componente. Consumo privado, 2,2: más empleo y renta, el efecto renta; tipos bajos y acceso al crédito; mejora del patrimonio, el efecto riqueza; y desaparece el ahorro por precaución. Crece menos que antes de la crisis porque los hogares seguían endeudados: desapalancamiento.' },
        { c: ['Consumo público ↑ (1,3 %)', 'Se abandona la austeridad: se relaja la contratación pública'], n: 'Consumo público, 1,3: se abandona la austeridad y se relajan las restricciones a la contratación pública.' },
        { c: ['Inversión (FBK) ↑ (5,8 %)', 'Tipos bajos + expectativas + rentabilidad + crédito: bienes de equipo y construcción'], n: 'Inversión, 5,8: tipos bajos, mejores expectativas, rentabilidad esperada y crédito. Crece en bienes de equipo y en construcción.' },
        { c: ['Exportaciones ↑ (4,0 %)', 'Competitividad (devaluación interna), internacionalización, inestabilidad de otros destinos turísticos, euro depreciado'], n: 'Exportaciones, 4,0: competitividad por la devaluación interna, internacionalización de las empresas, inestabilidad de otros destinos turísticos y euro depreciado.' },
        { c: ['Importaciones ↑ (4,4 %)', 'Suben con la demanda, pero las exportaciones las compensan'], n: 'E importaciones, 4,4: suben con la demanda, pero las exportaciones las compensan.' }
      ] },
      { k: 'cards', h: '¿Cómo se comportaron los desequilibrios?', cols: 2, items: [
        { t: 'Empleo y paro', d: 'Empleo +2,3 % anual (casi como el PIB), sobre todo **temporal**. El paro baja desde el 26 % de 2013, pero sigue muy alto (media 18,8 %)', n: 'Los desequilibrios en 2014-19. Empleo y paro: el empleo crece un 2,3 por ciento anual, casi tanto como el PIB, sobre todo temporal. El paro baja desde el 26 por ciento de 2013, pero sigue muy alto, de media 18,8, sobre todo en jóvenes, mayores y poco cualificados.' },
        { t: 'Inflación', d: 'Muy baja e incluso negativa (media 0,6 %): petróleo barato y moderación salarial', n: 'Inflación: muy baja e incluso negativa algunos años, media 0,6, por el petróleo y la moderación salarial.' },
        { t: 'Saldo exterior', d: '**Superávit** por cuenta corriente (2,7 %) **sin devaluar la moneda**. La PIIN deudora baja algo, pero sigue en torno a −80 % del PIB', c: 'hi', n: 'Saldo exterior: superávit por cuenta corriente, 2,7 por ciento de media, pese a la reactivación de la demanda y sin devaluar la moneda, a diferencia de recuperaciones anteriores. Permite reducir algo la posición de inversión internacional neta deudora, que sigue en torno a menos 80 por ciento del PIB.' },
        { t: 'Saldo público', d: 'Déficit de ~−7 % (2013) a ~−2,5 % (2018-19): crecimiento, ajustes de 2012, menos intereses. Deuda ~100 % del PIB', n: 'Saldo público: el déficit baja de menos 7 en 2013 a menos 2,5 en 2018-19, por el crecimiento, los ajustes de 2012 y la menor carga de intereses. La deuda baja poco y sigue cerca del 100 por ciento del PIB.' }
      ], outro: 'Los límites, según el Banco de España: paro aún alto, gran posición deudora exterior, deuda pública y déficit estructural elevados, ineficiencias en los mercados de trabajo y de bienes, envejecimiento, y productividad baja.' },
      M('La recuperación 2014-19…', ['Se basó en una política restrictiva del BCE', 'Tuvo una inflación alta', 'Fue intensiva en creación de empleo', 'Solo tuvo factores externos'], 2, '**c)**. La política del BCE fue expansiva, la inflación muy baja, y hubo factores internos como la devaluación interna.', { nq: 'Del test de la actividad evaluable: la recuperación de 2014 a 2019.' })
    ] },
    { title: '3. La Covid-19 (2020)', scenes: [
      { k: 'compare', h: '¿Por qué cayó tanto la economía en 2020? Un shock exógeno doble', cols: ['Shock de oferta', 'Shock de demanda'], items: [
        { l: '1', c: ['Interrupción de las **cadenas globales de valor**', 'Cae la demanda **interna**: confinamiento, rentas, incertidumbre'], n: 'La pandemia fue un shock exógeno: no viene de desequilibrios económicos previos. Y provocó a la vez un shock de oferta y uno de demanda. Oferta: interrupción de las cadenas globales de valor. Demanda: cae la demanda interna por el confinamiento, la caída de rentas y la incertidumbre.' },
        { l: '2', c: ['Alteración del comercio', 'Cae la demanda **externa**: restricciones a la movilidad'], n: 'Oferta: alteración del comercio. Demanda: cae la demanda externa por las restricciones a la movilidad.' },
        { l: '3', c: ['Suspensión de actividades con riesgo de contagio (viajes, hostelería)', ''], n: 'Y oferta: suspensión de actividades con riesgo de contagio, como viajes y hostelería. Lo que la diferencia de crisis anteriores: su causa es sanitaria y exógena, y al obligar a confinar impidió producir y consumir a la vez.' }
      ] },
      { k: 'idea', label: '¿Por qué España fue de las más afectadas? (−10,9 % vs −6,5 % UE-15)', text: 'Por el **gran peso del turismo, la hostelería, el comercio y el ocio**, actividades basadas en el **contacto**, y de las **pymes**.',
        n: '¿Por qué España fue de las más afectadas de Europa, con menos 10,9 frente a menos 6,5? Por el gran peso del turismo, la hostelería, el comercio y el ocio, actividades basadas en el contacto, y de las pymes. Cuidado en el test: el shock simultáneo de oferta y demanda lo sufrieron todos los países; lo específico de España es su estructura productiva.' },
      { k: 'table', h: '2020: componente a componente', cols: ['2020', 'Comportamiento'], items: [
        { c: ['Demanda interna ↓ (−9,0)', 'El consumo público sube (sanidad, +3,5) pero no evita el hundimiento del consumo privado (−12,1) y la inversión (−11,9)'], n: '2020 componente a componente. La demanda interna cae un 9: el consumo público sube por el gasto sanitario, pero no evita el hundimiento del consumo privado y la inversión.' },
        { c: ['Demanda externa neta ↓', '**Negativa**, a diferencia de otras crisis: exportaciones (turismo) −20,1 > importaciones −15,1'], n: 'La demanda externa neta es negativa, a diferencia de otras crisis: las exportaciones, turismo, cayeron más que las importaciones.' },
        { c: ['Empleo', 'Caída «aparente» pequeña (−4,4) por la «hibernación» con los **ERTE**; paro al 15,5 %'], n: 'El empleo tiene una caída aparente pequeña, menos 4,4, gracias a la hibernación del empleo con los ERTE. El paro sube al 15,5.' },
        { c: ['Inflación', 'Negativa (−0,3): demanda débil + petróleo barato'], n: 'Inflación negativa, por demanda débil y petróleo barato.' },
        { c: ['Saldo exterior', 'Superávit menor (1,2 %) por el desplome del turismo'], n: 'El superávit exterior se reduce al 1,2 por el desplome del turismo.' },
        { c: ['Déficit y deuda ↑', 'Estabilizadores + sanidad + ERTE: déficit −9,9 %, deuda ~120 %'], n: 'Y déficit y deuda se disparan: menos 9,9 de déficit y deuda en torno al 120 por ciento del PIB.' }
      ] },
      { k: 'calc', h: 'Ejercicio extra 7 / examen: ¿aportó la demanda externa en 2020?', given: 'Cpriv −12,0 · Cpúb 3,3 · FBK −9,5 · DI −8,9 · X −20,2 · M −15,0 · PIB −10,8', items: [
        { d: 'Compara PIB y DI', t: 'PIB −10,8 cae más que DI −8,9', n: 'Un verdadero de examen real: en 2020 la aportación de la demanda externa neta fue negativa. Con los datos que dan: el PIB cae un 10,8 y la demanda interna un 8,9. El PIB cae más.' },
        { d: 'Aportación de la DE', t: '−10,8 − (−8,9) = **−1,9 puntos**', n: 'Así que la demanda externa neta restó unos 1,9 puntos.' },
        { d: 'Por qué', t: 'X (−20,2, turismo) cayó más que M (−15,0)', n: 'Porque las exportaciones, con el desplome del turismo, cayeron más que las importaciones. Al contrario que en otras crisis, en las que el sector exterior amortiguaba la caída.' }
      ], res: '**VERDADERO**: la demanda externa neta restó ≈ 1,9 puntos' }
    ] },
    { title: '4. Pospandemia (2021-2025)', scenes: [
      { k: 'cards', h: '¿Qué permitió superar la pandemia? (además de la vacunación)', cols: 3, items: [
        { t: 'Fiscal muy expansiva', d: 'Mucho mayor que en 2008-10: ayudas directas, ERTE, moratorias, avales **ICO**', n: '¿Qué permitió superar la pandemia? La vacunación y tres políticas. Una: política fiscal muy expansiva, mucho mayor que en 2008-10: ayudas directas, ERTE, moratorias fiscales y avales públicos del ICO.' },
        { t: 'Monetaria superexpansiva', d: 'El BCE lanza el **PEPP**: compras masivas de deuda pública y privada + financiación barata a los bancos', n: 'Dos: política monetaria superexpansiva. El BCE lanza el PEPP, compras masivas de deuda pública y privada, y financiación abundante y barata a los bancos.' },
        { t: 'Next Generation EU', d: '750.000 M€ (~390.000 subvenciones y garantías, 360.000 préstamos); núcleo: **Mecanismo de Recuperación y Resiliencia**; deuda **mancomunada** de la UE (novedad histórica)', c: 'hi', n: 'Y tres: el Next Generation EU. 750.000 millones de euros, unos 390.000 en subvenciones y garantías y 360.000 en préstamos. Su núcleo es el Mecanismo de Recuperación y Resiliencia, y se financia con deuda emitida de forma mancomunada por la UE: una novedad histórica.' }
      ], outro: 'La guerra de Ucrania en 2022 y la subida de tipos frenaron a Europa, pero España fue de las menos afectadas: menos peso de la industria, menos dependencia del gas ruso y más renovables. Crece por encima de la UE desde 2021: 2,8 por ciento en 2025 frente a 1,5.' },
      M('El BCE frente a la pandemia…', ['Lanzó compras masivas de deuda pública y privada (PEPP)', 'Lanzó el NGEU', 'Dijo «whatever it takes»', 'Subió tipos para incentivar la inversión'], 0, '**a)**. El NGEU es de la UE; el «whatever it takes» es de 2012; subir tipos no incentiva la inversión.'),
      { k: 'list', h: 'El patrón tras la pandemia (PIB 4,4 % medio 2021-25)', items: [
        { t: 'Consumo privado', d: 'Gasto aplazado (**ahorro embalsado**) y empleo; luego se modera (inflación, tipos). En 2025, principal motor (+3,3 %): empleo, **población (inmigración)**, salarios, menos inflación', n: 'El patrón de crecimiento tras la pandemia: consumo, privado y público, y exportaciones, sobre todo de servicios. El consumo privado se recupera por el gasto aplazado, el ahorro embalsado, y el empleo; luego se modera por la inflación y la subida de tipos. En 2025 vuelve a ser el principal motor, con empleo, crecimiento de la población por inmigración, salarios y menos inflación.' },
        { t: 'Consumo público', d: 'Medidas contra la inflación compensan menos gasto sanitario; en 2025 se modera (nuevas reglas fiscales UE)', n: 'El consumo público: las medidas contra la inflación, subvenciones a energía y alimentos, compensan la caída del gasto sanitario; en 2025 se modera por las nuevas reglas fiscales.' },
        { t: 'Inversión', d: 'Atonía en 2022-23 (guerra, energía, tipos); en 2025 lo que más crece (+5,8 %): bajada de tipos y fondos NGEU', n: 'La inversión: atonía en 2022 y 2023 por la guerra, la energía cara y los tipos; en 2025 es lo que más crece, por la bajada de tipos y los fondos NGEU.' },
        { t: 'Demanda externa neta', d: 'Muy positiva en 2021-24 (servicios turísticos y no turísticos). En **2025 restó 0,8 puntos**: crecimiento «menos equilibrado» (CES); la DI aportó 3,6', n: 'Y la demanda externa neta: muy positiva en 2021-24 gracias a las exportaciones de servicios turísticos y no turísticos. Pero en 2025 restó 0,8 puntos, porque las importaciones crecieron mucho: un crecimiento menos equilibrado, según el CES, con la demanda interna aportando 3,6 puntos.' }
      ] },
      { k: 'table', h: 'Los desequilibrios pospandemia', cols: ['Desequilibrio', 'Resultado'], items: [
        { c: ['Paro', 'Mucho empleo pero el paro baja **despacio**: crece la población activa por **inmigración** (+1,5 millones desde 2022, 80 % inmigrantes). 10,5 % en 2025, el más bajo desde 2007'], n: 'Los desequilibrios. Paro: se crea mucho empleo pero el paro baja despacio, porque crece la población activa por la inmigración: desde 2022 la población ha crecido en más de un millón y medio, el 80 por ciento inmigrantes. 10,5 por ciento en 2025, el más bajo desde 2007.' },
        { c: ['Inflación', 'Energía + cuellos de botella + demanda + euro depreciado → **pico en 2022** (~8-10 %). El BCE sube tipos; en 2023-25 se acerca al 2 %'], n: 'Inflación: energía cara, cuellos de botella, recuperación de la demanda y euro depreciado llevan a un pico en 2022, del 8 al 10 por ciento. El BCE sube tipos y en 2023-25 se acerca al objetivo del 2.' },
        { c: ['Saldo exterior', 'Superávit de servicios + fondos NGEU: **capacidad de financiación** máxima (4,3 % en 2024, 4,0 % en 2025), cada año desde 2012. PIIN ~−50 % (mínimos de 20 años)'], n: 'Saldo exterior: el superávit de servicios, sumado a la cuenta de capital con los fondos NGEU, lleva la capacidad de financiación a máximos: 4,3 en 2024 y 4,0 en 2025. España tiene capacidad de financiación cada año desde 2012, y la posición deudora baja a mínimos de 20 años, en torno a menos 50.' },
        { c: ['Saldo público', 'Déficit 2,4 % en 2025 (Eurozona 2,9 %). Deuda **100,7 %** del PIB (Eurozona 87,4 %)'], n: 'Saldo público: ciclo expansivo, menos gasto sanitario y más ingresos, por la inflación y los impuestos extraordinarios a banca y energéticas. El déficit baja al 2,4 en 2025, por debajo de la Eurozona. Pero la deuda sigue alta: 100,7 por ciento del PIB, por encima de la Eurozona.' }
      ], outro: 'Retos pendientes según el CES de 2026: vivienda, productividad e inversión, y reducir la deuda pública.' }
    ] },
    { title: '5. Práctica 1: cuadro macroeconómico 2013-2019', scenes: [
      { k: 'table', h: 'Datos (miles de millones €)', cols: ['', '2013', '2019 corrientes', '2019 constantes 2013'], items: [
        { c: ['Consumo privado', '600,8', '714,5', '685,6'] }, { c: ['Consumo público', '203,2', '235,0', '219,0'] },
        { c: ['FBK', '175,7', '259,4', '245,2'] }, { c: ['Exportaciones', '336,4', '434,8', '424,0'] },
        { c: ['Importaciones', '296,2', '398,2', '383,6'], n: 'La Práctica 1: un cuadro macroeconómico de 2013 y 2019, en miles de millones. Para 2019 hay dos columnas: a precios corrientes y a precios constantes de 2013. La regla de tus apuntes: para crecimientos reales, precios constantes; para pesos, saldos y apertura de un año, precios corrientes.' }
      ] },
      { k: 'calc', h: 'a) a e) Agregados, saldo y apertura', items: [
        { d: 'a) PIB = C + G + FBK + X − M', t: '2013: **1.019,9** · 2019: **1.245,5** (corrientes)', n: 'a: el PIB por el lado de la demanda, consumo privado más público más inversión más exportaciones menos importaciones. 1.019,9 en 2013 y 1.245,5 en 2019.' },
        { d: 'b) Demanda interna = C + G + FBK', t: '**979,7** y **1.208,9**', n: 'b: la demanda interna, 979,7 y 1.208,9.' },
        { d: 'c-d) Demanda externa neta = X − M', t: '**40,2** y **36,6**: superávit de bienes y servicios', n: 'c y d: la demanda externa neta, exportaciones menos importaciones: 40,2 y 36,6. Superávit ambos años. ¿Es la balanza comercial? No: esa es solo bienes, y aquí hay servicios mezclados. ¿Es la cuenta corriente? Tampoco: le faltan las rentas primarias y secundarias.' },
        { d: 'e) CAE = (X + M) / PIB × 100', t: '2013: **62,0 %** · 2019: **66,9 %** → se abre más', n: 'e: el coeficiente de apertura, exportaciones más importaciones entre PIB: 62 por ciento en 2013 y 66,9 en 2019. La economía se abre más.' }
      ] },
      { k: 'calc', h: 'f) Tasas acumulativas 2013-19 (constantes, n = 6)', items: [
        { d: 'Consumo privado', t: '(685,6 / 600,8)^(1/6) − 1 = **2,2 %**', n: 'f: las tasas anuales acumulativas, con precios constantes y n igual a 6. Consumo privado: 685,6 entre 600,8, a la un sexto, menos uno: 2,2 por ciento.' },
        { d: 'Consumo público · FBK', t: '**1,3 %** · **5,7 %**', n: 'Consumo público, 1,3; inversión, 5,7.' },
        { d: 'Exportaciones · Importaciones', t: '**3,9 %** · **4,4 %**', n: 'Exportaciones 3,9 e importaciones 4,4.' },
        { d: 'PIB (1.019,9 → 1.190,2) · DI (979,7 → 1.149,8)', t: '**2,6 %** · **2,7 %**', n: 'Y el PIB, de 1.019,9 a 1.190,2 a precios constantes: 2,6. La demanda interna: 2,7.' }
      ] },
      { k: 'calc', h: 'g) Aportación de la demanda externa neta', items: [
        { d: 'Versión rápida (solución del profesor)', t: '2,6 − 2,7 = **−0,1 puntos**', n: 'g: la aportación de la demanda externa neta. La versión rápida, la de la solución del profesor: crecimiento del PIB menos crecimiento de la demanda interna, 2,6 menos 2,7: menos 0,1 puntos.' },
        { d: 'Versión fina', t: 'aportación DI = 2,7 × (979,7 / 1.019,9 = 0,96) = 2,6 → la DE aporta **≈ 0**', n: 'La versión fina: la aportación de la demanda interna es su crecimiento por su peso en el PIB inicial, 2,7 por 0,96: 2,6. Así que la externa aporta prácticamente cero.' }
      ], res: 'La demanda externa **prácticamente no restó**: el rasgo que define 2014-19', outro: 'Conclusión: la demanda externa prácticamente no restó, justo el rasgo que define la recuperación de 2014 a 2019.' }
    ] },
    { title: 'Repaso', scenes: [
      Q('«La recuperación 2014-19 se basó exclusivamente en el sector exterior.»', '**F.** El motor fue la demanda interna; la novedad es que la demanda externa neta no restó (≈ 0).', { rv: true }),
      Q('«En 2014-19 España logró superávit exterior devaluando la moneda.»', '**F.** Lo logró sin devaluar (no puede): por la devaluación interna, las exportaciones y el petróleo barato.', { rv: true }),
      Q('«Tras la pandemia la tasa de paro bajó poco pese a crearse mucho empleo.»', '**V.** Porque la población activa creció mucho por la inmigración.', { rv: true }),
      Q('«La guerra de Ucrania afectó a España más que a Alemania.»', '**F.** Menos: menos peso industrial, menos dependencia del gas ruso y más renovables.', { rv: true }),
      M('La Covid fue más grave en España porque…', ['Fue un shock simultáneo de oferta y demanda', 'Afectó especialmente a sectores como la hostelería, muy importantes en España', 'El BCE no actuó', 'España no tenía ERTE'], 1, '**b)**. El shock simultáneo de oferta y demanda lo sufrieron todos los países.'),
      { k: 'recap', core: 'Lección 2', items: [
        { t: '2008-13: financiera + económica + deuda soberana + desequilibrios del boom', n: 'Recapitulamos. 2008-13: crisis financiera, económica y de deuda soberana, más los desequilibrios del boom.' },
        { t: '2014-19: BCE, viento de cola, devaluación interna; DI motor, DE ≈ 0', n: '2014-19: BCE, viento de cola y devaluación interna; la demanda interna como motor y la externa sin restar.' },
        { t: '2020: shock exógeno doble; España más golpeada (contacto)', n: '2020: un shock exógeno doble, peor en España por los sectores de contacto.' },
        { t: '2021-25: consumo + exportaciones de servicios; NGEU; paro baja despacio (inmigración)', n: '2021-25: consumo y exportaciones de servicios, con NGEU, y un paro que baja despacio por la inmigración.' },
        { t: 'Truco: DI > PIB → la DE resta', n: 'Y el truco: si la demanda interna crece más que el PIB, la externa resta. En la próxima clase, el mercado de trabajo.' }
      ] }
    ] }
  ]
});
}
