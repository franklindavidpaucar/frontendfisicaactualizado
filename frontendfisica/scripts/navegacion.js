const navLinks = document.querySelectorAll('.site-nav a');
const currentPath = window.location.pathname.split('/').pop();
const scriptUrl = document.currentScript?.src ? new URL(document.currentScript.src) : new URL(window.location.href);
const primaryModulesUrl = new URL('../data/modulos.json', scriptUrl);
const partTwoModulesUrl = new URL('../data/modulos-ii.json', scriptUrl);
const rootUrl = new URL('../', scriptUrl);

const MODULES_FALLBACK_PRIMARY = [
  {"id":"modulo-1-electricidad","sesion":1,"titulo":"Electricidad y campo electrico","parte":1,"resumen":"Carga electrica, Ley de Coulomb, campo electrico y dipolos.","teoriaUrl":"pages/teoria/modulo-1-electricidad.html","problemasUrl":"pages/problemas/modulo-1.html","demoUrl":"pages/demostraciones/coulomb.html"},
  {"id":"modulo-2-gauss","sesion":2,"titulo":"Ley de Gauss y flujo electrico","parte":1,"resumen":"Flujo, simetria, carga encerrada y aplicaciones en conductores.","teoriaUrl":"pages/teoria/modulo-2-gauss.html","problemasUrl":"pages/problemas/modulo-2.html","demoUrl":"pages/demostraciones/ley-gauss.html"},
  {"id":"modulo-3-potencial","sesion":3,"titulo":"Potencial electrico y energia","parte":1,"resumen":"Energia potencial, potencial electrico y superficies equipotenciales.","teoriaUrl":"pages/teoria/modulo-3-potencial.html","problemasUrl":"pages/problemas/modulo-3.html","demoUrl":"pages/demostraciones/potencial.html"},
  {"id":"modulo-4-capacitancia","sesion":4,"titulo":"Capacitancia y dielectricos","parte":1,"resumen":"Capacitores, arreglos serie-paralelo, energia almacenada y dielectricos.","teoriaUrl":"pages/teoria/modulo-4-capacitancia.html","problemasUrl":"pages/problemas/modulo-4.html","demoUrl":"pages/demostraciones/energia-capacitor.html"},
  {"id":"modulo-5-corriente","sesion":5,"titulo":"Corriente, resistencia y fem","parte":1,"resumen":"Corriente electrica, resistividad, fem, potencia y materiales.","teoriaUrl":"pages/teoria/modulo-5-corriente.html","problemasUrl":"pages/problemas/modulo-5.html","demoUrl":null},
  {"id":"modulo-6-circuitos-dc","sesion":6,"titulo":"Circuitos de corriente continua","parte":1,"resumen":"Resistores, Leyes de Kirchhoff, instrumentos y circuitos RC.","teoriaUrl":"pages/teoria/modulo-6-circuitos-dc.html","problemasUrl":"pages/problemas/modulo-6.html","demoUrl":null},
  {"id":"modulo-7-campo-fuerza-magnetica","sesion":7,"titulo":"Campo y fuerza magnetica","parte":2,"resumen":"Fuerza de Lorentz, movimiento de cargas y origen del campo magnetico.","teoriaUrl":"pages/teoria/modulo-7-campo-fuerza-magnetica.html","problemasUrl":"pages/problemas/modulo-7.html","demoUrl":"pages/demostraciones/fuerza-lorentz.html"},
  {"id":"modulo-8-fuentes-campo-magnetico","sesion":8,"titulo":"Fuentes del campo magnetico","parte":2,"resumen":"Biot-Savart, campo de corrientes y configuraciones basicas.","teoriaUrl":"pages/teoria/modulo-8-fuentes-campo-magnetico.html","problemasUrl":"pages/problemas/modulo-8.html","demoUrl":null},
  {"id":"modulo-9-ley-ampere-magnetostatica","sesion":9,"titulo":"Ley de Ampere y magnetostatica","parte":2,"resumen":"Simetria magnetica, corrientes enlazadas y aplicaciones clasicas.","teoriaUrl":"pages/teoria/modulo-9-ley-ampere-magnetostatica.html","problemasUrl":"pages/problemas/modulo-9.html","demoUrl":null},
  {"id":"modulo-10-induccion-faraday","sesion":10,"titulo":"Induccion electromagnetica y Faraday","parte":2,"resumen":"Flujo variable, fem inducida y ley de Lenz.","teoriaUrl":"pages/teoria/modulo-10-induccion-faraday.html","problemasUrl":"pages/problemas/modulo-10.html","demoUrl":"pages/demostraciones/induccion-faraday.html"},
  {"id":"modulo-11-inductancia-oscilaciones","sesion":11,"titulo":"Inductancia y oscilaciones","parte":2,"resumen":"Inductores, energia magnetica y oscilaciones LC.","teoriaUrl":"pages/teoria/modulo-11-inductancia-oscilaciones.html","problemasUrl":"pages/problemas/modulo-11.html","demoUrl":null},
  {"id":"modulo-12-corriente-alterna","sesion":12,"titulo":"Corriente alterna","parte":2,"resumen":"Senoides, fasores, reactancia y potencia en AC.","teoriaUrl":"pages/teoria/modulo-12-corriente-alterna.html","problemasUrl":"pages/problemas/modulo-12.html","demoUrl":null},
  {"id":"modulo-13-rlc","sesion":13,"titulo":"Circuitos RLC","parte":2,"resumen":"Resonancia, ancho de banda y respuesta de circuitos RLC.","teoriaUrl":"pages/teoria/modulo-13-rlc.html","problemasUrl":"pages/problemas/modulo-13.html","demoUrl":"pages/demostraciones/circuito-rlc.html"},
  {"id":"modulo-14-maxwell-oem","sesion":14,"titulo":"Ecuaciones de Maxwell y ondas EM","parte":2,"resumen":"Forma integral y diferencial de Maxwell y ecuacion de onda.","teoriaUrl":"pages/teoria/modulo-14-maxwell-oem.html","problemasUrl":"pages/problemas/modulo-14.html","demoUrl":"pages/demostraciones/ondas-em.html"},
  {"id":"modulo-15-energia-oem","sesion":15,"titulo":"Energia y transporte de ondas EM","parte":2,"resumen":"Vector de Poynting, densidad de energia y aplicaciones.","teoriaUrl":"pages/teoria/modulo-15-energia-oem.html","problemasUrl":"pages/problemas/modulo-15.html","demoUrl":null}
];

