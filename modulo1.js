'use strict';

(function () {
  const PDF_M1 = 'biblioteca/2026/programa/Concurso-Ingreso-2026-SCJM-Modulo-1-Organizacion-del-Estado-Material-de-Estudio.pdf';
  const PDF_9423 = 'biblioteca/2026/referencias/Ley-9423.pdf';
  const PDF_REG = 'biblioteca/2026/referencias/Reglamento-Poder-Judicial.pdf';
  const PDF_AC15422 = 'biblioteca/2026/referencias/Acordada-15422.pdf';
  const PDF_DL560 = 'biblioteca/2026/referencias/Decreto-Ley-560.pdf';
  const HTML_LEY9665 = 'biblioteca/2026/referencias/Ley-9665-lectura.html';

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

  // Franja de título SVG con solo las 2 esquinas superiores redondeadas (evita huecos blancos abajo)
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

  // ==================== 1. DICCIONARIO DE POPOVERS ⓘ (100% VERIFICADO CONTRA M1 + LEY 9423) ====================
  const INFO_POPOVERS = {
    coercion: {
      title: 'Poder: Autoridad + Coerción',
      body: 'El Poder del Estado tiene 2 patas: autoridad (mandar legítimamente) y coerción (hacer cumplir por la fuerza si hace falta). Por regla general, solo el Estado tiene el monopolio de la coerción.',
      trap: 'No confundir «Poder» con «Gobierno»: el Gobierno son los órganos (Poder Ejecutivo, Legislativo y Judicial) que ejercen ese Poder.',
      srcLabel: 'PDF M1 págs. 2–3 ↗',
      srcHref: PDF_M1 + '#page=2'
    },
    constituyente: {
      title: 'Poder Constituyente vs. Constituido',
      body: 'El Constituyente es el poder originario del pueblo para crear o reformar la Constitución (ilimitado por derecho positivo previo). Los Constituidos son los 3 poderes creados y limitados por esa Constitución.',
      trap: 'El Congreso al dictar una ley común ejerce Poder Constituido, nunca Constituyente.',
      srcLabel: 'PDF M1 pág. 3 ↗',
      srcHref: PDF_M1 + '#page=3'
    },
    art31: {
      title: 'Art. 31 CN y el giro de 1994',
      body: 'Leer el art. 31 solo hace creer que Constitución, leyes y tratados valen lo mismo. M1 advierte que debe interpretarse junto con los arts. 27 y 28 CN y la Reforma de 1994 (arts. 75 incs. 22 y 24).',
      trap: 'Los Tratados de Integración Regional están ARRIBA de las leyes nacionales, pero ABAJO de la CN + Tratados de DD.HH. del art. 75 inc. 22.',
      srcLabel: 'PDF M1 págs. 4–5 ↗',
      srcHref: PDF_M1 + '#page=4'
    },
    autonomia_autarquia: {
      title: 'Autonomía vs. Soberanía vs. Autarquía',
      body: 'Soberanía es el poder supremo sin otro arriba y corresponde SOLO al Estado Federal. Autonomía (auto + nomos) es dictarse su propia Constitución/leyes y elegir sus autoridades dentro del Estado Federal. Autarquía (propia de un Estado Unitario) es solo administrarse a sí mismo con recursos/gestión propia, sin dictar leyes políticas independientes.',
      trap: 'Trampa clásica: las provincias son AUTÓNOMAS, pero NO soberanas. En un Estado Unitario las regiones tienen autarquía, pero NO autonomía.',
      srcLabel: 'PDF M1 págs. 7–9 ↗',
      srcHref: PDF_M1 + '#page=7'
    },
    jurados_directa: {
      title: 'Democracia directa vs. semidirecta',
      body: 'En la representativa (art. 22 CN) el pueblo elige representantes. M1 pone como ejemplo de democracia directa actuar como jurado en un juicio, y como semidirectas la iniciativa popular (art. 39) y la consulta popular (art. 40).',
      trap: 'No pongas «juicio por jurados» como semidirecta: M1 lo cita expresamente como ejemplo de democracia directa.',
      srcLabel: 'PDF M1 pág. 6 ↗',
      srcHref: PDF_M1 + '#page=6'
    },
    subordinacion: {
      title: 'Relación de Subordinación federal',
      body: 'El orden jurídico provincial debe ajustarse al federal en lo delegado/reconocido: art. 5 (condiciones de constituciones provinciales), art. 6 (intervención federal), art. 23 (estado de sitio) y art. 31 (supremacía).',
      trap: 'M1 menciona que existen 3 tipos de relaciones entre Estado Federal y Provincias, pero solo nombra y desarrolla la de Subordinación.',
      srcLabel: 'PDF M1 pág. 9 ↗',
      srcHref: PDF_M1 + '#page=9'
    },
    dhondt: {
      title: 'Sistema D’Hondt y PASO (Ley 8619)',
      body: 'D’Hondt es un sistema electoral proporcional que reparte bancas de Diputados según los votos obtenidos por cada lista. Las PASO son las elecciones Primarias, Abiertas, Simultáneas y Obligatorias (en Mendoza rigen por Ley 8619 desde noviembre de 2013).',
      trap: 'Diputados Nacionales van por D’Hondt; Senadores Nacionales son 3 por distrito (2 por la mayoría y 1 por la primera minoría).',
      srcLabel: 'PDF M1 págs. 12 y 19 ↗',
      srcHref: PDF_M1 + '#page=12'
    },
    vice_pl: {
      title: '¿Dónde está el Vicepresidente?',
      body: 'El Vicepresidente de la Nación NO forma parte del Poder Ejecutivo (solo reemplaza al Presidente ante ausencia, enfermedad, muerte, renuncia o destitución). Integra orgánicamente el Poder Legislativo como Presidente del Senado.',
      trap: 'Pregunta muy repetida: pertenece orgánicamente al Poder Legislativo, no al Ejecutivo.',
      srcLabel: 'PDF M1 pág. 15 ↗',
      srcHref: PDF_M1 + '#page=15'
    },
    dnu: {
      title: 'Límites estrictos de los DNU (art. 99 inc. 3)',
      body: 'Llamados también «decretos-leyes» en M1, parten de un principio general de prohibición bajo pena de nulidad. Solo proceden ante circunstancias excepcionales que impidan el trámite legislativo ordinario, con acuerdo general de ministros + Jefe de Gabinete, envío en 10 días a la Bicameral y 10 días al plenario. Prohibida la sanción tácita (aprobar por silencio, art. 82 CN). El Congreso debe regular el trámite por ley especial con mayoría absoluta de la totalidad de miembros de cada Cámara.',
      trap: 'Las 4 materias PROHIBIDAS para DNU: penal, tributaria, electoral y partidos políticos. El control judicial procede ANTES o DESPUÉS del Congreso.',
      srcLabel: 'PDF M1 págs. 16–17 ↗',
      srcHref: PDF_M1 + '#page=16'
    },
    funcion_material: {
      title: 'Criterio orgánico vs. material',
      body: 'No todo lo que hace el Congreso es ley ni todo lo que hace un Juez es sentencia: cuando el Congreso o el Poder Judicial compran insumos, alquilan locales o nombran empleados, ejercen función materialmente ADMINISTRATIVA.',
      trap: 'Aunque el órgano sea Judicial o Legislativo, esa actividad se rige por el Derecho Administrativo (identidad material y de régimen jurídico).',
      srcLabel: 'PDF M1 págs. 20–21 ↗',
      srcHref: PDF_M1 + '#page=20'
    },
    inamovilidad: {
      title: 'Inamovilidad e Intangibilidad',
      body: 'Los jueces conservan el cargo mientras dure su buena conducta —no pueden ser removidos ni trasladados arbitrariamente, con el límite previsto en el art. 99 inc. 4 CN— y su remuneración fijada por ley no puede ser disminuida.',
      trap: 'Son las 2 garantías esenciales que protegen la independencia del Poder Judicial.',
      srcLabel: 'PDF M1 págs. 22 y 24–25 ↗',
      srcHref: PDF_M1 + '#page=22'
    },
    terna_vinculante: {
      title: '¿Qué es una «terna vinculante»?',
      body: 'Tras un concurso público de oposición y antecedentes, el Consejo de la Magistratura eleva una lista obligatoria de 3 candidatos (terna). El Poder Ejecutivo solo puede elegir a uno de esos 3 y pedir acuerdo al Senado en sesión pública.',
      trap: 'Aplica a jueces inferiores (Nación y Mendoza), NO a los Ministros de la CSJN ni de la SCJM (cúpulas).',
      srcLabel: 'PDF M1 págs. 18, 24 y 27 ↗',
      srcHref: PDF_M1 + '#page=24'
    },
    juicio_mza: {
      title: 'Juicio Político en Mendoza vs. Nación',
      body: 'En Mendoza los Ministros de la SCJM se remueven por Juicio Político (acusación ante Diputados) y cualquier habitante en plenitud de derechos civiles puede acusar.',
      trap: 'Mendoza suma una 4ª causal que no está en Nación: «desorden de conducta» (junto a mal desempeño, delito en funciones y crímenes comunes).',
      srcLabel: 'PDF M1 pág. 30 ↗',
      srcHref: PDF_M1 + '#page=30'
    },
    pleno_vs_plenario: {
      title: 'Sentencia en Pleno (art. 9) vs. Plenaria (art. 10)',
      body: 'Ambas las convocan 2 miembros de la sala sorteada o 3 Ministros SCJ. En Pleno se juzga la causa entera (hay excusación/recusación con causa —apartamiento del juez por motivo legal— y proceden recursos). En Plenaria se vota una pregunta Sí/No «por cuerda separada» (en un trámite paralelo aparte del juicio concreto) para unificar doctrina.',
      trap: 'En la Sentencia Plenaria (art. 10) NO hay excusaciones, NO hay recusaciones y NO procede recurso alguno.',
      srcLabel: 'Ley 9423 págs. 5–6 ↗',
      srcHref: PDF_9423 + '#page=5'
    },
    acordadas: {
      title: 'Acordadas vs. Resoluciones (art. 6 Ley 9423)',
      body: 'Los reglamentos generales que dictan el Pleno o la Sala Administrativa se llaman Acordadas; los actos administrativos de alcance particular se llaman Resoluciones.',
      trap: '¡Ojo!: AMBAS (Acordadas y Resoluciones) deben publicarse en el Boletín Oficial de la Provincia.',
      srcLabel: 'Ley 9423 pág. 5 ↗',
      srcHref: PDF_9423 + '#page=5'
    },
    subrogancia: {
      title: 'Subrogancia (reemplazo de un Ministro)',
      body: 'Es el reemplazo temporal de un juez cuando se excusa, es recusado, está ausente o el cargo queda vacante. En causas jurisdiccionales de sala (art. 7 Ley 9423) se cubre por sorteo auditable; en la Sala Administrativa (art. 5) subrogan por antigüedad en el cargo.',
      trap: 'Doble regla de subrogancia en Ley 9423: causas jurisdiccionales = SORTEO · Sala Administrativa = ANTIGÜEDAD.',
      srcLabel: 'Ley 9423 pág. 5 ↗',
      srcHref: PDF_9423 + '#page=5'
    },
    dirimente: {
      title: 'Función Dirimente de la SCJM',
      body: 'Tiene naturaleza distinta a la jurisdiccional: es una función PRUDENCIAL que busca resolver el conflicto de modo gradual, sin arbitrariedad, aplicando sus decisiones con criterio de buena fe.',
      trap: 'Recordá sus 3 palabras clave de examen: prudencial · gradual · buena fe.',
      srcLabel: 'PDF M1 pág. 29 ↗',
      srcHref: PDF_M1 + '#page=29'
    },
    incompetencia: {
      title: 'La regla inversa de Competencia',
      body: 'En derecho civil podés hacer todo lo que la ley no prohíbe (capacidad = regla). En Derecho Administrativo es al revés: un órgano SOLO puede hacer lo que una norma le atribuye.',
      trap: 'Regla = INCOMPETENCIA; excepción = COMPETENCIA. Pertenece al órgano institución (cargo), no a la persona física.',
      srcLabel: 'PDF M1 págs. 31–32 ↗',
      srcHref: PDF_M1 + '#page=32'
    },
    staff_line: {
      title: 'Jerarquía, Avocación y órganos «staff and line»',
      body: 'La jerarquía vincula en línea vertical (supremacía/subordinación) a órganos de una misma persona jurídica. Los órganos consultivos/asesores quedan fuera de la línea de mando («staff and line»). Avocarse significa que el superior toma para sí un asunto que correspondía a un inferior.',
      trap: 'El superior puede avocarse o delegar, pero siempre dentro de la misma persona jurídica.',
      srcLabel: 'PDF M1 pág. 31 ↗',
      srcHref: PDF_M1 + '#page=31'
    },
    motivacion: {
      title: '¿Dónde está la Motivación en M1?',
      body: 'En la Ley de Procedimiento Administrativo de Mendoza N° 9003 (LPA 9003, M1 pág. 34), la Motivación NO es un 5º elemento separado: forma parte del elemento FORMA (art. 45), expresada en los «considerandos» (hechos y derecho que justifican la decisión).',
      trap: 'Los 4 elementos exactos en M1 son: Competencia, Objeto, Voluntad y Forma (Instrumentación + Motivación).',
      srcLabel: 'PDF M1 págs. 33–34 ↗',
      srcHref: PDF_M1 + '#page=34'
    },
    legitimidad: {
      title: 'Presunción de legitimidad (iuris tantum)',
      body: '«Iuris tantum» significa que el acto se presume válido y conforme a derecho, PERO admite prueba en contrario si alguien lo impugna y demuestra un vicio.',
      trap: 'Mientras no se declare su nulidad, el acto se presume legítimo (art. 79 LPA 9003).',
      srcLabel: 'PDF M1 pág. 34 ↗',
      srcHref: PDF_M1 + '#page=34'
    },
    ejecutoriedad: {
      title: 'Ejecutividad vs. Ejecutoriedad (¡y la Multa!)',
      body: 'Ejecutividad = el acto es obligatorio apenas se notifica (ej. cambio de funciones). Ejecutoriedad = la Administración puede hacerlo cumplir por sí misma sin pedir permiso a un juez (ej. clausurar un local por salubridad).',
      trap: 'EXCEPCIÓN DE EXAMEN: el cobro de una multa NO tiene ejecutoriedad propia; requiere ejecución forzada ante un juez.',
      srcLabel: 'PDF M1 págs. 34–35 ↗',
      srcHref: PDF_M1 + '#page=35'
    },
    estabilidad: {
      title: 'Estabilidad, Connivencia Dolosa y Lesividad',
      body: 'Un acto regular notificado que otorgó derechos subjetivos no puede ser revocado por la propia Administración. Si tiene un vicio pero ya adquirió estabilidad, debe declararlo lesivo e iniciar una Acción de Lesividad judicial.',
      trap: '3 excepciones donde SÍ puede revocar sola: (1) connivencia dolosa (engaño/acuerdo fraudulento intencional), (2) revisión a favor del administrado y (3) actos precarios.',
      srcLabel: 'PDF M1 pág. 35 ↗',
      srcHref: PDF_M1 + '#page=35'
    },
    simple_acto: {
      title: 'Acto vs. Simple Acto vs. Reglamento',
      body: 'Acto = efectos individuales directos (requiere notificación). Simple Acto = interno/preparatorio como dictámenes o informes (sin estabilidad, en principio inimpugnable). Reglamento = efectos generales (requiere publicación en el Boletín Oficial).',
      trap: 'Un dictamen jurídico NUNCA es un acto administrativo impugnable por sí solo.',
      srcLabel: 'PDF M1 págs. 37–38 ↗',
      srcHref: PDF_M1 + '#page=37'
    },
    residencia100: {
      title: 'Radio de 100 km (Acordada 15.422 · 13/10/1998)',
      body: 'El texto original de 1953 del art. 3° inc. a) fijaba un radio máximo de 25 km. La Acordada 15.422 lo reemplazó por un «radio de pronta comunicación que no exceda de 100 km» del lugar de tareas (garantizando la SCJ y las Delegaciones Administrativas los modos de contacto con los Magistrados) y dejó sin efecto resoluciones previas de Sala Tercera (autos 37.528 y 60.674).',
      trap: 'Matiz de textos y momentos: Ac. 15.422 dice «que no exceda de 100 km»; la convocatoria 2026 para el ingreso al cargo dice «menos de 100 km»; y M1 pág. 39 aclara expresamente que NO es necesario cumplirlo al momento de rendir el examen.',
      srcLabel: 'Acordada 15.422 (PDF pág. 1) ↗',
      srcHref: PDF_AC15422 + '#page=1'
    },
    politica_contraste: {
      title: 'Política: contraste mortal Reglamento PJ vs. DL 560',
      body: 'El Reglamento del Poder Judicial (art. 3° inc. e) prohíbe a magistrados, funcionarios y empleados intervenir en política directa ni indirectamente, SALVO la emisión del voto. En cambio, el DL 560/73 general (art. 14 inc. e) prohíbe valerse del cargo para proselitismo, pero aclara que no impide ejercer derechos políticos con mesura y circunspección.',
      trap: 'Para un empleado judicial rige la regla más estricta del Reglamento del Poder Judicial: prohibida toda intervención política directa o indirecta, salvo votar.',
      srcLabel: 'Reglamento PJ pág. 2 (art. 3 inc. e) ↗',
      srcHref: PDF_REG + '#page=2'
    },
    embargo60: {
      title: 'Embargo sobre sueldos o concurso: plazo de 60 días',
      body: 'Según el art. 3° inc. i) del Reglamento del Poder Judicial, si se traba un embargo sobre sus sueldos o se decreta concurso del agente, tiene obligación de levantarlo «en el plazo de 60 días contados desde la fecha de su notificación» (el texto literal no dice «corridos», a diferencia de la renuncia en el DL 560).',
      trap: 'Excepción literal: excepcionalmente, y con mención explícita de la razón que lo determine, la Suprema Corte podrá ampliar este plazo o aún eximir al interesado de esta obligación.',
      srcLabel: 'Reglamento PJ pág. 2 (art. 3 inc. i) ↗',
      srcHref: PDF_REG + '#page=2'
    },
    renuncia30: {
      title: 'Renuncia (30 días corridos) y Familia (30 días)',
      body: 'El art. 13 del DL 560/73 trae dos plazos gemelos de 30 días: en caso de renuncia, permanecer en el cargo 30 días corridos si antes no fuera reemplazado, aceptada la dimisión o autorizado a cesar (inc. h); y comunicar todo cambio de estado civil o variante familiar dentro de los 30 días de producido con la documentación correspondiente, manteniendo actualizado el domicilio (inc. r).',
      trap: 'No confundir estos 30 días (DL 560 art. 13 y pago de indemnización art. 38) con los 60 días contados desde la notificación para levantar un embargo sobre el sueldo (Reglamento PJ art. 3° inc. i).',
      srcLabel: 'DL 560/73 pág. 5 (art. 13 incs. h y r) ↗',
      srcHref: PDF_DL560 + '#page=5'
    },
    secreto_cese: {
      title: 'El deber de secreto NO termina al dejar el cargo',
      body: 'El art. 13 inc. f) del DL 560/73 impone guardar secreto de todo asunto del servicio que deba permanecer en reserva, aclarando expresamente que esa obligación «subsistirá aún después de cesar en sus funciones».',
      trap: 'En paralelo, el Reglamento PJ art. 3° inc. b) exige «guardar absoluta reserva con los asuntos pendientes de resolución en los respectivos tribunales».',
      srcLabel: 'DL 560/73 págs. 4–5 (art. 13 inc. f) ↗',
      srcHref: PDF_DL560 + '#page=4'
    },
    credito_companeros: {
      title: 'Operaciones de crédito entre compañeros y rifas',
      body: 'El art. 14 del DL 560/73 prohíbe al personal «efectuar entre sí operaciones de crédito» (inc. i) y «hacer circular o promover suscripciones, rifas o donaciones de cualquier índole, en los lugares de trabajo sin autorización superior» (inc. m).',
      trap: 'Detalle muy preguntable: rifas/donaciones están prohibidas si NO hay autorización superior; las operaciones de crédito entre el personal están prohibidas sin excepción.',
      srcLabel: 'DL 560/73 pág. 6 (art. 14 incs. i y m) ↗',
      srcHref: PDF_DL560 + '#page=6'
    },
    interinos9665: {
      title: 'Personal interino sin estabilidad propia (Ley 9665 · art. 4° bis)',
      body: 'La Ley 9665 (sancionada 30/09/2025, BO 06/10/2025) incorporó el art. 4° bis al DL 560/73: el personal interino (designado o ascendido a vacante permanente sin concurso) NO goza de estabilidad propia. En tramos inicial (ejecución) e intermedio (supervisión) está sujeto a condición resolutoria de cesar al cubrirse el cargo por concurso (art. 43 Const. Mza.); en las dos clases/categorías máximas del tramo superior puede ser dado de baja en cualquier momento con la debida indemnización.',
      trap: 'La Ley 9665 NO sustituyó el Capítulo III (arts. 13 y 14 del DL 560), pero reformó alcance, interinos, gabinete, sanciones, reincorporación e indemnizaciones. No estudiar estabilidad ni indemnizaciones desde el PDF de 1997.',
      srcLabel: 'Ley 9665 (texto oficial 2025) ↗',
      srcHref: HTML_LEY9665
    },
    sanciones15: {
      title: 'Sanciones inimpugnables hasta 15 días (Ley 9665 · art. 53)',
      body: 'El nuevo art. 53 dispone que NO son admisibles las impugnaciones contra apercibimiento ni contra suspensión de hasta 15 días cuando se aplican con 3 recaudos: (1) resolución fundada de autoridad competente, (2) previa vista al agente para descargo y (3) dictamen legal previo y concordante del servicio jurídico permanente — salvo que en el escrito recursivo se invoque y la prueba demuestre evidente desviación o abuso de poder, trato discriminatorio y hostil o ejercicio arbitrario de la discrecionalidad.',
      trap: 'En cambio, las sanciones más graves que exigen sumario disciplinario previo (art. 8° Ley 9103 o estatutos especiales) SÍ son impugnables y revisables por ilegitimidad (art. 2° inc. a Ley 3918).',
      srcLabel: 'Ley 9665 (art. 53) ↗',
      srcHref: HTML_LEY9665
    },
    salarios_caidos: {
      title: 'Sin salarios caídos y tope 50% / 24 meses (Ley 9665 · arts. 50 y 52)',
      body: 'Si una baja o cesantía es revocada en sede administrativa o anulada judicialmente, el agente efectivo o interino tiene derecho a ser restablecido en su cargo (con reserva presupuestaria de vacante hasta que la decisión quede firme), pero NO proceden salarios caídos ni pagos sin contrapartida en servicios efectivamente prestados (art. 50). Excepcionalmente se reconocen daños acreditados que cumplan incs. a) y c) del art. 7° Ley 8968, con tope del 50% de la remuneración mensual hasta 24 meses (art. 52).',
      trap: 'El agente con estabilidad propia puede optar alternativamente por la indemnización (art. 54): 100% del último bono por año o fracción mayor a 3 meses (art. 25), pagadera en 30 días (art. 38; excluye facturas, art. 53 Ley 5126).',
      srcLabel: 'Ley 9665 (arts. 50–55) ↗',
      srcHref: HTML_LEY9665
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
  let popOpenedAt = 0;
  let popOpenScrollY = 0;

  function closePopover(restoreFocus) {
    if (!popEl || popEl.classList.contains('hide')) return;
    popEl.classList.add('hide');
    popEl.classList.remove('is-sheet');
    popEl.setAttribute('aria-modal', 'false');
    if (popBg) popBg.classList.add('hide');
    const prevBtn = activeInfoBtn;
    if (prevBtn) {
      prevBtn.setAttribute('aria-expanded', 'false');
      activeInfoBtn = null;
      if (restoreFocus && document.body.contains(prevBtn)) {
        prevBtn.focus();
      }
    }
  }

  function openPopover(btn) {
    const key = btn.dataset.info;
    const d = INFO_POPOVERS[key];
    if (!d || !popEl) return;
    if (activeInfoBtn === btn && !popEl.classList.contains('hide')) {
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
    popSrc.href = d.srcHref || PDF_M1;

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
    popOpenedAt = Date.now();
    popOpenScrollY = window.scrollY;
    popEl.focus({ preventScroll: true });
  }

  document.addEventListener('click', e => {
    const dot = e.target.closest('.info-dot');
    if (dot) {
      e.stopPropagation();
      openPopover(dot);
      return;
    }
    if (popEl && !popEl.classList.contains('hide') && !popEl.contains(e.target)) {
      closePopover(false);
    }
  });
  if (popClose) popClose.addEventListener('click', () => closePopover(true));
  if (popBg) popBg.addEventListener('click', () => closePopover(true));
  window.addEventListener('resize', () => closePopover(false));
  window.addEventListener('scroll', () => {
    if (popEl && !popEl.classList.contains('hide') && !popEl.classList.contains('is-sheet')) {
      if (Date.now() - popOpenedAt > 250 && Math.abs(window.scrollY - popOpenScrollY) > 20) {
        closePopover(false);
      }
    }
  }, { passive: true });

  // ==================== 3. MOTOR REUTILIZABLE DE TABLEROS LÚDICOS ====================
  const interactiveRegistry = [];

  const subControllers = {};
  let activeViewName = 'estado';
  const activeSubByView = {
    estado: 'estado-visual',
    poderes: 'poderes-visual',
    scjm: 'scjm-visual',
    acto: 'acto-visual',
    estatuto: 'estatuto-visual'
  };
  const SUB_TO_SLUG = {
    'estado-visual': 'visual',
    'estado-pyr': 'piramide',
    'estado-duel': 'duelo',
    'poderes-visual': 'visual',
    'poderes-game-niv': 'niveles',
    'poderes-game-nom': 'nombramientos',
    'scjm-visual': 'visual',
    'scjm-game-9423': 'ley9423',
    'scjm-game-func': 'funciones',
    'acto-visual': 'visual',
    'acto-game-car': 'caracteres',
    'acto-game-vic': 'vicios',
    'acto-game-fig': 'figuras',
    'estatuto-visual': 'visual',
    'estatuto-game-normas': 'clasificador',
    'estatuto-duel': 'casos'
  };
  const DEFAULT_SUB_BY_VIEW = {
    estado: 'estado-visual',
    poderes: 'poderes-visual',
    scjm: 'scjm-visual',
    acto: 'acto-visual',
    estatuto: 'estatuto-visual'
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

  function syncM1Url(opts) {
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

    // Contenedores persistentes: mantiene viva la región aria-live entre renders
    host.innerHTML =
      '<div class="gb-top"></div>' +
      '<div class="game-feedback gb-fb" role="status" aria-live="polite"></div>' +
      '<div class="gb-body"></div>';
    const topEl = host.querySelector('.gb-top');
    const fbEl = host.querySelector('.gb-fb');
    const bodyEl = host.querySelector('.gb-body');

    let mode = 'study';     // 'study' | 'play'
    let deck = 'cases';     // 'cases' | 'law'
    let playView = 'deck';  // 'deck' | 'tray'
    let hideRules = true;   // Al entrar a jugar, las claves arrancan ocultas para no regalar respuestas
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
    let feedback = { kind: 'info', msg: cfg.introMsg || '📖 Modo Estudiar: revisá la lógica de cada casilla y cuando quieras tocá «🎮 Sacar todo y jugar».' };

    function cardById(id) { return cfg.cards.find(c => c.id === id); }
    function zoneById(id) { return cfg.zones.find(z => z.id === id); }
    function cardText(c) { return (deck === 'cases' && c.caseText) ? c.caseText : c.text; }

    function syncBoardUrl(push) {
      if (activeSubByView[activeViewName] === subKey) syncM1Url({ push: Boolean(push) });
    }

    function resetStudy(opts) {
      mode = 'study';
      isMissedRound = false;
      selectedId = null;
      dragId = null;
      tray = [];
      placed = {};
      cfg.zones.forEach(z => { placed[z.id] = []; });
      cfg.cards.forEach(c => { placed[c.zone].push(c.id); });
      feedback = { kind: 'info', msg: '📖 Modo Estudiar (' + (deck === 'cases' ? 'Casos reales' : 'Reglas del Código') + '): tocá cualquier ficha para ver su fundamento o apretá «🎮 Sacar todo y jugar».' };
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

      if (Array.isArray(onlyIds) && onlyIds.length > 0) {
        isMissedRound = true;
        tray = shuffle(onlyIds);
        roundTotal = tray.length;
        cfg.cards.forEach(c => { if (!onlyIds.includes(c.id)) placed[c.zone].push(c.id); });
        feedback = { kind: 'warn', msg: '🎯 Repaso quirúrgico: vamos a reubicar SOLO las ' + tray.length + ' fichas que dudaste.' };
      } else {
        isMissedRound = false;
        tray = shuffle(cfg.cards.map(c => c.id));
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
          const pct = Math.round((firstTryOk / roundTotal) * 100);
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
      const done = roundTotal - tray.length;
      const isWin = mode === 'play' && tray.length === 0;
      const colsCls = 'cols-' + Math.min(5, Math.max(3, cfg.zones.length));

      // 1. Toolbar
      let tHtml = '<div class="game-toolbar">';
      tHtml += '  <div class="pills-row">';
      tHtml += '    <span class="pills-label">Baraja:</span>';
      tHtml += '    <button type="button" class="pill' + (deck === 'cases' ? ' active' : '') + '" data-g-deck="cases" aria-pressed="' + (deck === 'cases') + '">⚖️ Casos reales</button>';
      tHtml += '    <button type="button" class="pill' + (deck === 'law' ? ' active' : '') + '" data-g-deck="law" aria-pressed="' + (deck === 'law') + '">📜 Reglas del Código</button>';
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

      // 2. Persistent Live Feedback
      const fbCls = feedback.kind === 'ok' ? 'state-ok' : feedback.kind === 'err' ? 'state-err' : feedback.kind === 'warn' ? 'state-warn' : '';
      fbEl.className = 'game-feedback gb-fb ' + fbCls;
      fbEl.innerHTML =
        '<div style="flex:1;min-width:240px;">' + esc(feedback.msg) + '</div>' +
        (mode === 'play'
          ? '<div class="game-stats"><span class="stat-pill">' + (isMissedRound ? 'Repaso: ' : 'Ubicadas: ') + done + ' / ' + roundTotal + '</span><span class="stat-pill">Racha: ' + streak + '</span></div>'
          : '');

      // 3. Body (tray + board + footer)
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
          html += '  <div class="deck-meta"><strong>' + (deck === 'cases' ? '⚖️ Caso real' : '📜 Regla') + ' · Carta ' + (done + 1) + ' de ' + roundTotal + '</strong><span>Tocá la casilla abajo, arrastrá o apretá tecla <b>1–' + cfg.zones.length + '</b> (<b>H</b> = pista)</span></div>';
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
        const expCount = cfg.cards.filter(c => c.zone === z.id).length;
        const canDrop = mode === 'play' && tray.length > 0;
        const subText = (mode === 'play' && z.playSub !== undefined) ? z.playSub : (z.sub || '');
        html += '<section class="drop-zone' + (canDrop ? ' clickable' : '') + '" data-zone="' + esc(z.id) + '" style="--z-accent:' + z.accent + ';--z-tint:' + z.tint + ';--z-border:' + z.border + ';">';
        html += '  <header class="dz-head"><div class="dz-top"><h3>' + (mode === 'play' ? '<kbd class="kbd-num">' + (idx + 1) + '</kbd>' : '') + esc(z.title) + '</h3><span class="dz-count">' + list.length + '/' + expCount + '</span></div><div class="dz-sub">' + esc(subText) + '</div></header>';
        if (!(mode === 'play' && hideRules)) {
          html += '  <div class="dz-rule"><strong>Clave:</strong> ' + esc(z.rule) + '</div>';
        }
        html += '  <div class="dz-body">';
        if (list.length === 0) {
          html += '    <div class="dz-empty">' + (canDrop ? 'Clic aquí (tecla ' + (idx + 1) + ') o soltá' : 'Sin fichas aún') + '</div>';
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
        zEl.addEventListener('dragover', e => { if (mode === 'play') { e.preventDefault(); zEl.classList.add('drag-over'); } });
        zEl.addEventListener('dragleave', e => { if (!zEl.contains(e.relatedTarget)) zEl.classList.remove('drag-over'); });
        zEl.addEventListener('drop', e => {
          if (mode !== 'play') return;
          e.preventDefault();
          zEl.classList.remove('drag-over');
          const id = dragId || (e.dataTransfer ? e.dataTransfer.getData('text/plain') : '');
          attemptPlace(id, zId);
        });
        zEl.addEventListener('click', e => {
          if (mode !== 'play' || e.target.closest('.placed-item')) return;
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
          reglas: (mode === 'play' && !hideRules) ? '1' : null
        };
      },
      applyParams(p) {
        const wantDeck = p.get('baraja');
        deck = (wantDeck === 'law' || wantDeck === 'cases') ? wantDeck : 'cases';
        const wantView = p.get('vista');
        playView = (wantView === 'tray' || wantView === 'deck') ? wantView : 'deck';
        hideRules = p.get('reglas') !== '1';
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

  // ==================== 4. PESTAÑA 1: ESTADO, FORMA DE GOBIERNO Y PIRÁMIDE ====================
  const PYR_LEVELS = [
    {
      n: 1,
      label: '1. Constitución Nacional + DD.HH. con jerarquía constitucional',
      short: 'CN (art. 31) + Tratados de DD.HH. (art. 75 inc. 22)',
      svgShort: 'CN (art. 31) + DD.HH. (art. 75 inc. 22)',
      color: '#17304d', tint: '#e7f0fb',
      detail: 'Cúspide absoluta del ordenamiento jurídico argentino tras la Reforma de 1994: la Constitución Nacional (art. 31), las convenciones internacionales de DD.HH. enumeradas en el art. 75 inc. 22 (2° párr.) y las incorporadas por el procedimiento de su último párrafo.',
      trap: 'Ninguna ley, tratado común ni constitución provincial puede contradecir este techo.',
      hint: 'Es el techo supremo del bloque federal: ninguna norma puede estar por encima.'
    },
    {
      n: 2,
      label: '2. Tratados de Integración Regional (art. 75 inc. 24)',
      short: 'Tratados de Integración Regional (art. 75 inc. 24 CN)',
      svgShort: 'Tratados de Integración (art. 75 inc. 24)',
      color: '#285dab', tint: '#edf3fc',
      detail: 'Tratados que delegan competencias y jurisdicción a organizaciones supraestatales en condiciones de reciprocidad e igualdad (ej. integración latinoamericana). Tienen jerarquía superior a las leyes.',
      trap: 'En la pirámide exacta de M1 pág. 5 están por debajo de la CN+DD.HH. pero por encima de los demás tratados comunes y concordatos.',
      hint: 'Están inmediatamente debajo del techo constitucional y arriba de los tratados comunes.'
    },
    {
      n: 3,
      label: '3. Otros Tratados Internacionales y Concordatos',
      short: 'Otros Tratados y Concordatos con la Santa Sede (arts. 27 y 75 inc. 22)',
      svgShort: 'Otros Tratados y Concordatos (arts. 27 y 75.22)',
      color: '#0b7274', tint: '#eaf6f6',
      detail: 'Tratados internacionales sin jerarquía constitucional y Concordatos celebrados con la Santa Sede. Tienen jerarquía superior a las leyes nacionales, pero inferiores a la Constitución (art. 27 CN).',
      trap: 'Están debajo de los tratados de integración regional, pero ARRIBA de las leyes del Congreso.',
      hint: 'Ocupan el escalón medio: debajo de integración regional y arriba de las leyes nacionales.'
    },
    {
      n: 4,
      label: '4. Leyes del Congreso, DNU y Decretos Delegados',
      short: 'Leyes del Congreso (art. 28) · DNU (99 inc. 3) · Delegados (art. 76)',
      svgShort: 'Leyes del Congreso (28) · DNU (99.3) · Delegados (76)',
      color: '#7354a5', tint: '#f3effa',
      detail: 'Leyes sancionadas por el Congreso de la Nación (que no pueden alterar principios y garantías de la CN, art. 28), junto con los Decretos de Necesidad y Urgencia (art. 99 inc. 3) y los Decretos Delegados (art. 76) en materias comunes.',
      trap: 'Los DNU y Decretos Delegados tienen rango legal (junto con las leyes), no rango meramente reglamentario.',
      hint: 'Se ubican por debajo de todos los tratados internacionales y arriba de los decretos reglamentarios.'
    },
    {
      n: 5,
      label: '5. Decretos Reglamentarios del Poder Ejecutivo Nacional (art. 99 inc. 2)',
      short: 'Decretos reglamentarios del Poder Ejecutivo Nacional (art. 99 inc. 2 CN)',
      svgShort: 'Decretos Reglamentarios del Poder Ejecutivo (art. 99 inc. 2)',
      color: '#9a6e14', tint: '#fff8e6',
      detail: 'Reglamentos de ejecución dictados por el Poder Ejecutivo Nacional para detallar la aplicación de las leyes sin alterar su espíritu ni contradecirlas.',
      trap: 'Por debajo de todo el bloque federal se subordinan la legislación provincial (arts. 5 y 31 CN) y el derecho municipal (art. 123 CN).',
      hint: 'Detallan las leyes sin alterar su espíritu: son el último escalón del bloque federal.'
    }
  ];

  function buildEstadoVisual() {
    const host = document.getElementById('sub-estado-visual');
    if (!host) return;
    let selLvl = 1;

    // Geometría ampliada 760x362: cero desbordes en los 5 niveles y base
    const widths = [350, 430, 510, 590, 670];
    let svg = '<svg viewBox="0 0 760 362" aria-label="Pirámide normativa post-1994">';
    PYR_LEVELS.forEach((lv, i) => {
      const w = widths[i];
      const x = (760 - w) / 2;
      const y = 12 + i * 56;
      svg += '<g class="svg-click" data-pyr="' + lv.n + '" role="button" tabindex="0" aria-label="' + esc(lv.label) + '" aria-pressed="false">';
      svg += '  <rect class="svg-box" x="' + x + '" y="' + y + '" width="' + w + '" height="48" rx="9" fill="' + lv.tint + '" stroke="' + lv.color + '" stroke-width="2"/>';
      svg += '  <text class="pyr-t1" x="380" y="' + (y + 20) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + lv.color + '">NIVEL ' + lv.n + '</text>';
      svg += '  <text class="pyr-t2" x="380" y="' + (y + 38) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1c354a">' + esc(lv.svgShort) + '</text>';
      svg += '</g>';
    });
    svg += '<rect x="20" y="302" width="720" height="48" rx="9" fill="#f1f5f8" stroke="#9fb5c7" stroke-dasharray="5 3" stroke-width="1.6"/>';
    svg += '<text x="380" y="322" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c354a">SUBORDINACIÓN LOCAL: Legislación Provincial (arts. 5 y 31 CN) + Municipal (art. 123 CN)</text>';
    svg += '<text x="380" y="340" text-anchor="middle" font-size="11" fill="#536c7d">Deben respetar el sistema representativo-republicano y garantías de la CN</text>';
    svg += '</svg>';

    // Montaje único: NO destruye <details>, .k.revealed ni el foco al cliquear la pirámide
    host.innerHTML = [
      '<div class="mnemo-strip"><strong>Brújula M1 (págs. 2–10):</strong> El Derecho nace del <strong>contrato social</strong> y el <strong>Estado de Derecho</strong> somete al poder a la ley. El Estado tiene 4 elementos (Territorio, Población, Poder y Gobierno). Las provincias son <strong>autónomas</strong>, NO soberanas; desde 1994 hay <strong>4 órdenes de gobierno</strong> (Nación, Provincias, CABA y Municipios).</div>',
      '<div class="svg-split">',
      '  <div class="card"><div class="card-head"><h2>Pirámide Normativa Post-1994 ' + infoDot('art31', 'Art. 31 CN') + '</h2><span class="badge-chip">Clic en cada nivel · M1 pág. 5</span></div><div class="canvas-shell">' + svg + '</div></div>',
      '  <aside class="inspector-panel" id="pyrInspector"></aside>',
      '</div>',
      '<div class="grid-4">',
      '  <article class="card"><div class="card-head"><h3>1. Territorio</h3><span class="badge-chip teal">pág. 2</span></div><p style="margin:0;font-size:13.5px;">Espacio geográfico (<span class="k">tierra, aguas y aire</span>) donde el Estado ejerce soberanía y se asienta la población.</p></article>',
      '  <article class="card"><div class="card-head"><h3>2. Población</h3><span class="badge-chip teal">pág. 2</span></div><p style="margin:0;font-size:13.5px;">Elemento humano: conjunto de seres humanos con asiento más o menos permanente.</p></article>',
      '  <article class="card"><div class="card-head"><h3>3. Poder ' + infoDot('coercion', 'Poder') + '</h3><span class="badge-chip teal">pág. 2</span></div><p style="margin:0;font-size:13.5px;">Dos elementos: <span class="k">autoridad y coerción</span>. El Estado tiene el monopolio de la coerción.</p></article>',
      '  <article class="card"><div class="card-head"><h3>4. Gobierno ' + infoDot('constituyente', 'Constituyente') + '</h3><span class="badge-chip teal">pág. 3</span></div><p style="margin:0;font-size:13.5px;">Órganos que ejercen el Poder (<span class="k">PE, PL y PJ</span>). Creados por el Poder Constituyente.</p></article>',
      '</div>',
      '<div class="grid-3">',
      '  <article class="card"><div class="card-head"><h3>Representativa ' + infoDot('jurados_directa', 'Democracia directa') + '</h3><span class="badge-chip">Arts. 1 y 22 CN</span></div><p style="margin:0;font-size:13.5px;">Democracia indirecta (el pueblo gobierna por representantes). En 1994 se sumaron 2 formas <span class="k">semidirectas</span>: iniciativa popular (<span class="k">art. 39</span>) y consulta popular (<span class="k">art. 40</span>). Ejemplo de directa en M1: <span class="k">juicio por jurados</span>.</p></article>',
      '  <article class="card"><div class="card-head"><h3>Republicana</h3><span class="badge-chip purp">7 caracteres</span></div><p style="margin:0;font-size:13.5px;">Soberanía popular, igualdad ante la ley, elección popular, <span class="k">periodicidad</span>, <span class="k">responsabilidad</span>, <span class="k">publicidad</span> de actos y separación de poderes (control recíproco).</p></article>',
      '  <article class="card"><div class="card-head"><h3>Federal ' + infoDot('autonomia_autarquia', 'Autonomía, Soberanía y Autarquía') + '</h3><span class="badge-chip gold">4 órdenes</span></div><p style="margin:0;font-size:13.5px;">Descentralización territorial en provincias <span class="k">autónomas</span> (NO soberanas). M1 pág. 8 caracteriza nuestro federalismo como <span class="k">descentralización atenuada con fuertes notas unitarias</span>. Desde 1994: <span class="k">4 órdenes</span> (Nación, Provincias, <span class="k">CABA</span> y Municipios). Unitario = solo <span class="k">autarquía</span>.</p></article>',
      '</div>',
      '<details class="m1-acc"><summary><span>📌 Profundizar: Contrato Social, Estado de Derecho, Subordinación y los 5 rasgos de la Autonomía Municipal</span><span class="acc-right"><span class="acc-pill">M1 págs. 2–10 y 14</span><span class="acc-chev">▼</span></span></summary><div class="acc-body"><p><strong>Contrato social y Estado de Derecho (págs. 2–3):</strong> El contrato social es el acuerdo voluntario del grupo sobre derechos, deberes y autoridad que se plasma en la Constitución. En el Estado de Derecho el propio poder estatal está sometido a normas jurídicas y garantías.</p><p><strong>Subordinación federal ' + infoDot('subordinacion', 'Subordinación') + ':</strong> art. 5 CN (condiciones de constituciones provinciales: sistema representativo-republicano, principios/garantías, justicia, régimen municipal y educación primaria), art. 6 (intervención federal), art. 23 (estado de sitio) y art. 31 (supremacía).</p><p><strong>Art. 123 CN (1994) — 5 órdenes de la autonomía municipal:</strong> institucional, político, administrativo, económico y financiero.</p><ul><li><strong>5 notas de la autonomía municipal (págs. 9–10):</strong> (1) Auto-normatividad constituyente; (2) <strong>Auto-acefalía</strong> (sic en M1; en doctrina «autocefalía»: capacidad de elegir sus representantes); (3) Autarquía (autosuficiencia económica con recursos propios); (4) Materia o contenido propio (facultades legislativas y jurisdiccionales); (5) Auto-determinación política (salvo fiscalización de sus actos).</li></ul></div></details>'
    ].join('');

    const insEl = host.querySelector('#pyrInspector');
    function updatePyr() {
      const L = PYR_LEVELS.find(x => x.n === selLvl) || PYR_LEVELS[0];
      host.querySelectorAll('[data-pyr]').forEach(g => {
        const n = parseInt(g.dataset.pyr, 10);
        const lv = PYR_LEVELS[n - 1];
        const isSel = n === selLvl;
        g.classList.toggle('selected', isSel);
        g.setAttribute('aria-pressed', isSel ? 'true' : 'false');
        g.querySelector('.svg-box').setAttribute('fill', isSel ? lv.color : lv.tint);
        g.querySelector('.pyr-t1').setAttribute('fill', isSel ? '#ffffff' : lv.color);
        g.querySelector('.pyr-t2').setAttribute('fill', isSel ? '#eef5fc' : '#1c354a');
      });
      insEl.innerHTML =
        '<span class="badge-chip">Nivel ' + L.n + ' de 5</span>' +
        '<h3>' + esc(L.label) + '</h3>' +
        '<p>' + esc(L.detail) + '</p>' +
        '<div class="ins-trap"><b>⚡ Clave de examen</b>' + esc(L.trap) + '</div>' +
        '<p style="margin-top:10px;font-size:12.5px;color:var(--muted);"><strong>Control de constitucionalidad (pág. 5):</strong> mecanismo procesal que verifica si una ley, decreto, sentencia judicial, acto administrativo o acto de particular contradice la CN; si la viola, se declara inconstitucional y no produce efectos.</p>';
    }

    host.querySelectorAll('[data-pyr]').forEach(el => {
      const go = () => { selLvl = parseInt(el.dataset.pyr, 10); updatePyr(); };
      el.addEventListener('click', go);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });

    updatePyr();
    refreshMemory();
  }

  function buildEstadoPyramidGame() {
    const host = document.getElementById('sub-estado-pyr');
    if (!host) return;
    let pool = shuffle(PYR_LEVELS.map(l => l.n));
    let filled = {};
    let sel = pool[0];
    let fb = { kind: 'info', msg: '🧱 Armá la Pirámide Post-1994 de arriba (Nivel 1, techo) hacia abajo (Nivel 5). Seleccioná una norma y tocá su escalón (o apretá teclas 1–5).' };

    host.innerHTML =
      '<div class="game-toolbar"><div class="pills-row"><strong>Constructor de la Pirámide Normativa (M1 pág. 5)</strong></div><button type="button" class="tool-btn" id="pyrResetBtn">🔄 Desordenar de nuevo</button></div>' +
      '<div class="game-feedback" id="pyrFb" role="status" aria-live="polite"></div>' +
      '<div id="pyrBody"></div>';

    const fbEl = host.querySelector('#pyrFb');
    const bodyEl = host.querySelector('#pyrBody');

    function placeAt(slotN) {
      if (filled[slotN] || !sel) return;
      if (sel === slotN) {
        filled[slotN] = true;
        pool = pool.filter(x => x !== sel);
        sel = pool[0] || null;
        fb = pool.length === 0
          ? { kind: 'ok', msg: '🏆 ¡Pirámide perfecta! CN+DD.HH. (1) → Integración (2) → Otros Tratados (3) → Leyes/DNU/Delegados (4) → Reglamentarios (5).' }
          : { kind: 'ok', msg: '✅ ¡Correcto! ' + PYR_LEVELS[slotN - 1].detail };
        render();
      } else {
        const real = PYR_LEVELS.find(x => x.n === sel);
        fb = { kind: 'err', msg: '❌ Esa norma no va en el Nivel ' + slotN + '. Pista: ' + (sel < slotN ? 'va MÁS ARRIBA en la pirámide. ' : 'va MÁS ABAJO en la pirámide. ') + real.hint };
        render();
      }
    }

    function render() {
      const done = Object.keys(filled).length;
      const isWin = done === 5;
      const widths = ['54%', '66%', '78%', '90%', '100%'];

      fbEl.className = 'game-feedback ' + (fb.kind === 'ok' ? 'state-ok' : fb.kind === 'err' ? 'state-err' : '');
      fbEl.innerHTML = '<div style="flex:1;">' + esc(fb.msg) + '</div><span class="stat-pill">Ubicados: ' + done + '/5</span>';

      let html = '';
      if (!isWin) {
        html += '<div class="game-tray"><div class="deck-meta" style="margin-bottom:8px;"><strong>Normas sueltas (' + pool.length + ')</strong><span>Hacé clic en una norma y luego en su escalón (o apretá teclas <b>1–5</b>)</span></div><div class="tray-cards">';
        pool.forEach(n => {
          const lv = PYR_LEVELS.find(x => x.n === n);
          html += '<button type="button" class="tray-chip' + (sel === n ? ' selected' : '') + '" data-p-chip="' + n + '">' + esc(lv.short) + '</button>';
        });
        html += '</div></div>';
      }
      html += '<div class="pyr-slots">';
      PYR_LEVELS.forEach((lv, i) => {
        const isF = Boolean(filled[lv.n]);
        html += '<button type="button" class="pyr-slot' + (isF ? ' filled' : '') + '" style="--slot-w:' + widths[i] + ';" data-p-slot="' + lv.n + '"><span class="pyr-slot-num">NIVEL ' + lv.n + '</span><span style="flex:1;text-align:center;font-weight:700;">' + (isF ? esc(lv.short) : (i === 0 ? 'Techo supremo — clic o tecla 1' : i === 4 ? 'Escalón inferior federal — clic o tecla 5' : 'Escalón ' + lv.n + ' — clic o tecla ' + lv.n)) + '</span></button>';
      });
      html += '</div>';
      bodyEl.innerHTML = html;

      bodyEl.querySelectorAll('[data-p-chip]').forEach(b => b.addEventListener('click', () => {
        sel = parseInt(b.dataset.pChip, 10);
        render();
      }));
      bodyEl.querySelectorAll('[data-p-slot]').forEach(b => b.addEventListener('click', () => {
        placeAt(parseInt(b.dataset.pSlot, 10));
      }));
    }

    host.querySelector('#pyrResetBtn').addEventListener('click', () => {
      pool = shuffle(PYR_LEVELS.map(l => l.n));
      filled = {};
      sel = pool[0];
      fb = { kind: 'info', msg: '🧱 Pirámide mezclada. Ubicalos del techo (1) a la base (5).' };
      render();
    });

    interactiveRegistry.push({
      isVisible: () => host.offsetParent !== null && pool.length > 0,
      onKey: (e) => {
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= 5) {
          e.preventDefault();
          placeAt(n);
          return true;
        }
        return false;
      }
    });

    render();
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
        host.innerHTML = '<div class="duel-card" style="text-align:center;"><h3>🏆 ' + esc(title) + ' completado</h3><p style="font-size:16px;font-weight:700;">Puntaje: ' + ok + ' / ' + queue.length + ' (' + pct + '%)</p><button type="button" class="tool-btn primary" id="duelRestart">🔄 Jugar otra vez (opciones mezcladas)</button></div>';
        host.querySelector('#duelRestart').addEventListener('click', () => {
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
        html += '<div class="game-feedback ' + (lastPick === it.ans ? 'state-ok' : 'state-err') + '" role="status" aria-live="polite" style="margin-top:14px;"><div>' + esc(fb) + '</div><button type="button" class="tool-btn primary" id="duelNext">' + (pos + 1 < queue.length ? 'Siguiente (Enter) →' : 'Ver resultado (Enter)') + '</button></div>';
      } else {
        html += '<div style="margin-top:10px;font-size:12px;color:var(--muted);">Atajo de teclado: apretá <b>1–' + it.opts.length + '</b> para responder y <b>Enter</b> para avanzar.</div>';
      }
      html += '</div>';
      host.innerHTML = html;

      host.querySelectorAll('[data-d-opt]').forEach(b => b.addEventListener('click', () => {
        pickOption(parseInt(b.dataset.dOpt, 10));
      }));
      const next = host.querySelector('#duelNext');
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
          e.preventDefault();
          nextQ();
          return true;
        }
        return false;
      }
    });

    render();
  }

  // ==================== 5. PESTAÑA 2: PODERES (NACIÓN · MENDOZA · MUNICIPIOS) ====================
  function buildPoderesVisual() {
    const host = document.getElementById('sub-poderes-visual');
    if (!host) return;
    let selPower = 'ejecutivo';

    const DATA = {
      legislativo: {
        rule: 'Nación y Mendoza son BICAMERALES (Diputados + Senadores); en los 18 Municipios de Mendoza el Concejo Deliberante es UNICAMERAL.',
        lanes: [
          {
            title: 'Congreso de la Nación', badge: 'Art. 44 CN · págs. 11–13', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0',
            rows: [
              ['Naturaleza', '<span class="k">Bicameral</span>, colegiado y complejo (un órgano formado por dos). Excepcionalmente ejerce funciones judiciales (juicio político) y administrativas.'],
              ['Diputados (Pueblo) ' + infoDot('dhondt', 'D’Hondt y PASO'), '1 c/ 33.000 hab. (o fracc. ≥ 16.500) · Sistema D’Hondt · Edad <span class="k">25 años</span> · <span class="k">4 años</span> ciudadanía · Nativo o 2 años residencia · Mandato <span class="k">4 años</span>.'],
              ['Senadores (Provincias + CABA)', '3 por provincia + 3 CABA = <span class="k">72 senadores</span> (2 mayoría, 1 minoría) · Edad <span class="k">30 años</span> · <span class="k">6 años</span> ciudadanía · Renta 2.000 pesos fuertes · Mandato <span class="k">6 años</span>.'],
              ['2 Funciones', 'Orientación política (sanción de leyes) y función de control (fiscaliza Poder Ejecutivo y Judicial).']
            ]
          },
          {
            title: 'Legislatura de Mendoza', badge: 'Art. 64 Const. Mza. · pág. 13', accent: '#0b7274', tint: '#eaf6f6', border: '#9fd4d4',
            rows: [
              ['Estructura', '<span class="k">Bicameral</span> (Cámara de Diputados y Cámara de Senadores) según art. 64 Constitución de Mendoza.'],
              ['Elección', 'Elegidos directamente por el pueblo por <span class="k">secciones electorales</span>.'],
              ['Atribuciones', 'Previstas en el art. 99 de la Constitución de Mendoza.']
            ]
          },
          {
            title: 'Municipios de Mendoza (18)', badge: 'Ley 1079 (1934) · págs. 13–14', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882',
            rows: [
              ['Órgano Legislativo', 'Concejo Deliberante <span class="k">UNICAMERAL</span> (diferencia clave frente a Nación y Provincia).'],
              ['Marco legal', 'Regidos por la <span class="k">Ley Orgánica de Municipalidades N° 1079</span> (1934) y arts. 199 inc. 6° / 200 inc. 6° Const. Mza.'],
              ['Padrón y PASO', 'Rige sistema PASO (Primarias, Abiertas, Simultáneas y Obligatorias · <span class="k">Ley 8619</span>) y <span class="k">votan extranjeros</span> inscriptos en el padrón electoral de extranjeros.']
            ]
          }
        ],
        accTitle: '📌 Ver cuadro comparativo Diputados vs. Senadores (M1 pág. 12)',
        accHtml: '<div class="mini-table-wrap"><table class="mini-table"><thead><tr><th>Rasgo</th><th>Diputados (Nación)</th><th>Senadores (Nación)</th></tr></thead><tbody><tr><td><strong>Representación</strong></td><td>Pueblo de la Nación</td><td>Provincias y CABA</td></tr><tr><td><strong>Número</strong></td><td>1 cada 33.000 hab. (o fracc. ≥ 16.500, art. 45)</td><td>3 por provincia + 3 CABA = <strong>72</strong> (art. 54)</td></tr><tr><td><strong>Elección</strong></td><td>Directa · Sistema proporcional D’Hondt</td><td>Directa · 2 mayoría + 1 primera minoría</td></tr><tr><td><strong>Edad mínima</strong></td><td><strong>25 años</strong></td><td><strong>30 años</strong></td></tr><tr><td><strong>Ciudadanía</strong></td><td><strong>4 años</strong> en ejercicio</td><td><strong>6 años</strong> en ejercicio</td></tr><tr><td><strong>Residencia</strong></td><td>Nativo o 2 años inmediata</td><td>Nativo o 2 años inmediata (+ renta 2.000 pesos fuertes)</td></tr><tr><td><strong>Duración</strong></td><td><strong>4 años</strong></td><td><strong>6 años</strong></td></tr></tbody></table></div>'
      },
      ejecutivo: {
        rule: 'Triple contraste de reelección inmediata: Presidente = SÍ (1 vez, 4 años) · Gobernador Mendoza = NO · Intendente Mendoza = SÍ.',
        lanes: [
          {
            title: 'Poder Ejecutivo Nacional (PEN)', badge: 'Arts. 87–100 CN · págs. 14–19', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0',
            rows: [
              ['Duración y Reelección', 'Mandato de <span class="k">4 años</span> (antes de 1994 eran 6). Reelegible por <span class="k">1 período inmediato</span>; luego esperar 4 años. En 1994 se quitó el requisito de religión católica.'],
              ['Vicepresidente ' + infoDot('vice_pl', 'Vicepresidente'), '<span class="k">NO integra el PE</span> (solo suple al Presidente); <span class="k">SÍ integra el PL</span> como Presidente del Senado.'],
              ['4 Jefaturas (art. 99)', 'Jefe de Estado (no implica superioridad; recibe diplomáticos, inc. 11) · Jefe de Gobierno · Jefe de la Administración (Jefe de Gabinete ejerce la adm. general, art. 100) · Comandante en Jefe de FF.AA. (conserva mando aunque delegue).'],
              ['Leyes y DNU ' + infoDot('dnu', 'DNU'), 'Participa en eficacia de leyes (<span class="k">promulgación, publicación y veto total o parcial</span>). DNU («decretos-leyes»): 4 prohibidas (<span class="k">penal, tributaria, electoral y partidos políticos</span>), <span class="k">10 + 10 días</span>, sin sanción tácita (aprobar por silencio) y ley especial por <span class="k">mayoría absoluta</span>.']
            ]
          },
          {
            title: 'Poder Ejecutivo de Mendoza', badge: 'Art. 120 Const. Mza. · pág. 19', accent: '#0b7274', tint: '#eaf6f6', border: '#9fd4d4',
            rows: [
              ['Elección', 'Gobernador y Vicegobernador elegidos directa y simultáneamente por <span class="k">distrito único</span> a <span class="k">simple mayoría</span> de votos emitidos (art. 120 Const. Mza.).'],
              ['PASO provinciales', 'Rige sistema PASO (Primarias, Abiertas, Simultáneas y Obligatorias) por <span class="k">Ley 8619</span> (nov. 2013).'],
              ['Reelección', '<span class="k">NO pueden ser reelectos</span> en forma inmediata (diferencia clave con Nación e Intendente).']
            ]
          },
          {
            title: 'Intendente Municipal (Mza)', badge: 'Art. 198 Const. Mza. · págs. 19–20', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882',
            rows: [
              ['Órgano Ejecutivo', 'Ejercido por un <span class="k">Intendente</span> en cada uno de los 18 departamentos (Ley 1079).'],
              ['Reelección', '<span class="k">SÍ es reelegible</span> según el art. 198 de la Constitución de Mendoza.'],
              ['Electorado', 'Rige PASO (Ley 8619) y <span class="k">votan extranjeros</span> inscriptos en el padrón especial.']
            ]
          }
        ],
        accTitle: '📌 Ver detalle: Nombramientos del Presidente (con/sin Senado) y Función Material vs. Órgano',
        accHtml: '<ul><li><strong>CON acuerdo del Senado:</strong> (1) Ministros de la Corte Suprema Nacional (<strong>2/3 presentes</strong> en sesión pública); (2) Jueces federales inferiores (terna vinculante del Consejo de la Magistratura + Senado); (3) <strong>Embajadores y diplomáticos</strong> (acuerdo para nombrar <strong>y también para remover</strong>); (4) Oficiales de FF.AA.</li><li><strong>SIN acuerdo del Senado:</strong> (1) <strong>Jefe de Gabinete y Ministros</strong> (nombra y remueve por sí solo); (2) Oficiales de secretarías, agentes consulares y empleados públicos (su remoción exige <strong>causa justificada</strong> por estabilidad del art. 14 bis CN).</li><li><strong>Función material vs. órgano ' + infoDot('funcion_material', 'Función material') + ':</strong> Cuando el Congreso o el Poder Judicial compran bienes, alquilan o nombran empleados, ejercen función materialmente <strong>administrativa</strong>.</li></ul>'
      },
      judicial: {
        rule: 'Corte Suprema Nacional (CSJN) = 5 miembros por Ley 26.183 (la CN no fija número) · Suprema Corte de Mendoza (SCJM) = mínimo 7 en Const. Mza. (art. 143) y 7 por Ley 9423.',
        lanes: [
          {
            title: 'Poder Judicial de la Nación', badge: 'Arts. 108–117 CN · págs. 21–25', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0',
            rows: [
              ['Garantías ' + infoDot('inamovilidad', 'Garantías PJ'), '<span class="k">Inamovilidad</span> (buena conducta, con el límite del <span class="k">art. 99 inc. 4 CN</span>) e <span class="k">intangibilidad</span> de remuneraciones.'],
              ['Corte Suprema Nacional (CSJN)', 'Asiento único en Capital Federal. CN no fija número → <span class="k">Ley 26.183 fija 5 miembros</span>. Designa PEN + <span class="k">2/3 presentes</span> Senado. Remueve: <span class="k">Juicio Político</span> (3 causales).'],
              ['Jueces Federales Inferiores ' + infoDot('terna_vinculante', 'Terna vinculante'), 'Consejo de la Magistratura (<span class="k">terna vinculante</span>) → PEN → Senado. Remueve: <span class="k">Jurado de Enjuiciamiento</span> (legisladores, magistrados y abogados).']
            ]
          },
          {
            title: 'Poder Judicial de Mendoza', badge: 'Arts. 142–144 Const. Mza. · págs. 25–30', accent: '#0b7274', tint: '#eaf6f6', border: '#9fd4d4',
            rows: [
              ['Suprema Corte (SCJM) ' + infoDot('juicio_mza', 'Juicio Político Mza'), 'Art. 143 Const. Mza. fija <span class="k">mínimo 7 miembros</span> (sin máximo) + Procurador General. Designa Gobernador + Senado. Remueve: <span class="k">Juicio Político</span> (4 causales, incl. <span class="k">desorden de conducta</span>; acusa cualquier habitante).'],
              ['Tribunales Inferiores', 'Consejo de la Magistratura (terna vinculante) → Gobernador → Senado (sesión pública). Remueve: <span class="k">Jury de Enjuiciamiento</span> (SCJM + igual nº senadores + igual nº diputados).'],
              ['Ministerios Públicos', 'Designados por PE + Senado. <strong>Ministerio Público Fiscal (MPF, Ley 8008):</strong> defiende legalidad, intereses de la sociedad y debido proceso (Procurador General <span class="k">inamovible</span>). <strong>Ministerio Público de la Defensa y Pupilar (MPD, Ley 8928):</strong> garantiza acceso a justicia en vulnerabilidad (Defensor General dura <span class="k">5 años</span>, confirmable).']
            ]
          },
          {
            title: 'Doble Jurisdicción y CSJN (sin PJ Municipal)', badge: 'Jurisdicción · págs. 21–24', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882',
            rows: [
              ['Monopolio Judicial', 'La función jurisdiccional (resolver litigios por sentencia y hacerla cumplir) es monopolio del Poder Judicial.'],
              ['Doble Jurisdicción', 'En cada provincia coexisten la <span class="k">Jurisdicción Federal</span> (excepción, arts. 116–117 CN) y la <span class="k">Jurisdicción Provincial</span> (Justicia Ordinaria). M1 no contempla un «Poder Judicial Municipal».'],
              ['Competencia CSJN (Originaria y Derivada)', '<strong>Originaria:</strong> asuntos de embajadores/ministros/cónsules extranjeros y causas en que sea parte una provincia. <strong>Derivada:</strong> apelación vía <span class="k">recurso extraordinario federal (Ley 48)</span>.']
            ]
          }
        ],
        accTitle: '📌 Ver diferencia clave: Jurado de Enjuiciamiento (Nación) vs. Jury de Enjuiciamiento (Mendoza)',
        accHtml: '<ul><li><strong>Nación (jueces federales inferiores):</strong> <strong>Jurado de Enjuiciamiento</strong> integrado por legisladores, magistrados y abogados de la matrícula federal. Su fallo solo produce remoción (si hay delito pasa luego a justicia ordinaria).</li><li><strong>Mendoza (jueces provinciales inferiores):</strong> <strong>Jury de Enjuiciamiento</strong> compuesto por <strong>miembros de la Suprema Corte + igual número de senadores + igual número de diputados</strong>.</li><li><strong>Cúpulas (CSJN y SCJM):</strong> ambos se remueven por <strong>Juicio Político</strong> (Nación: 3 causales; Mendoza: 4 causales sumando <em>desorden de conducta</em> y puede acusar cualquier habitante en plenitud de derechos civiles).</li></ul>'
      }
    };

    function paint() {
      const D = DATA[selPower];
      let html = '<div class="pills-row"><span class="pills-label">Elegí un Poder para comparar:</span>';
      html += '<button type="button" class="pill' + (selPower === 'legislativo' ? ' active' : '') + '" data-pw="legislativo" aria-pressed="' + (selPower === 'legislativo') + '">📜 Poder Legislativo</button>';
      html += '<button type="button" class="pill' + (selPower === 'ejecutivo' ? ' active' : '') + '" data-pw="ejecutivo" aria-pressed="' + (selPower === 'ejecutivo') + '">🏛️ Poder Ejecutivo</button>';
      html += '<button type="button" class="pill' + (selPower === 'judicial' ? ' active' : '') + '" data-pw="judicial" aria-pressed="' + (selPower === 'judicial') + '">⚖️ Poder Judicial</button>';
      html += '</div>';
      html += '<div class="mnemo-strip"><strong>Clave de comparación:</strong> ' + esc(D.rule) + '</div>';
      html += '<div class="grid-3">';
      D.lanes.forEach(ln => {
        html += '<article class="lane-card" style="--l-accent:' + ln.accent + ';--l-tint:' + ln.tint + ';--l-border:' + ln.border + ';">';
        html += '  <header class="lane-head"><h3>' + esc(ln.title) + '</h3><span class="badge-chip">' + esc(ln.badge) + '</span></header>';
        html += '  <div class="lane-body">';
        ln.rows.forEach(r => { html += '<div class="lane-row"><b>' + r[0] + '</b>' + r[1] + '</div>'; });
        html += '  </div>';
        html += '</article>';
      });
      html += '</div>';
      html += '<details class="m1-acc"><summary><span>' + esc(D.accTitle) + '</span><span class="acc-right"><span class="acc-pill">Ampliar</span><span class="acc-chev">▼</span></span></summary><div class="acc-body">' + D.accHtml + '</div></details>';
      host.innerHTML = html;

      host.querySelectorAll('[data-pw]').forEach(b => b.addEventListener('click', () => { selPower = b.dataset.pw; paint(); }));
      refreshMemory();
    }
    paint();
  }

  // ==================== 6. PESTAÑA 3: SCJM (LEY 9423) Y MINISTERIOS PÚBLICOS ====================
  const SCJM_MODES = {
    pleno: {
      badge: 'Arts. 2, 9 y 10 · Ley 9423',
      title: 'Tribunal en Pleno (los 7 Ministros)',
      fill: '#e7f0fb',
      body: 'Resuelve por mayoría simple las causas institucionales más graves (art. 2): conflictos entre poderes o municipios, inconstitucionalidad, causas derivadas de veredicto de Juicio por Jurados, reclamos contra reglamentos (art. 187 LPA 9003), derechos de incidencia colectiva, art. 229 CPCCyT y responsabilidad patrimonial de magistrados. En Superintendencia: define/aprueba/eleva el presupuesto (incs. 11–12), designa Administrador General, Secretarios y Prosecretarios Judiciales de SCJM, dicta Reglamento Interno/General y elige Presidencia (por 2/3; 3ª ronda mayoría simple) y Vices.',
      trap: 'Convocatoria extraordinaria a Pleno (art. 9) o Plenario (art. 10): 2 miembros de la sala sorteada o 3 Ministros SCJ.'
    },
    colegio: {
      badge: 'Arts. 7 y 8 · Ley 9423',
      title: 'Colegio de Jueces/zas (Salas sorteadas de 3)',
      fill: '#edf3fc',
      body: 'Reemplazó a las viejas Salas I y II fijas (Ley 4969 derogada). Para toda causa jurisdiccional que no corresponda al Pleno, al ingresar se sortean de modo auditable 3 de los 7 Ministros (las subrogancias también van por sorteo, art. 7). El 1° sorteado dirige el proceso, marca el orden de votación (art. 7) y ejerce facultades operativas de sustanciación y audiencias (art. 8).',
      trap: 'No confundir con el «Colegio de Jueces» penal de Ley 9040: en SCJM (Ley 9423) es el sistema de salas sorteadas de 3 Ministros.'
    },
    admin: {
      badge: 'Art. 3 Ley 9423 · llamada «Sala Tercera» en M1 pág. 27',
      title: 'Sala Administrativa (Presidencia + Vices 1ª y 2ª)',
      fill: '#fff8e6',
      body: 'Integrada por Presidencia + Vicepresidencia 1ª + Vicepresidencia 2ª (mandato de 2 años, reelegibles). Designa a los demás funcionarios y empleados (inc. 2), organiza turnos, ferias/recesos y asuetos (incs. 9–11), ejerce facultad disciplinaria previo sumario (inc. 12), atiende quejas por retardo de justicia (inc. 1), conduce la ejecución presupuestaria y rendición de cuentas (inc. 5; el Pleno aprueba y eleva el presupuesto), controla RRHH/matrículas y resuelve recurso jerárquico contra Administrador General (inc. 18) y recursos administrativos contra Presidencia (inc. 20).',
      trap: 'Elección art. 5: Presidencia exige 2/3 (simple mayoría en 3ª ronda). Vice 1ª sin voto del Presidente (salvo empate); Vice 2ª sin Presidente ni Vice 1ª.'
    }
  };

  function buildScjmVisual() {
    const host = document.getElementById('sub-scjm-visual');
    if (!host) return;
    let sel = 'pleno';

    // Geometría ampliada 820x322: cabecera 620px y 3 columnas de 250px (cero desbordes)
    const svg = [
      '<svg viewBox="0 0 820 322" aria-label="Los 7 Ministros de la SCJM en 3 modalidades según Ley 9423">',
      '  <rect x="100" y="12" width="620" height="58" rx="11" fill="#17304d"/>',
      '  <text x="410" y="36" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" class="svg-serif">SUPREMA CORTE DE JUSTICIA DE MENDOZA (SCJM)</text>',
      '  <text x="410" y="56" text-anchor="middle" font-size="11.5" fill="#cddff5">7 Ministros (Ley 9423 · mín. 7 art. 143 Const. Mza.) · Asiento: Ciudad de Mendoza</text>',
      '  <path d="M 410 70 L 410 96 M 141 96 L 679 96 M 141 96 L 141 118 M 410 96 L 410 118 M 679 96 L 679 118" stroke="#7d95aa" stroke-width="2" fill="none"/>',

      '  <g class="svg-click" data-sm="pleno" role="button" tabindex="0" aria-label="Modalidad 1: Tribunal en Pleno (7 Ministros)" aria-pressed="false">',
      '    <rect class="svg-box" x="16" y="118" width="250" height="186" rx="12" fill="#fff" stroke="#1c354a" stroke-width="2.2"/>',
      '    ' + topRoundedPath(16, 118, 250, 30, 12, '#1c354a'),
      '    <text x="141" y="137" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">1. EN PLENO (7 MINISTROS)</text>',
      '    <text x="141" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="#1c354a">Mayoría simple · Art. 2</text>',
      '    <text x="141" y="191" text-anchor="middle" font-size="11" fill="#355066">• Inconstitucionalidad</text>',
      '    <text x="141" y="210" text-anchor="middle" font-size="11" fill="#355066">• Conflictos poderes/municipios</text>',
      '    <text x="141" y="229" text-anchor="middle" font-size="11" fill="#355066">• Causas de Jurados · Colectivos</text>',
      '    <text x="141" y="248" text-anchor="middle" font-size="11" fill="#355066">• Reclamos reglamentos (187)</text>',
      '    <text x="141" y="272" text-anchor="middle" font-size="10.5" font-weight="800" fill="#285dab">Designa Admin. Gral. y Secretarios</text>',
      '    <text x="141" y="290" text-anchor="middle" font-size="10.5" fill="#536c7d">Convoca: 2 de sala o 3 Ministros</text>',
      '  </g>',

      '  <g class="svg-click" data-sm="colegio" role="button" tabindex="0" aria-label="Modalidad 2: Colegio de Jueces (Sala de 3)" aria-pressed="false">',
      '    <rect class="svg-box" x="285" y="118" width="250" height="186" rx="12" fill="#fff" stroke="#285dab" stroke-width="2.2"/>',
      '    ' + topRoundedPath(285, 118, 250, 30, 12, '#285dab'),
      '    <text x="410" y="137" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">2. COLEGIO (SALA DE 3)</text>',
      '    <text x="410" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="#285dab">Sorteo auditable · Arts. 7–8</text>',
      '    <text x="410" y="191" text-anchor="middle" font-size="11" fill="#355066">• Causas jurisdiccionales comunes</text>',
      '    <text x="410" y="210" text-anchor="middle" font-size="11" fill="#355066">• Civil, Laboral, Penal, Familia</text>',
      '    <text x="410" y="229" text-anchor="middle" font-size="11" fill="#355066">• Derogó Salas I y II fijas</text>',
      '    <text x="410" y="248" text-anchor="middle" font-size="11" fill="#355066">• Subrogancias también por sorteo</text>',
      '    <text x="410" y="272" text-anchor="middle" font-size="10.5" font-weight="800" fill="#285dab">1° sorteado dirige y ordena votos</text>',
      '    <text x="410" y="290" text-anchor="middle" font-size="10.5" fill="#536c7d">Apoyo: 2 Secretarías + Of. Gestión</text>',
      '  </g>',

      '  <g class="svg-click" data-sm="admin" role="button" tabindex="0" aria-label="Modalidad 3: Sala Administrativa" aria-pressed="false">',
      '    <rect class="svg-box" x="554" y="118" width="250" height="186" rx="12" fill="#fff" stroke="#9a6e14" stroke-width="2.2"/>',
      '    ' + topRoundedPath(554, 118, 250, 30, 12, '#9a6e14'),
      '    <text x="679" y="137" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">3. SALA ADMINISTRATIVA</text>',
      '    <text x="679" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="#9a6e14">Arts. 3–6 («Sala 3ª» en M1)</text>',
      '    <text x="679" y="191" text-anchor="middle" font-size="11" fill="#355066">• Presid. + Vice 1ª y 2ª (2 años)</text>',
      '    <text x="679" y="210" text-anchor="middle" font-size="11" fill="#355066">• Designa empleados y personal</text>',
      '    <text x="679" y="229" text-anchor="middle" font-size="11" fill="#355066">• Disciplina, ferias y asuetos</text>',
      '    <text x="679" y="248" text-anchor="middle" font-size="11" fill="#355066">• Recursos vs. Adm. Gral. / Pres.</text>',
      '    <text x="679" y="272" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9a6e14">Acordadas y Resoluc. → Bol. Of.</text>',
      '    <text x="679" y="290" text-anchor="middle" font-size="10.5" fill="#536c7d">Subroga por antigüedad en cargo</text>',
      '  </g>',
      '</svg>'
    ].join('');

    host.innerHTML = [
      '<div class="mnemo-strip"><strong>Clave Ley 9423 (derogó Ley 4969):</strong> Ya NO existen Salas I y II fijas. Los 7 Ministros actúan en <strong>Pleno (7)</strong>, en <strong>Colegio de Jueces (salas sorteadas de 3)</strong> o en la <strong>Sala Administrativa (3 autoridades)</strong>. ' + infoDot('acordadas', 'Acordadas y Resoluciones') + ' ' + infoDot('subrogancia', 'Subrogancias en Ley 9423') + '</div>',
      '<div class="svg-split">',
      '  <div class="card"><div class="card-head"><h2>Los 7 Ministros en 3 Modalidades</h2><span class="badge-chip">Clic en cada bloque</span></div><div class="canvas-shell">' + svg + '</div></div>',
      '  <aside class="inspector-panel" id="scjmInspector"></aside>',
      '</div>',
      '<div class="grid-2">',
      '  <article class="card"><div class="card-head"><h3>Pleno (art. 9) vs. Plenario (art. 10) ' + infoDot('pleno_vs_plenario', 'Pleno vs Plenario') + '</h3><span class="badge-chip red">Trampa Ley 9423</span></div><div class="mini-table-wrap"><table class="mini-table"><thead><tr><th>Aspecto</th><th>Sentencia en Pleno (art. 9)</th><th>Sentencia Plenaria (art. 10)</th></tr></thead><tbody><tr><td><strong>Convocan</strong></td><td colspan="2"><span class="k">2 miembros de sala sorteada</span> o <span class="k">3 Ministros SCJ</span></td></tr><tr><td><strong>Trámite</strong></td><td>Resuelve el caso entero (hasta llamamiento / antes de alegatos o deliberación penal)</td><td>Pregunta objetiva <span class="k">Sí o No</span> por cuerda separada</td></tr><tr><td><strong>Excus./Recus.</strong></td><td>Solo <span class="k">con causa</span></td><td><span class="k">NO existen</span></td></tr><tr><td><strong>Recursos</strong></td><td>Proceden los de ley procesal</td><td><span class="k">NO procede recurso alguno</span></td></tr></tbody></table></div></article>',
      '  <article class="card"><div class="card-head"><h3>3 Funciones SCJM + Ministerios Públicos</h3><span class="badge-chip teal">M1 págs. 27–30</span></div><ul class="clean-list"><li><strong>1. Administrativa/Superintendencia:</strong> reglamento, disciplina, empleados, matrículas, ferias y <span class="k">jurisdicción voluntaria</span> (trámites sin contraparte: sucesiones, partidas).</li><li><strong>2. Jurisdiccional:</strong> constitucionalidad, conflictos, contencioso-administrativas (demandas contra el Estado en única instancia), cárceles (M1 pág. 29) y recursos.</li><li><strong>3. Dirimente ' + infoDot('dirimente', 'Función Dirimente') + ':</strong> naturaleza <span class="k">prudencial</span> (NO jurisdiccional), modo <span class="k">gradual</span>, criterio de <span class="k">buena fe</span>.</li><li><strong>MPF (Ley 8008) y MPD (Ley 8928):</strong> designados por PE + Senado · Procurador General = <span class="k">inamovible</span> (legalidad y debido proceso) · Defensor/a General = <span class="k">5 años</span> confirmable (acceso a justicia en vulnerabilidad).</li></ul></article>',
      '</div>',
      '<details class="m1-acc"><summary><span>📌 Profundizar: Presidencia (art. 4), Elección (art. 5), Superintendencia Pleno (art. 2), Secretarías (art. 11) y Visión/Misión</span><span class="acc-right"><span class="acc-pill">M1 págs. 25–26 · L9423</span><span class="acc-chev">▼</span></span></summary><div class="acc-body"><ul><li><strong>Presidencia (art. 4 Ley 9423):</strong> preside y representa al Cuerpo y Sala Administrativa; adopta medidas urgentes dando cuenta; ejerce policía del Palacio Judicial; dicta providencias de mero trámite en Pleno/Plenario y controla la publicación informática de fallos (art. 146 Const. Mza.).</li><li><strong>Elección en una misma jornada (art. 5 Ley 9423):</strong> Presidencia por <strong>2/3</strong> (tras 2 rondas sin acuerdo, en 3ª ronda por simple mayoría de la totalidad). Vice 1ª por simple mayoría sin voto del Presidente <strong>(salvo empate)</strong>. Vice 2ª excluidos Presidente y Vice 1ª. Mandato: <strong>2 años, reelegibles</strong>.</li><li><strong>Otras facultades de Superintendencia del Pleno (art. 2):</strong> definir, aprobar y elevar el <strong>presupuesto</strong> (incs. 11–12), designar <strong>conjueces</strong> (incs. 6–7), Ministros Coordinadores (inc. 8), fijar horarios (inc. 9), memoria anual (inc. 13), régimen de cárceles (inc. 14 — ojo: M1 pág. 29 lo ubica en Jurisdiccionales), informes de indulto/conmutación (inc. 15) y representantes ante Consejo de la Magistratura (incs. 3 y 16).</li><li><strong>Soporte interno (art. 11 Ley 9423):</strong> Hasta <strong>2 Secretarías Judiciales</strong> (competencia originaria y apelación/revisión extraordinaria; requisitos <strong>art. 153 Const. Mza.</strong> para Secretario Judicial y <strong>art. 154 Const. Mza.</strong> para Prosecretario, quienes subrogan a Secretarios) + <strong>Oficina de Gestión</strong> instrumental.</li><li><strong>Visión PJM (pág. 25):</strong> Poder Judicial accesible, orientado a protección oportuna y ágil de derechos, con sistemas modernos/eficaces/eficientes y comunicación transparente. · <strong>Misión PJM (pág. 26):</strong> Afianzar la Justicia garantizando acceso igualitario y servicio ágil, eficiente y transparente a toda la comunidad de Mendoza.</li></ul></div></details>'
    ].join('');

    const insEl = host.querySelector('#scjmInspector');
    function updateScjm() {
      const M = SCJM_MODES[sel];
      host.querySelectorAll('[data-sm]').forEach(g => {
        const key = g.dataset.sm;
        const isSel = key === sel;
        g.classList.toggle('selected', isSel);
        g.setAttribute('aria-pressed', isSel ? 'true' : 'false');
        g.querySelector('.svg-box').setAttribute('fill', isSel ? SCJM_MODES[key].fill : '#ffffff');
      });
      insEl.innerHTML =
        '<span class="badge-chip">' + esc(M.badge) + '</span>' +
        '<h3>' + esc(M.title) + '</h3>' +
        '<p>' + esc(M.body) + '</p>' +
        '<div class="ins-trap"><b>⚡ Clave de examen</b>' + esc(M.trap) + '</div>';
    }

    host.querySelectorAll('[data-sm]').forEach(el => {
      const go = () => { sel = el.dataset.sm; updateScjm(); };
      el.addEventListener('click', go);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });

    updateScjm();
    refreshMemory();
  }

  // ==================== 7. PESTAÑA 4: FÁBRICA DEL ACTO ADMINISTRATIVO + ESTATUTO ====================
  const FACTORY_STAGES = {
    s1: {
      badge: 'Estación 1 · Arts. 28–45 Ley de Procedimiento Administrativo N° 9003 (M1 págs. 32–34)',
      title: 'Nacimiento: Los 4 Elementos del Acto',
      fill: '#edf3fc',
      body: 'El acto administrativo es una declaración unilateral en función administrativa con efectos jurídicos individuales directos (expresa decisión, cognición u opinión; el silencio solo vale como acto si una norma expresamente lo prevé, art. 28). En Mendoza (LPA 9003) exige 4 elementos: (1) Competencia (regla = incompetencia), (2) Objeto (cierto, lícito, determinado/determinable, posible, razonable y moral), (3) Voluntad (subjetiva: discernimiento, intención y libertad; objetiva: procedimiento legal), y (4) Forma (instrumentación escrita —lugar, fecha, firma y sello, arts. 41–44—/oral/signos + Motivación en los «considerandos», art. 45).',
      trap: 'La Motivación NO es un 5º elemento separado en M1: forma parte de FORMA (art. 45 LPA 9003).',
      dots: [infoDot('incompetencia', 'Regla de Competencia'), infoDot('motivacion', 'Motivación dentro de Forma')]
    },
    s2: {
      badge: 'Estación 2 · Arts. 46–48, 79–82, 96–99 LPA 9003 (M1 págs. 34–35)',
      title: 'Vida y Fuerza: Los 5 Caracteres',
      fill: '#eaf6f6',
      body: 'Tras la NOTIFICACIÓN correcta al interesado (en reglamentos es publicación en el Boletín Oficial), el acto despliega 5 caracteres: (1) Presunción de legitimidad (iuris tantum: admite prueba en contrario), (2) Ejecutividad (obligatorio al notificarse, ej. cambio de funciones), (3) Ejecutoriedad (la Administración lo ejecuta por sí misma, ej. clausura por salubridad), (4) Impugnabilidad (recursos) y (5) Estabilidad (irrevocabilidad en sede administrativa).',
      trap: '¡Trampa #1 de M1! El cobro de una multa NO tiene ejecutoriedad propia: requiere ejecución forzada ante un juez.',
      dots: [infoDot('legitimidad', 'Presunción de Legitimidad'), infoDot('ejecutoriedad', 'Ejecutividad vs. Ejecutoriedad')]
    },
    s3: {
      badge: 'Estación 3 · Arts. 49–50 LPA 9003 (M1 págs. 36–37)',
      title: 'Termómetro de Vicios (Clasificación Flexible)',
      fill: '#fff8e6',
      body: 'Si falla o se cumple deficientemente un requisito hay vicio (art. 49). La clasificación del art. 50 NO es rígida sino FLEXIBLE (la autoridad puede apartarse merituando el grado de antijuridicidad en el caso concreto): 1) Muy leve → NO afecta la validez; 2) Leve → Anulabilidad; 3) Grave → Nulidad; 4) Grosero → Inexistencia.',
      trap: 'Recordá la escalera exacta de 4 peldaños: Muy leve (Válido) · Leve (Anulable) · Grave (Nulo) · Grosero (Inexistente).',
      dots: [infoDot('simple_acto', 'Acto vs. Simple Acto vs. Reglamento')]
    },
    s4: {
      badge: 'Estación 4 · Arts. 96–99 LPA 9003 (M1 pág. 35)',
      title: 'Estabilidad, Excepciones y Acción de Lesividad',
      fill: '#f3effa',
      body: 'Un acto regular notificado que confirió derechos subjetivos (sin norma que autorice revocarlo) adquiere estabilidad. Si un acto viciado ya adquirió estabilidad, la Administración NO puede revocarlo sola: debe declararlo lesivo e iniciar Acción de Lesividad ante el juez.',
      trap: 'Solo 3 excepciones permiten revocar en sede administrativa pese a la estabilidad: (1) connivencia dolosa (engaño fraudulento), (2) revisión a favor del administrado y (3) actos precarios (ej. un permiso).',
      dots: [infoDot('estabilidad', 'Estabilidad y Lesividad')]
    }
  };

  function buildActoVisual() {
    const host = document.getElementById('sub-acto-visual');
    if (!host) return;
    let sel = 's1';

    // Geometría ampliada 1200x336: 4 columnas de 244px, subcajas 216px, píldora 94px en gap 108px
    const svg = [
      '<svg viewBox="0 0 1200 336" style="min-width:900px;" aria-label="Ciclo de vida del Acto Administrativo">',
      '  <defs><marker id="m1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 1L10 5L0 9z" fill="#355066"/></marker></defs>',
      '  <path d="M 260 168 L 364 168" stroke="#355066" stroke-width="2.4" fill="none" marker-end="url(#m1-arr)"/>',
      '  <rect x="267" y="136" width="94" height="22" rx="11" fill="#edf3fc" stroke="#285dab" stroke-width="1.5"/>',
      '  <text x="314" y="150.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#285dab">Notificación</text>',
      '  <path d="M 612 168 L 648 168" stroke="#355066" stroke-width="2.4" fill="none" marker-end="url(#m1-arr)"/>',
      '  <path d="M 896 168 L 932 168" stroke="#355066" stroke-width="2.4" fill="none" marker-end="url(#m1-arr)"/>',

      '  <g class="svg-click" data-fs="s1" role="button" tabindex="0" aria-label="Estación 1: Nacimiento y 4 Elementos del Acto" aria-pressed="false">',
      '    <rect class="svg-box" x="16" y="20" width="244" height="296" rx="12" fill="#fff" stroke="#285dab" stroke-width="2.2"/>',
      '    ' + topRoundedPath(16, 20, 244, 32, 12, '#285dab'),
      '    <text x="138" y="40" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">1. NACIMIENTO (4 ELEMENTOS)</text>',
      '    <rect x="30" y="66" width="216" height="48" rx="8" fill="#fff" stroke="#b7cef0"/><text x="138" y="87" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c354a">Competencia (art. 33)</text><text x="138" y="104" text-anchor="middle" font-size="10.5" fill="#536c7d">Regla: incompetencia</text>',
      '    <rect x="30" y="124" width="216" height="48" rx="8" fill="#fff" stroke="#b7cef0"/><text x="138" y="145" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c354a">Objeto (arts. 30–32)</text><text x="138" y="162" text-anchor="middle" font-size="10.5" fill="#536c7d">Cierto, lícito, posible, moral</text>',
      '    <rect x="30" y="182" width="216" height="48" rx="8" fill="#fff" stroke="#b7cef0"/><text x="138" y="203" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c354a">Voluntad (arts. 34–40)</text><text x="138" y="220" text-anchor="middle" font-size="10.5" fill="#536c7d">Subjetiva + procedimiento</text>',
      '    <rect x="30" y="240" width="216" height="60" rx="8" fill="#fff8e6" stroke="#e3c882"/><text x="138" y="260" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a6e14">Forma (arts. 41–45)</text><text x="138" y="276" text-anchor="middle" font-size="10.5" fill="#355066">Instrumentación +</text><text x="138" y="291" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9a6e14">Motivación (considerandos)</text>',
      '  </g>',

      '  <g class="svg-click" data-fs="s2" role="button" tabindex="0" aria-label="Estación 2: 5 Caracteres del Acto" aria-pressed="false">',
      '    <rect class="svg-box" x="368" y="20" width="244" height="296" rx="12" fill="#fff" stroke="#0b7274" stroke-width="2.2"/>',
      '    ' + topRoundedPath(368, 20, 244, 32, 12, '#0b7274'),
      '    <text x="490" y="40" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">2. FUERZA (5 CARACTERES)</text>',
      '    <rect x="382" y="66" width="216" height="38" rx="8" fill="#fff" stroke="#9fd4d4"/><text x="490" y="89" text-anchor="middle" font-size="11" font-weight="800" fill="#1c354a">1. Legitimidad (iuris tantum)</text>',
      '    <rect x="382" y="112" width="216" height="38" rx="8" fill="#fff" stroke="#9fd4d4"/><text x="490" y="135" text-anchor="middle" font-size="11" font-weight="800" fill="#1c354a">2. Ejecutividad (al notificar)</text>',
      '    <rect x="382" y="158" width="216" height="48" rx="8" fill="#fdf0f2" stroke="#e4aeb7"/><text x="490" y="178" text-anchor="middle" font-size="11" font-weight="800" fill="#a63749">3. Ejecutoriedad (por sí)</text><text x="490" y="196" text-anchor="middle" font-size="10.5" fill="#a63749">Excep.: cobro de MULTA → Juez</text>',
      '    <rect x="382" y="214" width="216" height="38" rx="8" fill="#fff" stroke="#9fd4d4"/><text x="490" y="237" text-anchor="middle" font-size="11" font-weight="800" fill="#1c354a">4. Impugnabilidad (recursos)</text>',
      '    <rect x="382" y="260" width="216" height="38" rx="8" fill="#fff" stroke="#9fd4d4"/><text x="490" y="283" text-anchor="middle" font-size="11" font-weight="800" fill="#1c354a">5. Estabilidad (irrevocable)</text>',
      '  </g>',

      '  <g class="svg-click" data-fs="s3" role="button" tabindex="0" aria-label="Estación 3: Escala Flexible de Vicios (art. 50)" aria-pressed="false">',
      '    <rect class="svg-box" x="652" y="20" width="244" height="296" rx="12" fill="#fff" stroke="#9a6e14" stroke-width="2.2"/>',
      '    ' + topRoundedPath(652, 20, 244, 32, 12, '#9a6e14'),
      '    <text x="774" y="40" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">3. VICIOS (FLEXIBLE · ART. 50)</text>',
      '    <rect x="666" y="70" width="216" height="48" rx="8" fill="#ebf7f1" stroke="#226a4a" stroke-width="1.5"/><text x="774" y="91" text-anchor="middle" font-size="12" font-weight="800" fill="#226a4a">1. MUY LEVE</text><text x="774" y="109" text-anchor="middle" font-size="11" fill="#1c354a">No afecta la validez</text>',
      '    <rect x="666" y="130" width="216" height="48" rx="8" fill="#fff8e6" stroke="#9a6e14" stroke-width="1.5"/><text x="774" y="151" text-anchor="middle" font-size="12" font-weight="800" fill="#9a6e14">2. LEVE</text><text x="774" y="169" text-anchor="middle" font-size="11" fill="#1c354a">Anulabilidad</text>',
      '    <rect x="666" y="190" width="216" height="48" rx="8" fill="#fceee8" stroke="#c05621" stroke-width="1.5"/><text x="774" y="211" text-anchor="middle" font-size="12" font-weight="800" fill="#c05621">3. GRAVE</text><text x="774" y="229" text-anchor="middle" font-size="11" fill="#1c354a">Nulidad</text>',
      '    <rect x="666" y="250" width="216" height="48" rx="8" fill="#fdf0f2" stroke="#a63749" stroke-width="1.5"/><text x="774" y="271" text-anchor="middle" font-size="12" font-weight="800" fill="#a63749">4. GROSERO</text><text x="774" y="289" text-anchor="middle" font-size="11" fill="#1c354a">Inexistencia</text>',
      '  </g>',

      '  <g class="svg-click" data-fs="s4" role="button" tabindex="0" aria-label="Estación 4: Estabilidad y Acción de Lesividad" aria-pressed="false">',
      '    <rect class="svg-box" x="936" y="20" width="248" height="296" rx="12" fill="#fff" stroke="#7354a5" stroke-width="2.2"/>',
      '    ' + topRoundedPath(936, 20, 248, 32, 12, '#7354a5'),
      '    <text x="1060" y="40" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">4. ESTABILIDAD Y SALIDA</text>',
      '    <rect x="950" y="70" width="220" height="66" rx="8" fill="#fff" stroke="#cfc0e8"/><text x="1060" y="91" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1c354a">Acto regular notificado</text><text x="1060" y="108" text-anchor="middle" font-size="10.5" fill="#536c7d">+ derechos subjetivos</text><text x="1060" y="125" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7354a5">= Irrevocable en sede adm.</text>',
      '    <rect x="950" y="148" width="220" height="66" rx="8" fill="#f3effa" stroke="#7354a5"/><text x="1060" y="169" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7354a5">Acción de Lesividad</text><text x="1060" y="186" text-anchor="middle" font-size="10.5" fill="#355066">Si acto viciado ya ganó</text><text x="1060" y="203" text-anchor="middle" font-size="10.5" fill="#355066">estabilidad → va al Juez</text>',
      '    <rect x="950" y="226" width="220" height="72" rx="8" fill="#fff8e6" stroke="#e3c882"/><text x="1060" y="246" text-anchor="middle" font-size="11" font-weight="800" fill="#9a6e14">3 Excepciones (revoca sola):</text><text x="1060" y="264" text-anchor="middle" font-size="10.5" fill="#355066">1) Connivencia dolosa</text><text x="1060" y="281" text-anchor="middle" font-size="10.5" fill="#355066">2) A favor adm. · 3) Precarios</text>',
      '  </g>',
      '</svg>'
    ].join('');

    host.innerHTML = [
      '<div class="mnemo-strip"><strong>Brújula Ley de Procedimiento Administrativo de Mendoza N° 9003 (LPA 9003):</strong> Regla = <span class="k">incompetencia</span> · Motivación va dentro de <span class="k">Forma</span> · Cobro de <span class="k">multa</span> va al Juez · Acto regular notificado con derechos subjetivos es <span class="k">irrevocable</span> (salvo 3 excepciones o <span class="k">Acción de Lesividad</span>) · Dictamen = <span class="k">simple acto interno</span>.</div>',
      '<div class="card"><div class="card-head"><h2>Fábrica / Ciclo de Vida del Acto Administrativo</h2><span class="badge-chip">Clic en cualquier columna para abrir detalles y ⓘ</span></div><div class="canvas-shell">' + svg + '</div></div>',
      '<aside class="inspector-panel" id="actoInspector"></aside>',
      '<div class="grid-2">',
      '  <details class="m1-acc"><summary><span>📌 Organización Administrativa: 4 Principios, Jerarquía y Competencia</span><span class="acc-right"><span class="acc-pill">M1 págs. 30–32</span><span class="acc-chev">▼</span></span></summary><div class="acc-body"><p><strong>4 principios de la organización administrativa (pág. 31):</strong> <span class="k">competencia, jerarquía, centralización y descentralización</span>.</p><p><strong>Jerarquía ' + infoDot('staff_line', 'Jerarquía, avocación y staff and line') + ':</strong> relación vertical (línea y grado) dentro de una misma persona jurídica. <strong>6 poderes del superior (art. 14 LPA 9003):</strong> dirigir/instruir, controlar/supervisar, <strong>avocarse</strong> (tomar un asunto del inferior), <strong>delegar</strong>, resolver conflictos entre inferiores y designar/contratar.</p><p><strong>Competencia (art. 2 LPA 9003):</strong> 4 caracteres: (1) expresa o razonablemente implícita, (2) indelegable/improrrogable (salvo sustitución, delegación o avocación), (3) irrenunciable, (4) corresponde al <span class="k">órgano institución</span> y no a la persona.</p></div></details>',
      '  <details class="m1-acc"><summary><span>📌 Las 9 Clases de Actos Administrativos (M1 págs. 35–36)</span><span class="acc-right"><span class="acc-pill">M1 págs. 35–36</span><span class="acc-chev">▼</span></span></summary><div class="acc-body"><ul><li><strong>1. Autorización:</strong> de habilitación (licencias) o de control (<span class="k">previa</span>; son <strong>DOS actos</strong>, no un acto complejo).</li><li><strong>2. Aprobación:</strong> control <span class="k">posterior</span> (antes de aprobarse el acto es imperfecto y revocable).</li><li><strong>3. Permiso:</strong> derecho <span class="k">precario</span> (en principio prohibido; se tolera), revocable en cualquier momento (vendedores ambulantes).</li><li><strong>4. Dispensa:</strong> exime de una obligación legal. · <strong>5. Admisión:</strong> incluye en situación jurídica general (concursos, colegios).</li><li><strong>6. Renuncia:</strong> extingue obligación a favor de la Adm. · <strong>7. Orden:</strong> impone hacer o no hacer.</li><li><strong>8. Registro:</strong> anota actos o hechos para dejar constancia (nacimientos, contratos). · <strong>9. Certificación:</strong> afirma la existencia de un acto o hecho.</li></ul></div></details>',
      '</div>',
      '<details class="m1-acc"><summary><span>📌 Las 4 Clases de Reglamentos Administrativos (efectos generales · publicación Boletín Oficial)</span><span class="acc-right"><span class="acc-pill">M1 págs. 37–38</span><span class="acc-chev">▼</span></span></summary><div class="acc-body"><p>Los reglamentos producen efectos jurídicos <strong>generales</strong>, adquieren ejecutividad con su publicación en el <span class="k">Boletín Oficial</span>, respetan la <strong>zona de reserva legal</strong> (imposición de obligaciones o limitación de derechos reservada a la ley, arts. 14 y 99 inc. 3° CN) y se les aplican <strong>supletoriamente</strong> las normas de los actos administrativos.</p><ol><li><strong>Subordinados o de ejecución (art. 99 inc. 2 CN / art. 128 Const. Mza.):</strong> detallan la ley sin contradecirla ni modificarla.</li><li><strong>Autónomos, independientes o de servicio:</strong> regulan la organización y funcionamiento interno de la Administración.</li><li><strong>De necesidad y urgencia (art. 99 inc. 3 CN):</strong> ante crisis grave/excepcional, fuera de las 4 materias prohibidas.</li><li><strong>Delegados (art. 76 CN):</strong> dictados por el Poder Ejecutivo Nacional con los alcances limitados del art. 76 CN.</li></ol></div></details>'
    ].join('');

    const insEl = host.querySelector('#actoInspector');
    function updateActo() {
      const S = FACTORY_STAGES[sel];
      host.querySelectorAll('[data-fs]').forEach(g => {
        const key = g.dataset.fs;
        const isSel = key === sel;
        g.classList.toggle('selected', isSel);
        g.setAttribute('aria-pressed', isSel ? 'true' : 'false');
        g.querySelector('.svg-box').setAttribute('fill', isSel ? FACTORY_STAGES[key].fill : '#ffffff');
      });
      insEl.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;"><span class="badge-chip">' + esc(S.badge) + '</span><span style="display:inline-flex;gap:8px;align-items:center;">' + S.dots.join(' ') + '</span></div>' +
        '<h3>' + esc(S.title) + '</h3>' +
        '<p>' + esc(S.body) + '</p>' +
        '<div class="ins-trap"><b>⚡ Clave de examen</b>' + esc(S.trap) + '</div>';
    }

    host.querySelectorAll('[data-fs]').forEach(el => {
      const go = () => { sel = el.dataset.fs; updateActo(); };
      el.addEventListener('click', go);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });

    updateActo();
    refreshMemory();
  }

  const ESTATUTO_NORMS = {
    reg: {
      badge: 'Norma 1 · 21/09/1953 · Arts. 3° (13) y 13° (7)',
      title: 'Reglamento del Poder Judicial de Mendoza',
      fill: '#edf3fc',
      lead: 'Es la regla específica de la casa judicial: exige conducta irreprochable y suma filtros más estrictos que el estatuto general.',
      bullets: [
        '<strong>Art. 3° (13 obligaciones, incs. a–m):</strong> residencia (<span class="k">100 km</span> por Ac. 15.422), reserva de asuntos pendientes, <span class="k">cero política salvo voto</span> ' + infoDot('politica_contraste', 'Política: Reglamento PJ vs DL 560') + ', no comercio (salvo acciones S.A. que no contratan con el Estado), no deporte profesional ni juegos por dinero.',
        '<strong>Embargo o concurso (art. 3° inc. i):</strong> levantar en <span class="k">60 días</span> contados desde la notificación (SCJ puede ampliar o eximir) ' + infoDot('embargo60', 'Embargo 60 días') + '.',
        '<strong>Art. 13° (7 deberes de empleados, incs. a–g):</strong> avisar inasistencia, no abandonar sin permiso, venia del jefe (<span class="k">salvo injusta denegación</span>), no recibir dinero para sellos, no cobrar copias (salvo arts. 27 y 28 CPC), recibo por movilidad y no usar teléfonos oficiales.'
      ],
      trap: 'En política rige el filtro más estricto del Reglamento PJ (art. 3° inc. e), no el permiso mesurado del DL 560. Además, el PDF de 1953 no incorpora modificaciones posteriores como la Ac. 15.422.',
      links: [
        { label: 'Art. 3° (PDF págs. 1–2) ↗', href: PDF_REG + '#page=1' },
        { label: 'Art. 13° (PDF pág. 6) ↗', href: PDF_REG + '#page=6' }
      ]
    },
    ac15422: {
      badge: 'Norma 2 · 13/10/1998 · Modifica art. 3° inc. a)',
      title: 'Acordada N° 15.422 (Residencia hasta 100 km)',
      fill: '#fdf0f2',
      lead: 'Actualizó el viejo radio de 1953 por las mejoras en transporte, rutas y comunicaciones (teléfonos móviles, correo electrónico e Internet) ' + infoDot('residencia100', 'Acordada 15.422') + '.',
      bullets: [
        '<strong>Cambio clave:</strong> pasó de <span class="k">25 km</span> originales a un radio de pronta comunicación que <span class="k">no exceda de 100 km</span> del lugar de tareas.',
        '<strong>Contacto garantizado:</strong> la SCJ y las Delegaciones Administrativas aseguran los modos de contacto con los Magistrados; dejó sin efecto resoluciones de Sala Tercera (autos 37.528 y 60.674).',
        '<strong>Momento exigible (M1 pág. 39):</strong> <span class="k">NO es necesario</span> cumplirlo al momento de rendir el examen (la convocatoria 2026 dice «menos de 100 km» al ingresar).'
      ],
      trap: 'Doble distinción obligatoria: Ac. 15.422 dice «que no exceda de 100 km»; la convocatoria 2026 dice «menos de 100 km» al ingresar; y NO se exige al rendir el examen.',
      links: [
        { label: 'Abrir Acordada 15.422 (PDF pág. 1) ↗', href: PDF_AC15422 + '#page=1' },
        { label: 'PDF M1 pág. 39 ↗', href: PDF_M1 + '#page=39' }
      ]
    },
    dl560: {
      badge: 'Norma 3 · Cap. III · Art. 13 (23 incs.) y Art. 14 (17 incs.)',
      title: 'Decreto-Ley 560/73 (Estatuto del Empleado Público)',
      fill: '#eaf6f6',
      lead: 'El Capítulo III reúne las reglas generales de conducta para el empleado público provincial y sigue plenamente vigente:',
      bullets: [
        '<strong>Art. 13 — 23 deberes (incs. a–u, incl. ll y ñ):</strong> secreto que <span class="k">subsiste aún después de cesar</span> ' + infoDot('secreto_cese', 'Secreto post-cese') + ', imputación pública delictuosa → accionar con <span class="k">patrocinio legal gratuito</span> (13.g), excusarse y declarar en sumarios.',
        '<strong>Plazos gemelos de 30 días:</strong> permanecer <span class="k">30 días corridos</span> al renunciar (13.h) y avisar cambios de estado civil/familia en <span class="k">30 días</span> (13.r) ' + infoDot('renuncia30', 'Plazos 30 días DL 560') + '.',
        '<strong>Art. 14 — 17 prohibiciones (incs. a–p, incl. ll):</strong> no efectuar <span class="k">operaciones de crédito entre sí</span> (14.i), no circular rifas o donaciones sin permiso superior (14.m) ' + infoDot('credito_companeros', 'Créditos y rifas art. 14') + ', ni contratistas/fiscalizados ni homenajes de sumisión u obsecuencia.'
      ],
      trap: 'El PDF oficial de consulta dice «texto actualizado al 24/06/1997»: sus arts. 13 y 14 (Cap. III) siguen vigentes, pero estabilidad, interinos, sanciones e indemnizaciones deben estudiarse desde la Ley 9665.',
      links: [
        { label: 'Deberes art. 13 (PDF págs. 4–5) ↗', href: PDF_DL560 + '#page=4' },
        { label: 'Prohibiciones art. 14 (PDF págs. 5–6) ↗', href: PDF_DL560 + '#page=5' }
      ]
    },
    ley9665: {
      badge: 'Norma 4 · Sanc. 30/09/2025 · BO 06/10/2025 (vigente desde BO)',
      title: 'Ley 9665 · Reforma del DL 560/73 y Ley 5126',
      fill: '#f3effa',
      lead: 'Modificó el Estatuto en 2025 con aplicación directa al <span class="k">Poder Judicial</span> (art. 1°), sin sustituir los arts. 13 y 14:',
      bullets: [
        '<strong>Interinos (art. 4° bis):</strong> <span class="k">sin estabilidad propia</span>; inicial/intermedio cesan al concursarse el cargo; 2 categorías máximas del tramo superior: baja en cualquier momento con indemnización ' + infoDot('interinos9665', 'Interinos art. 4 bis') + '.',
        '<strong>Baja anulada (arts. 50 y 52):</strong> reincorporación <span class="k">sin salarios caídos</span>; daños excepcionales acreditados (incs. a y c art. 7° Ley 8968) tope <span class="k">50% / 24 meses</span> ' + infoDot('salarios_caidos', 'Sin salarios caídos') + '.',
        '<strong>Sanciones e indemnización (arts. 53, 25 y 38):</strong> apercibimiento y suspensión <span class="k">≤ 15 días inimpugnables</span> (vista + dictamen concordante, salvo abuso/discriminación) ' + infoDot('sanciones15', 'Sanciones 15 días') + '; indemnización <span class="k">100%</span> (fracción &gt; 3 meses) en <span class="k">30 días</span>, sin computar facturas (art. 53 L5126).'
      ],
      trap: '¡Cuidado con el PDF de 1997! La vieja escala 100%/150%/200% del art. 25 y el cobro automático de salarios caídos (ex art. 51) fueron reemplazados por la Ley 9665.',
      links: [
        { label: 'Leer texto oficial Ley 9665 ↗', href: HTML_LEY9665 },
        { label: 'PDF M1 pág. 39 ↗', href: PDF_M1 + '#page=39' }
      ]
    }
  };

  function buildEstatutoView() {
    const host = document.getElementById('sub-estatuto-visual');
    if (!host) return;
    let sel = 'reg';

    const svg = [
      '<svg viewBox="0 0 780 356" aria-label="Mapa interactivo de las 4 Lecturas Obligatorias de M1 pág. 39">',
      '  <rect x="16" y="10" width="748" height="54" rx="11" fill="#17304d"/>',
      '  <text x="390" y="32" text-anchor="middle" font-size="13.5" font-weight="800" fill="#fff" class="svg-serif">LAS 4 LECTURAS OBLIGATORIAS · EMPLEO JUDICIAL (M1 PÁG. 39)</text>',
      '  <text x="390" y="51" text-anchor="middle" font-size="11" fill="#cddff5">Régimen propio y autónomo (no LCT) · Fines SCJM: servicio abierto, oportuno y de calidad</text>',

      '  <g class="svg-click" data-en="reg" role="button" tabindex="0" aria-label="Norma 1: Reglamento del Poder Judicial (1953)" aria-pressed="false">',
      '    <rect class="svg-box" x="16" y="80" width="364" height="124" rx="12" fill="#fff" stroke="#285dab" stroke-width="2.2"/>',
      '    ' + topRoundedPath(16, 80, 364, 30, 12, '#285dab'),
      '    <text x="198" y="99" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">1. REGLAMENTO DEL PODER JUDICIAL (1953)</text>',
      '    <text x="198" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="#285dab">Arts. 3° (13 oblig.) y 13° (7 deberes empleados)</text>',
      '    <text x="198" y="146" text-anchor="middle" font-size="11" fill="#355066">• Cero política (salvo voto) · No dinero p/ sellos</text>',
      '    <text x="198" y="164" text-anchor="middle" font-size="11" fill="#355066">• No comercio (salvo acc. S.A.) · No deporte prof.</text>',
      '    <rect x="108" y="175" width="180" height="20" rx="10" fill="#ffffff" stroke="#285dab" stroke-width="1.3"/>',
      '    <text x="198" y="188.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#285dab">⏱ Embargo sueldo: 60 días</text>',
      '  </g>',

      '  <g class="svg-click" data-en="ac15422" role="button" tabindex="0" aria-label="Norma 2: Acordada 15.422 (100 km)" aria-pressed="false">',
      '    <rect class="svg-box" x="400" y="80" width="364" height="124" rx="12" fill="#fff" stroke="#a63749" stroke-width="2.2"/>',
      '    ' + topRoundedPath(400, 80, 364, 30, 12, '#a63749'),
      '    <text x="582" y="99" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">2. ACORDADA N° 15.422 (13/10/1998)</text>',
      '    <text x="582" y="126" text-anchor="middle" font-size="11.5" font-weight="800" fill="#a63749">Modifica art. 3° inc. a) del Reglamento PJ</text>',
      '    <text x="582" y="146" text-anchor="middle" font-size="11" fill="#355066">• Amplía de 25 km a «que no exceda de 100 km»</text>',
      '    <text x="582" y="164" text-anchor="middle" font-size="11" fill="#355066">• Convocatoria: «menos de 100 km» · NO al rendir</text>',
      '    <rect x="492" y="175" width="180" height="20" rx="10" fill="#ffffff" stroke="#a63749" stroke-width="1.3"/>',
      '    <text x="582" y="188.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#a63749">📍 Radio residencia: 100 km</text>',
      '  </g>',

      '  <g class="svg-click" data-en="dl560" role="button" tabindex="0" aria-label="Norma 3: Decreto-Ley 560/73 Capítulo III" aria-pressed="false">',
      '    <rect class="svg-box" x="16" y="220" width="364" height="124" rx="12" fill="#fff" stroke="#0b7274" stroke-width="2.2"/>',
      '    ' + topRoundedPath(16, 220, 364, 30, 12, '#0b7274'),
      '    <text x="198" y="239" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">3. DECRETO-LEY 560/73 · CAPÍTULO III</text>',
      '    <text x="198" y="266" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0b7274">Art. 13 (23 deberes) y Art. 14 (17 prohibic.)</text>',
      '    <text x="198" y="286" text-anchor="middle" font-size="11" fill="#355066">• Secreto post-cese · Patrocinio gratuito (13.g)</text>',
      '    <text x="198" y="304" text-anchor="middle" font-size="11" fill="#355066">• Sin créditos entre sí (14.i) ni rifas sin permiso</text>',
      '    <rect x="92" y="315" width="212" height="20" rx="10" fill="#ffffff" stroke="#0b7274" stroke-width="1.3"/>',
      '    <text x="198" y="328.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0b7274">⏱ Renuncia y familia: 30 días</text>',
      '  </g>',

      '  <g class="svg-click" data-en="ley9665" role="button" tabindex="0" aria-label="Norma 4: Ley 9665 (Reforma BO 06/10/2025)" aria-pressed="false">',
      '    <rect class="svg-box" x="400" y="220" width="364" height="124" rx="12" fill="#fff" stroke="#7354a5" stroke-width="2.2"/>',
      '    ' + topRoundedPath(400, 220, 364, 30, 12, '#7354a5'),
      '    <text x="582" y="239" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">4. LEY 9665 · REFORMA BO 06/10/2025</text>',
      '    <text x="582" y="266" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7354a5">Reforma DL 560 (NO toca arts. 13 y 14)</text>',
      '    <text x="582" y="286" text-anchor="middle" font-size="11" fill="#355066">• Interinos sin estabilidad propia (art. 4° bis)</text>',
      '    <text x="582" y="304" text-anchor="middle" font-size="11" fill="#355066">• Sin salarios caídos · Daños tope 50% / 24 m.</text>',
      '    <rect x="466" y="315" width="232" height="20" rx="10" fill="#ffffff" stroke="#7354a5" stroke-width="1.3"/>',
      '    <text x="582" y="328.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7354a5">⏱ Susp. ≤ 15 días · Pago 30 d.</text>',
      '  </g>',
      '</svg>'
    ].join('');

    host.innerHTML = [
      '<div class="mnemo-strip"><strong>Brújula M1 págs. 38–39 (4 Lecturas Obligatorias):</strong> El empleo estatal tiene régimen <span class="k">propio y autónomo</span> (distinto a la LCT; sin distinción esencial ni ontológica entre funcionario y empleado) · Radio residencia: <span class="k">100 km</span> (antes <span class="k">25 km</span>; NO exigible al rendir) · Levantar embargo sueldo: <span class="k">60 días</span> · Renuncia / aviso familia / pago indemnización: <span class="k">30 días</span> · Suspensión inimpugnable (Ley 9665): hasta <span class="k">15 días</span> · Baja anulada: <span class="k">sin salarios caídos</span> (daños tope <span class="k">50% / 24 meses</span>).</div>',

      '<div class="svg-split">',
      '  <div class="card"><div class="card-head"><h2>Mapa Interactivo de las 4 Normas Obligatorias</h2><span class="badge-chip">Clic en cada norma · M1 pág. 39</span></div><p class="mobile-scroll-hint">← Deslizá el mapa horizontalmente y tocá cualquier norma →</p><div class="canvas-shell">' + svg + '</div></div>',
      '  <aside class="inspector-panel" id="estatutoInspector"></aside>',
      '</div>',

      '<div class="grid-4">',
      '  <article class="clock-card" style="--c-accent:#a63749;">',
      '    <div class="clock-num"><span class="k">100 km</span></div>',
      '    <div class="clock-label">Residencia laboral ' + infoDot('residencia100', 'Acordada 15.422') + '</div>',
      '    <p class="clock-desc">Ac. 15.422 (antes <span class="k">25 km</span>): «que no exceda de 100 km». Convocatoria 2026: «menos de 100 km» al ingresar; <span class="k">NO se exige al rendir</span>.</p>',
      '  </article>',
      '  <article class="clock-card" style="--c-accent:#285dab;">',
      '    <div class="clock-num"><span class="k">60 días</span></div>',
      '    <div class="clock-label">Embargo de sueldo ' + infoDot('embargo60', 'Embargo 60 días') + '</div>',
      '    <p class="clock-desc">Regl. PJ art. 3° inc. i): levantar embargo sobre sueldos o concurso desde notificación (SCJ puede <span class="k">ampliar o eximir</span>).</p>',
      '  </article>',
      '  <article class="clock-card" style="--c-accent:#0b7274;">',
      '    <div class="clock-num"><span class="k">30 días</span></div>',
      '    <div class="clock-label">Triple reloj DL 560 ' + infoDot('renuncia30', 'Plazos DL 560') + '</div>',
      '    <p class="clock-desc">Renuncia: <span class="k">30 días corridos</span> (13.h) · Aviso estado civil/familia: <span class="k">30 días</span> (13.r) · Pago indemnización: <span class="k">30 días</span> (art. 38).</p>',
      '  </article>',
      '  <article class="clock-card" style="--c-accent:#7354a5;">',
      '    <div class="clock-num"><span class="k">≤ 15 días</span></div>',
      '    <div class="clock-label">Reforma Ley 9665 ' + infoDot('sanciones15', 'Sanciones 15 días') + '</div>',
      '    <p class="clock-desc">Apercibimiento y suspensión ≤ 15 días inimpugnables (salvo abuso/discriminación). Daños: <span class="k">50% / 24 m.</span> · Fracc. <span class="k">&gt; 3 meses</span>.</p>',
      '  </article>',
      '</div>',

      '<div class="card">',
      '  <div class="card-head"><h2>⚡ Tabla de Contrastes Mortales (Trampas que mezclan las 4 normas)</h2><span class="badge-chip red">Alta frecuencia de confusión</span></div>',
      '  <p class="mobile-scroll-hint">← Deslizá la tabla horizontalmente para comparar columnas →</p>',
      '  <div class="mini-table-wrap">',
      '    <table class="mini-table">',
      '      <thead><tr><th>Eje / Trampa</th><th>Reglamento PJ (1953) + Ac. 15.422</th><th>DL 560/73 (Cap. III) / Ley 9665 (2025)</th></tr></thead>',
      '      <tbody>',
      '        <tr><td><strong>Actividad política</strong> ' + infoDot('politica_contraste', 'Contraste política') + '</td><td><strong>Prohibición estricta (art. 3° inc. e):</strong> no intervenir directa ni indirectamente en política, <span class="k">salvo la emisión del voto</span>.</td><td><strong>Art. 14 inc. e):</strong> prohíbe usar facultades del cargo para proselitismo, pero aclara que no impide derechos políticos con mesura. <em>En PJ rige el filtro estricto.</em></td></tr>',
      '        <tr><td><strong>Lugar de residencia</strong> ' + infoDot('residencia100', 'Residencia 100 km') + '</td><td>Art. 3° inc. a) 1953: <span class="k">25 km</span> → Ac. 15.422: radio que <span class="k">no exceda de 100 km</span> (convocatoria 2026: «menos de 100 km» al ingresar; <strong>NO</strong> al rendir).</td><td>DL 560 art. 13 inc. r): obligación general de mantener permanentemente actualizada la información del domicilio.</td></tr>',
      '        <tr><td><strong>Los 4 relojes numéricos</strong> ' + infoDot('embargo60', 'Embargo 60 días') + '</td><td>Levantar embargo sobre sueldos o concurso: <span class="k">60 días</span> contados desde la notificación (art. 3° inc. i; SCJ puede ampliar o eximir).</td><td>Renuncia: <span class="k">30 días corridos</span> (13.h) · Familia: <span class="k">30 días</span> (13.r) · Pago indemnización: <span class="k">30 días</span> (art. 38) · Suspensión inimpugnable: <span class="k">≤ 15 días</span> (art. 53).</td></tr>',
      '        <tr><td><strong>Reserva / Secreto</strong> ' + infoDot('secreto_cese', 'Secreto post-cese') + '</td><td>Art. 3° inc. b): absoluta reserva con los <span class="k">asuntos pendientes de resolución</span> en los respectivos tribunales.</td><td>Art. 13 inc. f): guardar secreto de asuntos reservados; <strong>subsiste <span class="k">aún después de cesar</span></strong> en sus funciones.</td></tr>',
      '        <tr><td><strong>Estabilidad y Baja anulada</strong> ' + infoDot('salarios_caidos', 'Salarios caídos y daños') + '</td><td>Unidad Organizativa SCJM busca un servicio <span class="k">abierto, oportuno y de calidad</span> (M1 pág. 39).</td><td>Ley 9665: interino (art. 4° bis) <span class="k">sin estabilidad propia</span>; baja anulada = reincorporación <span class="k">sin salarios caídos</span> (art. 50); daños (incs. a y c art. 7° Ley 8968) tope <span class="k">50% / 24 meses</span> (art. 52).</td></tr>',
      '      </tbody>',
      '    </table>',
      '  </div>',
      '</div>',

      '<div class="grid-2">',
      '  <details class="m1-acc" open>',
      '    <summary><span>📜 Reglamento PJ · Art. 3° completo (13 obligaciones, incs. a–m)</span><span class="acc-right"><span class="acc-pill">PDF págs. 1–2</span><span class="acc-chev">▼</span></span></summary>',
      '    <div class="acc-body">',
      '      <p class="acc-subhead">Domicilio, secreto e imparcialidad (incs. a–f)</p>',
      '      <ul>',
      '        <li><strong>a) Residencia:</strong> lugar de tareas o radio que <span class="k">no exceda de 100 km</span> (Ac. 15.422; en 1953 eran 25 km).</li>',
      '        <li><strong>b) Reserva:</strong> absoluta reserva con asuntos pendientes de resolución en los respectivos tribunales.</li>',
      '        <li><strong>c) No asesorar:</strong> no evacuar consultas ni dar asesoramiento en contiendas judiciales actuales o posibles.</li>',
      '        <li><strong>d) Terceros:</strong> no gestionar asuntos de terceros ni interesarse por ellos, salvo <span class="k">representación necesaria</span>.</li>',
      '        <li><strong>e) Política y decoro:</strong> no intervenir en política directa ni indirectamente, <span class="k">salvo la emisión del voto</span>; ni actos contra circunspección, imparcialidad, dignidad o buen nombre.</li>',
      '        <li><strong>f) Dádivas:</strong> rehusar dádivas o beneficios.</li>',
      '      </ul>',
      '      <p class="acc-subhead">Juego, embargos e incompatibilidades (incs. g–m)</p>',
      '      <ul>',
      '        <li><strong>g–h) Juego:</strong> no practicar juegos por dinero dentro ni fuera del lugar de funciones; abstenerse absolutamente de frecuentar lugares destinados al juego.</li>',
      '        <li><strong>i) Embargo / concurso ' + infoDot('embargo60', 'Embargo 60 días') + ':</strong> levantar en <span class="k">60 días</span> contados desde la notificación (SCJ puede ampliar o eximir excepcionalmente con mención explícita).</li>',
      '        <li><strong>j) Profesiones / foro:</strong> no ejercer profesiones liberales ni cargos incompatibles (art. 95 Const. Prov.), ni prestar servicios simultáneamente bajo dependencia de abogados, procuradores o profesionales del foro.</li>',
      '        <li><strong>k) Comercio:</strong> no ejercer el comercio, <span class="k">salvo poseer acciones de S.A. que no contratan con el Estado</span>.</li>',
      '        <li><strong>l) Deporte:</strong> no practicar <span class="k">deportes como profesional</span>.</li>',
      '        <li><strong>m) Foro:</strong> no participar en la organización o actividades de los profesionales que actúen en el foro.</li>',
      '      </ul>',
      '    </div>',
      '  </details>',

      '  <details class="m1-acc" open>',
      '    <summary><span>🧑‍💼 Reglamento PJ · Art. 13° completo (7 deberes de empleados, incs. a–g)</span><span class="acc-right"><span class="acc-pill">PDF pág. 6</span><span class="acc-chev">▼</span></span></summary>',
      '    <div class="acc-body">',
      '      <p class="acc-subhead">Asistencia y vía jerárquica (incs. a–c)</p>',
      '      <ul>',
      '        <li><strong>a) Aviso de inasistencia:</strong> dar aviso a su jefe o sustituto cuando sea imposible concurrir por causa justificada.</li>',
      '        <li><strong>b) Permanencia:</strong> no abandonar la labor <span class="k">sin permiso de su jefe</span>.</li>',
      '        <li><strong>c) Vía jerárquica:</strong> abstenerse de peticionar a autoridades superiores sin venia del jefe inmediato, <span class="k">salvo el caso de injusta denegación</span>.</li>',
      '      </ul>',
      '      <p class="acc-subhead">Público, dinero, copias y teléfonos (incs. d–g)</p>',
      '      <ul>',
      '        <li><strong>d) Atención y sellos:</strong> atender con deferencia al público, dar informaciones pertinentes y <span class="k">abstenerse de recibir dinero para reposición de sellos</span>.</li>',
      '        <li><strong>e) Copias:</strong> no cobrar emolumentos por expedición de copias ordenadas por el tribunal, <span class="k">salvo arts. 27 y 28 CPC</span>.</li>',
      '        <li><strong>f) Movilidad:</strong> expedir <span class="k">recibo</span> de las sumas recibidas por medios de movilidad en diligencias fuera de radio, ciñéndose al gasto estrictamente necesario.</li>',
      '        <li><strong>g) Teléfonos:</strong> no usar los <span class="k">teléfonos oficiales</span> para asuntos de carácter particular.</li>',
      '      </ul>',
      '      <p style="margin:10px 0 0;font-size:12.5px;color:var(--muted);"><em>Extra M1 págs. 38–39:</em> agente estatal es todo funcionario o empleado que ejecuta funciones del Estado; no existe distinción esencial ni ontológica entre ambos, y su régimen es propio y autónomo (distinto a la LCT).</p>',
      '    </div>',
      '  </details>',

      '  <details class="m1-acc">',
      '    <summary><span>📘 DL 560/73 · Cap. III: Art. 13 (23 deberes) y Art. 14 (17 prohibiciones)</span><span class="acc-right"><span class="acc-pill">PDF págs. 4–6</span><span class="acc-chev">▼</span></span></summary>',
      '    <div class="acc-body">',
      '      <p class="acc-subhead">Art. 13 — 23 Deberes exactos (incs. a–u, incluye «ll» y «ñ»)</p>',
      '      <ul>',
      '        <li><strong>Servicio y cuidado (a–c, m, ñ–o):</strong> prestación personal eficiente y diligente; conducta decorosa dentro y fuera del servicio; tacto y cortesía; cumplir horario íntegro; velar por bienes del Estado y terceros en custodia (inc. ñ); usar indumentaria provista.</li>',
      '        <li><strong>Obediencia debida (d):</strong> obedecer orden de superior con atribuciones, con formalidades y compatible con las funciones del agente.</li>',
      '        <li><strong>Probidad y secreto (e–f):</strong> rehusar dádivas, obsequios o recompensas; guardar secreto <span class="k">aún después de cesar</span> en funciones.</li>',
      '        <li><strong>Imputación pública de delito (g):</strong> promover las acciones judiciales correspondientes, pudiendo pedir <span class="k">patrocinio legal gratuito</span> del servicio jurídico del organismo.</li>',
      '        <li><strong>Plazos gemelos (h y r):</strong> permanecer <span class="k">30 días corridos</span> en caso de renuncia (salvo reemplazo, aceptación o autorización); comunicar en <span class="k">30 días</span> cambios de estado civil o familia con documentación y mantener actualizado el domicilio.</li>',
      '        <li><strong>Transparencia y disciplina (i–ll, n, p–q, s–u):</strong> declarar actividades/ingresos (i); DDJJ patrimonial en cargos superiores (j); promover sumarios del personal a cargo (k); excusarse por parcialidad o incompatibilidad moral (l); encuadrarse en incompatibilidades (ll); responder por personal a cargo (n); denunciar perjuicios al Estado o delitos (p); cumplir obligaciones cívicas y militares acreditándolo (q); declarar en sumarios (s); someterse a jurisdicción disciplinaria (t) y a examen psicofísico (u).</li>',
      '      </ul>',
      '      <p class="acc-subhead">Art. 14 — 17 Prohibiciones exactas (incs. a–p, incluye «ll») ' + infoDot('credito_companeros', 'Créditos y rifas art. 14') + '</p>',
      '      <ul>',
      '        <li><strong>Conflicto de intereses (a–d):</strong> no patrocinar gestiones de terceros vinculadas a su función; no dirigir/asesorar/integrar sociedades concesionarias o proveedoras/contratistas (Nación, Prov. o Mun.); no recibir beneficios de contratos estatales; no vincularse con entes fiscalizados por su dependencia.</li>',
      '        <li><strong>Política y homenajes (e, h, n):</strong> no valerse del cargo para proselitismo (no veda derechos políticos con mesura); no organizar homenajes políticos ni suscripciones/contribuciones a funcionarios en actividad; no aceptar ni promover homenajes de sumisión u obsecuencia.</li>',
      '        <li><strong>Oficina, bienes y conducta (f–g, i–m, o–p):</strong> no actos contra moral/urbanidad (f); no gestionar derechos del Estatuto por personas extrañas a la vía jerárquica (g); <span class="k">no efectuar operaciones de crédito entre sí</span> (i); no usar transporte, útiles ni personal oficial con fines particulares (j); no usar conocimientos del cargo fuera del servicio (k); no arrogarse atribuciones (l); no retirar, copiar o usar indebidamente documentos públicos (ll); no circular <span class="k">rifas, suscripciones o donaciones sin autorización superior</span> (m); no descontar haberes sin ley (o); no entrar ni permanecer en lugares de juegos de azar, Ley 1421 (p).</li>',
      '      </ul>',
      '    </div>',
      '  </details>',

      '  <details class="m1-acc">',
      '    <summary><span>⚖️ Ley 9665 (BO 06/10/2025) · Reforma del DL 560/73 y Ley 5126</span><span class="acc-right"><span class="acc-pill">Arts. 1–55 y 4° bis</span><span class="acc-chev">▼</span></span></summary>',
      '    <div class="acc-body">',
      '      <p class="acc-subhead">Ámbito, personal interino y gabinete (arts. 1°, 2°, 4°, 4° bis y 6°)</p>',
      '      <ul>',
      '        <li><strong>Alcance directo (art. 1°):</strong> PE, PL, <span class="k">Poder Judicial</span>, Fiscalía de Estado, Tribunal de Cuentas e Irrigación (supletorio/residual en estatutos especiales y municipios). <strong>Exceptuados (art. 2°):</strong> funcionarios constitucionales, gabinete, estatutos especiales, municipios, LCT/locaciones, policía/penitenciario, comisiones temporarias, clero oficial y empresas/fideicomisos. <em>No sustituye Cap. III (arts. 13–14).</em></li>',
      '        <li><strong>Personal interino (art. 4° bis) ' + infoDot('interinos9665', 'Interinos art. 4 bis') + ':</strong> designado o ascendido sin concurso <strong>no goza de estabilidad propia</strong>. En tramos <span class="k">inicial (ejecución) e intermedio (supervisión)</span> queda sujeto a <strong>condición resolutoria</strong> de cesar al cubrirse el cargo por concurso (art. 43 CM); en las <span class="k">2 categorías máximas del tramo superior</span> puede ser dado de baja en cualquier momento con indemnización.</li>',
      '        <li><strong>Personal de gabinete (art. 6°):</strong> funcionarios fuera de escalafón (incluye cargos de mayor jerarquía de superintendencia administrativa de SCJM, MPF y MPD).</li>',
      '      </ul>',
      '      <p class="acc-subhead">Baja anulada, sanciones e indemnizaciones (arts. 25, 38, 49–55 y art. 53 L5126)</p>',
      '      <ul>',
      '        <li><strong>Reincorporación sin salarios caídos (arts. 50–52 y 54) ' + infoDot('salarios_caidos', 'Sin salarios caídos') + ':</strong> reserva presupuestaria de vacante hasta firmeza; si se anula la baja, se restablece el cargo pero <span class="k">no proceden salarios caídos</span>. Daños excepcionales acreditados (<span class="k">incs. a y c art. 7° Ley 8968</span>) con tope <span class="k">50% mensual</span> hasta <span class="k">24 meses</span>. El efectivo puede optar por indemnización (art. 54).</li>',
      '        <li><strong>Sanciones disciplinarias (art. 53) ' + infoDot('sanciones15', 'Sanciones 15 días') + ':</strong> <span class="k">inimpugnables</span> apercibimiento y suspensión <span class="k">≤ 15 días</span> (3 recaudos: resolución fundada + vista previa para descargo + dictamen legal previo y concordante), salvo invocar y probar evidente desviación/abuso de poder, trato discriminatorio y hostil o ejercicio arbitrario. Con sumario previo (<span class="k">art. 8° Ley 9103</span>) sí impugnables por ilegitimidad (art. 2° inc. a Ley 3918).</li>',
      '        <li><strong>Indemnización y antigüedad (arts. 25, 38, 55 y art. 53 L5126):</strong> <span class="k">100%</span> de remuneraciones regulares/habituales del último bono por año o fracción <span class="k">&gt; 3 meses</span>; pago dentro de los <span class="k">30 días</span> (sin partida suficiente pasa a Fiscalía de Estado, art. 55). El art. 53 Ley 5126 excluye locaciones de obra/servicios pagadas contra <span class="k">facturas</span> del cómputo de antigüedad.</li>',
      '      </ul>',
      '    </div>',
      '  </details>',
      '</div>',

      '<details class="m1-acc">',
      '  <summary><span>🗣️ Traductor en criollo · 7 palabras jurídicas de estas normas que suelen trabar</span><span class="acc-right"><span class="acc-pill">Glosario rápido</span><span class="acc-chev">▼</span></span></summary>',
      '  <div class="acc-body"><div class="gloss-grid">',
      '    <div class="gloss-item"><b>Venia (Regl. PJ art. 13.c)</b>Permiso o visto bueno previo de tu jefe inmediato para elevar un pedido a autoridades superiores (salvo injusta denegación).</div>',
      '    <div class="gloss-item"><b>Emolumentos (Regl. PJ art. 13.e)</b>Dinero, arancel o cobro extra por un trabajo (prohibido cobrar por copias ordenadas por el juzgado, salvo arts. 27 y 28 CPC).</div>',
      '    <div class="gloss-item"><b>Dádivas (Regl. 3.f / DL 560 13.e)</b>Regalos, propinas, obsequios o ventajas ofrecidas con motivo del cargo. Deben rehusarse siempre.</div>',
      '    <div class="gloss-item"><b>Circunspección (Regl. 3.e / DL 560 14.e)</b>Prudencia, mesura y reserva en el comportamiento público y privado para no dañar la imparcialidad ni la imagen del tribunal.</div>',
      '    <div class="gloss-item"><b>Obsecuencia (DL 560 art. 14.n)</b>Adulación servil o sumisión exagerada hacia jefes o funcionarios en actividad (prohibido promover o aceptar homenajes de ese tipo).</div>',
      '    <div class="gloss-item"><b>Salarios caídos (Ley 9665 art. 50)</b>Sueldos del tiempo en que el agente no trabajó tras una baja luego anulada. Desde la Ley 9665 ya NO se pagan automáticamente.</div>',
      '    <div class="gloss-item"><b>Condición resolutoria (Ley 9665 art. 4° bis)</b>Cláusula legal por la cual un cargo interino (tramo inicial o intermedio) cesa automáticamente cuando ingresa quien ganó el concurso.</div>',
      '  </div></div>',
      '</details>'
    ].join('');

    const insEl = host.querySelector('#estatutoInspector');
    function updateEstatuto() {
      closePopover(false);
      const N = ESTATUTO_NORMS[sel];
      host.querySelectorAll('[data-en]').forEach(g => {
        const key = g.dataset.en;
        const isSel = key === sel;
        g.classList.toggle('selected', isSel);
        g.setAttribute('aria-pressed', isSel ? 'true' : 'false');
        g.querySelector('.svg-box').setAttribute('fill', isSel ? ESTATUTO_NORMS[key].fill : '#ffffff');
      });
      insEl.innerHTML =
        '<span class="badge-chip">' + esc(N.badge) + '</span>' +
        '<h3>' + esc(N.title) + '</h3>' +
        '<p>' + N.lead + '</p>' +
        '<ul class="ins-list">' + N.bullets.map(b => '<li>' + b + '</li>').join('') + '</ul>' +
        '<div class="ins-trap"><b>⚡ Clave de examen</b>' + esc(N.trap) + '</div>' +
        '<div class="pills-row" style="margin-top:10px;">' + N.links.map(l => '<a class="source-link" href="' + l.href + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>').join('') + '</div>';
      refreshMemory();
    }

    host.querySelectorAll('[data-en]').forEach(el => {
      const go = () => { sel = el.dataset.en; updateEstatuto(); };
      el.addEventListener('click', go);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });

    updateEstatuto();
    refreshMemory();
  }

  // ==================== 8. INICIALIZACIÓN DE TODOS LOS JUEGOS ====================
  function initAllGames() {
    // Duelo Pestaña 1 (opciones mezcladas automáticamente por buildDuelGame)
    buildDuelGame('sub-estado-duel', 'Duelo Rápido · Estado y Constitución (M1 págs. 2–10)', [
      { q: 'Una legislatura provincial declara que la provincia es un «Estado soberano independiente». ¿Es correcto?', opts: ['Incorrecto: es autónoma, no soberana', 'Correcto: en el federalismo cada provincia es soberana'], ans: 0, exp: 'M1 pág. 9: la soberanía corresponde solo al Estado Federal; las provincias son autónomas.' },
      { q: 'En un Estado Unitario, las delegaciones regionales creadas por el gobierno central para administrarse gozan de:', opts: ['Autarquía (solo administrarse)', 'Autonomía constitucional plena'], ans: 0, exp: 'M1 pág. 7: en el Estado Unitario solo existe desconcentración administrativa y autarquía.' },
      { q: 'Un ciudadano de Mendoza integra un Juicio por Jurados. ¿Qué forma de democracia ejemplifica según M1 pág. 6?', opts: ['Democracia directa', 'Forma semidirecta (como iniciativa popular)'], ans: 0, exp: 'M1 pág. 6 cita el juicio por jurados como ejemplo de democracia directa; iniciativa (art. 39) y consulta (art. 40) son semidirectas.' },
      { q: '¿Cuántos órdenes de gobierno reconoce nuestro federalismo desde la Reforma de 1994?', opts: ['4 órdenes (Nación, Provincias, CABA y Municipios)', '3 órdenes (Nación, Provincias y Municipios)'], ans: 0, exp: 'M1 pág. 8: desde 1994 son 4 órdenes al sumarse la Ciudad Autónoma de Buenos Aires (CABA).' },
      { q: 'Una Ley del Congreso contradice a un Tratado de Integración Regional (art. 75 inc. 24). ¿Cuál prevalece?', opts: ['El Tratado de Integración Regional', 'La Ley del Congreso (por ser posterior)'], ans: 0, exp: 'M1 pág. 5: Tratados de Integración Regional = Nivel 2; Leyes del Congreso = Nivel 4.' },
      { q: 'El Poder del Estado está compuesto por dos elementos esenciales. ¿Cuáles son?', opts: ['Autoridad y coerción', 'Territorio y gobierno'], ans: 0, exp: 'M1 pág. 2: el Poder tiene 2 elementos — autoridad y coerción (monopolio estatal).' },
      { q: '¿Qué poder ejerce el pueblo cuando dicta o reforma la Constitución?', opts: ['Poder Constituyente', 'Poder Constituido'], ans: 0, exp: 'M1 pág. 3: el Poder Constituyente crea a los Poderes Constituidos (PL, PE, PJ).' },
      { q: '¿Cuál es el único tipo de relación entre Estado Federal y Provincias que desarrolla M1 pág. 9?', opts: ['Subordinación (arts. 5, 6, 23 y 31 CN)', 'Desconcentración y autarquía regional'], ans: 0, exp: 'M1 pág. 9 señala que existen 3 tipos de relaciones, pero desarrolla únicamente la de Subordinación (arts. 5, 6, 23 y 31 CN).' }
    ]);

    // Juego 2A: Nación vs Mendoza vs Municipio
    createBoardGame('sub-poderes-game-niv', {
      zones: [
        { id: 'nac', title: 'Nación', sub: 'Constitución Nacional', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0', rule: 'Congreso bicameral (72 senadores), Presidente 4 años reelegible 1 vez, DNU y CSJN de 5 miembros.' },
        { id: 'mza', title: 'Provincia de Mendoza', sub: 'Constitución de Mendoza', accent: '#0b7274', tint: '#eaf6f6', border: '#9fd4d4', rule: 'Legislatura bicameral por secciones, Gobernador por distrito único simple mayoría SIN reelección inmediata, SCJM mín. 7.' },
        { id: 'mun', title: 'Municipios de Mendoza', sub: '18 Deptos. · Ley 1079', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882', rule: 'Concejo Deliberante UNICAMERAL, Intendente reelegible (art. 198 Const. Mza.) y voto de extranjeros.' }
      ],
      cards: [
        { id: 'n1', zone: 'nac', text: '72 Senadores (3 por provincia + 3 CABA), mandato 6 años', caseText: 'Se renueva una Cámara alta con 3 bancas por cada provincia y por CABA (2 mayoría y 1 primera minoría).', tag: 'Art. 54 CN · M1 pág. 12', hint: 'Es la Cámara alta del Congreso de la Nación.', why: 'Nación: el Senado Nacional tiene 72 miembros (3 por provincia + 3 CABA).' },
        { id: 'n2', zone: 'nac', text: 'Reelección presidencial por 1 solo período inmediato (4 años; antes de 1994 eran 6)', caseText: 'El jefe del Poder Ejecutivo cumple 4 años (antes de 1994 eran 6) y solo puede reelegirse por 1 período seguido, debiendo luego esperar otro período.', tag: 'Art. 90 CN · M1 pág. 15', hint: 'La reforma de 1994 bajó el mandato de 6 a 4 años con límite de 1 reelección consecutiva.', why: 'Nación: desde 1994 el Presidente dura 4 años y es reelegible por 1 período consecutivo.', specialTrap: { zone: 'mun', msg: '¡Buen reflejo, pero ojo! El Intendente de Mendoza también es reelegible (art. 198 Const. Mza.), pero la regla «antes de 1994 eran 6 años y solo 1 reelección seguida» es del Presidente (art. 90 CN).' } },
        { id: 'n3', zone: 'nac', text: 'DNU con 4 materias prohibidas y trámite de 10 + 10 días', caseText: 'El Jefe de Gabinete debe someter en 10 días un decreto de urgencia a la Comisión Bicameral Permanente.', tag: 'Art. 99 inc. 3 CN · M1 págs. 16–17', hint: 'Comisión Bicameral Permanente + Jefe de Gabinete son figuras nacionales.', why: 'Nación: los DNU no pueden tratar materia penal, tributaria, electoral ni partidos políticos.' },
        { id: 'n4', zone: 'nac', text: 'Corte Suprema con 5 miembros por Ley 26.183 (CN no fija número)', caseText: 'Un tribunal supremo con asiento único en Capital Federal tiene su número fijado por ley (5) y no por la Constitución.', tag: 'Ley 26.183 · M1 pág. 23', hint: 'La Constitución de Mendoza sí fija mínimo 7; la CN no fija número.', why: 'Nación: la CSJN tiene 5 miembros por Ley 26.183 (2006).' },
        { id: 'm1', zone: 'mza', text: 'Gobernador y Vice sin reelección inmediata, elegidos por distrito único a simple mayoría', caseText: 'Un mandatario que termina su gestión NO puede postularse nuevamente de forma inmediata; su sucesor gana por simple mayoría en distrito único.', tag: 'Art. 120 Const. Mza. · M1 pág. 19', hint: 'Regla clásica del Ejecutivo provincial mendocino.', why: 'Mendoza: art. 120 Const. Mza. — distrito único, simple mayoría y SIN reelección inmediata.' },
        { id: 'm2', zone: 'mza', text: 'Legislatura bicameral elegida por secciones electorales', caseText: 'Los Diputados y Senadores se eligen directamente en distintas secciones electorales.', tag: 'Art. 64 Const. Mza. · M1 pág. 13', hint: '«Secciones electorales» es la forma de elección de la Legislatura mendocina.', why: 'Mendoza: Legislatura bicameral elegida por secciones electorales (art. 64 Const. Mza.).' },
        { id: 'm3', zone: 'mza', text: 'Corte con mínimo constitucional de 7 miembros + Procurador General', caseText: 'La propia Constitución fija un piso mínimo de 7 integrantes (sin tope máximo) más un Procurador General para su tribunal superior.', tag: 'Art. 143 Const. Mza. · M1 págs. 29–30', hint: 'A diferencia de la CN, aquí el piso de 7 está en la Constitución.', why: 'Mendoza: art. 143 Const. Mza. establece mínimo 7 miembros + 1 Procurador General.' },
        { id: 'm4', zone: 'mza', text: 'Juicio Político con 4 causales (incluye «desorden de conducta») y acusación por cualquier habitante', caseText: 'Un ciudadano común en plenitud de derechos civiles presenta acusación ante Diputados por «desorden de conducta» de un ministro de la Corte.', tag: 'M1 pág. 30', hint: 'Es la particularidad mendocina frente a las 3 causales de Nación.', why: 'Mendoza: suma «desorden de conducta» y habilita a cualquier habitante en plenitud de derechos civiles.' },
        { id: 'u1', zone: 'mun', text: 'Concejo Deliberante UNICAMERAL (18 departamentos)', caseText: 'El órgano deliberativo que dicta ordenanzas funciona con una sola cámara.', tag: 'Ley 1079 · M1 pág. 14', hint: 'Ni Nación ni Provincia de Mendoza son unicamerales; solo este tercer nivel.', why: 'Municipios de Mendoza: Concejo Deliberante unicameral (Ley 1079 de 1934).' },
        { id: 'u2', zone: 'mun', text: 'Titular del Ejecutivo reelegible (art. 198 Const. Mza.)', caseText: 'Un Intendente de uno de los 18 departamentos mendocinos se postula para un nuevo período consecutivo.', tag: 'Art. 198 Const. Mza. · M1 pág. 20', hint: 'A diferencia del Gobernador, el titular de cada departamento sí es reelegible.', why: 'Municipios de Mendoza: el Intendente SÍ es reelegible (art. 198 Const. Mza., M1 pág. 20).' },
        { id: 'u3', zone: 'mun', text: 'Votan los extranjeros inscriptos en padrón especial', caseText: 'Un residente extranjero inscripto en el padrón especial vota para elegir autoridades ejecutivas y deliberativas del departamento.', tag: 'M1 pág. 20', hint: 'Es la regla especial del padrón electoral de extranjeros en Mendoza.', why: 'Municipios de Mendoza: votan extranjeros inscriptos en el padrón electoral de extranjeros.' },
        { id: 'u4', zone: 'mun', text: 'Autonomía asegurada en 5 órdenes por art. 123 CN (1994)', caseText: 'Se garantiza autonomía institucional, política, administrativa, económica y financiera conforme al art. 123 CN.', tag: 'Art. 123 CN · M1 pág. 14', hint: 'El art. 123 CN consagró en 1994 la autonomía de las comunas.', why: 'Municipios: art. 123 CN asegura autonomía en 5 órdenes.' }
      ]
    });

    // Juego 2B: Nombramientos y Remoción
    createBoardGame('sub-poderes-game-nom', {
      zones: [
        { id: 'con_sen', title: 'CON acuerdo Senado', sub: 'Designación (y casos de remoción)', playSub: 'Requiere acuerdo senatorial', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0', rule: 'Jueces (CSJN 2/3, inferiores con terna Cons. Mag., SCJM), Embajadores (¡nombrar Y remover!) y Oficiales FF.AA.' },
        { id: 'sin_sen', title: 'SIN acuerdo Senado', sub: 'Decisión directa del Ejecutivo', playSub: 'Decisión directa del Ejecutivo', accent: '#0b7274', tint: '#eaf6f6', border: '#9fd4d4', rule: 'Jefe de Gabinete, Ministros del PE, agentes consulares y empleados públicos (remoción con causa art. 14 bis).' },
        { id: 'jpol', title: 'Juicio Político', sub: 'Cúpulas (CSJN y SCJM)', playSub: 'Remoción · Art. 53 CN / M1 pág. 30', accent: '#a63749', tint: '#fdf0f2', border: '#e4aeb7', rule: 'Remoción de Ministros de la CSJN (3 causales) y de la SCJM (4 causales, acusa cualquier habitante).' },
        { id: 'jury', title: 'Jurado / Jury Enjuic.', sub: 'Jueces inferiores', playSub: 'Remoción · Art. 115 CN / M1 pág. 27', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882', rule: 'Remoción de jueces federales inferiores (Jurado) y provinciales inferiores (Jury: SCJM + igual nº senadores y diputados).' }
      ],
      cards: [
        { id: 'nm1', zone: 'con_sen', text: 'Designación de Ministros de la CSJN (2/3 miembros presentes en sesión pública)', caseText: 'El Presidente propone un nuevo juez para integrar la Corte Suprema de Justicia de la Nación.', tag: 'Art. 99 inc. 4 CN · M1 pág. 18', hint: 'Exige mayoría agravada de 2/3 presentes del Senado.', why: 'CON acuerdo del Senado (2/3 de miembros presentes en sesión pública, M1 pág. 18).' },
        { id: 'nm2', zone: 'con_sen', text: 'Embajadores y ministros plenipotenciarios (nombrar Y remover)', caseText: 'El Presidente decide nombrar —o remover— al Embajador argentino en otro país.', tag: 'Art. 99 inc. 7 CN · M1 pág. 18', hint: '¡Trampa clásica!: los diplomáticos llevan acuerdo tanto para nombrar como para remover.', why: 'CON acuerdo del Senado: embajadores, ministros plenipotenciarios y encargados de negocios requieren acuerdo para ambos actos.' },
        { id: 'nm3', zone: 'con_sen', text: 'Designación de Oficiales de las Fuerzas Armadas', caseText: 'El Presidente promueve a un oficial superior del Ejército en un cargo creado por el Congreso.', tag: 'Art. 99 inc. 13 CN · M1 pág. 18', hint: 'Los grados superiores de FF.AA. pasan por el Senado.', why: 'CON acuerdo del Senado (art. 99 inc. 13 CN).' },
        { id: 'nm4', zone: 'con_sen', text: 'Designación de Jueces inferiores (terna vinculante Consejo de la Magistratura + PE)', caseText: 'Tras concurso público, el Consejo de la Magistratura eleva una terna vinculante para cubrir un juzgado.', tag: 'M1 págs. 18, 24 y 27', hint: 'Tanto en Nación como en Mendoza el PE elige de la terna y requiere Senado en sesión pública.', why: 'CON acuerdo del Senado en sesión pública (previa terna vinculante del Consejo de la Magistratura).' },
        { id: 'nm5', zone: 'sin_sen', text: 'Nombramiento y remoción presidencial de Jefe de Gabinete y Ministros del PE', caseText: 'El Presidente decide cambiar a su Ministro de Economía y al Jefe de Gabinete.', tag: 'Art. 99 inc. 7 CN · M1 pág. 18', hint: 'Son colaboradores políticos directos del Presidente: los nombra y remueve por sí solo.', why: 'SIN acuerdo del Senado: el Presidente nombra y remueve por sí solo al Jefe de Gabinete y Ministros.' },
        { id: 'nm6', zone: 'sin_sen', text: 'Designación de agentes consulares y oficiales de secretarías', caseText: 'El Poder Ejecutivo designa un agente consular o un oficial de secretaría administrativa.', tag: 'Art. 99 inc. 7 CN · M1 pág. 18', hint: 'No confundir «agentes consulares» con «embajadores»: los consulares no llevan Senado.', why: 'SIN acuerdo del Senado (M1 pág. 18).', specialTrap: { zone: 'con_sen', msg: '¡Trampa de diplomáticos! Los EMBAJADORES y ministros plenipotenciarios SÍ requieren Senado (nombrar y remover), pero los AGENTES CONSULARES se designan SIN acuerdo del Senado (M1 pág. 18).' } },
        { id: 'nm7', zone: 'sin_sen', text: 'Designación de empleados de la Administración (remoción solo con causa art. 14 bis)', caseText: 'El Ejecutivo designa personal administrativo de carrera (que goza de estabilidad del art. 14 bis CN).', tag: 'M1 págs. 18–19', hint: 'No requieren acuerdo del Senado, pero para removerlos exige causa justificada.', why: 'SIN acuerdo del Senado (remoción requiere causa justificada por estabilidad del art. 14 bis CN).' },
        { id: 'nm8', zone: 'jpol', text: 'Remoción de Ministros de la CSJN (3 causales)', caseText: 'Se inicia un proceso para destituir a un Ministro de la Corte Suprema Nacional por mal desempeño.', tag: 'M1 pág. 24', hint: 'Las cúpulas judiciales (CSJN y SCJM) no van a Jury.', why: 'Juicio Político: mal desempeño, delito en ejercicio de funciones o crímenes comunes.' },
        { id: 'nm9', zone: 'jpol', text: 'Remoción de Ministros de la SCJM (4 causales, acusa cualquier habitante)', caseText: 'Un habitante de Mendoza acusa ante Diputados a un Ministro de la SCJM por desorden de conducta.', tag: 'M1 pág. 30', hint: 'Cúpula provincial + 4 causales + acusación popular ante Diputados.', why: 'Juicio Político provincial (M1 pág. 30).' },
        { id: 'nm10', zone: 'jury', text: 'Remoción de Jueces Federales Inferiores', caseText: 'Un órgano integrado por legisladores, magistrados y abogados de matrícula federal destituye a un juez federal de 1ª instancia.', tag: 'M1 pág. 25', hint: 'Los jueces federales de tribunales inferiores NO van a Juicio Político.', why: 'Jurado de Enjuiciamiento (Nación): su fallo solo produce la remoción.' },
        { id: 'nm11', zone: 'jury', text: 'Remoción de Jueces Provinciales Inferiores (Mendoza)', caseText: 'Los miembros de la SCJM junto a igual número de senadores y diputados juzgan la conducta de un juez civil de 1ª instancia.', tag: 'M1 pág. 27', hint: 'SCJM + igual número de senadores + igual número de diputados.', why: 'Jury de Enjuiciamiento de Mendoza (M1 pág. 27).' }
      ]
    });

    // Juego 3A: Mesa de Entradas Ley 9423
    createBoardGame('sub-scjm-game-9423', {
      zones: [
        { id: 'pleno', title: 'Tribunal en Pleno (7)', sub: 'Arts. 2, 9 y 10 · Ley 9423', playSub: 'Los 7 Ministros juntos', accent: '#1c354a', tint: '#e8eff5', border: '#9fb5c7', rule: 'Inconstitucionalidad, conflictos poderes/municipios, causas de Jurados, colectivos, reglamentos (187), Plenario y designar Admin. Gral. y Secretarios SCJM.' },
        { id: 'colegio', title: 'Colegio · Sala de 3', sub: 'Arts. 7–8 · Sorteo auditable', playSub: 'Salas integradas de 3 Ministros', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0', rule: 'Todas las causas jurisdiccionales comunes (Civil, Laboral, Penal común, Familia) y subrogancias de sala por sorteo.' },
        { id: 'admin', title: 'Sala Administrativa', sub: 'Art. 3 L9423 · «Sala 3ª» en M1', playSub: 'Presidencia + 2 Vices', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882', rule: 'Designar empleados/funcionarios, disciplina, ferias/asuetos, quejas por retardo, matrículas y recursos vs. Admin. General o Presidencia.' }
      ],
      cards: [
        { id: 's1', zone: 'pleno', text: 'Causas derivadas de veredicto en Juicio por Jurados', caseText: 'La defensa impugna ante la SCJM una condena dictada tras un veredicto de Juicio por Jurados.', tag: 'Art. 2 inc. 3 Ley 9423', hint: 'Toda causa derivada de un veredicto de Juicio por Jurados sube a los 7 ministros.', why: 'Pleno (7): art. 2 inc. 3 Ley 9423.' },
        { id: 's2', zone: 'pleno', text: 'Acciones de inconstitucionalidad y conflictos entre poderes o municipios', caseText: 'Surge un conflicto de competencia entre una municipalidad y el Poder Ejecutivo provincial.', tag: 'Art. 2 incs. 1–2 Ley 9423', hint: 'Conflictos institucionales e inconstitucionalidad son el corazón del Pleno.', why: 'Pleno (7): conflictos entre poderes/municipios e inconstitucionalidad.' },
        { id: 's3', zone: 'pleno', text: 'Reclamo contra reglamento (art. 187 LPA 9003) y derechos de incidencia colectiva', caseText: 'Una asociación ambiental interpone una acción por derechos de incidencia colectiva ante la SCJM.', tag: 'Art. 2 incs. 4–5 Ley 9423', hint: 'Incidencia colectiva y Acción Procesal Administrativa contra reglamentos siempre van a los 7.', why: 'Pleno (7): art. 2 incs. 4 y 5 Ley 9423.' },
        { id: 's4', zone: 'pleno', text: 'Sentencia Plenaria (art. 10: pregunta Sí/No sin recursos)', caseText: '3 Ministros convocan para unificar jurisprudencia contradictoria mediante una pregunta objetiva Sí/No por cuerda separada.', tag: 'Art. 10 Ley 9423', hint: 'Unificar doctrina en Plenario lo deciden los 7 Ministros (sin excusación ni recurso).', why: 'Pleno (7): Sentencia Plenaria art. 10 (convocan 2 de sala sorteada o 3 Ministros).', specialTrap: { zone: 'colegio', msg: '¡Casi! 2 miembros de la Sala de 3 pueden CONVOCARLO, pero la Sentencia Plenaria la dictan los 7 Ministros en el Pleno (art. 10).' } },
        { id: 's5', zone: 'pleno', text: 'Designar Administrador/a General, Secretarios y Prosecretarios Judiciales SCJM', caseText: 'Queda vacante el cargo de Administrador General y un cargo de Secretario Judicial de la Suprema Corte.', tag: 'Art. 2 Superint. inc. 4', hint: '¡Trampa de jerarquía! Los empleados comunes los nombra la Sala Administrativa, pero a la cúpula administrativa/judicial de la Corte la nombra el Pleno.', why: 'Pleno (7): designa Administrador General, Secretarios y Prosecretarios Judiciales de SCJM (y dicta Reglamento Interno/General).', specialTrap: { zone: 'admin', msg: '¡Trampa clásica! La Sala Administrativa designa a los demás empleados y funcionarios, pero al Administrador General y Secretarios de SCJM los designa el PLENO (art. 2).' } },
        { id: 's6', zone: 'colegio', text: 'Recurso extraordinario civil, laboral o penal común (sin jurados, incidencia colectiva ni art. 229 CPCCyT)', caseText: 'Ingresa un recurso extraordinario por un despido laboral (sin incidencia colectiva ni cuestión de competencia del art. 2).', tag: 'Art. 7 Ley 9423', hint: 'Si NO está en la lista reservada al Pleno (art. 2), va a una sala jurisdiccional integrada al ingreso.', why: 'Colegio de Jueces (Sala de 3): art. 7 Ley 9423 — sorteo auditable al ingreso.' },
        { id: 's7', zone: 'colegio', text: 'Subrogancia por sorteo de un Ministro en una causa de sala (art. 7)', caseText: 'Un Ministro asignado a un expediente civil se excusa y debe cubrirse su lugar en el tribunal que resolverá la causa.', tag: 'Art. 7 Ley 9423', hint: 'En causas jurisdiccionales las subrogancias también se cubren por sorteo auditable.', why: 'Colegio de Jueces (Sala de 3): art. 7 Ley 9423 — las subrogancias jurisdiccionales van por sorteo (en Sala Administrativa subrogan por antigüedad).' },
        { id: 's8', zone: 'colegio', text: 'Dirección del proceso y orden de votación por el 1° Ministro designado (arts. 7–8)', caseText: 'Al integrarse el tribunal para un expediente de familia, uno de los integrantes dirige la sustanciación, las audiencias y fija el orden de los votos.', tag: 'Arts. 7 y 8 Ley 9423', hint: 'Es la mecánica de dirección interna de cada sala jurisdiccional de 3 Ministros.', why: 'Colegio de Jueces (Sala de 3): el 1° sorteado dirige el proceso y fija el orden de votos (arts. 7 y 8 Ley 9423).' },
        { id: 's9', zone: 'admin', text: 'Designar funcionarios y empleados del Poder Judicial (los demás)', caseText: 'Se aprueban los nombramientos de nuevos empleados administrativos ingresantes por concurso.', tag: 'Art. 3 inc. 2 Ley 9423', hint: 'Nombrar a los demás funcionarios y empleados del PJ corresponde a la Sala de las 3 autoridades.', why: 'Sala Administrativa (art. 3 inc. 2 Ley 9423): designa a los funcionarios y empleados del PJ.', specialTrap: { zone: 'pleno', msg: '¡Atento al espejo! El Pleno solo designa al Administrador General, Secretarios y Prosecretarios Judiciales de SCJM (art. 2); a los demás funcionarios y empleados los designa la SALA ADMINISTRATIVA (art. 3 inc. 2).' } },
        { id: 's10', zone: 'admin', text: 'Asignar tribunales de feria, asuetos y suspensión general de términos', caseText: 'Hay que fijar los juzgados de turno para la feria judicial de enero o dictar un asueto con suspensión de plazos.', tag: 'Art. 3 incs. 10–11 Ley 9423', hint: 'Ferias, recesos y asuetos los maneja la Sala de las 3 autoridades.', why: 'Sala Administrativa (art. 3 incs. 10 y 11 Ley 9423): ferias/recesos (inc. 10) y asuetos/suspensión general de términos (inc. 11).' },
        { id: 's11', zone: 'admin', text: 'Facultad disciplinaria (previo sumario) y quejas por retardo de justicia', caseText: 'Un litigante presenta una queja por retardo de justicia o se aplica una sanción disciplinaria previo sumario.', tag: 'Art. 3 incs. 1 y 12 Ley 9423', hint: 'Disciplina y queja por retardo corresponden a la Sala Administrativa.', why: 'Sala Administrativa: queja por retardo (art. 3 inc. 1 / art. 144 inc. 13 Const. Mza.) y potestad disciplinaria previo sumario (art. 3 inc. 12).' },
        { id: 's12', zone: 'admin', text: 'Recurso jerárquico vs. Admin. General y recursos adm. vs. Presidencia', caseText: 'Un agente impugna una resolución administrativa dictada por el Administrador General o por el Presidente de la Corte.', tag: 'Art. 3 incs. 18 y 20 Ley 9423', hint: 'La Sala de 3 autoridades revisa las decisiones administrativas del Administrador General y de Presidencia.', why: 'Sala Administrativa: recurso jerárquico contra Admin. General, Registros, Archivo y Matrículas (inc. 18) y recursos adm. contra Presidencia (inc. 20).' }
      ],
      footerNote: '<strong>Recordá (art. 6 Ley 9423):</strong> Reglamentos = <strong>Acordadas</strong> · Actos particulares = <strong>Resoluciones</strong> · <strong>AMBAS</strong> se publican en el Boletín Oficial.'
    });

    // Juego 3B: 3 Funciones SCJM
    createBoardGame('sub-scjm-game-func', {
      zones: [
        { id: 'f_adm', title: 'Administrativa / Superintendencia', sub: 'Cabeza del PJ · M1 págs. 28–29', playSub: 'Gobierno y gestión interna', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882', rule: 'Organización interna, empleados, disciplina, matrículas, ferias y jurisdicción voluntaria.' },
        { id: 'f_jur', title: 'Jurisdiccional', sub: 'Sentencias · M1 pág. 29', playSub: 'Resolución de litigios', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0', rule: 'Resolver litigios: inconstitucionalidad, conflictos, contencioso-adm. única instancia, cárceles (M1 pág. 29) y recursos.' },
        { id: 'f_dir', title: 'Dirimente', sub: '3ª función · M1 pág. 29', playSub: '3ª función de la SCJM', accent: '#7354a5', tint: '#f3effa', border: '#cfc0e8', rule: 'Naturaleza prudencial (NO jurisdiccional), resolución gradual, sin arbitrariedad y aplicada con buena fe.' }
      ],
      cards: [
        { id: 'fn1', zone: 'f_adm', text: 'Llevar matrículas de abogados, escribanos, procuradores y peritos', caseText: 'Un perito solicita su inscripción en la matrícula oficial administrada por la Corte.', tag: 'M1 pág. 28', hint: 'Es gestión de registros y superintendencia.', why: 'Función Administrativa y de Superintendencia.' },
        { id: 'fn2', zone: 'f_adm', text: 'Jurisdicción voluntaria (sucesiones no contenciosas, partidas)', caseText: 'Un trámite no contencioso de rectificación de partida sin litigio entre partes.', tag: 'M1 pág. 29', hint: '¡Ojo al nombre!: al no haber contraparte ni litigio, M1 pág. 29 la ubica fuera de las jurisdiccionales.', why: 'Función Administrativa y de Superintendencia (M1 pág. 29).', specialTrap: { zone: 'f_jur', msg: '¡Trampa del nombre! Aunque se llame «jurisdicción voluntaria», al no haber litigio entre partes M1 pág. 29 la clasifica dentro de las funciones ADMINISTRATIVAS/Superintendencia.' } },
        { id: 'fn3', zone: 'f_adm', text: 'Otorgar licencias, ferias y nombrar empleados inferiores', caseText: 'La Corte aprueba el nombramiento de auxiliares y el cronograma de ferias judiciales.', tag: 'M1 págs. 28–29', hint: 'Gestión interna del personal y oficinas.', why: 'Función Administrativa y de Superintendencia (M1 págs. 28–29).' },
        { id: 'fn4', zone: 'f_jur', text: 'Causas contencioso-administrativas en instancia única', caseText: 'Un empleado público provincial agotó la vía administrativa y demanda al Estado ante la SCJM.', tag: 'Art. 144 Const. Mza. · M1 pág. 29', hint: 'Resuelve un litigio contra el Estado por sentencia en única instancia.', why: 'Función Jurisdiccional (previa denegación expresa o tácita, M1 pág. 29).' },
        { id: 'fn5', zone: 'f_jur', text: 'Decidir sobre el régimen interno de cárceles de detenidos (según M1 pág. 29)', caseText: 'Se plantea ante la SCJM una cuestión sobre el régimen interno de detenidos en cárceles provinciales (clasificación del apunte M1).', tag: 'M1 pág. 29', hint: 'Según el texto de M1 pág. 29 (art. 144 Const. Mza.) entra en el bloque de sentencias/jurisdiccionales.', why: 'Función Jurisdiccional según M1 pág. 29 (nota: Ley 9423 art. 2 inc. 14 la ubicó luego en Superintendencia del Pleno).', specialTrap: { zone: 'f_adm', msg: '¡Excelente ojo fino! En Ley 9423 (art. 2 inc. 14) figura en Superintendencia del Pleno, PERO en el apunte oficial M1 pág. 29 está listada dentro de las funciones JURISDICCIONALES (art. 144 Const. Mza.). En este juego de M1 pág. 29 va en Jurisdiccional.' } },
        { id: 'fn6', zone: 'f_jur', text: 'Decidir en instancia originaria o de apelación sobre constitucionalidad', caseText: 'Se ataca una norma provincial por violar la Constitución.', tag: 'M1 pág. 29', hint: 'Control de constitucionalidad mediante sentencia.', why: 'Función Jurisdiccional (M1 pág. 29).' },
        { id: 'fn7', zone: 'f_dir', text: 'Naturaleza prudencial (diversa a la jurisdiccional)', caseText: 'La Corte ejerce una potestad de naturaleza prudencial —diversa a dictar sentencia litigiosa— para destrabar un conflicto.', tag: 'M1 pág. 29', hint: 'La palabra «prudencial» identifica inmediatamente la 3ª función de M1 pág. 29.', why: 'Función Dirimente: naturaleza prudencial, distinta a la jurisdiccional.' },
        { id: 'fn8', zone: 'f_dir', text: 'Resolver conflictos de modo gradual sin derivar en arbitrariedad', caseText: 'La Corte adopta medidas progresivas buscando una salida gradual sin arbitrariedad.', tag: 'M1 pág. 29', hint: '«Modo gradual» + «sin arbitrariedad» = 3ª función.', why: 'Función Dirimente (M1 pág. 29).' },
        { id: 'fn9', zone: 'f_dir', text: 'Decisiones aplicadas por las partes según criterio de buena fe', caseText: 'Las partes deben ejecutar la salida dispuesta por la Corte guiándose por el criterio rector de buena fe.', tag: 'M1 pág. 29', hint: 'Palabra clave literal de la 3ª función en M1 pág. 29: buena fe.', why: 'Función Dirimente (M1 pág. 29).' }
      ]
    });

    // Juego 4A: 5 Caracteres del Acto Administrativo
    createBoardGame('sub-acto-game-car', {
      zones: [
        { id: 'leg', title: 'Legitimidad', sub: 'Art. 79 LPA 9003', playSub: 'Art. 79 LPA 9003', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0', rule: 'Se presume válido y regular (iuris tantum: admite prueba en contrario) mientras no se anule.' },
        { id: 'ejev', title: 'Ejecutividad', sub: 'Arts. 46–48, 80', playSub: 'Arts. 46–48, 80', accent: '#0b7274', tint: '#eaf6f6', border: '#9fd4d4', rule: 'Obligatoriedad/exigibilidad del acto regular una vez NOTIFICADO correctamente.' },
        { id: 'ejer', title: 'Ejecutoriedad', sub: 'Arts. 81–82', playSub: 'Arts. 81–82', accent: '#a63749', tint: '#fdf0f2', border: '#e4aeb7', rule: 'Ejecución por sí misma sin juez (clausura por salubridad). EXCEPCIÓN: cobro de MULTA → Juez.' },
        { id: 'imp', title: 'Impugnabilidad', sub: 'M1 pág. 35', playSub: 'M1 pág. 35', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882', rule: 'Posibilidad y carga del particular de atacar el acto con recursos administrativos.' },
        { id: 'est', title: 'Estabilidad', sub: 'Arts. 96–99', playSub: 'Arts. 96–99', accent: '#7354a5', tint: '#f3effa', border: '#cfc0e8', rule: 'Irrevocabilidad por la Administración (si está viciado → Lesividad; 3 excepciones).' }
      ],
      cards: [
        { id: 'c1', zone: 'leg', text: 'Presunción iuris tantum de validez y regularidad mientras no se declare nulidad', caseText: 'Un ciudadano sostiene que una resolución administrativa es inválida, pero mientras un órgano no la anule se la tiene por conforme a derecho (admitiendo prueba en contrario).', tag: 'Art. 79 LPA 9003 · M1 pág. 34', hint: '¿Cuál es el carácter que se traduce como presunción de validez «iuris tantum»?', why: 'Presunción de legitimidad (art. 79 LPA 9003).' },
        { id: 'c2', zone: 'ejev', text: 'Obligatoriedad y exigibilidad apenas se notifica correctamente (ej. cambio de funciones)', caseText: 'Un empleado judicial recibe la notificación válida de una resolución que dispone su cambio de funciones y desde ese momento debe cumplirla.', tag: 'Arts. 46–48 y 80 LPA · pág. 34', hint: 'Es la fuerza obligatoria que nace con la notificación (sin uso de fuerza material).', why: 'Ejecutividad: hace exigible el acto regular una vez notificado (M1 pág. 34 da justamente el ejemplo del cambio de funciones).', specialTrap: { zone: 'ejer', msg: '¡Ojo el cruce clásico! El cambio de funciones obligatorio al notificarse es el ejemplo literal de EJECUTIVIDAD (pág. 34), no de Ejecutoriedad (fuerza propia sin juez).' } },
        { id: 'c3', zone: 'ejer', text: 'Ejecución coactiva por sí misma sin habilitación judicial (ej. clausura por salubridad)', caseText: 'La Municipalidad clausura directamente un comercio por razones graves de salubridad sin esperar orden de un juez.', tag: 'Arts. 81–82 LPA · M1 pág. 35', hint: 'La Administración usa sus propios medios para ejecutar sin ir a tribunales.', why: 'Ejecutoriedad: ejemplo literal de M1 pág. 35 (clausura por salubridad).' },
        { id: 'c4', zone: 'ejer', text: 'EXCEPCIÓN: el cobro de una multa requiere ejecución forzada ante un Juez', caseText: 'Un municipio impuso una multa impaga y pretende cobrarla por la fuerza: ¿qué carácter fija el límite que lo obliga a acudir a la justicia?', tag: 'Arts. 81–82 LPA · M1 pág. 35', hint: 'Es la excepción literal del carácter de ejecución coactiva por sí misma.', why: 'Ejecutoriedad (su excepción literal en M1 pág. 35): el cobro de multa NO tiene ejecutoriedad propia y requiere ejecución judicial.', specialTrap: { zone: 'ejev', msg: '¡Ojo el detalle! La multa es obligatoria al notificarse (Ejecutividad), pero el límite de NO poder cobrarla por sí misma sino ante un juez es la excepción de EJECUTORIEDAD (M1 pág. 35).' } },
        { id: 'c5', zone: 'imp', text: 'Posibilidad y carga de atacar el acto mediante recursos administrativos', caseText: 'Un agente disconforme con una sanción interpone un recurso administrativo en defensa de su derecho subjetivo o interés legítimo.', tag: 'M1 pág. 35', hint: 'Atacar el acto por vía recursiva para defender derechos o intereses.', why: 'Impugnabilidad (M1 pág. 35).' },
        { id: 'c6', zone: 'est', text: 'Irrevocabilidad del acto regular notificado que confirió derechos subjetivos', caseText: 'Un ministerio otorgó válidamente una jubilación y la notificó; meses después quiere revocarla de oficio sin norma que lo autorice.', tag: 'Arts. 96–99 LPA · M1 pág. 35', hint: 'Protege los derechos subjetivos ya notificados frente a cambios de opinión de la Administración.', why: 'Estabilidad (exige 4 requisitos: acto regular, derechos subjetivos, notificado, sin norma de revocación).' },
        { id: 'c7', zone: 'est', text: 'Acción de Lesividad judicial cuando un acto viciado ya ganó irrevocabilidad', caseText: 'La Administración descubre que un acto que ya otorgó derechos notificados tiene un vicio y debe acudir al juez declarándolo lesivo.', tag: 'M1 pág. 35', hint: 'Es el remedio judicial obligado cuando el acto ya no puede ser revocado en sede administrativa.', why: 'Estabilidad → Acción de Lesividad judicial (salvo connivencia dolosa, a favor del administrado o acto precario).' },
        { id: 'c8', zone: 'est', text: '3 excepciones: connivencia dolosa, revisión a favor del administrado y actos precarios', caseText: 'Se prueba que hubo connivencia dolosa (engaño fraudulento) para obtener un beneficio o se trata de un simple permiso precario: la Administración SÍ puede revocarlo sola.', tag: 'M1 pág. 35', hint: 'Son las 3 excepciones literales a la irrevocabilidad.', why: 'Estabilidad (sus 3 excepciones exactas en M1 pág. 35).' }
      ]
    });

    // Juego 4B: Escala de Vicios (art. 50 LPA 9003) — ampliado a 8 cartas sin spoilers en modo juego
    createBoardGame('sub-acto-game-vic', {
      zones: [
        { id: 'v1', title: 'Muy leve', sub: 'NO afecta la validez', playSub: 'Grado 1 · art. 50 LPA 9003', accent: '#226a4a', tint: '#ebf7f1', border: '#9ed4b8', rule: 'Irregularidad mínima que mantiene intacta la validez del acto.' },
        { id: 'v2', title: 'Leve', sub: 'Anulabilidad', playSub: 'Grado 2 · art. 50 LPA 9003', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882', rule: 'Vicio moderado cuya consecuencia jurídica es la ANULABILIDAD.' },
        { id: 'v3', title: 'Grave', sub: 'Nulidad', playSub: 'Grado 3 · art. 50 LPA 9003', accent: '#c05621', tint: '#fceee8', border: '#e8b499', rule: 'Vicio serio cuya consecuencia jurídica es la NULIDAD.' },
        { id: 'v4', title: 'Grosero', sub: 'Inexistencia', playSub: 'Grado 4 · art. 50 LPA 9003', accent: '#a63749', tint: '#fdf0f2', border: '#e4aeb7', rule: 'Vicio extremo cuya consecuencia jurídica es la INEXISTENCIA.' }
      ],
      cards: [
        { id: 'vc1', zone: 'v1', text: 'Consecuencia jurídica: NO afecta la validez del acto', caseText: '¿Qué grado de vicio del art. 50 LPA 9003 mantiene intacta la validez del acto?', tag: 'Art. 50 LPA 9003 · M1 pág. 36', hint: 'El peldaño más bajo de los 4 grados.', why: 'Muy leve → No afecta la validez (art. 50 LPA 9003, M1 pág. 36).' },
        { id: 'vc2', zone: 'v2', text: 'Consecuencia jurídica: Anulabilidad', caseText: '¿Qué grado de vicio del art. 50 LPA 9003 produce la anulabilidad del acto?', tag: 'Art. 50 LPA 9003 · M1 pág. 36', hint: 'Segundo peldaño: entre validez intacta y nulidad.', why: 'Leve → Anulabilidad (art. 50 LPA 9003, M1 pág. 36).' },
        { id: 'vc3', zone: 'v3', text: 'Consecuencia jurídica: Nulidad', caseText: '¿Qué grado de vicio del art. 50 LPA 9003 acarrea la nulidad (sin llegar a inexistencia)?', tag: 'Art. 50 LPA 9003 · M1 pág. 36', hint: 'Tercer peldaño: anterior al extremo de inexistencia.', why: 'Grave → Nulidad (art. 50 LPA 9003, M1 pág. 36).' },
        { id: 'vc4', zone: 'v4', text: 'Consecuencia jurídica: Inexistencia', caseText: '¿Qué grado de vicio del art. 50 LPA 9003 determina directamente la inexistencia del acto?', tag: 'Art. 50 LPA 9003 · M1 pág. 37', hint: 'El peldaño más extremo del art. 50.', why: 'Grosero → Inexistencia (art. 50 LPA 9003, M1 pág. 37).' },
        { id: 'vc5', zone: 'v1', text: 'Ejemplo: error mínimo de tipeo sin trascendencia jurídica', caseText: 'Un decreto tiene un error de ortografía menor en un considerando que no altera en nada el sentido ni los requisitos esenciales.', tag: 'Art. 50 LPA 9003 · M1 pág. 36', hint: 'Irregularidad insignificante que no perjudica la validez.', why: 'Muy leve → No afecta la validez del acto.' },
        { id: 'vc6', zone: 'v2', text: 'Ejemplo: defecto formal moderado subsanable (sin llegar a nulidad)', caseText: 'Una resolución omite un recaudo menor de trámite que puede subsanarse, produciendo una invalidez de entidad moderada.', tag: 'Art. 50 LPA 9003 · M1 pág. 36', hint: 'Más serio que un error de tipeo, pero menos que una nulidad plena.', why: 'Leve → Anulabilidad.' },
        { id: 'vc7', zone: 'v3', text: 'Ejemplo: violación seria de competencia, motivación o procedimiento', caseText: 'Un organismo dicta una sanción importante omitiendo por completo la motivación y el procedimiento esencial exigido por la ley.', tag: 'Art. 50 LPA 9003 · M1 pág. 36', hint: 'Falla un elemento esencial con seriedad (nulidad, pero sigue siendo un acto estatal identificable).', why: 'Grave → Nulidad (M1 pág. 36).' },
        { id: 'vc8', zone: 'v4', text: 'Ejemplo: usurpación total o defecto extremo y manifiesto', caseText: 'Un particular sin ninguna investidura estatal —o con un objeto física/jurídicamente imposible y delictivo— pretende dictar una resolución oficial.', tag: 'Art. 50 LPA 9003 · M1 pág. 37', hint: 'El defecto es tan extremo y evidente que jurídicamente ni siquiera existe como acto.', why: 'Grosero → Inexistencia (M1 pág. 37).' }
      ],
      footerNote: '<strong>Regla clave (M1 pág. 36):</strong> La clasificación del art. 50 LPA 9003 <strong>NO es rígida sino FLEXIBLE</strong>: la autoridad puede apartarse merituando el grado de antijuridicidad en el caso concreto.'
    });

    // Juego 4C: Acto vs Simple Acto vs Reglamento vs Hecho/Contrato
    createBoardGame('sub-acto-game-fig', {
      zones: [
        { id: 'f_acto', title: 'Acto Administrativo', sub: 'Individual · Notificación', playSub: 'Alcance individual directo', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0', rule: 'Declaración unilateral intelectual con efectos jurídicos INDIVIDUALES directos (notificación).' },
        { id: 'f_simp', title: 'Simple Acto Interno', sub: 'Arts. 107–109 · Preparatorio', playSub: 'Arts. 107–109 LPA 9003', accent: '#9a6e14', tint: '#fff8e6', border: '#e3c882', rule: 'No produce efectos inmediatos; se agota dentro de la Administración (dictámenes, informes, circulares). Sin estabilidad e inimpugnable.' },
        { id: 'f_regl', title: 'Reglamento', sub: 'General · Boletín Oficial', playSub: 'Alcance general · Bol. Oficial', accent: '#0b7274', tint: '#eaf6f6', border: '#9fd4d4', rule: 'Efectos GENERALES (número indeterminado de personas). Ejecutividad exige publicación en el Boletín Oficial.' },
        { id: 'f_hc', title: 'Hecho o Contrato', sub: 'Material o Bilateral', playSub: 'Físico o de 2 voluntades', accent: '#7354a5', tint: '#f3effa', border: '#cfc0e8', rule: 'Hecho = actuación material (no intelectual). Contrato = intervienen DOS voluntades (no unilateral).' }
      ],
      cards: [
        { id: 'fg1', zone: 'f_acto', text: 'Resolución que otorga una licencia de construcción o aplica una sanción individual', caseText: 'Un organismo dicta una resolución unilateral otorgando un permiso individual y se la notifica al vecino.', tag: 'Art. 28 LPA 9003 · M1 págs. 32–35', hint: 'Unilateral + intelectual + efecto individual directo + notificación.', why: 'Acto Administrativo (produce efectos individuales directos al notificarse).' },
        { id: 'fg2', zone: 'f_acto', text: 'Aprobación posterior o Autorización previa (son dos actos, no acto complejo)', caseText: 'Un órgano controla y aprueba posteriormente una decisión previa para darle perfección jurídica.', tag: 'M1 pág. 35', hint: 'Tanto la autorización (previa) como la aprobación (posterior) integran las 9 clases de actos administrativos.', why: 'Acto Administrativo (las 9 clases de M1 págs. 35–36).', specialTrap: { zone: 'f_simp', msg: '¡Buena duda! Aunque involucra control entre órganos, M1 pág. 35 incluye expresamente la Autorización previa y la Aprobación posterior dentro de las 9 clases de ACTO ADMINISTRATIVO.' } },
        { id: 'fg3', zone: 'f_simp', text: 'Dictámenes jurídicos, informes, propuestas, instrucciones y circulares internas', caseText: 'La asesoría letrada emite un dictamen previo no vinculante dentro de un expediente antes de que decida el ministro.', tag: 'Arts. 107–109 LPA · M1 pág. 37', hint: 'Es preparatorio, se agota adentro de la oficina y no produce efectos inmediatos hacia afuera.', why: 'Simple Acto / Acto Interno: sin estabilidad, no se notifica y en principio es inimpugnable.', specialTrap: { zone: 'f_regl', msg: '¡Ojo al matiz de «circulares»! M1 pág. 38 menciona circulares como posible forma externa de un reglamento, pero junto con dictámenes, informes y propuestas que se agotan en la oficina pertenece a SIMPLE ACTO INTERNO (M1 pág. 37).' } },
        { id: 'fg4', zone: 'f_simp', text: 'Actuación sin estabilidad, en principio inimpugnable y sin notificación', caseText: 'Un administrado quiere apelar un informe técnico previo de una oficina que todavía no resolvió nada.', tag: 'M1 pág. 37', hint: 'No decide ni se notifica: solo prepara la decisión futura.', why: 'Simple Acto Interno (M1 pág. 37).' },
        { id: 'fg5', zone: 'f_regl', text: 'Norma administrativa de efectos generales publicada en el Boletín Oficial', caseText: 'El Poder Ejecutivo dicta un decreto con horarios y requisitos obligatorios para todos los comercios de la provincia y lo publica en el Boletín Oficial.', tag: 'Arts. 104–109 LPA · M1 págs. 37–38', hint: 'Alcance general (número indeterminado de personas) + Boletín Oficial.', why: 'Reglamento Administrativo (también pueden dictarlos el PL y el PJ en función administrativa).' },
        { id: 'fg6', zone: 'f_regl', text: 'Norma interna general de oficinas dictada por la SCJM (art. 144 Const. Mza.)', caseText: 'La Suprema Corte dicta una acordada general fijando reglas de mesas de entradas para todos los juzgados y la publica en el Boletín Oficial.', tag: 'M1 págs. 37–38 · Art. 6 L9423', hint: 'El Poder Judicial en función administrativa también dicta normas de alcance general.', why: 'Reglamento Administrativo (M1 pág. 37 cita el reglamento interno de la SCJM como ejemplo expreso; ejecutividad = Boletín Oficial, pág. 38).', specialTrap: { zone: 'f_simp', msg: '¡Trampa de examen! Aunque regula el funcionamiento interno de tribunales, M1 pág. 37 cita expresamente el reglamento interno de la SCJM (art. 144 Const. Mza.) como ejemplo de REGLAMENTO (autónomo/de servicio), no de simple acto.' } },
        { id: 'fg7', zone: 'f_hc', text: 'Actuación material física (ej. demoler un muro o colocar faja de clausura)', caseText: 'Una cuadrilla municipal realiza físicamente la clausura o limpieza de un predio en la calle.', tag: 'M1 pág. 33', hint: 'Es un obrar físico/material, no una declaración intelectual.', why: 'Hecho Administrativo (actuación material; suele ejecutar un acto, pero puede existir hecho sin acto).' },
        { id: 'fg8', zone: 'f_hc', text: 'Acuerdo bilateral entre la Administración y un proveedor (dos voluntades)', caseText: 'El Poder Judicial suscribe un acuerdo bilateral de alquiler de edificio o compra de equipos con una empresa privada.', tag: 'M1 pág. 33', hint: 'Intervienen DOS voluntades, por lo que no es una declaración unilateral.', why: 'Contrato Administrativo (bilateral: dos voluntades).' }
      ]
    });

    // Juego 5A: Clasificador de las 4 Lecturas Obligatorias (M1 pág. 39)
    createBoardGame('sub-estatuto-game-normas', {
      zones: [
        { id: 'e_reg', title: 'Reglamento PJ + Ac. 15.422', sub: 'Arts. 3° y 13° · Reglas propias PJ', playSub: 'Reglas específicas judiciales', accent: '#285dab', tint: '#edf3fc', border: '#b7cef0', rule: 'Residencia que no exceda de 100 km (Ac. 15.422), cero política salvo voto, embargo 60 días, no comercio (salvo acciones S.A.), no deporte profesional, no recibir dinero para sellos, venia jefe.' },
        { id: 'e_deb', title: 'DL 560 · Deberes', sub: 'Cap. III · Art. 13 (23 deberes)', playSub: 'Art. 13 · Obligaciones positivas', accent: '#0b7274', tint: '#eaf6f6', border: '#9fd4d4', rule: 'Secreto aún tras cesar, renuncia 30 días corridos, cambios familiares 30 días, patrocinio gratuito por imputación pública, excusarse, denunciar delitos, declarar en sumarios.' },
        { id: 'e_pro', title: 'DL 560 · Prohibiciones', sub: 'Cap. III · Art. 14 (17 prohibiciones)', playSub: 'Art. 14 · Conductas vedadas', accent: '#a63749', tint: '#fdf0f2', border: '#e4aeb7', rule: 'Operaciones de crédito entre personal, rifas/donaciones sin permiso, gestionar por extraños, vincularse con contratistas o fiscalizados, homenajes de sumisión, retirar documentos.' },
        { id: 'e_9665', title: 'Reforma Ley 9665 (2025)', sub: 'BO 06/10/2025 · Estabilidad y sanciones', playSub: 'Modificaciones vigentes desde 2025', accent: '#7354a5', tint: '#f3effa', border: '#cfc0e8', rule: 'Interinos sin estabilidad propia (art. 4° bis), baja anulada sin salarios caídos (art. 50), daños tope 50%/24 meses (art. 52), suspensión ≤ 15 días inimpugnable (art. 53), indemnización 100% y pago en 30 días.' }
      ],
      cards: [
        { id: 'es1', zone: 'e_reg', text: 'Residir en el lugar de tareas o dentro de un radio que no exceda de 100 km (antes 25 km)', caseText: 'Un empleado designado en Capital fija su domicilio en un departamento ubicado a 85 km de la sede donde trabaja.', tag: 'Regl. PJ art. 3° inc. a + Ac. 15.422', hint: 'Es una exigencia geográfica propia del servicio judicial, ampliada en 1998 desde los 25 km originales.', why: 'Reglamento PJ art. 3° inc. a modificado por Acordada 15.422 (no se exige al rendir el concurso).', specialTrap: { zone: 'e_deb', msg: '¡Buena pausa! El DL 560 art. 13 inc. r exige mantener actualizado el domicilio, pero el radio geográfico de 100 km (antes 25 km) es regla del REGLAMENTO PJ + ACORDADA 15.422.' } },
        { id: 'es2', zone: 'e_reg', text: 'Levantar en 60 días contados desde la notificación cualquier embargo sobre sueldos o concurso', caseText: 'Notifican a un agente un embargo sobre su sueldo: corre un plazo de 60 días desde la notificación para levantarlo (salvo ampliación o eximición excepcional).', tag: 'Regl. PJ art. 3° inc. i · PDF pág. 2', hint: 'El reloj de 60 días (no 30) es exclusivo del régimen interno de magistrados, funcionarios y empleados judiciales.', why: 'Reglamento PJ art. 3° inc. i: 60 días contados desde la notificación (la SCJ puede ampliar o eximir excepcionalmente con mención explícita).', specialTrap: { zone: 'e_deb', msg: '¡Buena pausa! Los plazos de 30 días (renuncia y familia) son del DL 560 art. 13, pero los 60 DÍAS para levantar un embargo sobre el sueldo son regla específica del REGLAMENTO PJ (art. 3° inc. i).' } },
        { id: 'es3', zone: 'e_reg', text: 'No intervenir en política directa ni indirectamente (salvo el voto) ni practicar deporte profesional', caseText: 'Un agente de tribunales quiere participar en una campaña partidaria local o firmar contrato como deportista profesional los fines de semana.', tag: 'Regl. PJ art. 3° incs. e y l · PDF pág. 2', hint: 'Es el filtro más estricto en política (solo permite emitir el voto) y la curiosa veda al deporte profesional.', why: 'Reglamento PJ art. 3° incs. e y l (más estricto en política que el DL 560 art. 14 inc. e).', specialTrap: { zone: 'e_pro', msg: '¡Trampa clásica! El DL 560 art. 14 inc. e solo veda hacer proselitismo valiéndose del cargo; la prohibición de intervenir en política directa o indirectamente salvo votar (y el deporte profesional) es del REGLAMENTO PJ (art. 3°).' } },
        { id: 'es4', zone: 'e_reg', text: 'No recibir dinero para reposición de sellos, no cobrar copias ordenadas (salvo arts. 27 y 28 CPC) ni usar teléfonos oficiales', caseText: 'Un profesional ofrece efectivo en mesa de entradas para que un agente reponga sellado, o un empleado usa el teléfono oficial para gestiones personales.', tag: 'Regl. PJ art. 13° incs. d, e y g · PDF pág. 6', hint: 'Se trata de deberes operativos concretos de mesa de entradas y oficina dentro del listado de 7 deberes judiciales.', why: 'Reglamento PJ art. 13° incs. d, e y g (además: dar recibo por movilidad fuera de radio y no peticionar a superiores sin venia salvo injusta denegación).', specialTrap: { zone: 'e_pro', msg: '¡Buena confusión! El DL 560 art. 14 inc. j veda usar transporte o útiles oficiales, pero la regla específica de NO recibir dinero para sellos, no cobrar copias ordenadas (salvo arts. 27 y 28 CPC) y no usar teléfonos oficiales está en el REGLAMENTO PJ (art. 13°).' } },
        { id: 'es5', zone: 'e_deb', text: 'Guardar secreto de asuntos reservados — obligación que subsiste aún después de cesar', caseText: 'Un agente se jubila y consulta si, ya fuera del cargo, todavía está obligado a mantener en reserva los expedientes en los que intervino.', tag: 'DL 560/73 art. 13 inc. f · PDF págs. 4–5', hint: 'Pensá en una obligación positiva general que aclara expresamente que continúa incluso después de dejar el cargo.', why: 'Deber DL 560 art. 13 inc. f: la obligación de guardar secreto subsiste aún después de cesar en las funciones.', specialTrap: { zone: 'e_reg', msg: '¡Ojo al matiz! El Reglamento PJ art. 3° inc. b exige absoluta reserva sobre «asuntos pendientes de resolución», pero la cláusula expresa de que el secreto «subsistirá aún después de cesar» está en los DEBERES del DL 560 (art. 13 inc. f).' } },
        { id: 'es6', zone: 'e_deb', text: 'En caso de renuncia, permanecer en el cargo 30 días corridos salvo reemplazo o aceptación previa', caseText: 'Un agente presenta su renuncia hoy y pretende dejar de asistir mañana mismo sin reemplazo, aceptación ni autorización para cesar.', tag: 'DL 560/73 art. 13 inc. h · PDF pág. 5', hint: 'Es una obligación de hacer (permanecer en el puesto 30 días corridos) dentro del régimen general de empleo público.', why: 'Deber DL 560 art. 13 inc. h: permanecer 30 días corridos si antes no fuera reemplazado, aceptada su dimisión o autorizado a cesar.' },
        { id: 'es7', zone: 'e_deb', text: 'Comunicar dentro de los 30 días cambios de estado civil o familia y mantener domicilio actualizado', caseText: 'Un empleado contrae matrimonio o nace un hijo a cargo y debe informarlo con documentación respaldatoria dentro de los 30 días de producido.', tag: 'DL 560/73 art. 13 inc. r · PDF pág. 5', hint: 'Es el segundo reloj de 30 días dentro de las obligaciones positivas generales del personal.', why: 'Deber DL 560 art. 13 inc. r: declarar familiares a cargo, comunicar cambios en 30 días con documentación y mantener actualizado el domicilio.' },
        { id: 'es8', zone: 'e_deb', text: 'Promover acciones judiciales ante imputación delictuosa pública (con patrocinio gratuito) y declarar en sumarios', caseText: 'Un agente es acusado públicamente de un delito y debe accionar judicialmente, pudiendo pedir patrocinio legal gratuito al servicio jurídico del organismo.', tag: 'DL 560/73 art. 13 incs. g y s · PDF pág. 5', hint: 'Son dos conductas activas exigidas al personal (accionar ante imputación pública y declarar en sumarios).', why: 'Deber DL 560 art. 13 incs. g y s (junto con llevar a conocimiento de la superioridad perjuicios al Estado o delitos, inc. p).' },
        { id: 'es9', zone: 'e_pro', text: 'Efectuar operaciones de crédito entre compañeros / personal del organismo', caseText: 'Dos agentes de la misma oficina realizan préstamos u operaciones de crédito entre sí dentro del ámbito laboral.', tag: 'DL 560/73 art. 14 inc. i · PDF pág. 6', hint: 'Es una conducta expresamente vedada al personal en sus relaciones internas (no figura en el Reglamento de 1953).', why: 'Prohibición DL 560 art. 14 inc. i: queda prohibido al personal efectuar entre sí operaciones de crédito.', specialTrap: { zone: 'e_reg', msg: '¡Buena trampa! El Reglamento PJ prohíbe juegos por dinero y embargos sin levantar en 60 días, pero la prohibición de «efectuar entre sí operaciones de crédito» es del DL 560 (art. 14 inc. i).' } },
        { id: 'es10', zone: 'e_pro', text: 'Hacer circular rifas, suscripciones o donaciones en el trabajo sin autorización superior', caseText: 'Un empleado organiza una rifa solidaria y pasa planillas de adhesión por los escritorios sin haber pedido autorización al superior.', tag: 'DL 560/73 art. 14 inc. m · PDF pág. 6', hint: 'Es una conducta prohibida en los lugares de trabajo si falta autorización del superior.', why: 'Prohibición DL 560 art. 14 inc. m (tampoco puede organizar homenajes políticos ni actos de sumisión u obsecuencia, incs. h y n).' },
        { id: 'es11', zone: 'e_pro', text: 'Gestionar derechos laborales por personas extrañas a la vía jerárquica o retirar/copiar documentos públicos', caseText: 'Un agente pide a un conocido ajeno a la estructura que interceda por un ascenso, o retira y copia indebidamente documentos públicos.', tag: 'DL 560/73 art. 14 incs. g y ll · PDF pág. 6', hint: 'Son dos conductas vedadas dentro del capítulo general de prohibiciones del personal estatal.', why: 'Prohibición DL 560 art. 14 incs. g y ll (también prohibido arrogarse atribuciones y usar transporte o útiles oficiales para fines particulares).', specialTrap: { zone: 'e_reg', msg: '¡Buena distinción! El Reglamento PJ (art. 13° inc. c) veda peticionar a superiores sin venia del jefe; aquí se trata de gestionar por personas EXTRAÑAS a la vía jerárquica y retirar/copiar documentos públicos, que son PROHIBICIONES del DL 560 (art. 14 incs. g y ll).' } },
        { id: 'es12', zone: 'e_pro', text: 'Integrar sociedades contratistas/proveedoras del Estado o vincularse con entes fiscalizados por su oficina', caseText: 'Un empleado dirige o asesora a una empresa proveedora del Estado provincial o recibe beneficios de una concesión municipal.', tag: 'DL 560/73 art. 14 incs. b, c y d · PDF pág. 6', hint: 'Apunta a conflictos de interés prohibidos en el orden Nacional, Provincial o Municipal.', why: 'Prohibición DL 560 art. 14 incs. b, c y d (abarca concesiones, contratos, adjudicaciones y entidades directamente fiscalizadas).', specialTrap: { zone: 'e_reg', msg: '¡Ojo al contraste! El Reglamento PJ (art. 3° inc. k) veda ejercer el comercio en general (salvo acciones de S.A. que no contratan con el Estado); la veda a dirigir/asesorar proveedoras, recibir beneficios de concesiones (Nación/Prov./Mun.) o vincularse con entes fiscalizados es del DL 560 (art. 14 incs. b–d).' } },
        { id: 'es13', zone: 'e_9665', text: 'El personal interino designado sin concurso NO goza de estabilidad propia', caseText: 'Un agente designado interinamente en una vacante de tramo inicial sin concurso reclama permanencia definitiva cuando gana un concursante.', tag: 'Ley 9665 · art. 4° bis DL 560', hint: 'Regla reciente sobre la condición resolutoria del interinato frente al acceso por concurso.', why: 'Reforma Ley 9665 (art. 4° bis): el personal interino no tiene estabilidad propia; en tramos inicial e intermedio cesa al cubrirse el cargo por concurso, y en las 2 categorías máximas del tramo superior puede ser dado de baja en cualquier momento con indemnización.' },
        { id: 'es14', zone: 'e_9665', text: 'Baja o cesantía anulada: reincorporación SIN salarios caídos (daños tope 50% / 24 meses)', caseText: 'La Justicia anula la cesantía de un agente efectivo y ordena reincorporarlo: exige cobrar todos los sueldos del tiempo no trabajado.', tag: 'Ley 9665 · arts. 50 y 52 DL 560', hint: 'Es uno de los cambios más resonantes sobre los efectos económicos de la nulidad de una cesantía.', why: 'Reforma Ley 9665: art. 50 excluye salarios caídos por servicios no prestados; art. 52 limita daños acreditados (incs. a y c art. 7° Ley 8968) al 50% mensual hasta 24 meses.' },
        { id: 'es15', zone: 'e_9665', text: 'Apercibimiento y suspensión de hasta 15 días con vista y dictamen concordante son inimpugnables (salvo abuso o discriminación)', caseText: 'Un agente recibe 10 días de suspensión por resolución fundada, con vista previa y dictamen jurídico concordante, sin invocar abuso ni discriminación.', tag: 'Ley 9665 · art. 53 DL 560', hint: 'Regla reciente sobre el umbral de 15 días para la revisión de sanciones disciplinarias menores.', why: 'Reforma Ley 9665 (art. 53): apercibimiento y suspensión ≤ 15 días con esos 3 recaudos no son impugnables salvo invocar y probar desviación/abuso de poder, trato discriminatorio y hostil o ejercicio arbitrario.' },
        { id: 'es16', zone: 'e_9665', text: 'Indemnización del 100% por año o fracción > 3 meses, pagadera en 30 días (sin computar facturas en antigüedad)', caseText: 'Se liquida una indemnización por despido sin causa: se toma 100% del último bono por año (o fracción > 3 meses) y se excluyen viejos contratos de locación con factura.', tag: 'Ley 9665 · arts. 25, 38 y art. 53 L5126', hint: 'Modificó la vieja escala de indemnización de 1973 y excluyó las prestaciones autónomas pagadas con factura del cómputo de antigüedad.', why: 'Reforma Ley 9665: 100% por año o fracción mayor a 3 meses (art. 25), pago en 30 días (art. 38), y excluye prestaciones autónomas con factura del cómputo de antigüedad (art. 4° Ley 9665 / art. 53 Ley 5126).', specialTrap: { zone: 'e_deb', msg: '¡Ojo el cruce de los 30 días! En el Cap. III (art. 13) están los 30 días de renuncia y familia, pero el cálculo del 100% (fracción > 3 meses), pago en 30 días (art. 38) y exclusión de facturas pertenecen a la REFORMA LEY 9665.' } }
      ]
    });

    // Juego 5B: Duelo de 18 Casos Reales de Oficina y Cifras (M1 pág. 39 + 4 Normas Obligatorias)
    buildDuelGame('sub-estatuto-duel', 'Casos de Oficina y Cifras · Las 4 Lecturas Obligatorias (M1 pág. 39)', [
      { q: 'Un aspirante vive en San Rafael (a 230 km de Ciudad de Mendoza) y se inscribe para rendir en la 1ª Circunscripción: ¿lo excluye la Acordada 15.422?', opts: ['No: el requisito de residencia de 100 km NO se exige al rendir', 'Sí: exige vivir a menos de 100 km desde la inscripción al concurso', 'Sí: el Reglamento de 1953 exige vivir a menos de 25 km al rendir'], ans: 0, exp: 'M1 pág. 39 aclara expresamente que NO es necesario cumplir el radio de 100 km al momento de rendir el examen (Ac. 15.422 fija un radio «que no exceda de 100 km» para el ejercicio de tareas; la convocatoria 2026 dice «menos de 100 km» para el ingreso al cargo).' },
      { q: '¿Qué distancia establecía originalmente el art. 3° inc. a) del Reglamento PJ (1953) y a cuánto la llevó la Acordada 15.422 (1998)?', opts: ['De 25 km originales a un radio que no exceda de 100 km', 'De 50 km originales a un radio que no exceda de 150 km', 'De 10 km originales a un radio que no exceda de 60 km'], ans: 0, exp: 'Acordada 15.422 (13/10/1998, PDF pág. 1): modificó el art. 3° inc. a) ampliando el radio de pronta comunicación de 25 km a un radio que no exceda de 100 km del lugar de tareas.' },
      { q: 'Traban un embargo judicial sobre el sueldo de un empleado del Poder Judicial. Según el Reglamento PJ art. 3° inc. i), ¿qué plazo tiene para levantarlo?', opts: ['60 días desde la notificación (SCJ puede ampliar o eximir)', '30 días corridos improrrogables desde la traba del embargo', '15 días hábiles desde la notificación (SCJ puede ampliar)'], ans: 0, exp: 'Reglamento PJ art. 3° inc. i) (PDF pág. 2): plazo de 60 días contados desde la fecha de su notificación; excepcionalmente y con mención explícita de la razón, la SCJ puede ampliar el plazo o aún eximir al interesado.' },
      { q: 'Un empleado del Poder Judicial quiere participar en un acto partidario fuera de su horario laboral invocando el art. 14 inc. e) del DL 560. ¿Puede hacerlo?', opts: ['No: el Reglamento PJ veda intervenir en política, salvo el voto', 'Sí: fuera de horario puede militar con mesura y circunspección', 'Sí: puede hacerlo siempre que pida venia previa a su jefe'], ans: 0, exp: 'Contraste mortal: el Reglamento del PJ (art. 3° inc. e, PDF pág. 2) prohíbe a magistrados, funcionarios y empleados intervenir en política directa ni indirectamente, salvo la emisión del voto.' },
      { q: 'Un empleado judicial posee acciones de una Sociedad Anónima que NO contrata con el Estado. ¿Viola la prohibición de ejercer el comercio del Reglamento PJ?', opts: ['No: el art. 3° inc. k) exceptúa acciones de S.A. que no contratan con el Estado', 'Sí: está prohibido poseer acciones de cualquier sociedad comercial o empresa', 'Solo viola la regla si la sociedad anónima tiene sede dentro de Mendoza'], ans: 0, exp: 'Reglamento PJ art. 3° inc. k) (PDF pág. 2): prohíbe ejercer el comercio, «salvo poseer acciones de sociedades anónimas que no contratan con el Estado».' },
      { q: '¿Puede un empleado judicial firmar contrato para practicar un deporte como profesional los fines de semana?', opts: ['No: el art. 3° inc. l) prohíbe practicar deportes como profesional', 'Sí: puede hacerlo mientras no se superponga con su horario judicial', 'Sí: solo están prohibidas las profesiones liberales y el comercio'], ans: 0, exp: 'Reglamento PJ art. 3° inc. l) (PDF pág. 2): obliga expresamente a «no practicar deportes como profesional».' },
      { q: 'Un agente necesita elevar un pedido a autoridades superiores, pero su jefe inmediato le niega injustamente el permiso para elevarlo. ¿Qué dispone el Reglamento PJ art. 13° inc. c)?', opts: ['Puede peticionar sin venia por la excepción de injusta denegación', 'Debe desistir porque la venia del jefe inmediato no admite excepciones', 'Debe tramitarlo por intermedio de un tercero ajeno al tribunal'], ans: 0, exp: 'Reglamento PJ art. 13° inc. c) (PDF pág. 6): abstenerse de peticionar a las autoridades superiores sin la venia de su jefe inmediato, «salvo el caso de injusta denegación».' },
      { q: 'Un profesional deja efectivo en mesa de entradas para que el empleado reponga sellos de un escrito. Según el Reglamento PJ art. 13° inc. d), ¿qué corresponde?', opts: ['Abstenerse de recibir dinero para reposición de sellos', 'Recibir el efectivo y entregar un recibo simple por el monto', 'Recibirlo solo si deja constancia en el libro de mesa de entradas'], ans: 0, exp: 'Reglamento PJ art. 13° inc. d) (PDF pág. 6): atender con deferencia al público, darle las informaciones pertinentes y abstenerse de recibir dinero para reposición de sellos.' },
      { q: 'Un empleado realiza una diligencia fuera de radio y recibe sumas por medios de movilidad. ¿Qué le exige el Reglamento PJ art. 13° inc. f)?', opts: ['Expedir recibo y ceñirse al gasto estrictamente necesario', 'No hace falta recibo si la diligencia fue ordenada por el juez', 'Abstenerse siempre de recibir dinero por medios de movilidad'], ans: 0, exp: 'Reglamento PJ art. 13° inc. f) (PDF pág. 6): expedir recibo de las sumas recibidas por concepto de medios de movilidad en diligencias fuera de radio, ciñéndose al gasto estrictamente necesario.' },
      { q: 'Un empleado presenta su renuncia al cargo. Según el DL 560/73 art. 13 inc. h), ¿cuánto tiempo debe permanecer en el puesto si aún no fue aceptada, reemplazado ni autorizado a cesar?', opts: ['30 días corridos', '15 días hábiles', '60 días corridos'], ans: 0, exp: 'DL 560/73 art. 13 inc. h) (PDF pág. 5): permanecer en el cargo por el término de 30 días corridos si antes no fuera reemplazado, aceptada su dimisión o autorizado a cesar en sus funciones.' },
      { q: 'Un agente contrae matrimonio o suma un familiar a cargo. Según el DL 560/73 art. 13 inc. r), ¿en qué plazo debe comunicar el cambio acompañando la documentación?', opts: ['Dentro de los 30 días de producido', 'Dentro de los 10 días hábiles de producido', 'Dentro de los 60 días de producido'], ans: 0, exp: 'DL 560/73 art. 13 inc. r) (PDF pág. 5): declarar nómina de familiares a cargo y comunicar dentro del plazo de 30 días de producido el cambio de estado civil o variantes familiares con documentación.' },
      { q: 'Un ex agente que renunció hace 6 meses divulga datos reservados de un expediente que tramitó mientras trabajaba. ¿Incumplió el DL 560/73?', opts: ['Sí: el deber de secreto subsiste aún después de cesar en funciones', 'No: los deberes del Estatuto concluyen al aceptarse la renuncia', 'Solo incumple si había firmado un convenio de confidencialidad aparte'], ans: 0, exp: 'DL 560/73 art. 13 inc. f) (PDF págs. 4–5): la obligación de guardar secreto «subsistirá aún después de cesar en sus funciones».' },
      { q: 'Un agente es objeto públicamente de una imputación delictuosa en un medio periodístico. Según el DL 560/73 art. 13 inc. g), ¿qué debe hacer y con qué apoyo cuenta?', opts: ['Promover acciones judiciales, con patrocinio legal gratuito del organismo', 'Guardar silencio y esperar que el superior ordene un sumario interno', 'Promover querella judicial únicamente costeando un abogado particular'], ans: 0, exp: 'DL 560/73 art. 13 inc. g) (PDF pág. 5): deber de promover las acciones judiciales que correspondan, pudiendo requerir el patrocinio legal gratuito del servicio jurídico del organismo respectivo.' },
      { q: 'Dos compañeros de oficina celebran un préstamo de dinero entre sí, y otro hace circular una rifa en la oficina sin autorización superior. Según el DL 560/73 art. 14:', opts: ['Ambas conductas están prohibidas (art. 14 incs. i y m)', 'Solo la rifa está prohibida; el préstamo entre compañeros es privado', 'Solo el préstamo está prohibido; las rifas solidarias son siempre libres'], ans: 0, exp: 'DL 560/73 art. 14 (PDF pág. 6): prohíbe efectuar entre sí operaciones de crédito (inc. i) y hacer circular o promover suscripciones, rifas o donaciones en los lugares de trabajo sin autorización superior (inc. m).' },
      { q: 'Según el art. 4° bis del DL 560 (incorporado por Ley 9665), un agente designado interinamente sin concurso en una vacante de tramo inicial o intermedio:', opts: ['No tiene estabilidad propia y cesa al cubrirse el cargo por concurso', 'Adquiere estabilidad propia automática tras 6 meses de servicio efectivo', 'Solo puede ser removido mediante sumario disciplinario o juicio político'], ans: 0, exp: 'Ley 9665 art. 3° (incorpora art. 4° bis DL 560): el personal interino no goza de estabilidad propia; en tramos inicial (ejecución) e intermedio (supervisión) queda sujeto a condición resolutoria de cesar al cubrirse el cargo por concurso (art. 43 Const. Mza.); en las 2 categorías máximas del tramo superior puede ser dado de baja en cualquier momento con indemnización.' },
      { q: 'La Justicia anula la cesantía de un agente efectivo y ordena su reincorporación. Según los arts. 50 y 52 reformados por Ley 9665, ¿qué corresponde sobre sueldos no trabajados y daños?', opts: ['Sin salarios caídos; daños acreditados tope 50% mensual hasta 24 meses', 'Corresponde el 100% de los salarios caídos devengados más intereses', 'Solo procede indemnización: la reforma eliminó el derecho a reincorporarse'], ans: 0, exp: 'Ley 9665 art. 1°: art. 50 excluye salarios caídos por servicios no prestados (aunque se conserva/reserva la vacante); art. 52 admite excepcionalmente daños acreditados (incs. a y c art. 7° Ley 8968) con tope 50% mensual hasta 24 meses; art. 54 habilita al agente con estabilidad propia a optar por indemnización.' },
      { q: 'Un agente recibe una suspensión de 12 días por resolución fundada, con vista previa para descargo y dictamen legal previo y concordante. Según el art. 53 (Ley 9665):', opts: ['Es inimpugnable (≤ 15 días), salvo probar abuso, discriminación o arbitrariedad', 'Siempre es impugnable por vía administrativa y judicial ante la SCJM', 'Es nula de pleno derecho: toda suspensión mayor a 10 días exige sumario'], ans: 0, exp: 'Ley 9665 art. 1° (art. 53 DL 560): apercibimiento y suspensión de hasta 15 días con esos 3 recaudos no son impugnables, salvo que en el escrito recursivo se invoque y pruebe evidente desviación/abuso de poder, trato discriminatorio y hostil o ejercicio arbitrario. Las sanciones que exigen sumario previo (art. 8° Ley 9103) sí son impugnables por ilegitimidad (art. 2° inc. a Ley 3918).' },
      { q: 'Según la Ley 9665 (arts. 25 y 38 DL 560 y art. 53 Ley 5126), ¿cómo se calcula y cuándo se paga la indemnización, y se computan contratos con factura para antigüedad?', opts: ['100% por año o fracc. > 3 meses; pago en 30 días; NO computan facturas', '100% hasta 10 años y 150% después; pago en 60 días; SÍ computan facturas', '50% por año o fracc. ≥ 6 meses; pago en 30 días; NO computan facturas'], ans: 0, exp: 'Ley 9665: art. 25 fija 100% de remuneraciones regulares, habituales o permanentes del último bono por año o fracción mayor a 3 meses; art. 38 dispone pago dentro de 30 días; art. 4° (art. 53 Ley 5126) excluye del cómputo de antigüedad las locaciones de obra/servicios u otras prestaciones autónomas pagadas contra factura.' }
    ]);
  }

  // ==================== 9. CONTROL GLOBAL (TABS, SUB-TABS, MEMORIA, TECLADO, HASH) ====================
  const viewTabs = document.querySelectorAll('.view-tab');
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
    if (!opts || opts.sync !== false) syncM1Url({ push: Boolean(opts && opts.push) });
  }

  function switchView(v, opts) {
    if (!DEFAULT_SUB_BY_VIEW[v]) v = 'estado';
    activeViewName = v;
    closePopover(false);
    viewTabs.forEach(t => {
      const on = t.dataset.view === v;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    viewPanels.forEach(p => p.classList.toggle('hide', p.id !== 'view-' + v));
    refreshMemory();
    if (!opts || opts.sync !== false) syncM1Url({ push: Boolean(opts && opts.push) });
  }

  viewTabs.forEach(t => t.addEventListener('click', () => {
    switchView(t.dataset.view, { push: true });
  }));

  // Sub-pestañas dentro de cada vista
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

  function refreshMemory() {
    const sub = activeSubPanel();
    if (!sub) {
      if (memCounter) memCounter.classList.add('hide');
      return;
    }
    const ks = sub.querySelectorAll('.k');
    const rev = sub.querySelectorAll('.k.revealed');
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

  function setMemoryMode(on, opts) {
    memoryMode = Boolean(on);
    document.body.classList.toggle('memory-mode', memoryMode);
    if (memBtn) {
      memBtn.classList.toggle('active', memoryMode);
      memBtn.setAttribute('aria-pressed', memoryMode ? 'true' : 'false');
    }
    if (revealAllBtn) revealAllBtn.classList.toggle('hide', !memoryMode);
    if (!memoryMode) document.querySelectorAll('.k.revealed').forEach(x => x.classList.remove('revealed'));
    refreshMemory();
    if (!opts || opts.sync !== false) syncM1Url({ push: false });
  }

  if (memBtn) {
    memBtn.addEventListener('click', () => setMemoryMode(!memoryMode));
  }
  if (revealAllBtn) {
    revealAllBtn.addEventListener('click', () => {
      const sub = activeSubPanel();
      if (sub) sub.querySelectorAll('.k').forEach(x => x.classList.add('revealed'));
      refreshMemory();
    });
  }
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  // Teclado global: Escape cierra popover; teclas numéricas / H / Enter van al juego visible activo
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closePopover(true); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
    for (let i = 0; i < interactiveRegistry.length; i++) {
      if (interactiveRegistry[i].isVisible()) {
        if (interactiveRegistry[i].onKey(e)) return;
      }
    }
  });

  // Boot
  buildEstadoVisual();
  buildEstadoPyramidGame();
  buildPoderesVisual();
  buildScjmVisual();
  buildActoVisual();
  buildEstatutoView();
  initAllGames();

  function applyRoute(parsed) {
    isRestoringRoute = true;
    try {
      const segs = parsed.segments || [];
      const p = parsed.params || new URLSearchParams();
      let rawView = (segs[0] || '').toLowerCase();
      let rawSub = (segs[1] || p.get('sub') || '').toLowerCase();

      // Alias retrocompatible: #acto/estatuto -> #estatuto
      if (rawView === 'acto' && (rawSub === 'estatuto' || rawSub === 'acto-estatuto')) {
        rawView = 'estatuto';
        rawSub = '';
      }

      const validView = DEFAULT_SUB_BY_VIEW[rawView] ? rawView : 'estado';
      const subId = resolveSubForView(validView, rawSub);

      const wantMem = p.get('mem') === '1';
      if (wantMem !== memoryMode) setMemoryMode(wantMem, { sync: false });

      switchView(validView, { sync: false });
      setSubPanel(validView, subId, { sync: false });

      const ctrl = subControllers[subId];
      if (ctrl && typeof ctrl.applyParams === 'function') {
        ctrl.applyParams(p);
      }
    } finally {
      isRestoringRoute = false;
    }
    syncM1Url({ push: false });
  }

  // Deep link por hash (#estado, #poderes/niveles?modo=jugar, #scjm/ley9423, #acto/vicios, #estatuto/clasificador)
  if (window.PJMRoute) {
    const initial = window.PJMRoute.current();
    if (initial.raw) applyRoute(initial);
    else syncM1Url({ push: false });
    window.PJMRoute.onChange(parsed => applyRoute(parsed));
  }
})();
