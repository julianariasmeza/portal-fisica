/* Módulos de Química del portal. No requiere servicios externos.
 * Secuencia didáctica: Conceptos, Ejemplo resuelto, Práctica, Laboratorio y Materiales. */
window.PORTAL.chemistry = [
  {
    id: 'estructura-atomica',
    icon: 'Z',
    name: 'Estructura atómica',
    presentationHtml: 'presentaciones/estructura-atomica.html',
    practice: '01_practica_estructura_atomica.tex',
    tag: 'Tema 01 · Química',
    color: '#a3340f',
    description: 'Leé la notación de un átomo y distinguí un ion de un isótopo.',
    sections: ['Protones, neutrones y electrones', 'Número atómico Z y número másico A', 'Átomos neutros e iones', 'Isótopos'],
    concepts: [
      { title: 'El número atómico identifica al elemento', text: 'Z cuenta los protones. Si cambia el número de protones, cambia el elemento.', formula: 'Z = p^{+}' },
      { title: 'El número másico cuenta partículas del núcleo', text: 'A suma protones y neutrones. Para hallar los neutrones, restá el número atómico.', formula: 'A = Z + n; n = A − Z' },
      { title: 'La carga depende de los electrones', text: 'Un catión perdió electrones; un anión ganó electrones. En un átomo neutro hay tantos electrones como protones.', formula: 'q = Z − e^{−}' },
      { title: 'Los isótopos comparten Z, pero no A', text: 'Cloro-35 y cloro-37 tienen 17 protones. El segundo tiene dos neutrones más.', formula: '^{35}Cl y ^{37}Cl' }
    ],
    example: {
      title: 'Compará magnesio neutro y Mg²⁺',
      statement: 'Para magnesio-24, Z = 12. Determiná protones, neutrones y electrones del átomo neutro y del ion Mg²⁺.',
      steps: ['Protones: Z = 12 en las dos especies.', 'Neutrones: A − Z = 24 − 12 = 12 en ambas.', 'Electrones: el átomo neutro tiene 12; el ion de carga +2 perdió dos y tiene 12 − 2 = 10.'],
      answer: 'Mg neutro: 12 p⁺, 12 n y 12 e⁻. Mg²⁺: 12 p⁺, 12 n y 10 e⁻.'
    },
    quiz: [
      { q: 'Si A = 23 y Z = 11, ¿cuántos neutrones hay?', options: ['11', '12', '23'], correct: 1, why: 'Los neutrones se obtienen con A − Z = 23 − 11 = 12.' },
      { q: '¿Cuántos electrones tiene O²⁻ si Z = 8?', options: ['6', '8', '10'], correct: 2, why: 'El anión ganó dos electrones: 8 + 2 = 10.' },
      { q: '¿Qué comparten dos isótopos del mismo elemento?', options: ['El número de protones', 'El número de neutrones', 'El número másico'], correct: 0, why: 'Comparten Z; distintos neutrones dan distinto A.' },
      { q: '¿Qué cambia al pasar de Na a Na⁺?', options: ['Z aumenta en 1', 'A baja en 1', 'El número de electrones baja en 1'], correct: 2, why: 'Al formar el ion se pierde un electrón, no un protón ni un neutrón.' },
      { q: '¿Qué dato adicional necesitás para calcular los neutrones si ya conocés Z?', options: ['La carga', 'El número másico A', 'El grupo de la tabla'], correct: 1, why: 'Los neutrones son A − Z; la carga no aporta el número másico.' }
    ],
    introLab: 'atom'
  },
  {
    id: 'masa-atomica-promedio',
    icon: 'u',
    name: 'Masa atómica promedio',
    presentationHtml: 'presentaciones/masa-atomica-promedio.html',
    practice: '02_practica_masa_atomica_promedio.tex',
    tag: 'Tema 02 · Química',
    color: '#1d6a96',
    description: 'Usá las masas y abundancias de los isótopos para calcular un promedio ponderado.',
    sections: ['Masa isotópica y abundancia', 'Conversión de porcentaje a fracción', 'Promedio ponderado', 'Verificación del resultado'],
    concepts: [
      { title: 'A no es lo mismo que masa isotópica', text: 'El número másico cuenta nucleones y es entero. La masa medida del isótopo se expresa en unidades de masa atómica (u).', formula: 'A(Cl-35) = 35; m(Cl-35) ≈ 34,9689 u' },
      { title: 'Pasá de porcentajes a fracciones', text: 'Dividí cada porcentaje entre 100. Si la muestra está descrita por completo, las fracciones suman 1.', formula: '75,77 % → 0,7577' },
      { title: 'Multiplicá y sumá', text: 'Multiplicá la masa de cada isótopo por su propia fracción y sumá todos los aportes. Redondeá al final.', formula: 'Promedio = ∑ m_i f_i' },
      { title: 'Revisá si el resultado tiene sentido', text: 'El promedio queda entre la masa más baja y la más alta. Con dos isótopos, queda más cerca del más abundante si sus abundancias son distintas.', formula: 'm_{menor} ≤ promedio ≤ m_{mayor}' }
    ],
    example: {
      title: 'Promedio ponderado del cloro',
      statement: 'Cl-35 tiene masa 34,9689 u y abundancia 75,77 %. Cl-37 tiene masa 36,9659 u y abundancia 24,23 %.',
      steps: ['Convertí: 75,77 % = 0,7577 y 24,23 % = 0,2423.', 'Sustituí: (34,9689)(0,7577) + (36,9659)(0,2423).', 'El resultado es 35,4527731 u. Redondeá a dos decimales al final.'],
      answer: '35,45 u. El promedio está más cerca de la masa del Cl-35.'
    },
    quiz: [
      { q: '¿Qué fracción decimal equivale a 24,23 %?', options: ['0,2423', '2,423', '24,23'], correct: 0, why: 'Dividí entre 100 para obtener 0,2423.' },
      { q: 'Si 80 % de la muestra tiene masa 10 u y 20 % masa 11 u, ¿cuál es el promedio?', options: ['10,5 u', '10,2 u', '10,8 u'], correct: 1, why: 'El promedio ponderado es 10(0,80) + 11(0,20) = 10,2 u.' },
      { q: 'Dos isótopos tienen masas de 28 u y 30 u. ¿Cuál promedio es imposible?', options: ['28,50 u', '29,00 u', '30,10 u'], correct: 2, why: 'Una mezcla no puede tener una masa promedio superior a la masa del isótopo más pesado.' },
      { q: 'Dos de tres isótopos tienen abundancias de 78 % y 11 %. ¿Qué porcentaje falta?', options: ['11 %', '21 %', '89 %'], correct: 0, why: '100 % − 78 % − 11 % = 11 %.' },
      { q: '¿Qué pasa con el promedio si aumenta la fracción del isótopo pesado?', options: ['Siempre disminuye', 'Aumenta', 'No cambia'], correct: 1, why: 'Al aumentar el peso del isótopo de mayor masa, el promedio sube.' }
    ],
    introLab: 'mixture'
  },
  {
    id: 'tabla-periodica',
    icon: '▦',
    name: 'Tabla periódica',
    presentationHtml: 'presentaciones/tabla-periodica.html',
    practice: '03_practica_tabla_periodica.tex',
    tag: 'Tema 03 · Química',
    color: '#6b46a8',
    description: 'Ubicá y clasificá los elementos por grupo, período, familia y bloque.',
    sections: ['Grupos y períodos', 'Familias', 'Metales, no metales y metaloides', 'Bloques s, p, d y f'],
    concepts: [
      { title: 'La tabla se ordena por número atómico', text: 'Las columnas son grupos y las filas son períodos. El número de grupo no se obtiene del número atómico.', formula: '18 grupos · 7 períodos' },
      { title: 'Las familias reúnen elementos relacionados', text: 'Por ejemplo: alcalinotérreos en el grupo 2, halógenos en el 17 y gases nobles en el 18. El hidrógeno está en el grupo 1, pero no es un metal alcalino.', formula: 'Grupo 17 → halógenos' },
      { title: 'Familia y tipo son clasificaciones distintas', text: 'Dos elementos pueden compartir familia y no ser del mismo tipo. El carbono es no metal y el silicio es metaloide; ambos están en el grupo 14.', formula: 'C y Si → grupo 14' },
      { title: 'Los bloques distinguen regiones de la tabla', text: 'Los bloques se relacionan con la configuración electrónica. El helio pertenece al grupo 18, pero es del bloque s.', formula: 'Bloques: s, p, d y f' }
    ],
    example: {
      title: 'Clasificá el cloro',
      statement: 'Localizá Cl en la tabla e indicá grupo, período, familia, tipo y bloque.',
      steps: ['Buscá la columna: Cl está en el grupo 17, el de los halógenos.', 'Leé la fila: está en el período 3.', 'La ficha lo clasifica como no metal y lo ubica en el bloque p.'],
      answer: 'Cl: grupo 17, período 3, halógeno, no metal, bloque p.'
    },
    quiz: [
      { q: '¿Cómo se llaman las filas de la tabla periódica?', options: ['Bloques', 'Períodos', 'Grupos'], correct: 1, why: 'Los períodos son las filas; los grupos son las columnas.' },
      { q: '¿Cuáles comparten grupo?', options: ['Na y Mg', 'O y Ne', 'F y Cl'], correct: 2, why: 'El flúor y el cloro son halógenos del grupo 17.' },
      { q: '¿Qué afirmación es correcta sobre el hidrógeno?', options: ['Está en el grupo 1 y no es un metal alcalino', 'Es un metal alcalino', 'Está en el grupo 18'], correct: 0, why: 'El hidrógeno es no metal aunque figure encima de los alcalinos.' },
      { q: '¿Qué clasificación corresponde al silicio?', options: ['Grupo 14 y metal', 'Grupo 14 y metaloide', 'Grupo 17 y halógeno'], correct: 1, why: 'El silicio se clasifica habitualmente como metaloide y pertenece al grupo 14.' },
      { q: '¿En qué bloque se ubica el helio?', options: ['p', 'd', 's'], correct: 2, why: 'Aunque se muestra en el grupo 18, el helio ocupa el subnivel 1s.' }
    ],
    introLab: 'periodic'
  },
  {
    id: 'configuracion-electronica',
    icon: 'Q',
    name: 'Configuración electrónica',
    presentationHtml: 'presentaciones/configuracion-electronica.html',
    practice: 'practica-configuracion-electronica.tex',
    tag: 'Estructura atómica',
    color: '#128477',
    description: 'Configuración abreviada y números cuánticos del cloro, el estroncio y el paladio.',
    sections: ['Número atómico', 'Configuración abreviada', 'Diagramas de orbitales', 'Números cuánticos'],
    concepts: [
      {
        title: 'Empezá por el número atómico',
        text: 'En un átomo neutro, el número atómico Z también indica cuántos electrones hay. Para abreviar, escribí el símbolo del gas noble anterior entre corchetes y agregá los electrones restantes.',
        formula: 'Z_{Cl}=17; [Ne] 3s^2 3p^5'
      },
      {
        title: 'Dibujá los orbitales',
        text: 'En orbitales del mismo subnivel, colocá un electrón con espín positivo en cada orbital antes de aparearlos con espín opuesto. Cada orbital admite dos electrones.',
        formula: 's: 1 orbital · p: 3 orbitales · d: 5 orbitales'
      },
      {
        title: 'Leé los números cuánticos',
        text: 'n es el nivel; l identifica el subnivel (s = 0, p = 1, d = 2); mₗ identifica el orbital, y mₛ el espín. En estos diagramas se ordenan los orbitales desde −l hasta +l, de izquierda a derecha.',
        formula: 'm_l: −l, …, +l; m_s: +½ o −½'
      },
      {
        title: 'El paladio es una excepción',
        text: 'No todas las configuraciones del estado fundamental siguen la predicción simple del orden de llenado. En Pd el subnivel 4d está completo y el 5s queda vacío.',
        formula: '[Kr] 4d^{10}'
      }
    ],
    example: {
      title: 'Estroncio: configuración y último electrón',
      statement: 'Escribí la configuración abreviada del estroncio neutro (Z = 38) e identificá los números cuánticos del segundo electrón del subnivel 5s.',
      steps: [
        'El estroncio neutro tiene 38 electrones. Su gas noble anterior es el criptón, que tiene 36.',
        'Quedan 38 − 36 = 2 electrones; ambos ocupan el orbital 5s (↑↓).',
        'Para el segundo electrón: n = 5, l = 0, mₗ = 0 y mₛ = −½ según la convención del diagrama.'
      ],
      answer: '[Kr] 5s²; (5, 0, 0, −½).'
    },
    quiz: [
      {
        q: '¿Cuál es la configuración abreviada del cloro neutro (Z = 17)?',
        options: ['[Ne] 3s² 3p⁵', '[Ne] 3s² 3p⁶', '[Ar] 3s² 3p⁵'],
        correct: 0,
        why: 'El neón aporta diez electrones. Los siete restantes ocupan 3s² y 3p⁵.'
      },
      {
        q: '¿Qué valor de l corresponde al subnivel 5s del estroncio?',
        options: ['5', '0', '1'],
        correct: 1,
        why: 'El 5 indica el nivel n. Para un subnivel s, l siempre es 0.'
      },
      {
        q: 'En el estado fundamental del paladio, ¿cómo quedan 4d y 5s?',
        options: ['4d⁸ y 5s²', '4d⁹ y 5s¹', '4d¹⁰ y 5s vacío'],
        correct: 2,
        why: 'El paladio es una excepción: sus diez electrones posteriores a [Kr] ocupan 4d.'
      },
      {
        q: 'Con los orbitales p ordenados −1, 0, +1, ¿en cuál entra el quinto electrón de 3p⁵?',
        options: ['mₗ = −1', 'mₗ = 0', 'mₗ = +1'],
        correct: 1,
        why: 'Los tres primeros electrones ocupan orbitales separados. El cuarto se aparea en −1 y el quinto en 0.'
      }
    ],
    elements: [
      { name: 'Estroncio', symbol: 'Sr', z: 38, config: '[Kr] 5s^2', subshell: '5s', count: 2, n: 5, l: 0, ml: 0,
        note: 'El segundo electrón del único orbital 5s se aparea con espín negativo.' },
      { name: 'Cloro', symbol: 'Cl', z: 17, config: '[Ne] 3s^2 3p^5', subshell: '3p', count: 5, n: 3, l: 1, ml: 0,
        note: 'El quinto electrón del subnivel 3p se aparea en el orbital del centro según el orden indicado.' },
      { name: 'Paladio', symbol: 'Pd', z: 46, config: '[Kr] 4d^{10}', subshell: '4d', count: 10, n: 4, l: 2, ml: 2,
        note: 'El estado fundamental tiene 4d completo y 5s vacío. El último electrón dibujado se aparea en el quinto orbital.' }
    ]
  },
  {
    id: 'numeros-cuanticos',
    icon: 'n',
    name: 'Números cuánticos',
    tag: 'Estructura atómica',
    color: '#7958b3',
    description: 'Aprendé a interpretar n, l, mₗ y mₛ y a comprobar si un conjunto de valores es válido.',
    presentationHtml: 'presentaciones/numeros-cuanticos.html',
    practice: 'practica-numeros-cuanticos.tex',
    labHtml: 'laboratorios/numeros-cuanticos.html',
    sections: ['Número principal', 'Número azimutal', 'Número magnético', 'Espín y exclusión de Pauli'],
    concepts: [
      { title: 'Número principal · n', text: 'Indica el nivel principal. Los valores permitidos son los enteros positivos.', formula: 'n = 1, 2, 3, …' },
      { title: 'Número azimutal · l', text: 'Distingue el subnivel. Los primeros valores, 0, 1, 2 y 3, corresponden a s, p, d y f.', formula: '0 ≤ l ≤ n − 1' },
      { title: 'Número magnético · mₗ', text: 'Describe la proyección del momento angular orbital. Hay 2l + 1 valores posibles en un subnivel.', formula: 'm_l = −l, …, +l' },
      { title: 'Número de espín · mₛ', text: 'Indica la proyección del espín del electrón. No describe una rotación física. En un átomo, dos electrones no pueden compartir los cuatro números (principio de Pauli).', formula: 'm_s = +½ o −½' }
    ],
    example: {
      title: 'Comprobá un conjunto para el subnivel 3p',
      statement: '¿Es posible el conjunto (n, l, mₗ, mₛ) = (3, 1, 0, −½)?',
      steps: [
        'n = 3 es un entero positivo. Para ese nivel, l puede ser 0, 1 o 2.',
        'l = 1 representa el subnivel p; permite mₗ = −1, 0 o +1.',
        'mₗ = 0 está permitido y el espín puede tomar el valor −½.'
      ],
      answer: 'El conjunto es válido y corresponde al subnivel 3p.'
    },
    quiz: [
      { q: 'Si n = 3, ¿qué valores de l son posibles?', options: ['0, 1 y 2', '1, 2 y 3', '0, 1, 2 y 3'], correct: 0, why: 'l toma valores enteros entre 0 y n − 1.' },
      { q: '¿Cuántos orbitales hay en un subnivel d?', options: ['3', '5', '10'], correct: 1, why: 'Para d, l = 2: hay 2l + 1 = 5 orbitales.' },
      { q: '¿Cuál es válido si l = 1?', options: ['mₗ = +2', 'mₗ = −2', 'mₗ = 0'], correct: 2, why: 'mₗ solo puede ser −1, 0 o +1.' },
      { q: 'Dos electrones de un mismo orbital deben diferir en:', options: ['n', 'l', 'mₛ'], correct: 2, why: 'Comparten n, l y mₗ, pero el principio de Pauli exige que tengan mₛ opuestos.' },
      { q: '¿Cuál conjunto (n, l, mₗ, mₛ) es válido?', options: ['(2, 2, 0, +½)', '(4, 3, +3, −½)', '(3, 2, −3, +½)'], correct: 1, why: 'Para n = 4 se permite l = 3. En ese subnivel, mₗ puede ser +3 y mₛ puede ser −½.' }
    ]
  }
];