const MODULES_FALLBACK_PART_TWO = [
  {"id":"modulo-7-campo-fuerza-magnetica","sesion":7,"titulo":"Campo y fuerza magnetica","parte":2,"resumen":"Fuerza de Lorentz, movimiento de cargas y torque sobre dipolos magneticos.","teoriaUrl":"pages/teoria/modulo-7-campo-fuerza-magnetica.html","problemasUrl":"pages/problemas/modulo-7.html","historyUrl":"pages/historia/modulo-7.html","demoUrl":"pages/demostraciones/fuerza-lorentz.html"},
  {"id":"modulo-8-fuentes-campo-magnetico","sesion":8,"titulo":"Fuentes del campo magnetico","parte":2,"resumen":"Biot-Savart, campo de corrientes y configuraciones basicas.","teoriaUrl":"pages/teoria/modulo-8-fuentes-campo-magnetico.html","problemasUrl":"pages/problemas/modulo-8.html","historyUrl":null,"demoUrl":null},
  {"id":"modulo-9-ley-ampere-magnetostatica","sesion":9,"titulo":"Ley de Ampere y magnetostatica","parte":2,"resumen":"Simetria magnetica, corrientes enlazadas y aplicaciones clasicas.","teoriaUrl":"pages/teoria/modulo-9-ley-ampere-magnetostatica.html","problemasUrl":"pages/problemas/modulo-9.html","historyUrl":null,"demoUrl":null},
  {"id":"modulo-10-induccion-faraday","sesion":10,"titulo":"Induccion electromagnetica y Faraday","parte":2,"resumen":"Flujo variable, fem inducida y ley de Lenz.","teoriaUrl":"pages/teoria/modulo-10-induccion-faraday.html","problemasUrl":"pages/problemas/modulo-10.html","historyUrl":"pages/historia/modulo-10.html","demoUrl":"pages/demostraciones/induccion-faraday.html"},
  {"id":"modulo-11-inductancia-oscilaciones","sesion":11,"titulo":"Inductancia y oscilaciones electromagneticas","parte":2,"resumen":"Inductores, energia magnetica y oscilaciones LC.","teoriaUrl":"pages/teoria/modulo-11-inductancia-oscilaciones.html","problemasUrl":"pages/problemas/modulo-11.html","historyUrl":"pages/historia/modulo-11.html","demoUrl":null},
  {"id":"modulo-12-corriente-alterna","sesion":12,"titulo":"Circuitos de corriente alterna","parte":2,"resumen":"Senoides, fasores, reactancia y potencia en AC.","teoriaUrl":"pages/teoria/modulo-12-corriente-alterna.html","problemasUrl":"pages/problemas/modulo-12.html","historyUrl":"pages/historia/modulo-12.html","demoUrl":null},
  {"id":"modulo-13-rlc","sesion":13,"titulo":"Circuitos de corriente alterna RLC","parte":2,"resumen":"Resonancia, ancho de banda y respuesta de circuitos RLC.","teoriaUrl":"pages/teoria/modulo-13-rlc.html","problemasUrl":"pages/problemas/modulo-13.html","historyUrl":"pages/historia/modulo-13.html","demoUrl":"pages/demostraciones/circuito-rlc.html"},
  {"id":"modulo-14-maxwell-oem","sesion":14,"titulo":"Ecuaciones de Maxwell y OEM","parte":2,"resumen":"Forma integral y diferencial de Maxwell y ecuacion de onda.","teoriaUrl":"pages/teoria/modulo-14-maxwell-oem.html","problemasUrl":"pages/problemas/modulo-14.html","historyUrl":"pages/historia/modulo-14.html","demoUrl":"pages/demostraciones/ondas-em.html"},
  {"id":"modulo-15-energia-oem","sesion":15,"titulo":"Energia transportada por OEM","parte":2,"resumen":"Vector de Poynting, densidad de energia y aplicaciones.","teoriaUrl":"pages/teoria/modulo-15-energia-oem.html","problemasUrl":"pages/problemas/modulo-15.html","historyUrl":"pages/historia/modulo-15.html","demoUrl":null}
];

