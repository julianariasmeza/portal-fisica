window.PORTAL = {
  modules: [
    {
      id: 'vectores',
      icon: '↗',
      name: 'Magnitudes y vectores',
      tag: 'Fundamentos',
      color: '#7359e8',
      description: 'Magnitudes escalares y vectoriales, representación, suma, componentes y fuerzas concurrentes.',
      presentation: '1-2.tex',
      practice: 'practicavectores.tex',
      sections: [
        'Magnitudes escalares y vectoriales',
        'Representación de vectores',
        'Suma gráfica de vectores',
        'Vectores perpendiculares',
        'Componentes rectangulares',
        'Fuerzas concurrentes'
      ],
      concepts: [
        {
          title: 'Magnitudes escalares y vectoriales',
          text: 'Una magnitud escalar se describe mediante un valor y una unidad. Una magnitud vectorial requiere además dirección y sentido.',
          formula: '\\vec{A}'
        },
        {
          title: 'Componentes rectangulares',
          text: 'Si el ángulo se mide desde el eje horizontal positivo, las componentes se obtienen mediante seno y coseno.',
          formula: 'A_x=A\\cos(\\theta),\\quad A_y=A\\sin(\\theta)'
        },
        {
          title: 'Magnitud de un vector',
          text: 'Las componentes perpendiculares forman un triángulo rectángulo.',
          formula: '|\\vec{A}|=\\sqrt{A_x^2+A_y^2}'
        }
      ],
      example: {
        title: 'Componentes de una fuerza',
        statement: 'Una fuerza de 50 N forma un ángulo de 30° con el eje horizontal positivo. Determiná sus componentes.',
        steps: [
          'Datos: F = 50 N; θ = 30°.',
          'Fₓ = F cos(θ) = 50 cos(30°) = 43,30 N.',
          'Fᵧ = F sen(θ) = 50 sen(30°) = 25,00 N.'
        ],
        answer: 'Fₓ = 43,30 N; Fᵧ = 25,00 N.'
      },
      quiz: [
        {
          q: '¿Cuál de estas magnitudes es vectorial?',
          options: ['Masa', 'Temperatura', 'Desplazamiento', 'Tiempo'],
          correct: 2,
          why: 'El desplazamiento tiene magnitud, dirección y sentido.'
        },
        {
          q: 'Un vector de 10 N apunta horizontalmente a la derecha. Su componente vertical es:',
          options: ['10 N', '0 N', '−10 N', '5 N'],
          correct: 1,
          why: 'El vector no tiene componente vertical.'
        },
        {
          q: 'Dos vectores perpendiculares de 3 N y 4 N tienen una resultante de:',
          options: ['7 N', '1 N', '12 N', '5 N'],
          correct: 3,
          why: 'Por Pitágoras: √(3²+4²) = 5 N.'
        }
      ]
    },

    {
      id: 'relativo',
      icon: '⇄',
      name: 'Movimiento relativo',
      tag: 'Cinemática',
      color: '#168d9b',
      description: 'Observadores, sistemas de referencia, vehículos y pasajeros en movimiento.',
      presentation: '2-2.tex',
      practice: 'practicamorelativo.tex',
      sections: [
        'Sistemas de referencia',
        'Velocidad relativa',
        'Vehículos en el mismo sentido',
        'Vehículos en sentidos contrarios',
        'Autobús y pasajeros',
        'Observadores externos'
      ],
      concepts: [
        {
          title: 'El movimiento depende del observador',
          text: 'Una persona sentada en un autobús está en reposo respecto al autobús, pero se mueve respecto al suelo.',
          formula: 'v_{P/S}=v_{P/B}+v_{B/S}'
        },
        {
          title: 'Velocidad relativa',
          text: 'En una dimensión se utilizan velocidades con signo; el signo indica el sentido.',
          formula: 'v_{A/B}=v_{A/S}-v_{B/S}'
        },
        {
          title: 'Rapidez relativa',
          text: 'La rapidez relativa es el valor absoluto de la velocidad relativa.',
          formula: '\\text{Rapidez relativa}=|v_{A/B}|'
        }
      ],
      example: {
        title: 'Pasajero dentro de un autobús',
        statement: 'Un autobús se mueve al este a 60 km/h. Un pasajero camina hacia atrás a 5 km/h respecto al autobús. ¿Cuál es su velocidad respecto al suelo?',
        steps: [
          'Datos: v(bus/suelo) = +60 km/h; v(pasajero/bus) = −5 km/h.',
          'v(pasajero/suelo) = v(pasajero/bus) + v(bus/suelo).',
          'v(pasajero/suelo) = −5 + 60 = +55 km/h.'
        ],
        answer: '55 km/h hacia el este respecto al suelo.'
      },
      quiz: [
        {
          q: 'Una persona sentada dentro de un autobús está, respecto al autobús:',
          options: ['Acelerando', 'En reposo', 'Moviéndose hacia atrás', 'En caída libre'],
          correct: 1,
          why: 'Su posición respecto al autobús no cambia.'
        },
        {
          q: 'A viaja a +80 km/h y B a +50 km/h. ¿Cuánto vale v(A/B)?',
          options: ['+130 km/h', '−30 km/h', '+30 km/h', '+50 km/h'],
          correct: 2,
          why: '80 − 50 = +30 km/h.'
        },
        {
          q: 'Un tren va a +90 km/h y una persona camina hacia atrás a −6 km/h respecto a él. Respecto al suelo va a:',
          options: ['+84 km/h', '−96 km/h', '+96 km/h', '−84 km/h'],
          correct: 0,
          why: '−6 + 90 = +84 km/h.'
        }
      ]
    },

    {
      id: 'mrua',
      icon: '◉',
      name: 'MRUA y caída libre',
      tag: 'Cinemática',
      color: '#e08a38',
      description: 'Aceleración constante, frenado, caída libre y lanzamientos verticales.',
      presentation: '3-2.tex',
      practice: 'practicaMRUA.tex',
      sections: [
        'MRUA horizontal',
        'Velocidad y aceleración',
        'Frenado y desaceleración',
        'Caída libre desde el reposo',
        'Lanzamiento hacia abajo',
        'Lanzamiento hacia arriba'
      ],
      concepts: [
        {
          title: 'Aceleración constante',
          text: 'La velocidad cambia la misma cantidad en intervalos de tiempo iguales.',
          formula: 'a=\\frac{v-v_0}{t}'
        },
        {
          title: 'Ecuaciones del MRUA',
          text: 'Estas expresiones suponen aceleración constante y desplazamiento con signo.',
          formula: 'v=v_0+at,\\quad d=v_0t+\\frac{at^2}{2}'
        },
        {
          title: 'Ecuación sin tiempo',
          text: 'Se utiliza cuando no se conoce ni se necesita el tiempo.',
          formula: 'v^2=v_0^2+2ad'
        },
        {
          title: 'Caída libre',
          text: 'En un modelo ideal, sin resistencia del aire, la aceleración gravitatoria tiene magnitud 9,8 m/s². El signo depende del eje elegido.',
          formula: 'g=9,8\\;\\mathrm{m/s^2}'
        }
      ],
      example: {
        title: 'Automóvil que parte del reposo',
        statement: 'Un automóvil parte del reposo y acelera uniformemente a 2,5 m/s² durante 8 s. Calculá su velocidad final y desplazamiento.',
        steps: [
          'Datos: v₀ = 0 m/s; a = 2,5 m/s²; t = 8 s.',
          'v = v₀ + at = 0 + 2,5(8) = 20 m/s.',
          'd = v₀t + at²/2 = 0 + 2,5(8²)/2 = 80 m.'
        ],
        answer: 'v = 20 m/s; d = 80 m.'
      },
      quiz: [
        {
          q: 'La unidad SI de aceleración es:',
          options: ['m/s', 'm/s²', 'km/h', 'm²/s'],
          correct: 1,
          why: 'La aceleración es cambio de velocidad por unidad de tiempo.'
        },
        {
          q: 'Un objeto parte del reposo con a = 3 m/s² durante 4 s. Su velocidad final es:',
          options: ['7 m/s', '3 m/s', '12 m/s', '24 m/s'],
          correct: 2,
          why: 'v = 0 + 3(4) = 12 m/s.'
        },
        {
          q: 'Con el eje positivo hacia arriba, la aceleración gravitatoria es:',
          options: ['+9,8 m/s²', '0 m/s²', '−9,8 m/s²', 'Depende de la masa'],
          correct: 2,
          why: 'La gravedad apunta hacia abajo.'
        }
      ]
    },

    {
      id: 'graficas',
      icon: '⌁',
      name: 'Gráficas del movimiento',
      tag: 'Representación',
      color: '#d35d87',
      description: 'Interpretación de gráficas d–t, rapidez–tiempo y velocidad–tiempo.',
      presentation: '4.tex',
      practice: 'practicagraficas.tex',
      sections: [
        'Distancia y desplazamiento',
        'Gráficas posición–tiempo',
        'Pendiente y velocidad',
        'Gráficas rapidez–tiempo',
        'Áreas bajo la curva',
        'Gráficas velocidad–tiempo'
      ],
      concepts: [
        {
          title: 'Gráfica posición–tiempo',
          text: 'La pendiente de una gráfica de posición en función del tiempo representa la velocidad en el intervalo.',
          formula: 'v=\\frac{\\Delta d}{\\Delta t}'
        },
        {
          title: 'Gráfica rapidez–tiempo',
          text: 'El área bajo la curva representa la distancia recorrida.',
          formula: '\\text{Distancia}=\\text{área bajo la curva}'
        },
        {
          title: 'Gráfica velocidad–tiempo',
          text: 'El área algebraica bajo la curva representa el desplazamiento; las regiones negativas se restan.',
          formula: '\\Delta d=\\text{área con signo}'
        }
      ],
      example: {
        title: 'Interpretación de una gráfica d–t',
        statement: 'Un móvil cambia de posición de 2 m a 14 m entre t = 1 s y t = 5 s. Determiná su velocidad media.',
        steps: [
          'Datos: d₁ = 2 m; d₂ = 14 m; t₁ = 1 s; t₂ = 5 s.',
          'v = Δd/Δt = (14 − 2)/(5 − 1).',
          'v = 12/4 = 3 m/s.'
        ],
        answer: 'v = +3 m/s.'
      },
      quiz: [
        {
          q: 'En una gráfica posición–tiempo, la pendiente representa:',
          options: ['Aceleración', 'Fuerza', 'Velocidad', 'Masa'],
          correct: 2,
          why: 'v = Δd/Δt.'
        },
        {
          q: 'El área bajo una gráfica rapidez–tiempo representa:',
          options: ['Distancia', 'Aceleración', 'Masa', 'Tiempo'],
          correct: 0,
          why: 'El área tiene unidades de (m/s)·s = m.'
        },
        {
          q: 'Una línea horizontal en una gráfica posición–tiempo indica:',
          options: [
            'Velocidad constante distinta de cero',
            'Reposo',
            'Aceleración constante',
            'Caída libre'
          ],
          correct: 1,
          why: 'La posición no cambia con el tiempo.'
        }
      ]
    },

    {
      id: 'dinamica',
      icon: '⚖',
      name: 'Dinámica y leyes de Newton',
      tag: 'Dinámica',
      color: '#3469b3',
      description: 'Segunda ley de Newton, diagramas de cuerpo libre, fuerza normal, fricción, planos inclinados y sistemas de poleas.',
      presentation: '5.tex',
      practice: 'practicanewton3.tex',
      sections: [
        'Leyes de Newton',
        'Diagramas de cuerpo libre',
        'Fuerzas horizontales e inclinadas',
        'Fuerza normal y fricción',
        'Planos inclinados',
        'Máquina de Atwood',
        'Bloques conectados mediante poleas'
      ],
      concepts: [
        {
          title: 'Segunda ley de Newton',
          text: 'La fuerza resultante sobre un cuerpo es igual al producto de su masa por la aceleración.',
          formula: '\\sum F=ma'
        },
        {
          title: 'Peso de un cuerpo',
          text: 'El peso es la fuerza gravitatoria que actúa sobre un cuerpo.',
          formula: 'P=mg'
        },
        {
          title: 'Componentes de una fuerza',
          text: 'Cuando el ángulo se mide respecto al eje horizontal, se utilizan coseno y seno para obtener las componentes.',
          formula: 'F_x=F\\cos\\theta,\\quad F_y=F\\sin\\theta'
        },
        {
          title: 'Fuerza de fricción cinética',
          text: 'La fricción cinética se opone al deslizamiento relativo entre dos superficies.',
          formula: 'f_k=\\mu_k N'
        },
        {
          title: 'Plano inclinado',
          text: 'El peso se descompone en una componente paralela y otra perpendicular al plano.',
          formula: 'P_x=mg\\sin\\theta,\\quad P_y=mg\\cos\\theta'
        },
        {
          title: 'Máquina de Atwood',
          text: 'Para dos masas colgantes unidas por una cuerda ideal, la aceleración depende de la diferencia de sus pesos.',
          formula: 'a=\\frac{P_{mayor}-P_{menor}}{m_1+m_2}'
        },
        {
          title: 'Bloque horizontal y masa colgante',
          text: 'Si la masa colgante desciende y existe fricción sobre el bloque horizontal, esta se opone al movimiento.',
          formula: 'a=\\frac{P_{colgante}-f_k}{m_1+m_2}'
        }
      ],
      example: {
        title: 'Bloque horizontal con fricción y polea',
        statement: 'Un bloque de 20 kg está conectado mediante una cuerda ideal a una masa colgante de 33 kg. Si la fricción cinética sobre el bloque es de 21,56 N, determiná la aceleración y la tensión. Utilizá g = 9,8 m/s².',
        steps: [
          'Datos: m₁ = 20 kg; m₂ = 33 kg; fₖ = 21,56 N; g = 9,8 m/s².',
          'Peso colgante: P₂ = 33(9,8) = 323,4 N.',
          'Aceleración: a = (P₂ − fₖ)/(m₁ + m₂).',
          'a = (323,4 − 21,56)/(20 + 33) = 5,70 m/s².',
          'Tensión: T = m₁a + fₖ.',
          'T = 20(301,84/53) + 21,56 = 135,46 N.'
        ],
        answer: 'a ≈ 5,70 m/s²; T ≈ 135,46 N.'
      },
      quiz: [
        {
          q: '¿Cuál es la expresión de la segunda ley de Newton?',
          options: ['P = mg', 'ΣF = ma', 'v = d/t', 'f = μN'],
          correct: 1,
          why: 'La fuerza resultante es igual a la masa multiplicada por la aceleración.'
        },
        {
          q: 'Un bloque de 10 kg recibe una fuerza resultante de 50 N. ¿Cuál es su aceleración?',
          options: ['0,2 m/s²', '50 m/s²', '5 m/s²', '500 m/s²'],
          correct: 2,
          why: 'a = F/m = 50/10 = 5 m/s².'
        },
        {
          q: 'Un bloque de 20 kg está sobre una superficie horizontal. Si μₖ = 0,20, ¿cuánto vale la fricción cinética?',
          options: ['196 N', '39,2 N', '98 N', '4 N'],
          correct: 1,
          why: 'N = 20(9,8) = 196 N; fₖ = 0,20(196) = 39,2 N.'
        },
        {
          q: 'En un plano inclinado, ¿cuál es la componente del peso paralela al plano?',
          options: ['mg cos θ', 'mg', 'mg sen θ', 'ma'],
          correct: 2,
          why: 'La componente paralela del peso tiene magnitud mg sen θ.'
        },
        {
          q: 'En una máquina de Atwood ideal con masas diferentes, ¿cuál masa desciende?',
          options: ['La menor', 'La mayor', 'Ambas', 'Ninguna'],
          correct: 1,
          why: 'La masa mayor tiene un peso mayor y desciende.'
        }
      ]
    },

    {
      "id": "trabajo-energia",
      "icon": "↯",
      "name": "Trabajo y energía",
      "tag": "Energía",
      "color": "#a75a23",
      "description": "Trabajo de una fuerza, energía cinética y potencial, conservación de la energía y potencia.",
      "presentation": "presentacion-trabajo-energia.tex",
      "practice": "practica-trabajo-energia.tex",
      "sections": [
        "Trabajo y signo",
        "Energía cinética",
        "Energía potencial gravitatoria",
        "Conservación de la energía mecánica",
        "Potencia media"
      ],
      "concepts": [
        {
          "title": "Trabajo de una fuerza constante",
          "text": "Solo aporta al trabajo la componente de la fuerza en la dirección del desplazamiento. El trabajo es positivo si favorece el movimiento, negativo si se opone y cero si la fuerza es perpendicular. Se mide en joules (J).",
          "formula": "W=Fd\\cos\\theta"
        },
        {
          "title": "Energía cinética y trabajo neto",
          "text": "La energía cinética depende de la masa y del cuadrado de la rapidez. El trabajo de todas las fuerzas, sumado con signo, es igual al cambio de energía cinética.",
          "formula": "E_c=\\frac{mv^2}{2}\\quad W_{neto}=\\Delta E_c"
        },
        {
          "title": "Energía potencial gravitatoria",
          "text": "Cerca de la superficie terrestre usamos g = 9,8 m/s². La altura h se mide desde el nivel cero elegido; lo que importa en una caída es el cambio de altura.",
          "formula": "E_p=mgh"
        },
        {
          "title": "Conservación de la energía mecánica",
          "text": "Si solo la gravedad realiza trabajo, la suma de energía cinética y potencial se mantiene. Si actúa fricción cinética, parte de la energía mecánica se transforma en energía térmica.",
          "formula": "E_m=E_c+E_p"
        },
        {
          "title": "Potencia media",
          "text": "Es el trabajo realizado por unidad de tiempo. Un watt equivale a un joule por segundo.",
          "formula": "P_{media}=\\frac{W}{\\Delta t}"
        }
      ],
      "example": {
        "title": "De la altura a la rapidez",
        "statement": "Se suelta una pelota de 2 kg desde 5 m de altura. ¿Cuál es su rapidez justo antes de tocar el suelo? Despreciá la resistencia del aire y tomá g = 9,8 m/s².",
        "steps": [
          "Datos: m = 2 kg; hᵢ = 5 m; h_f = 0 m; vᵢ = 0 m/s.",
          "Fórmula: E_c inicial + E_p inicial = E_c final + E_p final.",
          "Sustitución: 0 + 2(9,8)(5) = ½(2)v² + 0.",
          "Procedimiento: la energía inicial es 98 J; v² = 98 m²/s²."
        ],
        "answer": "La rapidez al llegar al suelo es v ≈ 9,90 m/s."
      },
      "quiz": [
        {
          "q": "Una fuerza de 20 N forma 60° con un desplazamiento de 5 m. ¿Qué trabajo realiza?",
          "options": [
            "100 J",
            "50 J",
            "20 J",
            "0 J"
          ],
          "correct": 1,
          "why": "W = 20(5) cos 60° = 50 J."
        },
        {
          "q": "Si la rapidez se duplica y la masa no cambia, la energía cinética:",
          "options": [
            "Se duplica",
            "No cambia",
            "Se reduce a la mitad",
            "Se cuadruplica"
          ],
          "correct": 3,
          "why": "La energía cinética es proporcional a v²."
        },
        {
          "q": "¿Qué trabajo hace una fricción de 6 N que se opone a un desplazamiento de 4 m?",
          "options": [
            "−24 J",
            "24 J",
            "−1,5 J",
            "0 J"
          ],
          "correct": 0,
          "why": "La fricción es opuesta al desplazamiento: cos 180° = −1."
        },
        {
          "q": "En una caída ideal desde el reposo, con el suelo como referencia, al perder la mitad de la altura inicial:",
          "options": [
            "Desaparece la energía mecánica",
            "La energía potencial se duplica",
            "La energía cinética iguala a la potencial",
            "La rapidez llega a la mitad de su valor final"
          ],
          "correct": 2,
          "why": "Con el suelo como referencia, la energía potencial que queda es la mitad de la inicial; la otra mitad se convirtió en cinética."
        },
        {
          "q": "Una máquina hace 180 J de trabajo en 6 s. ¿Cuál es su potencia media?",
          "options": [
            "1080 W",
            "30 W",
            "180 W",
            "6 W"
          ],
          "correct": 1,
          "why": "P = W/Δt = 180/6 = 30 W."
        }
      ]
    },

    {
      "id": "gravitacion",
      "icon": "◌",
      "name": "Gravitación",
      "presentation": "presentacion-gravitacion.tex",
      "practice": "practica-gravitacion.tex",
      "tag": "Gravedad",
      "color": "#4663b5",
      "description": "Ley de gravitación universal, campo gravitatorio, masa, peso y distancia al centro.",
      "sections": [
        "Ley de Newton",
        "Distancia entre centros",
        "Campo gravitatorio",
        "Masa y peso",
        "Energía potencial gravitatoria"
      ],
      "concepts": [
        {
          "title": "Ley de gravitación universal",
          "text": "Dos masas se atraen con fuerzas iguales en magnitud y de sentido opuesto. Para cuerpos esféricos que no se superponen, r es la distancia entre sus centros. G ≈ 6,67 × 10⁻¹¹ N·m²/kg².",
          "formula": "F=\\frac{Gm_1m_2}{r^2}"
        },
        {
          "title": "Relación inversa con el cuadrado",
          "text": "Duplicar la distancia entre centros reduce la fuerza a la cuarta parte. Triplicarla reduce la fuerza a la novena parte, si las masas no cambian.",
          "formula": "r: r_0 → 2r_0 \\quad F: F_0 → F_0/4"
        },
        {
          "title": "Campo gravitatorio",
          "text": "En el exterior de un cuerpo esférico de masa M, g mide la fuerza por kilogramo. A una altura h sobre la superficie se usa r = R + h, no solo h.",
          "formula": "g=\\frac{GM}{r^2}\\quad r=R+h"
        },
        {
          "title": "Masa y peso",
          "text": "La masa se mide en kilogramos y no cambia al ir a otro planeta. El peso es una fuerza, se mide en newtons y cambia con el campo gravitatorio.",
          "formula": "P=mg"
        },
        {
          "title": "De energía a gravitación",
          "text": "En Trabajo y energía usamos ΔEₚ ≈ mgΔh cerca de la superficie. Si la altura cambia mucho y g ya no es casi constante, se usa la expresión gravitatoria general, con cero en el infinito.",
          "formula": "E_p=-\\frac{GMm}{r}"
        }
      ],
      "example": {
        "title": "Peso en la superficie y a gran altura",
        "statement": "Una persona de 60 kg tiene un peso de 588 N en la superficie terrestre. ¿Cuánto pesaría a una altura igual a un radio terrestre R? Despreciá la rotación de la Tierra.",
        "steps": [
          "Datos: h = R, r inicial = R y r final = R + h = 2R.",
          "Fórmula: g = GM/r². A distancia 2R, g es la cuarta parte del valor de superficie.",
          "Sustitución: g = 9,8/4 = 2,45 m/s².",
          "Procedimiento: P = mg = 60(2,45) = 147 N."
        ],
        "answer": "Su peso es 147 N. Su masa sigue siendo de 60 kg."
      },
      "quiz": [
        {
          "q": "Si se triplica la distancia entre centros y las masas no cambian, la fuerza gravitatoria queda en:",
          "options": [
            "9F",
            "3F",
            "F/9",
            "F/3"
          ],
          "correct": 2,
          "why": "La fuerza es inversamente proporcional a r²; al triplicar r, se divide entre 9."
        },
        {
          "q": "Si una de las dos masas se duplica sin cambiar la distancia entre centros, la fuerza:",
          "options": [
            "Se duplica",
            "Se cuadruplica",
            "No cambia",
            "Se divide entre dos"
          ],
          "correct": 0,
          "why": "F es directamente proporcional al producto de las masas."
        },
        {
          "q": "Un objeto está a una altura de 2R sobre un planeta de radio R. ¿Qué distancia se usa en la fórmula de g?",
          "options": [
            "R",
            "2R",
            "4R",
            "3R"
          ],
          "correct": 3,
          "why": "La distancia se mide desde el centro: R + 2R = 3R."
        },
        {
          "q": "¿Qué magnitud cambia cuando un astronauta va de la Tierra a la Luna?",
          "options": [
            "La masa",
            "El peso",
            "La cantidad de materia",
            "Ninguna"
          ],
          "correct": 1,
          "why": "La masa no cambia, pero P = mg y el campo gravitatorio lunar es menor."
        },
        {
          "q": "Si la Tierra atrae a la Luna, ¿qué fuerza ejerce la Luna sobre la Tierra?",
          "options": [
            "Ninguna",
            "Una mayor",
            "Una de igual magnitud y sentido opuesto",
            "Una menor"
          ],
          "correct": 2,
          "why": "Son un par de acción y reacción; las aceleraciones pueden diferir porque sus masas son diferentes."
        }
      ]
    }
  ]
};
