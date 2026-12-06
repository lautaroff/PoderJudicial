'use strict';

(function () {
  const PDF_M2 = 'biblioteca/2026/programa/Concurso-Ingreso-2026-SCJM-Modulo-2-El-Poder-Judicial-de-Mendoza-Material-de-Estudio.pdf';

  // ==================== 6 ESTACIONES VISUALES (SVG PROPIO + LÓGICA MNEMOTÉCNICA) ====================
  const ZONES = [
    {
      id: 'real',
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

  // ==================== 22 FICHAS AUDITADAS 100% CONTRA M2 PÁGS. 15–17 Y 51 ====================
  const CARDS = [
    // --- 🏠 LA CASA (art. 68 inc. 1) ---
    {
      id: 'r1', tier: 1, zone: 'real',
      text: 'Emplazamiento para estar a derecho y traslado de demanda',
      tag: 'Art. 68 inc. 1.a',
      hint: 'Todavía no tiene abogado ni domicilio procesal en el expediente: hay que buscarlo en persona.',
      why: 'Va a 🏠 La Casa (domicilio real/legal/especial/social): el demandado aún no compareció al juicio, así que hay que notificarlo físicamente.'
    },
    {
      id: 'r2', tier: 1, zone: 'real',
      text: 'Citación a comparendo y a audiencias',
      tag: 'Art. 68 inc. 1.b',
      hint: 'La persona misma debe enterarse de que tiene que presentarse.',
      why: 'Va a 🏠 La Casa (art. 68 inc. 1.b): la citación a comparendo y a audiencias se notifica al domicilio real/legal/especial/social del litigante.'
    },
    {
      id: 'r3', tier: 1, zone: 'real',
      text: 'Medidas precautorias, una vez cumplidas',
      tag: 'Art. 68 inc. 1.c',
      hint: 'Primero se traban en reserva (sin salir en Lista) y recién después se le avisa al afectado.',
      why: 'Va a 🏠 La Casa (art. 68 inc. 1.c): una vez cumplida/trabada la cautelar (ej. embargo), se notifica al domicilio real del afectado.'
    },

    // --- 📧 EL MAIL DEL LITIGANTE (art. 68 inc. 2) ---
    {
      id: 'm1', tier: 1, zone: 'mail', alsoProcesal: true,
      text: 'Citación a intentar conciliación',
      tag: 'Art. 68 inc. 2.a',
      hint: '¿Quién decide si acepta un acuerdo o no? La parte misma, no solo su abogado.',
      why: 'Va al 📧 Mail del litigante (domicilio electrónico constituido, inc. 2.a): conciliar exige decisión personal de la parte.'
    },
    {
      id: 'm2', tier: 1, zone: 'mail', alsoProcesal: true,
      text: 'Citación a Audiencia Inicial y Audiencia Final',
      tag: 'Art. 68 inc. 2.b',
      hint: 'Son las 2 audiencias centrales donde el litigante debe comparecer (en Inicial además va a los 3 domicilios por art. 172).',
      why: 'Va al 📧 Mail del litigante (inc. 2.b): la citación a Audiencia Inicial y Final se notifica al domicilio electrónico constituido del litigante.'
    },
    {
      id: 'm3', tier: 1, zone: 'mail', alsoProcesal: true,
      text: 'La Sentencia',
      tag: 'Art. 68 inc. 2.c',
      hint: 'El resultado final del juicio: el propio cliente tiene derecho a recibirlo directo.',
      why: 'Va al 📧 Mail del litigante (inc. 2.c): la sentencia es uno de los 4 actos clave del domicilio electrónico constituido.'
    },
    {
      id: 'm4', tier: 1, zone: 'mail', alsoProcesal: true,
      text: 'Providencia que el Juez mande notificar a domicilio (garantía o celeridad)',
      tag: 'Art. 68 inc. 2.d',
      hint: 'Cuando el Tribunal expresamente ordena avisar para mayor garantía de defensa o rapidez.',
      why: 'Va al 📧 Mail del litigante (inc. 2.d): toda providencia que el Tribunal disponga expresamente notificar a domicilio o por cédula.'
    },

    // --- 💼 EL MALETÍN DEL ABOGADO (art. 68 inc. 3) ---
    {
      id: 'p1', tier: 1, zone: 'procesal',
      text: 'El traslado de todo (excepciones, incidentes, recursos)',
      tag: 'Art. 68 inc. 3.b',
      hint: 'Es un escrito técnico que contesta el abogado dentro del proceso ya abierto.',
      why: 'Va al 💼 Maletín del abogado (domicilio procesal, inc. 3.b): el «traslado de todo» (salvo la demanda inicial, que va a La Casa) es trabajo técnico del letrado.'
    },
    {
      id: 'p2', tier: 1, zone: 'procesal',
      text: 'Autos de admisión de prueba y declaración de puro derecho',
      tag: 'Art. 68 inc. 3.c',
      hint: 'Decide si hay etapa probatoria o si se discute solo derecho: 100% estrategia procesal.',
      why: 'Va al 💼 Maletín del abogado (inc. 3.c): admisión de prueba y puro derecho definen el paso procesal técnico.'
    },
    {
      id: 'p3', tier: 1, zone: 'procesal',
      text: 'Providencia que pone el expediente «a la oficina» (para conocimiento y alegar)',
      tag: 'Art. 68 inc. 3.d',
      hint: 'Poner autos a la oficina para estudiar el expediente o alegar es jerga pura de abogado.',
      why: 'Va al 💼 Maletín del abogado (inc. 3.d): poner el expediente a la oficina para conocimiento de las partes y para alegar.'
    },
    {
      id: 'p4', tier: 1, zone: 'procesal',
      text: 'Dictámenes periciales, informes contables, martilleros, remate y subastas',
      tag: 'Art. 68 inc. 3.e',
      hint: 'Pericias, contadores y subastas necesitan control técnico inmediato (observar/impugnar).',
      why: 'Va al 💼 Maletín del abogado (inc. 3.e): pericias, informes contables, designación de martillero, fecha de remate y subastas realizadas o fracasadas.'
    },
    {
      id: 'p5', tier: 1, zone: 'procesal',
      text: 'Autos o providencias que por disposición expresa de la ley deban notificarse a domicilio',
      tag: 'Art. 68 inc. 3.f',
      hint: 'Cuando una ley específica manda notificar a domicilio dentro del juicio en marcha.',
      why: 'Va al 💼 Maletín del abogado (inc. 3.f): es la cláusula legal general del domicilio procesal.'
    },
    {
      id: 'p6', tier: 1, zone: 'procesal',
      text: 'Toda resolución que fije audiencia y autos dictados de oficio',
      tag: 'Art. 68 inc. 3.g',
      hint: 'Si el juez fija una audiencia o dicta un auto por iniciativa propia, el abogado debe enterarse.',
      why: 'Va al 💼 Maletín del abogado (inc. 3.g): resoluciones que fijan audiencia y autos dictados de oficio por el Tribunal.'
    },
    {
      id: 'p7', tier: 1, zone: 'procesal',
      text: 'Providencia que ordena regir un término suspendido',
      tag: 'Art. 68 inc. 3.h',
      hint: 'Se reanuda el reloj de un plazo procesal: clave para que no se le venza al abogado.',
      why: 'Va al 💼 Maletín del abogado (inc. 3.h): cuando vuelve a correr un plazo que estaba suspendido, se notifica al domicilio procesal.'
    },
    {
      id: 'p8', tier: 1, zone: 'procesal',
      text: 'Primera providencia tras expediente paralizado (6 meses, art. 59 inc. I)',
      tag: 'Art. 68 inc. 3.i',
      hint: 'El expediente estuvo dormido meses en el archivo y se reactiva: no alcanza con lista diaria.',
      why: 'Va al 💼 Maletín del abogado (inc. 3.i): al reactivarse un expediente paralizado (6 meses, art. 59), la primera providencia va al domicilio procesal.'
    },

    // --- 📋 LA LISTA DIARIA (art. 66) ---
    {
      id: 'l1', tier: 2, zone: 'lista',
      text: 'Actuaciones y providencias comunes de trámite (notifica al día siguiente hábil; no suple cédula)',
      tag: 'Art. 66 CPCCyT',
      hint: 'Es el modo automático y diario de la web del Poder Judicial para todo lo que no pide cédula.',
      why: 'Va a 📋 La Lista Diaria (art. 66): queda notificada al día siguiente hábil (o siguiente si fue feriado) sin otra constancia; no suple la cédula.'
    },
    {
      id: 'l2', tier: 2, zone: 'lista',
      text: 'Excepción de reserva: resoluciones que ordenan medidas precautorias (NO se publican)',
      tag: 'Art. 66 (excepción)',
      hint: 'Si saliera publicada en el registro diario antes de trabarse, el deudor vaciaría las cuentas.',
      why: 'Pertenece a la regla de 📋 La Lista Diaria (art. 66): la lista incluye todo EXCEPTO medidas precautorias, que se reservan hasta trabarse (luego van a La Casa).'
    },

    // --- 🏛️ EL DESPACHO OFICIAL (art. 67) ---
    {
      id: 'd1', tier: 2, zone: 'despacho',
      text: 'Integrantes del Ministerio Público y Funcionarios intervinientes',
      tag: 'Art. 67 CPCCyT',
      hint: 'Fiscales, Defensores y Asesores no reciben cédula común ni lista: reciben el expediente en su oficina.',
      why: 'Va a 🏛️ El Despacho Oficial (art. 67): el Ministerio Público y los Funcionarios son notificados en su Despacho mediante remisión digital.'
    },
    {
      id: 'd2', tier: 2, zone: 'despacho',
      text: 'Notificación «comodín» en el expediente que suple cualquier otro medio previsto',
      tag: 'Art. 67 CPCCyT',
      hint: 'Cuando se notifica directo en las actuaciones digitales, reemplaza a todas las demás (incluso la cédula).',
      why: 'Va a 🏛️ El Despacho / Expediente (art. 67): la notificación en el expediente suple las que debieran practicarse por cualquier otro medio.'
    },

    // --- 📰 EDICTOS · COLEGIO DE ABOGADOS · OTROS (arts. 69, 75 y 21) ---
    {
      id: 'e1', tier: 2, zone: 'edictos',
      text: 'Personas inciertas o de ignorado domicilio',
      tag: 'Art. 69 CPCCyT · Boletín + PJM + Colegio Abogados',
      hint: 'No sabés dónde vive ni quién es: hay que publicarlo en Boletín Oficial, web del PJM y web del Colegio de Abogados (1ª Circ.).',
      why: 'Va a 📰 Edictos (art. 69): para personas inciertas o domicilio ignorado; se publica en Boletín Oficial, web del PJM y web del Colegio de Abogados y Procuradores de la 1ª Circ.'
    },
    {
      id: 'e2', tier: 2, zone: 'edictos',
      text: 'Reemplazo con autorización del Juez: telegrama colacionado, carta documento o acta notarial',
      tag: 'Art. 75 CPCCyT',
      hint: 'Medios postales, telegráficos o notariales a pedido del interesado y autorizados por el Tribunal.',
      why: 'Va a 📰 Edictos / Otros medios (art. 75): a pedido de parte y con autorización judicial, toda notificación puede reemplazarse por telegrama colacionado, carta documento o acta notarial.'
    },
    {
      id: 'e3', tier: 2, zone: 'edictos',
      text: 'Demandado en Apremio que NO comparece ni fija domicilio',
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

    let mode = 'study';     // 'study' | 'play'
    let scope = 'art68';    // 'art68' (3 zonas, 15 fichas) | 'all' (6 zonas, 22 fichas)
    let hideRules = false;
    let tray = [];          // array de card ids pendientes en modo juego
    let placed = {};        // zoneId -> array de card ids ubicadas
    let selectedId = null;  // card seleccionada por clic
    let dragId = null;      // card arrastrada por D&D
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

    function resetStudy() {
      mode = 'study';
      selectedId = null;
      dragId = null;
      tray = [];
      placed = {};
      activeZones().forEach(z => { placed[z.id] = []; });
      activeCards().forEach(c => { placed[c.zone].push(c.id); });
      feedback = { kind: 'info', msg: '📖 Modo Estudiar: cada notificación está en su lugar. Hacé clic en cualquier ficha para ver el porqué o tocá «🎮 Sacar todo y jugar».' };
      render();
    }

    function startGame() {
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
      tray = shuffle(activeCards().map(c => c.id));
      selectedId = tray[0] || null;
      feedback = { kind: 'info', msg: '🎮 ¡Todas las notificaciones salieron de su lugar! Arrastrá cada ficha a su destino o hacé clic en la ficha y luego en su casilla.' };
      render();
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
          msg: '⚡ ¡Casi! «' + card.text + '» TAMBIÉN llega al Maletín (por el art. 68 inc. 3.a), pero su marca de examen es que entra en 📧 El Mail del Litigante (inc. 2). ¡Llevala al Mail!'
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
          const total = activeCards().length;
          const pct = Math.round((firstTryOk / total) * 100);
          feedback = {
            kind: 'ok',
            msg: '🏆 ¡Tablero completo! Ubicaste las ' + total + ' notificaciones · Precisión 1.º intento: ' + firstTryOk + '/' + total + ' (' + pct + '%) · Mejor racha: ' + maxStreak + '.'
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
      feedback = { kind: 'warn', msg: '💡 Pista para «' + card.text + '»: ' + card.hint };
      render();
    }

    function render() {
      const zones = activeZones();
      const total = activeCards().length;
      const placedCount = total - tray.length;
      const isWin = mode === 'play' && tray.length === 0;

      let html = '';

      // 1. Barra de control superior
      html += '<div class="notif-toolbar">';
      html += '  <div class="notif-scope-group">';
      html += '    <span class="pills-label">Tablero:</span>';
      html += '    <button type="button" class="pill' + (scope === 'art68' ? ' active' : '') + '" data-scope="art68">🎯 Solo Art. 68 (Casa · Mail · Maletín · 15 fichas)</button>';
      html += '    <button type="button" class="pill' + (scope === 'all' ? ' active' : '') + '" data-scope="all">🌐 Tablero completo (6 destinos · 22 fichas)</button>';
      html += '  </div>';
      html += '  <div class="notif-actions">';
      if (mode === 'study') {
        html += '    <button type="button" class="tool-btn primary" id="notifStartBtn">🎮 Sacar todo y jugar</button>';
      } else {
        html += '    <button type="button" class="tool-btn" id="notifHintBtn"' + (isWin ? ' disabled' : '') + '>💡 Pista lógica</button>';
        html += '    <button type="button" class="tool-btn' + (hideRules ? ' active' : '') + '" id="notifHideRulesBtn" aria-pressed="' + (hideRules ? 'true' : 'false') + '">' + (hideRules ? '👁️ Mostrar reglas' : '🙈 Ocultar reglas') + '</button>';
        html += '    <button type="button" class="tool-btn" id="notifResetBtn">🔄 Mezclar de nuevo</button>';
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
        html += '    <span class="challenge-score">Ubicadas: ' + placedCount + ' / ' + total + '</span>';
        html += '    <span class="challenge-score">Racha: ' + streak + '</span>';
        html += '  </div>';
      }
      html += '</div>';

      // 3. Bandeja de notificaciones pendientes (solo en modo juego)
      if (mode === 'play') {
        html += '<div class="notif-tray">';
        if (isWin) {
          html += '<div class="notif-win-box">';
          html += '  <h3>🏆 ¡Excelente! Armaste todo el mapa de notificaciones</h3>';
          if (missedIds.size > 0) {
            const missedNames = Array.from(missedIds).map(id => '• ' + esc(cardById(id).text) + ' → <strong>' + esc(zoneById(cardById(id).zone).title) + '</strong>').join('<br>');
            html += '  <p class="notif-win-review"><strong>Para repasar (las que dudaste):</strong><br>' + missedNames + '</p>';
          } else {
            html += '  <p class="notif-win-review">¡Puntaje perfecto 100% al primer intento! No te falló ni una.</p>';
          }
          html += '  <div class="notif-win-btns">';
          html += '    <button type="button" class="tool-btn primary" id="notifWinReplay">🔄 Jugar otra vez</button>';
          if (scope === 'art68') {
            html += '    <button type="button" class="tool-btn" id="notifWinFull">🌐 Probar Tablero completo (6 destinos)</button>';
          }
          html += '  </div>';
          html += '</div>';
        } else {
          html += '<div class="notif-tray-head">';
          html += '  <strong>📬 Notificaciones por ubicar (' + tray.length + ' restantes)</strong>';
          html += '  <span>Arrastrá una ficha a su casilla o hacé clic para seleccionarla y luego clic en el destino</span>';
          html += '</div>';
          html += '<div class="notif-tray-cards">';
          tray.forEach(id => {
            const c = cardById(id);
            const isSel = selectedId === id;
            html += '<button type="button" class="notif-chip' + (isSel ? ' selected' : '') + '" draggable="true" data-card="' + esc(id) + '">';
            html += '  <span class="notif-chip-grip" aria-hidden="true">⋮⋮</span>';
            html += '  <span>' + esc(c.text) + '</span>';
            html += '</button>';
          });
          html += '</div>';
        }
        html += '</div>';
      }

      // 4. Tablero de estaciones (3 columnas en Art. 68 o 3x2 en Completo)
      html += '<div class="notif-board ' + (scope === 'art68' ? 'cols-3' : 'cols-3') + '">';
      zones.forEach(z => {
        const list = placed[z.id] || [];
        const expectedCount = activeCards().filter(c => c.zone === z.id).length;
        const canDropClick = mode === 'play' && selectedId && tray.length > 0;
        html += '<section class="notif-zone' + (canDropClick ? ' clickable-drop' : '') + '" data-zone="' + esc(z.id) + '" style="--z-accent:' + z.accent + ';--z-tint:' + z.tint + ';--z-border:' + z.border + ';">';
        html += '  <header class="notif-zone-head">';
        html += '    <div class="notif-zone-icon">' + z.svg + '</div>';
        html += '    <div class="notif-zone-meta">';
        html += '      <div class="notif-zone-top">';
        html += '        <h3>' + esc(z.title) + '</h3>';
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
          html += '    <div class="notif-drop-empty">' + (canDropClick ? 'Soltá aquí o hacé clic para ubicar la ficha seleccionada' : 'Arrastrá aquí las notificaciones que correspondan') + '</div>';
        } else {
          list.forEach(id => {
            const c = cardById(id);
            html += '    <button type="button" class="notif-placed-card" data-placed-card="' + esc(id) + '">';
            html += '      <span class="notif-placed-text">' + esc(c.text) + '</span>';
            html += '      <span class="notif-placed-tag">' + esc(c.tag) + '</span>';
            html += '    </button>';
          });
        }
        html += '  </div>';
        html += '</section>';
      });
      html += '</div>';

      // 5. Tarjeta fija inferior: 2 Trampas de Oro (Audiencia Inicial = los 3 a la vez + Cédula)
      html += '<div class="notif-traps-grid">';
      html += '  <div class="notif-trap-box">';
      html += '    <b>⚡ Super-trampa · Audiencia Inicial (art. 172 · M2 pág. 8)</b>';
      html += '    <p>La Audiencia Inicial se notifica a <strong>LOS TRES domicilios a la vez</strong>: por cédula al <strong>🏠 domicilio real</strong>, a la <strong>📧 dirección electrónica de los litigantes</strong> y al <strong>💼 domicilio procesal electrónico</strong>.</p>';
      html += '  </div>';
      html += '  <div class="notif-trap-box">';
      html += '    <b>📄 Requisitos de toda Cédula y SINEJ (M2 págs. 17 y 35)</b>';
      html += '    <p>La confecciona el receptor del Tribunal con: <strong>lugar, fecha, número y carátula, domicilio con su naturaleza y resolución</strong> (si es auto o sentencia: <strong>transcripción de la parte dispositiva</strong>). Se diligencia por sistema informático propiedad del PJM y <strong>auditable (SINEJ)</strong>.</p>';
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

      const startBtn = root.querySelector('#notifStartBtn');
      if (startBtn) startBtn.addEventListener('click', startGame);
      const resetBtn = root.querySelector('#notifResetBtn');
      if (resetBtn) resetBtn.addEventListener('click', startGame);
      const studyBtn = root.querySelector('#notifStudyBtn');
      if (studyBtn) studyBtn.addEventListener('click', resetStudy);
      const hintBtn = root.querySelector('#notifHintBtn');
      if (hintBtn) hintBtn.addEventListener('click', showHint);
      const hideBtn = root.querySelector('#notifHideRulesBtn');
      if (hideBtn) hideBtn.addEventListener('click', () => { hideRules = !hideRules; render(); });
      const winReplay = root.querySelector('#notifWinReplay');
      if (winReplay) winReplay.addEventListener('click', startGame);
      const winFull = root.querySelector('#notifWinFull');
      if (winFull) winFull.addEventListener('click', () => { scope = 'all'; startGame(); });

      // Fichas en la bandeja (clic para seleccionar + drag start)
      root.querySelectorAll('.notif-chip').forEach(el => {
        const id = el.dataset.card;
        el.addEventListener('click', () => {
          selectedId = id;
          const c = cardById(id);
          feedback = { kind: 'info', msg: 'Seleccionada: «' + c.text + '». Ahora tocá o soltala en la estación que corresponda.' };
          render();
        });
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
          if (mode !== 'play' || !selectedId) return;
          if (e.target.closest('.notif-placed-card')) return;
          attemptPlace(selectedId, zId);
        });
      });

      // Clic en ficha ya colocada (en Estudiar o Juego) muestra su explicación exacta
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

    resetStudy();
  }

  window.addEventListener('DOMContentLoaded', initNotificationsGame);
})();
