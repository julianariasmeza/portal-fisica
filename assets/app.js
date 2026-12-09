(() => {
  'use strict';

  const subjects = {
    fisica: { label: 'Física', icon: 'F', description: 'Movimiento, fuerzas y más', modules: window.PORTAL.modules },
    quimica: { label: 'Química', icon: 'Q', description: 'Átomos, electrones y más', modules: window.PORTAL.chemistry }
  };
  const allModules = Object.values(subjects).flatMap(subject => subject.modules);
  const app = document.getElementById('app');
  const nav = document.getElementById('nav');
  const crumb = document.getElementById('breadcrumbs');
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menu');

  let subject = 'fisica';
  let route = 'home';
  let tab = 'teoria';
  let quizIndex = 0;
  let selected = null;
  let checked = false;
  let search = '';
  let labResize = null;

  /* ---------- Estado guardado ---------- */
  const storage = 'fisica-portal-v1';
  let state = {};
  try { state = JSON.parse(localStorage.getItem(storage) || '{}'); } catch {}
  const save = () => { try { localStorage.setItem(storage, JSON.stringify(state)); } catch {} };

  /* ---------- Utilidades ---------- */
  const fmt = n => Number.isFinite(n)
    ? Number(n.toFixed(3)).toLocaleString('es-CR', { maximumFractionDigits: 3 })
    : '—';

  const esc = s => String(s).replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const progress = m => Math.round((state[m.id]?.length || 0) / m.quiz.length * 100);

  const icon = m =>
    `<span class="module-icon" style="background:${m.color}18;color:${m.color}">${m.icon}</span>`;

  const matches = m =>
    (m.name + ' ' + m.description + ' ' + m.sections.join(' '))
      .toLowerCase().includes(search.toLowerCase());

  /* Convierte la notación LaTeX de data.js a texto con <sub> y <sup>.
     Primero subíndices/superíndices y después fracciones, para que
     \frac{P_{mayor}-P_{menor}}{m_1+m_2} funcione. */
  function math(s) {
    return esc(s)
      .replace(/\\mathrm\{([^}]+)\}/g, '$1')
      .replace(/\\text\{([^}]+)\}/g, '$1')
      .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
      .replace(/\^([0-9])/g, '<sup>$1</sup>')
      .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
      .replace(/_([a-zA-Z0-9])/g, '<sub>$1</sub>')
      .replace(/\\vec\{([^}]+)\}/g, '$1⃗')
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
      .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
      .replace(/\\sum/g, '∑')
      .replace(/\\Delta/g, 'Δ')
      .replace(/\\theta/g, 'θ')
      .replace(/\\mu/g, 'μ')
      .replace(/\\cos/g, ' cos ')
      .replace(/\\sin/g, ' sen ')
      .replace(/\\quad/g, '  ')
      .replace(/\\[;,]/g, ' ')
      .replace(/\\/g, '');
  }

  /* ---------- Navegación ---------- */
  function currentModules() { return subjects[subject].modules; }

  function decodeRoute(hash) {
    const id = hash.replace(/^#/, '');
    if (Object.hasOwn(subjects, id)) return { subject: id, route: 'home' };
    for (const [key, science] of Object.entries(subjects)) {
      if (science.modules.some(m => m.id === id)) return { subject: key, route: id };
    }
    return { subject: 'fisica', route: 'home' };
  }

  function subjectTabs() {
    return `<nav class="subject-tabs" aria-label="Áreas de ciencias">${Object.entries(subjects).map(([id, science]) =>
      `<a class="subject-tab ${id === subject ? 'active' : ''}" href="#${id}" data-route="${id}" ${id === subject ? 'aria-current="true"' : ''}>
        <span class="subject-icon" aria-hidden="true">${science.icon}</span>
        <span><strong>${science.label}</strong><small>${science.description}</small></span>
      </a>`
    ).join('')}</nav>`;
  }

  function renderNav() {
    const modules = currentModules();
    nav.innerHTML =
      `<button class="nav-btn ${route === 'home' ? 'active' : ''}" data-route="home" ${route === 'home' ? 'aria-current="page"' : ''}><span class="nav-icon">▦</span> Panel principal</button>` +
      modules.map(m =>
        `<button class="nav-btn ${route === m.id ? 'active' : ''}" data-route="${m.id}" ${route === m.id ? 'aria-current="page"' : ''}><span class="nav-icon">${m.icon}</span>${m.name}</button>`
      ).join('');
  }

  function closeMenu() {
    sidebar.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  function setRoute(next) {
    if (subject !== next.subject) search = '';
    subject = next.subject;
    route = next.route;
    tab = 'teoria';
    quizIndex = 0;
    selected = null;
    checked = false;
  }

  function go(id) {
    setRoute(id === 'home' ? { subject, route: 'home' } : decodeRoute(id));
    const hash = '#' + (route === 'home' ? subject : route);
    if (location.hash !== hash) location.hash = hash;
    render();
    closeMenu();
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function render() {
  labResize?.disconnect();
  labResize = null;
  renderNav();

  const m = currentModules().find(x => x.id === route);
  const label = subjects[subject].label;
  crumb.innerHTML = m
    ? `<a href="#${subject}" data-route="home">${label}</a> / ${esc(m.name)}`
    : `<span aria-current="page">${label}</span> / Panel de aprendizaje`;

  app.innerHTML = (m ? subjectTabs() + renderModule(m) : renderHome());

  bind();
}
  /* ---------- Inicio ---------- */
  function renderHome() {
    const modules = currentModules();
    const done = modules.reduce((s, m) => s + (state[m.id]?.length || 0), 0);
    const total = modules.reduce((s, m) => s + (m.quiz?.length || 0), 0);
    const filtered = modules.filter(matches);
    return `
      <section class="hero">
        <div>
          <span class="eyebrow">TU ESPACIO DE APRENDIZAJE</span>
          <h1>Explorá las ciencias a tu ritmo.</h1>
          <p>Conceptos claros, ejemplos paso a paso, prácticas y herramientas interactivas para aprender a tu propio ritmo.</p>
          <button class="btn btn-white" data-route="${modules[0].id}">Comenzar con ${subjects[subject].label} →</button>
        </div>
        <div class="hero-art">⚛</div>
      </section>

      ${subjectTabs()}
<section class="stats" aria-label="Progreso en ${subjects[subject].label}">
  <div class="stat">
    <b>${String(modules.length).padStart(2, '0')}</b>
    <small>Módulos de estudio</small>
  </div>

  <div class="stat">
    <b>${done}/${total}</b>
    <small>Preguntas completadas</small>
  </div>

  <div class="stat">
    <b>${total ? Math.round(done / total * 100) : 0} %</b>
    <small>Avance de práctica</small>
  </div>
</section>

<div style="text-align:right;margin:12px 0 24px">
  <button class="btn btn-outline" id="reset-progress">
    Reiniciar todo mi progreso
  </button>
</div>

      <div class="section-head">
        <div><h2>Módulos de ${subjects[subject].label}</h2><p class="muted">Elegí un tema para comenzar o continuar.</p></div>
        <input id="search" class="search" type="search" placeholder="Buscar tema..." value="${esc(search)}" aria-label="Buscar tema">
      </div>
      <div id="module-list" class="cards">${cards(filtered)}</div>`;
  }

  function cards(ms) {
    return ms.length
      ? ms.map(m => `
        <article class="card">
          <div class="card-top">${icon(m)}<span class="tag">${m.tag}</span></div>
          <h3>${m.name}</h3>
          <p class="muted">${m.description}</p>
          <div class="progress-track"><div class="progress-fill" style="width:${progress(m)}%"></div></div>
          <div class="card-bottom">
            <span class="muted">${progress(m)} % completado</span>
            <button class="link-btn" data-route="${m.id}">Explorar módulo →</button>
          </div>
        </article>`).join('')
      : `<div class="empty">No se encontraron módulos.</div>`;
  }

  /* ---------- Módulo ---------- */
  function renderModule(m) {
    const tabs = [
      ['teoria', 'Conceptos'], ['ejemplo', 'Ejemplo resuelto'], ['practica', 'Práctica'],
      ['herramienta', 'Laboratorio'],
      ...(m.presentation || m.practice || m.solution ? [['recursos', 'Materiales']] : [])
    ];
    return `
      <div class="module-head">${icon(m)}
        <div>
          <span class="eyebrow">${m.tag}</span><h1>${m.name}</h1><div class="muted">${m.description}</div>
          ${m.presentationHtml ? `<p class="module-presentation"><a class="btn btn-primary" href="${esc(m.presentationHtml)}">Ver presentación</a></p>` : ''}
        </div>
      </div>
      <div class="tabs" role="tablist">
        ${tabs.map(([id, label]) =>
          `<button role="tab" aria-selected="${tab === id}" class="tab ${tab === id ? 'active' : ''}" data-tab="${id}">${label}</button>`
        ).join('')}
      </div>
      <div id="module-content">${content(m)}</div>`;
  }

  function content(m) {
    if (tab === 'teoria') {
      return `
        <div class="section-head"><div><h2>Aprendé los conceptos</h2><p class="muted">Ideas fundamentales y fórmulas del tema.</p></div></div>
        <div class="concept-grid">
          ${m.concepts.map(c => `
            <article class="panel">
              <h3>${c.title}</h3>
              <p class="muted">${c.text}</p>
              <div class="formula">${math(c.formula)}</div>
            </article>`).join('')}
        </div>
        <div class="panel"><h3>Contenidos del módulo</h3>
          <div class="topics">${m.sections.map(s => `<span class="topic">${s}</span>`).join('')}</div>
        </div>`;
    }

    if (tab === 'ejemplo') {
      return [m.example, ...(m.extraExamples || [])].map(example => `
        <div class="panel">
          <span class="eyebrow">EJEMPLO GUIADO</span>
          <h2 style="margin-top:10px">${example.title}</h2>
          <p>${example.statement}</p>
          <h3>Solución paso a paso</h3>
          ${example.steps.map((s, i) => `<div class="step"><span class="step-num">${i + 1}</span><span>${s}</span></div>`).join('')}
          <div class="answer">Respuesta: ${example.answer}</div>
        </div>`).join('');
    }

    if (tab === 'practica') return renderQuiz(m);
    if (tab === 'herramienta') return renderLab(m);

    /* Materiales */
    const files = [
      ['Presentación del tema', m.presentation, 'Conceptos, fórmulas y ejemplos'],
      ['Práctica de ejercicios', m.practice, 'Ejercicios para resolver'],
      ['Solucionario', m.solution, 'Respuestas y justificaciones para revisar después de practicar']
    ];
    return `
      <div class="panel">
        <h2>Archivos originales en LaTeX</h2>
        <p class="muted">Descargá los materiales completos para editar, compilar o utilizar en clase. Los diagramas TikZ se conservan en sus archivos fuente.</p>
        ${m.solution && m.presentationHtml ? `<p><a class="btn btn-outline" href="${esc(m.presentationHtml)}">Abrir presentación imprimible</a></p>` : ''}
        ${files.filter(([, file]) => file).map(([name, file, desc]) => renderResource(name, file, desc)).join('')}
      </div>
      <div class="panel"><h3>¿Cómo utilizar los archivos?</h3>
        <p>Podés abrirlos con un editor LaTeX o compilarlos en Overleaf. El portal web funciona independientemente de estos archivos.</p>
      </div>`;
  }

  function renderResource(name, file, desc) {
    const pdf = encodeURIComponent(file.replace(/\.tex$/i, '.pdf'));
    const tex = encodeURIComponent(file);
    return `
      <div class="resource">
        <div><b>📄 ${esc(name)}</b><p class="muted">${esc(desc)} · ${esc(file)}</p></div>
        <div class="resource-actions">
          <a class="btn btn-primary" href="materiales/${pdf}" target="_blank" rel="noopener">Ver PDF ↗</a>
          <a class="btn btn-outline" href="materiales/${pdf}" download>Descargar PDF ↓</a>
          ${file.toLowerCase().endsWith(".tex") ? `<a class="btn btn-outline" href="materiales/${tex}" download>Descargar .tex ↓</a>` : ''}
        </div>
      </div>`;
  }

  /* ---------- Práctica (quiz) ---------- */
  function renderQuiz(m) {
    const q = m.quiz[quizIndex];
    const answered = state[m.id] || [];
    const last = quizIndex === m.quiz.length - 1;
    return `
      <div class="panel">
        <div class="quiz-meta"><span>Pregunta ${quizIndex + 1} de ${m.quiz.length}</span><span>${answered.length} respondidas correctamente</span></div>
        <div class="progress-track" style="margin-bottom:25px"><div class="progress-fill" style="width:${(quizIndex + 1) / m.quiz.length * 100}%"></div></div>
        ${q.level ? `<p class="eyebrow">${esc(q.level)}</p>` : ''}
        <h2>${q.q}</h2>
        ${q.options.map((o, i) => `
          <button class="quiz-option ${selected === i ? 'selected' : ''} ${checked && i === q.correct ? 'correct' : ''} ${checked && selected === i && i !== q.correct ? 'wrong' : ''}" data-choice="${i}" ${checked ? 'disabled' : ''}>${String.fromCharCode(65 + i)}. ${o}</button>`).join('')}
        ${checked ? `<div class="answer">${selected === q.correct ? '¡Correcto!' : 'Revisá tu respuesta.'} ${q.why}</div>` : ''}
        <div style="display:flex;gap:10px;justify-content:space-between;margin-top:24px;flex-wrap:wrap">
          <button class="btn btn-outline" id="prev" ${quizIndex === 0 ? 'disabled' : ''}>← Anterior</button>
          ${checked
            ? `<button class="btn btn-primary" id="next">${last ? 'Volver al inicio' : 'Siguiente →'}</button>`
            : `<button class="btn btn-primary" id="check" ${selected === null ? 'disabled' : ''}>Comprobar respuesta</button>`}
        </div>
      </div>
      <p class="note">Las preguntas son una práctica interactiva complementaria. ${m.practice ? 'Descargá la práctica completa en la pestaña Materiales. ' : ''} El progreso se guarda únicamente en este navegador.</p>`;
  }

  /* ---------- Laboratorio ---------- */
  function field(id, label, value) {
    return `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="number" step="any" value="${value}"></div>`;
  }

  function graph() {
    return `<svg class="graph" viewBox="0 0 560 260" role="img" aria-label="Gráfica de posición contra tiempo">
      <g stroke="var(--border)" stroke-width="1">
        ${[50, 100, 150, 200].map(y => `<line x1="55" y1="${y}" x2="530" y2="${y}"/>`).join('')}
        ${[140, 230, 320, 410, 500].map(x => `<line x1="${x}" y1="20" x2="${x}" y2="215"/>`).join('')}
      </g>
      <g stroke="var(--muted)" stroke-width="2"><line x1="55" y1="215" x2="535" y2="215"/><line x1="55" y1="215" x2="55" y2="15"/></g>
      <polyline id="graph-line" fill="none" stroke="#7466ed" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" points="55,180 500,40"/>
      <g fill="var(--muted)" font-size="13"><text x="475" y="242">t (s)</text><text x="12" y="19">d (m)</text></g>
    </svg>`;
  }

  const periodicSample = [
    ['H', 'Hidrógeno', 1, 1, 1, 'no es alcalino', 'no metal', 's'],
    ['He', 'Helio', 2, 18, 1, 'gas noble', 'no metal', 's'],
    ['Li', 'Litio', 3, 1, 2, 'alcalino', 'metal', 's'],
    ['O', 'Oxígeno', 8, 16, 2, 'calcógeno', 'no metal', 'p'],
    ['Mg', 'Magnesio', 12, 2, 3, 'alcalinotérreo', 'metal', 's'],
    ['Si', 'Silicio', 14, 14, 3, 'familia del carbono', 'metaloide', 'p'],
    ['Cl', 'Cloro', 17, 17, 3, 'halógeno', 'no metal', 'p'],
    ['Ar', 'Argón', 18, 18, 3, 'gas noble', 'no metal', 'p'],
    ['Fe', 'Hierro', 26, 8, 4, 'metal de transición', 'metal', 'd']
  ];

  function renderIntroChemLab(m) {
    const labs = {
      atom: {
        title: 'Construí una especie',
        instruction: 'Cambiá la carga sin variar Z ni A. Después probá cambiar A: ¿cuál conteo cambia en cada caso? Es un modelo de conteo, no una predicción de iones estables.',
        fields: [
          field('atom-z', 'Número atómico Z', 12),
          field('atom-a', 'Número másico A', 24),
          field('atom-q', 'Carga q (entera, con signo)', 0)
        ],
        slide: 'comprobar'
      },
      mixture: {
        title: 'Cambiá la mezcla de cloro',
        instruction: 'Variá el porcentaje de cloro-35. La abundancia del cloro-37 se ajusta para sumar 100 %.',
        fields: [`<div class="field"><label for="cl-abundance">Abundancia del Cl-35 (%)</label>
          <input id="cl-abundance" type="range" min="0" max="100" step="0.01" value="75.77"></div>`],
        slide: 'explorador'
      },
      periodic: {
        title: 'Compará grupos, familias y bloques',
        instruction: 'Elegí un elemento de la muestra y leé su ficha. Compará el H y el Li, o el He y el Ar.',
        fields: [`<div class="field"><label for="periodic-choice">Elemento</label>
          <select id="periodic-choice">${periodicSample.map(([sym,name],i) => `<option value="${i}">${sym} · ${name}</option>`).join('')}</select></div>`],
        slide: 'explorador'
      }
    };
    const lab = labs[m.introLab];
    return `<section class="panel">
      <span class="eyebrow">LABORATORIO INTERACTIVO</span>
      <h2 style="margin-top:10px">${lab.title}</h2>
      <p class="muted">${lab.instruction}</p>
      <div class="input-grid" id="intro-chem-fields">${lab.fields.join('')}</div>
      <div id="calc-result" class="calc-result" aria-live="polite"></div>
      <p class="note"><a class="btn btn-outline" href="${esc(m.presentationHtml)}#${lab.slide}">Abrir actividad en la presentación</a></p>
    </section>`;
  }

  function calculateIntroChem(m) {
    const val = id => document.getElementById(id).valueAsNumber;
    const result = document.getElementById('calc-result');
    if (m.introLab === 'atom') {
      const z = val('atom-z'), a = val('atom-a'), q = val('atom-q');
      if (![z, a, q].every(Number.isSafeInteger) || z < 1 || z > 118 || a < z || z - q < 0 || !Number.isSafeInteger(z - q)) {
        result.textContent = 'Usá enteros: Z de 1 a 118, A ≥ Z y una carga que no deje un número negativo de electrones.';
        return;
      }
      const kind = q === 0 ? 'átomo neutro' : q > 0 ? 'catión' : 'anión';
      result.textContent = `Protones: ${z} · Neutrones: ${a - z} · Electrones: ${z - q} · ${kind}.`;
    } else if (m.introLab === 'mixture') {
      const light = val('cl-abundance'), heavy = 100 - light;
      const average = (34.9689 * light + 36.9659 * heavy) / 100;
      result.textContent = `Cl-35: ${fmt(light)} % · Cl-37: ${fmt(heavy)} % · Masa promedio: ${average.toFixed(2).replace('.', ',')} u.`;
    } else if (m.introLab === 'periodic') {
      const [sym, name, z, group, period, family, kind, block] = periodicSample[Number(document.getElementById('periodic-choice').value)];
      result.textContent = `${sym} · ${name} · Z = ${z} · grupo ${group} · período ${period} · ${family} · ${kind} · bloque ${block}.`;
    }
  }

  function renderLab(m) {
    if (m.introLab) return renderIntroChemLab(m);
    if (m.labHtml) {
      return `<div class="panel">
        <h2>${esc(m.labTitle || 'Explorador y comprobador')}</h2>
        <p class="muted">${esc(m.labIntro || 'Mové los controles para explorar los valores permitidos y comprobá tus propios conjuntos.')}</p>
        <p><a class="btn btn-outline" href="${esc(m.labHtml)}">Abrir explorador en página completa</a></p>
        <iframe class="module-lab-frame" src="${esc(m.labHtml)}" title="${esc(m.labTitle || 'Explorador y comprobador de números cuánticos')}"></iframe>
      </div>`;
    }
    if (m.elements) {
      return `<div class="panel">
        <span class="eyebrow">LABORATORIO INTERACTIVO</span>
        <h2>Explorador de orbitales</h2>
        <p class="muted">Elegí un átomo neutro. Compará su configuración abreviada y el último electrón según la convención de llenado indicada.</p>
        <div class="field"><label for="chem-element">Elemento</label>
          <select id="chem-element">${m.elements.map((e, i) => `<option value="${i}">${esc(e.name)} (${esc(e.symbol)})</option>`).join('')}</select>
        </div>
        <div id="chem-result" class="chem-result" aria-live="polite"></div>
      </div>`;
    }
    const forms = {
      vectores: [field('f1', 'Magnitud del vector', 50), field('f2', 'Ángulo respecto al eje +x (°)', 30)],
      relativo: [field('f1', 'Velocidad A respecto al suelo (km/h)', 80), field('f2', 'Velocidad B respecto al suelo (km/h)', 50)],
      mrua: [field('f1', 'Velocidad inicial (m/s)', 0), field('f2', 'Aceleración (m/s²)', 2.5), field('f3', 'Tiempo (s)', 8)],
      graficas: [field('f1', 'Posición inicial (m)', 2), field('f2', 'Posición final (m)', 14), field('f3', 'Tiempo transcurrido (s)', 4)],
      'trabajo-energia': [field('f1', 'Masa (kg)', 2), field('f2', 'Altura inicial (m)', 5),
        `<div class="field"><label for="f3">Fracción del descenso</label><input id="f3" type="range" min="0" max="100" step="1" value="50"></div>`],
      gravitacion: [field('f1', 'Masa del cuerpo M (kg)', 1000), field('f2', 'Masa de prueba m (kg)', 100), field('f3', 'Distancia entre centros (m)', 2)],
      dinamica: [
        field('f1', 'Masa (kg)', 20), field('f2', 'Fuerza aplicada (N)', 100),
        field('f3', 'Ángulo sobre la horizontal (°)', 30), field('f4', 'Coeficiente de fricción μₖ', 0.15)
      ]
    };
    const labInfo = {
      'trabajo-energia': ['Energía en caída libre', 'Partí del reposo y mové el control desde que soltás el objeto (0 %) hasta el suelo (100 %). Sin aire y con el suelo como nivel cero, ¿cuándo se igualan las dos energías?'],
      gravitacion: ['La gravedad y la distancia', 'Probá duplicar la distancia entre centros sin cambiar las masas. ¿Qué pasa con la fuerza y con el campo producido por M? El modelo usa masas puntuales.']
    };
    const [labTitle, labInstructions] = labInfo[m.id] || ['Experimentá con los valores', 'Modificá los datos y observá los resultados calculados automáticamente.'];
    return `
      <div class="panel">
        <span class="eyebrow">LABORATORIO INTERACTIVO</span>
        <h2 style="margin-top:10px">${labTitle}</h2>
        <p class="muted">${labInstructions}</p>
        <div class="input-grid">${(forms[m.id] || []).join('')}</div>
        <div id="calc-result" class="calc-result" aria-live="polite"></div>
        ${m.id === 'graficas' ? graph() : ''}
        ${m.id === 'trabajo-energia' ? `<div id="energy-bars" class="input-grid" style="margin-top:1rem">
          <div class="field"><label for="ep">Energía potencial</label><progress id="ep" max="100" value="50" style="width:100%;accent-color:#b16f1c"></progress></div>
          <div class="field"><label for="ek">Energía cinética</label><progress id="ek" max="100" value="50" style="width:100%;accent-color:#4663b5"></progress></div>
        </div>` : ''}
        <p class="note" style="margin-top:20px">Se aplican las fórmulas del modelo ideal y las convenciones de signo indicadas en el módulo. Usá punto o coma decimal según admita tu navegador.</p>
      </div>`;
  }

  function renderChemResult(m) {
    const e = m.elements[Number(document.getElementById('chem-element').value)];
    const orbitals = Array.from({ length: 2 * e.l + 1 }, (_, i) => {
      const spins = (e.count > i ? '↑' : '') + (e.count > i + 2 * e.l + 1 ? '↓' : '');
      const ml = i - e.l;
      const last = ml === e.ml;
      const readable = { '↑': 'un electrón con espín positivo', '↑↓': 'dos electrones apareados', '': 'sin electrones' }[spins];
      return `<div class="orbital ${last ? 'last' : ''}" role="listitem" aria-label="m l ${ml}: ${readable}${last ? ', orbital del último electrón' : ''}"><b aria-hidden="true">${spins}</b><span aria-hidden="true">${ml > 0 ? '+' : ''}${ml}</span></div>`;
    });
    document.getElementById('chem-result').innerHTML = `
      <h3>${esc(e.name)} · Z = ${e.z}</h3>
      <div class="formula" data-config>${math(e.config)}</div>
      <div class="orbitals" role="list" aria-label="Orbitales del subnivel ${esc(e.subshell)}">${orbitals.join('')}</div>
      <p class="answer">n = ${e.n}; l = ${e.l}; m<sub>l</sub> = ${e.ml > 0 ? '+' : ''}${e.ml}; m<sub>s</sub> = −½.</p>
      <p class="note">${esc(e.note)}</p>`;
  }

  function calculate(m) {
    const [a, b, c, k] = ['f1', 'f2', 'f3', 'f4'].map(id => {
      const e = document.getElementById(id);
      return e ? Number(e.value) : 0;
    });
    let out = '';

    if (m.id === 'vectores') {
      const x = a * Math.cos(b * Math.PI / 180);
      const y = a * Math.sin(b * Math.PI / 180);
      out = `Aₓ = ${fmt(x)} · Aᵧ = ${fmt(y)}`;
    }
    if (m.id === 'relativo') {
      out = `v(A/B) = ${fmt(a - b)} km/h · Rapidez relativa = ${fmt(Math.abs(a - b))} km/h`;
    }
    if (m.id === 'mrua') {
      out = `v = ${fmt(a + b * c)} m/s · d = ${fmt(a * c + b * c * c / 2)} m`;
    }
    if (m.id === 'dinamica') {
      if (a <= 0) {
        out = 'La masa debe ser mayor que cero.';
      } else {
        const t = c * Math.PI / 180;
        const N = Math.max(0, a * 9.8 - b * Math.sin(t));
        const f = k * N;
        const net = b * Math.cos(t) - f;
        out = `N = ${fmt(N)} N · fₖ = ${fmt(f)} N · a = ${fmt(Math.max(0, net) / a)} m/s²`;
      }
    }
    if (m.id === 'trabajo-energia') {
      const valid = a > 0 && b > 0 && Number.isFinite(a * 9.8 * b);
      document.getElementById('energy-bars').style.display = valid ? '' : 'none';
      if (!valid) {
        out = 'Ingresá una masa y una altura inicial mayores que cero.';
      } else {
        const fraction = c / 100;
        const total = a * 9.8 * b;
        const kinetic = total * fraction;
        const potential = total - kinetic;
        document.getElementById('ep').value = 100 - c;
        document.getElementById('ek').value = c;
        out = `Descenso: ${fmt(c)} % · h = ${fmt(b * (1 - fraction))} m · Rapidez = ${fmt(Math.sqrt(b * fraction) * Math.sqrt(19.6))} m/s · Ep = ${fmt(potential)} J · Ec = ${fmt(kinetic)} J · E total = ${fmt(total)} J`;
      }
    }
    if (m.id === 'gravitacion') {
      const fieldStrength = 6.67e-11 * a / c / c;
      const force = fieldStrength * b;
      if ([a, b, c, fieldStrength, force].some(value => !Number.isFinite(value) || value <= 0)) {
        out = 'Ingresá masas y una distancia positivas dentro del rango de cálculo.';
      } else {
        const scientific = new Intl.NumberFormat('es-CR', { notation: 'scientific', maximumSignificantDigits: 4 });
        const display = n => scientific.format(n);
        out = `F = ${display(force)} N · g producido por M = ${display(fieldStrength)} N/kg · Al doble de distancia: F = ${display(force / 4)} N`;
      }
    }
    if (m.id === 'graficas') {
      out = c === 0
        ? 'El intervalo de tiempo debe ser distinto de cero.'
        : `Velocidad media = ${fmt((b - a) / c)} m/s · Desplazamiento = ${fmt(b - a)} m`;
      const line = document.getElementById('graph-line');
      if (line) {
        const scale = Math.max(1, Math.abs(a), Math.abs(b));
        const y1 = 115 - 85 * a / scale;
        const y2 = 115 - 85 * b / scale;
        line.setAttribute('points', `55,${y1} 500,${y2}`);
      }
    }
    document.getElementById('calc-result').textContent = out;
  }

  /* ---------- Eventos ---------- */
  
function bindRoutes(scope) {
  scope.querySelectorAll('[data-route]').forEach(el => {
    if (el.dataset.routeBound === 'true') return;

    el.dataset.routeBound = 'true';

    el.addEventListener('click', event => {
      event.preventDefault();
      go(el.dataset.route);
    });
  });
}


 
function bind() {
  bindRoutes(document);

  // Navegación entre pestañas
  document.querySelectorAll('[data-tab]').forEach(el =>
    el.addEventListener('click', () => {
      tab = el.dataset.tab;
      selected = null;
      checked = false;
      render();
    })
  );

  // Buscador de módulos
  const searchEl = document.getElementById('search');

  if (searchEl) {
    searchEl.addEventListener('input', e => {
      search = e.target.value;

      const list = document.getElementById('module-list');

      list.innerHTML = cards(currentModules().filter(matches));

      bindRoutes(list);
    });
  }

  // Reiniciar progreso individual
  const resetBtn = document.getElementById('reset-progress');

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const confirmar = confirm(
        '¿Deseás reiniciar tu progreso?\n\n' +
        'Se eliminarán las respuestas correctas guardadas ' +
        'en este dispositivo.\n\n' +
        'Esta acción no se puede deshacer.'
      );

      if (!confirmar) return;

      // Eliminar respuestas guardadas
      state = {};

      // Actualizar almacenamiento local
      save();

      // Reiniciar variables de práctica
      quizIndex = 0;
      selected = null;
      checked = false;

      // Actualizar interfaz
      render();
    });
  }

  // Identificar módulo activo
  const m = currentModules().find(x => x.id === route);

  if (!m) return;

  // Práctica interactiva
  if (tab === 'practica') {

    // Seleccionar respuesta
    document.querySelectorAll('[data-choice]').forEach(el =>
      el.addEventListener('click', () => {
        selected = Number(el.dataset.choice);

        document.querySelectorAll('[data-choice]').forEach(x =>
          x.classList.toggle('selected', x === el)
        );

        document.getElementById('check').disabled = false;
      })
    );

    // Pregunta anterior
    document.getElementById('prev')?.addEventListener('click', () => {
      quizIndex--;
      selected = null;
      checked = false;
      render();
    });

    // Comprobar respuesta
    document.getElementById('check')?.addEventListener('click', () => {
      checked = true;

      if (selected === m.quiz[quizIndex].correct) {
        state[m.id] = Array.from(
          new Set([
            ...(state[m.id] || []),
            quizIndex
          ])
        );

        save();
      }

      render();
    });

    // Siguiente pregunta
    document.getElementById('next')?.addEventListener('click', () => {
      if (quizIndex === m.quiz.length - 1) {
        go('home');
        return;
      }

      quizIndex++;
      selected = null;
      checked = false;
      render();
    });
  }

  // Laboratorio interactivo
  if (tab === 'herramienta') {
    if (m.introLab) {
      document.getElementById('intro-chem-fields').addEventListener('input', () => calculateIntroChem(m));
      calculateIntroChem(m);
      return;
    }
    if (m.labHtml) {
      const frame = document.querySelector('.module-lab-frame');
      const setup = () => {
        if (!frame?.isConnected) return;
        const lab = frame.contentDocument?.querySelector('main');
        if (!lab) return;
        labResize?.disconnect();
        const fit = () => { frame.style.height = Math.ceil(lab.getBoundingClientRect().height + 2) + 'px'; };
        fit();
        if (window.ResizeObserver) {
          labResize = new ResizeObserver(fit);
          labResize.observe(lab);
        }
      };
      frame.addEventListener('load', setup);
      if (frame.contentDocument?.readyState === 'complete') setup();
      return;
    }
    if (m.elements) {
      document.getElementById('chem-element').addEventListener('change', () => renderChemResult(m));
      renderChemResult(m);
      return;
    }
    document.querySelectorAll('.field input').forEach(el =>
      el.addEventListener('input', () => calculate(m))
    );

    calculate(m);
  }
}


  /* ---------- Menú, tema y rutas ---------- */
  menuBtn.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  document.getElementById('theme').addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('fisica-theme',
        document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    } catch {}
  });

  try {
    if (localStorage.getItem('fisica-theme') === 'dark') document.documentElement.classList.add('dark');
  } catch {}

  window.addEventListener('hashchange', () => {
    const next = decodeRoute(location.hash);
    if (next.route !== route || next.subject !== subject) {
      setRoute(next);
      render();
    }
  });

  if (new Set(allModules.map(m => m.id)).size !== allModules.length) {
    throw new Error('Cada módulo del portal debe tener un identificador único.');
  }
  setRoute(decodeRoute(location.hash));
  render();
})();
