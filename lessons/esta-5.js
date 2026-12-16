{
const { Q, M } = A.LX;
A.lesson('esta', 5, {
  short: 'Probabilidad',
  chapters: [
    { title: 'Introducción', scenes: [
      { k: 'cover', kick: 'Estadística I · Tema 5', h: 'Probabilitat', sub: 'Medir de 0 a 1 lo posible que es que pase algo', meta: 'Sucesos · Laplace · ley aditiva · condicionada · producto · probabilidad total · Bayes · independencia',
        intro: 'Quinta clase: la probabilidad. Mide de cero a uno lo posible que es que pase algo, y tiene unas pocas reglas para combinar sucesos. Si dominas la tabla de doble entrada y el árbol, este tema es tuyo.' },
      { k: 'cards', x: true, h: 'Mini tutorial: los símbolos de este tema', cols: 2, items: [
        { t: 'P(A)', d: '«Probabilidad de que pase A». Siempre entre 0 y 1.', n: 'Un mini tutorial de símbolos que no está en tus apuntes. P de A se lee probabilidad de que pase A, y siempre está entre cero y uno.' },
        { t: 'A ∪ B · A ∩ B', d: '∪ = «o» (unión, como una U de «unir») · ∩ = «y» (intersección).', n: 'La U de unir significa o; la U al revés, la intersección, significa y.' },
        { t: 'Ā', d: '«No A»: el complementario.', n: 'Una barra encima significa no: no A.' },
        { t: 'P(A/B)', d: '«Probabilidad de A **sabiendo que** ha pasado B».', n: 'Y la barra inclinada, A barra B, se lee probabilidad de A sabiendo que ha pasado B.' }
      ] }
    ] },
    { title: '1. Sucesos y formas de asignar probabilidad', scenes: [
      { k: 'cards', h: 'Conceptos básicos', cols: 3, items: [
        { t: 'Experiment aleatori', d: 'Se repite en condiciones parecidas; conoces los resultados posibles pero no cuál saldrá.', c: 'def', n: 'Un experimento aleatorio se puede repetir en condiciones parecidas, conoces todos los resultados posibles, pero no cuál saldrá.' },
        { t: 'Espai mostral (E u Ω)', d: 'Todos los resultados posibles. Un dado: {1, …, 6}. Dos dados: 36 parejas.', c: 'def', n: 'El espacio muestral es el conjunto de todos los resultados posibles. Un dado: del 1 al 6. Dos dados: 36 parejas.' },
        { t: 'Succés', d: 'Un subconjunto de E: «sacar par» = {2, 4, 6}.', c: 'def', n: 'Y un suceso es un subconjunto de E. Sacar par es el 2, el 4 y el 6.' }
      ] },
      { k: 'table', h: 'Tipos de suceso (con un dado)', cols: ['Tipo', 'Qué es', 'Ejemplo', 'P'], items: [
        { c: ['Elemental', 'Un solo resultado', 'Sacar un 3', '1/6'], n: 'Tipos de suceso con un dado. Elemental: un solo resultado, sacar un 3. Probabilidad, un sexto.' },
        { c: ['Compost', 'Más de un resultado', 'Sacar par', '3/6'], n: 'Compuesto: más de un resultado, sacar par. Tres sextos.' },
        { c: ['Segur', 'Todo E', 'Sacar menos de 7', '1'], n: 'Seguro: todo E, como sacar menos de 7. Probabilidad uno.' },
        { c: ['Impossible (∅)', 'Ningún resultado', 'Sacar más de 6', '0'], n: 'Imposible: sacar más de 6. Cero.' },
        { c: ['Complementari (Ā)', 'Lo que no es A', 'No sacar 3', '1 − P(A)'], n: 'Y complementario: lo que no es A. No sacar un 3 es uno menos un sexto.' }
      ] },
      { k: 'cards', h: 'Operaciones (piensa en diagramas de Venn)', cols: 2, items: [
        { t: 'Unió A ∪ B', d: '«A **o** B»: al menos uno.', n: 'Operaciones. La unión: A o B, al menos uno de los dos.' },
        { t: 'Intersecció A ∩ B', d: '«A **y** B»: los dos a la vez.', n: 'La intersección: A y B, los dos a la vez.' },
        { t: 'Incompatibles', d: 'A ∩ B = ∅: no pueden pasar a la vez (par e impar).', n: 'Incompatibles: no pueden pasar a la vez, como par e impar.' },
        { t: 'Partició de E', d: 'Sucesos incompatibles dos a dos que juntos cubren todo E.', n: 'Y una partición: sucesos incompatibles entre sí que juntos cubren todo E. Par e impar forman una partición.' }
      ] },
      { k: 'list', h: 'Tres formas de asignar probabilidades', num: true, items: [
        { t: 'Clàssica / Laplace (a priori)', d: 'Solo si todos los resultados son igual de probables: **casos favorables / casos posibles**. P(par) = 3/6.', n: 'Tres formas de asignar probabilidades. La clásica o de Laplace: solo si todos los resultados son igual de probables. Casos favorables entre casos posibles. Probabilidad de par: 3 entre 6.' },
        { t: 'Freqüencialista (a posteriori)', d: 'El límite de la frecuencia relativa repitiendo muchísimo. 10 tiradas: 0,7 caras; 100.000: casi 0,5.', n: 'La frecuencialista: el límite de la frecuencia relativa cuando repites muchísimo. Con 10 tiradas de moneda pueden salir un 70 por ciento de caras; con 100.000, casi el 50.' },
        { t: 'Axiomàtica (Kolmogorov)', d: 'P(A) ≥ 0 · P(E) = 1 · si son incompatibles, P(A₁ ∪ A₂ ∪ …) = P(A₁) + P(A₂) + …', n: 'Y la axiomática de Kolmogorov, con tres axiomas: ninguna probabilidad es negativa, la del espacio entero es uno, y la de una unión de incompatibles es la suma.' }
      ], foot: 'De los axiomas: P(∅) = 0 · 0 ≤ P(A) ≤ 1 · P(Ā) = 1 − P(A) · si A ⊆ B, P(A) ≤ P(B).', outro: 'De ahí salen las propiedades: el imposible vale cero, toda probabilidad está entre cero y uno, el complementario es uno menos P de A, y si A está dentro de B, su probabilidad es menor o igual.' }
    ] },
    { title: '2. Ley aditiva y la tabla de doble entrada', scenes: [
      { k: 'formula', h: 'La ley aditiva', f: ['P(A ∪ B)', '=', 'P(A) + P(B)', '−', 'P(A ∩ B)'], cols: 1, items: [
        { p: 4, tag: '¿por qué restar?', t: 'Si no, la intersección la contarías **dos veces**', d: 'Con tres sucesos: suma las tres, resta las tres intersecciones de dos en dos y suma la triple.', n: 'La ley aditiva: la probabilidad de A o B es P de A más P de B menos la intersección. Se resta porque si no, la parte común la contarías dos veces. Con tres sucesos: sumas las tres, restas las tres intersecciones dobles y sumas la triple.' }
      ] },
      { k: 'calc', h: 'Periódicos (Wuolah)', given: ['P(G) = 0,4 (general) · P(D) = 0,2 (deportivo)', 'P(G ∩ D) = 0,05'], items: [
        { d: 'G o D', t: '0,4 + 0,2 − 0,05 = **0,55**', n: 'Ejemplo de Wuolah: el 40 por ciento lee un periódico general, el 20 uno deportivo, y el 5 los dos. ¿General o deportivo? 0,4 más 0,2 menos 0,05: 0,55.' },
        { d: 'Solo G (G y no D)', t: '0,4 − 0,05 = **0,35**', n: 'Solo el general: 0,4 menos los que leen los dos, 0,35.' },
        { d: 'Ni G ni D', t: '1 − 0,55 = **0,45**', n: 'Ninguno: uno menos 0,55, 0,45.' }
      ] },
      { k: 'table', h: 'El truco: la tabla de doble entrada', cols: ['', 'G', 'No G', 'Total'], items: [
        { c: ['**D**', '**0,05**', '', '**0,20**'], n: 'El truco que resuelve casi todos los problemas de dos sucesos: una tabla de doble entrada, como en el tema 4. Rellena lo que sabes: la intersección, 0,05, y el total de D, 0,20.' },
        { c: ['**No D**', '', '', '0,80'], n: 'El total de no D es uno menos 0,20: 0,80.' },
        { c: ['**Total**', '**0,40**', '0,60', '**1**'], n: 'El total de G, 0,40, y de no G, 0,60. Total, uno.' },
        { c: ['Completado por resta →', 'D y no G = 0,15', 'No D y G = 0,35', 'Ni uno ni otro = **0,45**'], n: 'Y el resto, por resta. D y no G: 0,20 menos 0,05, 0,15. G y no D: 0,40 menos 0,05, 0,35. Y ninguno: 0,80 menos 0,35, 0,45. Todo sale restando.' }
      ] },
      M('P(A) = 0,5, P(B) = 0,3 y P(A ∩ B) = 0,1. ¿P(A ∪ B)?', ['0,8', '0,7', '0,6', '0,15'], 1, '0,5 + 0,3 − 0,1 = **0,7**.', { x: true })
    ] },
    { title: '3. Condicionada y regla del producto', scenes: [
      { k: 'formula', h: 'Probabilidad condicionada', f: ['P(A/B)', '=', '$\\frac{P(A \\cap B)}{P(B)}$'], cols: 2, items: [
        { p: 0, tag: 'idea', t: 'Probabilidad de A **sabiendo que** ya ha pasado B', d: 'Es como reducir el mundo solo a B.', n: 'La probabilidad condicionada: la probabilidad de A sabiendo que ya ha pasado B. Es como reducir el mundo solo a B.' },
        { p: 2, tag: '★ denominador', t: 'Siempre el suceso que **condiciona** (el que ya sabes)', c: 'hi', n: 'Es la intersección entre P de B. En el denominador va siempre el suceso que condiciona, el que ya sabes.' }
      ], outro: 'Despejando sale la regla del producto: la probabilidad de A y B es P de B por P de A sabiendo B, o P de A por P de B sabiendo A.' },
      { k: 'calc', h: 'Dos dados: cómo cambia al saber algo', items: [
        { d: 'P(suma 7)', t: '(1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6/36 = **1/6**', n: 'Ejemplo con dos dados. La probabilidad de que sumen 7: hay 6 parejas de 36. Un sexto.' },
        { d: 'Sabiendo que el primero es impar', t: 'Mundo reducido: 18 parejas · favorables: (1,6), (3,4), (5,2) → 3/18 = **1/6**', n: 'Ahora sabemos que el primer dado es impar. El mundo se reduce a 18 parejas, y de ellas suman 7 solo tres: 1 y 6, 3 y 4, 5 y 2. 3 entre 18: también un sexto.' }
      ] },
      { k: 'compare', h: 'Regla de la cadena: urna con 6 azules y 4 verdes', cols: ['Sin reposición', 'Con reposición'], items: [
        { l: 'P(azul y azul)', c: ['6/10 · **5/9** = **1/3**', '6/10 · 6/10 = **0,36**'], n: 'La regla de la cadena: para sacar cosas una tras otra, multiplicas condicionadas. Una urna con 6 bolas azules y 4 verdes. Sin reposición, la segunda azul tiene 5 de 9: 6 décimos por 5 novenos, un tercio. Con reposición, la segunda no depende de la primera: 0,6 por 0,6, 0,36.' },
        { l: 'Por qué', c: ['La segunda extracción **cambia**', 'La segunda **no depende** de la primera'], n: 'Sin reposición, las probabilidades de la segunda extracción cambian.' }
      ], foot: 'P(A ∩ B ∩ C) = P(A) · P(B/A) · P(C/A ∩ B)', outro: 'Con tres: P de A, por P de B sabiendo A, por P de C sabiendo A y B.' }
    ] },
    { title: '4. Probabilidad total y Bayes', scenes: [
      { k: 'formula', h: 'Teorema de la probabilidad total', f: ['P(A)', '=', 'Σ P(Cᵢ) · P(A/Cᵢ)'], cols: 1, items: [
        { p: 2, tag: 'en un árbol', t: 'Multiplica por cada rama hasta A y **suma** todas las ramas que acaban en A', d: 'Las causas Cᵢ forman una **partición**: no se solapan y cubren todo.', n: 'Si A puede ocurrir por varias causas que forman una partición, la probabilidad de A es la suma, para cada causa, de su probabilidad por la de A sabiendo esa causa. En un árbol: multiplicas por cada rama hasta A, y sumas todas las ramas que acaban en A.' }
      ] },
      { k: 'flow', x: true, vert: true, h: 'Tutorial: el árbol de las 4 plantas', items: [
        { s: 'Nivel 1 · causas', t: 'A 0,40 · B 0,35 · C 0,15 · D 0,10', d: 'suman 1', n: 'Lo vemos con el ejemplo de Wuolah dibujando el árbol, un método que te recomiendo. Cuatro plantas fabrican el 40, el 35, el 15 y el 10 por ciento de los productos. Primer nivel del árbol: una rama por planta. Suman uno.' },
        { s: 'Nivel 2 · defectuoso', t: 'A 0,03 · B 0,02 · C 0,04 · D 0,01', d: 'no tienen por qué sumar 1', n: 'Segundo nivel: de cada planta sale una rama a defectuoso, con el 3, el 2, el 4 y el 1 por ciento.' },
        { s: 'Multiplica cada camino', t: '0,012 · 0,007 · 0,006 · 0,001', n: 'Multiplica a lo largo de cada camino: 0,4 por 0,03, 0,012. 0,35 por 0,02, 0,007. 0,15 por 0,04, 0,006. Y 0,1 por 0,01, 0,001.' },
        { s: 'Suma los caminos', t: 'P(Def) = **0,026**', n: 'Y suma los caminos que acaban en defectuoso: 0,026. El 2,6 por ciento de los productos sale defectuoso.' }
      ] },
      { k: 'formula', h: 'Teorema de Bayes: ir «hacia atrás»', f: ['P(Cᵢ/A)', '=', '$\\frac{P(C_i)\\,P(A/C_i)}{P(A)}$'], cols: 3, items: [
        { p: 0, tag: 'a posteriori', t: 'P(Cᵢ/A): suman 1', n: 'Bayes va hacia atrás: ya sabes que ha pasado A, ¿cuál es la probabilidad de que la causa fuera C i? Es su camino del árbol dividido entre la probabilidad total.' },
        { p: 2, tag: 'a priori · versemblances', t: 'P(Cᵢ): a priori (suman 1) · P(A/Cᵢ): **versemblances** (no tienen por qué sumar 1)', n: 'El vocabulario del profe: las P de C i son las probabilidades a priori, y suman uno. Las P de A sabiendo C i son las verosimilitudes, versemblances, y no tienen por qué sumar uno. Y las de Bayes son las a posteriori, que suman uno.' },
        { p: 2, tag: 'interpretación', t: 'Si P(A/Cᵢ) > P(A), la causa **gana peso** tras ver A', n: 'Si la verosimilitud de una causa es mayor que P de A, esa causa gana peso tras ver A; si es menor, lo pierde.' }
      ] },
      { k: 'calc', h: 'Bayes con las plantas', given: ['P(Def) = 0,026 (probabilidad total)'], items: [
        { d: 'Un producto es defectuoso. ¿Probabilidad de que venga de A?', t: 'P(A/Def) = 0,012 / 0,026 = **0,4615**', n: 'Un producto ha salido defectuoso. ¿Qué probabilidad hay de que venga de la planta A? Su camino, 0,012, entre el total, 0,026: 0,4615.' },
        { d: 'Interpretación', t: 'A pasa del **40 %** a priori al **46 %** a posteriori', n: 'La planta A pasa de un 40 por ciento a priori a un 46 a posteriori, porque tiene más defectos que la media: un 3 por ciento frente al 2,6.' }
      ], res: 'Bayes = «me dan el efecto y me preguntan la causa». Primero, probabilidad total para el denominador.', outro: 'La pista para reconocer Bayes: te dan el efecto y te preguntan la causa. Primero calculas la probabilidad total, que es el denominador.' },
      M('Con las 4 plantas, si un producto es defectuoso, ¿cuál es la probabilidad de que venga de la planta D?', ['0,10', '0,001', '0,0385', '0,26'], 2, 'P(D/Def) = 0,001 / 0,026 ≈ **0,0385**. D pierde peso (del 10 % al 3,85 %) porque tiene menos defectos que la media.', { x: true })
    ] },
    { title: '5. Independencia', scenes: [
      { k: 'key', term: 'Sucesos independientes', def: 'Saber uno **no cambia** la probabilidad del otro: P(A/B) = P(A). Entonces **P(A ∩ B) = P(A) · P(B)**.',
        intro: 'Dos sucesos son independientes si saber uno no cambia la probabilidad del otro. Entonces la probabilidad de los dos es el producto.',
        items: [{ t: 'Con más sucesos: P(A ∩ B ∩ C) = P(A)P(B)P(C)', n: 'Y con más sucesos, igual: se multiplican.' }] },
      { k: 'calc', h: 'Internet y sexo (Wuolah, 500 personas)', given: ['225 hombres, 275 mujeres', 'No usan internet: 135 hombres, 165 mujeres'], items: [
        { d: 'P(no usa)', t: '300 / 500 = **0,6**', n: 'Ejemplo de Wuolah: 500 personas, 225 hombres. No usan internet 135 hombres y 165 mujeres, 300 en total. La probabilidad de no usarlo es 0,6.' },
        { d: 'P(no usa / hombre)', t: '135 / 225 = **0,6**', n: 'Sabiendo que es hombre: 135 entre 225, 0,6.' },
        { d: 'P(no usa / mujer)', t: '165 / 275 = **0,6**', n: 'Sabiendo que es mujer: 165 entre 275, 0,6.' }
      ], res: 'Iguales → uso de internet y sexo son **independientes**' },
      { k: 'compare', h: 'No confundas independientes con incompatibles', cols: ['Incompatibles', 'Independientes'], items: [
        { l: 'Definición', c: ['P(A ∩ B) = 0: no pueden pasar a la vez', 'P(A ∩ B) = P(A)·P(B)'], n: 'No confundas independientes con incompatibles. Incompatibles: no pueden pasar a la vez, la intersección vale cero. Independientes: la intersección es el producto.' },
        { l: 'Relación', c: ['Si pasa uno, el otro **seguro que no** → se condicionan totalmente → **no son independientes**', 'Con P > 0, **nunca** son incompatibles'], n: 'Si son incompatibles y pasa uno, el otro seguro que no: se condicionan totalmente, así que no son independientes. Y dos sucesos independientes con probabilidades positivas nunca son incompatibles.' }
      ] }
    ] },
    { title: 'Repaso y autoevaluación', scenes: [
      { k: 'errors', h: 'Trampas típicas', items: [
        { bad: '«De los que…» lo trato como intersección.', good: '«Si sabemos que…» o «de los que…» = **condicionada**; el denominador es lo que sabes.', n: 'Trampas típicas. Si sabemos que, o de los que, es una condicionada.' },
        { bad: '«Al menos uno»: sumo casos uno a uno.', good: 'Casi siempre más fácil: **1 − P(ninguno)**.', n: 'Al menos uno: casi siempre es más fácil como uno menos la probabilidad de ninguno.' },
        { bad: 'Sin reposición multiplico las mismas probabilidades.', good: 'La segunda extracción **cambia**.', n: 'Sin reposición, la segunda extracción cambia.' },
        { bad: 'Incompatibles = independientes.', good: 'Incompatibles implica **dependientes**.', n: 'E incompatibles no es independientes; de hecho, implica dependientes.' }
      ] },
      M('Se lanza una moneda 3 veces. ¿Probabilidad de al menos una cara?', ['1/2', '3/8', '7/8', '1/8'], 2, '1 − P(ninguna cara) = 1 − (1/2)³ = 1 − 1/8 = **7/8**.', { x: true }),
      Q('¿Cuándo uso Bayes en lugar de la probabilidad total?', 'Probabilidad total: me piden P(efecto). **Bayes**: ya sé el efecto y me piden la probabilidad de una **causa**; uso la total como denominador.', { rv: true }),
      Q('Si A y B son incompatibles con P > 0, ¿son independientes?', '**No**: P(A ∩ B) = 0 ≠ P(A)·P(B). Si pasa uno, el otro no puede pasar: se condicionan totalmente.', { rv: true }),
      { k: 'recap', core: 'Probabilidad', items: [
        { t: 'Laplace: favorables / posibles', n: 'Recapitulamos. Laplace: favorables entre posibles.' },
        { t: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', n: 'La ley aditiva.' },
        { t: 'Tabla de doble entrada: completa por resta', n: 'La tabla de doble entrada.' },
        { t: 'P(A/B) = P(A ∩ B)/P(B)', n: 'La condicionada.' },
        { t: 'Total (árbol) y Bayes (hacia atrás)', n: 'Probabilidad total y Bayes con el árbol.' },
        { t: 'Independientes: P(A ∩ B) = P(A)P(B)', n: 'E independencia. En la próxima clase, las variables aleatorias.' }
      ] }
    ] }
  ]
});
}
