'use strict';

(function () {
  const PDF_M2 = 'biblioteca/2026/programa/Concurso-Ingreso-2026-SCJM-Modulo-2-El-Poder-Judicial-de-Mendoza-Material-de-Estudio.pdf';

  // ==================== 6 ESTACIONES VISUALES (SVG PROPIO + LÓGICA MNEMOTÉCNICA) ====================
  const ZONES = [
    {
      id: 'real',
      keyNum: '1',
      tier: 1,
      title: 'La Casa',
      subtitle: 'Domicilio real, legal, especial o social',
      art: 'Art. 68 inc. 1 CPCCyT',
      accent: '#a63749',
      tint: '#fdf0f2',
      border: '#e4aeb7',
      ruleTitle: '¿Cuándo golpeás la puerta física?',
      rule: 'Cuando la persona todavía NO entró al juicio, la citan a comparecer o acaban de trabarle una medida sobre sus bienes.',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 22L24 7l18 15" fill="none" stroke="#a63749" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 20v20h26V20" fill="#ffffff" stroke="#a63749" stroke-width="2.6" stroke-linejoin="round"/><rect x="20" y="27" width="8" height="13" rx="1.5" fill="#fdf0f2" stroke="#a63749" stroke-width="2.2"/><circle cx="26" cy="34" r="1.1" fill="#a63749"/></svg>'
    },
    {
      id: 'mail',
      keyNum: '2',
      tier: 1,
      title: 'El Mail del Litigante',
      subtitle: 'Domicilio electrónico constituido',
      art: 'Art. 68 inc. 2 CPCCyT',
      accent: '#285dab',
      tint: '#edf3fc',
      border: '#b7cef0',
      ruleTitle: '¿Cuándo le escribís directo al litigante?',
      rule: 'En los 4 momentos pesados que la PARTE misma tiene que saber sí o sí: Conciliación, Audiencia Inicial/Final, Sentencia y lo que el Juez mande expresamente.',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="11" width="36" height="26" rx="5" fill="#ffffff" stroke="#285dab" stroke-width="2.8"/><path d="M8 14l16 12 16-12" fill="none" stroke="#285dab" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="38" cy="13" r="5" fill="#285dab"/><text x="38" y="16.5" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">@</text></svg>'
    },
    {
      id: 'procesal',
      keyNum: '3',
      tier: 1,
      title: 'El Maletín del Abogado',
      subtitle: 'Domicilio procesal (trámite técnico)',
      art: 'Art. 68 inc. 3 CPCCyT',
      accent: '#9a6e14',
      tint: '#fff8e6',
      border: '#e3c882',
      ruleTitle: '¿Cuándo va al maletín profesional?',
      rule: 'En todo el oficio técnico del juicio que maneja el abogado: traslados, prueba, peritos, remates, puro derecho, plazos reactivados y causas desparalizadas (además de los 4 del inc. 2).',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M17 14v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" fill="none" stroke="#9a6e14" stroke-width="2.8"/><rect x="6" y="14" width="36" height="25" rx="4.5" fill="#ffffff" stroke="#9a6e14" stroke-width="2.8"/><path d="M6 24h36" stroke="#9a6e14" stroke-width="2.2"/><rect x="20" y="21" width="8" height="6" rx="1.5" fill="#fff8e6" stroke="#9a6e14" stroke-width="2"/></svg>'
    },
    {
      id: 'lista',
      keyNum: '4',
      tier: 2,
      title: 'La Lista Diaria',
      subtitle: 'Notificación simple (web del PJM)',
      art: 'Art. 66 CPCCyT',
      accent: '#0b7274',
      tint: '#eaf6f6',
      border: '#9fd4d4',
      ruleTitle: '¿Cuándo corre automático por Lista?',
      rule: 'En toda providencia común del día a día: queda notificada el día siguiente hábil (EXCEPTO medidas precautorias, que quedan reservadas). No suple la cédula.',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="7" width="28" height="34" rx="4" fill="#ffffff" stroke="#0b7274" stroke-width="2.6"/><rect x="17" y="4" width="14" height="6" rx="2" fill="#0b7274"/><path d="M16 18h16M16 25h16M16 32h11" stroke="#0b7274" stroke-width="2.4" stroke-linecap="round"/></svg>'
    },
    {
      id: 'despacho',
      keyNum: '5',
      tier: 2,
      title: 'El Despacho Oficial',
      subtitle: 'En el Expediente / Remisión digital',
      art: 'Art. 67 CPCCyT',
      accent: '#7354a5',
      tint: '#f3effa',
      border: '#cfc0e8',
      ruleTitle: '¿Cuándo va directo al Despacho?',
      rule: 'Cuando interviene el Ministerio Público (Fiscal, Defensa o Pupilar) o un Funcionario en el expediente. Además, la notificación en el expediente suple a cualquier otro medio.',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 18L24 8l16 10z" fill="#f3effa" stroke="#7354a5" stroke-width="2.6" stroke-linejoin="round"/><path d="M12 19v16M20 19v16M28 19v16M36 19v16" stroke="#7354a5" stroke-width="2.6" stroke-linecap="round"/><rect x="7" y="35" width="34" height="5" rx="2" fill="#7354a5"/></svg>'
    },
    {
      id: 'edictos',
      keyNum: '6',
      tier: 2,
      title: 'Edictos · Colegio · Otros',
      subtitle: 'Boletín, Colegio de Abogados, Carta o Estrados',
      art: 'Arts. 69, 75 y 21 CPCCyT',
      accent: '#1c354a',
      tint: '#e8eff5',
      border: '#b5c6d4',
      ruleTitle: '¿Cuándo usás Edictos, Carta o Estrados?',
      rule: 'Cuando la persona es incierta o de domicilio ignorado (Boletín + web PJM + web Colegio de Abogados 1ª Circ.), cuando el juez autoriza medio alternativo (art. 75) o si no comparece (Estrados).',
      svg: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="9" width="26" height="30" rx="3" fill="#ffffff" stroke="#1c354a" stroke-width="2.6"/><path d="M33 15h6a2 2 0 0 1 2 2v18a4 4 0 0 1-4 4h-4" fill="#e8eff5" stroke="#1c354a" stroke-width="2.4"/><rect x="12" y="14" width="16" height="7" rx="1" fill="#1c354a"/><path d="M12 26h16M12 31h12" stroke="#1c354a" stroke-width="2.2" stroke-linecap="round"/></svg>'
    }
  ];

  // ==================== 22 FICHAS (TEXTO DE LA LEY + CASOS REALES DE JUZGADO) ====================
  const CARDS = [
    // --- 🏠 LA CASA (art. 68 inc. 1) ---
    {
      id: 'r1', tier: 1, zone: 'real',
      text: 'Emplazamiento para estar a derecho y traslado de demanda',
      caseText: 'Ingresó una demanda civil nueva contra una empresa que todavía no se presentó en la causa: hay que correrle traslado.',
      tag: 'Art. 68 inc. 1.a',
      hint: 'Todavía no tiene abogado ni domicilio procesal en el expediente: hay que buscarlo en su puerta física (real/social).',
      why: 'Va a 🏠 La Casa (domicilio real/legal/especial/social): el demandado aún no compareció al juicio, así que hay que notificarlo físicamente.'
    },
    {
      id: 'r2', tier: 1, zone: 'real',
      text: 'Citación a comparendo y a audiencias',
      caseText: 'El juez cita formalmente a una persona a comparendo para que se presente en el juzgado.',
      tag: 'Art. 68 inc. 1.b',
      hint: 'La persona misma debe enterarse en su domicilio de que fue citada a comparendo.',
      why: 'Va a 🏠 La Casa (art. 68 inc. 1.b): la citación a comparendo y a audiencias se notifica al domicilio real/legal/especial/social del litigante.'
    },
    {
      id: 'r3', tier: 1, zone: 'real',
      text: 'Medidas precautorias, una vez cumplidas',
      caseText: 'El banco acaba de confirmar que ya se trabó el embargo preventivo sobre la cuenta del deudor: ahora hay que avisarle.',
      tag: 'Art. 68 inc. 1.c',
      hint: 'Primero se traban en reserva (sin salir en Lista) y recién una vez cumplidas se le avisa al afectado.',
      why: 'Va a 🏠 La Casa (art. 68 inc. 1.c): una vez cumplida/trabada la cautelar (ej. embargo), se notifica al domicilio real del afectado.'
    },

    // --- 📧 EL MAIL DEL LITIGANTE (art. 68 inc. 2) ---
    {
      id: 'm1', tier: 1, zone: 'mail', alsoProcesal: true,
      text: 'Citación a intentar conciliación',
      caseText: 'El juzgado convoca a ambas partes a una instancia para intentar un acuerdo conciliatorio.',
      tag: 'Art. 68 inc. 2.a',
      hint: '¿Quién decide si acepta un acuerdo o no? La parte misma, no solo su abogado.',
      why: 'Va al 📧 Mail del litigante (domicilio electrónico constituido, inc. 2.a): conciliar exige decisión personal de la parte.'
    },
    {
      id: 'm2', tier: 1, zone: 'mail', alsoProcesal: true,
      text: 'Citación a Audiencia Inicial y Audiencia Final',
      caseText: 'El juez fijó la fecha de la Audiencia Final de un juicio civil donde se escuchará la prueba oral.',
      tag: 'Art. 68 inc. 2.b',
      hint: 'Son las 2 audiencias centrales donde el litigante debe comparecer (en Inicial además va a los 3 domicilios por art. 172).',
      why: 'Va al 📧 Mail del litigante (inc. 2.b): la citación a Audiencia Inicial y Final se notifica al domicilio electrónico constituido del litigante.'
    },
    {
      id: 'm3', tier: 1, zone: 'mail', alsoProcesal: true,
      text: 'La Sentencia',
      caseText: 'El juez acaba de firmar la sentencia definitiva que resuelve el fondo del juicio.',
      tag: 'Art. 68 inc. 2.c',
      hint: 'El resultado final del juicio: el propio cliente tiene derecho a recibirlo directo.',
      why: 'Va al 📧 Mail del litigante (inc. 2.c): la sentencia es uno de los 4 actos clave del domicilio electrónico constituido.'
    },
    {
      id: 'm4', tier: 1, zone: 'mail', alsoProcesal: true,
      text: 'Providencia que el Juez mande notificar a domicilio (garantía o celeridad)',
      caseText: 'Para mayor garantía de defensa, el juez ordenó expresamente notificar a domicilio una resolución importante.',
      tag: 'Art. 68 inc. 2.d',
      hint: 'Cuando el Tribunal expresamente ordena avisar para mayor garantía de defensa o rapidez.',
      why: 'Va al 📧 Mail del litigante (inc. 2.d): toda providencia que el Tribunal disponga expresamente notificar a domicilio o por cédula.'
    },

    // --- 💼 EL MALETÍN DEL ABOGADO (art. 68 inc. 3) ---
    {
      id: 'p1', tier: 1, zone: 'procesal',
      text: 'El traslado de todo (excepciones, incidentes, recursos)',
      caseText: 'El demandado planteó un incidente de nulidad y el juez corre traslado a la parte actora para que responda.',
      tag: 'Art. 68 inc. 3.b',
      hint: 'Es un escrito técnico que contesta el abogado dentro del proceso ya abierto.',
      why: 'Va al 💼 Maletín del abogado (domicilio procesal, inc. 3.b): el «traslado de todo» (salvo la demanda inicial, que va a La Casa) es trabajo técnico del letrado.'
    },
    {
      id: 'p2', tier: 1, zone: 'procesal',
      text: 'Autos de admisión de prueba y declaración de puro derecho',
      caseText: 'El juez resuelve que no hay hechos controvertidos y declara la causa «de puro derecho».',
      tag: 'Art. 68 inc. 3.c',
      hint: 'Decide si hay etapa probatoria o si se discute solo derecho: 100% estrategia procesal.',
      why: 'Va al 💼 Maletín del abogado (inc. 3.c): admisión de prueba y declaración de puro derecho definen el paso procesal técnico.'
    },
    {
      id: 'p3', tier: 1, zone: 'procesal',
      text: 'Providencia que pone el expediente «a la oficina» (para conocimiento y alegar)',
      caseText: 'El juzgado saca un decreto poniendo los autos a la oficina para que las partes tomen conocimiento y aleguen.',
      tag: 'Art. 68 inc. 3.d',
      hint: 'Poner autos a la oficina para estudiar el expediente o alegar es jerga pura de abogado.',
      why: 'Va al 💼 Maletín del abogado (inc. 3.d): poner el expediente a la oficina para conocimiento de las partes y para alegar.'
    },
    {
      id: 'p4', tier: 1, zone: 'procesal',
      text: 'Dictámenes periciales, informes contables, martilleros, remate y subastas',
      caseText: 'El perito contador subió su informe al expediente (o se designó martillero con fecha de remate).',
      tag: 'Art. 68 inc. 3.e',
      hint: 'Pericias, contadores, martilleros y subastas necesitan control técnico inmediato (observar/impugnar).',
      why: 'Va al 💼 Maletín del abogado (inc. 3.e): pericias, informes contables, designación de martillero, fecha de remate y subastas realizadas o fracasadas.'
    },
    {
      id: 'p5', tier: 1, zone: 'procesal',
      text: 'Autos o providencias que por disposición expresa de la ley deban notificarse a domicilio',
      caseText: 'Un artículo especial del Código exige que cierto auto dictado en pleno trámite sea notificado a domicilio.',
      tag: 'Art. 68 inc. 3.f',
      hint: 'Cuando una ley específica manda notificar a domicilio dentro del juicio en marcha.',
      why: 'Va al 💼 Maletín del abogado (inc. 3.f): es la cláusula legal general del domicilio procesal.'
    },
    {
      id: 'p6', tier: 1, zone: 'procesal',
      text: 'Toda resolución que fije audiencia y autos dictados de oficio',
      caseText: 'El juez dicta un auto de oficio (sin pedido de partes) dentro de un expediente en trámite.',
      tag: 'Art. 68 inc. 3.g',
      hint: 'Si el juez fija una audiencia o dicta un auto por iniciativa propia, el abogado debe enterarse.',
      why: 'Va al 💼 Maletín del abogado (inc. 3.g): resoluciones que fijan audiencia y autos dictados de oficio por el Tribunal.'
    },
    {
      id: 'p7', tier: 1, zone: 'procesal',
      text: 'Providencia que ordena regir un término suspendido',
      caseText: 'Un plazo que había quedado pausado por un incidente vuelve a correr desde hoy por orden del juez.',
      tag: 'Art. 68 inc. 3.h',
      hint: 'Se reanuda el reloj de un plazo procesal: clave para que no se le venza al abogado.',
      why: 'Va al 💼 Maletín del abogado (inc. 3.h): cuando vuelve a correr un plazo que estaba suspendido, se notifica al domicilio procesal.'
    },
    {
      id: 'p8', tier: 1, zone: 'procesal',
      text: 'Primera providencia tras expediente paralizado (6 meses, art. 59 inc. I)',
      caseText: 'Un expediente que estuvo 7 meses sin movimiento en el archivo acaba de reactivarse con un nuevo decreto.',
      tag: 'Art. 68 inc. 3.i',
      hint: 'El expediente estuvo dormido meses y se reactiva: no alcanza con lista diaria.',
      why: 'Va al 💼 Maletín del abogado (inc. 3.i): al reactivarse un expediente paralizado (6 meses, art. 59), la primera providencia va al domicilio procesal.'
    },

    // --- 📋 LA LISTA DIARIA (art. 66) ---
    {
      id: 'l1', tier: 2, zone: 'lista',
      text: 'Actuaciones y providencias comunes de trámite (notifica al día siguiente hábil; no suple cédula)',
      caseText: 'El juzgado saca un decreto simple agregando un escrito de mero trámite que no requiere cédula.',
      tag: 'Art. 66 CPCCyT',
      hint: 'Es el modo automático y diario de la web del Poder Judicial para todo lo que no pide cédula.',
      why: 'Va a 📋 La Lista Diaria (art. 66): queda notificada al día siguiente hábil (o siguiente si fue feriado) sin otra constancia; no suple la cédula.'
    },
    {
      id: 'l2', tier: 2, zone: 'lista',
      text: 'Excepción de reserva: resoluciones que ordenan medidas precautorias (NO se publican)',
      caseText: 'El juez acaba de ordenar un embargo preventivo pero todavía NO se trabó en el banco: ¿dónde rige su reserva?',
      tag: 'Art. 66 (excepción)',
      hint: 'Si saliera publicada en el registro diario antes de trabarse, el deudor vaciaría las cuentas.',
      why: 'Pertenece a la regla de 📋 La Lista Diaria (art. 66): la lista incluye todo EXCEPTO medidas precautorias, que se reservan hasta trabarse (luego van a La Casa).'
    },

    // --- 🏛️ EL DESPACHO OFICIAL (art. 67) ---
    {
      id: 'd1', tier: 2, zone: 'despacho',
      text: 'Integrantes del Ministerio Público y Funcionarios intervinientes',
      caseText: 'En una causa de Familia debe emitir dictamen la Fiscalía Civil o la Asesoría de NNA.',
      tag: 'Art. 67 CPCCyT',
      hint: 'Fiscales, Defensores y Asesores no reciben cédula común ni lista: reciben el expediente en su oficina.',
      why: 'Va a 🏛️ El Despacho Oficial (art. 67): el Ministerio Público y los Funcionarios son notificados en su Despacho mediante remisión digital.'
    },
    {
      id: 'd2', tier: 2, zone: 'despacho',
      text: 'Notificación «comodín» en el expediente que suple cualquier otro medio previsto',
      caseText: 'Se practica notificación directa en las actuaciones digitales del expediente, reemplazando a cualquier otro medio.',
      tag: 'Art. 67 CPCCyT',
      hint: 'Cuando se notifica directo en las actuaciones del expediente, reemplaza a todas las demás (incluso la cédula).',
      why: 'Va a 🏛️ El Despacho / Expediente (art. 67): la notificación en el expediente suple las que debieran practicarse por cualquier otro medio.'
    },

    // --- 📰 EDICTOS · COLEGIO DE ABOGADOS · OTROS (arts. 69, 75 y 21) ---
    {
      id: 'e1', tier: 2, zone: 'edictos',
      text: 'Personas inciertas o de ignorado domicilio',
      caseText: 'En una sucesión o juicio hay posibles herederos o demandados cuyo paradero y domicilio se desconocen por completo.',
      tag: 'Art. 69 CPCCyT · Boletín + PJM + Colegio Abogados',
      hint: 'No sabés dónde vive ni quién es: hay que publicarlo en Boletín Oficial, web del PJM y web del Colegio de Abogados (1ª Circ.).',
      why: 'Va a 📰 Edictos (art. 69): para personas inciertas o domicilio ignorado; se publica en Boletín Oficial, web del PJM y web del Colegio de Abogados y Procuradores de la 1ª Circ.'
    },
    {
      id: 'e2', tier: 2, zone: 'edictos',
      text: 'Reemplazo con autorización del Juez: telegrama colacionado, carta documento o acta notarial',
      caseText: 'El abogado pide permiso al juez para notificar por carta documento o acta notarial en lugar del medio común.',
      tag: 'Art. 75 CPCCyT',
      hint: 'Medios postales, telegráficos o notariales a pedido del interesado y autorizados por el Tribunal.',
      why: 'Va a 📰 Edictos / Otros medios (art. 75): a pedido de parte y con autorización judicial, toda notificación puede reemplazarse por telegrama colacionado, carta documento o acta notarial.'
    },
    {
      id: 'e3', tier: 2, zone: 'edictos',
      text: 'Demandado en Apremio que NO comparece ni fija domicilio',
      caseText: 'Notificaron un apremio tributario pero el deudor nunca se presentó ni constituyó domicilio legal en el juicio.',
      tag: 'Art. 21 CPCCyT · Estrados (M2 pág. 51)',
      hint: 'Si alguien no se presenta ni constituye domicilio procesal, las notificaciones quedan en el propio Juzgado (Estrados).',
      why: 'Va a 📰 Edictos / Estrados (art. 21, M2 pág. 51): si el ejecutado no comparece ni fija domicilio, queda notificado en los Estrados del Tribunal.'
    }
  ];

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

  function initNotificationsGame() {
    const root = document.getElementById('notifApp');
    if (!root) return;

    let mode = 'study';       // 'study' | 'play'
    let scope = 'art68';      // 'art68' (3 zonas, 15 fichas) | 'all' (6 zonas, 22 fichas)
    let deck = 'law';         // 'law' (texto CPCCyT) | 'cases' (casos reales de juzgado)
    let playView = 'deck';    // 'deck' (de a 1 carta + teclas 1-6) | 'tray' (bandeja abierta drag & drop)
    let hideRules = false;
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
    let feedback = { kind: 'info', msg: 'Mirá la regla mnemotécnica de cada estación y, cuando te sientas listo, tocá «🎮 Sacar todo y jugar».' };

    function activeZones() {
      return scope === 'art68' ? ZONES.filter(z => z.tier === 1) : ZONES;
    }
    function activeCards() {
      return scope === 'art68' ? CARDS.filter(c => c.tier === 1) : CARDS;
    }
    function cardById(id) {
      return CARDS.find(c => c.id === id);
    }
    function zoneById(id) {
      return ZONES.find(z => z.id === id);
    }
    function cardLabel(c) {
      return deck === 'cases' ? c.caseText : c.text;
    }

    function syncNotifUrl(opts) {
      if (window.EstructuraRoute && window.EstructuraRoute.isActiveView('notifications')) {
        window.EstructuraRoute.sync(opts);
      }
    }

    function resetStudy(opts) {
      mode = 'study';
      isMissedRound = false;
      selectedId = null;
      dragId = null;
      tray = [];
      placed = {};
      activeZones().forEach(z => { placed[z.id] = []; });
      activeCards().forEach(c => { placed[c.zone].push(c.id); });
      feedback = {
        kind: 'info',
        msg: '📖 Modo Estudiar (' + (deck === 'cases' ? 'Casos de juzgado' : 'Texto del Código') + '): hacé clic en cualquier ficha para ver el porqué, o tocá «🎮 Sacar todo y jugar».'
      };
      render();
      if (!opts || opts.sync !== false) syncNotifUrl({ push: Boolean(opts && opts.push) });
    }

    function startGame(onlyIds, opts) {
      mode = 'play';
      selectedId = null;
      dragId = null;
      firstTryOk = 0;
      triedIds = new Set();
      missedIds = new Set();
      streak = 0;
      maxStreak = 0;
      placed = {};
      activeZones().forEach(z => { placed[z.id] = []; });

      if (Array.isArray(onlyIds) && onlyIds.length > 0) {
        isMissedRound = true;
        tray = shuffle(onlyIds);
        roundTotal = tray.length;
        // Pre-colocar las que ya sabía para que el tablero muestre el contexto
        activeCards().forEach(c => {
          if (!onlyIds.includes(c.id)) placed[c.zone].push(c.id);
        });
        feedback = { kind: 'warn', msg: '🎯 Repaso quirúrgico: vamos a reubicar SOLO las ' + tray.length + ' notificaciones que dudaste.' };
      } else {
        isMissedRound = false;
        tray = shuffle(activeCards().map(c => c.id));
        roundTotal = tray.length;
        feedback = {
          kind: 'info',
          msg: playView === 'deck'
            ? '🃏 Modo Mazo: leé la carta y tocá su casilla destino (o apretá las teclas 1 a ' + activeZones().length + ' en el teclado).'
            : '🎮 ¡Todas las notificaciones salieron de su lugar! Arrastrá cada ficha a su destino o hacé clic en la ficha y luego en su casilla.'
        };
      }
      selectedId = tray[0] || null;
      render();
      if (!opts || opts.sync !== false) syncNotifUrl({ push: Boolean(opts && opts.push) });
    }

    function attemptPlace(cardId, targetZoneId) {
      if (mode !== 'play' || !cardId) return;
      const card = cardById(cardId);
      const target = zoneById(targetZoneId);
      if (!card || !target) return;
      if (!tray.includes(cardId)) return;

      // Caso especial jurídico: inc. 2 (Mail) también entra por inc. 3.a en Maletín
      if (card.alsoProcesal && targetZoneId === 'procesal') {
        feedback = {
          kind: 'warn',
          msg: '⚡ ¡Casi! Este acto TAMBIÉN llega al Maletín (por el art. 68 inc. 3.a), pero su marca de examen es que entra en 📧 El Mail del Litigante (inc. 2). ¡Llevala al Mail (tecla 2)!'
        };
        render();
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
          const pct = Math.round((firstTryOk / roundTotal) * 100);
          feedback = {
            kind: 'ok',
            msg: '🏆 ¡Ronda completa! Ubicaste las ' + roundTotal + ' notificaciones · 1.º intento: ' + firstTryOk + '/' + roundTotal + ' (' + pct + '%) · Mejor racha: ' + maxStreak + '.'
          };
        } else {
          feedback = { kind: 'ok', msg: '✅ ¡Exacto! ' + card.why };
        }
        render();
      } else {
        triedIds.add(cardId);
        missedIds.add(cardId);
        streak = 0;
        feedback = {
          kind: 'err',
          msg: '❌ No va en «' + target.title + '». Pista lógica: ' + card.hint
        };
        render();
        const zEl = root.querySelector('.notif-zone[data-zone="' + targetZoneId + '"]');
        if (zEl) {
          zEl.classList.remove('zone-shake');
          void zEl.offsetWidth;
          zEl.classList.add('zone-shake');
        }
      }
    }

    function showHint() {
      const id = selectedId || tray[0];
      if (!id) return;
      const card = cardById(id);
      if (!card) return;
      feedback = { kind: 'warn', msg: '💡 Pista lógica: ' + card.hint };
      render();
    }

    function render() {
      const zones = activeZones();
      const doneInRound = roundTotal - tray.length;
      const isWin = mode === 'play' && tray.length === 0;

      let html = '';

      // 1. Barra de control superior
      html += '<div class="notif-toolbar">';
      html += '  <div class="notif-selectors">';
      html += '    <div class="notif-scope-group">';
      html += '      <span class="pills-label">Tablero:</span>';
      html += '      <button type="button" class="pill' + (scope === 'art68' ? ' active' : '') + '" data-scope="art68">🎯 Solo Art. 68 (3 destinos · 15)</button>';
      html += '      <button type="button" class="pill' + (scope === 'all' ? ' active' : '') + '" data-scope="all">🌐 Completo (6 destinos · 22)</button>';
      html += '    </div>';
      html += '    <div class="notif-scope-group">';
      html += '      <span class="pills-label">Baraja:</span>';
      html += '      <button type="button" class="pill' + (deck === 'law' ? ' active' : '') + '" data-deck="law">📜 Texto del Código</button>';
      html += '      <button type="button" class="pill' + (deck === 'cases' ? ' active' : '') + '" data-deck="cases">⚖️ Casos de Juzgado</button>';
      html += '    </div>';
      html += '  </div>';
      html += '  <div class="notif-actions">';
      if (mode === 'study') {
        html += '    <button type="button" class="tool-btn primary" id="notifStartBtn">🎮 Sacar todo y jugar</button>';
      } else {
        html += '    <button type="button" class="tool-btn" id="notifViewToggle" title="Cambiar entre 1 carta a la vez o todas abiertas para arrastrar">' + (playView === 'deck' ? '📬 Ver todas (arrastrar)' : '🃏 Modo mazo (de a 1)') + '</button>';
        html += '    <button type="button" class="tool-btn" id="notifHintBtn"' + (isWin ? ' disabled' : '') + ' title="Atajo: tecla H">💡 Pista</button>';
        html += '    <button type="button" class="tool-btn' + (hideRules ? ' active' : '') + '" id="notifHideRulesBtn" aria-pressed="' + (hideRules ? 'true' : 'false') + '">' + (hideRules ? '👁️ Mostrar reglas' : '🙈 Ocultar reglas') + '</button>';
        html += '    <button type="button" class="tool-btn" id="notifResetBtn">🔄 Mezclar</button>';
        html += '    <button type="button" class="tool-btn" id="notifStudyBtn">📖 Ver resuelto</button>';
      }
      html += '    <a class="flow-tag flow-tag-link" href="' + PDF_M2 + '#page=16" target="_blank" rel="noopener">PDF M2 pág. 16 ↗</a>';
      html += '  </div>';
      html += '</div>';

      // 2. Barra de estado / feedback
      const fbCls = feedback.kind === 'ok' ? 'state-ok' : feedback.kind === 'err' ? 'state-err' : feedback.kind === 'warn' ? 'state-warn' : '';
      html += '<div class="notif-feedback ' + fbCls + '" role="status" aria-live="polite">';
      html += '  <div class="notif-fb-text">' + esc(feedback.msg) + '</div>';
      if (mode === 'play') {
        html += '  <div class="notif-stats">';
        html += '    <span class="challenge-score">' + (isMissedRound ? 'Repaso: ' : 'Ubicadas: ') + doneInRound + ' / ' + roundTotal + '</span>';
        html += '    <span class="challenge-score">Racha: ' + streak + '</span>';
        html += '  </div>';
      }
      html += '</div>';

      // 3. Bandeja / Mazo en modo juego
      if (mode === 'play') {
        html += '<div class="notif-tray">';
        if (isWin) {
          html += '<div class="notif-win-box">';
          html += '  <h3>🏆 ¡Excelente! Completaste esta ronda</h3>';
          if (missedIds.size > 0) {
            const missedNames = Array.from(missedIds).map(id => {
              const c = cardById(id);
              return '• ' + esc(cardLabel(c)) + ' → <strong>' + esc(zoneById(c.zone).title) + '</strong> (' + esc(c.tag) + ')';
            }).join('<br>');
            html += '  <p class="notif-win-review"><strong>Las ' + missedIds.size + ' que dudaste:</strong><br>' + missedNames + '</p>';
          } else {
            html += '  <p class="notif-win-review">¡Puntaje perfecto 100% al primer intento! No te falló ni una.</p>';
          }
          html += '  <div class="notif-win-btns">';
          if (missedIds.size > 0) {
            html += '    <button type="button" class="tool-btn primary" id="notifWinMissed">🎯 Rejugar solo las ' + missedIds.size + ' que dudé</button>';
          }
          html += '    <button type="button" class="tool-btn' + (missedIds.size === 0 ? ' primary' : '') + '" id="notifWinReplay">🔄 Jugar ronda completa</button>';
          if (deck === 'law') {
            html += '    <button type="button" class="tool-btn" id="notifWinCases">⚖️ Probar con Casos de Juzgado</button>';
          }
          if (scope === 'art68') {
            html += '    <button type="button" class="tool-btn" id="notifWinFull">🌐 Subir a 6 destinos</button>';
          }
          html += '  </div>';
          html += '</div>';
        } else if (playView === 'deck') {
          const curId = selectedId || tray[0];
          const cur = cardById(curId);
          html += '<div class="notif-deck-stage">';
          html += '  <div class="notif-deck-meta">';
          html += '    <span class="notif-deck-badge">' + (deck === 'cases' ? '⚖️ Caso de juzgado' : '📜 Regla CPCCyT') + ' · Carta ' + (doneInRound + 1) + ' de ' + roundTotal + '</span>';
          html += '    <span class="notif-deck-kbd">Tocá la casilla abajo, arrastrá esta carta o apretá tecla <b>1–' + zones.length + '</b> (<b>H</b> = pista)</span>';
          html += '  </div>';
          html += '  <div class="notif-deck-card" draggable="true" data-card="' + esc(curId) + '">';
          html += '    <span class="notif-chip-grip" aria-hidden="true">⋮⋮</span>';
          html += '    <p>' + esc(cardLabel(cur)) + '</p>';
          html += '  </div>';
          html += '</div>';
        } else {
          html += '<div class="notif-tray-head">';
          html += '  <strong>📬 Notificaciones por ubicar (' + tray.length + ' restantes)</strong>';
          html += '  <span>Arrastrá una ficha a su casilla o hacé clic para seleccionarla + clic en el destino (teclas 1–' + zones.length + ')</span>';
          html += '</div>';
          html += '<div class="notif-tray-cards">';
          tray.forEach(id => {
            const c = cardById(id);
            const isSel = selectedId === id;
            html += '<button type="button" class="notif-chip' + (isSel ? ' selected' : '') + '" draggable="true" data-card="' + esc(id) + '">';
            html += '  <span class="notif-chip-grip" aria-hidden="true">⋮⋮</span>';
            html += '  <span>' + esc(cardLabel(c)) + '</span>';
            html += '</button>';
          });
          html += '</div>';
        }
        html += '</div>';
      }

      // 4. Tablero de estaciones
      html += '<div class="notif-board cols-3">';
      zones.forEach(z => {
        const list = placed[z.id] || [];
        const expectedCount = activeCards().filter(c => c.zone === z.id).length;
        const canDropClick = mode === 'play' && (selectedId || tray[0]) && tray.length > 0;
        html += '<section class="notif-zone' + (canDropClick ? ' clickable-drop' : '') + '" data-zone="' + esc(z.id) + '" style="--z-accent:' + z.accent + ';--z-tint:' + z.tint + ';--z-border:' + z.border + ';">';
        html += '  <header class="notif-zone-head">';
        html += '    <div class="notif-zone-icon">' + z.svg + '</div>';
        html += '    <div class="notif-zone-meta">';
        html += '      <div class="notif-zone-top">';
        html += '        <h3>' + (mode === 'play' ? '<kbd class="notif-kbd">' + z.keyNum + '</kbd> ' : '') + esc(z.title) + '</h3>';
        html += '        <span class="notif-zone-count">' + list.length + ' / ' + expectedCount + '</span>';
        html += '      </div>';
        html += '      <div class="notif-zone-sub">' + esc(z.subtitle) + '</div>';
        html += '      <span class="notif-zone-art">' + esc(z.art) + '</span>';
        html += '    </div>';
        html += '  </header>';

        if (!(mode === 'play' && hideRules)) {
          html += '  <div class="notif-zone-rule">';
          html += '    <strong>' + esc(z.ruleTitle) + '</strong> ' + esc(z.rule);
          html += '  </div>';
        }

        html += '  <div class="notif-zone-body">';
        if (list.length === 0) {
          html += '    <div class="notif-drop-empty">' + (canDropClick ? 'Clic aquí (o tecla ' + z.keyNum + ') / soltá la carta' : 'Arrastrá aquí las notificaciones que correspondan') + '</div>';
        } else {
          list.forEach(id => {
            const c = cardById(id);
            html += '    <button type="button" class="notif-placed-card" data-placed-card="' + esc(id) + '">';
            html += '      <span class="notif-placed-text">' + esc(cardLabel(c)) + '</span>';
            html += '      <span class="notif-placed-tag">' + esc(c.tag) + '</span>';
            html += '    </button>';
          });
        }
        html += '  </div>';
        html += '</section>';
      });
      html += '</div>';

      // 5. Tarjetas fijas inferiores: 3 Trampas de Oro (3 Audiencias + Audiencia Inicial triple + Cédula/SINEJ)
      html += '<div class="notif-traps-grid cols-3">';
      html += '  <div class="notif-trap-box trap-red">';
      html += '    <b>⚠️ Trampa de las 3 «Audiencias» (Art. 68)</b>';
      html += '    <p>• <strong>🏠 Casa (inc. 1.b):</strong> <em>«Citación a comparendo y a audiencias»</em>.<br>• <strong>📧 Mail (inc. 2.b):</strong> <em>«Citación a Audiencia Inicial y Audiencia Final»</em>.<br>• <strong>💼 Maletín (inc. 3.g):</strong> <em>«Toda resolución que fije audiencia y autos de oficio»</em>.</p>';
      html += '  </div>';
      html += '  <div class="notif-trap-box">';
      html += '    <b>⚡ Super-trampa · Audiencia Inicial (art. 172 · M2 pág. 8)</b>';
      html += '    <p>La Audiencia Inicial se notifica a <strong>LOS TRES domicilios a la vez</strong>: por cédula al <strong>🏠 domicilio real</strong>, a la <strong>📧 dirección electrónica de los litigantes</strong> y al <strong>💼 domicilio procesal electrónico</strong>.</p>';
      html += '  </div>';
      html += '  <div class="notif-trap-box">';
      html += '    <b>📄 Requisitos de toda Cédula y SINEJ (M2 págs. 17 y 35)</b>';
      html += '    <p>Confeccionada por el receptor con: <strong>lugar, fecha, número y carátula, domicilio con naturaleza y resolución</strong> (si es auto o sentencia: <strong>parte dispositiva</strong>). Sistema propiedad del PJM y <strong>auditable (SINEJ)</strong>.</p>';
      html += '  </div>';
      html += '</div>';

      root.innerHTML = html;
      bindEvents();
    }

    function bindEvents() {
      root.querySelectorAll('[data-scope]').forEach(btn => {
        btn.addEventListener('click', () => {
          scope = btn.dataset.scope;
          if (mode === 'play') startGame();
          else resetStudy();
        });
      });

      root.querySelectorAll('[data-deck]').forEach(btn => {
        btn.addEventListener('click', () => {
          deck = btn.dataset.deck;
          if (mode === 'play') startGame();
          else resetStudy();
        });
      });

      const startBtn = root.querySelector('#notifStartBtn');
      if (startBtn) startBtn.addEventListener('click', () => startGame(null, { push: true }));
      const resetBtn = root.querySelector('#notifResetBtn');
      if (resetBtn) resetBtn.addEventListener('click', () => startGame());
      const studyBtn = root.querySelector('#notifStudyBtn');
      if (studyBtn) studyBtn.addEventListener('click', () => resetStudy({ push: true }));
      const hintBtn = root.querySelector('#notifHintBtn');
      if (hintBtn) hintBtn.addEventListener('click', showHint);
      const viewBtn = root.querySelector('#notifViewToggle');
      if (viewBtn) viewBtn.addEventListener('click', () => {
        playView = playView === 'deck' ? 'tray' : 'deck';
        selectedId = tray[0] || null;
        render();
        syncNotifUrl({ push: false });
      });
      const hideBtn = root.querySelector('#notifHideRulesBtn');
      if (hideBtn) hideBtn.addEventListener('click', () => { hideRules = !hideRules; render(); syncNotifUrl({ push: false }); });

      const winMissed = root.querySelector('#notifWinMissed');
      if (winMissed) winMissed.addEventListener('click', () => startGame(Array.from(missedIds)));
      const winReplay = root.querySelector('#notifWinReplay');
      if (winReplay) winReplay.addEventListener('click', () => startGame());
      const winCases = root.querySelector('#notifWinCases');
      if (winCases) winCases.addEventListener('click', () => { deck = 'cases'; startGame(); });
      const winFull = root.querySelector('#notifWinFull');
      if (winFull) winFull.addEventListener('click', () => { scope = 'all'; startGame(); });

      // Fichas arrastrables (en bandeja o carta del mazo)
      root.querySelectorAll('[data-card]').forEach(el => {
        const id = el.dataset.card;
        if (el.classList.contains('notif-chip')) {
          el.addEventListener('click', () => {
            selectedId = id;
            const c = cardById(id);
            feedback = { kind: 'info', msg: 'Seleccionada: «' + cardLabel(c) + '». Tocá o soltala en su estación (o teclas 1–' + activeZones().length + ').' };
            render();
          });
        }
        el.addEventListener('dragstart', e => {
          dragId = id;
          selectedId = id;
          el.classList.add('dragging');
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', id);
          }
        });
        el.addEventListener('dragend', () => {
          el.classList.remove('dragging');
          dragId = null;
          root.querySelectorAll('.notif-zone').forEach(z => z.classList.remove('drag-over'));
        });
      });

      // Zonas de destino (dragover/drop + clic)
      root.querySelectorAll('.notif-zone').forEach(zEl => {
        const zId = zEl.dataset.zone;
        zEl.addEventListener('dragover', e => {
          if (mode !== 'play') return;
          e.preventDefault();
          zEl.classList.add('drag-over');
        });
        zEl.addEventListener('dragleave', e => {
          if (!zEl.contains(e.relatedTarget)) zEl.classList.remove('drag-over');
        });
        zEl.addEventListener('drop', e => {
          if (mode !== 'play') return;
          e.preventDefault();
          zEl.classList.remove('drag-over');
          const id = dragId || (e.dataTransfer ? e.dataTransfer.getData('text/plain') : '');
          attemptPlace(id, zId);
        });
        zEl.addEventListener('click', e => {
          if (mode !== 'play') return;
          if (e.target.closest('.notif-placed-card')) return;
          const id = selectedId || tray[0];
          if (id) attemptPlace(id, zId);
        });
      });

      // Clic en ficha ya colocada muestra su explicación exacta
      root.querySelectorAll('.notif-placed-card').forEach(el => {
        el.addEventListener('click', e => {
          e.stopPropagation();
          const c = cardById(el.dataset.placedCard);
          if (!c) return;
          feedback = { kind: 'info', msg: '📌 ' + c.why };
          render();
        });
      });
    }

    // Atajos de teclado (1–6 para ubicar carta activa, H para pista) solo si la pestaña 5 está visible
    document.addEventListener('keydown', e => {
      const panel = document.getElementById('view-notifications');
      if (!panel || panel.classList.contains('hide') || mode !== 'play' || tray.length === 0) return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        showHint();
        return;
      }
      const zones = activeZones();
      const idx = parseInt(e.key, 10) - 1;
      if (!Number.isNaN(idx) && idx >= 0 && idx < zones.length) {
        e.preventDefault();
        const curId = selectedId || tray[0];
        if (curId) attemptPlace(curId, zones[idx].id);
      }
    });

    resetStudy({ sync: false });

    if (window.EstructuraRoute) {
      window.EstructuraRoute.register('notifications', {
        getState() {
          return {
            segments: ['notificaciones'],
            params: {
              modo: mode === 'play' ? 'jugar' : null,
              tablero: scope !== 'art68' ? scope : null,
              baraja: deck !== 'law' ? deck : null,
              vista: (mode === 'play' && playView !== 'deck') ? playView : null,
              reglas: (mode === 'play' && hideRules) ? '0' : null
            }
          };
        },
        applyState(parsed) {
          const p = parsed.params || new URLSearchParams();
          const wantScope = p.get('tablero');
          scope = (wantScope === 'all' || wantScope === 'art68') ? wantScope : 'art68';
          const wantDeck = p.get('baraja');
          deck = (wantDeck === 'cases' || wantDeck === 'law') ? wantDeck : 'law';
          const wantView = p.get('vista');
          playView = (wantView === 'tray' || wantView === 'deck') ? wantView : 'deck';
          hideRules = p.get('reglas') === '0';
          const wantMode = p.get('modo');
          if (wantMode === 'jugar' || wantMode === 'play') {
            startGame(null, { sync: false });
          } else {
            resetStudy({ sync: false });
          }
        }
      });
    }
  }

  window.addEventListener('DOMContentLoaded', initNotificationsGame);
})();