const MODULE_PATH_KEYS = {
  teoriaUrl: ['teoriaUrl', 'teoria'],
  problemasUrl: ['problemasUrl', 'problemas'],
  historyUrl: ['historyUrl', 'historia'],
  demoUrl: ['demoUrl', 'demostracion'],
};

function getModulePath(module, key) {
  if (!module) return '';
  const candidates = MODULE_PATH_KEYS[key] || [key];
  const path = candidates.find((candidate) => module[candidate]);
  return path ? module[path] : '';
}

function resolveUrl(path) {
  if (!path) return '';
  return new URL(path, rootUrl).href;
}

function normalizePath(path) {
  return path.split('/').pop();
}

function sortModules(modules) {
  return Array.isArray(modules) ? [...modules].sort((left, right) => left.sesion - right.sesion) : [];
}

async function loadJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`No se pudo cargar ${url.href}`);
  }
  return response.json();
}

function findCurrentModule(modules) {
  return modules
    .map((module) => {
      const match = ['teoriaUrl', 'problemasUrl', 'historyUrl', 'demoUrl'].find((key) => {
        const target = getModulePath(module, key);
        if (!target) return false;
        // Compare filenames relative to rootUrl path
        const targetFilename = normalizePath(new URL(target, rootUrl).pathname);
        return targetFilename === currentPath;
      });
      return match ? { module, match } : null;
    })
    .find(Boolean);
}

function getModuleHref(module, preferredKey) {
  if (!module) return '';
  const candidates = preferredKey
    ? [preferredKey, 'teoriaUrl', 'problemasUrl', 'historyUrl', 'demoUrl']
    : ['teoriaUrl', 'problemasUrl', 'historyUrl', 'demoUrl'];
  const targetKey = candidates.find((key) => getModulePath(module, key));
  return targetKey ? resolveUrl(getModulePath(module, targetKey)) : '';
}

