/* Módulos de Química del portal. No requiere servicios externos. */
window.PORTAL.chemistry = [
  {
    id: 'estructura-atomica',
    icon: 'Z',
    name: 'Estructura atómica',
    presentationHtml: 'presentaciones/estructura-atomica.html',
    practice: '01_practica_estructura_atomica.tex',
    presentationOnly: true,
    tag: 'Tema 01 · Química',
    color: '#a3340f',
    description: 'Leé la notación de un átomo y distinguí un ion de un isótopo.',
    sections: ['Protones, neutrones y electrones', 'Número atómico Z y número másico A', 'Átomos neutros e iones', 'Isótopos y comprobador']
  },
  {
    id: 'masa-atomica-promedio',
    icon: 'u',
    name: 'Masa atómica promedio',
    presentationHtml: 'presentaciones/masa-atomica-promedio.html',
    practice: '02_practica_masa_atomica_promedio.tex',
    presentationOnly: true,
    tag: 'Tema 02 · Química',
    color: '#1d6a96',
    description: 'Usá las masas y abundancias de los isótopos para calcular un promedio ponderado.',
    sections: ['Masa isotópica y abundancia', 'Ejemplo resuelto: cloro', 'Explorador de mezclas', 'Práctica: magnesio']
  },
  {
    id: 'tabla-periodica',
    icon: '▦',
    name: 'Tabla periódica',
    presentationHtml: 'presentaciones/tabla-periodica.html',
    practice: '03_practica_tabla_periodica.tex',
    presentationOnly: true,
    tag: 'Tema 03 · Química',
    color: '#6b46a8',
    description: 'Ubicá y clasificá los elementos por grupo, período, familia y bloque.',
    sections: ['Grupos y períodos', 'Familias y tipos de elementos', 'Tabla interactiva de 118 elementos', 'Bloques s, p, d y f']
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
