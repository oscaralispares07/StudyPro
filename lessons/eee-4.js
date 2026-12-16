{
const { Q, M } = A.LX;
const yrs = [2020, 2021, 2022, 2023, 2024];
const prod = [2.46, 2.33, 3.19, 4.98, 5.97];
const cost = [0.71, 0.62, 1.24, 2.64, 3.10];
const P = yrs.map((y, i) => [y, prod[i]]);
const C = yrs.map((y, i) => [y, cost[i]]);
A.lesson('eee', 4, {
  short: 'Sistema financiero',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Entorn Econòmic Espanyol · Lección 4', h: 'El sistema financiero español', sub: 'El sistema financer espanyol', meta: 'Modelo continental · desintermediación · crisis y reestructuración bancaria · Covid · cuenta de resultados y ratio de eficiencia · mercados financieros · Práctica 3',
        intro: 'Cuarta clase: el sistema financiero, el sistema financer espanyol. Es una lección con muchas tablas; te enseño a leerlas y a quedarte con la idea que cae en el examen.' },
      { k: 'idea', label: 'En una frase', text: 'Modelo **continental**, dominado por los **bancos**; las **cajas** crecieron demasiado financiando el boom inmobiliario con **deuda exterior**; la crisis obligó a una **reestructuración brutal** (rescate europeo, SAREB, desaparición de las cajas); hoy el sector es más **pequeño, concentrado, solvente, internacional y rentable** gracias a la subida de tipos.', src: 'Tus apuntes · L4',
        n: 'En una frase. El sistema financiero español es de modelo continental, dominado por los bancos. Las cajas crecieron demasiado financiando el boom inmobiliario con deuda exterior. La crisis obligó a una reestructuración brutal: rescate europeo, SAREB y desaparición de las cajas. Y hoy el sector es más pequeño, más concentrado, más solvente, muy internacional y muy rentable gracias a la subida de tipos.' }
    ] },
    { title: '1. Rasgos básicos', scenes: [
      { k: 'compare', h: '¿Para qué sirve? Llevar el dinero del ahorrador a quien lo necesita', cols: ['Financiación directa', 'Financiación intermediada'], items: [
        { l: 'Vía', c: ['**Mercados financieros** (monetario y de capitales)', '**Intermediarios financieros** (entidades de crédito, fondos, aseguradoras)'], n: 'El sistema financiero lleva el dinero de quien ahorra, familias, empresas o sector público con superávit, a quien lo necesita. Hay dos caminos. Financiación directa, a través de los mercados financieros, monetario y de capitales. Y financiación intermediada, a través de intermediarios: entidades de crédito, fondos y aseguradoras.' },
        { l: 'Ejemplo', c: ['La empresa emite bonos o acciones y el ahorrador los compra', 'Depositas en el banco y el banco presta'], n: 'En la directa, la empresa emite bonos o acciones y el ahorrador los compra. En la intermediada, tú depositas en el banco y el banco presta.' }
      ] },
      { k: 'table', h: 'Dos modelos de sistema financiero (cae mucho)', cols: ['', 'Anglosajón (market-based)', 'Continental (bank-based)'], items: [
        { c: ['Canal principal', 'Mercados: bolsa y bonos', 'Bancos: crédito'], n: 'Dos modelos. El anglosajón, basado en mercados: el canal principal es la bolsa y los bonos. El continental, basado en bancos: el canal principal es el crédito.' },
        { c: ['Ejemplos', 'EE. UU., Reino Unido', 'Alemania, **España**, Italia, Francia, Japón'], n: 'Ejemplos del anglosajón: Estados Unidos y Reino Unido. Del continental: Alemania, España, Italia, Francia y Japón.' },
        { c: ['Relación empresa-financiador', 'A distancia, vía mercado', 'Estrecha y de largo plazo con su banco'], n: 'En el anglosajón la relación entre empresa y financiador es a distancia, vía mercado; en el continental es estrecha y de largo plazo con su banco.' },
        { c: ['Tipo de banca', 'Bancos **especializados**; relación con la industria solo vía crédito', '**Banca universal**; los bancos **pueden ser accionistas** de empresas no financieras'], n: 'Y esta comparación ha caído muchas veces: en el anglosajón los bancos suelen especializarse en un tipo de actividad y su relación con la industria es solo vía crédito. En el continental hay banca universal, no especializada, y los bancos pueden ser accionistas de empresas no financieras.' }
      ], foot: 'Qué modelo predomina depende de la **historia**, del **tamaño de las empresas** (las pequeñas no pueden emitir) y de las **preferencias de los reguladores**.',
        outro: 'Qué modelo predomina en un país depende de su historia, del tamaño de sus empresas, porque las pequeñas no pueden emitir en mercados, y de las preferencias de los reguladores.' },
      { k: 'table', h: '¿A qué modelo pertenece España? Al continental (2024, % PIB)', cols: ['Fuente de financiación', 'España', 'UEM', 'EE. UU.'], items: [
        { c: ['**Crédito bancario**', '**117,9**', '158,1', '51,0'], n: 'España pertenece al modelo continental. Datos de 2024 en porcentaje del PIB. Crédito bancario: 117,9 en España, 158,1 en la UEM, solo 51 en Estados Unidos.' },
        { c: ['Renta fija (saldo vivo)', '145,1', '154,2', '196,9'], n: 'Renta fija, saldo vivo: 145,1 en España.' },
        { c: ['· empresas no financieras', '**9,4**', '12,1', '**29,6**'], n: 'Pero mira quién emite: las empresas no financieras, solo 9,4 en España frente a 29,6 en Estados Unidos;' },
        { c: ['· instituciones financieras', '39,7', '63,2', '61,3'], n: 'las instituciones financieras, 39,7;' },
        { c: ['· **sector público**', '**96,0**', '78,9', '106,0'] , n: 'y el sector público, 96. La renta fija española es sobre todo deuda pública.' },
        { c: ['**Capitalización bursátil**', '**48,2**', 'n.d.', '**213,2**'], n: 'Capitalización bursátil: 48,2 en España frente a 213 en Estados Unidos.' }
      ], foot: 'Lectura: el crédito bancario pesa **más del doble** que la bolsa; las empresas apenas emiten bonos.',
        outro: 'La lectura: en España el crédito bancario pesa más del doble que la bolsa, las empresas no financieras apenas emiten bonos y la renta fija es sobre todo deuda pública.' },
      { k: 'table', h: '¿Cómo han evolucionado los mercados? (España, % PIB)', cols: ['', '1990', '2000', '2010', '2020', '2024'], items: [
        { c: ['Renta fija: saldo vivo', '44,8', '65,6', '157,1', '167,0', '145,1'], n: 'La evolución de los mercados en porcentaje del PIB. Renta fija, saldo vivo: de 44,8 en 1990 a 157 en 2010, y 145 en 2024.' },
        { c: ['Renta fija: volumen negociado', '36,0', '295,3', '443,6', '311,2', '155,4'], n: 'Volumen negociado de renta fija: se dispara hasta 443 en 2010 y luego cae a 155.' },
        { c: ['Bolsa: capitalización', '20,8', '69,0', '44,4', '51,7', '48,2'], n: 'Capitalización bursátil: de 20,8 a 69 en 2000, y después baja a la zona de 45-50.' },
        { c: ['Bolsa: volumen negociado', '8,6', '80,7', '97,7', '38,1', '**18,9**'], n: 'Y el volumen negociado en bolsa: de 8,6 a casi 98 en 2010, y se hunde a 18,9 en 2024.' }
      ] },
      { k: 'compare', h: 'Dos etapas', cols: ['1990-2007: gran expansión', 'Después de 2008'], items: [
        { l: '', c: ['Liberalización y modernización de los mercados; CEE y euro (más integración, sin riesgo de cambio)', 'Renta fija alta por la **deuda pública** que dispararon los déficits'], n: 'Dos etapas. De 1990 a 2007, gran expansión: liberalización y modernización de los mercados, y la entrada en la CEE y el euro, con más integración y menos riesgo de cambio. Después de 2008, la renta fija sigue alta, pero por la deuda pública que dispararon los déficits.' },
        { l: '', c: ['**Privatizaciones** (Telefónica, Repsol, Endesa) que salieron a bolsa; titulización y cédulas de los bancos para financiar el boom', 'La bolsa pierde peso y la **negociación se hunde**: menos operaciones, otras plataformas, pocas salidas a bolsa y bastantes exclusiones'], n: 'En la expansión también: privatizaciones de grandes empresas públicas, Telefónica, Repsol, Endesa, que salieron a bolsa, y la titulización y las cédulas de los bancos para financiar el boom. Después de 2008, la bolsa pierde peso y la negociación se hunde: menos operaciones, parte se va a otras plataformas, pocas salidas a bolsa y bastantes exclusiones.' }
      ] },
      { k: 'compare', h: 'Factores del crecimiento de los mercados hasta la crisis', cols: ['Oferta', 'Demanda'], items: [
        { l: '1', c: ['Mejoras técnicas (Central de Anotaciones en Cuenta, Mercado Continuo)', 'Las grandes empresas buscan financiación más barata que el crédito'], n: 'El esquema de factores. Oferta: mejoras técnicas, como la Central de Anotaciones en Cuenta y el Mercado Continuo. Demanda: las grandes empresas buscan financiación más barata que el crédito.' },
        { l: '2', c: ['Privatizaciones: más emisiones', 'Más renta: productos más sofisticados y entrada en bolsa'], n: 'Oferta: las privatizaciones, más emisiones. Demanda: con más renta se demandan productos más sofisticados y se entra en bolsa.' },
        { l: '3', c: ['Grandes necesidades de financiación del sector público', 'Integración monetaria: entrada de inversores no residentes'], n: 'Oferta: las grandes necesidades de financiación del sector público. Demanda: la integración monetaria trae inversores no residentes. Y el desarrollo de los mercados impulsó a su vez a los intermediarios no bancarios.' }
      ] },
      { k: 'stats', h: 'Intermediarios no bancarios: fondos de inversión, de pensiones y aseguradoras', cols: 3, items: [
        { v: '< 10 %', l: '1990', s: '% del PIB', n: 'Los intermediarios no bancarios, fondos de inversión, fondos de pensiones y aseguradoras, pesaban menos del 10 por ciento del PIB en 1990,' },
        { v: '~70 %', l: '2020', s: '~60 % en 2024', n: 'en torno al 70 en 2020 y al 60 en 2024. Crecen por la bajada de tipos, porque los depósitos rinden poco; por las ventajas fiscales, como los fondos de pensiones o los traspasos entre fondos sin tributar; por el envejecimiento, y por el desarrollo de los mercados.' },
        { v: '250-300 %', l: 'Canadá, EE. UU., Dinamarca, Suecia', s: 'pensiones privadas', n: 'Aun así, en comparación internacional son pequeños: 60 por ciento en España frente a 250 o 300 en Canadá, Estados Unidos, Dinamarca o Suecia, donde las pensiones privadas pesan mucho.' }
      ] },
      { k: 'table', h: '¿Sigue mandando la banca? Activos financieros de los hogares (%)', cols: ['', '1985', '1995', '2005', '2015', '2024'], items: [
        { c: ['**Efectivo y depósitos**', '**63,0**', '51,3', '36,3', '36,6', '**35,0**'], n: '¿Sigue siendo la banca el agente más relevante? Mira los activos financieros de los hogares. Efectivo y depósitos: del 63 por ciento en 1985 al 35 en 2024.' },
        { c: ['Renta fija', '8,1', '3,7', '2,2', '1,5', '1,3'] },
        { c: ['Acciones', '14,2', '16,2', '22,9', '14,5', '11,5'] },
        { c: ['Otras participaciones en el capital', '1,4', '3,0', '8,3', '19,0', '20,1'], n: 'Suben las otras participaciones en el capital, hasta el 20,' },
        { c: ['Fondos de inversión', '0,3', '10,2', '12,8', '11,5', '16,1'], n: 'los fondos de inversión, del 0,3 al 16,' },
        { c: ['Fondos de pensiones y seguros', '2,0', '10,1', '14,5', '14,6', '12,1'], n: 'y los fondos de pensiones y seguros, del 2 al 12.' }
      ] },
      { k: 'key', term: 'Desintermediación… pero la banca sigue mandando', def: 'Los hogares diversifican desde los depósitos hacia fondos y participaciones.', items: [
        { t: 'Los depósitos siguen siendo **la partida más grande**', n: 'Eso es desintermediación: los hogares diversifican hacia fondos y participaciones. Pero la banca sigue mandando por tres razones. Uno: los depósitos siguen siendo la partida más grande.' },
        { t: 'Las empresas dependen del **crédito bancario**', n: 'Dos: las empresas dependen del crédito bancario.' },
        { t: 'Las **gestoras de fondos y aseguradoras** suelen ser de los propios bancos, que las venden en sus oficinas', n: 'Y tres: las gestoras de fondos y las aseguradoras suelen ser de los propios bancos, que los venden en sus oficinas.' }
      ] }
    ] },
    { title: '2. Crisis y reestructuración del SBE', scenes: [
      { k: 'list', h: 'El sistema bancario español a finales de 2007', num: true, items: [
        { t: 'Tres tipos de entidades', d: 'Bancos (S.A.), **cajas de ahorros** (fundaciones sin accionistas, con obra social y fuerte influencia política) y cooperativas de crédito', n: 'Cómo era el sistema bancario español, el SBE, a finales de 2007. Uno: tres tipos de entidades. Bancos, que son sociedades anónimas; cajas de ahorros, fundaciones sin accionistas, con obra social y fuerte influencia política; y cooperativas de crédito.' },
        { t: 'Las cajas ganaron mucho terreno', d: 'Crédito 26,5 % (1985) → **49,2 %** (2007); depósitos 37,8 % → **50,8 %**; bancos del 70 % al 45 %. Expansión geográfica liberalizada en 1989', n: 'Dos: las cajas ganaron mucho terreno. Su cuota en créditos pasó del 26,5 por ciento en 1985 al 49,2 en 2007, y en depósitos del 37,8 al 50,8. Los bancos bajaron del 70 al 45. Se liberalizó su expansión geográfica en 1989 y crecieron fuera de su región.' },
        { t: 'Crédito muy por encima del PIB', d: '2005-07: crédito al **20-27 %** anual con el PIB nominal al ~8 %; sobre todo **inmobiliario**', n: 'Tres: el crédito crecía muy por encima del PIB. En 2005-2007, al 20 o 27 por ciento anual, con el PIB nominal al 8. Y sobre todo crédito inmobiliario: promotores, constructoras, hipotecas.' },
        { t: 'Financiación mayorista y exterior', d: 'Los depósitos no daban para tanto crédito: titulizaciones, cédulas hipotecarias, deuda internacional', n: 'Cuatro: financiación mayorista y exterior. Los depósitos no daban para tanto crédito, así que los bancos se endeudaron fuera con titulizaciones, cédulas hipotecarias y deuda internacional.' },
        { t: 'Muy rentable y eficiente', d: '2001-08: de los márgenes de intereses y ROA más altos de los países desarrollados (FMI)', n: 'Cinco: muy rentable y eficiente. Entre 2001 y 2008 tenía de los márgenes de intereses y la rentabilidad sobre activos más altos de los países desarrollados, según el FMI.' },
        { t: 'Red enorme', d: '~**45.600** sucursales y ~**271.000** empleados en 2008, máximos históricos', n: 'Y seis: una red enorme, unas 45.600 sucursales y 271.000 empleados en 2008, máximos históricos.' }
      ] },
      { k: 'stats', h: '¿Qué le ocurrió a partir de 2008?', cols: 3, items: [
        { v: '−2,5 %', l: '2011', s: 'resultado antes de impuestos, % ATM', n: 'A partir de 2008 el beneficio antes de impuestos se desplomó. Pérdidas en 2011, de menos 2,5 por ciento de los activos totales medios, los ATM,' },
        { v: '−8,4 %', l: '2012', s: 'provisiones para cubrir el ladrillo', n: 'y sobre todo en 2012, menos 8,4, por las provisiones para cubrir el ladrillo.' },
        { v: '4 % → 1 %', l: 'Margen de intereses', s: '% ATM, 1985 → 2010', n: 'Además, el margen de intereses llevaba décadas cayendo, de un 4 por ciento de los ATM en 1985 a un 1 en 2010, por la competencia y la bajada de tipos.' }
      ] },
      { k: 'cards', h: '¿Cuáles fueron las causas de la crisis bancaria?', cols: 2, items: [
        { t: 'Riesgo concentrado en el inmobiliario', d: 'Al estallar la burbuja, la **morosidad** pasó de < 1 % (2007) a ~**13,6 %** (2013) y los activos inmobiliarios perdieron valor', c: 'err', n: 'Las causas. Una: la concentración del riesgo en el sector inmobiliario. Al estallar la burbuja la morosidad pasó de menos del 1 por ciento en 2007 a un 13,6 en 2013, y los activos inmobiliarios perdieron valor.' },
        { t: 'Dependencia de la financiación exterior', d: 'Con los mercados cerrados tras **Lehman** (2008), no podían refinanciarse', c: 'err', n: 'Dos: la dependencia de la financiación exterior. Con los mercados cerrados tras Lehman, en 2008, no podían refinanciarse.' },
        { t: 'Problemas propios de las cajas', d: 'Gobierno corporativo **politizado** y poco profesional; expansión excesiva; **sin accionistas**, no podían captar capital emitiendo acciones', c: 'err', n: 'Tres: problemas propios de las cajas. Gobierno corporativo politizado y poco profesional, expansión excesiva, y no podían captar capital emitiendo acciones porque no tenían accionistas.' },
        { t: 'Recesión y crisis de deuda soberana', d: 'Círculo vicioso **banco-Estado**: los bancos débiles debilitan al Estado que los rescata; el Estado débil hunde el valor de la deuda pública que tienen los bancos', c: 'err', n: 'Y cuatro: la recesión y la crisis de deuda soberana, con el círculo vicioso banco-Estado. La debilidad de los bancos debilita al Estado, que tiene que rescatarlos; y la debilidad del Estado hunde el valor de la deuda pública que tienen los bancos.' }
      ] },
      { k: 'timeline', h: '¿Qué medidas se tomaron?', items: [
        { y: '2009', t: '**FROB**', d: 'Fondo de Reestructuración Ordenada Bancaria: financia fusiones y recapitaliza', n: 'Las medidas, en el tiempo. 2009: el FROB, el Fondo de Reestructuración Ordenada Bancaria, para financiar fusiones y recapitalizar entidades.' },
        { y: '2009-11', t: 'Fusiones de cajas', d: 'Muchas por **SIP** ("fusiones frías"); más capital exigido (2011) → las cajas se **transforman en bancos** o traspasan su negocio a un banco', n: 'De 2009 a 2011: fusiones de cajas, muchas mediante SIP, las fusiones frías. Se reforma su régimen jurídico y en 2011 se exige más capital, lo que obliga a las cajas a transformarse en bancos o traspasar su negocio a un banco.' },
        { y: '2012', t: 'Decretos de saneamiento', d: 'Provisionar fuertemente el riesgo inmobiliario', n: '2012: decretos de saneamiento, que obligan a provisionar fuertemente el riesgo inmobiliario.' },
        { y: 'jun-jul 2012', t: '**Rescate bancario europeo** (MoU)', d: 'Hasta 100.000 M€ del MEDE, se usaron ~41.000 M€. Pruebas de resistencia, recapitalización (Bankia, Catalunya Caixa, Novagalicia, Banco de Valencia…) y venta de activos', n: 'Junio y julio de 2012: el rescate bancario europeo, con un Memorando de Entendimiento. Una línea de hasta 100.000 millones del MEDE, de la que se usaron unos 41.000. Condiciones: pruebas de resistencia independientes, recapitalizar las entidades débiles, como Bankia, Catalunya Caixa, Novagalicia o Banco de Valencia, y venta de activos.' },
        { y: 'nov 2012', t: '**SAREB**, el "banco malo"', d: 'Recibe los activos inmobiliarios tóxicos de las entidades rescatadas', n: 'Noviembre de 2012: la SAREB, el banco malo, al que las entidades rescatadas traspasaron sus activos inmobiliarios tóxicos.' },
        { y: '2014', t: '**Unión Bancaria** (UE)', d: 'Supervisión única del BCE y mecanismo único de resolución: rompe el vínculo banco-soberano', n: 'Y a nivel europeo, la Unión Bancaria: supervisión única del BCE desde 2014 y mecanismo único de resolución, que rompe el vínculo entre bancos y Estado.' }
      ] },
      { k: 'flow', h: 'La lógica de las medidas, en orden', items: [
        { s: '1', t: 'Liquidez', d: 'No se recapitalizó enseguida (como EE. UU. o R. Unido) por la **debilidad de las finanzas públicas** y la **propiedad de las cajas**', n: 'La lógica de las medidas. Estados Unidos o Reino Unido recapitalizaron enseguida sus bancos con dinero público. En España, por la debilidad de las finanzas públicas y la estructura de propiedad de las cajas, al principio no se hizo. Primero se dio liquidez.' },
        { s: '2', t: 'Integración de entidades', d: 'Eliminar exceso de capacidad y diluir el riesgo inmobiliario', n: 'Después se incentivó la integración de entidades, para eliminar exceso de capacidad y diluir el riesgo inmobiliario.' },
        { s: '3', t: 'Bancarización de las cajas', d: 'Traspasar su negocio a un banco para poder captar capital en el mercado', n: 'Luego, la bancarización de las cajas: traspasar su negocio a un banco para poder captar capital en el mercado.' },
        { s: '4', t: 'Más y mejor capital y más provisiones', d: '', n: 'Se exigió más y mejor capital y más provisiones.' },
        { s: '5', t: 'Recapitalización pública', d: 'Las que no cumplían pasaron a control del Estado', n: 'Y las que no cumplían fueron recapitalizadas con fondos públicos y pasaron a control del Estado.' }
      ] },
      { k: 'cards', h: '2012: ¿por qué se pidió ayuda a la UE?', cols: 2, items: [
        { t: 'Sin acceso a los mercados', d: 'Crisis de deuda soberana + peor economía + caso **Bankia** → bancos, empresas y el propio Tesoro no podían financiarse en los mercados mayoristas', c: 'hi', n: '¿Por qué se pidió ayuda a la Unión Europea en 2012? La crisis de deuda soberana, el empeoramiento de la economía y el caso Bankia aumentaron las dudas sobre España hasta que bancos, empresas y el propio Tesoro no podían financiarse en los mercados mayoristas.' },
        { t: 'A cambio de 32 condiciones (MoU)', d: 'La **SAREB** arrastra pérdidas desde su creación porque pagó **precios elevados** por los activos', c: 'def', n: 'La Unión Europea dio la ayuda a cambio de 32 condiciones, el MoU. Y un detalle: la SAREB arrastra pérdidas desde su creación porque pagó precios elevados por los activos que compró.' }
      ] },
      { k: 'bars', h: 'Coste fiscal de las crisis bancarias (% del PIB de 2023)', max: 20, items: [
        { l: 'Chipre', v: 18, lab: '~18', n: '¿Qué cambió con la crisis? Primero, el coste fiscal. En España, alrededor del 5 por ciento del PIB de 2023, alto en Europa. Por delante solo Chipre, con 18,' },
        { l: 'Grecia', v: 14, lab: '~14' },
        { l: 'Irlanda', v: 10, lab: '~10' },
        { l: 'Portugal', v: 9, lab: '~9' },
        { l: 'Eslovenia', v: 6, lab: '~6', n: 'Grecia, Irlanda, Portugal y Eslovenia.' },
        { l: 'España', v: 5, lab: '~5', hi: true }
      ] },
      { k: 'table', h: 'Muchas menos entidades y casi sin cajas', cols: ['Número de entidades', '1985', '1995', '2005', '2015', '2024'], items: [
        { c: ['Bancos', '139', '170', '139', '152', '122'], n: 'Segundo: muchas menos entidades. Bancos, de 139 en 1985 a 122 en 2024.' },
        { c: ['**Cajas de ahorros**', '79', '51', '47', '**2**', '**2**'], n: 'Cajas de ahorros: de 79 a solo 2.' },
        { c: ['Cooperativas de crédito', '146', '97', '85', '65', '60'], n: 'Cooperativas de crédito: de 146 a 60.' },
        { c: ['**Total**', '**370**', '**319**', '**272**', '**220**', '**185**'], n: 'En total, de 370 a 185.' }
      ] },
      { k: 'stats', h: 'Más solvente, más concentrado, más pequeño', cols: 4, items: [
        { v: '7-8 % → 13,5 %', l: 'Ratio de capital CET1', s: '2006-08 → 2024', n: 'Tercero, más solvencia: la ratio de capital CET1 pasó del 7 u 8 por ciento en 2006-2008 al 13,5 en 2024.' },
        { v: '40 % → 67 %', l: 'Cuota de las 5 mayores', s: '2005 → 2024', n: 'Cuarto, más concentración: la cuota de las cinco mayores entidades subió del 40 al 67 por ciento, ya por encima de Alemania, Francia o Italia. Grandes grupos: Santander, con 1,84 billones de activos; BBVA; CaixaBank, la mayor en España, con 585.000 millones; Sabadell y Bankinter. Muchas antiguas cajas son hoy bancos: CaixaBank, Unicaja, Abanca, Kutxabank, Ibercaja.' },
        { v: '45.600 → 17.600', l: 'Sucursales', s: '2008 → 2023', n: 'Quinto, adelgazamiento de la red: sucursales, de 45.600 a 17.600;' },
        { v: '271.000 → 160.000', l: 'Empleados', s: '2008 → 2023', n: 'empleados, de 271.000 a 160.000. Aun así, España sigue teniendo muchas sucursales por habitante, unas 36 por cada 100.000, de las más altas de la Eurozona, y pocos empleados por sucursal, unos 9, la más baja: una red de oficinas pequeñas.' }
      ] },
      { k: 'cards', h: 'Otras consecuencias', cols: 3, items: [
        { t: 'Reputación en mínimos', d: 'Por el coste para los contribuyentes', c: 'err', n: 'Otras consecuencias. La reputación de la banca, en mínimos, por el coste para los contribuyentes.' },
        { t: 'Más concentración, ¿menos competencia?', d: 'Pocas entidades muy grandes, casi todas bancos. La red se reduce por: duplicidades tras las fusiones, planes de ajuste de las rescatadas y **banca digital**', c: 'hi', n: 'Más concentración, y la pregunta de si hay menos competencia: el sistema lo forman hoy pocas entidades muy grandes, casi todas con forma de banco. La red se reduce por eliminar duplicidades tras las fusiones, por los planes de ajuste impuestos a las rescatadas y por los nuevos hábitos de los clientes, la banca digital.' },
        { t: 'Unión Bancaria', d: 'Supervisión y resolución pasan a un órgano supranacional; aun así, poca banca extranjera en los grandes países y pocas entidades operan en varios países', c: 'def', n: 'Y la Unión Bancaria: la supervisión y la resolución pasan a un órgano supranacional. Aun así, la banca extranjera pesa poco en los grandes países de la Eurozona y pocas entidades operan en varios países.' }
      ] }
    ] },
    { title: '3. El "impacto" de la Covid-19', scenes: [
      { k: 'idea', label: 'La idea', text: 'Mucho menos de lo temido: esta vez **la banca fue parte de la solución, no del problema**.', src: 'Tus apuntes · 4.3',
        n: '¿Cómo afectó la Covid al sistema bancario? Mucho menos de lo temido. Esta vez la banca fue parte de la solución, no del problema.' },
      { k: 'cards', h: 'Qué pasó', cols: 2, items: [
        { t: 'Problema previo: tipos en cero o negativos', d: '2016-2022: estrechaban el margen de intereses; beneficio de solo 0,5-0,8 % de los ATM', c: 'err', n: 'Llegó con un problema previo: tipos de interés en cero o negativos entre 2016 y 2022, que estrechaban el margen de intereses. El beneficio rondaba solo el 0,5 u 0,8 por ciento de los ATM.' },
        { t: 'Beneficio ~0 en 2020', d: 'Por las **provisiones anticipadas** ante la morosidad esperada', c: 'def', n: 'En 2020 el beneficio fue prácticamente cero por las provisiones anticipadas ante la morosidad esperada.' },
        { t: 'El crédito creció', d: 'Con el PIB cayendo ~10 %: **préstamos con aval ICO** y liquidez barata del BCE (**TLTRO**)', c: 'ok', n: 'Pero el crédito creció en 2020, cuando el PIB caía un 10 por ciento, gracias a los préstamos con aval público del ICO y la liquidez barata del BCE, las TLTRO.' },
        { t: 'La morosidad no subió', d: 'Siguió bajando (~4,5 %) por los avales, las **moratorias** y los **ERTE**', c: 'ok', n: 'Y la morosidad no subió: siguió bajando, a un 4,5, gracias a los avales, las moratorias y los ERTE.' }
      ] },
      { k: 'list', h: 'Resumen para el examen (este gráfico ya ha caído)', num: true, items: [
        { t: 'Impacto amortiguado', d: '**Mejor situación de partida** + **BCE** (financiación abundante y barata) + **Gobierno** (ERTE, avales, moratorias)', n: 'El resumen para el examen, porque este gráfico ya ha caído. Uno: la mejor situación de partida, más la actuación del BCE con financiación abundante y barata, más las medidas del Gobierno, ERTE, avales y moratorias, amortiguaron el impacto.' },
        { t: 'Tipos bajos más tiempo', d: 'La Covid obligó al BCE a mantenerlos más de lo previsto → frenaba el margen de intereses y la rentabilidad', n: 'Dos: la Covid obligó al BCE a mantener los tipos bajos más tiempo del previsto, lo que frenaba el margen de intereses y la rentabilidad.' },
        { t: 'Desde 2022, subida de tipos', d: 'Los bancos mejoran mucho sus resultados', n: 'Y tres: las subidas de tipos desde 2022 han permitido a los bancos mejorar mucho sus resultados.' }
      ] }
    ] },
    { title: '4. Situación actual: la cuenta de resultados', scenes: [
      { k: 'flow', h: 'La cuenta de resultados de un banco, paso a paso', vert: true, items: [
        { s: '1', t: 'Margen de intereses', d: 'Productos financieros − costes financieros (prestar caro, captar barato)', n: 'Para entender la situación actual necesitas la cuenta de resultados de un banco. Paso uno: productos financieros menos costes financieros es el margen de intereses, lo que gana prestando caro y captando barato.' },
        { s: '2', t: 'Margen bruto', d: '+ rendimiento de instrumentos de capital + comisiones netas ± operaciones financieras ± otros', n: 'Dos: sumando el rendimiento de instrumentos de capital, las comisiones netas, y el resultado de operaciones financieras y otros, sale el margen bruto.' },
        { s: '3', t: 'Margen de explotación', d: '− gastos de explotación (personal, oficinas, tecnología)', n: 'Tres: restando los gastos de explotación, personal, oficinas y tecnología, sale el margen de explotación.' },
        { s: '4', t: 'Resultado antes de impuestos', d: '− pérdidas por deterioro (provisiones por morosidad, activos) ± otros', n: 'Cuatro: restando las pérdidas por deterioro, las provisiones por morosidad y por activos, sale el resultado antes de impuestos.' },
        { s: '5', t: 'Resultado neto', d: '− impuestos → reservas o reparto (dividendos; obra social en las cajas)', n: 'Y cinco: menos impuestos, el resultado neto, que va a reservas o se reparte: dividendos en bancos y cooperativas, obra social en las cajas.' }
      ] },
      { k: 'table', h: 'La cuenta del SBE (% sobre ATM)', cols: ['', '2020', '2021', '2022', '2023', '2024'], items: [
        { c: ['Productos financieros', '2,46', '2,33', '3,19', '4,98', '5,97'], n: 'Los datos, en porcentaje de los activos totales medios. Productos financieros: de 2,46 en 2020 a 5,97 en 2024.' },
        { c: ['Costes financieros', '0,71', '0,62', '1,24', '2,64', '3,10'], n: 'Costes financieros: de 0,71 a 3,10.' },
        { c: ['**Margen de intereses**', '1,75', '1,71', '1,95', '2,33', '**2,47**'], n: 'Margen de intereses: de 1,75 a 2,47.' },
        { c: ['Margen bruto', '2,60', '2,57', '2,78', '3,13', '3,35'], n: 'Margen bruto: de 2,60 a 3,35.' },
        { c: ['Gastos de explotación', '1,31', '1,35', '1,33', '1,40', '1,49'], n: 'Gastos de explotación: de 1,31 a 1,49.' },
        { c: ['Margen de explotación', '1,29', '1,22', '1,48', '1,72', '1,86'] },
        { c: ['Deterioros y dotaciones', '0,78', '0,52', '0,50', '0,60', '0,64'], n: 'Deterioros: 0,78 en 2020, el año de las provisiones Covid.' },
        { c: ['**Resultado antes de impuestos**', '−0,01', '0,88', '0,90', '1,09', '**1,29**'], n: 'Y el resultado antes de impuestos: de prácticamente cero en 2020 a 1,29 en 2024.' }
      ] },
      { k: 'graph', h: 'Por qué la subida de tipos dispara el margen de intereses', ax: { x: [2019.6, 2024.6], y: [0, 6.6], xl: 'año', yl: '% ATM', xt: yrs.map(y => [y, String(y)]), yt: [[0, '0'], [2, '2'], [4, '4'], [6, '6']] },
        items: [
          { g: [{ ln: P, c: 'tc', w: 3, lab: 'productos financieros', at: [2020.2, 3.4] }], t: 'Lo que cobran por los préstamos (a tipo **variable**) sube rápido.', n: 'Lo ves en un gráfico con los datos de la tabla. Los productos financieros, lo que cobran por los préstamos, que suelen ser a tipo variable, suben muy rápido con la subida de tipos del BCE de 2022 y 2023.' },
          { g: [{ ln: C, c: 'red', w: 3, lab: 'costes financieros', at: [2020.2, 0.2] }], t: 'Lo que pagan por los depósitos sube **más despacio**.', n: 'Los costes financieros, lo que pagan por los depósitos, también suben, pero más despacio.' },
          { g: [{ area: [...P, ...C.slice().reverse()], c: 'ochre', op: 0.35, lab: 'margen de intereses', at: [2022.3, 2.4] }, { tx: '1,75', at: [2020, 1.55], sm: true }, { tx: '2,47', at: [2024, 4.4], sm: true }], t: 'La distancia es el **margen de intereses**: 1,75 → 2,47.', n: 'La distancia entre las dos líneas es el margen de intereses, que se ensancha de 1,75 a 2,47. Esa es la razón de los beneficios récord de 2023 y 2024.' }
        ] },
      { k: 'cards', h: '¿Qué rasgos presenta hoy el SBE?', cols: 2, items: [
        { t: 'Beneficios récord (2023-24)', d: 'Por la **subida de tipos del BCE** (2022-23) → **impuesto extraordinario a la banca**. Con la bajada de tipos desde 2024 el efecto tenderá a moderarse', c: 'hi', n: 'Los rasgos del SBE hoy. Uno: beneficios récord en 2023 y 2024 gracias a la subida de tipos del BCE. Por eso el Gobierno aplicó un impuesto extraordinario a la banca. Con la bajada de tipos desde 2024, este efecto tenderá a moderarse.' },
        { t: 'Muy eficiente', d: 'Gastos de explotación bajos en relación con los ingresos tras el ajuste de la red', c: 'ok', n: 'Dos: muy eficiente. Los gastos de explotación son bajos en relación con los ingresos tras el ajuste de la red.' },
        { t: 'Muy internacionalizado', d: 'Actividad exterior ~**50 %**; en los grandes grupos España aporta solo ~20-37 % del resultado (México, Brasil, R. Unido, EE. UU., Turquía). BBVA: líder en México (24,4 %), ~42 % de su margen bruto → **diversificación del riesgo**', c: 'def', n: 'Tres: muy internacionalizado. La actividad exterior es en torno al 50 por ciento del total, de las más altas de los países desarrollados. En los grandes grupos internacionales España aporta solo entre el 20 y el 37 por ciento del resultado; el resto viene de México, Brasil, Reino Unido, Estados Unidos y Turquía. Ejemplo: BBVA es líder en México, con un 24,4 por ciento de cuota, y México aporta un 42 por ciento de su margen bruto. La ventaja es la diversificación del riesgo: cuando España va mal, otros países compensan.' },
        { t: 'Sólido', d: 'Solvencia CET1 ~13,5 % y morosidad baja', c: 'ok', n: 'Y cuatro: sólido en solvencia, con un CET1 del 13,5, y con morosidad baja.' }
      ] },
      { k: 'formula', h: 'La ratio de eficiencia bancaria', f: ['ratio de eficiencia', '=', 'gastos de explotación', '/', 'margen bruto', '× 100'], items: [
        { p: [2, 4], t: 'Qué parte de los ingresos se come el coste de funcionar', d: '', n: 'Para medir la eficiencia, la ratio de eficiencia: gastos de explotación entre margen bruto, por cien.' },
        { p: 0, t: 'Cuanto **más baja**, **más eficiente**', d: '', tag: '¡ojo!', n: 'Ojo, que es contraintuitivo: cuanto más baja, más eficiente.' }
      ] },
      { k: 'calc', h: 'Ejercicio extra 6: eficiencia 2024 vs 2020', given: 'Datos de la cuenta de resultados en % de ATM', items: [
        { d: '2024', t: '1,49 / 3,35 = **44,5 %**', n: 'El ejercicio extra 6. Con la cuenta de resultados, calcula la ratio de eficiencia en 2024 y compárala con 2020. En 2024: gastos de explotación, 1,49, entre margen bruto, 3,35: 44,5 por ciento.' },
        { d: '2020', t: '1,31 / 2,60 = **50,4 %**', n: 'En 2020: 1,31 entre 2,60, 50,4 por ciento.' }
      ], res: 'La eficiencia **mejora**: el margen bruto crece mucho más que los gastos (subida de tipos → margen de intereses).',
        outro: 'La eficiencia mejora, porque el margen bruto crece mucho más que los gastos: es el efecto de la subida de tipos sobre el margen de intereses.' }
    ] },
    { title: '5. Práctica 3 (datos 1985-2023)', scenes: [
      { k: 'table', h: '1) La red: sucursales y empleados', cols: ['', '1985', '2008 (máximo)', '2013', '2023'], items: [
        { c: ['Sucursales / 100.000 hab.', '84,5', '**99,4**', '71,9', '**36,5**'], n: 'La práctica 3. Primera pregunta: la red. Sucursales por 100.000 habitantes: 84,5 en 1985, un máximo de 99,4 en 2008, 71,9 en 2013 y 36,5 en 2023.' },
        { c: ['Empleados / sucursal', '7,5', '**5,9**', '6,4', '**9,2**'], n: 'Empleados por sucursal: 7,5, baja a 5,9 en 2008, y sube a 9,2 en 2023.' }
      ], foot: 'Hasta 2008 la red crece (cajas fuera de su territorio, boom del crédito) con oficinas cada vez **más pequeñas**; desde la crisis se cierran **más de la mitad** de las sucursales (fusiones, duplicidades, ajuste de las rescatadas, banca digital) y **aumenta** el tamaño medio de la oficina.',
        outro: 'El comentario: hasta 2008 la red crece, por la expansión de las cajas fuera de su territorio y el boom del crédito, y las oficinas son cada vez más pequeñas. Desde la crisis se cierran más de la mitad de las sucursales, por fusiones, eliminación de duplicidades, planes de ajuste de las rescatadas y banca digital, y aumenta el tamaño medio de la oficina.' },
      { k: 'bars', h: '2) Sucursales por 100.000 hab. (2023)', max: 55, items: [
        { l: 'Francia', v: 49.1, lab: '49,1' },
        { l: 'España', v: 36.5, lab: '36,5', hi: true, n: 'Segunda pregunta: comparación con la Eurozona en 2023. Sucursales por 100.000 habitantes: España, 36,5,' },
        { l: 'Italia', v: 34.2, lab: '34,2' },
        { l: 'Zona euro', v: 30.7, lab: '30,7', n: 'por encima de la Zona euro, 30,7, de Italia y de Alemania,' },
        { l: 'Alemania', v: 23.1, lab: '23,1', n: 'aunque por debajo de Francia, 49,1.' }
      ] },
      { k: 'bars', h: '2) Empleados por sucursal (2023)', max: 100, items: [
        { l: 'España', v: 9.2, lab: '9,2', hi: true, n: 'Y empleados por sucursal: España, 9,2, la ratio más baja.' },
        { l: 'Zona euro', v: 16.6, lab: '16,6', n: 'La Zona euro, 16,6;' },
        { l: 'Alemania', v: 28, lab: '28' },
        { l: 'Países Bajos', v: 94.5, lab: '94,5', n: 'Alemania, 28; Países Bajos, 94,5. Conclusión: aunque se ha recortado mucho, sigue siendo una red de muchas oficinas pequeñas.' }
      ] },
      { k: 'list', h: '3) a 5) Costes, márgenes y beneficio', num: true, items: [
        { t: 'Gastos de explotación: 3,2 % (1985) → ~1 % desde 2008', d: '% del balance medio. Factores: escala por fusiones, informatización y banca digital, ajuste de plantillas y oficinas, fuerte competencia', n: 'Tercera pregunta: gastos de explotación en porcentaje del balance medio, del 3,2 en 1985 a un 1 por ciento desde 2008. Factores: más escala por las fusiones, informatización y banca digital, ajuste de plantillas y oficinas, y fuerte competencia, que obligó a ganar eficiencia.' },
        { t: 'Margen de intereses: cae de forma continua', d: 'De 4,0 % a ~1 % en 2010-2022, por la competencia y la bajada de tipos (euro)', n: 'Cuarta y quinta: el margen de intereses cae de forma continua, del 4 por ciento a un 1 en 2010-2022, por la competencia y la bajada de tipos con el euro.' },
        { t: 'Beneficios hasta 2007', d: 'Se mantienen gracias a la reducción de costes, las comisiones y el enorme volumen de crédito', n: 'Los beneficios se mantienen hasta 2007 gracias a la reducción de costes, las comisiones y el enorme volumen de crédito.' },
        { t: 'Pérdidas', d: '1993 (crisis, caso Banesto) y sobre todo **2011-2012** (−2,5 % y −8,4 %) por las provisiones del ladrillo', n: 'Luego vienen las pérdidas: en 1993, con la crisis y el caso Banesto, y sobre todo en 2011 y 2012, menos 2,5 y menos 8,4, por las provisiones del ladrillo.' },
        { t: 'Rentabilidad modesta 2014-2021 y recuperación desde 2022-23', d: 'Tipos cero y Covid; luego subida de tipos: margen de intereses 1,4 % y beneficio 1 % en 2023', n: 'Una rentabilidad modesta en 2014-2021, por los tipos cero y la Covid. Y la recuperación desde 2022-2023 con la subida de tipos: margen de intereses de 1,4 y beneficio de 1 por ciento en 2023, en porcentaje del balance medio.' }
      ] }
    ] },
    { title: '6. Los mercados financieros', scenes: [
      { k: 'table', h: 'Tipología de los mercados', cols: ['Criterio', 'Tipo', 'Qué es'], items: [
        { c: ['Según la emisión', '**Primario**', 'Se emiten por primera vez los títulos: la empresa o el Tesoro capta dinero'], n: 'Tipología de los mercados financieros. Según la emisión: el mercado primario, donde se emiten por primera vez los títulos y la empresa o el Tesoro capta dinero,' },
        { c: ['', '**Secundario**', 'Se compran y venden títulos ya emitidos: da **liquidez**'], n: 'y el secundario, donde se compran y venden títulos ya emitidos: da liquidez.' },
        { c: ['Según el plazo', '**Monetario**', 'Corto plazo (hasta ~18 meses), muy líquido y poco riesgo: interbancario, letras del Tesoro, pagarés'], n: 'Según el plazo: el mercado monetario, con activos a corto plazo, hasta unos 18 meses, muy líquidos y de poco riesgo: el interbancario, las letras del Tesoro y los pagarés.' },
        { c: ['', '**Capitales**: renta fija', 'Bonos y obligaciones: pagan un interés pactado'], n: 'Y el mercado de capitales, a largo plazo. Dentro, la renta fija, bonos y obligaciones, que pagan un interés pactado,' },
        { c: ['', '**Capitales**: renta variable', 'Acciones: participan en el beneficio'], n: 'y la renta variable, las acciones, que participan en el beneficio.' }
      ] },
      { k: 'timeline', h: 'Integración de los mercados monetarios de la Eurozona (indicadores del BCE)', items: [
        { y: '1999-2007', t: 'Integración rápida', d: 'Máximos en 2006-07: un banco español y uno alemán se prestaban al mismo tipo', n: '¿Cómo ha evolucionado la integración de los mercados monetarios de la Eurozona? De 1999 a 2007, integración rápida con el euro, hasta máximos en 2006 y 2007: un banco español y uno alemán se prestaban al mismo tipo.' },
        { y: '2008-2012', t: 'Fragmentación', d: 'Lehman y crisis de deuda soberana: los bancos dejan de prestarse entre países y los tipos divergen', n: 'De 2008 a 2012, fragmentación, con Lehman y la crisis de deuda soberana: los bancos dejan de prestarse entre países y los tipos divergen por país.' },
        { y: 'desde 2012', t: 'Reintegración', d: '*Whatever it takes* de Draghi, programa **OMT**, Unión Bancaria; altibajos en 2020 (Covid) y 2022 (Ucrania); hoy en torno a su media histórica', n: 'Y desde 2012, reintegración, tras el whatever it takes de Draghi, el programa OMT y la Unión Bancaria. Con altibajos en la Covid, en 2020, y con la invasión de Ucrania, en 2022. Hoy está en torno a su media histórica.' }
      ] },
      { k: 'list', h: 'Rasgos del mercado de renta fija español', items: [
        { t: 'Saldo vivo ~140 % del PIB (2024)', d: 'Frente a ~45 % en 1989; en el medio de la tabla europea (EE. UU., Francia y Países Bajos ~200 %)', n: 'El mercado de renta fija. Saldo vivo de un 140 por ciento del PIB en 2024, frente a un 45 en 1989; en el medio de la tabla europea, porque Estados Unidos, Francia y Países Bajos rondan el 200.' },
        { t: 'Dominado por la **deuda pública** (~92 % PIB)', d: 'Se disparó con la crisis y la Covid. Las financieras emitieron muchísimo en 2005 (titulizaciones, cédulas) y mucho menos desde la crisis. Las empresas no financieras emiten muy poco: son pequeñas y usan crédito bancario', n: 'Dominado por la deuda pública, un 92 por ciento del PIB, que se disparó con la crisis y la Covid. Las instituciones financieras emitieron muchísimo en 2005, titulizaciones y cédulas para financiar el boom, y desde la crisis mucho menos. Las empresas no financieras emiten muy poco: son pequeñas y se financian con crédito bancario.' },
        { t: 'No residentes: ~40-50 % de la deuda pública', d: 'Cayó con fuerza en 2011-12 (huyeron y la banca española compró la deuda) y se ha recuperado después', n: 'Y los no residentes tienen entre el 40 y el 50 por ciento de la deuda pública. Cayó con fuerza en 2011-2012, cuando los inversores extranjeros huyeron y la banca española compró la deuda, y se ha recuperado después.' }
      ] },
      { k: 'bars', h: 'Bolsa española: capitalización (% del PIB)', max: 80, items: [
        { l: '1990', v: 21, lab: '~21', n: 'El mercado bursátil. Uno: capitalización baja y decreciente. Un 21 por ciento del PIB en 1990,' },
        { l: '2005 (máx.)', v: 73, lab: '~73', hi: true, n: 'un máximo de 73 en 2005' },
        { l: '2024', v: 48, lab: '~48', n: 'y un 48 en 2024. Muy por debajo de Dinamarca, Suiza o Estados Unidos, por encima del 200, y algo por debajo de Alemania.' }
      ] },
      { k: 'cards', h: 'Los otros rasgos de la bolsa', cols: 3, items: [
        { t: 'Muy concentrada', d: 'Bancos (~25 %), energía y agua (~20 %) y transporte y comunicaciones: más de la mitad de la capitalización', c: 'hi', n: 'Dos: muy concentrada en pocos sectores. Bancos, un 25 por ciento; energía y agua, un 20; y transporte y comunicaciones: suman más de la mitad de la capitalización.' },
        { t: 'Sin peso tecnológico', d: 'IBEX 35: financiero ~32 %, *utilities* ~20 %, tecnología casi 0; en el S&P 500 la tecnología supera el 30 %', c: 'err', n: 'Tres: sin peso tecnológico. En el IBEX 35 el sector financiero pesa un 32 por ciento y las utilities un 20, con la tecnología casi a cero; en el S&P 500 la tecnología supera el 30.' },
        { t: 'Muy en manos extranjeras', d: 'No residentes: ~**50 %** de las acciones cotizadas (~30 % en 1992)', c: 'def', n: 'Y cuatro: muy en manos extranjeras. Los no residentes tienen la mitad de las acciones cotizadas españolas; eran un 30 por ciento en 1992.' }
      ] },
      { k: 'key', term: 'Dos frases que suelen caer en el final', def: '', items: [
        { t: '**Muy concentrada**: cuatro sectores ≈ **tres cuartas partes** de la capitalización y de la negociación', n: 'Dos frases que suelen caer en el final. La bolsa española está muy concentrada: cuatro sectores suponen unas tres cuartas partes de la capitalización y de la negociación.' },
        { t: '**Presencia extranjera muy alta**: tras la integración monetaria, los no residentes controlan la **mitad**', n: 'Y la presencia extranjera es muy alta: tras la integración monetaria, los no residentes controlan directa o indirectamente la mitad de la bolsa. Además, el desplome de las cotizaciones con la crisis y la reducción del número de empresas cotizadas han reducido su tamaño e importancia internacional.' },
        { t: 'La bolsa refleja la estructura productiva (L5): grandes bancos y eléctricas, poca alta tecnología', n: 'Lectura para el examen: la bolsa refleja la estructura productiva del país, que es la lección 5: grandes bancos y eléctricas, poca industria de alta tecnología.' }
      ], intro: 'Cierra el tema con esto.' }
    ] },
    { title: 'Repaso', scenes: [
      Q('«El sistema financiero español responde al modelo anglosajón.»', '**F.** Es continental: el crédito bancario (118 % del PIB) supera con mucho la capitalización bursátil (48 %), y las empresas apenas emiten bonos.', { rv: true }),
      Q('«En 2007 los bancos dominaban el crédito frente a las cajas.»', '**F.** Las cajas eran hegemónicas: ~49 % del crédito y ~51 % de los depósitos.', { rv: true }),
      Q('«La crisis bancaria aumentó el grado de concentración del SBE.»', '**V.** Las entidades pasaron de 272 (2005) a 185 (2024), las cajas casi desaparecieron y las 5 mayores tienen ~67 % del mercado.', { rv: true }),
      Q('«La Covid provocó un fuerte aumento de la morosidad bancaria.»', '**F.** La morosidad siguió bajando (~4,5 %) gracias a los avales ICO, las moratorias, los ERTE y la financiación del BCE.', { rv: true }),
      Q('«Los beneficios bancarios de 2023-24 se explican por la subida de tipos.»', '**V.** Los productos financieros subieron más que los costes: el margen de intereses pasó de 1,75 % a 2,47 % de los ATM.', { rv: true }),
      Q('«La presencia de inversores extranjeros en la bolsa española es reducida.»', '**F.** Poseen aproximadamente la mitad de las acciones cotizadas.', { rv: true }),
      Q('Ratio de eficiencia con gastos de explotación 1,49 y margen bruto 3,35. ¿Es mejor o peor que un 50,4 %?', '1,49 / 3,35 = **44,5 %**: **mejor**, porque cuanto más baja, más eficiente.', { rv: true }),
      { k: 'recap', core: 'Lección 4', items: [
        { t: 'Continental: crédito 118 % PIB vs bolsa 48 %; desintermediación, pero la banca manda', n: 'Recapitulamos. Modelo continental: crédito bancario muy por encima de la bolsa. Hay desintermediación, pero la banca sigue mandando.' },
        { t: 'Cajas + ladrillo + deuda exterior → crisis; 2012: −8,4 % ATM', n: 'Las cajas, el ladrillo y la deuda exterior llevaron a la crisis, con pérdidas del 8,4 por ciento de los ATM en 2012.' },
        { t: 'FROB, fusiones, bancarización, MoU, SAREB, Unión Bancaria', n: 'Medidas: FROB, fusiones, bancarización de las cajas, rescate europeo con el MoU, SAREB y Unión Bancaria.' },
        { t: '370 → 185 entidades; 5 mayores 67 %; CET1 13,5 %; red de oficinas pequeñas', n: 'Resultado: de 370 a 185 entidades, las cinco mayores con un 67 por ciento, CET1 del 13,5 y una red de muchas oficinas pequeñas.' },
        { t: 'Covid: parte de la solución · 2023-24: subida de tipos → beneficios récord; eficiencia 44,5 %', n: 'En la Covid la banca fue parte de la solución, y la subida de tipos trajo beneficios récord y una eficiencia del 44,5.' },
        { t: 'Bolsa: concentrada, sin tecnología, ~50 % extranjera', n: 'Y la bolsa: concentrada, sin tecnología y la mitad en manos extranjeras. En la próxima y última clase, la estructura productiva.' }
      ] }
    ] }
  ]
});
}