function getModulesForContainer(container, modulesByTrack) {
  if (container.dataset.courseTrack === 'ii') return modulesByTrack.partTwo;
  if (container.dataset.courseTrack === 'i') return modulesByTrack.primary;
  return modulesByTrack.primary;
}

function renderCourseCards(container, modules, kind) {
  container.innerHTML = '';
  const partFilter = container.dataset.coursePart ? Number(container.dataset.coursePart) : null;

  modules.forEach((module) => {
    if (partFilter && module.parte !== partFilter) return;

    let href = '';
    if (kind === 'problemas') href = getModulePath(module, 'problemasUrl');
    else if (kind === 'historia') href = getModulePath(module, 'historyUrl');
    else href = getModulePath(module, 'teoriaUrl');
    if (!href) return;

    const card = document.createElement('a');
    card.className = `card ${module.parte === 2 ? 'card--featured' : ''}`;
    card.href = resolveUrl(href);
    
    const badgeText = module.parte === 2 ? `Parte 2 · Sesión ${module.sesion} ★` : `Parte 1 · Sesión ${module.sesion}`;
    const badgeClass = module.parte === 2 ? 'badge badge--featured' : 'badge';

    card.innerHTML = `
      <span class="${badgeClass}">${badgeText}</span>
      <h3>${kind === 'problemas' ? `Problemas ${module.sesion}` : kind === 'historia' ? `Historia ${module.sesion}` : `Módulo ${module.sesion}: ${module.titulo}`}</h3>
      <p>${module.resumen}</p>
    `;
    container.appendChild(card);
  });
}

function renderTimeline(container, modules, part) {
  container.innerHTML = '';

  modules
    .filter((module) => module.parte === part)
    .forEach((module) => {
      const article = document.createElement('article');
      article.className = part === 2 ? 'timeline-article--featured' : '';
      const theoryLink = getModulePath(module, 'teoriaUrl') ? `<a class="btn primary" href="${resolveUrl(getModulePath(module, 'teoriaUrl'))}">Teoria</a>` : '';
      const problemsLink = getModulePath(module, 'problemasUrl') ? `<a class="btn ghost" href="${resolveUrl(getModulePath(module, 'problemasUrl'))}">Problemas</a>` : '';
      const historyLink = getModulePath(module, 'historyUrl') ? `<a class="btn ghost" href="${resolveUrl(getModulePath(module, 'historyUrl'))}">Historia</a>` : '';
      const demoLink = getModulePath(module, 'demoUrl') ? `<a class="link" href="${resolveUrl(getModulePath(module, 'demoUrl'))}">Demo</a>` : '';

      article.innerHTML = `
        <span class="badge ${part === 2 ? 'badge--featured' : ''}">Sesion ${module.sesion}</span>
        <h3>Sesion ${module.sesion} - ${module.titulo}</h3>
        <p>${module.resumen}</p>
        <div class="hero-actions">
          ${theoryLink}
          ${problemsLink}
          ${historyLink}
        </div>
        ${demoLink ? `<p>${demoLink}</p>` : ''}
      `;
      container.appendChild(article);
    });
}

function renderModuleNavigation(modules) {
  const container = document.querySelector('[data-course-nav]');
  if (!container) return;

  const currentModule = findCurrentModule(modules);
  if (!currentModule) {
    container.hidden = true;
    return;
  }

  const currentIndex = modules.findIndex((module) => module.id === currentModule.module.id);
  const previousModule = modules[currentIndex - 1];
  const nextModule = modules[currentIndex + 1];
  const previousHref = getModuleHref(previousModule, currentModule.match);
  const nextHref = getModuleHref(nextModule, currentModule.match);
  const theoryHref = getModuleHref(currentModule.module, 'teoriaUrl');
  const problemsHref = getModuleHref(currentModule.module, 'problemasUrl');
  const historyHref = getModuleHref(currentModule.module, 'historyUrl');
  const demoHref = getModuleHref(currentModule.module, 'demoUrl');
  const mapHref = resolveUrl('pages/mapa-curso.html');

  container.hidden = false;
  container.className = `content-block nav-block-container ${currentModule.module.parte === 2 ? 'card--featured' : ''}`;
  container.innerHTML = `
    <p class="eyebrow">Navegacion del curso</p>
    <h3>Sesion ${currentModule.module.sesion} - ${currentModule.module.titulo}</h3>
    <div class="hero-actions">
      ${previousHref ? `<a class="btn ghost" href="${previousHref}">← Anterior</a>` : ''}
      ${theoryHref ? `<a class="btn primary" href="${theoryHref}">Teoria</a>` : ''}
      ${problemsHref ? `<a class="btn ghost" href="${problemsHref}">Problemas</a>` : ''}
      ${historyHref ? `<a class="btn ghost" href="${historyHref}">Historia</a>` : ''}
      ${nextHref ? `<a class="btn ghost" href="${nextHref}">Siguiente →</a>` : ''}
    </div>
    <div class="footer-links">
      <a href="${mapHref}">Mapa del curso</a>
      ${demoHref ? `<a href="${demoHref}">Demostracion</a>` : ''}
    </div>
  `;
}

