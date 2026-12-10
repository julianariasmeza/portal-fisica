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
    practice: 'practica-numeros-cuanticos.pdf',
    solution: 'solucionario-numeros-cuanticos.pdf',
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
  },
  {
    "id": "nomenclatura-inorganica",
    "icon": "NO",
    "name": "Nomenclatura inorgánica",
    "tag": "Lenguaje químico",
    "color": "#4f46b4",
    "description": "Reconocé la familia, elegí la regla y aprendé a pasar de la fórmula al nombre y del nombre a la fórmula.",
    "presentationHtml": "presentaciones/nomenclatura-inorganica.html",
    "practice": "practica-nomenclatura-inorganica.pdf",
    "solution": "solucionario-nomenclatura-inorganica.pdf",
    "labHtml": "laboratorios/nomenclatura-inorganica.html",
    "labTitle": "Constructor de fórmulas iónicas",
    "labIntro": "Elegí un compuesto, probá la proporción de iones y comprobá cuándo la fórmula queda neutra.",
    "sections": [
      "01 · Bases y números de oxidación",
      "02 · Compuestos binarios",
      "03 · Compuestos ternarios",
      "04 · Sales de amonio y compuestos covalentes"
    ],
    "concepts": [
      {
        "title": "01 · Bases: primero reconocé la familia",
        "text": "Contá símbolos distintos, no átomos. En Ca(OH)₂ hay Ca, O y H. La suma de números de oxidación, multiplicados por sus subíndices, da 0 en un compuesto neutro y la carga en un ion. Número romano ≠ subíndice.",
        "formula": "Ca(OH)₂ → 3 elementos"
      },
      {
        "title": "02 · Óxidos metálicos, hidruros y sales binarias",
        "text": "Metal + O: óxido metálico. Metal + H: hidruro metálico. Metal + un no metal como Cl o S: sal binaria. En Stock el romano indica el número de oxidación del metal cuando hay que distinguirlo; con sodio, calcio o magnesio no hace falta en estos ejercicios.",
        "formula": "FeO → óxido de hierro (II)"
      },
      {
        "title": "02 · Óxidos no metálicos y prefijos",
        "text": "Los prefijos mono-, di-, tri-, tetra-, penta- y hexa- cuentan átomos; el nombre indica exactamente los subíndices. No simplifiqués una fórmula molecular obtenida a partir de prefijos.",
        "formula": "N₂O₄ → tetróxido de dinitrógeno"
      },
      {
        "title": "02 · Hidrácidos: fijate en el estado",
        "text": "En este módulo, los halogenuros de hidrógeno en disolución acuosa se nombran con «ácido …hídrico». La misma fórmula en fase gaseosa se nombra como halogenuro de hidrógeno.",
        "formula": "HCl(g) ≠ HCl(ac) en el nombre"
      },
      {
        "title": "03 · Hidróxidos",
        "text": "OH⁻ es un grupo con carga −1. Si lo necesitás más de una vez, colocá el grupo entre paréntesis y escribí el subíndice afuera. Stock distingue los metales de número de oxidación variable.",
        "formula": "Fe(OH)₃ → hidróxido de hierro (III)"
      },
      {
        "title": "03 · Oxiácidos y sales ternarias",
        "text": "En las series trabajadas, ácido …oso da ion …ito, y ácido …ico da ion …ato. Conservá hipo- o per- cuando corresponda. Combiná el oxianión con el catión en la proporción mínima neutra.",
        "formula": "H₂SO₄ → SO₄²⁻ → Na₂SO₄"
      },
      {
        "title": "04 · Amonio y compuestos entre no metales",
        "text": "NH₄⁺ es un catión completo: se usa balance de cargas, no prefijos. En halogenuros covalentes como PCl₃ y compuestos como CS₂, los prefijos indican los átomos. Son dos métodos distintos.",
        "formula": "(NH₄)₂S · tricloruro de fósforo"
      }
    ],
    "example": {
      "title": "Fórmula → nombre · Fe₂O₃",
      "statement": "Nombrá Fe₂O₃ con el sistema Stock.",
      "steps": [
        "Es un óxido metálico: hierro + oxígeno.",
        "En este óxido, cada O aporta −2. Tres O aportan −6.",
        "Si x es el número de oxidación del Fe, 2x + 3(−2) = 0. Por tanto, x = +3.",
        "El número romano III distingue este óxido del FeO, donde el hierro es +2."
      ],
      "answer": "Óxido de hierro (III)."
    },
    "extraExamples": [
      {
        "title": "Nombre → fórmula · sulfato de aluminio",
        "statement": "Escribí la fórmula del sulfato de aluminio.",
        "steps": [
          "Identificá el catión Al³⁺ y el anión sulfato SO₄²⁻.",
          "La menor carga común en valor absoluto es 6: hacen falta 2 Al³⁺ y 3 SO₄²⁻.",
          "Escribí primero el catión. Como hay tres grupos sulfato, usá paréntesis.",
          "Verificá: 2(+3) + 3(−2) = 0."
        ],
        "answer": "Al₂(SO₄)₃."
      },
      {
        "title": "Amonio · tratá el catión como un grupo",
        "statement": "Formulá el sulfuro de amonio.",
        "steps": [
          "El ion amonio es NH₄⁺ y el sulfuro es S²⁻.",
          "Hacen falta dos iones NH₄⁺ para compensar un S²⁻.",
          "Los paréntesis indican que se repite todo el ion NH₄⁺, no solo el H."
        ],
        "answer": "(NH₄)₂S."
      },
      {
        "title": "Prefijos · no crucés números de oxidación",
        "statement": "Formulá el pentóxido de dinitrógeno.",
        "steps": [
          "«Di-» indica dos átomos de nitrógeno.",
          "«Pentóxido» indica cinco átomos de oxígeno.",
          "Escribí esos números como subíndices de los elementos correspondientes."
        ],
        "answer": "N₂O₅."
      }
    ],
    "quiz": [
      {
        "level": "Bases",
        "q": "¿Cuántos elementos distintos aparecen en Ca(OH)₂?",
        "options": [
          "2",
          "3",
          "5"
        ],
        "correct": 1,
        "why": "Son Ca, O y H. Los paréntesis y subíndices cambian cantidades, no la identidad de los elementos."
      },
      {
        "level": "Bases",
        "q": "En óxido de hierro (III), ¿qué indica III?",
        "options": [
          "Tres átomos de Fe",
          "Tres átomos de O",
          "Número de oxidación +3 del Fe"
        ],
        "correct": 2,
        "why": "El romano indica el número de oxidación, no cuántos átomos hay."
      },
      {
        "level": "Binarios · óxidos",
        "q": "¿Cómo se nombra Cu₂O con Stock?",
        "options": [
          "Óxido de cobre (I)",
          "Óxido de cobre (II)",
          "Óxido de cobre (III)"
        ],
        "correct": 0,
        "why": "Dos cobres compensan la carga formal −2 del oxígeno: 2x − 2 = 0."
      },
      {
        "level": "Binarios · hidruros",
        "q": "¿Cuál es la fórmula del hidruro de calcio?",
        "options": [
          "Ca₂H",
          "CaH₂",
          "CaH"
        ],
        "correct": 1,
        "why": "Ca²⁺ se compensa con dos H⁻."
      },
      {
        "level": "Binarios · sales",
        "q": "¿Cómo se nombra MgS?",
        "options": [
          "Sulfato de magnesio",
          "Sulfito de magnesio",
          "Sulfuro de magnesio"
        ],
        "correct": 2,
        "why": "S²⁻ es sulfuro. No hay oxígeno: no es sulfato ni sulfito."
      },
      {
        "level": "Binarios · prefijos",
        "q": "¿Cuál es el nombre de Br₂O con prefijos?",
        "options": [
          "Monóxido de dibromo",
          "Dióxido de bromo",
          "Monóxido de bromo"
        ],
        "correct": 0,
        "why": "Hay un O y dos Br."
      },
      {
        "level": "Binarios · hidrácidos",
        "q": "¿En cuál caso se usa el nombre ácido bromhídrico?",
        "options": [
          "Br₂(g)",
          "HBr(ac)",
          "HBr(g)"
        ],
        "correct": 1,
        "why": "El nombre de hidrácido corresponde a la disolución acuosa. HBr(g) se llama bromuro de hidrógeno."
      },
      {
        "level": "Ternarios · hidróxidos",
        "q": "¿Cómo se escribe hidróxido de cobre (II)?",
        "options": [
          "CuOH",
          "CuOH₂",
          "Cu(OH)₂"
        ],
        "correct": 2,
        "why": "Cu²⁺ requiere dos OH⁻: el paréntesis conserva el grupo."
      },
      {
        "level": "Ternarios · oxiácidos",
        "q": "¿Qué oxianión corresponde al ácido nitroso, HNO₂?",
        "options": [
          "Nitrito, NO₂⁻",
          "Nitrato, NO₃⁻",
          "Nitruro, N³⁻"
        ],
        "correct": 0,
        "why": "La terminación «-oso» del ácido pasa a «-ito» en su anión."
      },
      {
        "level": "Ternarios · sales",
        "q": "¿Cómo se nombra Na₂CO₃?",
        "options": [
          "Carburo de sodio",
          "Carbonato de sodio",
          "Hidróxido de sodio"
        ],
        "correct": 1,
        "why": "CO₃²⁻ es carbonato; dos Na⁺ compensan su carga."
      },
      {
        "level": "Amonio y otros",
        "q": "¿Cuál es la fórmula del sulfato de amonio?",
        "options": [
          "NH₄SO₄",
          "NH₄(SO₄)₂",
          "(NH₄)₂SO₄"
        ],
        "correct": 2,
        "why": "Se necesitan dos NH₄⁺ para compensar un SO₄²⁻."
      },
      {
        "level": "Amonio y otros",
        "q": "¿Qué nombre corresponde a PCl₃?",
        "options": [
          "Tricloruro de fósforo",
          "Cloruro de trifósforo",
          "Tricloruro de amonio"
        ],
        "correct": 0,
        "why": "El prefijo «tri-» cuenta los tres Cl; no hay un catión poliatómico que equilibrar."
      },
      {
        "level": "Mixta",
        "q": "¿Cuál se obtiene por prefijos, sin simplificar subíndices?",
        "options": [
          "Al₂(SO₄)₃",
          "N₂O₄",
          "Ca(OH)₂"
        ],
        "correct": 1,
        "why": "«Tetróxido de dinitrógeno» especifica 4 O y 2 N. N₂O₄ no se reduce a NO₂."
      },
      {
        "level": "Mixta",
        "q": "KClO₃ contiene K, Cl y O. ¿Cómo se clasifica?",
        "options": [
          "Binario",
          "Cuaternario",
          "Ternario"
        ],
        "correct": 2,
        "why": "Es ternario porque contiene tres elementos distintos, aunque el oxígeno se repita."
      }
    ]
  },
  {
    "id": "reacciones-quimicas",
    "icon": "→",
    "name": "Reacciones químicas",
    "tag": "Transformaciones y conservación",
    "color": "#1b746b",
    "description": "Identificá reactivos y productos, reconocé el patrón de reacción y balanceá ecuaciones por tanteo sin cambiar los subíndices.",
    "presentationHtml": "presentaciones/reacciones-quimicas.html",
    "practice": "practica-reacciones-quimicas.pdf",
    "solution": "solucionario-reacciones-quimicas.pdf",
    "labHtml": "laboratorios/reacciones-quimicas.html",
    "labTitle": "Balanza de átomos",
    "labIntro": "Mové los coeficientes y compará el número de átomos a ambos lados. Las fórmulas se mantienen fijas.",
    "sections": [
      "01 · Cómo leer una ecuación",
      "02 · Clasificación por patrones",
      "03 · Balanceo por tanteo",
      "04 · Reto mixto y comprobación"
    ],
    "concepts": [
      {
        "title": "Reactivos, productos y flecha",
        "text": "Los reactivos van a la izquierda; los productos, a la derecha. El signo + separa sustancias en el mismo lado. Los símbolos (s), (l), (g) y (ac) indican el estado, no el número de átomos.",
        "formula": "Reactivos → productos"
      },
      {
        "title": "Coeficiente y subíndice",
        "text": "El coeficiente multiplica la fórmula entera. El subíndice es parte de la fórmula y no se cambia al balancear. Si no se escribe coeficiente, es 1.",
        "formula": "3 Ca(OH)₂ → 3 Ca, 6 O y 6 H"
      },
      {
        "title": "Combinación y descomposición",
        "text": "En combinación, dos o más reactivos forman un producto. En descomposición, un solo reactivo origina dos o más productos.",
        "formula": "A + B → AB · AB → A + B"
      },
      {
        "title": "Desplazamiento simple",
        "text": "Un elemento libre reemplaza a otro en un compuesto. A ambos lados aparecen un elemento libre y un compuesto.",
        "formula": "Zn + CuSO₄ → ZnSO₄ + Cu"
      },
      {
        "title": "Doble desplazamiento",
        "text": "Dos compuestos intercambian componentes. También se llama doble desplazamiento; en los ejemplos del módulo puede aparecer un sólido precipitado o formarse agua.",
        "formula": "CaCl₂ + Na₂CO₃ → CaCO₃ + 2 NaCl"
      },
      {
        "title": "Combustión",
        "text": "En la combustión completa de un hidrocarburo con O₂ se forman CO₂ y H₂O. No toda reacción que use O₂ es de este tipo: observá también los productos y el contexto.",
        "formula": "CH₄ + 2 O₂ → CO₂ + 2 H₂O"
      },
      {
        "title": "Balanceo por tanteo",
        "text": "Copiá las fórmulas, contá átomos, cambiá solo coeficientes y volvé a contar. En combustión completa suele servir ajustar C, después H y al final O. Usá los menores enteros positivos.",
        "formula": "2 H₂ + O₂ → 2 H₂O"
      }
    ],
    "example": {
      "title": "Formación de agua · del conteo al balance",
      "statement": "Balanceá H₂ + O₂ → H₂O e indicá el patrón de clasificación.",
      "steps": [
        "Empezá con 1 en todas las sustancias: hay H 2/2 y O 2/1.",
        "Colocá 2 delante de H₂O para tener dos O a la derecha. Ahora hay cuatro H en productos.",
        "Colocá 2 delante de H₂. Volvé a contar: H 4/4; O 2/2. Tenemos una combinación según el patrón de productos."
      ],
      "answer": "2 H₂ + O₂ → 2 H₂O. Coeficientes 2, 1, 2."
    },
    "extraExamples": [
      {
        "title": "Combustión del propano · C, H y O",
        "statement": "Balanceá C₃H₈ + O₂ → CO₂ + H₂O.",
        "steps": [
          "Ajustá C con 3 CO₂. Ajustá H con 4 H₂O.",
          "En productos hay 3 × 2 + 4 = 10 átomos de O; en reactivos se necesitan 5 O₂.",
          "Verificá C 3/3, H 8/8 y O 10/10."
        ],
        "answer": "C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O."
      },
      {
        "title": "Doble desplazamiento · el carbonato se conserva",
        "statement": "Balanceá CaCl₂ + Na₂CO₃ → CaCO₃ + NaCl.",
        "steps": [
          "Hay 1 Ca y 1 grupo CO₃ a cada lado.",
          "Colocá 2 delante de NaCl para igualar los 2 Na y 2 Cl.",
          "Comprobá Ca 1/1, Cl 2/2, Na 2/2, C 1/1 y O 3/3. Los compuestos intercambian componentes."
        ],
        "answer": "CaCl₂ + Na₂CO₃ → CaCO₃ + 2 NaCl."
      },
      {
        "title": "Descomposición · contá dentro de los paréntesis",
        "statement": "Balanceá Ca(OH)₂ → CaO + H₂O.",
        "steps": [
          "A la izquierda hay 1 Ca, 2 O y 2 H.",
          "A la derecha, CaO aporta un O y H₂O aporta el otro O y dos H.",
          "Cada elemento coincide. No cambiés una ecuación que ya está balanceada."
        ],
        "answer": "Ca(OH)₂ → CaO + H₂O. Coeficientes 1, 1, 1."
      }
    ],
    "quiz": [
      {
        "level": "Lectura",
        "q": "En 2 H₂ + O₂ → 2 H₂O, ¿cuáles son los reactivos?",
        "options": [
          "H₂ y O₂",
          "Solo H₂O",
          "O₂ y H₂O"
        ],
        "correct": 0,
        "why": "Están a la izquierda de la flecha."
      },
      {
        "level": "Lectura",
        "q": "¿Cuántos átomos de O hay en 3 Ca(OH)₂?",
        "options": [
          "2",
          "3",
          "6"
        ],
        "correct": 2,
        "why": "Hay 2 O en cada fórmula y 3 unidades: 3 × 2 = 6."
      },
      {
        "level": "Clasificación",
        "q": "2 Mg + O₂ → 2 MgO corresponde al patrón de:",
        "options": [
          "Descomposición",
          "Combinación",
          "Doble desplazamiento"
        ],
        "correct": 1,
        "why": "Dos reactivos originan un solo producto."
      },
      {
        "level": "Clasificación",
        "q": "CaCO₃ → CaO + CO₂ es una:",
        "options": [
          "Combinación",
          "Combustión completa",
          "Descomposición"
        ],
        "correct": 2,
        "why": "Un reactivo origina dos productos."
      },
      {
        "level": "Clasificación",
        "q": "Zn + CuSO₄ → ZnSO₄ + Cu es un:",
        "options": [
          "Desplazamiento simple",
          "Doble desplazamiento",
          "Proceso de combinación"
        ],
        "correct": 0,
        "why": "El zinc desplaza al cobre; no se intercambian dos compuestos entre sí."
      },
      {
        "level": "Clasificación",
        "q": "AgNO₃ + NaCl → AgCl + NaNO₃ es una:",
        "options": [
          "Combinación",
          "Doble desplazamiento",
          "Combustión"
        ],
        "correct": 1,
        "why": "Dos compuestos intercambian componentes; se forma AgCl."
      },
      {
        "level": "Clasificación",
        "q": "C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O es una:",
        "options": [
          "Descomposición",
          "Combinación",
          "Combustión completa"
        ],
        "correct": 2,
        "why": "Un hidrocarburo reacciona con O₂ y da CO₂ y H₂O."
      },
      {
        "level": "Balanceo",
        "q": "¿Qué se puede cambiar al balancear?",
        "options": [
          "Solo los coeficientes",
          "Los subíndices de los productos",
          "Las fórmulas de cada compuesto"
        ],
        "correct": 0,
        "why": "Los subíndices identifican sustancias y deben quedarse iguales."
      },
      {
        "level": "Balanceo",
        "q": "¿Qué coeficientes mínimos balancean H₂ + O₂ → H₂O?",
        "options": [
          "1, 1, 2",
          "2, 1, 2",
          "4, 2, 4"
        ],
        "correct": 1,
        "why": "4, 2, 4 conserva los átomos, pero se reduce al dividir entre 2."
      },
      {
        "level": "Balanceo",
        "q": "En C₃H₈ + O₂ → CO₂ + H₂O, ¿cuánto O₂ se requiere por cada C₃H₈?",
        "options": [
          "4",
          "6",
          "5"
        ],
        "correct": 2,
        "why": "3 CO₂ y 4 H₂O contienen 10 átomos de O: son cinco O₂."
      },
      {
        "level": "Balanceo",
        "q": "En CaCl₂ + Na₂CO₃ → CaCO₃ + NaCl, ¿qué coeficiente lleva NaCl?",
        "options": [
          "2",
          "1",
          "3"
        ],
        "correct": 0,
        "why": "Se requieren dos NaCl para conservar los dos sodios y los dos cloros."
      },
      {
        "level": "Reto mixto",
        "q": "¿Qué coeficientes mínimos balancean Al + O₂ → Al₂O₃, y cuál es el patrón?",
        "options": [
          "2, 3, 2 · descomposición",
          "4, 3, 2 · combinación",
          "4, 2, 2 · combinación"
        ],
        "correct": 1,
        "why": "A ambos lados hay 4 Al y 6 O; hay un solo producto."
      }
    ]
  }
];
