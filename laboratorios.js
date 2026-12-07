'use strict';

(function () {
  const PDF_M2 = 'biblioteca/2026/programa/Concurso-Ingreso-2026-SCJM-Modulo-2-El-Poder-Judicial-de-Mendoza-Material-de-Estudio.pdf';
  const PDF_M3 = 'biblioteca/2026/programa/Concurso-Ingreso-2026-SCJM-Modulo-3-Derechos-Humanos-Material-de-Estudio.pdf';
  const PDF_M5 = 'biblioteca/2026/programa/Concurso-Ingreso-2026-SCJM-Modulo-5-Atencion-para-un-Servicio-de-Justicia-Material-de-Estudio.pdf';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function infoDot(key, label) {
    return '<button type="button" class="info-dot" data-info="' + esc(key) + '" aria-label="Aclaración sobre ' + esc(label || key) + '" aria-expanded="false">i</button>';
  }

  function topRoundedPath(x, y, w, h, r, fill) {
    return '<path d="M ' + (x + r) + ' ' + y +
      ' H ' + (x + w - r) +
      ' Q ' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) +
      ' V ' + (y + h) +
      ' H ' + x +
      ' V ' + (y + r) +
      ' Q ' + x + ' ' + y + ' ' + (x + r) + ' ' + y +
      ' Z" fill="' + fill + '"/>';
  }

  function pulseInspector(el) {
    if (!el) return;
    el.classList.remove('ins-pulse');
    void el.offsetWidth;
    el.classList.add('ins-pulse');
    setTimeout(() => el.classList.remove('ins-pulse'), 500);
  }

  // ==================== 1. DICCIONARIO DE POPOVERS ⓘ (VERIFICADO CONTRA M2, M3 Y M5 2026) ====================
  const INFO_POPOVERS = {
    // --- M2 Plazos ---
    horas_ferias: {
      title: 'Horas hábiles y Ferias Judiciales',
      body: 'Las horas hábiles judiciales corren de 7:00 a 21:00 hs (no confundir con el horario matutino de atención). Las ferias judiciales son todo enero y 10 días hábiles en julio (entre el 10 y el 31, fijados por la Suprema Corte).',
      trap: 'Para habilitar días u horas inhábiles hay que pedirlo en día y hora hábil.',
      srcLabel: 'PDF M2 pág. 6 ↗',
      srcHref: PDF_M2 + '#page=6'
    },
    escalera_art86: {
      title: 'Escalera de Resoluciones (art. 86 Código Procesal Civil, Comercial y Tributario)',
      body: 'El juez tiene 2 días para dictar Decretos (mero trámite), 10 días para dictar Autos (resuelven incidentes/cuestiones interlocutorias) y 30 días para dictar Sentencias en procesos de conocimiento.',
      trap: '¡Ojo! En procesos Monitorios y Apremio la sentencia definitiva que resuelve la oposición se dicta en 10 días (NO 30).',
      srcLabel: 'PDF M2 págs. 7–8 ↗',
      srcHref: PDF_M2 + '#page=7'
    },
    audiencia_final_10: {
      title: 'Anticipación de Audiencias: 5 días vs. 10 días',
      body: 'Regla general en Civil: toda audiencia se fija con anticipación no menor a 5 días (pág. 8). Excepción expresa: si en la Audiencia Inicial NO se estipuló fecha para la Audiencia Final (art. 173 inc. h), debe fijarse en un plazo mínimo de 10 días (pág. 9).',
      trap: 'En la Audiencia Final, además, los alegatos orales tienen un tope de 20 minutos por parte (art. 201 inc. II ap. f, pág. 10).',
      srcLabel: 'PDF M2 págs. 8–10 ↗',
      srcHref: PDF_M2 + '#page=9'
    },
    apremio_dos_a: {
      title: 'Regla de las 2 «A» en Apremio = 3 días',
      body: 'En el juicio de Apremio Tributario casi todo es 5 días (pago administrativo mínimo, excepciones taxativas, traslado al actor, vista al tercero por embargo). Solo las dos «A» son de 3 días: Ampliación de ejecución (art. 251) y Apelación de sentencia (pág. 52).',
      trap: 'En Apremio, los 30 días son para producir la PRUEBA (art. 250 inc. VIII), NO para dictar sentencia (la sentencia remite al art. 235 inc. III = 10 días).',
      srcLabel: 'PDF M2 págs. 44–52 ↗',
      srcHref: PDF_M2 + '#page=49'
    },
    clausura_conclusion: {
      title: 'Quiebra: Clausura vs. Conclusión (2 años)',
      body: 'La Clausura del procedimiento (por distribución final o falta de activo) cierra el trámite provisoriamente sin extinguir la quiebra: si aparecen bienes nuevos puede reabrirse. Pasados 2 años desde la Clausura sin reapertura, el juez declara la Conclusión definitiva.',
      trap: 'Los 2 años corren DESDE la Clausura hasta la Conclusión (no desde la sentencia de quiebra).',
      srcLabel: 'PDF M2 pág. 112 ↗',
      srcHref: PDF_M2 + '#page=112'
    },
    // --- M2 Sistemas y Competencias ---
    led_sigla: {
      title: 'LeD = Legajo Digital (¡NO Lista de Expedientes!)',
      body: 'LeD es el sistema central de expediente electrónico desarrollado por el PJM para el Fuero Penal (Res. Impl. N° 55/2020 y Ac. 30.171). Su par del Fuero Penal Juvenil (Ac. 31.782) es «LeD Penal Juvenil», que a diferencia del de adultos es SIEMPRE PRIVADO.',
      trap: 'La publicación diaria de notificaciones simples (art. 66 CPCCyT) se llama «Lista Diaria de Expedientes Salidos de Despacho», NO LeD.',
      srcLabel: 'PDF M2 págs. 99–100 y 107–108 ↗',
      srcHref: PDF_M2 + '#page=99'
    },
    blsg_sintys: {
      title: 'BLSG / SINTyS — Los 5 parámetros (Ac. 32.299)',
      body: 'El Beneficio de Litigar Sin Gastos (art. 96 Ley 9001) consulta el Sistema de Identificación Nacional Tributario y Social (SINTyS) desde la red interna del PJM (blsg.pjm.gob.ar) y verifica 5 filtros: 1) >8 Salarios Mínimos, Vitales y Móviles (SMVM); 2) ≥2 inmuebles; 3) ≥3 automotores con <7 años; 4) aeronaves; 5) embarcaciones.',
      trap: 'Solo accesible desde la Red interna del Poder Judicial de Mendoza (no abierto al público general).',
      srcLabel: 'PDF M2 págs. 17–20 ↗',
      srcHref: PDF_M2 + '#page=20'
    },
    bus_federal: {
      title: 'Bus Federal de Justicia (Ac. 31.732)',
      body: 'Plataforma digital para comunicaciones y diligenciamientos entre Poderes Judiciales de distintas provincias. Se envía en un solo PDF con firma digital vía Oficina Derivadora (urgentes llevan encabezado «URGENTE»). Se accede en red con usuario de correo institucional Zimbra.',
      trap: 'Si falta un requisito formal, la Oficina Derivadora lo devuelve sin trámite.',
      srcLabel: 'PDF M2 págs. 11–15 y 35–38 ↗',
      srcHref: PDF_M2 + '#page=11'
    },
    jus_computo: {
      title: '¿Cómo se calcula el valor y tope en JUS?',
      body: '1 JUS equivale a 1/10 de la asignación básica de Juez de 1ª instancia (la SCJ lo comunica en diciembre para todo el año siguiente). La cuantía se calcula solo por el CAPITAL NOMINAL reclamado, excluyendo intereses y accesorios (art. 7 CPCCyT).',
      trap: 'Hasta 20 JUS = Paz Letrada; más de 20 JUS = Civil y Comercial (en responsabilidad civil y consumo). Desalojos = Paz Letrada SIN tope de monto.',
      srcLabel: 'PDF M2 págs. 24–28 ↗',
      srcHref: PDF_M2 + '#page=27'
    },
    upana_cose: {
      title: 'Penal Juvenil: UPANA vs. Ex COSE (2 Ministerios distintos)',
      body: 'UPANA (Unidad de Procedimientos y Abordaje de la Niñez) son comisarías especializadas solo para detención temporaria/provisoria (Godoy Cruz predio ex DINAF, San Rafael, Alvear y Junín; NO hay en 4ª Circ.) y dependen del Ministerio de Seguridad y Justicia. El Ex COSE (Dir. de Internación) y la Dir. de Medidas Alternativas dependen de la Dirección General de Responsabilidad Penal Juvenil (DRPJ) → Subsecretaría de Infancias (Ministerio de Educación, Cultura, Infancias y Dirección General de Escuelas — DGE).',
      trap: 'Cruce clásico de examen: UPANA = Seguridad; Ex COSE / Medidas Alternativas = Educación, Cultura, Infancias y DGE.',
      srcLabel: 'PDF M2 págs. 104–105 ↗',
      srcHref: PDF_M2 + '#page=104'
    },
    // --- M3 DD.HH. ---
    obligaciones_m3: {
      title: 'Las 3 Obligaciones en M3 (Respeto · Protección · Satisfacción)',
      body: 'Respeto = obligación NEGATIVA (abstenerse de violar derechos). Protección = ACTIVA (actuar cuando existe riesgo real e inmediato). Satisfacción = ACTIVA (políticas públicas para remover discriminación estructural, especialmente en Derechos Económicos, Sociales, Culturales y Ambientales — DESCA).',
      trap: 'Regla literal M3 pág. 12: «la falta de recursos no pueden ser interpretados como una justificación para la falta de acción».',
      srcLabel: 'PDF M3 págs. 10–12 ↗',
      srcHref: PDF_M3 + '#page=10'
    },
    jerarquia_75: {
      title: 'Art. 75 inc. 22 CN actualizado a julio de 2026',
      body: 'M3 pág. 5 enumera 14 viñetas (15 instrumentos si se cuenta el Protocolo Facultativo del Pacto de Derechos Civiles y Políticos por separado): 10 viñetas originarias de 1994 + 4 leyes posteriores (24.820 Desaparición Forzada, 25.778 Imprescriptibilidad, 27.044 Discapacidad y 27.700 Personas Mayores). Todos los demás tratados de DD.HH. ratificados tienen jerarquía superior a las leyes.',
      trap: 'NO tienen jerarquía constitucional en M3: Belém do Pará (supralegal), Declaración Americana Pueblos Indígenas, Reglas Mandela y Principios de Bangkok.',
      srcLabel: 'PDF M3 págs. 4–5 y 17 ↗',
      srcHref: PDF_M3 + '#page=5'
    },
    pro_personae: {
      title: 'Principio Pro Personae (hermenéutico)',
      body: 'Obliga a elegir la norma o interpretación más favorable a la persona humana: la de mayor extensión de derechos o la menos restrictiva posible. Aplica en 2 hipótesis: cuando hay más de una norma aplicable o al interpretar una misma norma.',
      trap: 'Si el derecho interno argentino reconoce más protección que un tratado internacional, por Pro Personae prevalece el derecho interno.',
      srcLabel: 'PDF M3 pág. 7 ↗',
      srcHref: PDF_M3 + '#page=7'
    },
    control_convencionalidad: {
      title: 'Control de Convencionalidad (y Fallo Simón 2005)',
      body: 'Analizar en cada caso si una norma o acto estatal es compatible con la Convención Americana sobre Derechos Humanos (CADH) y con la interpretación de la Comisión IDH y Corte IDH. Se ejerce DE OFICIO y por TODAS las agencias estatales (judiciales, ejecutivas y legislativas).',
      trap: 'M3 pág. 20 cita el Fallo Simón (Corte Suprema Nacional, 2005) —que anuló Obediencia Debida y Punto Final— como ejemplo paradigmático.',
      srcLabel: 'PDF M3 págs. 19–20 ↗',
      srcHref: PDF_M3 + '#page=19'
    },
    vulnerabilidad_term: {
      title: '¿Por qué «en situación de vulnerabilidad» y NO «grupos vulnerables»?',
      body: 'M3 pág. 16 rechaza decir «grupos vulnerables» porque suena a una condición fija o propia de la víctima. Hablar de «situación de vulnerabilidad» remarca que el problema surge de relaciones sociales y culturales dinámicas y modificables que el Estado debe transformar.',
      trap: 'M3 pág. 17 lista 8 colectivos y NO incluye «100 Reglas de Brasilia» ni el modelo social de discapacidad (que está en M5).',
      srcLabel: 'PDF M3 págs. 16–17 ↗',
      srcHref: PDF_M3 + '#page=16'
    },
    // --- M5 Atención y Competencias ---
    maslow_4: {
      title: 'Las 4 Etapas del Aprendizaje (Abraham Maslow en M5)',
      body: 'M5 págs. 26–27 atribuye el ciclo a Abraham Maslow con 4 frases exactas: 1) Incompetencia Inconsciente: «No sé que no sé.» · 2) Incompetencia Consciente: «Ahora sé que no sé.» · 3) Competencia Consciente: «Sé que sé, pero me cuesta.» · 4) Competencia Inconsciente: «No sé que sé.»',
      trap: '¡Cuidado con la Etapa 4! En M5 pág. 27 dice literalmente «No sé que sé.» (automatización como hábito profesional), NO «Sé sin pensarlo».',
      srcLabel: 'PDF M5 págs. 26–27 ↗',
      srcHref: PDF_M5 + '#page=27'
    },
    iceberg_77: {
      title: 'Paradoja del Iceberg (págs. 24–25) y Dato 77% / 23% (pág. 26)',
      body: 'Lo visible del iceberg son conocimientos y destrezas técnicas (fáciles de evaluar). Lo oculto son autoconcepto, rasgos de personalidad y valores (determinan el desempeño a largo plazo). Aparte, en Habilidades Blandas vs. Duras (pág. 26), M5 indica que en liderazgo público el 77% del desempeño sobresaliente depende de habilidades emocionales y el 23% de aptitudes técnicas.',
      trap: 'La paradoja judicial: se contrata por lo visible (títulos/técnica), pero el servicio sobresaliente nace de lo oculto (valores y actitud).',
      srcLabel: 'PDF M5 págs. 24–26 ↗',
      srcHref: PDF_M5 + '#page=25'
    },
    etica_conciencia: {
      title: 'Las 3 Preguntas Clave: Ética vs. Moral vs. Conciencia',
      body: 'Ética (griego ETHOS = modo de ser/carácter): «¿por qué algo es bueno o malo?». Moral (latín MOS/MORES = costumbre): «¿qué debo hacer?». Conciencia (intelecto práctico): «¿qué debo hacer aquí y ahora, en esta situación específica?». Valores: creencias profundas que orientan prioridades.',
      trap: '«¿Qué debo hacer aquí y ahora?» es la pregunta literal de CONCIENCIA (pág. 28), no de Ética ni de Moral.',
      srcLabel: 'PDF M5 págs. 27–28 ↗',
      srcHref: PDF_M5 + '#page=28'
    },
    mehrabian: {
      title: 'Regla de Mehrabian (7 / 38 / 55)',
      body: 'Al transmitir actitudes y sentimientos: solo el 7% pasa por las palabras (verbal), el 38% por el tono de voz y el 55% por el lenguaje corporal. En total: 93% comunicación no verbal frente a 7% verbal.',
      trap: 'En M5 pág. 11 el «tono de voz» se incluye dentro de los 6 elementos de la comunicación no verbal (junto a contacto visual, expresión facial, postura, gestos y proxémica).',
      srcLabel: 'PDF M5 págs. 10–11 ↗',
      srcHref: PDF_M5 + '#page=10'
    },
    quejas_5: {
      title: 'Regla de Oro y 5 Pasos en Gestión de Quejas',
      body: '«La queja no es un problema; es información» (recuperación del servicio, Berry y Parasuraman). 5 pasos: 1) Recepción Activa (empatía) → 2) Registro y Acuse con n.º (trazabilidad) → 3) Investigación Objetiva (imparcialidad) → 4) Comunicación de Resolución (transparencia) → 5) Cierre y Aprendizaje (mejora continua).',
      trap: 'Siempre entregar número de seguimiento (trazabilidad) y reconocer el error con transparencia si lo hubo.',
      srcLabel: 'PDF M5 págs. 17–18 ↗',
      srcHref: PDF_M5 + '#page=18'
    },
    ajustes_razonables: {
      title: 'Ajuste Razonable ≠ Trato Especial (M5 págs. 18–22)',
      body: 'Bajo el modelo social de la discapacidad (Convención sobre Derechos de Personas con Discapacidad — CDPD ONU 2006), la discapacidad nace de la interacción entre la persona y las barreras del entorno. El Ajuste Razonable (arts. 2 y 5 CDPD) nivela condiciones sin imponer carga desproporcionada (ej. declarar sentada, extender audiencia, letra ≥14 pt, Pautas de Accesibilidad Web WCAG 2.2 / Ley 26.653).',
      trap: '¡Ojo de examen! El modelo social de discapacidad, ajustes razonables, WCAG 2.2 (Ley 26.653) y Convenio 169 de la OIT (Ley 24.071) se evalúan en M5, no en M3.',
      srcLabel: 'PDF M5 págs. 18–22 ↗',
      srcHref: PDF_M5 + '#page=19'
    }
  };

  // ==================== 2. POPOVER SINGLETON ACCESIBLE ====================
  const popEl = document.getElementById('m1Popover');
  const popBg = document.getElementById('popoverBackdrop');
  const popTitle = document.getElementById('popTitle');
  const popBody = document.getElementById('popBody');
  const popTrap = document.getElementById('popTrap');
  const popSrc = document.getElementById('popSrc');
  const popClose = document.getElementById('popClose');
  let activeInfoBtn = null;

  function isPopoverOpen() {
    return Boolean(popEl && !popEl.classList.contains('hide'));
  }

  function closePopover(restoreFocus) {
    if (!isPopoverOpen()) return;
    popEl.classList.add('hide');
    popEl.classList.remove('is-sheet');
    popEl.setAttribute('aria-modal', 'false');
    if (popBg) popBg.classList.add('hide');
    const prevBtn = activeInfoBtn;
    if (prevBtn) {
      prevBtn.setAttribute('aria-expanded', 'false');
      activeInfoBtn = null;
      if (restoreFocus && document.body.contains(prevBtn)) prevBtn.focus();
    }
  }

  function openPopover(btn) {
    const key = btn.dataset.info;
    const d = INFO_POPOVERS[key];
    if (!d || !popEl) return;
    if (activeInfoBtn === btn && isPopoverOpen()) {
      closePopover(true);
      return;
    }
    if (activeInfoBtn) activeInfoBtn.setAttribute('aria-expanded', 'false');
    activeInfoBtn = btn;
    btn.setAttribute('aria-expanded', 'true');

    popTitle.textContent = d.title;
    popBody.textContent = d.body;
    if (d.trap) {
      popTrap.innerHTML = '<b>⚡ Ojo examen:</b> ' + esc(d.trap);
      popTrap.classList.remove('hide');
    } else {
      popTrap.classList.add('hide');
    }
    popSrc.textContent = d.srcLabel || 'Abrir PDF ↗';
    popSrc.href = d.srcHref || PDF_M2;

    popEl.classList.remove('hide');
    if (window.innerWidth <= 680) {
      popEl.classList.add('is-sheet');
      popEl.setAttribute('aria-modal', 'true');
      if (popBg) popBg.classList.remove('hide');
    } else {
      popEl.classList.remove('is-sheet');
      popEl.setAttribute('aria-modal', 'false');
      if (popBg) popBg.classList.add('hide');
      const r = btn.getBoundingClientRect();
      const pw = popEl.offsetWidth || 350;
      const ph = popEl.offsetHeight || 200;
      let left = r.left + r.width / 2 - pw / 2;
      if (left < 12) left = 12;
      if (left + pw > window.innerWidth - 12) left = window.innerWidth - pw - 12;
      let top = r.bottom + 8;
      if (top + ph > window.innerHeight - 12) top = Math.max(12, r.top - ph - 8);
      popEl.style.left = Math.round(left) + 'px';
      popEl.style.top = Math.round(top) + 'px';
    }
    popEl.focus({ preventScroll: true });
  }

  document.addEventListener('click', e => {
    const dot = e.target.closest('.info-dot');
    if (dot) {
      e.stopPropagation();
      openPopover(dot);
      return;
    }
    if (isPopoverOpen() && !popEl.contains(e.target)) {
      closePopover(false);
    }
  });
  if (popClose) popClose.addEventListener('click', () => closePopover(true));
  if (popBg) popBg.addEventListener('click', () => closePopover(true));
  window.addEventListener('resize', () => closePopover(false));
  window.addEventListener('scroll', () => {
    if (isPopoverOpen() && !popEl.classList.contains('is-sheet')) closePopover(false);
  }, { passive: true });

  // ==================== 3. MOTORES REUTILIZABLES (TABLERO MAZO + DUELO) ====================
  const interactiveRegistry = [];

  const subControllers = {};
  let activeViewName = 'plazos';
  const activeSubByView = {
    plazos: 'plazos-visual',
    sistemas: 'sistemas-visual',
    ddhh: 'ddhh-visual',
    atencion: 'atencion-visual',
    casos: 'casos-play'
  };
  const SUB_TO_SLUG = {
    'plazos-visual': 'visual',
    'plazos-game': 'cajones',
    'plazos-free': 'libre',
    'sistemas-visual': 'visual',
    'sistemas-game-sw': 'sistemas',
    'sistemas-game-comp': 'juzgados',
    'ddhh-visual': 'visual',
    'ddhh-game-bar': 'barreras',
    'ddhh-game-75': 'art75',
    'ddhh-duel': 'duelo',
    'atencion-visual': 'visual',
    'atencion-game-maslow': 'competencias',
    'atencion-game-etica': 'etica',
    'atencion-duel': 'oficina',
    'casos-play': 'expedientes',
    'casos-sim': 'simuladores'
  };
  const DEFAULT_SUB_BY_VIEW = {
    plazos: 'plazos-visual',
    sistemas: 'sistemas-visual',
    ddhh: 'ddhh-visual',
    atencion: 'atencion-visual',
    casos: 'casos-play'
  };
  let isRestoringRoute = false;

  function resolveSubForView(v, slug) {
    if (!slug) return DEFAULT_SUB_BY_VIEW[v];
    const clean = String(slug).toLowerCase();
    const panel = document.getElementById('view-' + v);
    if (!panel) return DEFAULT_SUB_BY_VIEW[v];
    const btns = Array.from(panel.querySelectorAll('[data-sub]'));
    const byRaw = btns.find(b => b.dataset.sub.toLowerCase() === clean);
    if (byRaw) return byRaw.dataset.sub;
    const bySlug = btns.find(b => (SUB_TO_SLUG[b.dataset.sub] || '').toLowerCase() === clean);
    if (bySlug) return bySlug.dataset.sub;
    return DEFAULT_SUB_BY_VIEW[v];
  }

  function syncLabUrl(opts) {
    if (isRestoringRoute || !window.PJMRoute) return;
    const v = activeViewName;
    const sub = activeSubByView[v] || DEFAULT_SUB_BY_VIEW[v];
    const subSlug = SUB_TO_SLUG[sub] || sub;
    const segs = (sub && sub !== DEFAULT_SUB_BY_VIEW[v]) ? [v, subSlug] : [v];
    let params = {};
    const ctrl = subControllers[sub];
    if (ctrl && typeof ctrl.getParams === 'function') {
      const p = ctrl.getParams();
      if (p && typeof p === 'object') params = { ...p };
    }
    if (typeof memoryMode !== 'undefined' && memoryMode) params.mem = '1';
    window.PJMRoute.write(segs, params, opts);
  }

  function createBoardGame(hostId, cfg) {
    const host = document.getElementById(hostId);
    if (!host) return null;
    const subKey = hostId.replace(/^sub-/, '');

    host.innerHTML =
      '<div class="gb-top"></div>' +
      '<div class="game-feedback gb-fb" role="status" aria-live="polite"></div>' +
      '<div class="gb-body"></div>';
    const topEl = host.querySelector('.gb-top');
    const fbEl = host.querySelector('.gb-fb');
    const bodyEl = host.querySelector('.gb-body');

    let mode = 'study';
    let deck = 'cases';
    let playView = 'deck';
    let hideRules = true;
    let onlyTraps = false;
    let tray = [];
    let roundTotal = 0;
    let isMissedRound = false;
    let placed = {};
    let selectedId = null;
    let dragId = null;
    let firstTryOk = 0;
    let triedIds = new Set();
    let missedIds = new Set();
    let streak = 0;
    let maxStreak = 0;
    let feedback = { kind: 'info', msg: cfg.introMsg || '📖 Modo Estudiar: revisá cada casilla y cuando quieras tocá «🎮 Sacar todo y jugar».' };

    function activeCards() {
      return (cfg.supportsTrapFilter && onlyTraps) ? cfg.cards.filter(c => c.isTrap) : cfg.cards;
    }
    function cardById(id) { return cfg.cards.find(c => c.id === id); }
    function zoneById(id) { return cfg.zones.find(z => z.id === id); }
    function cardText(c) { return (deck === 'cases' && c.caseText) ? c.caseText : c.text; }

    function syncBoardUrl(push) {
      if (activeSubByView[activeViewName] === subKey) syncLabUrl({ push: Boolean(push) });
    }

    function resetStudy(opts) {
      mode = 'study';
      isMissedRound = false;
      selectedId = null;
      dragId = null;
      tray = [];
      placed = {};
      cfg.zones.forEach(z => { placed[z.id] = []; });
      activeCards().forEach(c => { placed[c.zone].push(c.id); });
      feedback = { kind: 'info', msg: '📖 Modo Estudiar (' + (deck === 'cases' ? 'Casos reales' : 'Reglas del Código') + (onlyTraps ? ' · 🔥 Solo tramposos' : '') + '): tocá cualquier ficha para ver su explicación o apretá «🎮 Sacar todo y jugar».' };
      render();
      if (!opts || opts.sync !== false) syncBoardUrl(Boolean(opts && opts.push));
    }

    function startGame(onlyIds, opts) {
      mode = 'play';
      if (!opts || opts.keepHideRules !== true) hideRules = true;
      selectedId = null;
      dragId = null;
      firstTryOk = 0;
      triedIds = new Set();
      missedIds = new Set();
      streak = 0;
      maxStreak = 0;
      placed = {};
      cfg.zones.forEach(z => { placed[z.id] = []; });

      const curPool = activeCards();
      if (Array.isArray(onlyIds) && onlyIds.length > 0) {
        isMissedRound = true;
        tray = shuffle(onlyIds);
        roundTotal = tray.length;
        curPool.forEach(c => { if (!onlyIds.includes(c.id)) placed[c.zone].push(c.id); });
        feedback = { kind: 'warn', msg: '🎯 Repaso quirúrgico: vamos a reubicar SOLO las ' + tray.length + ' fichas que dudaste.' };
      } else {
        isMissedRound = false;
        tray = shuffle(curPool.map(c => c.id));
        roundTotal = tray.length;
        feedback = {
          kind: 'info',
          msg: playView === 'deck'
            ? '🃏 Modo Mazo: leé la carta y tocá su casilla abajo (o apretá teclas 1–' + cfg.zones.length + ', H = pista).'
            : '🎮 Arrastrá cada ficha a su casilla o hacé clic en una ficha y luego en su destino.'
        };
      }
      selectedId = tray[0] || null;
      render();
      if (!opts || opts.sync !== false) syncBoardUrl(Boolean(opts && opts.push));
    }

    function shakeZone(targetZoneId) {
      const zEl = bodyEl.querySelector('.drop-zone[data-zone="' + targetZoneId + '"]');
      if (zEl) {
        zEl.classList.remove('zone-shake');
        void zEl.offsetWidth;
        zEl.classList.add('zone-shake');
      }
    }

    function attemptPlace(cardId, targetZoneId) {
      if (mode !== 'play' || !cardId || !tray.includes(cardId)) return;
      const card = cardById(cardId);
      const target = zoneById(targetZoneId);
      if (!card || !target) return;

      if (card.specialTrap && card.specialTrap.zone === targetZoneId) {
        triedIds.add(cardId);
        missedIds.add(cardId);
        streak = 0;
        feedback = { kind: 'warn', msg: '⚡ ' + card.specialTrap.msg };
        render();
        shakeZone(targetZoneId);
        return;
      }

      if (card.zone === targetZoneId) {
        if (!triedIds.has(cardId)) firstTryOk++;
        triedIds.add(cardId);
        streak++;
        if (streak > maxStreak) maxStreak = streak;
        tray = tray.filter(id => id !== cardId);
        placed[targetZoneId].push(cardId);
        selectedId = tray[0] || null;

        if (tray.length === 0) {
          const pct = roundTotal ? Math.round((firstTryOk / roundTotal) * 100) : 0;
          feedback = { kind: 'ok', msg: '🏆 ¡Ronda completa! 1.º intento: ' + firstTryOk + '/' + roundTotal + ' (' + pct + '%) · Mejor racha: ' + maxStreak + '.' };
        } else {
          feedback = { kind: 'ok', msg: '✅ ¡Exacto! ' + card.why };
        }
        render();
      } else {
        triedIds.add(cardId);
        missedIds.add(cardId);
        streak = 0;
        feedback = { kind: 'err', msg: '❌ No va en «' + target.title + '». Pista lógica: ' + card.hint };
        render();
        shakeZone(targetZoneId);
      }
    }

    function showHint() {
      const id = selectedId || tray[0];
      if (!id) return;
      const c = cardById(id);
      if (!c) return;
      feedback = { kind: 'warn', msg: '💡 Pista lógica: ' + c.hint };
      render();
    }

    function render() {
      const curPool = activeCards();
      const done = roundTotal - tray.length;
      const isWin = mode === 'play' && tray.length === 0;
      const colsCls = 'cols-' + Math.min(5, Math.max(3, cfg.zones.length));

      let tHtml = '<div class="game-toolbar">';
      tHtml += '  <div class="pills-row">';
      tHtml += '    <span class="pills-label">Baraja:</span>';
      tHtml += '    <button type="button" class="pill' + (deck === 'cases' ? ' active' : '') + '" data-g-deck="cases" aria-pressed="' + (deck === 'cases') + '">⚖️ Casos reales</button>';
      tHtml += '    <button type="button" class="pill' + (deck === 'law' ? ' active' : '') + '" data-g-deck="law" aria-pressed="' + (deck === 'law') + '">📜 Reglas del Código</button>';
      if (cfg.supportsTrapFilter) {
        const trapCount = cfg.cards.filter(c => c.isTrap).length;
        tHtml += '    <button type="button" class="pill pill-fire' + (onlyTraps ? ' active' : '') + '" data-g-act="trapfilter" aria-pressed="' + onlyTraps + '">🔥 Solo tramposos (' + trapCount + ')</button>';
      }
      tHtml += '  </div>';
      tHtml += '  <div class="pills-row">';
      if (mode === 'study') {
        tHtml += '    <button type="button" class="tool-btn primary" data-g-act="start">🎮 Sacar todo y jugar</button>';
      } else {
        tHtml += '    <button type="button" class="tool-btn" data-g-act="view">' + (playView === 'deck' ? '📬 Ver todas (arrastrar)' : '🃏 Modo mazo (de a 1)') + '</button>';
        tHtml += '    <button type="button" class="tool-btn" data-g-act="hint"' + (isWin ? ' disabled' : '') + '>💡 Pista (H)</button>';
        tHtml += '    <button type="button" class="tool-btn' + (!hideRules ? ' active' : '') + '" data-g-act="rules" aria-pressed="' + (!hideRules) + '">' + (hideRules ? '👁️ Ver clave de casillas' : '🙈 Ocultar clave') + '</button>';
        tHtml += '    <button type="button" class="tool-btn" data-g-act="reset">🔄 Mezclar</button>';
        tHtml += '    <button type="button" class="tool-btn" data-g-act="study">📖 Ver resuelto</button>';
      }
      tHtml += '  </div>';
      tHtml += '</div>';
      topEl.innerHTML = tHtml;

      const fbCls = feedback.kind === 'ok' ? 'state-ok' : feedback.kind === 'err' ? 'state-err' : feedback.kind === 'warn' ? 'state-warn' : '';
      fbEl.className = 'game-feedback gb-fb ' + fbCls;
      fbEl.innerHTML =
        '<div style="flex:1;min-width:240px;">' + esc(feedback.msg) + '</div>' +
        (mode === 'play'
          ? '<div class="game-stats"><span class="stat-pill">' + (isMissedRound ? 'Repaso: ' : 'Ubicadas: ') + done + ' / ' + roundTotal + '</span><span class="stat-pill">Racha: ' + streak + '</span></div>'
          : '');

      let html = '';
      if (mode === 'play') {
        html += '<div class="game-tray">';
        if (isWin) {
          html += '<div class="win-box"><h3>🏆 ¡Ronda completada!</h3>';
          if (missedIds.size > 0) {
            const list = Array.from(missedIds).map(id => {
              const c = cardById(id);
              return '• ' + esc(cardText(c)) + ' → <strong>' + esc(zoneById(c.zone).title) + '</strong> (' + esc(c.tag) + ')';
            }).join('<br>');
            html += '<div class="win-review"><strong>Las ' + missedIds.size + ' que dudaste o caíste en trampa:</strong><br>' + list + '</div>';
          } else {
            html += '<div class="win-review">¡Puntaje perfecto 100% en el primer intento!</div>';
          }
          html += '<div class="win-btns">';
          if (missedIds.size > 0) html += '<button type="button" class="tool-btn primary" data-g-act="missed">🎯 Rejugar solo las ' + missedIds.size + ' que dudé</button>';
          html += '<button type="button" class="tool-btn' + (missedIds.size === 0 ? ' primary' : '') + '" data-g-act="reset">🔄 Jugar ronda completa</button>';
          html += '<button type="button" class="tool-btn" data-g-act="swapdeck">' + (deck === 'cases' ? '📜 Probar con Reglas del Código' : '⚖️ Probar con Casos reales') + '</button>';
          html += '</div></div>';
        } else if (playView === 'deck') {
          const curId = selectedId || tray[0];
          const cur = cardById(curId);
          html += '<div class="deck-stage">';
          html += '  <div class="deck-meta"><strong>' + (deck === 'cases' ? '⚖️ Caso real' : '📜 Regla') + (cur.isTrap ? ' · 🔥 Tramposo' : '') + ' · Carta ' + (done + 1) + ' de ' + roundTotal + '</strong><span>Tocá la casilla abajo, arrastrá o apretá tecla <b>1–' + cfg.zones.length + '</b> (<b>H</b> = pista)</span></div>';
          html += '  <div class="deck-card" draggable="true" data-g-card="' + esc(curId) + '"><span style="color:#8aa0b2" aria-hidden="true">⋮⋮</span><p>' + esc(cardText(cur)) + '</p></div>';
          html += '</div>';
        } else {
          html += '<div class="deck-meta" style="margin-bottom:8px;"><strong>📬 Pendientes (' + tray.length + ')</strong><span>Arrastrá o clic en ficha + clic en casilla (teclas 1–' + cfg.zones.length + ')</span></div>';
          html += '<div class="tray-cards">';
          tray.forEach(id => {
            const c = cardById(id);
            html += '<button type="button" class="tray-chip' + (selectedId === id ? ' selected' : '') + '" draggable="true" data-g-card="' + esc(id) + '"><span style="color:#8aa0b2" aria-hidden="true">⋮⋮</span><span>' + esc(cardText(c)) + '</span></button>';
          });
          html += '</div>';
        }
        html += '</div>';
      }

      html += '<div class="board-grid ' + colsCls + '">';
      cfg.zones.forEach((z, idx) => {
        const list = placed[z.id] || [];
        const expCount = curPool.filter(c => c.zone === z.id).length;
        const isZero = expCount === 0;
        const canDrop = mode === 'play' && tray.length > 0 && !isZero;
        const subText = (mode === 'play' && z.playSub !== undefined) ? z.playSub : (z.sub || '');
        html += '<section class="drop-zone' + (canDrop ? ' clickable' : '') + (isZero ? ' is-zero' : '') + '" data-zone="' + esc(z.id) + '" style="--z-accent:' + z.accent + ';--z-tint:' + z.tint + ';--z-border:' + z.border + ';">';
        html += '  <header class="dz-head"><div class="dz-top"><h3>' + (mode === 'play' ? '<kbd class="kbd-num">' + (idx + 1) + '</kbd>' : '') + esc(z.title) + '</h3><span class="dz-count">' + list.length + '/' + expCount + '</span></div>' + (subText ? '<div class="dz-sub">' + esc(subText) + '</div>' : '') + '</header>';
        if (!(mode === 'play' && hideRules)) {
          html += '  <div class="dz-rule"><strong>Clave:</strong> ' + esc(z.rule) + '</div>';
        }
        html += '  <div class="dz-body">';
        if (list.length === 0) {
          html += '    <div class="dz-empty">' + (isZero ? 'Sin fichas en este filtro' : (canDrop ? 'Clic aquí (tecla ' + (idx + 1) + ') o soltá' : 'Sin fichas aún')) + '</div>';
        } else {
          list.forEach(id => {
            const c = cardById(id);
            html += '    <button type="button" class="placed-item" data-g-placed="' + esc(id) + '"><span class="placed-text">' + esc(cardText(c)) + '</span><span class="placed-tag">' + esc(c.tag) + '</span></button>';
          });
        }
        html += '  </div>';
        html += '</section>';
      });
      html += '</div>';

      if (cfg.footerNote) {
        html += '<div class="mnemo-strip" style="margin-top:14px;">' + cfg.footerNote + '</div>';
      }

      bodyEl.innerHTML = html;
      bind();
    }

    function bind() {
      topEl.querySelectorAll('[data-g-deck]').forEach(b => b.addEventListener('click', () => {
        deck = b.dataset.gDeck;
        if (mode === 'play') startGame();
        else resetStudy();
      }));
      host.querySelectorAll('[data-g-act]').forEach(b => b.addEventListener('click', () => {
        const a = b.dataset.gAct;
        if (a === 'start') startGame(null, { push: true });
        else if (a === 'reset') startGame();
        else if (a === 'study') resetStudy({ push: true });
        else if (a === 'hint') showHint();
        else if (a === 'rules') { hideRules = !hideRules; render(); syncBoardUrl(false); }
        else if (a === 'view') { playView = playView === 'deck' ? 'tray' : 'deck'; selectedId = tray[0] || null; render(); syncBoardUrl(false); }
        else if (a === 'missed') startGame(Array.from(missedIds));
        else if (a === 'swapdeck') { deck = deck === 'cases' ? 'law' : 'cases'; startGame(); }
        else if (a === 'trapfilter') {
          onlyTraps = !onlyTraps;
          if (mode === 'play') startGame();
          else resetStudy();
        }
      }));

      bodyEl.querySelectorAll('[data-g-card]').forEach(el => {
        const id = el.dataset.gCard;
        if (el.classList.contains('tray-chip')) {
          el.addEventListener('click', () => {
            selectedId = id;
            feedback = { kind: 'info', msg: 'Seleccionada: «' + cardText(cardById(id)) + '». Tocá su casilla destino o apretá tecla 1–' + cfg.zones.length + '.' };
            render();
          });
        }
        el.addEventListener('dragstart', e => {
          dragId = id;
          selectedId = id;
          el.classList.add('dragging');
          if (e.dataTransfer) { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', id); }
        });
        el.addEventListener('dragend', () => {
          el.classList.remove('dragging');
          dragId = null;
          bodyEl.querySelectorAll('.drop-zone').forEach(z => z.classList.remove('drag-over'));
        });
      });

      bodyEl.querySelectorAll('.drop-zone').forEach(zEl => {
        const zId = zEl.dataset.zone;
        zEl.addEventListener('dragover', e => { if (mode === 'play' && !zEl.classList.contains('is-zero')) { e.preventDefault(); zEl.classList.add('drag-over'); } });
        zEl.addEventListener('dragleave', e => { if (!zEl.contains(e.relatedTarget)) zEl.classList.remove('drag-over'); });
        zEl.addEventListener('drop', e => {
          if (mode !== 'play' || zEl.classList.contains('is-zero')) return;
          e.preventDefault();
          zEl.classList.remove('drag-over');
          const id = dragId || (e.dataTransfer ? e.dataTransfer.getData('text/plain') : '');
          attemptPlace(id, zId);
        });
        zEl.addEventListener('click', e => {
          if (mode !== 'play' || zEl.classList.contains('is-zero') || e.target.closest('.placed-item')) return;
          const id = selectedId || tray[0];
          if (id) attemptPlace(id, zId);
        });
      });

      bodyEl.querySelectorAll('[data-g-placed]').forEach(el => el.addEventListener('click', e => {
        e.stopPropagation();
        const c = cardById(el.dataset.gPlaced);
        if (c) { feedback = { kind: 'info', msg: '📌 ' + c.why }; render(); }
      }));
    }

    const handle = {
      isVisible: () => host.offsetParent !== null && mode === 'play' && tray.length > 0,
      onKey: (e) => {
        if (e.key === 'h' || e.key === 'H') { e.preventDefault(); showHint(); return true; }
        const idx = parseInt(e.key, 10) - 1;
        if (!Number.isNaN(idx) && idx >= 0 && idx < cfg.zones.length) {
          e.preventDefault();
          const cur = selectedId || tray[0];
          if (cur) attemptPlace(cur, cfg.zones[idx].id);
          return true;
        }
        return false;
      }
    };
    subControllers[subKey] = {
      getParams() {
        return {
          modo: mode === 'play' ? 'jugar' : null,
          baraja: deck !== 'cases' ? deck : null,
          vista: (mode === 'play' && playView !== 'deck') ? playView : null,
          reglas: (mode === 'play' && !hideRules) ? '1' : null,
          trampas: (cfg.supportsTrapFilter && onlyTraps) ? '1' : null
        };
      },
      applyParams(p) {
        const wantDeck = p.get('baraja');
        deck = (wantDeck === 'law' || wantDeck === 'cases') ? wantDeck : 'cases';
        const wantView = p.get('vista');
        playView = (wantView === 'tray' || wantView === 'deck') ? wantView : 'deck';
        hideRules = p.get('reglas') !== '1';
        if (cfg.supportsTrapFilter) onlyTraps = p.get('trampas') === '1';
        const wantMode = p.get('modo');
        if (wantMode === 'jugar' || wantMode === 'play') {
          startGame(null, { sync: false, keepHideRules: true });
        } else {
          resetStudy({ sync: false });
        }
      }
    };

    interactiveRegistry.push(handle);
    resetStudy({ sync: false });
    return handle;
  }

  function buildDuelGame(hostId, title, items) {
    const host = document.getElementById(hostId);
    if (!host) return;

    function buildShuffledQueue() {
      return shuffle(items).map(it => {
        const indexed = it.opts.map((text, idx) => ({ text, isCorrect: idx === it.ans }));
        const mixed = shuffle(indexed);
        return {
          q: it.q,
          opts: mixed.map(x => x.text),
          ans: mixed.findIndex(x => x.isCorrect),
          exp: it.exp
        };
      });
    }

    let queue = buildShuffledQueue();
    let pos = 0;
    let ok = 0;
    let answered = false;
    let fb = '';
    let lastPick = -1;

    function pickOption(idx) {
      if (answered || pos >= queue.length) return;
      const it = queue[pos];
      if (idx < 0 || idx >= it.opts.length) return;
      answered = true;
      lastPick = idx;
      if (lastPick === it.ans) { ok++; fb = '✅ ¡Exacto! ' + it.exp; }
      else { fb = '❌ Era «' + it.opts[it.ans] + '». ' + it.exp; }
      render();
    }

    function nextQ() {
      if (!answered) return;
      pos++;
      answered = false;
      fb = '';
      lastPick = -1;
      render();
    }

    function render() {
      if (pos >= queue.length) {
        const pct = Math.round((ok / queue.length) * 100);
        host.innerHTML = '<div class="duel-card" style="text-align:center;"><h3>🏆 ' + esc(title) + ' completado</h3><p style="font-size:16px;font-weight:700;">Puntaje: ' + ok + ' / ' + queue.length + ' (' + pct + '%)</p><button type="button" class="tool-btn primary" data-d-restart>🔄 Jugar otra vez (opciones mezcladas)</button></div>';
        host.querySelector('[data-d-restart]').addEventListener('click', () => {
          queue = buildShuffledQueue();
          pos = 0; ok = 0; answered = false; fb = ''; lastPick = -1;
          render();
        });
        return;
      }
      const it = queue[pos];
      let html = '<div class="duel-card">';
      html += '<div class="deck-meta"><span class="badge-chip">' + esc(title) + ' · ' + (pos + 1) + ' / ' + queue.length + '</span><span class="stat-pill">Aciertos: ' + ok + '</span></div>';
      html += '<p class="duel-q">' + esc(it.q) + '</p>';
      html += '<div class="duel-btns">';
      it.opts.forEach((o, i) => {
        let cls = 'duel-btn';
        if (answered) {
          if (i === it.ans) cls += ' opt-ok';
          else if (i === lastPick) cls += ' opt-err';
        }
        html += '<button type="button" class="' + cls + '" data-d-opt="' + i + '"' + (answered ? ' disabled' : '') + '><kbd class="kbd-num">' + (i + 1) + '</kbd>' + esc(o) + '</button>';
      });
      html += '</div>';
      if (answered) {
        html += '<div class="game-feedback ' + (lastPick === it.ans ? 'state-ok' : 'state-err') + '" role="status" aria-live="polite" style="margin-top:14px;"><div>' + esc(fb) + '</div><button type="button" class="tool-btn primary" data-d-next>' + (pos + 1 < queue.length ? 'Siguiente (Enter) →' : 'Ver resultado (Enter)') + '</button></div>';
      } else {
        html += '<div style="margin-top:10px;font-size:12px;color:var(--muted);">Atajo de teclado: apretá <b>1–' + it.opts.length + '</b> para responder y <b>Enter</b> para avanzar.</div>';
      }
      html += '</div>';
      host.innerHTML = html;

      host.querySelectorAll('[data-d-opt]').forEach(b => b.addEventListener('click', () => {
        pickOption(parseInt(b.dataset.dOpt, 10));
      }));
      const next = host.querySelector('[data-d-next]');
      if (next) next.addEventListener('click', nextQ);
    }

    interactiveRegistry.push({
      isVisible: () => host.offsetParent !== null && pos < queue.length,
      onKey: (e) => {
        if (!answered) {
          const idx = parseInt(e.key, 10) - 1;
          if (!Number.isNaN(idx) && idx >= 0 && idx < queue[pos].opts.length) {
            e.preventDefault();
            pickOption(idx);
            return true;
          }
        } else if (e.key === 'Enter') {
          if (e.target && e.target.closest('button, a, summary, [role="button"], [role="tab"]')) return false;
          e.preventDefault();
          nextQ();
          return true;
        }
        return false;
      }
    });

    render();
  }

  // ==================== 4. PESTAÑA 1: GIMNASIO DE PLAZOS POR FAMILIAS (M2) ====================
  const PLAZO_ITEMS = [
    // Familia 1: Minutos, Horas y 2–3 días (f1)
    { id: 'p0', zone: 'f1', isTrap: true, fuero: 'Civil (Audiencia Final)', num: '20 minutos', accept: ['20 minutos', '20 min', '20min', '20 mins', 'veinte minutos'], text: 'Alegatos orales por cada parte en la Audiencia Final (art. 201 inc. II ap. f CPCCyT)', caseText: 'En la Audiencia Final civil, ¿cuál es el tope máximo que tiene cada parte para exponer sus alegatos orales?', tag: 'M2 pág. 10', hint: '¡Ojo a la unidad! No son días, sino minutos (mismo número que contestar demanda civil).', why: 'Hasta 20 minutos por cada parte (art. 201 inc. II ap. f CPCCyT, M2 pág. 10).', specialTrap: { zone: 'f3', msg: '¡Trampa de unidad! Es el número 20, pero son 20 MINUTOS (Familia 1: Minutos, Horas y 2–3 d.), NO 20 días.' } },
    { id: 'p1', zone: 'f1', isTrap: true, fuero: 'Quiebra (art. 88)', num: '24 hs (+ 5 d. pub.)', accept: ['24 hs', '24h', '24 horas', '24', '24 hs y 5 dias', '24 hs + 5 dias', '24 horas y 5 dias', '24 horas + 5 dias'], text: 'Libramiento de edicto tras la Sentencia de Quiebra (publicado por 5 días)', caseText: 'Se decreta la quiebra de una sociedad: ¿dentro de qué lapso inmediato debe librarse el edicto (que luego se publica 5 días)?', tag: 'M2 pág. 112', hint: 'Se cuenta en horas (un día reloj) antes de su publicación de 5 días.', why: '24 horas para librar el edicto de quiebra (publicación por 5 días, M2 pág. 112).', specialTrap: { zone: 'f2', msg: '¡Ojo! 5 días es la PUBLICACIÓN del edicto, pero su LIBRAMIENTO inmediato tras la sentencia de quiebra es dentro de las 24 horas (Familia 1).' } },
    { id: 'p2', zone: 'f1', isTrap: true, fuero: 'Concurso Preventivo', num: '48 hs', accept: ['48 hs', '48h', '48 horas', '48', 'cuarenta y ocho horas'], text: 'Informe del Síndico sobre observaciones/impugnaciones a créditos (art. 34 in fine)', caseText: 'Vencidos los 10 días de observaciones a créditos en un concurso preventivo, ¿cuánto tiene el Síndico para elevar su informe del art. 34 in fine?', tag: 'M2 pág. 111', hint: 'Se cuenta en horas (dos días reloj), justo entre observaciones (10 d.) e Informe Individual (20 d.).', why: '48 horas (gráfico oficial Concurso Preventivo, M2 pág. 111).' },
    { id: 'p3', zone: 'f1', isTrap: false, fuero: 'Civil (art. 86 inc. II)', num: '2 días', accept: ['2 dias', '2d', '2', 'dos dias'], text: 'Dictado de Decretos judiciales desde el cargo o petición verbal', caseText: 'Entra un escrito de mero trámite en un juzgado civil: ¿qué plazo tiene el juez para dictar un Decreto?', tag: 'M2 pág. 7', hint: 'Escalera del art. 86 CPCCyT: Decretos / Autos (10) / Sentencias (30).', why: '2 días para Decretos (art. 86 inc. II CPCCyT, M2 pág. 7).' },
    { id: 'p3b', zone: 'f1', isTrap: true, fuero: 'Civil (art. 186)', num: '2 días', accept: ['2 dias', '2d', '2', 'dos dias'], text: 'Acompañar pliego de interrogatorio cuando el testigo declara por exhorto/oficio en otro Tribunal', caseText: 'La declaración de un testigo se encomienda por exhorto/oficio a otro Tribunal: ¿qué plazo existe para acompañar el pliego de interrogatorio?', tag: 'M2 pág. 9', hint: 'Plazo corto oculto en prueba testimonial del CPCCyT (igual que dictar un decreto).', why: '2 días para acompañar el pliego de interrogatorio (art. 186 CPCCyT, M2 pág. 9).' },
    { id: 'p4', zone: 'f1', isTrap: true, fuero: 'Apremio (art. 250 II)', num: '2 días', accept: ['2 dias', '2d', '2', 'dos dias'], text: 'Resolución judicial de medida cautelar previa en Apremio', caseText: 'La Provincia pide un embargo preventivo previo al apremio con certificación de deuda: ¿en cuánto resuelve el juez?', tag: 'M2 pág. 45', hint: 'Es un plazo ultracorto de resolución judicial en Apremio (igual que un decreto).', why: '2 días desde la presentación (art. 250 inc. II CPCCyT, M2 pág. 45; caduca en 6 meses si no inicia apremio).' },
    { id: 'p5', zone: 'f1', isTrap: true, fuero: 'Concurso Preventivo', num: '2 días', accept: ['2 dias', '2d', '2', 'dos dias'], text: 'Gastos de correspondencia y presentación de libros del deudor (gráfico M2 pág. 111)', caseText: 'Tras la apertura del concurso preventivo (art. 14), ¿qué plazo imprime el gráfico oficial de M2 para gastos de correspondencia y presentación de libros?', tag: 'M2 pág. 111', hint: '¡Trampa del gráfico oficial M2! No pongas 3 días: el gráfico pág. 111 imprime un número más chico.', why: '2 días en el gráfico oficial M2 pág. 111 (incumplimiento → Desistimiento art. 30).' },
    { id: 'p6', zone: 'f1', isTrap: true, fuero: 'Apremio (art. 251)', num: '3 días', accept: ['3 dias', '3d', '3', 'tres dias'], text: 'Traslado al ejecutado por Ampliación de la ejecución en Apremio', caseText: 'Tras la sentencia de apremio vencen nuevos períodos del impuesto y el fisco amplía la ejecución: ¿cuánto dura el traslado al ejecutado?', tag: 'M2 pág. 49', hint: 'Regla de las dos «A» de Apremio (Ampliación y Apelación).', why: '3 días — las dos «A» de Apremio (Ampliación y Apelación) son de 3 días (M2 pág. 49).', specialTrap: { zone: 'f2', msg: '¡Trampa de Apremio! Casi todo en Apremio es 5 días, PERO las 2 «A» (Ampliación y Apelación) son de 3 días (Familia 1).' } },
    { id: 'p7', zone: 'f1', isTrap: true, fuero: 'Apremio', num: '3 días', accept: ['3 dias', '3d', '3', 'tres dias'], text: 'Recurso de Apelación contra la sentencia que resuelve la oposición en Apremio', caseText: 'El ejecutado pierde la oposición en un juicio de apremio tributario y quiere apelar la sentencia: ¿qué plazo tiene?', tag: 'M2 pág. 52', hint: 'Es la segunda «A» de Apremio (junto con Ampliación).', why: '3 días para apelar en Apremio (M2 pág. 52).', specialTrap: { zone: 'f2', msg: '¡Trampa de las 2 «A»! En Apremio la oposición es de 5 días, pero la APELACIÓN y la AMPLIACIÓN son de 3 días (Familia 1).' } },
    { id: 'p8', zone: 'f1', isTrap: false, fuero: 'Laboral (CPL)', num: '3 días', accept: ['3 dias', '3d', '3', 'tres dias'], text: 'Traslado al actor (trabajador) de la contestación de demanda laboral', caseText: 'El empleador ya contestó la demanda laboral: ¿qué plazo de traslado se le corre a la parte actora?', tag: 'M2 pág. 85', hint: 'Fórmula Laboral «8 + 3»: 8 hábiles demandado / este plazo corto para el actor.', why: '3 días de traslado a la actora en Laboral (M2 pág. 85).' },

    // Familia 2: 5–8 días (f2)
    { id: 'p9', zone: 'f2', isTrap: false, fuero: 'Monitorios y Apremio', num: '5 días', accept: ['5 dias', '5d', '5', 'cinco dias'], text: 'Dictado de Sentencia Monitoria inicial y oposición común (art. 235) / excepciones Apremio', caseText: 'Notifican una sentencia monitoria por un pagaré o expensas (o excepciones en Apremio): ¿cuántos días tiene el demandado para oponerse?', tag: 'M2 págs. 30–33 y 46', hint: 'Es la regla general de TODOS los monitorios (salvo Desalojo).', why: '5 días en todos los monitorios comunes y Apremio (solo Desalojo sube a 15 días).' },
    { id: 'p10', zone: 'f2', isTrap: true, fuero: 'Civil (general)', num: '5 días (mín.)', accept: ['5 dias', '5d', '5', 'cinco dias'], text: 'Anticipación mínima general para fijar audiencias en Civil', caseText: 'Un juzgado civil fija una audiencia común (no la Audiencia Final sin fecha previa): ¿cuál es la anticipación mínima general?', tag: 'M2 pág. 8', hint: 'Es la regla general de audiencias (la excepción de Audiencia Final sin fecha previa es el doble).', why: 'No menor de 5 días como regla general (M2 pág. 8; Audiencia Final sin fecha previa = mín. 10 días, pág. 9).', specialTrap: { zone: 'f3', msg: '¡Atento! 10 días es solo la excepción de la Audiencia Final cuando no se fijó fecha en la Inicial; la regla general de audiencias es mínimo 5 días (Familia 2).' } },
    { id: 'p11', zone: 'f2', isTrap: false, fuero: 'Contravencional', num: '5 días', accept: ['5 dias', '5d', '5', 'cinco dias'], text: 'Plazo para aportar prueba si el denunciado niega el hecho en Contravencional (Ley 9099)', caseText: 'En una audiencia indagatoria contravencional, el denunciado niega haber cometido la falta: ¿cuántos días tiene para aportar prueba?', tag: 'M2 pág. 39', hint: 'Si reconoce condena en el acto; si niega tiene este plazo corto antes del debate oral.', why: '5 días para aportar prueba en Contravencional (M2 pág. 39).' },
    { id: 'p12', zone: 'f2', isTrap: true, fuero: 'Quiebra (LCQ)', num: '5 días', accept: ['5 dias', '5d', '5', 'cinco dias'], text: 'Defensas del fallido: Reposición e Incompetencia en Quiebra', caseText: 'El deudor declarado en quiebra plantea Reposición o Incompetencia (NO conversión): ¿cuál es su plazo?', tag: 'M2 pág. 112', hint: 'Trío de defensas en Quiebra: Reposición e Incompetencia son la mitad que Conversión (10 d.).', why: '5 días para Reposición e Incompetencia (Conversión = 10 días, M2 pág. 112).', specialTrap: { zone: 'f3', msg: '¡Ojo al trío del fallido! Conversión es de 10 días, pero Reposición e Incompetencia son de 5 días (Familia 2).' } },
    { id: 'p13', zone: 'f2', isTrap: true, fuero: 'Laboral (CPL)', num: '8 días hábiles', accept: ['8 dias', '8d', '8', 'ocho dias'], text: 'Contestación de demanda en el Fuero Laboral', caseText: 'Notifican en su domicilio a una empresa demandada por despido ante la Cámara Laboral: ¿qué plazo tiene para contestar la demanda?', tag: 'M2 págs. 84–85', hint: '¡El único plazo de 8 días hábiles en todo el Módulo 2!', why: '8 días hábiles para contestar demanda laboral (M2 págs. 84–85).', specialTrap: { zone: 'f3', msg: '¡Cuidado con el cruce Civil vs. Laboral! En Civil la contestación son 20 días, pero en LABORAL son 8 días hábiles (Familia 2: 5–8 días).' } },

    // Familia 3: 10–20 días (f3)
    { id: 'p13b', zone: 'f3', isTrap: true, fuero: 'General (Ferias)', num: '10 días hábiles', accept: ['10 dias', '10d', '10', 'diez dias'], text: 'Duración de la Feria Judicial de invierno (entre el 10 y el 31 de julio)', caseText: 'Además de todo enero, la Suprema Corte fija la feria judicial de invierno en julio: ¿cuántos días hábiles dura?', tag: 'M2 pág. 6', hint: 'Son dos semanas laborales (días hábiles entre el 10 y el 31 de julio).', why: '10 días hábiles en julio (fijados anualmente por la SCJ entre el 10 y el 31, M2 pág. 6).' },
    { id: 'p14', zone: 'f3', isTrap: true, fuero: 'Monitorios / Apremio', num: '10 días', accept: ['10 dias', '10d', '10', 'diez dias'], text: 'Sentencia Monitoria definitiva (resolución de la oposición) y Autos (art. 86 inc. III)', caseText: 'Ya se tramitó la oposición en un Monitorio (o Apremio): ¿en cuántos días debe dictar el juez la sentencia definitiva que resuelve la oposición?', tag: 'M2 págs. 30–33 y 47', hint: 'NO son los 30 días de un juicio civil ordinario: coincide con el plazo de los Autos.', why: '10 días para Sentencia Monitoria definitiva (y para Autos del art. 86 inc. III).', specialTrap: { zone: 'f4', msg: '¡Trampa #1 de M2! Los 30 días son para la sentencia del proceso civil de conocimiento. La sentencia definitiva MONITORIA (y de Apremio) es de 10 días (Familia 3).' } },
    { id: 'p15', zone: 'f3', isTrap: true, fuero: 'Civil (art. 173 inc. h)', num: '10 días (mín.)', accept: ['10 dias', '10d', '10', 'diez dias'], text: 'Fijación de Audiencia Final si NO se estipuló fecha en la Audiencia Inicial', caseText: 'Terminó la Audiencia Inicial sin dejar fecha para la Audiencia Final: ¿con qué anticipación mínima debe fijarse después?', tag: 'M2 pág. 9', hint: 'Es el doble de la anticipación mínima general de audiencias (5 días).', why: 'Plazo mínimo de 10 días cuando no se fijó en Audiencia Inicial (art. 173 inc. h CPCCyT, M2 pág. 9).', specialTrap: { zone: 'f2', msg: '¡Atento a la excepción! 5 días es la regla general de audiencias (pág. 8), pero si NO se fijó fecha de Audiencia Final en la Inicial, sube a mínimo 10 días (art. 173 inc. h, pág. 9).' } },
    { id: 'p16', zone: 'f3', isTrap: true, fuero: 'Quiebra (LCQ)', num: '10 días', accept: ['10 dias', '10d', '10', 'diez dias'], text: 'Pedido de Conversión de Quiebra en Concurso Preventivo', caseText: 'El deudor quiere pedir la Conversión de su quiebra en concurso preventivo: ¿qué plazo tiene?', tag: 'M2 pág. 112', hint: 'Es el doble que Reposición e Incompetencia (5 días).', why: '10 días para Conversión en Quiebra (M2 pág. 112).', specialTrap: { zone: 'f2', msg: '¡Atento al trío del fallido! Reposición e Incompetencia son de 5 días, pero CONVERSIÓN es de 10 días (Familia 3).' } },
    { id: 'p17', zone: 'f3', isTrap: false, fuero: 'Concurso Preventivo', num: '10 días', accept: ['10 dias', '10d', '10', 'diez dias', '10 y 10'], text: 'Informe General del Síndico (art. 39) y Homologación (art. 52) en Concurso Preventivo', caseText: 'En el gráfico de Concurso Preventivo (M2 pág. 111), ¿qué plazo único comparten el Informe General del Síndico (art. 39) y la Homologación (art. 52)?', tag: 'M2 pág. 111', hint: 'En Preventivo son 10 días (¡en Quiebra el Informe General pasa a 20 días!).', why: '10 días en Concurso Preventivo (M2 pág. 111).' },
    { id: 'p18', zone: 'f3', isTrap: true, fuero: 'Monitorio Desalojo', num: '15 días', accept: ['15 dias', '15d', '15', 'quince dias'], text: 'Oposición de defensas en Monitorio de Desalojo (arts. 237–238 CPCCyT)', caseText: 'Un inquilino recibe la sentencia monitoria de desalojo por falta de pago: ¿cuántos días tiene para oponer defensas?', tag: 'M2 pág. 31', hint: 'Es la gran excepción entre todos los monitorios: el triple de 5 días.', why: '15 días en Monitorio de Desalojo (el traslado al actor vuelve a 5 días, M2 pág. 31).', specialTrap: { zone: 'f2', msg: '¡Gran excepción de los Monitorios! Todos los demás monitorios tienen 5 días de oposición, pero DESALOJO tiene 15 días (Familia 3: 10–20 días).' } },
    { id: 'p19', zone: 'f3', isTrap: false, fuero: 'Civil Conocimiento', num: '20 días', accept: ['20 dias', '20d', '20', 'veinte dias', '20 y 20'], text: 'Contestación de demanda y fijación de Audiencia Inicial en Proceso de Conocimiento', caseText: 'En un juicio civil ordinario por daños (> 20 JUS), ¿qué plazo único rige tanto para contestar demanda como para fijar luego la Audiencia Inicial?', tag: 'M2 págs. 4 y 34', hint: 'Coincide el número 20 (20 días contestar · 20 días Audiencia Inicial · 20 min alegatos).', why: '20 días para contestar demanda y a los 20 días se fija la Audiencia Inicial (M2 págs. 4 y 34).' },
    { id: 'p20', zone: 'f3', isTrap: true, fuero: 'Concurso / Quiebra', num: '20 días', accept: ['20 dias', '20d', '20', 'veinte dias', '20 y 20'], text: 'Informe Individual (art. 35), Revisión (art. 37) e Informe General en Quiebra', caseText: 'En el gráfico de Quiebra (M2 pág. 112), ¿qué plazo tiene el Síndico para el Informe General (mismo que el Informe Individual y la Revisión art. 37)?', tag: 'M2 págs. 111–112', hint: 'Ojo al cruce: Informe General es 10 días en Preventivo, pero el doble en Quiebra.', why: '20 días (M2 págs. 111–112).' },

    // Familia 4: 25–30 días (f4)
    { id: 'p21', zone: 'f4', isTrap: true, fuero: 'Concurso Consumidor', num: '25 días', accept: ['25 dias', '25d', '25', 'veinticinco dias'], text: 'Plazo para acompañar conformidades en el Concurso del Consumidor', caseText: 'Tras abrirse un Concurso del Consumidor (sin etapa verificatoria), ¿cuántos días tiene el deudor para acompañar conformidades?', tag: 'M2 pág. 113', hint: '¡Es el ÚNICO plazo procesal de 25 días en todo el Módulo 2!', why: '25 días para acompañar conformidades en Concurso del Consumidor (M2 pág. 113).' },
    { id: 'p22', zone: 'f4', isTrap: true, fuero: 'Pequeñas Causas', num: '15 a 30 días', accept: ['15-30 dias', '15-30', '15-30d', '15 y 30 dias', '15 y 30'], text: 'Fijación de la Audiencia única en Pequeñas Causas (art. 218 CPCCyT)', caseText: 'Un consumidor inicia un reclamo individual de 2 JUS en Pequeñas Causas: ¿dentro de qué rango de días se fija la Audiencia única?', tag: 'M2 págs. 33–34', hint: 'Es un rango con mínimo de 15 y máximo de 30 días.', why: 'Mínimo 15 días y máximo 30 días para la Audiencia única de Pequeñas Causas (M2 págs. 33–34).', specialTrap: { zone: 'f3', msg: '¡Casi! El mínimo es 15 días, pero por su tope máximo de 30 días (rango 15 a 30 días) se agrupa en la Familia 4.' } },
    { id: 'p23', zone: 'f4', isTrap: false, fuero: 'Civil Conocimiento', num: '30 días', accept: ['30 dias', '30d', '30', 'treinta dias'], text: 'Dictado de Sentencia en el Proceso Civil de Conocimiento (art. 86 inc. IV)', caseText: 'Queda firme el llamamiento de autos para sentencia en un juicio civil ordinario: ¿qué plazo tiene el juez para dictar sentencia?', tag: 'M2 págs. 4, 7–8 y 34', hint: 'Tope superior de la escalera del art. 86 (2 / 10 / 30).', why: '30 días para sentencia civil de conocimiento (art. 86 inc. IV CPCCyT).' },
    { id: 'p24', zone: 'f4', isTrap: true, fuero: 'Apremio (art. 250 VIII)', num: '30 días', accept: ['30 dias', '30d', '30', 'treinta dias'], text: 'Producción total de la prueba admitida en Apremio Tributario', caseText: 'En un juicio de Apremio donde el juez admitió prueba sobre excepciones, ¿qué plazo máximo existe para producir TODA la prueba?', tag: 'M2 pág. 47', hint: 'En Apremio este plazo largo corresponde a la PRUEBA, no a la sentencia.', why: '30 días para la producción total de la prueba en Apremio (art. 250 inc. VIII, M2 pág. 47).', specialTrap: { zone: 'f3', msg: '¡Ojo al cruce en Apremio! 10 días es la SENTENCIA (remisión art. 235 inc. III), pero producir toda la PRUEBA admitida tiene 30 días (Familia 4).' } },
    { id: 'p25', zone: 'f4', isTrap: true, fuero: 'Quiebra (CDF)', num: '30 días', accept: ['30 dias', '30d', '30', 'treinta dias'], text: 'Observaciones a la Fecha de Cesación de Pagos (CDF) en Quiebra', caseText: 'En una Quiebra, un acreedor quiere observar la Fecha de Cesación de Pagos (CDF): ¿qué plazo tiene?', tag: 'M2 pág. 112', hint: 'Observaciones al Informe General = 10 d.; observaciones a la Fecha de Cesación de Pagos = el triple.', why: '30 días para observaciones a la Fecha de Cesación de Pagos (CDF, M2 pág. 112).', specialTrap: { zone: 'f3', msg: '¡Ojo al cruce concursal! Observaciones al Informe General = 10 días, pero observaciones a la Fecha de Cesación de Pagos (CDF) = 30 días (Familia 4).' } },

    // Familia 5: 90–120 días, Meses y Años (f5)
    { id: 'p26', zone: 'f5', isTrap: true, fuero: 'Concurso Preventivo', num: '90 días', accept: ['90 dias', '90d', '90', 'noventa dias'], text: 'Acción por Dolo contra la sentencia verificatoria (art. 38 LCQ)', caseText: 'Se descubre fraude en un crédito verificado en concurso preventivo y se inicia Acción por Dolo (art. 38): ¿cuál es el plazo?', tag: 'M2 pág. 111', hint: 'Mucho más largo que el recurso de Revisión (20 días).', why: '90 días para la Acción por Dolo (art. 38 LCQ, M2 pág. 111).' },
    { id: 'p27', zone: 'f5', isTrap: false, fuero: 'Concurso Preventivo', num: '90–120 días', accept: ['90-120 dias', '90-120', '90-120d', '90 y 120 dias', '90 y 120'], text: 'Período de Exclusividad (negociación de mayorías art. 45 LCQ)', caseText: '¿Cuánto dura el Período de Exclusividad en el Concurso Preventivo para conseguir las mayorías de acreedores?', tag: 'M2 pág. 111', hint: 'Es el bloque de negociación de 3 a 4 meses expresado en días en el gráfico.', why: '90–120 días de Período de Exclusividad (art. 43 LCQ, M2 pág. 111).' },
    { id: 'p28', zone: 'f5', isTrap: true, fuero: 'Apremio y Civil', num: '6 meses', accept: ['6 meses', '6m', 'seis meses', 'medio ano'], text: 'Caducidad de cautelar previa en Apremio (art. 250 II) y Paralización al archivo Civil (art. 59)', caseText: 'Traban un embargo preventivo previo a un apremio pero el fisco no inicia demanda (sin recursos adm. pendientes) — o un juicio civil queda sin movimiento: ¿en cuánto caduca / se paraliza?', tag: 'M2 págs. 6 y 45', hint: 'Medio año (y en Apremio se prorroga otro medio año tras firmeza si hubo recursos administrativos).', why: '6 meses (caducidad cautelar previa art. 250 inc. II; paralización y archivo art. 59 inc. I).' },
    { id: 'p29', zone: 'f5', isTrap: true, fuero: 'Apremio (art. 258 VI)', num: 'Hasta 1 año', accept: ['1 ano', 'un ano', '1a', '12 meses'], text: 'Inembargabilidad / levantamiento de embargos por Emergencia Provincial', caseText: 'Por un terremoto o aluvión se declara Emergencia Provincial: ¿hasta cuánto tiempo dura el beneficio de inembargabilidad en Apremio (sin suspender el proceso)?', tag: 'M2 pág. 51', hint: 'Un año calendario desde la declaración administrativa.', why: 'Hasta 1 año desde la declaración de emergencia (NO suspende el proceso, art. 258 inc. VI, M2 pág. 51).' },
    { id: 'p30', zone: 'f5', isTrap: true, fuero: 'Quiebra (LCQ)', num: '2 años', accept: ['2 anos', 'dos anos', '2a', '24 meses'], text: 'Paso de Clausura del Procedimiento a Conclusión de la Quiebra (+ Registro Oficiales Ad-Hoc)', caseText: 'Se clausuró el procedimiento de quiebra y no aparecen bienes nuevos: ¿cuánto tiempo debe pasar desde la Clausura para declarar la Conclusión definitiva?', tag: 'M2 págs. 46 y 112', hint: 'Corre desde la Clausura (también dura esto la inscripción de Oficiales/Receptores Ad-Hoc en Apremio).', why: '2 años desde la Clausura hasta la Conclusión de la quiebra (M2 pág. 112; también vigencia Registro Oficiales Ad-Hoc, pág. 46).' }
  ];

  const PLAZO_FAMILIES = [
    { id: 'f1', title: 'Min., Horas y 2–3 d.', sub: '20 min · 24/48 h · 2 d. · 3 d.', playSub: 'Minutos, horas y 2–3 días', accent: '#a63749', tint: '#fdf0f2', border: '#e4aeb7', rule: '20 min alegatos · 24 h edicto quiebra · 48 h síndico · 2 d. decretos / interrogatorio 186 / cautelar apremio / libros prev. · 3 d. las 2 «A» de Apremio y traslado Laboral.' },
    { id: 'f2', title: '5–8 días', sub: '5 días · 8 días hábiles', playSub: '5 a 8 días', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882', rule: '5 d. monitorios comunes, Apremio excepciones, Contravencional prueba, audiencias general, quiebra reposición/incomp. · 8 d. hábiles contestación Laboral.' },
    { id: 'f3', title: '10–20 días', sub: '10 d. · 15 d. · 20 d.', playSub: '10 a 20 días', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0', rule: '10 d. feria invierno, Autos, Sentencia monitoria definitiva, Aud. Final sin fecha previa, Conversión quiebra · 15 d. Desalojo · 20 d. Civil contestación/Inicial e Inf. Individual.' },
    { id: 'f4', title: '25–30 días', sub: '25 d. · 15–30 d. · 30 d.', playSub: '25–30 d. (y rango 15–30)', accent: '#0b7274', tint: '#eaf6f6', border: '#9fd4d4', rule: '25 d. Consumidor conformidades · 15–30 d. Pequeñas Causas audiencia · 30 d. Sentencia Civil conocimiento, Prueba Apremio y obs. CDF Quiebra.' },
    { id: 'f5', title: '90 d., Meses y Años', sub: '90–120 d. · 6 m. · 1 a. · 2 a.', playSub: 'Plazos largos', accent: '#7354a5', tint: '#f3effa', border: '#cfc0e8', rule: '90 d. Dolo · 90–120 d. Exclusividad · 6 meses cautelar Apremio y paralización Civil · 1 año Emergencia · 2 años Clausura→Conclusión Quiebra y Reg. Ad-Hoc.' }
  ];

  function buildPlazosVisual() {
    const host = document.getElementById('sub-plazos-visual');
    if (!host) return;
    let onlyTraps = false;

    let colsHtml = '<div class="plazos-grid">';
    PLAZO_FAMILIES.forEach(fam => {
      const list = PLAZO_ITEMS.filter(p => p.zone === fam.id);
      colsHtml += '<section class="fam-col" style="--f-accent:' + fam.accent + ';--f-tint:' + fam.tint + ';--f-border:' + fam.border + ';">';
      colsHtml += '  <header class="fam-head"><h3>' + esc(fam.title) + '</h3><p>' + esc(fam.sub) + '</p></header>';
      colsHtml += '  <div class="fam-list">';
      list.forEach(p => {
        colsHtml += '    <article class="pz-item' + (p.isTrap ? ' is-trap' : '') + '">';
        colsHtml += '      <div class="pz-top"><span class="pz-num">' + (p.isTrap ? '<span class="pz-fire" title="Plazo tramposo">🔥</span>' : '') + '<span class="k">' + esc(p.num) + '</span></span><span class="pz-fuero">' + esc(p.fuero) + '</span></div>';
        colsHtml += '      <div class="pz-desc">' + esc(p.text) + '</div>';
        colsHtml += '    </article>';
      });
      colsHtml += '  </div>';
      colsHtml += '</section>';
    });
    colsHtml += '</div>';

    // Montaje ÚNICO no destructivo: filtrar NO borra .k.revealed ni cierra <details>
    host.innerHTML = [
      '<div class="mnemo-strip" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">',
      '  <div style="flex:1;min-width:260px;"><strong>Brújula de Plazos M2:</strong> Pensá por <strong>5 familias</strong> en vez de memorizar números sueltos. Siglas: <abbr title="Código Procesal Civil, Comercial y Tributario (Ley 9001)">CPCCyT</abbr> · <abbr title="Ley de Concursos y Quiebras (Ley 24.522)">LCQ</abbr> · <abbr title="Código Procesal Laboral">CPL</abbr>.</div>',
      '  <button type="button" class="pill pill-fire" id="pzVisTrapBtn" aria-pressed="false">🔥 Filtrar solo tramposos</button>',
      '</div>',
      '<div class="quick-dots">',
      '  <span class="qdot-item">Horas y Ferias ' + infoDot('horas_ferias', 'Horas hábiles y Ferias') + '</span>',
      '  <span class="qdot-item">Escalera art. 86 ' + infoDot('escalera_art86', 'Escalera art. 86') + '</span>',
      '  <span class="qdot-item">Audiencias 5 vs. 10 d. ' + infoDot('audiencia_final_10', 'Audiencias 5 vs 10 días') + '</span>',
      '  <span class="qdot-item">Las 2 «A» de Apremio ' + infoDot('apremio_dos_a', 'Las 2 A de Apremio') + '</span>',
      '  <span class="qdot-item">Quiebra: Clausura→Conclusión ' + infoDot('clausura_conclusion', 'Quiebra Clausura a Conclusión') + '</span>',
      '</div>',
      colsHtml,
      '<details class="m1-acc"><summary><span>📌 Ver Gemelos Tramposos de Plazos + Nota de Minutos y Ferias (M2 págs. 6–113)</span><span class="acc-right"><span class="acc-pill">Resumen anti-errores</span><span class="acc-chev">▼</span></span></summary><div class="acc-body"><ul><li><strong>Contestación de demanda:</strong> Laboral = <strong>8 días hábiles</strong> · Civil Conocimiento = <strong>20 días</strong> · Monitorios comunes = <strong>5 días</strong> · Monitorio Desalojo = <strong>15 días</strong>.</li><li><strong>Sentencias:</strong> Monitorio inicial = <strong>5 días</strong> · Monitorio definitiva (y Apremio) = <strong>10 días</strong> · Civil Conocimiento = <strong>30 días</strong> · Pequeñas Causas y Contravencional = <strong>en el mismo acto</strong>.</li><li><strong>Audiencias y alegatos:</strong> Anticipación general = mín. <strong>5 días</strong> · Audiencia Final sin fecha previa = mín. <strong>10 días</strong> · Alegatos orales en Audiencia Final = <strong>20 minutos</strong> por parte (art. 201 inc. II ap. f, pág. 10).</li><li><strong>Concursos vs. Quiebra:</strong> Informe General = <strong>10 d.</strong> en Preventivo vs. <strong>20 d.</strong> en Quiebra · Obs. Informe General = <strong>10 d.</strong> vs. Obs. Fecha Cesación de Pagos (CDF) = <strong>30 d.</strong> · Reposición/Incompetencia = <strong>5 d.</strong> vs. Conversión = <strong>10 d.</strong> · Consumidor conformidades = <strong>25 d.</strong> · Quiebra Clausura → Conclusión = <strong>2 años</strong>.</li><li><strong>Nota de veracidad:</strong> En M2 oficial NO se consignan plazos en días para Familia, Penal ni Penal Juvenil, ni un plazo de «4 meses» para liquidación en Quiebra.</li></ul></div></details>'
    ].join('');

    const btn = host.querySelector('#pzVisTrapBtn');
    btn.addEventListener('click', () => {
      onlyTraps = !onlyTraps;
      btn.classList.toggle('active', onlyTraps);
      btn.setAttribute('aria-pressed', onlyTraps ? 'true' : 'false');
      btn.textContent = onlyTraps ? '🔥 Mostrando SOLO tramposos' : '🔥 Filtrar solo tramposos';
      host.querySelectorAll('.pz-item:not(.is-trap)').forEach(el => el.classList.toggle('hide', onlyTraps));
      refreshMemory();
    });
    refreshMemory();
  }

  // Normalizador flexible para Escritura Libre (acepta guiones –/—/-, espacios, «días hábiles», «mínimo», etc.)
  function normAnswer(s) {
    let out = String(s || '')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[.,;()]/g, ' ')
      .replace(/[–—]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
    // Prefijos suaves opcionales
    out = out.replace(/^(?:de |entre |hasta |minimo |min |maximo |max |no menor a |no menor de |dentro de las |dentro de )+/, '');
    // Sufijos suaves opcionales ("mínimo", "hábiles")
    out = out.replace(/\s+(?:minimo|min|maximo|max)$/, '');
    out = out.replace(/\s+habiles\b/, '');
    // Rangos ("15 a 30" o "15 - 30" -> "15-30")
    out = out.replace(/(\d+)\s*(?:-|a)\s*(\d+)/g, '$1-$2');
    // Normalizar espacio entre número y unidad corta ("15 d" -> "15d", "24 h" -> "24h", "24 hrs" -> "24 hs")
    out = out.replace(/(\d+)\s+hrs?\b/g, '$1 hs');
    out = out.replace(/(\d+)hrs?\b/g, '$1 hs');
    out = out.replace(/(\d+)\s+hs\b/g, '$1 hs');
    out = out.replace(/(\d+)hs\b/g, '$1 hs');
    out = out.replace(/(\d+)\s+h\b/g, '$1h');
    out = out.replace(/(\d+)\s+d\b/g, '$1d');
    out = out.replace(/(\d+)\s+m\b/g, '$1m');
    out = out.replace(/(\d+)\s+a\b/g, '$1a');
    out = out.replace(/\s+/g, ' ').trim();
    return out;
  }

  let focusFreeInputFn = null;

  function buildFreePlazosGame() {
    const host = document.getElementById('sub-plazos-free');
    if (!host) return;

    let onlyTraps = true;
    let queue = [];
    let pos = 0;
    let ok = 0;
    let missed = [];
    let state = 'ask';
    let showHintBox = false;
    let draft = '';
    let lastUser = '';

    function startRound(customList) {
      const base = Array.isArray(customList) && customList.length > 0
        ? customList
        : PLAZO_ITEMS.filter(p => !onlyTraps || p.isTrap);
      queue = shuffle(base);
      pos = 0;
      ok = 0;
      missed = [];
      state = 'ask';
      showHintBox = false;
      draft = '';
      lastUser = '';
      render();
    }

    function checkInput(val) {
      const it = queue[pos];
      if (!it || state !== 'ask') return;
      lastUser = val.trim();
      draft = '';
      const n = normAnswer(val);
      const okSet = it.accept.map(normAnswer);
      if (okSet.includes(n)) {
        ok++;
        state = 'ok';
      } else {
        missed.push(it);
        state = 'err';
      }
      render();
    }

    function giveUp() {
      const it = queue[pos];
      if (!it || state !== 'ask') return;
      lastUser = '(revelado)';
      draft = '';
      missed.push(it);
      state = 'err';
      render();
    }

    function nextCard() {
      pos++;
      state = 'ask';
      showHintBox = false;
      draft = '';
      lastUser = '';
      render();
    }

    function render() {
      const trapCount = PLAZO_ITEMS.filter(p => p.isTrap).length;
      let html = '<div class="game-toolbar">';
      html += '  <div class="pills-row">';
      html += '    <span class="pills-label">Modo sin opciones:</span>';
      html += '    <button type="button" class="pill pill-fire' + (onlyTraps ? ' active' : '') + '" id="fpTrapBtn" aria-pressed="' + onlyTraps + '">🔥 Solo tramposos (' + trapCount + ')</button>';
      html += '    <button type="button" class="pill' + (!onlyTraps ? ' active' : '') + '" id="fpAllBtn" aria-pressed="' + (!onlyTraps) + '">📚 Todos los plazos (' + PLAZO_ITEMS.length + ')</button>';
      html += '  </div>';
      html += '  <button type="button" class="tool-btn" id="fpResetBtn">🔄 Mezclar ronda</button>';
      html += '</div>';

      if (pos >= queue.length) {
        const pct = queue.length ? Math.round((ok / queue.length) * 100) : 0;
        html += '<div class="free-card" style="text-align:center;">';
        html += '  <h3>🏆 Entrenamiento sin opciones completado</h3>';
        html += '  <p style="font-size:16px;font-weight:800;">Aciertos sin mirar: ' + ok + ' / ' + queue.length + ' (' + pct + '%)</p>';
        if (missed.length > 0) {
          html += '  <div class="win-review" style="text-align:left;margin:14px 0;"><strong>Para repasar (' + missed.length + '):</strong><br>' + missed.map(m => '• ' + esc(m.fuero) + ': ' + esc(m.text) + ' → <strong>' + esc(m.num) + '</strong>').join('<br>') + '</div>';
        }
        html += '  <div class="win-btns">';
        if (missed.length > 0) html += '<button type="button" class="tool-btn primary" id="fpRetryMissed">🎯 Rejugar solo las ' + missed.length + ' que fallé</button>';
        html += '    <button type="button" class="tool-btn' + (missed.length === 0 ? ' primary' : '') + '" id="fpRestartAll">🔄 Nueva ronda</button>';
        html += '  </div>';
        html += '</div>';
      } else {
        const it = queue[pos];
        html += '<div class="free-card">';
        html += '  <div class="deck-meta"><span class="badge-chip">' + esc(it.fuero) + (it.isTrap ? ' · 🔥 Tramposo' : '') + ' · ' + (pos + 1) + ' / ' + queue.length + '</span><span class="stat-pill">Aciertos: ' + ok + '</span></div>';
        html += '  <p class="free-q">' + esc(it.caseText) + '</p>';
        html += '  <p class="free-sub">Escribí el plazo exacto sin mirar opciones (ej.: <code>15 dias</code>, <code>8 dias habiles</code>, <code>20 min</code>, <code>24 hs</code>, <code>6 meses</code>, <code>2 años</code>, <code>15 a 30 dias</code>).</p>';
        html += '  <form class="free-form" id="fpForm">';
        html += '    <input class="free-input" id="fpInput" type="text" autocomplete="off" placeholder="Escribí el plazo aquí..." value="' + esc(state === 'ask' ? draft : lastUser) + '"' + (state !== 'ask' ? ' disabled' : '') + '>';
        if (state === 'ask') {
          html += '    <button type="submit" class="tool-btn primary">Comprobar (Enter)</button>';
          html += '    <button type="button" class="tool-btn" id="fpHintBtn">💡 Pista</button>';
          html += '    <button type="button" class="tool-btn" id="fpRevealBtn">👁️ Ver respuesta</button>';
        } else {
          html += '    <button type="button" class="tool-btn primary" id="fpNextBtn">' + (pos + 1 < queue.length ? 'Siguiente (Enter) →' : 'Ver resumen (Enter)') + '</button>';
        }
        html += '  </form>';
        html += '  <div class="game-feedback state-warn' + (showHintBox && state === 'ask' ? '' : ' hide') + '" id="fpHintBox" style="margin-top:12px;">💡 Pista lógica: ' + esc(it.hint) + '</div>';
        if (state === 'ok') {
          html += '  <div class="game-feedback state-ok" role="status" aria-live="polite" style="margin-top:12px;">✅ ¡Exacto! <strong>' + esc(it.num) + '</strong> — ' + esc(it.why) + '</div>';
        } else if (state === 'err') {
          html += '  <div class="game-feedback state-err" role="status" aria-live="polite" style="margin-top:12px;">❌ La respuesta oficial es <strong>' + esc(it.num) + '</strong> (' + esc(it.tag) + '). ' + esc(it.why) + '</div>';
        }
        html += '</div>';
      }

      host.innerHTML = html;

      host.querySelector('#fpTrapBtn').addEventListener('click', () => { onlyTraps = true; startRound(); syncLabUrl({ push: false }); });
      host.querySelector('#fpAllBtn').addEventListener('click', () => { onlyTraps = false; startRound(); syncLabUrl({ push: false }); });
      host.querySelector('#fpResetBtn').addEventListener('click', () => startRound());

      const form = host.querySelector('#fpForm');
      const inp = host.querySelector('#fpInput');
      if (form && inp && state === 'ask') {
        inp.addEventListener('input', () => { draft = inp.value; });
        form.addEventListener('submit', e => {
          e.preventDefault();
          if (inp.value.trim()) checkInput(inp.value);
        });
        setTimeout(() => { if (host.offsetParent !== null) inp.focus(); }, 20);
      }
      const hb = host.querySelector('#fpHintBtn');
      if (hb) hb.addEventListener('click', () => {
        showHintBox = true;
        const box = host.querySelector('#fpHintBox');
        if (box) box.classList.remove('hide');
        if (inp) inp.focus();
      });
      const rb = host.querySelector('#fpRevealBtn');
      if (rb) rb.addEventListener('click', giveUp);
      const nb = host.querySelector('#fpNextBtn');
      if (nb) {
        nb.addEventListener('click', nextCard);
        setTimeout(() => { if (host.offsetParent !== null) nb.focus(); }, 20);
      }
      const rm = host.querySelector('#fpRetryMissed');
      if (rm) rm.addEventListener('click', () => startRound(missed.slice()));
      const ra = host.querySelector('#fpRestartAll');
      if (ra) ra.addEventListener('click', () => startRound());
    }

    focusFreeInputFn = () => {
      const inp = host.querySelector('#fpInput');
      if (inp && !inp.disabled) setTimeout(() => inp.focus(), 20);
    };

    interactiveRegistry.push({
      isVisible: () => host.offsetParent !== null && pos < queue.length,
      onKey: (e) => {
        if (state !== 'ask' && e.key === 'Enter') {
          if (e.target && e.target.closest('button, a, summary, [role="button"], [role="tab"]')) return false;
          e.preventDefault();
          nextCard();
          return true;
        }
        return false;
      }
    });

    subControllers['plazos-free'] = {
      getParams() {
        return { trampas: onlyTraps ? null : '0' };
      },
      applyParams(p) {
        const nextTraps = p.get('trampas') !== '0';
        if (nextTraps !== onlyTraps) {
          onlyTraps = nextTraps;
          startRound();
        }
      }
    };

    startRound();
  }

  // ==================== 5. PESTAÑA 2: SISTEMAS INFORMÁTICOS Y DESTINO DE CASOS (M2) ====================
  const SYS_NODES = {
    iurix_adf: {
      badge: 'Acordada 30.171 · UNITECH · M2 págs. 34–35 y 77',
      title: 'Iurix ADF (Civil, Paz Letrado y Laboral)',
      fill: '#edf3fc',
      body: 'Aplicación web desarrollada por la empresa UNITECH. Es el sistema central de expediente electrónico en Civil y Comercial, Justicia de Paz Letrada y Fuero Laboral: gestión integral del expediente, incorporación y organización de escritos/actuaciones, recepción electrónica y firma digital.',
      trap: 'Ojo: Familia NO usa Iurix ADF (usa Iurix Flex) y Penal NO usa Iurix (usa LeD).'
    },
    iurix_flex: {
      badge: 'Acordada 30.171 · M2 págs. 69–70',
      title: 'Iurix Flex (ÚNICO fuero: Familia)',
      fill: '#eaf6f6',
      body: 'Sistema central sobre el cual se crean y tramitan íntegramente los expedientes electrónicos del Fuero de Familia (demandas, actuaciones del juzgado y remisiones entre organismos actores como Equipos Técnicos Interdisciplinarios — ETI).',
      trap: 'Familia es el ÚNICO fuero del Poder Judicial de Mendoza que trabaja sobre Iurix Flex.'
    },
    led_penal: {
      badge: 'Res. Impl. 55/2020 · Ac. 30.171 · M2 págs. 99–101',
      title: 'LeD — Legajo Digital (Fuero Penal Adultos) + OGAP',
      fill: '#f3effa',
      body: 'Desarrollado íntegramente por el Poder Judicial de Mendoza para el Fuero Penal Colegiado. Gestiona legajos digitales, documentos, visualización de audiencias videograbadas, interoperabilidad con Agenda Electrónica y MeeD, trazabilidad y asignación de tareas en las OGAP (Oficinas de Gestión Administrativa Penal, Ley 9040, a cargo de un Administrador).',
      trap: 'LeD significa «Legajo Digital», NO «Lista de Expedientes Digitales». Y OGAP es un órgano administrativo (Ley 9040), no un software.'
    },
    led_juv: {
      badge: 'Acordada 31.782 (2024–2025) · M2 págs. 107–108',
      title: 'LeD Penal Juvenil (SIEMPRE PRIVADO)',
      fill: '#fdf0f2',
      body: 'Legajo Digital Penal Juvenil, desarrollado por el PJM con las mismas capacidades centrales que el LeD de adultos (gestión integral, registros audiovisuales, Agenda Electrónica, MeeD, búsqueda provincial y firma digital).',
      trap: 'DIFERENCIA DE EXAMEN: a diferencia del LeD de adultos, el LeD Penal Juvenil es SIEMPRE PRIVADO por la normativa especial de protección de adolescentes.'
    },
    entradas: {
      badge: 'M2 págs. 5, 15, 34–35, 70, 74, 77, 83–84 y 100',
      title: 'Entradas y Notificaciones: MEV · MECLA · MeeD · Portal · Lista · SINEJ',
      fill: '#fff8e6',
      body: '• M.E.V. (Mesa de Entradas Virtual en Materia Civil): ingreso de demandas civiles.\n• MECLA (Mesa de Entradas Central Laboral): 1 por circunscripción; sortea demandas (en 4ª NO sortea) y ante su secretario el trabajador otorga gratuitamente poder apud acta (autorización sin escribano) a su abogado.\n• MeeD (Mesa de Entradas de Escritos Digitales): escritos digitales en Civil/Paz, Penal y Penal Juvenil.\n• Portal de Gestión de Causas Judiciales: plataforma pública web para abogados en Civil/Paz, Familia y Laboral.\n• SINEJ: aplicación PJM transversal a TODOS los fueros para notificaciones y cédulas electrónicas (y oficios electrónicos en Laboral).\n• Lista Diaria de Expedientes Salidos de Despacho: art. 66 CPCCyT (pública salvo contravencional y precautorias hasta su traba).',
      trap: 'SINEJ se usa en TODOS los fueros; MECLA es solo Laboral (poder apud acta gratuito); M.E.V. es solo demandas civiles.'
    },
    especiales: {
      badge: 'Ac. 32.299 · Ac. 32.182 · Ac. 31.732 · M2 págs. 11–20, 35, 69, 77–78 y 108',
      title: 'Especiales: BLSG/SINTyS · Teams/Kenos · Bus Federal · Agenda · BNA Net · ReDAM',
      fill: '#ebf7f1',
      body: '• BLSG / SINTyS (art. 96 Ley 9001, Ac. 32.299): Beneficio de Litigar sin Gastos en red interna PJM (5 filtros: >8 SMVM, ≥2 inmuebles, ≥3 autos <7 años, aeronaves, embarcaciones).\n• Teams / Kenos (Ac. 32.182): videograbación de audiencias (consulta reservada a operadores autorizados).\n• Bus Federal de Justicia (Ac. 31.732): comunicaciones entre provincias en 1 solo PDF con firma digital vía Oficina Derivadora (acceso con usuario Zimbra).\n• Agenda Electrónica de Audiencias: fecha, horario, modalidad y vínculo audiovisual en Familia, Penal y Penal Juvenil.\n• BNA Net (citado en Laboral): consulta y transferencias de fondos judiciales en Banco Nación.\n• ReDAM: Registro de Deudores Alimentarios de Mendoza (público en la web del PJM).',
      trap: 'BLSG/SINTyS solo funciona conectado a la Red interna del PJM; el Bus Federal usa la cuenta institucional Zimbra.'
    }
  };

  function buildSistemasVisual() {
    const host = document.getElementById('sub-sistemas-visual');
    if (!host) return;
    let sel = 'iurix_adf';

    // Geometría 960x328: 4 cajas superiores iguales de 218px (x=16, 252, 488, 724) + 2 inferiores de 454px
    const svg = [
      '<svg viewBox="0 0 960 328" style="min-width:740px;" aria-label="Ecosistema Digital del Poder Judicial de Mendoza">',
      '  <text x="480" y="22" text-anchor="middle" font-size="12.5" font-weight="800" fill="#536c7d">SISTEMAS CENTRALES DE EXPEDIENTE ELECTRÓNICO POR FUERO (Ac. 30.171)</text>',

      '  <g class="svg-click" data-sys="iurix_adf" role="button" tabindex="0" aria-label="Iurix ADF: Civil, Paz y Laboral" aria-pressed="false">',
      '    <rect class="svg-box" x="16" y="36" width="218" height="122" rx="11" fill="#fff" stroke="#285dab" stroke-width="2.2"/>',
      '    ' + topRoundedPath(16, 36, 218, 28, 11, '#285dab'),
      '    <text x="125" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">IURIX ADF</text>',
      '    <text x="125" y="82" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c354a">Civil · Paz · Laboral</text>',
      '    <text x="125" y="102" text-anchor="middle" font-size="10.5" fill="#536c7d">Web · Empresa UNITECH</text>',
      '    <text x="125" y="120" text-anchor="middle" font-size="10.5" fill="#536c7d">Escritos + Firma digital</text>',
      '    <text x="125" y="142" text-anchor="middle" font-size="10.5" font-weight="800" fill="#285dab">Ac. 30.171 · M2 págs. 34, 77</text>',
      '  </g>',

      '  <g class="svg-click" data-sys="iurix_flex" role="button" tabindex="0" aria-label="Iurix Flex: Solo Fuero de Familia" aria-pressed="false">',
      '    <rect class="svg-box" x="252" y="36" width="218" height="122" rx="11" fill="#fff" stroke="#0b7274" stroke-width="2.2"/>',
      '    ' + topRoundedPath(252, 36, 218, 28, 11, '#0b7274'),
      '    <text x="361" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">IURIX FLEX</text>',
      '    <text x="361" y="82" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c354a">SOLO Fuero de Familia</text>',
      '    <text x="361" y="102" text-anchor="middle" font-size="10.5" fill="#536c7d">Expediente 100% digital</text>',
      '    <text x="361" y="120" text-anchor="middle" font-size="10.5" fill="#536c7d">Remisiones entre organismos</text>',
      '    <text x="361" y="142" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0b7274">Ac. 30.171 · M2 págs. 69–70</text>',
      '  </g>',

      '  <g class="svg-click" data-sys="led_penal" role="button" tabindex="0" aria-label="LeD Legajo Digital Penal Adultos" aria-pressed="false">',
      '    <rect class="svg-box" x="488" y="36" width="218" height="122" rx="11" fill="#fff" stroke="#7354a5" stroke-width="2.2"/>',
      '    ' + topRoundedPath(488, 36, 218, 28, 11, '#7354a5'),
      '    <text x="597" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">LeD (LEGAJO DIGITAL)</text>',
      '    <text x="597" y="82" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c354a">Penal Adultos + OGAP</text>',
      '    <text x="597" y="102" text-anchor="middle" font-size="10.5" fill="#536c7d">Desarrollo propio del PJM</text>',
      '    <text x="597" y="120" text-anchor="middle" font-size="10.5" fill="#536c7d">Videos + Agenda + Tareas OGAP</text>',
      '    <text x="597" y="142" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7354a5">Res. 55/2020 · M2 pág. 99</text>',
      '  </g>',

      '  <g class="svg-click" data-sys="led_juv" role="button" tabindex="0" aria-label="LeD Penal Juvenil siempre privado" aria-pressed="false">',
      '    <rect class="svg-box" x="724" y="36" width="218" height="122" rx="11" fill="#fff" stroke="#a63749" stroke-width="2.2"/>',
      '    ' + topRoundedPath(724, 36, 218, 28, 11, '#a63749'),
      '    <text x="833" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">LeD PENAL JUVENIL</text>',
      '    <text x="833" y="82" text-anchor="middle" font-size="11.5" font-weight="800" fill="#a63749">SIEMPRE PRIVADO</text>',
      '    <text x="833" y="102" text-anchor="middle" font-size="10.5" fill="#536c7d">Desarrollo propio del PJM</text>',
      '    <text x="833" y="120" text-anchor="middle" font-size="10.5" fill="#536c7d">Agenda + MeeD + Audiencias</text>',
      '    <text x="833" y="142" text-anchor="middle" font-size="10.5" font-weight="800" fill="#a63749">Ac. 31.782 · M2 págs. 107–108</text>',
      '  </g>',

      '  <text x="480" y="182" text-anchor="middle" font-size="12.5" font-weight="800" fill="#536c7d">CAPA TRANSVERSAL: ENTRADAS, NOTIFICACIONES Y HERRAMIENTAS ESPECIALES</text>',

      '  <g class="svg-click" data-sys="entradas" role="button" tabindex="0" aria-label="Entradas y Notificaciones: MEV, MECLA, MeeD, Portal, Lista y SINEJ" aria-pressed="false">',
      '    <rect class="svg-box" x="16" y="196" width="454" height="118" rx="11" fill="#fff" stroke="#9a6e14" stroke-width="2.2"/>',
      '    ' + topRoundedPath(16, 196, 454, 28, 11, '#9a6e14'),
      '    <text x="243" y="214" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">ENTRADAS, PORTALES Y NOTIFICACIONES</text>',
      '    <text x="243" y="242" text-anchor="middle" font-size="11" font-weight="800" fill="#1c354a">M.E.V. (Civil) · MECLA (Laboral) · MeeD (Escritos)</text>',
      '    <text x="243" y="264" text-anchor="middle" font-size="10.5" fill="#355066">Portal de Gestión (Abogados) · Lista Diaria (art. 66 CPCCyT)</text>',
      '    <text x="243" y="286" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9a6e14">SINEJ (Cédulas y oficios en TODOS los fueros)</text>',
      '  </g>',

      '  <g class="svg-click" data-sys="especiales" role="button" tabindex="0" aria-label="Herramientas Especiales: BLSG/SINTyS, Teams/Kenos, Bus Federal, Agenda, BNA Net y ReDAM" aria-pressed="false">',
      '    <rect class="svg-box" x="488" y="196" width="454" height="118" rx="11" fill="#fff" stroke="#226a4a" stroke-width="2.2"/>',
      '    ' + topRoundedPath(488, 196, 454, 28, 11, '#226a4a'),
      '    <text x="715" y="214" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">HERRAMIENTAS ESPECIALES Y REGISTROS</text>',
      '    <text x="715" y="242" text-anchor="middle" font-size="11" font-weight="800" fill="#1c354a">BLSG / SINTyS (Red PJM · 5 filtros · Ac. 32.299)</text>',
      '    <text x="715" y="264" text-anchor="middle" font-size="10.5" fill="#355066">Teams/Kenos (Ac. 32.182) · Bus Federal (Ac. 31.732 · Zimbra)</text>',
      '    <text x="715" y="286" text-anchor="middle" font-size="10.5" font-weight="800" fill="#226a4a">Agenda Electrónica · BNA Net (Laboral) · ReDAM (público)</text>',
      '  </g>',
      '</svg>'
    ].join('');

    host.innerHTML = [
      '<div class="mnemo-strip"><strong>Brújula Digital M2:</strong> Cada fuero tiene su sistema central — <strong>Civil/Paz/Laboral</strong> = <span class="k">Iurix ADF</span> · <strong>Familia</strong> = <span class="k">Iurix Flex</span> · <strong>Penal</strong> = <span class="k">LeD</span> (Legajo Digital) ' + infoDot('led_sigla', 'Qué significa LeD') + ' · <strong>Penal Juvenil</strong> = <span class="k">LeD privado</span>.</div>',
      '<div class="card"><div class="card-head"><h2>Ecosistema Digital del Poder Judicial de Mendoza</h2><div class="quick-dots"><span class="qdot-item">BLSG/SINTyS ' + infoDot('blsg_sintys', 'BLSG y SINTyS') + '</span><span class="qdot-item">Bus Federal ' + infoDot('bus_federal', 'Bus Federal') + '</span></div></div><div class="canvas-shell">' + svg + '</div></div>',
      '<aside class="inspector-panel" id="sysInspector" aria-live="polite"></aside>',
      '<div class="grid-3">',
      '  <article class="card"><div class="card-head"><h3>Topes JUS y Paz vs. Civil ' + infoDot('jus_computo', 'Cómputo de JUS') + '</h3><span class="badge-chip">M2 págs. 24–34</span></div><ul class="clean-list"><li><strong>Pequeñas Causas (art. 218):</strong> consumo individual <span class="k">≤ 3 JUS</span> (gratuito) + conflictos vecinales (sin derechos reales ni delitos).</li><li><strong>Corte general:</strong> <span class="k">≤ 20 JUS</span> = Paz Letrada · <span class="k">&gt; 20 JUS</span> = Civil y Comercial (capital nominal <span class="k">sin intereses ni accesorios</span>).</li><li><strong>Desalojos:</strong> siempre Paz Letrada <span class="k">SIN tope de monto</span>.</li><li><strong>Pagaré de consumo (art. 245):</strong> juez exige contrato causal (<span class="k">título complejo</span>); si demanda proveedor, solo en domicilio real del consumidor.</li></ul></article>',
      '  <article class="card"><div class="card-head"><h3>Contravencional, Laboral y Concursos</h3><span class="badge-chip teal">M2 págs. 39, 62 y 77</span></div><ul class="clean-list"><li><strong>Contravencional (Ley 9099):</strong> Juzgado de Paz · <span class="k">sin patrocinio obligatorio</span> ni defensa gratuita estatal · excluido de Lista Pública.</li><li><strong>Servicio doméstico (Ley 26.844):</strong> <abbr title="Oficina de Conciliación Laboral">OCL</abbr> → <span class="k">Subsecretaría de Trabajo</span> (Cámara Laboral solo en <span class="k">apelación</span>).</li><li><strong>Empleo público:</strong> directo a <span class="k">SCJM</span> (no existe fuero contencioso administrativo).</li><li><strong>Concursos y Quiebras (pág. 62):</strong> 1ª y 4ª = 3 Juzg. Concursales · 2ª = <span class="k"><abbr title="Tribunal de Gestión Asociada">TGA</abbr> N° 1 (San Rafael) + 3° Civil Alvear</span> · 3ª = <span class="k">4° Civil</span>.</li></ul></article>',
      '  <article class="card"><div class="card-head"><h3>Penal Adulto y Penal Juvenil ' + infoDot('upana_cose', 'UPANA vs Ex COSE') + '</h3><span class="badge-chip red">M2 págs. 94–105</span></div><ul class="clean-list"><li><strong>Penal Adulto:</strong> 7 <abbr title="Juzgados Penales Colegiados">JPC</abbr> (garantías en <abbr title="Investigación Penal Preparatoria">IPP</abbr>) · 4 <abbr title="Tribunales Penales Colegiados">TPC</abbr> (juicio técnico; <span class="k">4ª Circ. va a 1ª</span>) · <span class="k">Jurados (Ley 9106)</span>: 6 delitos consumados, 12+4, unanimidad, 2° estancamiento = absolución.</li><li><strong>Penal Juvenil (Ley 27.801 / 9735):</strong> <span class="k">14 a 18 años</span> (hasta 0 hs del cumpleaños 18); 7 Juzgados + 2 Tribunales (Mendoza = 1ª+3ª; San Rafael = 2ª+4ª).</li><li><strong>UPANA (detención temporaria):</strong> <span class="k">Ministerio de Seguridad</span> (no hay en 4ª).</li><li><strong>Ex COSE y Medidas Alternativas:</strong> <span class="k">Min. de Educación, Cultura, Infancias y <abbr title="Dirección General de Escuelas">DGE</abbr></span>.</li></ul></article>',
      '</div>',
      '<details class="m1-acc"><summary><span>📌 Profundizar: Comisiones Médicas SRT, Apelación de Paz, Familia residual y 6 Delitos de Jurados</span><span class="acc-right"><span class="acc-pill">M2 págs. 21, 26, 76 y 95–99</span><span class="acc-chev">▼</span></span></summary><div class="acc-body"><ul><li><strong>Accidentes/enfermedades laborales (Ley 9017, pág. 76):</strong> instancia previa ante Comisión Médica de la Superintendencia de Riesgos del Trabajo (SRT) — <strong>CM N° 4</strong> (Ciudad de Mendoza) y <strong>CM N° 27</strong> (San Rafael); delegaciones en San Martín y Tunuyán. Excepción: sin Aseguradora de Riesgos del Trabajo (ART) o trabajo no registrado → directo al empleador.</li><li><strong>Competencia residual de Paz en Familia (art. 15 CPFyVF, pág. 26):</strong> donde no haya Juzgado de Familia, Paz Letrada interviene en divorcio/unión convivencial sin bienes y violencia familiar.</li><li><strong>Apelación de Juzgados de Paz (págs. 21–22):</strong> 1ª, 3ª y 4ª Circ. apelan ante Cámara Civil de la 1ª Circ.; 2ª Circ. ante sus 2 Cámaras de la 2ª Circ.</li><li><strong>6 Delitos consumados de Juicio por Jurados (Ley 9106, págs. 95–96):</strong> arts. <strong>79</strong> (homicidio simple), <strong>79 + 41 bis</strong> (arma de fuego), <strong>80</strong> (homicidios calificados), <strong>124</strong> (abuso sexual seguido de muerte), <strong>165</strong> (robo seguido de muerte) y <strong>166 inc. 1</strong> (robo con lesiones graves). Selección: 18 a 75 años, sorteo de al menos 48 (o 96), audiencia de selección (<em>Voir Dire</em>) con <strong>4 recusaciones sin causa</strong>, <strong>12 titulares + 4 suplentes</strong>; ni juez ni jurado hacen preguntas; sin perpetua → Audiencia de Cesura SIN jurado.</li></ul></div></details>'
    ].join('');

    const insEl = host.querySelector('#sysInspector');
    function updateSys(pulse) {
      const N = SYS_NODES[sel];
      host.querySelectorAll('[data-sys]').forEach(g => {
        const key = g.dataset.sys;
        const isSel = key === sel;
        g.classList.toggle('selected', isSel);
        g.setAttribute('aria-pressed', isSel ? 'true' : 'false');
        g.querySelector('.svg-box').setAttribute('fill', isSel ? SYS_NODES[key].fill : '#ffffff');
      });
      insEl.innerHTML =
        '<span class="badge-chip">' + esc(N.badge) + '</span>' +
        '<h3>' + esc(N.title) + '</h3>' +
        '<p style="white-space:pre-line;">' + esc(N.body) + '</p>' +
        '<div class="ins-trap"><b>⚡ Clave de examen</b>' + esc(N.trap) + '</div>';
      if (pulse) pulseInspector(insEl);
    }

    host.querySelectorAll('[data-sys]').forEach(el => {
      const go = () => { sel = el.dataset.sys; updateSys(true); };
      el.addEventListener('click', go);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });

    updateSys(false);
    refreshMemory();
  }

  // ==================== 6. PESTAÑA 3: DERECHOS HUMANOS Y ACCESO A JUSTICIA (M3) ====================
  const M3_NODES = {
    ob_res: {
      badge: 'Obligación 1 · M3 págs. 10–11',
      title: 'Obligación de Respeto (Negativa / Abstención)',
      fill: '#edf3fc',
      body: 'Es una obligación de carácter NEGATIVO: el Estado debe abstenerse de violar derechos o impedir su ejercicio y cesar prácticas violatorias. Compromete responsabilidad internacional por actos de cualquier agente público (incluso si excede su competencia, sin importar su intención o aunque no esté individualizado) y por tolerancia o falta de debida diligencia ante particulares.',
      trap: 'No confundir con Protección: Respeto = «no dañar / abstenerse»; Protección = «actuar ante riesgo real e inmediato».'
    },
    ob_pro: {
      badge: 'Obligación 2 · M3 pág. 11',
      title: 'Obligación de Protección (Activa / Riesgo Real e Inmediato)',
      fill: '#eaf6f6',
      body: 'Conducta ACTIVA (especie de la obligación de garantía): adoptar medidas efectivas para evitar violaciones. Supuesto literal de M3 pág. 11: cuando las autoridades saben (o deberían saber) que una persona o grupo corre un RIESGO REAL E INMEDIATO de sufrir menoscabo en sus derechos y omiten las medidas necesarias para evitarlo.',
      trap: 'Palabra clave literal de examen: «riesgo real e inmediato».'
    },
    ob_sat: {
      badge: 'Obligación 3 · M3 págs. 11–12',
      title: 'Obligación de Satisfacción (Activa / Políticas Públicas DESCA)',
      fill: '#f3effa',
      body: 'Conducta ACTIVA con mayor desarrollo en Derechos Económicos, Sociales, Culturales y Ambientales (DESCA): implementar políticas públicas que remuevan obstáculos de histórica discriminación estructural (pobreza, carencia de trabajo, acceso a salud, educación, alimentación, expresión y productos básicos — cita de Abramovich y Courtis).',
      trap: 'Regla literal M3 pág. 12: «la falta de recursos no pueden ser interpretados como una justificación para la falta de acción».'
    },
    bar_est: {
      badge: 'Barrera 1 · M3 pág. 22',
      title: 'Barreras Estructurales Contextuales',
      fill: '#fff8e6',
      body: 'Limitaciones sociales, económicas y culturales producto de condiciones de desigualdad existentes en la sociedad que impiden el acceso igualitario a la justicia.',
      trap: 'Ejemplos literales M3 pág. 22: recursos económicos, información sobre derechos/medios jurídicos, tiempo de espera y tramitación, brecha digital, comunidades pequeñas.'
    },
    bar_act: {
      badge: 'Barrera 2 · M3 pág. 22',
      title: 'Barreras Actitudinales-Simbólicas',
      fill: '#fdf0f2',
      body: 'Falta de reciprocidad, acuerdo, comprensión y empatía en el vínculo intersubjetivo entre la persona usuaria y quien la recibe, generando un ambiente hostil y poco hospitalario.',
      trap: 'Ejemplos literales M3 pág. 22: descrédito, culpabilización, lenguaje poco claro o discriminatorio, escucha deficiente o sesgada.'
    },
    bar_ins: {
      badge: 'Barrera 3 · M3 pág. 22',
      title: 'Barreras Institucionales-Procedimentales',
      fill: '#e8eff5',
      body: 'Exceso de formalismo y burocratización, y otros obstáculos a nivel sistémico a lo largo del proceso judicial que dificultan la tramitación de las causas.',
      trap: 'Ejemplos literales M3 pág. 22: coordinación inter-intrainstitucional, espacios físicos de atención, capacitación del personal, violencia institucional o abuso de poder.'
    },
    bar_gen: {
      badge: 'Barrera +1 · M3 págs. 22–23',
      title: '+ Barreras de Género (Perspectiva Obligatoria)',
      fill: '#fbecf2',
      body: 'La violencia y discriminación estructural contra las mujeres provocan impactos diferenciados frente a los obstáculos económicos, geográficos y socioculturales (especialmente en mujeres en situación de pobreza).',
      trap: 'La perspectiva de género es OBLIGATORIA según el derecho internacional y exige análisis diferenciados (M3 pág. 23).'
    }
  };

  function buildDdhhVisual() {
    const host = document.getElementById('sub-ddhh-visual');
    if (!host) return;
    let sel = 'ob_res';

    const svg = [
      '<svg viewBox="0 0 920 320" style="min-width:740px;" aria-label="3 Obligaciones del Estado y Barreras 3 más 1 de Acceso a la Justicia">',
      '  <text x="460" y="22" text-anchor="middle" font-size="12.5" font-weight="800" fill="#536c7d">LAS 3 OBLIGACIONES CONVENCIONALES DEL ESTADO (M3 págs. 10–12)</text>',

      '  <g class="svg-click" data-m3="ob_res" role="button" tabindex="0" aria-label="Obligación de Respeto" aria-pressed="false">',
      '    <rect class="svg-box" x="16" y="34" width="284" height="110" rx="11" fill="#fff" stroke="#285dab" stroke-width="2.2"/>',
      '    ' + topRoundedPath(16, 34, 284, 28, 11, '#285dab'),
      '    <text x="158" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">1. RESPETO (NEGATIVA)</text>',
      '    <text x="158" y="80" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c354a">Abstención y contención</text>',
      '    <text x="158" y="100" text-anchor="middle" font-size="10.5" fill="#536c7d">No violar ni impedir derechos</text>',
      '    <text x="158" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#285dab">Actos estatales o tolerancia</text>',
      '  </g>',

      '  <g class="svg-click" data-m3="ob_pro" role="button" tabindex="0" aria-label="Obligación de Protección" aria-pressed="false">',
      '    <rect class="svg-box" x="318" y="34" width="284" height="110" rx="11" fill="#fff" stroke="#0b7274" stroke-width="2.2"/>',
      '    ' + topRoundedPath(318, 34, 284, 28, 11, '#0b7274'),
      '    <text x="460" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">2. PROTECCIÓN (ACTIVA)</text>',
      '    <text x="460" y="80" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c354a">Evitar riesgo real e inmediato</text>',
      '    <text x="460" y="100" text-anchor="middle" font-size="10.5" fill="#536c7d">Medidas efectivas de garantía</text>',
      '    <text x="460" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0b7274">Si sabe o debía saber del riesgo</text>',
      '  </g>',

      '  <g class="svg-click" data-m3="ob_sat" role="button" tabindex="0" aria-label="Obligación de Satisfacción" aria-pressed="false">',
      '    <rect class="svg-box" x="620" y="34" width="284" height="110" rx="11" fill="#fff" stroke="#7354a5" stroke-width="2.2"/>',
      '    ' + topRoundedPath(620, 34, 284, 28, 11, '#7354a5'),
      '    <text x="762" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">3. SATISFACCIÓN (ACTIVA)</text>',
      '    <text x="762" y="80" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c354a">Políticas públicas (DESCA)</text>',
      '    <text x="762" y="100" text-anchor="middle" font-size="10.5" fill="#536c7d">Salud, educación, alimentación</text>',
      '    <text x="762" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7354a5">Falta de recursos ≠ excusa</text>',
      '  </g>',

      '  <text x="460" y="172" text-anchor="middle" font-size="12.5" font-weight="800" fill="#536c7d">ACCESO A LA JUSTICIA: LAS 3 + 1 BARRERAS (M3 págs. 22–23)</text>',

      '  <g class="svg-click" data-m3="bar_est" role="button" tabindex="0" aria-label="Barreras Estructurales Contextuales" aria-pressed="false">',
      '    <rect class="svg-box" x="16" y="186" width="212" height="120" rx="11" fill="#fff" stroke="#9a6e14" stroke-width="2.2"/>',
      '    ' + topRoundedPath(16, 186, 212, 28, 11, '#9a6e14'),
      '    <text x="122" y="204" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">1. ESTRUCTURALES</text>',
      '    <text x="122" y="232" text-anchor="middle" font-size="11" font-weight="800" fill="#1c354a">Desigualdad social</text>',
      '    <text x="122" y="252" text-anchor="middle" font-size="10.5" fill="#536c7d">• Recursos económicos</text>',
      '    <text x="122" y="270" text-anchor="middle" font-size="10.5" fill="#536c7d">• Brecha digital / info</text>',
      '    <text x="122" y="288" text-anchor="middle" font-size="10.5" fill="#536c7d">• Tiempos · Com. pequeñas</text>',
      '  </g>',

      '  <g class="svg-click" data-m3="bar_act" role="button" tabindex="0" aria-label="Barreras Actitudinales-Simbólicas" aria-pressed="false">',
      '    <rect class="svg-box" x="242" y="186" width="212" height="120" rx="11" fill="#fff" stroke="#a63749" stroke-width="2.2"/>',
      '    ' + topRoundedPath(242, 186, 212, 28, 11, '#a63749'),
      '    <text x="348" y="204" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">2. ACTITUDINALES</text>',
      '    <text x="348" y="232" text-anchor="middle" font-size="11" font-weight="800" fill="#1c354a">Vínculo hostil / trato</text>',
      '    <text x="348" y="252" text-anchor="middle" font-size="10.5" fill="#536c7d">• Descrédito / culpa</text>',
      '    <text x="348" y="270" text-anchor="middle" font-size="10.5" fill="#536c7d">• Lenguaje poco claro</text>',
      '    <text x="348" y="288" text-anchor="middle" font-size="10.5" fill="#536c7d">• Escucha sesgada</text>',
      '  </g>',

      '  <g class="svg-click" data-m3="bar_ins" role="button" tabindex="0" aria-label="Barreras Institucionales-Procedimentales" aria-pressed="false">',
      '    <rect class="svg-box" x="468" y="186" width="212" height="120" rx="11" fill="#fff" stroke="#1c354a" stroke-width="2.2"/>',
      '    ' + topRoundedPath(468, 186, 212, 28, 11, '#1c354a'),
      '    <text x="574" y="204" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">3. INSTITUCIONALES</text>',
      '    <text x="574" y="232" text-anchor="middle" font-size="11" font-weight="800" fill="#1c354a">Burocracia y sistema</text>',
      '    <text x="574" y="252" text-anchor="middle" font-size="10.5" fill="#536c7d">• Exceso de formalismo</text>',
      '    <text x="574" y="270" text-anchor="middle" font-size="10.5" fill="#536c7d">• Espacios / Capacitación</text>',
      '    <text x="574" y="288" text-anchor="middle" font-size="10.5" fill="#536c7d">• Violencia institucional</text>',
      '  </g>',

      '  <g class="svg-click" data-m3="bar_gen" role="button" tabindex="0" aria-label="Barreras de Género" aria-pressed="false">',
      '    <rect class="svg-box" x="694" y="186" width="210" height="120" rx="11" fill="#fff" stroke="#af466c" stroke-width="2.2"/>',
      '    ' + topRoundedPath(694, 186, 210, 28, 11, '#af466c'),
      '    <text x="799" y="204" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">+ BARRERAS DE GÉNERO</text>',
      '    <text x="799" y="232" text-anchor="middle" font-size="11" font-weight="800" fill="#1c354a">Impacto diferenciado</text>',
      '    <text x="799" y="252" text-anchor="middle" font-size="10.5" fill="#536c7d">• Violencia estructural</text>',
      '    <text x="799" y="270" text-anchor="middle" font-size="10.5" fill="#536c7d">• Mujeres en pobreza</text>',
      '    <text x="799" y="288" text-anchor="middle" font-size="10.5" font-weight="800" fill="#af466c">Perspectiva obligatoria</text>',
      '  </g>',
      '</svg>'
    ].join('');

    host.innerHTML = [
      '<div class="mnemo-strip"><strong>Brújula M3 (23 págs.):</strong> Principio fundante = <span class="k">dignidad humana</span> · 3 Obligaciones = <span class="k">Respeto, Protección y Satisfacción</span> · Art. 75 inc. 22 (act. julio 2026) = <span class="k">10 viñetas originarias + 4 por ley</span> · Arts. 8 y 25 Convención Americana (CADH) = <span class="k">plazo razonable, juez imparcial y recurso efectivo</span>.</div>',
      '<div class="card"><div class="card-head"><h2>Obligaciones Estatales y Barreras 3+1 de Acceso a la Justicia</h2><div class="quick-dots"><span class="qdot-item">3 Obligaciones ' + infoDot('obligaciones_m3', '3 Obligaciones') + '</span><span class="qdot-item">Pro Personae ' + infoDot('pro_personae', 'Pro Personae') + '</span><span class="qdot-item">Convencionalidad ' + infoDot('control_convencionalidad', 'Control de Convencionalidad') + '</span></div></div><div class="canvas-shell">' + svg + '</div></div>',
      '<aside class="inspector-panel" id="m3Inspector" aria-live="polite"></aside>',
      '<div class="card"><div class="card-head"><h3>Los 4 Casos de Condena a Argentina por hechos en Mendoza (Corte IDH · M3 pág. 13)</h3><span class="badge-chip red">Preguntas fijas de examen</span></div><div class="case-chip-grid"><article class="case-card"><h4>1. Mendoza y otros</h4><p>Por condenar a <span class="k">pena perpetua a adolescentes</span> que cometieron delitos siendo menores de edad.</p></article><article class="case-card"><h4>2. Garrido y Baigorria</h4><p>Por la <span class="k">desaparición</span> de estas dos personas <span class="k">en Democracia</span>.</p></article><article class="case-card"><h4>3. Zambrano y Rodríguez</h4><p>Por su <span class="k">desaparición y posterior ejecución</span>.</p></article><article class="case-card"><h4>4. Gorigoitia</h4><p>Por violación del derecho al <span class="k">recurso judicial integral</span>.</p></article></div></div>',
      '<div class="grid-2">',
      '  <article class="card"><div class="card-head"><h3>Art. 75 inc. 22 CN (Act. julio 2026) ' + infoDot('jerarquia_75', 'Art. 75 inc. 22 CN') + '</h3><span class="badge-chip">M3 págs. 5 y 17</span></div><ul class="clean-list"><li><strong>10 viñetas originarias (1994):</strong> Declaración Americana (<abbr title="Declaración Americana de los Derechos y Deberes del Hombre">DADH</abbr>), Declaración Universal (<abbr title="Declaración Universal de Derechos Humanos">DUDH</abbr>), Convención Americana (CADH), Pactos de Derechos Económicos (<abbr title="Pacto Internacional de Derechos Económicos, Sociales y Culturales">PIDESC</abbr>) y Civiles/Políticos (<abbr title="Pacto Internacional de Derechos Civiles y Políticos">PIDCP</abbr> + Prot. Facultativo), Genocidio, Discr. Racial, <abbr title="Convención sobre la Eliminación de la Discriminación contra la Mujer">CEDAW</abbr>, Tortura y Derechos del Niño.</li><li><strong>4 incorporados por ley:</strong> Desaparición Forzada (<span class="k">Ley 24.820</span>), Imprescriptibilidad (<span class="k">Ley 25.778</span>), Discapacidad (<span class="k">Ley 27.044</span>) y <span class="k">Personas Mayores (Ley 27.700)</span>.</li><li><strong>SIN jerarquía constitucional (nota 5, pág. 17):</strong> <span class="k">Belém do Pará</span> (supralegal), Decl. Americana Pueblos Indígenas, <span class="k">Reglas Mandela</span> y <span class="k">Principios de Bangkok</span>.</li></ul></article>',
      '  <article class="card"><div class="card-head"><h3>Grupos en Situación de Vulnerabilidad ' + infoDot('vulnerabilidad_term', 'Situación de vulnerabilidad') + '</h3><span class="badge-chip teal">M3 págs. 16–18</span></div><p style="margin:0 0 8px;font-size:13.2px;">Se dice <strong>«en situación de vulnerabilidad»</strong> (dinámica/modificable) y NO «grupos vulnerables». Los 8 listados en pág. 17: <span class="k">niños, niñas y adolescentes, salud mental, migrantes, pueblos indígenas, personas mayores, mujeres, disidencias sexuales y privados de libertad</span> (+ Discapacidad por Ley 27.044).</p><p style="margin:0;font-size:13px;color:var(--ink-soft);"><strong>Igualdad sustantiva:</strong> acciones positivas <span class="k">temporales</span>; medidas «en apariencia neutrales» pueden violar igualdad si tienen efectos discriminatorios.</p></article>',
      '</div>',
      '<details class="m1-acc"><summary><span>📌 Profundizar: Principios, 5 Características, Enfoque de Derechos, ONU vs. OEA, Velásquez Rodríguez y Fallo Simón</span><span class="acc-right"><span class="acc-pill">M3 págs. 3–20</span><span class="acc-chev">▼</span></span></summary><div class="acc-body"><ul><li><strong>2 elementos diferenciadores de DD.HH. (pág. 3):</strong> (1) alcanzan a toda persona con independencia de su ciudadanía política; (2) protección internacional de carácter <strong>subsidiario</strong>. Mecanismos de garantía deben ser <strong>expeditos, rápidos, sencillos e idóneos</strong> (incluye recursos administrativos).</li><li><strong>Principios (págs. 5–8):</strong> Dignidad humana (fundante) · Efectividad (exigibilidad + operatividad) · Progresividad y no regresividad (rige para todo tipo de derechos) · Pro personae · Igualdad y no discriminación (acciones positivas temporales).</li><li><strong>5 Características (págs. 8–9):</strong> (1) Universales; (2) Indivisibles, interdependientes, integrales y complementarios (sin jerarquías entre sí); (3) Irrenunciables e imprescriptibles; (4) Inalienables e inviolables; (5) Progresivos y acumulativos (no son número cerrado).</li><li><strong>Enfoque de derechos (págs. 18–19):</strong> cambia la lógica de personas con necesidades asistidas por un Estado benefactor a <strong>titulares de derechos</strong> que pueden exigir rendición de cuentas.</li><li><strong>Sistemas y precedentes (págs. 12–14 y 20):</strong> ONU (1 oficina por tratado) vs. Organización de los Estados Americanos — OEA (dual: Comisión IDH + Corte IDH). <strong>Velásquez Rodríguez c. Honduras (1988):</strong> responsabilidad estatal por acción u omisión. <strong>Fallo Simón (Corte Suprema Nacional, 2005):</strong> ejemplo de Control de Convencionalidad (anuló Obediencia Debida y Punto Final).</li></ul></div></details>'
    ].join('');

    const insEl = host.querySelector('#m3Inspector');
    function updateM3(pulse) {
      const N = M3_NODES[sel];
      host.querySelectorAll('[data-m3]').forEach(g => {
        const key = g.dataset.m3;
        const isSel = key === sel;
        g.classList.toggle('selected', isSel);
        g.setAttribute('aria-pressed', isSel ? 'true' : 'false');
        g.querySelector('.svg-box').setAttribute('fill', isSel ? M3_NODES[key].fill : '#ffffff');
      });
      insEl.innerHTML =
        '<span class="badge-chip">' + esc(N.badge) + '</span>' +
        '<h3>' + esc(N.title) + '</h3>' +
        '<p>' + esc(N.body) + '</p>' +
        '<div class="ins-trap"><b>⚡ Clave de examen</b>' + esc(N.trap) + '</div>';
      if (pulse) pulseInspector(insEl);
    }

    host.querySelectorAll('[data-m3]').forEach(el => {
      const go = () => { sel = el.dataset.m3; updateM3(true); };
      el.addEventListener('click', go);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });

    updateM3(false);
    refreshMemory();
  }

  // ==================== 7. PESTAÑA 4: COMPETENCIAS, EMOCIONES Y ATENCIÓN (M5) ====================
  const M5_STAGES = {
    st1: {
      badge: 'Etapa 1 · Abraham Maslow · M5 pág. 27',
      title: '1. Incompetencia Inconsciente — «No sé que no sé.»',
      fill: '#fdf0f2',
      body: 'La persona no posee la habilidad y ni siquiera advierte que le falta. Ejemplo literal M5 pág. 27: un agente que no es consciente de que su tono de voz genera ansiedad en los ciudadanos, aunque siga los procedimientos correctamente.',
      trap: 'Clave para reconocerla: la persona NO percibe ningún problema ni carencia todavía.'
    },
    st2: {
      badge: 'Etapa 2 · Abraham Maslow · M5 pág. 27',
      title: '2. Incompetencia Consciente — «Ahora sé que no sé.»',
      fill: '#fff8e6',
      body: 'La persona toma conciencia de su carencia; es el PUNTO DE PARTIDA REAL del aprendizaje. Ejemplo literal M5 pág. 27: el agente recibe feedback y reconoce «Me doy cuenta de que necesito mejorar la manera en que comunico malas noticias».',
      trap: 'Ojo a la frase exacta con «Ahora»: «Ahora sé que no sé.» — es el verdadero punto de partida del aprendizaje.'
    },
    st3: {
      badge: 'Etapa 3 · Abraham Maslow · M5 pág. 27',
      title: '3. Competencia Consciente — «Sé que sé, pero me cuesta.»',
      fill: '#edf3fc',
      body: 'La habilidad YA puede ejecutarse, pero requiere esfuerzo y atención deliberada. Ejemplo literal M5 pág. 27: el agente practica escucha activa diciéndose «Tengo que recordar no interrumpir y reflejar sus emociones antes de informar».',
      trap: '¡La que más se confunde! YA sabe hacerlo, pero todavía exige concentración consciente y esfuerzo.'
    },
    st4: {
      badge: 'Etapa 4 · Abraham Maslow · M5 pág. 27',
      title: '4. Competencia Inconsciente — «No sé que sé.»',
      fill: '#ebf7f1',
      body: 'La habilidad se ha automatizado como hábito profesional natural. Ejemplo literal M5 pág. 27: la empatía, la comunicación clara y la gestión emocional fluyen de manera natural e instintiva en cada interacción.',
      trap: '¡Frase literal de examen! En M5 pág. 27 dice «No sé que sé.» (automatizada en hábito).'
    },
    ice_vis: {
      badge: 'Modelo del Iceberg · Parte Visible · M5 págs. 24–26',
      title: 'Iceberg — Punta Visible (Conocimientos y Destrezas Técnicas)',
      fill: '#eaf6f6',
      body: 'Incluye los CONOCIMIENTOS y las DESTREZAS TÉCNICAS (habilidades duras: procedimientos legales, sistemas informáticos, redacción de actas, registro de audiencias, archivo). Son fáciles de detectar, enseñar y evaluar por títulos o pruebas.',
      trap: 'En pág. 26 (Habilidades Blandas vs. Duras), las aptitudes intelectuales o técnicas explican solo el 23% del desempeño sobresaliente en liderazgo público.'
    },
    ice_hid: {
      badge: 'Modelo del Iceberg · Bajo la Superficie · M5 págs. 24–26',
      title: 'Iceberg — Parte Oculta (Autoconcepto, Rasgos y Valores)',
      fill: '#f3effa',
      body: 'Incluye AUTOCONCEPTO, RASGOS DE PERSONALIDAD y VALORES (actitud de servicio y carácter ético). Son más difíciles de evaluar y modificar, pero determinan el comportamiento a largo plazo y distinguen al agente meramente funcional del sobresaliente.',
      trap: 'Paradoja del Iceberg (pág. 25): se contrata por lo visible, pero el desempeño sobresaliente surge de lo oculto (en liderazgo público, 77% habilidades emocionales — pág. 26).'
    }
  };

  function buildAtencionVisual() {
    const host = document.getElementById('sub-atencion-visual');
    if (!host) return;
    let sel = 'st3';

    // Geometría 940x342: onda en y=158 y texto en y=179 (6px+ respiro vertical)
    const svg = [
      '<svg viewBox="0 0 940 342" style="min-width:740px;" aria-label="Escalera de las 4 Etapas de Maslow y Modelo del Iceberg">',
      '  <text x="306" y="22" text-anchor="middle" font-size="12.5" font-weight="800" fill="#536c7d">EL CICLO DEL APRENDIZAJE: 4 ETAPAS (ABRAHAM MASLOW · pág. 27)</text>',
      '  <text x="776" y="22" text-anchor="middle" font-size="12.5" font-weight="800" fill="#536c7d">MODELO DEL ICEBERG (págs. 24–26)</text>',

      '  <g class="svg-click" data-m5="st4" role="button" tabindex="0" aria-label="Etapa 4: Competencia Inconsciente" aria-pressed="false">',
      '    <rect class="svg-box" x="304" y="38" width="290" height="62" rx="10" fill="#fff" stroke="#226a4a" stroke-width="2.2"/>',
      '    <text x="449" y="61" text-anchor="middle" font-size="11.5" font-weight="800" fill="#226a4a">4. COMPETENCIA INCONSCIENTE</text>',
      '    <text x="449" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="#1c354a">«No sé que sé.» · Hábito natural</text>',
      '  </g>',
      '  <g class="svg-click" data-m5="st3" role="button" tabindex="0" aria-label="Etapa 3: Competencia Consciente" aria-pressed="false">',
      '    <rect class="svg-box" x="208" y="112" width="290" height="62" rx="10" fill="#fff" stroke="#285dab" stroke-width="2.2"/>',
      '    <text x="353" y="135" text-anchor="middle" font-size="11.5" font-weight="800" fill="#285dab">3. COMPETENCIA CONSCIENTE</text>',
      '    <text x="353" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="#1c354a">«Sé que sé, pero me cuesta.»</text>',
      '  </g>',
      '  <g class="svg-click" data-m5="st2" role="button" tabindex="0" aria-label="Etapa 2: Incompetencia Consciente" aria-pressed="false">',
      '    <rect class="svg-box" x="112" y="186" width="290" height="62" rx="10" fill="#fff" stroke="#9a6e14" stroke-width="2.2"/>',
      '    <text x="257" y="209" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a6e14">2. INCOMPETENCIA CONSCIENTE</text>',
      '    <text x="257" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#1c354a">«Ahora sé que no sé.» · Inicio real</text>',
      '  </g>',
      '  <g class="svg-click" data-m5="st1" role="button" tabindex="0" aria-label="Etapa 1: Incompetencia Inconsciente" aria-pressed="false">',
      '    <rect class="svg-box" x="16" y="260" width="290" height="62" rx="10" fill="#fff" stroke="#a63749" stroke-width="2.2"/>',
      '    <text x="161" y="283" text-anchor="middle" font-size="11.5" font-weight="800" fill="#a63749">1. INCOMPETENCIA INCONSCIENTE</text>',
      '    <text x="161" y="303" text-anchor="middle" font-size="11" font-weight="700" fill="#1c354a">«No sé que no sé.» · Punto ciego</text>',
      '  </g>',

      '  <line x1="612" y1="36" x2="612" y2="324" stroke="#d5e0e8" stroke-dasharray="5 4" stroke-width="1.6"/>',

      '  <g class="svg-click" data-m5="ice_vis" role="button" tabindex="0" aria-label="Iceberg parte visible: conocimientos y destrezas técnicas" aria-pressed="false">',
      '    <rect class="svg-box" x="630" y="38" width="292" height="106" rx="11" fill="#fff" stroke="#0b7274" stroke-width="2.2"/>',
      '    ' + topRoundedPath(630, 38, 292, 28, 11, '#0b7274'),
      '    <text x="776" y="56" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">PUNTA VISIBLE (LO TÉCNICO)</text>',
      '    <text x="776" y="88" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c354a">Conocimientos y Destrezas</text>',
      '    <text x="776" y="109" text-anchor="middle" font-size="10.5" fill="#536c7d">Leyes, sistemas, actas, archivo</text>',
      '    <text x="776" y="130" text-anchor="middle" font-size="10.5" fill="#0b7274">Liderazgo pág. 26: 23% técnicas</text>',
      '  </g>',

      '  <path d="M 626 158 Q 670 152 714 158 T 802 158 T 890 158 L 926 158" stroke="#285dab" stroke-width="2" stroke-dasharray="4 3" fill="none"/>',
      '  <text x="776" y="179" text-anchor="middle" font-size="10" font-weight="800" fill="#285dab">─── LÍNEA DE SUPERFICIE ───</text>',

      '  <g class="svg-click" data-m5="ice_hid" role="button" tabindex="0" aria-label="Iceberg parte oculta: autoconcepto, rasgos y valores" aria-pressed="false">',
      '    <rect class="svg-box" x="630" y="192" width="292" height="132" rx="11" fill="#fff" stroke="#7354a5" stroke-width="2.2"/>',
      '    ' + topRoundedPath(630, 192, 292, 28, 11, '#7354a5'),
      '    <text x="776" y="210" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">BAJO EL AGUA (LO OCULTO)</text>',
      '    <text x="776" y="240" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c354a">Autoconcepto · Rasgos · Valores</text>',
      '    <text x="776" y="262" text-anchor="middle" font-size="10.5" fill="#536c7d">Actitud de servicio y carácter ético</text>',
      '    <text x="776" y="282" text-anchor="middle" font-size="10.5" fill="#536c7d">Difíciles de evaluar y modificar</text>',
      '    <text x="776" y="305" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7354a5">Liderazgo pág. 26: 77% emocionales</text>',
      '  </g>',
      '</svg>'
    ].join('');

    host.innerHTML = [
      '<div class="mnemo-strip"><strong>Brújula M5 (32 págs.):</strong> Maslow (<span class="k">4 etapas</span>) · Competencia (<span class="k">5 componentes</span>) · Liderazgo público (<span class="k">77% emocionales / 23% técnicas</span>) · Mehrabian (<span class="k">7% / 38% / 55% = 93% no verbal</span>) · Regla de oro de quejas: <span class="k">«La queja no es un problema; es información»</span>.</div>',
      '<div class="card"><div class="card-head"><h2>Escalera de las 4 Etapas (Maslow) + Modelo del Iceberg</h2><div class="quick-dots"><span class="qdot-item">Maslow ' + infoDot('maslow_4', '4 Etapas Maslow') + '</span><span class="qdot-item">Iceberg y 77/23 ' + infoDot('iceberg_77', 'Iceberg 77/23') + '</span></div></div><div class="canvas-shell">' + svg + '</div></div>',
      '<aside class="inspector-panel" id="m5Inspector" aria-live="polite"></aside>',
      '<div class="card"><div class="card-head"><h3>Los 5 Componentes de la Competencia Laboral (Spencer &amp; Spencer / Marta Alles · M5 pág. 24)</h3><span class="badge-chip teal">5 saberes</span></div><div class="grid-5"><div class="pz-item"><strong>1. <span class="k">Saber</span></strong><div class="pz-desc">Conocimientos técnicos y teóricos (leyes, plazos).</div></div><div class="pz-item"><strong>2. <span class="k">Saber Hacer</span></strong><div class="pz-desc">Habilidades prácticas (actas, expedientes).</div></div><div class="pz-item"><strong>3. <span class="k">Saber Ser/Estar</span></strong><div class="pz-desc">Actitudes y conducta (calma, empatía).</div></div><div class="pz-item"><strong>4. <span class="k">Querer Hacer</span></strong><div class="pz-desc">Motivación y disposición personal genuina.</div></div><div class="pz-item"><strong>5. <span class="k">Poder Hacer</span></strong><div class="pz-desc">Medios y recursos que da la organización.</div></div></div></div>',
      '<div class="grid-2">',
      '  <article class="card"><div class="card-head"><h3>Ética · Moral · Valores · Conciencia ' + infoDot('etica_conciencia', 'Ética vs Moral vs Conciencia') + '</h3><span class="badge-chip red">M5 págs. 27–28</span></div><ul class="clean-list"><li><strong>Ética (<em>ETHOS</em> = carácter):</strong> <span class="k">«¿por qué algo es bueno o malo?»</span> (estudio filosófico).</li><li><strong>Moral (<em>MOS/MORES</em> = costumbre):</strong> <span class="k">«¿qué debo hacer?»</span> (reglas sociales cotidianas).</li><li><strong>Valores:</strong> creencias profundas y estables que orientan prioridades.</li><li><strong>Conciencia:</strong> <span class="k">«¿qué debo hacer aquí y ahora, en esta situación específica?»</span> (intelecto práctico).</li></ul></article>',
      '  <article class="card"><div class="card-head"><h3>4 Dimensiones de Idoneidad Judicial</h3><span class="badge-chip purp">M5 pág. 25</span></div><ul class="clean-list"><li><strong>1. <span class="k">Psicofísica</span>:</strong> salud, equilibrio psíquico, manejo emocional, autocontrol y tolerancia al estrés.</li><li><strong>2. <span class="k">Científico-Técnica</span>:</strong> derecho, normativa y procedimientos.</li><li><strong>3. <span class="k">Ética</span>:</strong> honestidad, imparcialidad, prudencia, probidad, transparencia y compromiso democrático.</li><li><strong>4. <span class="k">De Gestión</span>:</strong> procesos, recursos, tiempo, planificación, liderazgo y trabajo en equipo.</li></ul></article>',
      '</div>',
      '<div class="quick-dots">',
      '  <span class="qdot-item">Regla Mehrabian 7/38/55 ' + infoDot('mehrabian', 'Mehrabian 7/38/55') + '</span>',
      '  <span class="qdot-item">5 Pasos de Quejas ' + infoDot('quejas_5', '5 Pasos Quejas') + '</span>',
      '  <span class="qdot-item">Ajustes Razonables y WCAG 2.2 ' + infoDot('ajustes_razonables', 'Ajustes Razonables') + '</span>',
      '</div>',
      '<details class="m1-acc"><summary><span>📌 Profundizar: Principios de Atención, Lenguaje Claro, Quejas y Accesibilidad Universal</span><span class="acc-right"><span class="acc-pill">M5 págs. 3–29</span><span class="acc-chev">▼</span></span></summary><div class="acc-body"><ul><li><strong>7 Principios del Servicio (págs. 3–4):</strong> Orientación a la Ciudadanía, Accesibilidad, Transparencia, Eficiencia, Calidad, Respeto y Empatía, Participación Ciudadana.</li><li><strong>Función Pública (<abbr title="Centro Latinoamericano de Administración para el Desarrollo">CLAD</abbr>, 2003, pág. 5):</strong> Igualdad, Mérito y Capacidad, Eficacia y Eficiencia, Transparencia e Imparcialidad, Sometimiento a la Ley.</li><li><strong>Experiencia del Usuario (págs. 6–8):</strong> Mapa del Viaje (6 etapas: Búsqueda, Formalización, Seguimiento, Audiencia, Resolución, Finalización) · <strong>Momento de la Verdad</strong> (Bitner et al., 1990) · <strong>Garantía Formal → Real:</strong> Acceso a Justicia → Ser Escuchado · Proceso Debido → Interés Genuino · Tutela Efectiva → Orientación Útil · Derecho a Información → Comprensión Real.</li><li><strong>Comunicación y Escucha Activa (págs. 9–13):</strong> 5 dimensiones (Claridad, Concisión, Concreción, Corrección, Cortesía) · Decálogo Lenguaje Claro (vocabulario cotidiano, voz activa, sin arcaísmos, frases cortas, sin siglas inexplicadas, verificar comprensión con pregunta abierta) · <strong>Escucha Activa (Carl Rogers, 6 elementos):</strong> atención plena, parafraseo, preguntas aclaratorias, reflejo de sentimientos, no interrumpir, no juzgar.</li><li><strong>Modelo <abbr title="Modelo de Calidad del Servicio (Service Quality)">SERVQUAL</abbr> → 4 Pilares (págs. 14–16):</strong> Cortesía, Respeto, Eficiencia, Resolución Efectiva.</li><li><strong>5 Pasos de Quejas (págs. 17–18):</strong> Recepción Activa → Registro y Acuse (n.º seguimiento) → Investigación Objetiva → Comunicación de Resolución → Cierre y Aprendizaje.</li><li><strong>Accesibilidad Universal (págs. 18–23 y 29):</strong> Modelo social (<abbr title="Convención sobre los Derechos de las Personas con Discapacidad">CDPD</abbr> ONU 2006) · <strong>Ajuste Razonable ≠ Trato Especial</strong> · 4 dimensiones: Física, Información/Comunicación (letra mín. <strong>14 pt</strong>, Braille, lectura fácil, lengua de señas, <abbr title="Pautas de Accesibilidad para el Contenido Web">WCAG</abbr> 2.2 / <strong>Ley 26.653</strong>), Actitudinal (transversal) y Tecnológica · <strong>Convenio 169 OIT / Ley 24.071</strong> (pueblos originarios) · <strong>5 Barreras en M5 (pág. 29):</strong> Económica, Informativa, Geográfica, Cultural, Idiomática.</li></ul></div></details>'
    ].join('');

    const insEl = host.querySelector('#m5Inspector');
    function updateM5(pulse) {
      const S = M5_STAGES[sel];
      host.querySelectorAll('[data-m5]').forEach(g => {
        const key = g.dataset.m5;
        const isSel = key === sel;
        g.classList.toggle('selected', isSel);
        g.setAttribute('aria-pressed', isSel ? 'true' : 'false');
        g.querySelector('.svg-box').setAttribute('fill', isSel ? M5_STAGES[key].fill : '#ffffff');
      });
      insEl.innerHTML =
        '<span class="badge-chip">' + esc(S.badge) + '</span>' +
        '<h3>' + esc(S.title) + '</h3>' +
        '<p>' + esc(S.body) + '</p>' +
        '<div class="ins-trap"><b>⚡ Clave de examen</b>' + esc(S.trap) + '</div>';
      if (pulse) pulseInspector(insEl);
    }

    host.querySelectorAll('[data-m5]').forEach(el => {
      const go = () => { sel = el.dataset.m5; updateM5(true); };
      el.addEventListener('click', go);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });

    updateM5(false);
    refreshMemory();
  }

  // ==================== 8. INICIALIZACIÓN DE TODOS LOS JUEGOS ====================
  function initAllGames() {
    const trapCountTotal = PLAZO_ITEMS.filter(p => p.isTrap).length;

    // Juego 1A: 5 Cajones de Tiempo (con filtro dinámico Solo tramposos)
    createBoardGame('sub-plazos-game', {
      supportsTrapFilter: true,
      zones: PLAZO_FAMILIES,
      cards: PLAZO_ITEMS,
      footerNote: '<strong>Tip rápido:</strong> Activá <strong>«🔥 Solo tramposos»</strong> para entrenar exclusivamente las ' + trapCountTotal + ' cifras que más se confunden entre fueros.'
    });

    // Juego 2A: ¿Qué Sistema Informático uso? (sin spoilers en text ni caseText)
    createBoardGame('sub-sistemas-game-sw', {
      zones: [
        { id: 'sw_iurix', title: 'Iurix ADF / Flex', sub: 'Civil · Paz · Laboral · Familia', playSub: 'Expedientes no penales', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0', rule: 'Iurix ADF (UNITECH): Civil, Paz y Laboral · Iurix Flex: SOLO Familia (Ac. 30.171).' },
        { id: 'sw_led', title: 'LeD / LeD Juvenil', sub: 'Legajo Digital Penal (PJM)', playSub: 'Fuero Penal (adultos y juvenil)', accent: '#7354a5', tint: '#f3effa', border: '#cfc0e8', rule: 'LeD = Penal Adultos (Res. 55/2020) · LeD Penal Juvenil = SIEMPRE PRIVADO (Ac. 31.782).' },
        { id: 'sw_ent', title: 'Entradas y Notif.', sub: 'MEV · MECLA · MeeD · Portal · SINEJ', playSub: 'Ingreso y notificaciones', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882', rule: 'MEV (demandas civiles), MECLA (demandas laborales + apud acta), MeeD (escritos), Portal (abogados), Lista Diaria (art. 66) y SINEJ (cédulas/oficios todos los fueros).' },
        { id: 'sw_esp', title: 'Especiales y OGAP', sub: 'BLSG · Teams · Bus · BNA · OGAP', playSub: 'Herramientas específicas y OGAP', accent: '#0b7274', tint: '#eaf6f6', border: '#9fd4d4', rule: 'BLSG/SINTyS (Red PJM, 5 filtros), Teams/Kenos (videos Ac. 32.182), Bus Federal (Zimbra, Ac. 31.732), Agenda Electrónica, OGAP (Ley 9040), BNA Net y ReDAM.' }
      ],
      cards: [
        { id: 'sw1', zone: 'sw_iurix', text: 'Aplicación web de UNITECH para expedientes de Civil, Paz y Laboral (Ac. 30.171)', caseText: 'Un empleado de un Juzgado de Paz Letrado o de una Cámara Laboral carga un decreto con firma digital en el expediente electrónico.', tag: 'Iurix ADF · Ac. 30.171 · M2 págs. 34 y 77', hint: 'Civil, Paz y Laboral comparten el mismo sistema central de UNITECH.', why: 'Iurix ADF (Civil, Paz Letrado y Laboral, M2 págs. 34–35 y 77).' },
        { id: 'sw2', zone: 'sw_iurix', text: 'Sistema central de expediente digital usado EXCLUSIVAMENTE en el Fuero de Familia', caseText: 'Un Juzgado de Familia crea un expediente digital de alimentos y lo remite electrónicamente a otro organismo actor.', tag: 'Iurix Flex · Ac. 30.171 · M2 págs. 69–70', hint: 'Es la variante de Iurix usada exclusivamente en Familia.', why: 'Iurix Flex — ÚNICO fuero que lo usa: Familia (M2 págs. 69–70).' },
        { id: 'sw3', zone: 'sw_led', text: 'Sistema penal de adultos desarrollado íntegramente por el PJM (Res. 55/2020)', caseText: 'Un operador del Fuero Penal Colegiado realiza una búsqueda provincial de causas penales y visualiza el video de una audiencia vinculada.', tag: 'LeD · Res. 55/2020 · M2 págs. 99–100', hint: 'En el fuero penal no se usa Iurix sino un desarrollo propio del PJM.', why: 'LeD — Legajo Digital Penal (M2 págs. 99–100).', specialTrap: { zone: 'sw_ent', msg: '¡Trampa clásica de la sigla! LeD NO es «Lista de Expedientes Digitales» ni mesa de entradas: significa Legajo Digital y es el sistema central del Fuero Penal.' } },
        { id: 'sw4', zone: 'sw_led', text: 'Sistema penal de adolescentes (Ac. 31.782), de acceso SIEMPRE PRIVADO', caseText: 'Se tramita el expediente digital de un adolescente de 16 años imputado en un delito, bajo estricta reserva y acceso siempre privado.', tag: 'LeD Penal Juvenil · Ac. 31.782 · M2 págs. 107–108', hint: 'Es el sistema propio de Penal Juvenil, caracterizado por ser siempre privado.', why: 'LeD Penal Juvenil — SIEMPRE PRIVADO (M2 págs. 107–108).' },
        { id: 'sw5', zone: 'sw_ent', text: 'Ingreso de demandas civiles (M.E.V.) y laborales con poder apud acta gratuito (MECLA)', caseText: 'Un trabajador otorga gratuitamente (sin escribano) un poder apud acta a su abogado ante el secretario para ingresar y sortear su demanda laboral (en 4ª Circ. no sortea).', tag: 'MEV / MECLA · M2 págs. 5, 74 y 84', hint: 'Mesa de Entradas Central Laboral (MECLA).', why: 'Entradas: MECLA en Laboral (poder apud acta gratuito al abogado) y M.E.V. para demandas civiles.' },
        { id: 'sw6', zone: 'sw_ent', text: 'Diligenciamiento electrónico de cédulas y oficios transversal a TODOS los fueros', caseText: 'Desde un juzgado civil, laboral, de familia o penal se diligencia una cédula electrónica al abogado (o un oficio electrónico a una entidad pública).', tag: 'SINEJ · M2 págs. 35, 70, 77, 101 y 109', hint: 'Es el sistema electrónico de cédulas transversal a todos los fueros.', why: 'SINEJ — transversal a todos los fueros del PJM.' },
        { id: 'sw7', zone: 'sw_ent', text: 'Presentación de escritos digitales (MeeD), Portal web de abogados y Lista Diaria (art. 66)', caseText: 'Un abogado particular consulta el seguimiento de un expediente civil o presenta un escrito digital, y al día siguiente hábil revisa los proveídos salidos de despacho.', tag: 'MeeD / Portal / Lista · M2 págs. 15, 35 y 83', hint: 'Son las plataformas de ingreso de escritos, portal de abogados y lista diaria.', why: 'MeeD / Portal de Gestión / Lista Diaria (art. 66 CPCCyT; excluye contravencional y precautorias hasta traba).' },
        { id: 'sw8', zone: 'sw_esp', text: 'Consulta automatizada patrimonial de 5 parámetros desde Red interna PJM (Ac. 32.299)', caseText: 'Un agente conectado a la Red interna del PJM consulta por DNI si un litigante supera 8 SMVM o tiene ≥2 inmuebles o ≥3 autos de menos de 7 años.', tag: 'BLSG / SINTyS · Ac. 32.299 · M2 págs. 17–20', hint: 'Beneficio de Litigar sin Gastos automatizado con SINTyS.', why: 'BLSG / SINTyS (art. 96 Ley 9001 + Ac. 32.299, solo desde Red interna PJM).' },
        { id: 'sw9', zone: 'sw_esp', text: 'Comunicación entre provincias en 1 PDF firmado digitalmente vía Oficina Derivadora (Ac. 31.732)', caseText: 'Un juzgado de Mendoza debe diligenciar un oficio a un tribunal de Córdoba usando su usuario Zimbra y un solo PDF firmado digitalmente.', tag: 'Bus Federal · Ac. 31.732 · M2 págs. 11–15 y 38', hint: 'Comunicación interjurisdiccional entre Poderes Judiciales de distintas provincias.', why: 'Bus Federal de Justicia (Ac. 31.732; acceso con correo oficial Zimbra).', specialTrap: { zone: 'sw_ent', msg: '¡Buena pausa! SINEJ es para cédulas/oficios dentro de Mendoza; para diligenciar oficios a OTRA provincia (1 PDF + Zimbra) se usa el BUS FEDERAL DE JUSTICIA (Especiales).' } },
        { id: 'sw10', zone: 'sw_esp', text: 'Videograbación (Ac. 32.182), Agenda Electrónica, gestión de salas penales (Ley 9040) y fondos bancarios', caseText: 'Se videograba una audiencia para consulta de operadores autorizados, se organizan salas/jueces penales o se transfieren fondos judiciales depositados en Banco Nación.', tag: 'Teams/Kenos · OGAP · BNA Net · M2 págs. 77, 94 y 108', hint: 'Videograbación (Teams/Kenos), órgano administrativo penal (OGAP) y fondos (BNA Net).', why: 'Herramientas Especiales y OGAP (M2 págs. 77–78, 94–95 y 108).', specialTrap: { zone: 'sw_led', msg: '¡Atento! LeD es el software de legajo digital; la gestión de salas y logística penal corresponde a la OGAP (órgano administrativo, Ley 9040) junto a Teams/Kenos y BNA Net.' } }
      ]
    });

    // Juego 2B: ¿A qué Juzgado / Organismo va? (títulos sin spoilers)
    createBoardGame('sub-sistemas-game-comp', {
      zones: [
        { id: 'cp_paz', title: 'Paz Letrada', sub: '≤ 20 JUS · ≤ 3 JUS · Desalojos · Contrav.', playSub: 'Justicia de Paz Letrada', accent: '#0b7274', tint: '#eaf6f6', border: '#9fd4d4', rule: 'Consumo/resp. civil ≤ 20 JUS (sin intereses), Pequeñas Causas (≤ 3 JUS + vecinales), Desalojos SIN tope, Pagaré consumo, Contravencional y Familia residual.' },
        { id: 'cp_civ', title: 'Civil · Concursal · SCJM', sub: '> 20 JUS · Concursos · Empleo público', playSub: 'Civil, Concursos o SCJM', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0', rule: 'Civil y Comercial (> 20 JUS capital nominal), Concursos (1ª/4ª = 3 Juzg. Concursales; 2ª = TGA 1 SR + 3° Alvear; 3ª = 4° Civil) y Empleo Público = directo SCJM.' },
        { id: 'cp_lab', title: 'Vía Laboral', sub: 'OCL · Com. Médicas · Subsecr. · Cámaras', playSub: 'Fuero y vía Laboral', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882', rule: 'Despido: OCL → 12 Cámaras Laborales (instancia única). Accidente: CM SRT (N° 4 Mza / N° 27 SR). Servicio Doméstico: OCL → Subsecretaría de Trabajo (Cámara solo apela).' },
        { id: 'cp_pen', title: 'Penal y Penal Juvenil', sub: 'JPC · TPC · Jurados · Ejec. Juvenil', playSub: 'Penal adultos y adolescentes', accent: '#a63749', tint: '#fdf0f2', border: '#e4aeb7', rule: 'JPC (garantías), TPC (juicio técnico; 4ª va a 1ª), Jurados (6 delitos consumados Ley 9106), Penal Juvenil (14–18), UPANA (Min. Seguridad) y Ex COSE (Min. Educación/Infancias).' }
      ],
      cards: [
        { id: 'cp1', zone: 'cp_paz', text: 'Desalojo por falta de pago con deuda millonaria (SIN tope de monto)', caseText: 'Un propietario demanda el desalojo de un galpón comercial cuya deuda supera ampliamente los 20 JUS (y suma reclamo resarcitorio acumulado).', tag: 'Art. 5 B inc. a y d · M2 pág. 24', hint: 'En desalojos la competencia es material exclusiva y no depende del monto en JUS.', why: 'Juzgado de Paz Letrado: desalojos SIN tope de monto (incluso con resarcimiento acumulado, M2 pág. 24).', specialTrap: { zone: 'cp_civ', msg: '¡Trampa clásica de JUS! Aunque supere los 20 JUS, el DESALOJO (y su reclamo resarcitorio acumulado) es competencia exclusiva de JUZGADO DE PAZ LETRADO sin tope de monto.' } },
        { id: 'cp2', zone: 'cp_paz', text: 'Reclamo de 18 JUS de capital nominal (con intereses llega a 25 JUS)', caseText: 'Un consumidor reclama un capital nominal de 18 JUS, pero sumando intereses y costas llega a 25 JUS.', tag: 'Art. 7 inc. II CPCCyT · M2 pág. 27', hint: '¿Cómo se computa la cuantía del art. 7 inc. II? ¿Incluye o excluye intereses?', why: 'Juzgado de Paz Letrado: se toma solo el capital nominal (18 JUS ≤ 20 JUS), excluyendo intereses y accesorios.', specialTrap: { zone: 'cp_civ', msg: '¡Cuidado con los intereses! Art. 7 inc. II CPCCyT: la cuantía se calcula por el CAPITAL NOMINAL con exclusión de intereses y accesorios (18 JUS ≤ 20 JUS → Paz Letrada).' } },
        { id: 'cp3', zone: 'cp_paz', text: 'Pequeñas Causas (≤ 3 JUS), Contravencional (Ley 9099) y Familia residual (art. 15)', caseText: 'Un vecino plantea un reclamo individual de consumo por 2 JUS (gratuito), una denuncia contravencional sin abogado obligatorio o violencia familiar donde no hay Juzgado de Familia.', tag: 'Art. 218 · Ley 9099 · Art. 15 CPFyVF · M2 págs. 26, 33 y 39', hint: 'Pequeñas Causas, Contravencional y Familia residual corresponden a la Justicia de Paz.', why: 'Juzgado de Paz Letrado (Pequeñas Causas gratuito; Contravencional sin patrocinio obligatorio; Familia residual donde no haya Juzgado de Familia).' },
        { id: 'cp4', zone: 'cp_paz', text: 'Pagaré de consumo (art. 245): título complejo y domicilio real del consumidor', caseText: 'Una financiera ejecuta un pagaré de consumo por 10 JUS: el juez exige de oficio el contrato de mutuo para integrar un «título complejo».', tag: 'Art. 245 y art. 6 inc. ñ · M2 págs. 27 y 30', hint: 'Prevalece el derecho del consumidor; además si demanda el proveedor, solo vale el domicilio real del consumidor.', why: 'Juzgado de Paz Letrado (Monitorio de pagaré de consumo, art. 245 CPCCyT).' },
        { id: 'cp5', zone: 'cp_civ', text: 'Responsabilidad civil o contrato de consumo con capital nominal > 20 JUS', caseText: 'Se demanda por daños y perjuicios reclamando un capital nominal de 35 JUS (sin ser desalojo ni locación).', tag: 'Art. 5 B y art. 7 · M2 págs. 24–27', hint: 'Supera el techo de 20 JUS de la Justicia de Paz.', why: 'Juzgado Civil y Comercial (capital nominal > 20 JUS).' },
        { id: 'cp6', zone: 'cp_civ', text: 'Quiebras y procesos universales en 1ª/4ª, 2ª (TGA 1 SR + Alvear) y 3ª Circ.', caseText: 'Una empresa en cesación de pagos con domicilio en Tunuyán (4ª Circ.) o San Martín (3ª Circ.) solicita apertura de proceso universal de acreedores.', tag: 'Art. 3 LCQ · M2 pág. 62', hint: '1ª y 4ª van a los 3 Juzgados Concursales; 2ª a TGA 1 San Rafael y 3° Civil Alvear; 3ª al 4° Civil.', why: 'Fuero Civil / Concursal (cuadro oficial M2 pág. 62).' },
        { id: 'cp7', zone: 'cp_civ', text: 'Conflicto de Empleo Público provincial (sin fuero contencioso administrativo)', caseText: 'Un agente estatal provincial impugna una cesantía tras agotar la vía administrativa (en Mendoza no hay fuero contencioso administrativo).', tag: 'SCJM · M2 pág. 77', hint: '¡Trampa laboral! No va a Cámara Laboral ni a OCL.', why: 'Directo a la Suprema Corte de Justicia de Mendoza (SCJM), pues en Mendoza no existe fuero contencioso administrativo (M2 pág. 77).', specialTrap: { zone: 'cp_lab', msg: '¡Trampa clásica de M2 pág. 77! Los conflictos de EMPLEO PÚBLICO son administrativos y NO van a Cámaras Laborales: van directo a la SCJM.' } },
        { id: 'cp8', zone: 'cp_lab', text: 'Servicio Doméstico (Ley 26.844): conciliación previa → resolución administrativa decisoria', caseText: 'Una trabajadora de casas particulares no logra acuerdo en la OCL: pasa a la Subsecretaría de Trabajo para resolución definitiva (y solo en apelación pasa al tribunal judicial).', tag: 'Ley 26.844 · M2 pág. 77', hint: 'Tiene vía administrativa decisoria previa en la Subsecretaría de Trabajo.', why: 'Vía Laboral especial: OCL → Subsecretaría de Trabajo dicta resolución definitiva → Cámara Laboral solo en apelación (M2 pág. 77).' },
        { id: 'cp9', zone: 'cp_lab', text: 'Despido (instancia previa OCL) y Accidentes de trabajo con ART (CM N° 4 y N° 27)', caseText: 'Un trabajador sufre un accidente de trabajo con ART en San Rafael y pasa primero por la Comisión Médica N° 27 antes del juicio de instancia única.', tag: 'Leyes 8990 y 9017 · M2 págs. 75–76', hint: 'OCL para despidos; Comisión Médica SRT (N° 4 Mza / N° 27 SR) para accidentes con ART.', why: 'Vía Laboral: instancia previa obligatoria (OCL o CM SRT) → 12 Cámaras Laborales (instancia única).' },
        { id: 'cp10', zone: 'cp_pen', text: '6 delitos consumados graves (arts. 79, 79+41 bis, 80, 124, 165, 166 inc. 1) → Jurados', caseText: 'Se eleva a juicio un homicidio simple consumado (art. 79) o un robo consumado con lesiones graves (art. 166 inc. 1): intervienen 12 titulares + 4 suplentes.', tag: 'Ley 9106 · M2 págs. 95–99', hint: 'Integra los 6 delitos consumados obligatorios de Juicio por Jurados.', why: 'Fuero Penal — Juicio por Jurados (Ley 9106; delitos consumados; veredicto unánime; 2° estancamiento = absolución).' },
        { id: 'cp11', zone: 'cp_pen', text: 'Juicio oral técnico en 4ª Circ. (sin órgano colegiado propio → interviene 1ª Circ.)', caseText: 'Un delito de adultos cometido en Tunuyán (4ª Circ.) que no corresponde a Jurados debe ir a juicio oral técnico ante 3 jueces.', tag: 'M2 pág. 95', hint: 'La 4ª Circunscripción tiene JPC propio, pero NO tiene TPC propio (va a 1ª Circ.).', why: 'Fuero Penal: la 4ª Circ. no tiene TPC propio e intervienen los TPC de la 1ª Circ. (M2 pág. 95).' },
        { id: 'cp12', zone: 'cp_pen', text: 'Detención temporaria (Min. Seguridad) vs. Internación / Medidas Alternativas (Min. Educación)', caseText: 'Aprehenden a un adolescente de 15 años: detención provisoria en comisaría especializada (no hay en 4ª) y, si requiere internación o medidas alternativas, pasa al área de Infancias/DGE.', tag: 'UPANA / Ex COSE · M2 págs. 104–105', hint: 'Doble dependencia ejecutiva en adolescentes punibles (14–18): Seguridad vs. Educación/Infancias.', why: 'Penal Juvenil: UPANA = Ministerio de Seguridad; Ex COSE y Medidas Alternativas = Ministerio de Educación, Cultura, Infancias y DGE.' }
      ]
    });

    // Juego 3A: Barreras 3+1 de Acceso a la Justicia (M3 págs. 22–23)
    createBoardGame('sub-ddhh-game-bar', {
      zones: [
        { id: 'b_est', title: 'Estructurales Contextuales', sub: 'Desigualdad social · M3 pág. 22', playSub: 'Contexto socioeconómico', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882', rule: 'Recursos económicos, falta de información sobre derechos/medios jurídicos, tiempo de espera y tramitación, brecha digital, comunidades pequeñas.' },
        { id: 'b_act', title: 'Actitudinales-Simbólicas', sub: 'Vínculo hostil · M3 pág. 22', playSub: 'Trato y vínculo humano', accent: '#a63749', tint: '#fdf0f2', border: '#e4aeb7', rule: 'Falta de empatía y hospitalidad: descrédito, culpabilización, lenguaje poco claro o discriminatorio, escucha deficiente o sesgada.' },
        { id: 'b_ins', title: 'Institucionales-Proced.', sub: 'Sistema y burocracia · M3 pág. 22', playSub: 'Organización y proceso', accent: '#1c354a', tint: '#e8eff5', border: '#9fb5c7', rule: 'Exceso de formalismo y burocratización, falta de coordinación inter-intrainstitucional, espacios físicos, capacitación del personal, violencia institucional o abuso de poder.' },
        { id: 'b_gen', title: 'Barreras de Género', sub: 'Impacto diferenciado · págs. 22–23', playSub: 'Desigualdad de género', accent: '#af466c', tint: '#fbecf2', border: '#e0adc1', rule: 'Violencia y discriminación estructural contra las mujeres; impactos diferenciados (especialmente mujeres en pobreza); perspectiva de género obligatoria.' }
      ],
      cards: [
        { id: 'b1', zone: 'b_est', text: 'Falta de recursos económicos y brecha digital', caseText: 'Una familia de bajos ingresos en un paraje rural no tiene conexión a internet ni plata para trasladarse a consultar su causa.', tag: 'M3 pág. 22', hint: 'Es una limitación económica y tecnológica propia de la desigualdad social.', why: 'Barrera Estructural Contextual (recursos económicos, brecha digital, comunidades pequeñas — M3 pág. 22).' },
        { id: 'b2', zone: 'b_est', text: 'Desconocimiento sobre derechos y medios jurídicos + tiempo de espera y tramitación', caseText: 'Una persona vive en una comunidad pequeña, ignora qué derechos tiene y desiste por los largos tiempos de espera y tramitación.', tag: 'M3 pág. 22', hint: 'M3 pág. 22 ubica expresamente información sobre derechos y tiempos de espera en este primer grupo.', why: 'Barrera Estructural Contextual (M3 pág. 22).', specialTrap: { zone: 'b_ins', msg: '¡Buena pausa! Aunque «tiempo de espera y tramitación» suena a burocracia, M3 pág. 22 lo lista literalmente dentro de Barreras ESTRUCTURALES CONTEXTUALES.' } },
        { id: 'b3', zone: 'b_act', text: 'Descrédito y culpabilización hacia quien denuncia', caseText: 'En la recepción miran con desconfianza a una persona que pide ayuda y le sugieren que «algo habrá hecho para provocar el conflicto».', tag: 'M3 pág. 22', hint: 'Nace del vínculo hostil entre el usuario y quien lo atiende.', why: 'Barrera Actitudinal-Simbólica (descrédito y culpabilización — M3 pág. 22).' },
        { id: 'b4', zone: 'b_act', text: 'Lenguaje poco claro o discriminatorio y escucha deficiente o sesgada', caseText: 'Un operador responde usando jerga jurídica incomprensible y sin escuchar con atención ni empatía lo que relata el usuario.', tag: 'M3 pág. 22', hint: 'Afecta la comprensión y empatía en la interacción cara a cara.', why: 'Barrera Actitudinal-Simbólica (lenguaje poco claro y escucha sesgada — M3 pág. 22).', specialTrap: { zone: 'b_ins', msg: '¡Ojo al límite fino! Aunque pase dentro de un juzgado, M3 pág. 22 clasifica «lenguaje poco claro o discriminatorio» y «escucha deficiente» en Barreras ACTITUDINALES-SIMBÓLICAS.' } },
        { id: 'b5', zone: 'b_ins', text: 'Exceso de formalismo, burocratización y falta de coordinación entre oficinas', caseText: 'Hacen rebotar a un ciudadano entre tres oficinas distintas pidiéndole sellos y formularios redundantes por falta de coordinación entre organismos.', tag: 'M3 pág. 22', hint: 'Es un obstáculo sistémico del diseño burocrático y procedimental.', why: 'Barrera Institucional-Procedimental (exceso de formalismo y falta de coordinación — M3 pág. 22).' },
        { id: 'b6', zone: 'b_ins', text: 'Espacios físicos inadecuados, falta de capacitación del personal y abuso de poder', caseText: 'Una oficina judicial carece de espacio físico adecuado para atención confidencial, su personal no recibió capacitación y hay abuso de poder.', tag: 'M3 pág. 22', hint: 'Infraestructura, capacitación y abuso de poder pertenecen al plano sistémico.', why: 'Barrera Institucional-Procedimental (incluye violencia institucional / abuso de poder — M3 pág. 22).', specialTrap: { zone: 'b_act', msg: '¡Ojo al cruce! Descrédito y culpabilización son Actitudinales, pero espacios físicos, capacitación del personal y violencia institucional / abuso de poder figuran en INSTITUCIONALES-PROCEDIMENTALES (M3 pág. 22).' } },
        { id: 'b7', zone: 'b_gen', text: 'Impactos diferenciados en varones y mujeres + mujeres en situación de pobreza', caseText: 'Un obstáculo económico o geográfico golpea de modo más severo a una mujer en situación de pobreza que sostiene tareas de cuidado y sufre violencia estructural.', tag: 'M3 págs. 22–23', hint: 'Exige aplicar perspectiva diferenciada por desigualdad estructural contra mujeres.', why: 'Barrera de Género (M3 págs. 22–23).', specialTrap: { zone: 'b_est', msg: '¡Casi! La pobreza sola es Estructural, pero cuando analizamos el impacto diferenciado sobre mujeres en pobreza y violencia estructural, M3 págs. 22–23 lo ubica en BARRERAS DE GÉNERO.' } },
        { id: 'b8', zone: 'b_gen', text: 'Violencia y discriminación estructural contra las mujeres (perspectiva obligatoria)', caseText: 'Un expediente de violencia contra una mujer se tramita con criterios supuestamente neutros omitiendo el análisis diferenciado que exige el derecho internacional.', tag: 'M3 págs. 22–23', hint: 'Es el «+1» que M3 agrega expresamente a las 3 categorías principales.', why: 'Barrera de Género: la perspectiva de género es obligatoria según el derecho internacional (M3 pág. 23).' }
      ]
    });

    // Juego 3B: ¿Tiene jerarquía constitucional (art. 75 inc. 22 CN) o NO? (cero spoilers en text/caseText)
    createBoardGame('sub-ddhh-game-75', {
      zones: [
        { id: 'j_ori', title: 'Originarios 1994', sub: 'Art. 75 inc. 22 CN (10 viñetas)', playSub: 'Bloque 1994', accent: '#17304d', tint: '#e7f0fb', border: '#9fb5c7', rule: 'DADH, DUDH, CADH, PIDESC, PIDCP + Prot. Fac., Genocidio, Discr. Racial, CEDAW, Tortura y Derechos del Niño.' },
        { id: 'j_ley', title: 'Sumados por Ley (4)', sub: 'Jerarquía const. posterior', playSub: 'Agregados después', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0', rule: 'Desaparición Forzada (24.820), Imprescriptibilidad (25.778), Discapacidad (27.044) y Personas Mayores (27.700).' },
        { id: 'j_no', title: 'SIN jerarquía const.', sub: 'Citados en M3 nota 5 (pág. 17)', playSub: 'Fuera del art. 75 inc. 22', accent: '#a63749', tint: '#fdf0f2', border: '#e4aeb7', rule: 'Belém do Pará (tratado supralegal), Decl. Americana Pueblos Indígenas, Reglas Mandela y Principios de Bangkok.' }
      ],
      cards: [
        { id: 't1', zone: 'j_ori', text: 'Convención Americana sobre Derechos Humanos (CADH) y Declaración Universal (DUDH)', caseText: 'Se invocan los arts. 8 y 25 de la Convención Americana sobre Derechos Humanos junto con la Declaración Universal.', tag: 'Art. 75 inc. 22 · M3 pág. 5', hint: 'Están en el bloque fundacional de 1994.', why: 'Originarios 1994 con jerarquía constitucional (M3 pág. 5).' },
        { id: 't2', zone: 'j_ori', text: 'CEDAW (Discriminación contra la Mujer) y Convención sobre los Derechos del Niño', caseText: 'Un juzgado aplica la CEDAW o la Convención Internacional sobre los Derechos del Niño.', tag: 'Art. 75 inc. 22 · M3 pág. 5', hint: '¡No confundir CEDAW (1994) con Belém do Pará (fuera del art. 75 inc. 22)!', why: 'Originarios 1994 (M3 pág. 5).', specialTrap: { zone: 'j_no', msg: '¡Cuidado con el cruce! La que NO tiene jerarquía constitucional es Belém do Pará. La CEDAW SÍ es originaria del art. 75 inc. 22 CN desde 1994.' } },
        { id: 't3', zone: 'j_ori', text: 'PIDCP (+ Protocolo Facultativo), PIDESC, Genocidio y Tortura', caseText: 'Se citan el Pacto Internacional de Derechos Civiles y Políticos (y su Protocolo Facultativo) o la Convención contra la Tortura.', tag: 'Art. 75 inc. 22 · M3 pág. 5', hint: 'Forman parte de las 10 viñetas originarias de 1994.', why: 'Originarios 1994 (M3 pág. 5).' },
        { id: 't4', zone: 'j_ley', text: 'Convención Interamericana sobre Desaparición Forzada de Personas', caseText: 'En una causa por desaparición forzada se aplica la Convención Interamericana sobre Desaparición Forzada de Personas.', tag: 'Ley 24.820 · M3 pág. 5', hint: 'No estaba en el texto de 1994: fue el 1° tratado elevado después por el Congreso.', why: 'Sumado por Ley con jerarquía constitucional (Ley 24.820, M3 pág. 5).' },
        { id: 't5', zone: 'j_ley', text: 'Convención sobre Imprescriptibilidad de Crímenes de Guerra y Lesa Humanidad', caseText: 'En un juicio por crímenes de lesa humanidad se invoca la Convención sobre Imprescriptibilidad de Crímenes de Guerra y Lesa Humanidad.', tag: 'Ley 25.778 · M3 pág. 5', hint: 'Segunda convención sumada después de 1994 por ley del Congreso.', why: 'Sumado por Ley con jerarquía constitucional (Ley 25.778, M3 pág. 5).' },
        { id: 't6', zone: 'j_ley', text: 'Convención sobre los Derechos de las Personas con Discapacidad', caseText: 'Se invoca la Convención sobre los Derechos de las Personas con Discapacidad para garantizar acceso en igualdad de condiciones.', tag: 'Ley 27.044 · M3 pág. 5', hint: 'Aprobada por la ONU en 2006 y elevada al bloque constitucional después de 1994.', why: 'Sumado por Ley con jerarquía constitucional (Ley 27.044, M3 pág. 5).' },
        { id: 't7', zone: 'j_ley', text: 'Convención Interamericana sobre Protección de los Derechos Humanos de las Personas Mayores', caseText: 'Se invoca la Convención Interamericana sobre Protección de los Derechos Humanos de las Personas Mayores.', tag: 'Ley 27.700 · M3 pág. 5', hint: '¡Es la 4ª y más reciente incorporación con jerarquía constitucional en M3 pág. 5!', why: 'Sumado por Ley con jerarquía constitucional (Ley 27.700, M3 pág. 5).' },
        { id: 't8', zone: 'j_no', text: 'Convención de Belém do Pará (Prevenir, Sancionar y Erradicar la Violencia contra la Mujer)', caseText: 'En una causa de violencia contra una mujer se cita la Convención Interamericana «Belém do Pará».', tag: 'Supralegal · M3 págs. 5 y 17 nota 5', hint: '¡Trampa #1 de M3! Es tratado ratificado (superior a leyes), pero no entró al bloque constitucional.', why: 'SIN jerarquía constitucional (tiene jerarquía supralegal, M3 págs. 5 y 17 nota 5).', specialTrap: { zone: 'j_ori', msg: '¡Trampa clásica! La que está en el art. 75 inc. 22 desde 1994 es la CEDAW; Belém do Pará tiene jerarquía superior a las leyes pero NO jerarquía constitucional.' } },
        { id: 't9', zone: 'j_no', text: 'Reglas Mandela y Principios de Bangkok (personas privadas de libertad)', caseText: 'Un juzgado cita las Reglas Mandela o los Principios de Bangkok para condiciones de detención.', tag: 'DIDH · M3 pág. 17 nota 5', hint: 'Son instrumentos del Derecho Internacional de los DD.HH. (DIDH) sin rango constitucional.', why: 'SIN jerarquía constitucional (citados en M3 pág. 17 nota 5).' },
        { id: 't10', zone: 'j_no', text: 'Declaración Americana sobre los Derechos de los Pueblos Indígenas', caseText: 'Se cita la Declaración Americana sobre los derechos de los pueblos indígenas en un reclamo comunitario.', tag: 'DIDH · M3 pág. 17 nota 5', hint: 'No figura en la nómina constitucional de M3 pág. 5.', why: 'SIN jerarquía constitucional (citada como «otros instrumentos del DIDH», M3 pág. 17 nota 5).' }
      ]
    });

    // Juego 3C: Duelo Rápido M3 (4 Casos Mendoza, Enfoque de Derechos, Obligaciones y Principios)
    buildDuelGame('sub-ddhh-duel', 'Duelo Rápido · Casos de Mendoza, Obligaciones y Principios (M3)', [
      { q: '¿En cuál de los 4 casos de Mendoza la Corte IDH condenó a Argentina por violar el derecho al «recurso judicial integral»?', opts: ['Caso Gorigoitia', 'Caso Mendoza y otros', 'Caso Garrido y Baigorria'], ans: 0, exp: 'M3 pág. 13: Caso Gorigoitia (recurso judicial integral) · Mendoza y otros (perpetua a adolescentes) · Garrido y Baigorria (desaparición en Democracia) · Zambrano y Rodríguez (desaparición y ejecución).' },
      { q: '¿Cuál de los 4 casos de Mendoza ante la Corte IDH trató sobre la condena a pena perpetua a adolescentes?', opts: ['Caso Mendoza y otros', 'Caso Zambrano y Rodríguez', 'Caso Gorigoitia'], ans: 0, exp: 'M3 pág. 13: Caso Mendoza y otros — por condenar a pena perpetua a adolescentes que cometieron delitos siendo menores de edad.' },
      { q: '¿Qué diferenciaba a los casos «Garrido y Baigorria» y «Zambrano y Rodríguez» en la reseña de M3 pág. 13?', opts: ['Garrido y Baigorria: desaparición en Democracia · Zambrano y Rodríguez: desaparición y posterior ejecución', 'Ambos fueron por pena perpetua a adolescentes', 'Garrido y Baigorria fue por recurso judicial integral'], ans: 0, exp: 'M3 pág. 13: Garrido y Baigorria (desaparición en Democracia); Zambrano y Rodríguez (desaparición y posterior ejecución).' },
      { q: 'Las autoridades saben que una persona corre un «riesgo real e inmediato» de sufrir daño y omiten actuar. ¿Qué obligación del Estado incumplen (M3 pág. 11)?', opts: ['Obligación de Protección', 'Obligación de Respeto', 'Obligación de Satisfacción'], ans: 0, exp: 'M3 pág. 11: evitar un riesgo real e inmediato del que la autoridad tiene o debería tener conocimiento es el supuesto literal de la Obligación de Protección.' },
      { q: 'Un Estado alega falta de presupuesto para no implementar políticas públicas básicas de salud y alimentación (DESCA). ¿Qué regla rige en M3 pág. 12?', opts: ['La falta de recursos no justifica la falta de acción (Satisfacción)', 'Exime de responsabilidad si el déficit está probado', 'Solo rige para derechos civiles y políticos'], ans: 0, exp: 'M3 pág. 12 (Obligación de Satisfacción): «la falta de recursos no pueden ser interpretados como una justificación para la falta de acción».' },
      { q: 'Si una ley interna argentina reconoce MÁS protección a una persona que un tratado internacional, ¿cuál prevalece por el principio Pro Personae (M3 pág. 7)?', opts: ['Prevalece el derecho interno (por ser más favorable)', 'Siempre prevalece el tratado internacional', 'Prevalece la norma más reciente'], ans: 0, exp: 'M3 pág. 7: el principio pro personae manda aplicar la norma o interpretación más favorable a la persona; si el derecho interno protege más, prevalece.' },
      { q: '¿Qué cambio de lógica propone el «Enfoque de Derechos Humanos» según M3 págs. 18–19?', opts: ['Pasar de personas con necesidades asistidas por un benefactor a titulares de derechos que exigen rendición de cuentas', 'Dejar los conflictos sociales exclusivamente al mercado privado', 'Reemplazar los tribunales por encuestas ciudadanas'], ans: 0, exp: 'M3 pág. 19: el enfoque de derechos deja atrás la lógica asistencial/benefactora y reconoce a las personas como titulares de derechos con poder de exigir rendición de cuentas.' },
      { q: '¿Qué precedente de la CSJN cita M3 pág. 20 como ejemplo paradigmático de Control de Convencionalidad (anulando Obediencia Debida y Punto Final)?', opts: ['Fallo Simón (2005)', 'Caso Velásquez Rodríguez (1988)', 'Caso Garrido y Baigorria'], ans: 0, exp: 'M3 pág. 20 nota 7: Fallo Simón (CSJN, 2005). Velásquez Rodríguez (Corte IDH, 1988) se cita en pág. 12 sobre responsabilidad internacional.' },
      { q: '¿Por qué M3 pág. 16 prefiere «grupos en situación de vulnerabilidad» en lugar de «grupos vulnerables»?', opts: ['Porque la situación es dinámica y modificable, y nace de relaciones sociales/estatales', 'Porque la Constitución prohíbe usar la palabra vulnerable', 'Porque solo aplica a personas menores de edad'], ans: 0, exp: 'M3 pág. 16: «grupos vulnerables» sugiere una condición fija de la víctima; «en situación de vulnerabilidad» subraya que es modificable y atribuible a prácticas discriminatorias.' }
    ]);

    // Juego 4A: Escalera de las 4 Competencias (Maslow · M5 pág. 27 — playSub sin spoilers)
    createBoardGame('sub-atencion-game-maslow', {
      zones: [
        { id: 'm1', title: '1. Incomp. Inconsciente', sub: '«No sé que no sé.»', playSub: 'Etapa 1', accent: '#a63749', tint: '#fdf0f2', border: '#e4aeb7', rule: 'No posee la habilidad y ni siquiera advierte que le falta (ej. no nota que su tono genera ansiedad).' },
        { id: 'm2', title: '2. Incomp. Consciente', sub: '«Ahora sé que no sé.»', playSub: 'Etapa 2', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882', rule: 'Toma conciencia de su carencia tras feedback. Es el punto de partida real del aprendizaje.' },
        { id: 'm3', title: '3. Comp. Consciente', sub: '«Sé que sé, pero me cuesta.»', playSub: 'Etapa 3', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0', rule: 'Ya puede ejecutar la habilidad, pero requiere esfuerzo y atención deliberada para sostenerla.' },
        { id: 'm4', title: '4. Comp. Inconsciente', sub: '«No sé que sé.»', playSub: 'Etapa 4', accent: '#226a4a', tint: '#ebf7f1', border: '#9ed4b8', rule: 'La habilidad se automatizó como hábito profesional; fluye natural e instintivamente.' }
      ],
      cards: [
        { id: 'ms1', zone: 'm1', text: '«No sé que no sé.» — No posee la habilidad ni percibe su carencia', caseText: 'Un agente cumple todos los pasos del trámite pero no advierte en absoluto que su tono seco y cortante genera ansiedad en los ciudadanos.', tag: 'M5 pág. 27', hint: 'Todavía hay un punto ciego total sobre la falla.', why: 'Etapa 1 — Incompetencia Inconsciente (ejemplo literal M5 pág. 27).' },
        { id: 'ms2', zone: 'm1', text: 'Usar jerga llena de arcaísmos convencido de que así se atiende muy bien', caseText: 'Un empleado nuevo entrega notificaciones con frases latinas y siglas sin imaginar que el público no entiende nada.', tag: 'M5 pág. 27', hint: 'No tiene la habilidad ni se dio cuenta de que le falta.', why: 'Etapa 1 — Incompetencia Inconsciente («No sé que no sé.»).' },
        { id: 'ms3', zone: 'm2', text: '«Ahora sé que no sé.» — Punto de partida real del aprendizaje', caseText: 'Tras recibir devolución de su jefe, el agente reconoce: «Me doy cuenta de que necesito mejorar cómo comunico malas noticias».', tag: 'M5 pág. 27', hint: 'Aún no domina la habilidad, pero ya tomó conciencia del déficit.', why: 'Etapa 2 — Incompetencia Consciente («Ahora sé que no sé.», ejemplo literal M5 pág. 27).' },
        { id: 'ms4', zone: 'm2', text: 'Advertir la brecha propia al ver a un compañero contener una crisis', caseText: 'Un agente nota que se bloquea frente a un ciudadano enojado y decide anotarse en un taller de manejo emocional.', tag: 'M5 pág. 27', hint: 'Reconoce su carencia y arranca el aprendizaje.', why: 'Etapa 2 — Incompetencia Consciente.' },
        { id: 'ms5', zone: 'm3', text: '«Sé que sé, pero me cuesta.» — Requiere esfuerzo y atención deliberada', caseText: 'Al atender una consulta difícil, el agente se repite mentalmente: «Tengo que recordar no interrumpir y reflejar sus emociones antes de informar».', tag: 'M5 pág. 27', hint: 'Ya aplica bien la técnica, pero concentrándose a propósito para no olvidarla.', why: 'Etapa 3 — Competencia Consciente («Sé que sé, pero me cuesta.», ejemplo literal M5 pág. 27).', specialTrap: { zone: 'm2', msg: '¡Ojo! En Incompetencia Consciente todavía NO sabe hacerlo. Aquí YA ejecuta la escucha activa, pero con esfuerzo deliberado → COMPETENCIA CONSCIENTE (Etapa 3).' } },
        { id: 'ms6', zone: 'm3', text: 'Traducir escritos a lenguaje claro chequeando cada paso en una lista', caseText: 'Un agente ya sabe redactar en lenguaje claro, pero debe revisar regla por regla su borrador para no volver a la voz pasiva.', tag: 'M5 pág. 27', hint: 'Logra el resultado correcto, pero todavía con esfuerzo consciente.', why: 'Etapa 3 — Competencia Consciente.' },
        { id: 'ms7', zone: 'm4', text: '«No sé que sé.» — Habilidad automatizada como hábito profesional', caseText: 'La empatía, la comunicación clara y la gestión emocional fluyen de manera natural e instintiva en cada interacción del agente.', tag: 'M5 pág. 27', hint: 'Ya es un hábito integrado sin esfuerzo deliberado.', why: 'Etapa 4 — Competencia Inconsciente («No sé que sé.», ejemplo literal M5 pág. 27).', specialTrap: { zone: 'm1', msg: '¡Trampa verbal clásica! «No sé que NO sé» es Etapa 1 (Incompetencia Inconsciente), pero «No sé que SÉ» (automatizado como hábito) es Etapa 4 (COMPETENCIA INCONSCIENTE).' } },
        { id: 'ms8', zone: 'm4', text: 'Mantener calma, postura abierta y lenguaje claro de forma espontánea bajo presión', caseText: 'Sin tener que pensar en ningún checklist, una agente con experiencia contiene con serenidad a una persona angustiada y le resume los 3 pasos siguientes.', tag: 'M5 págs. 27 y 30', hint: 'Nivel de maestría automática.', why: 'Etapa 4 — Competencia Inconsciente («No sé que sé.»).' }
      ]
    });

    // Juego 4B: Ética · Moral · Valores · Conciencia (playSub limpio sin spoilers)
    createBoardGame('sub-atencion-game-etica', {
      zones: [
        { id: 'et_et', title: 'Ética', sub: 'ETHOS · ¿Por qué es bueno o malo?', playSub: '', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0', rule: 'Estudio filosófico y sistemático de la moral (griego ETHOS = carácter); pregunta «¿por qué algo es bueno o malo?».' },
        { id: 'et_mo', title: 'Moral', sub: 'MOS/MORES · ¿Qué debo hacer?', playSub: '', accent: '#0b7274', tint: '#eaf6f6', border: '#9fd4d4', rule: 'Conjunto de reglas y costumbres que una sociedad considera correctas (latín MOS/MORES); pregunta «¿qué debo hacer?».' },
        { id: 'et_va', title: 'Valores', sub: 'Creencias profundas estables', playSub: '', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882', rule: 'Creencias profundas y relativamente estables sobre lo que es importante; orientan prioridades y son fuente interna de motivación.' },
        { id: 'et_co', title: 'Conciencia', sub: '¿Qué debo hacer aquí y ahora?', playSub: '', accent: '#7354a5', tint: '#f3effa', border: '#cfc0e8', rule: 'Función del intelecto práctico que juzga la bondad o maldad de las acciones concretas: «¿qué debo hacer aquí y ahora, en esta situación específica?».' }
      ],
      cards: [
        { id: 'ec1', zone: 'et_et', text: 'Responde: «¿por qué algo es bueno o malo?»', caseText: 'Un equipo judicial analiza filosófica y sistemáticamente los fundamentos y principios que justifican por qué la imparcialidad es un bien.', tag: 'ETHOS · M5 pág. 27', hint: 'No pregunta por la regla sino por el POR QUÉ filosófico.', why: 'Ética (del griego ETHOS = modo de ser o carácter, M5 pág. 27).' },
        { id: 'ec2', zone: 'et_et', text: 'Estudio sistemático de los principios que sustentan nuestras decisiones', caseText: 'En una capacitación institucional se reflexiona sobre el sustento racional de las normas de conducta judicial.', tag: 'M5 pág. 27', hint: 'Es la reflexión sistemática sobre la moral.', why: 'Ética (M5 pág. 27).' },
        { id: 'ec3', zone: 'et_mo', text: 'Responde: «¿qué debo hacer?»', caseText: 'Un conjunto de reglas y costumbres compartidas por la comunidad marca cuál es el comportamiento práctico cotidiano considerado correcto.', tag: 'MOS/MORES · M5 pág. 28', hint: 'Costumbres y normas prácticas sociales.', why: 'Moral (del latín MOS/MORES = costumbre, M5 pág. 28).' },
        { id: 'ec4', zone: 'et_mo', text: 'Guía del comportamiento práctico cotidiano según costumbres sociales', caseText: 'Una norma social arraigada indica que no se debe favorecer a un conocido en la fila de atención.', tag: 'M5 pág. 28', hint: 'Regla social práctica («¿qué debo hacer?»).', why: 'Moral (M5 pág. 28).' },
        { id: 'ec5', zone: 'et_va', text: 'Creencias profundas y relativamente estables sobre lo que es importante', caseText: 'La honestidad y la vocación de servicio operan como convicciones profundas y fuente interna de fortaleza que orientan las prioridades de un agente.', tag: 'M5 pág. 28', hint: 'Son las convicciones personales profundas que motivan desde adentro (parte oculta del iceberg).', why: 'Valores (M5 pág. 28).' },
        { id: 'ec6', zone: 'et_va', text: 'Orientan prioridades y sirven de estándar personal para juzgar situaciones', caseText: 'Ante una sobrecarga de trabajo, las convicciones estables del agente lo llevan a priorizar el trato humano y la probidad.', tag: 'M5 pág. 28', hint: 'Creencias internas duraderas.', why: 'Valores (M5 pág. 28).' },
        { id: 'ec7', zone: 'et_co', text: 'Responde: «¿qué debo hacer aquí y ahora, en esta situación específica?»', caseText: 'Frente a un dilema puntual en la mesa de entradas, el agente usa su intelecto práctico para juzgar si el acto puntual que está por realizar es correcto o no.', tag: 'M5 pág. 28', hint: '¡Palabra clave literal!: «aquí y ahora, en esta situación específica».', why: 'Conciencia (función del intelecto práctico, M5 pág. 28).', specialTrap: { zone: 'et_mo', msg: '¡Trampa clásica de M5! «¿Qué debo hacer?» (en general) es MORAL; «¿qué debo hacer AQUÍ Y AHORA, en esta situación específica?» es CONCIENCIA (pág. 28).' } },
        { id: 'ec8', zone: 'et_co', text: 'Se forma mediante reflexión, experiencia y valores internalizados para juzgar actos concretos', caseText: 'Ante una situación real e irrepetible frente al mostrador, el agente aplica su reflexión y experiencia para discernir qué decisión tomar en ese instante.', tag: 'M5 pág. 28', hint: 'Aplica los valores al juicio práctico del momento concreto.', why: 'Conciencia (M5 pág. 28).', specialTrap: { zone: 'et_et', msg: '¡Fino detalle! La Ética analiza principios generales («¿por qué es bueno o malo?»); discernir qué hacer en un acto puntual aquí y ahora corresponde a CONCIENCIA (pág. 28).' } }
      ]
    });

    // Juego 4C: Duelo Rápido M5 (Casos de Oficina, Mehrabian, Quejas, Idoneidad y Accesibilidad)
    buildDuelGame('sub-atencion-duel', 'Duelo Rápido · Casos de Oficina, Comunicación y Accesibilidad (M5)', [
      { q: 'Según la Regla de Mehrabian (M5 pág. 10), al transmitir actitudes y sentimientos, ¿qué porcentaje corresponde a la comunicación NO verbal (tono + cuerpo)?', opts: ['93% (38% tono de voz + 55% lenguaje corporal)', '55% (solo lenguaje corporal; el tono es verbal)', '62% (55% cuerpo + 7% palabras)'], ans: 0, exp: 'M5 pág. 10: 7% palabras + 38% tono de voz + 55% lenguaje corporal = 93% comunicación no verbal vs. 7% verbal.' },
      { q: 'Un ciudadano llega gritando porque lleva 3 semanas sin respuesta (Caso Práctico 1, M5 pág. 12). ¿Cuál es la intervención correcta?', opts: ['Calma, validar frustración, acción concreta inmediata y límite respetuoso', 'Subir el tono para marcar autoridad institucional', 'Pedirle que vuelva otro día sin verificar su trámite'], ans: 0, exp: 'M5 pág. 12: mantener la calma, no replicar intensidad, validar frustración, ofrecer acción concreta y fijar límite respetuoso («necesito que me hable con respeto para poder asistirle mejor»).' },
      { q: 'Una persona inicia un trámite sucesorio y rompe en llanto por un duelo reciente (Caso Práctico 2, M5 pág. 12). ¿Qué corresponde hacer?', opts: ['Detener momentáneamente el trámite, expresar condolencia, dar tiempo sin apuro y ofrecer agua', 'Acelerar el trámite para que se retire rápido sin preguntar nada', 'Pedirle que vuelva cuando se calme porque hay fila'], ans: 0, exp: 'M5 pág. 12 (Caso Práctico 2): detener el trámite momentáneamente, expresar condolencia, dar tiempo sin apuro, ofrecer agua y aguardar en silencio respetuoso.' },
      { q: 'Un adulto mayor llega asustado pensando que una notificación judicial significa un embargo (Caso Práctico 3, M5 pág. 13). ¿Qué hace el agente?', opts: ['Lee brevemente la notificación, la traduce a palabras sencillas y verifica si tiene preguntas', 'Le responde que consulte a un abogado porque no puede leerle nada', 'Le repite textualmente los términos técnicos de la cédula'], ans: 0, exp: 'M5 pág. 13 (Caso Práctico 3): leer brevemente, traducir a lenguaje claro (ej. es solo citación a audiencia, no habla de embargo) y verificar comprensión.' },
      { q: 'Según el Decálogo de Lenguaje Claro (M5 pág. 10), ¿cuál es la forma correcta de verificar si el ciudadano comprendió?', opts: ['«Para asegurarme de haber sido claro, ¿podría decirme qué pasos seguirá?»', '«¿Entendió todo?»', '«Firme aquí que fue debidamente notificado»'], ans: 0, exp: 'M5 pág. 10 (Regla 9): evitar la pregunta cerrada «¿Entendió?» y usar una pregunta abierta que verifique comprensión real.' },
      { q: 'En el Flujo de Gestión de Quejas (5 pasos, M5 pág. 18), ¿qué principio corresponde al Paso 2 («Registro y Acuse» con número de seguimiento)?', opts: ['Trazabilidad', 'Imparcialidad', 'Mejora continua'], ans: 0, exp: 'M5 págs. 17–18: 1) Recepción Activa (Empatía) · 2) Registro y Acuse (Trazabilidad) · 3) Investigación Objetiva (Imparcialidad) · 4) Comunicación de Resolución (Transparencia) · 5) Cierre y Aprendizaje (Mejora continua).' },
      { q: 'Para material escrito accesible de letra grande (M5 pág. 20), ¿cuál es el tamaño mínimo de fuente y qué ley argentina respalda las pautas WCAG 2.2?', opts: ['Mínimo 14 puntos · Ley 26.653', 'Mínimo 12 puntos · Ley 24.071', 'Mínimo 18 puntos · Ley 27.044'], ans: 0, exp: 'M5 pág. 20: letra grande mínimo 14 puntos; estándares WCAG 2.2 respaldados en Argentina por Ley 26.653 (Ley 24.071 es el Convenio 169 OIT, pág. 22).' },
      { q: 'Un agente maneja bien sus emociones, mantiene autocontrol y tolera la presión laboral sin maltratar. ¿Qué dimensión de Idoneidad Judicial expresa (M5 pág. 25)?', opts: ['Idoneidad Psicofísica', 'Idoneidad de Gestión', 'Idoneidad Ética'], ans: 0, exp: 'M5 pág. 25: la Idoneidad Psicofísica incluye equilibrio psíquico-afectivo, manejo de emociones, autocontrol y tolerancia al estrés.' },
      { q: 'Planificar la agenda de la oficina, coordinar con otras áreas, organizar tiempos y trabajar en equipo corresponde a qué dimensión de Idoneidad Judicial (M5 pág. 25)?', opts: ['Idoneidad de Gestión', 'Idoneidad Científico-Técnica', 'Idoneidad Psicofísica'], ans: 0, exp: 'M5 pág. 25: la Idoneidad de Gestión abarca gestionar procesos, recursos y tiempo, planificación, organización, liderazgo y trabajo en equipo.' },
      { q: 'En los 5 componentes de la Competencia (M5 pág. 24), contar con sistemas informáticos adecuados y respaldo institucional corresponde a:', opts: ['Poder Hacer', 'Saber Hacer', 'Querer Hacer'], ans: 0, exp: 'M5 pág. 24: Poder Hacer = disponibilidad de medios y recursos proporcionados por la organización.' },
      { q: 'En la tabla Derechos Formales vs. Expectativas Humanas (M5 pág. 8), ¿qué expectativa real se corresponde con el «Acceso a la Justicia (Art. 8 CADH)»?', opts: ['Ser Escuchado', 'Orientación Útil', 'Comprensión Real'], ans: 0, exp: 'M5 pág. 8: Acceso a la Justicia ↔ Ser Escuchado · Proceso Debido ↔ Interés Genuino · Tutela Judicial Efectiva ↔ Orientación Útil · Derecho a la Información ↔ Comprensión Real.' }
    ]);
  }

  // ==================== 9. CONTROL GLOBAL (TABS, SUB-TABS, MEMORIA, TECLADO, HASH) ====================
  const viewTabs = Array.from(document.querySelectorAll('.view-tab'));
  const viewPanels = document.querySelectorAll('.view-panel');
  const memBtn = document.getElementById('memoryToggle');
  const revealAllBtn = document.getElementById('revealAllBtn');
  const memCounter = document.getElementById('memCounter');
  const printBtn = document.getElementById('printBtn');
  let memoryMode = false;

  function activeSubPanel() {
    return document.querySelector('.view-panel:not(.hide) .sub-panel:not(.hide)');
  }

  function setSubPanel(viewName, subId, opts) {
    const panel = document.getElementById('view-' + viewName);
    if (!panel) return;
    const btns = panel.querySelectorAll('[data-sub]');
    const subs = panel.querySelectorAll('.sub-panel');
    const target = subId || DEFAULT_SUB_BY_VIEW[viewName];
    activeSubByView[viewName] = target;
    btns.forEach(x => {
      const on = x.dataset.sub === target;
      x.classList.toggle('active', on);
      x.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    subs.forEach(s => s.classList.toggle('hide', s.id !== 'sub-' + target));
    refreshMemory();
    if (target === 'plazos-free' && focusFreeInputFn && (!opts || opts.focus !== false)) focusFreeInputFn();
    if (!opts || opts.sync !== false) syncLabUrl({ push: Boolean(opts && opts.push) });
  }

  function switchView(v, opts) {
    if (!DEFAULT_SUB_BY_VIEW[v]) v = 'plazos';
    activeViewName = v;
    closePopover(false);
    viewTabs.forEach(t => {
      const on = t.dataset.view === v;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    viewPanels.forEach(p => p.classList.toggle('hide', p.id !== 'view-' + v));
    refreshMemory();
    if (!opts || opts.sync !== false) syncLabUrl({ push: Boolean(opts && opts.push) });
  }

  viewTabs.forEach((t, idx) => {
    t.addEventListener('click', () => {
      switchView(t.dataset.view, { push: true });
    });
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + viewTabs.length) % viewTabs.length;
        const nextTab = viewTabs[nextIdx];
        switchView(nextTab.dataset.view, { push: true });
        nextTab.focus();
      }
    });
  });

  document.querySelectorAll('.view-panel').forEach(panel => {
    const viewName = panel.id.replace(/^view-/, '');
    const btns = panel.querySelectorAll('[data-sub]');
    btns.forEach(b => {
      b.setAttribute('aria-pressed', b.classList.contains('active') ? 'true' : 'false');
      b.addEventListener('click', () => {
        closePopover(false);
        setSubPanel(viewName, b.dataset.sub, { push: true });
      });
    });
  });

  function syncMemoryTabIndex() {
    document.querySelectorAll('.k').forEach(k => {
      if (memoryMode) k.setAttribute('tabindex', '0');
      else k.removeAttribute('tabindex');
    });
  }

  function refreshMemory() {
    const sub = activeSubPanel();
    if (!sub) {
      if (memCounter) memCounter.classList.add('hide');
      return;
    }
    // Contar solo los .k visibles (respeta el filtro "Solo tramposos" en Plazos)
    const ks = Array.from(sub.querySelectorAll('.k')).filter(el => el.offsetParent !== null);
    const rev = ks.filter(el => el.classList.contains('revealed'));
    if (memoryMode && ks.length > 0) {
      memCounter.textContent = 'Destapadas ' + rev.length + ' / ' + ks.length;
      memCounter.classList.remove('hide');
    } else {
      memCounter.classList.add('hide');
    }
  }

  document.addEventListener('click', e => {
    if (!memoryMode) return;
    const k = e.target.closest('.k');
    if (k) {
      e.stopPropagation();
      k.classList.toggle('revealed');
      refreshMemory();
    }
  });

  document.addEventListener('keydown', e => {
    if (memoryMode && (e.key === 'Enter' || e.key === ' ')) {
      const k = e.target && e.target.closest && e.target.closest('.k');
      if (k) {
        e.preventDefault();
        k.classList.toggle('revealed');
        refreshMemory();
        return;
      }
    }
    if (e.key === 'Escape') { closePopover(true); return; }
    if (isPopoverOpen()) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
    for (let i = 0; i < interactiveRegistry.length; i++) {
      if (interactiveRegistry[i].isVisible()) {
        if (interactiveRegistry[i].onKey(e)) return;
      }
    }
  });

  function setMemoryMode(on, opts) {
    memoryMode = Boolean(on);
    document.body.classList.toggle('memory-mode', memoryMode);
    if (memBtn) {
      memBtn.classList.toggle('active', memoryMode);
      memBtn.setAttribute('aria-pressed', memoryMode ? 'true' : 'false');
    }
    if (revealAllBtn) revealAllBtn.classList.toggle('hide', !memoryMode);
    if (!memoryMode) document.querySelectorAll('.k.revealed').forEach(x => x.classList.remove('revealed'));
    syncMemoryTabIndex();
    refreshMemory();
    if (!opts || opts.sync !== false) syncLabUrl({ push: false });
  }

  if (memBtn) {
    memBtn.addEventListener('click', () => setMemoryMode(!memoryMode));
  }
  if (revealAllBtn) {
    revealAllBtn.addEventListener('click', () => {
      const sub = activeSubPanel();
      if (sub) sub.querySelectorAll('.k').forEach(x => { if (x.offsetParent !== null) x.classList.add('revealed'); });
      refreshMemory();
    });
  }
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  function applyRoute(parsed, isBoot) {
    isRestoringRoute = true;
    try {
      const segs = parsed.segments || [];
      const p = parsed.params || new URLSearchParams();
      const rawView = (segs[0] || '').toLowerCase();
      const validView = DEFAULT_SUB_BY_VIEW[rawView] ? rawView : 'plazos';
      const subId = resolveSubForView(validView, segs[1] || p.get('sub') || '');

      const wantMem = p.get('mem') === '1';
      if (wantMem !== memoryMode) setMemoryMode(wantMem, { sync: false });

      switchView(validView, { sync: false });
      setSubPanel(validView, subId, { sync: false, focus: !isBoot });

      const ctrl = subControllers[subId];
      if (ctrl && typeof ctrl.applyParams === 'function') {
        ctrl.applyParams(p);
      }
    } finally {
      isRestoringRoute = false;
    }
    if (isBoot && activeViewName === 'casos' && !subControllers['casos-play']) return;
    syncLabUrl({ push: false });
  }

  // Exponer puente limpio para módulos hermanos (ej. casos-m2.js)
  window.M2Labs = {
    registerInteractive: (h) => interactiveRegistry.push(h),
    switchView,
    syncUrl: (opts) => syncLabUrl(opts),
    registerSubController(subKey, ctrl) {
      subControllers[subKey] = ctrl;
      if (window.PJMRoute && activeSubByView[activeViewName] === subKey && typeof ctrl.applyParams === 'function') {
        const parsed = window.PJMRoute.current();
        if (parsed.raw) {
          isRestoringRoute = true;
          try { ctrl.applyParams(parsed.params); } finally { isRestoringRoute = false; }
        }
        syncLabUrl({ push: false });
      }
    }
  };

  // Boot
  buildPlazosVisual();
  buildFreePlazosGame();
  buildSistemasVisual();
  buildDdhhVisual();
  buildAtencionVisual();
  initAllGames();

  if (window.PJMRoute) {
    const initial = window.PJMRoute.current();
    if (initial.raw) applyRoute(initial, true);
    else syncLabUrl({ push: false });
    window.PJMRoute.onChange(parsed => applyRoute(parsed, false));
  }
})();