navLinks.forEach((link) => {
  const href = link.getAttribute('href');
  if (!href) return;

  const target = href.split('/').pop();
  if (target && target === currentPath) {
    link.classList.add('active');
  }
});

Promise.allSettled([loadJson(primaryModulesUrl), loadJson(partTwoModulesUrl)])
  .then((results) => {
    const primaryModules = results[0].status === 'fulfilled' ? sortModules(results[0].value) : MODULES_FALLBACK_PRIMARY;
    const partTwoModules = results[1].status === 'fulfilled' ? sortModules(results[1].value) : MODULES_FALLBACK_PART_TWO;
    
    // In case they loaded but are empty (like failed parses or partial failures), fallback
    const finalPrimary = primaryModules.length ? primaryModules : MODULES_FALLBACK_PRIMARY;
    const finalPartTwo = partTwoModules.length ? partTwoModules : MODULES_FALLBACK_PART_TWO;

    const modulesByTrack = {
      primary: finalPrimary,
      partTwo: finalPartTwo,
    };

    document.querySelectorAll('[data-course-cards="teoria"]').forEach((container) => {
      renderCourseCards(container, getModulesForContainer(container, modulesByTrack), 'teoria');
    });

    document.querySelectorAll('[data-course-cards="problemas"]').forEach((container) => {
      renderCourseCards(container, getModulesForContainer(container, modulesByTrack), 'problemas');
    });

    document.querySelectorAll('[data-course-cards="historia"]').forEach((container) => {
      renderCourseCards(container, getModulesForContainer(container, modulesByTrack), 'historia');
    });

    document.querySelectorAll('[data-course-timeline="1"]').forEach((container) => {
      renderTimeline(container, getModulesForContainer(container, modulesByTrack), 1);
    });

    document.querySelectorAll('[data-course-timeline="2"]').forEach((container) => {
      renderTimeline(container, getModulesForContainer(container, modulesByTrack), 2);
    });

    const partTwoCurrent = findCurrentModule(finalPartTwo);
    const primaryCurrent = findCurrentModule(finalPrimary);
    renderModuleNavigation(partTwoCurrent ? finalPartTwo : primaryCurrent ? finalPrimary : finalPartTwo);
  })
  .catch(() => {
    // If entire promise chain failed, use fallback directly
    const modulesByTrack = {
      primary: MODULES_FALLBACK_PRIMARY,
      partTwo: MODULES_FALLBACK_PART_TWO,
    };

    document.querySelectorAll('[data-course-cards="teoria"]').forEach((container) => {
      renderCourseCards(container, getModulesForContainer(container, modulesByTrack), 'teoria');
    });

    document.querySelectorAll('[data-course-cards="problemas"]').forEach((container) => {
      renderCourseCards(container, getModulesForContainer(container, modulesByTrack), 'problemas');
    });

    const partTwoCurrent = findCurrentModule(MODULES_FALLBACK_PART_TWO);
    const primaryCurrent = findCurrentModule(MODULES_FALLBACK_PRIMARY);
    renderModuleNavigation(partTwoCurrent ? MODULES_FALLBACK_PART_TWO : primaryCurrent ? MODULES_FALLBACK_PRIMARY : MODULES_FALLBACK_PART_TWO);
  });
