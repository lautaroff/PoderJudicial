'use strict';

(function () {
  const PDF_M2 = 'biblioteca/2026/programa/Concurso-Ingreso-2026-SCJM-Modulo-2-El-Poder-Judicial-de-Mendoza-Material-de-Estudio.pdf';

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

  function fmtMoney(n) {
    return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  // ==================== 1. BANCO DE 22 EXPEDIENTES PRÁCTICOS (7 FAMILIAS · M2 2026 + LEY 24.522) ====================
  const FAMILIES = [
    { id: 'all', label: '📚 Todos' },
    { id: 'concursal', label: '📊 Concursal (Art. 45)' },
    { id: 'jus', label: '⚖️ JUS y Paz' },
    { id: 'apremio', label: '💰 Apremio' },
    { id: 'blsg', label: '🪪 BLSG / SINTyS' },
    { id: 'jurados', label: '🧑‍⚖️ Jurados' },
    { id: 'laboral', label: '👷 Laboral' },
    { id: 'juvenil', label: '🧒 Penal Juvenil' }
  ];

  const CASES = [
    // --- CONCURSAL (ART. 45 LCQ) ---
    {
      id: 'c01', fam: 'concursal', hard: true,
      code: 'EXP. #01 · CONCURSO PREVENTIVO · ART. 45 LCQ',
      facts: [
        ['👥 Acreedores computables', '10 (categoría única)'],
        ['💵 Capital computable', '$900.000'],
        ['✍️ Conformidades', '5 acreedores ($750.000)'],
        ['📅 Momento', 'Vence exclusividad']
      ],
      story: 'Al vencer el período de exclusividad, la empresa concursada acompaña las conformidades certificadas de 5 de sus 10 acreedores quirografarios computables, que suman $750.000 sobre $900.000.',
      q: '¿Se cumplieron las mayorías legales del art. 45 LCQ?',
      opts: [
        'NO: falla la mayoría absoluta de personas (5/10 es empate) → Salvataje art. 48 o Quiebra indirecta',
        'SÍ: supera los 2/3 del capital y llega a la mitad exacta de acreedores → Existencia de acuerdo (art. 49)',
        'NO: el art. 45 exige 2/3 de acreedores (7 personas) además de los 2/3 del capital computable',
        'SÍ: el juez puede homologar igual porque el capital adherido excede ampliamente el 75% de la categoría'
      ],
      ans: 0,
      hint: 'El art. 45 exige DOBLE mayoría simultánea: más de la mitad de personas (un empate NO alcanza) + 2/3 del capital.',
      steps: [
        { k: 'bad', t: 'Personas: 5 de 10 = 50% exacto (empate). Mayoría absoluta exige MÁS de la mitad → necesitaba al menos 6 acreedores.' },
        { k: 'ok', t: 'Capital: $750.000 de $900.000 = 83,3% → supera los 2/3 ($600.000).' },
        { k: 'note', t: 'Al faltar una de las dos mayorías, NO hay acuerdo → Salvataje (art. 48) o Quiebra indirecta (M2 págs. 60 y 111).' }
      ],
      pdfPage: 111, srcLabel: 'M2 pág. 111 · Art. 45 LCQ ↗'
    },
    {
      id: 'c02', fam: 'concursal', hard: true,
      code: 'EXP. #02 · CONCURSO PREVENTIVO · ART. 45 LCQ',
      facts: [
        ['👥 Acreedores computables', '10 (quirografarios)'],
        ['💵 Capital computable', '$900.000'],
        ['✍️ Conformidades', '6 acreedores ($600.000)'],
        ['📅 Fecha firmas', 'Posterior a última propuesta']
      ],
      story: 'Una concursada reúne 6 conformidades sobre 10 acreedores computables, que suman $600.000 sobre $900.000 de pasivo computable. Un acreedor disidente objeta que faltó llegar a 2/3 de personas.',
      q: '¿Qué debe resolver el Juez Concursal?',
      opts: [
        'Hay acuerdo válido: dicta Resolución de Existencia de Acuerdo (art. 49)',
        'Rechaza el acuerdo: faltó 1 acreedor para completar los 2/3 de personas (7 de 10)',
        'Decreta Quiebra indirecta inmediata porque el capital no supera los 2/3 (solo los iguala)',
        'Prorroga de oficio el período de exclusividad por 25 días para sumar un firmante'
      ],
      ans: 0,
      hint: '¡Trampa clásica! ¿Las personas requieren 2/3 o mayoría absoluta (más de la mitad)? Y el capital, ¿basta alcanzar 2/3 exactos?',
      steps: [
        { k: 'ok', t: 'Personas: 6 de 10 = 60% → SÍ es mayoría absoluta (más de la mitad; art. 45 NO exige 2/3 de personas).' },
        { k: 'ok', t: 'Capital: $600.000 de $900.000 = 66,67% → alcanza exactamente las 2/3 partes exigidas.' },
        { k: 'note', t: 'Ambas mayorías cumplidas y firmas posteriores a la última propuesta → Existencia de acuerdo (5 d. según gráfico M2 pág. 111; 3 d. en texto literal art. 49 LCQ) → Impugnaciones 5 d. → Homologación 10 d.' }
      ],
      pdfPage: 111, srcLabel: 'M2 pág. 111 · Art. 45 LCQ ↗'
    },
    {
      id: 'c03', fam: 'concursal', hard: true,
      code: 'EXP. #03 · CONCURSO PREVENTIVO · CÓMPUTO ART. 45',
      facts: [
        ['👥 Verificados en categoría', '5 acreedores ($600.000)'],
        ['📄 Vínculo informado', '1 es la cónyuge ($150.000)'],
        ['✍️ Firmaron', 'Cónyuge + 2 acreedores ($400.000)'],
        ['⚖️ Marco', 'Art. 45 LCQ']
      ],
      story: 'De 5 acreedores verificados que totalizan $600.000, firman conformidad 3 acreedores sumando $400.000. Uno de los 3 firmantes es la cónyuge del concursado, titular de un crédito de $150.000.',
      q: 'Aplicando las reglas de cómputo del art. 45 LCQ, ¿alcanzan las mayorías?',
      opts: [
        'NO: excluida la cónyuge quedan 4 computables ($450.000) y firman 2 ($250.000)',
        'SÍ: al estar verificado el crédito suma 3 de 5 personas y exactamente 2/3 del capital',
        'SÍ: la cónyuge se excluye del conteo de personas, pero su capital de $150.000 sí computa',
        'NO: únicamente porque faltó autorización previa del Comité de Control para sumar familiares'
      ],
      ans: 0,
      hint: 'El art. 45 excluye del cómputo (tanto en personas como en capital) al cónyuge y parientes hasta 4° consang. / 2° afin. o adoptivos.',
      steps: [
        { k: 'note', t: 'Exclusión art. 45 LCQ: se resta la cónyuge (1 persona y $150.000) tanto del total como de los firmantes.' },
        { k: 'bad', t: 'Personas computables: quedan 4 (necesitaba al menos 3) y solo firmaron 2 (50% = empate).' },
        { k: 'bad', t: 'Capital computable: quedan $450.000 (2/3 = $300.000) y solo firmaron $250.000 (55,6%). Falla en ambas.' }
      ],
      pdfPage: 111, srcLabel: 'M2 pág. 111 · Art. 45 LCQ ↗'
    },
    {
      id: 'c04', fam: 'concursal', hard: false,
      code: 'EXP. #04 · CONCURSO PREVENTIVO · ART. 45 LCQ',
      facts: [
        ['👥 Acreedores computables', '8 (categoría única)'],
        ['💵 Capital computable', '$1.200.000'],
        ['✍️ Conformidades', '6 acreedores ($750.000)'],
        ['📌 Categoría', 'Quirografarios']
      ],
      story: 'Una pyme concursada logra que firmen 6 de sus 8 acreedores computables, pero el acreedor más grande no adhiere y los 6 firmantes reúnen $750.000 sobre un capital computable de $1.200.000.',
      q: '¿Logró la doble mayoría exigida para aprobar la propuesta?',
      opts: [
        'NO: cumple personas (6/8), pero le faltan $50.000 para alcanzar 2/3 del capital',
        'SÍ: alcanzar el 75% de las personas compensa que el capital quede por debajo de 2/3',
        'SÍ: porque $750.000 supera ampliamente la mayoría absoluta del capital ($600.001)',
        'NO: la LCQ exige unanimidad de capital cuando el acreedor mayoritario no firma'
      ],
      ans: 0,
      hint: 'Calculá cuánto es exactamente 2/3 de $1.200.000 y comparalo con $750.000.',
      steps: [
        { k: 'ok', t: 'Personas: 6 de 8 = 75% → supera cómodamente la mayoría absoluta (5).' },
        { k: 'bad', t: 'Capital: 2/3 de $1.200.000 = $800.000. Reunió $750.000 (62,5%) → faltan $50.000.' },
        { k: 'note', t: 'Sin 2/3 del capital no hay acuerdo preventivo → Salvataje (art. 48) o Quiebra indirecta.' }
      ],
      pdfPage: 111, srcLabel: 'M2 pág. 111 · Art. 45 LCQ ↗'
    },
    {
      id: 'c05', fam: 'concursal', hard: true,
      code: 'EXP. #05 · CONCURSO DEL CONSUMIDOR · M2 PÁG. 113',
      facts: [
        ['👤 Deudor', 'Persona humana (consumo)'],
        ['⏱️ Conformidades', '3 de 4 ($300k / $400k) en 25 d.'],
        ['📨 Actuación', 'El 4° acreedor deduce oposición'],
        ['📄 Marco', 'CPCCyT (M2 págs. 60 y 113)']
      ],
      story: 'En un Concurso del Consumidor (sin etapa verificatoria), en el plazo de 25 días firman 3 de los 4 acreedores computables sumando $300.000 sobre $400.000 totales, pero el 4° acreedor presenta oposición.',
      q: 'Según el circuito oficial de M2 pág. 113, ¿qué trámite corresponde?',
      opts: [
        'Trámite de Oposición (art. 366: 4 bloques de 10 días) ANTES de homologar por art. 364',
        'El juez homologa directo (art. 364) y luego abre incidente de revisión por 20 días',
        'La oposición anula las mayorías y remite a Conciliación (art. 370) o Conclusión (372)',
        'Se abre etapa de verificación tempestiva de 15–20 días ante síndico para resolver el reclamo'
      ],
      ans: 0,
      hint: 'Primero verificá si 3/4 y $300k/$400k alcanzan las mayorías del art. 45; luego seguí la rama del art. 366 en M2 pág. 113.',
      steps: [
        { k: 'ok', t: 'Mayorías art. 45 cumplidas: 3/4 personas (75% > 50%) y $300k/$400k (75% ≥ 66,7%).' },
        { k: 'note', t: 'Cuando SÍ hay mayorías y alguien se opone, corre el art. 366 ANTES de homologar: Oposición (10 d.) → Vista al deudor (10 d.) → Prueba (10 d.) → Resolución (10 d.).' },
        { k: 'ok', t: 'Superada la oposición (o sin oposición) → Homologación (art. 364 CPCCyT). No existe etapa verificatoria.' }
      ],
      pdfPage: 113, srcLabel: 'PDF M2 pág. 113 ↗'
    },

    // --- JUS Y PAZ (ARTS. 5 B, 7 Y 218 CPCCyT) ---
    {
      id: 'c06', fam: 'jus', hard: true,
      code: 'EXP. #06 · COMPETENCIA POR CUANTÍA · CPCCyT',
      facts: [
        ['📋 Materia', 'Daños y perjuicios (choque)'],
        ['💵 Capital nominal', '18 JUS'],
        ['📈 Intereses y costas', '+ 7 JUS (Total: 25 JUS)'],
        ['⚖️ Marco', 'Arts. 5 B inc. d y 7 CPCCyT']
      ],
      story: 'Un conductor reclama por un choque un capital nominal equivalente a 18 JUS, más 7 JUS en concepto de intereses moratorios y accesorios, totalizando 25 JUS en su liquidación inicial.',
      q: '¿Qué tribunal es competente por razón del monto?',
      opts: [
        'Juzgado de Paz Letrado: se computa solo el capital nominal (18 JUS), sin accesorios',
        'Juzgado Civil y Comercial: la liquidación inicial (25 JUS) excede el tope de 20 JUS',
        'Juzgado de Paz por Pequeñas Causas: todo accidente sin lesiones graves sigue ese trámite',
        'Juzgado Civil y Comercial: todos los daños por siniestros viales son exclusivos del fuero Civil'
      ],
      ans: 0,
      hint: 'Art. 7 inc. II CPCCyT: ¿los intereses y accesorios se suman para pasar el corte de 20 JUS?',
      steps: [
        { k: 'ok', t: 'Art. 7 inc. II CPCCyT: la cuantía se determina por el CAPITAL NOMINAL reclamado, con EXCLUSIÓN de intereses y todo otro accesorio.' },
        { k: 'ok', t: 'Capital computable = 18 JUS (≤ 20 JUS) → Juzgado de Paz Letrado.' }
      ],
      pdfPage: 27, srcLabel: 'PDF M2 pág. 27 ↗'
    },
    {
      id: 'c07', fam: 'jus', hard: true,
      code: 'EXP. #07 · COMPETENCIA EN CONSUMO · CPCCyT',
      facts: [
        ['📋 Materia', 'Contrato de consumo'],
        ['💵 Capital nominal', '20 JUS exactos'],
        ['📈 Intereses', '0 JUS'],
        ['⚖️ Marco', 'Arts. 5 B inc. e y 7 inc. III']
      ],
      story: 'Un cliente demanda a una concesionaria por incumplimiento de contrato de consumo reclamando exactamente 20 JUS de capital nominal, sin rubros accesorios.',
      q: 'Con exactamente 20 JUS, ¿qué juzgado resulta competente?',
      opts: [
        'Juzgado de Paz Letrado (competente hasta 20 JUS inclusive)',
        'Juzgado Civil y Comercial (desde 20 JUS inclusive pasa al fuero Civil)',
        'Oficina de Pequeñas Causas (todo contrato de consumo tramita allí)',
        'Cualquiera de los dos juzgados a elección expresa del consumidor'
      ],
      ans: 0,
      hint: 'Fórmula exacta de M2 págs. 24–25: «cuando el monto del capital reclamado NO EXCEDA los 20 JUS».',
      steps: [
        { k: 'ok', t: 'M2 págs. 24–25: Paz Letrado entiende «hasta 20 JUS» (que no exceda los 20 JUS); recién si EXCEDE 20 JUS (ej. 20,1 JUS) pasa a Civil y Comercial.' },
        { k: 'note', t: 'Tampoco es Pequeñas Causas (ese corte es ≤ 3 JUS, art. 218).' }
      ],
      pdfPage: 25, srcLabel: 'PDF M2 págs. 24–25 ↗'
    },
    {
      id: 'c08', fam: 'jus', hard: false,
      code: 'EXP. #08 · ACUMULACIÓN EN LOCACIÓN · CPCCyT',
      facts: [
        ['📋 Acción principal', 'Desalojo por falta de pago'],
        ['➕ Reclamo acumulado', 'Daños al inmueble por 45 JUS'],
        ['📄 Contrato', 'Locación comercial escrita'],
        ['⚖️ Marco', 'Art. 5 B incs. a y d CPCCyT']
      ],
      story: 'Un locador demanda el desalojo de un local comercial y acumula en la misma demanda un reclamo resarcitorio de 45 JUS por destrozos ocasionados por el inquilino.',
      q: 'Al superar los daños acumulados el corte de 20 JUS, ¿dónde tramita?',
      opts: [
        'Todo en Juzgado de Paz Letrado, sin importar que los daños superen 20 JUS',
        'Todo en Juzgado Civil y Comercial, porque el monto acumulado excede 20 JUS',
        'Se escinde: el desalojo en Paz Letrado y los 45 JUS de daños en Juzgado Civil',
        'En Juzgado Civil y Comercial por tratarse de una locación comercial y no de vivienda'
      ],
      ans: 0,
      hint: 'Art. 5 B inc. d CPCCyT tiene una regla expresa cuando un reclamo resarcitorio se acumula a una acción exclusiva de Paz.',
      steps: [
        { k: 'ok', t: 'Art. 5 B inc. a: Desalojos de locación, comodato o usufructo = competencia exclusiva de Paz Letrada SIN tope.' },
        { k: 'ok', t: 'Art. 5 B inc. d: cuando un reclamo resarcitorio se acumula a acciones de competencia exclusiva de Paz, tramita ante Paz SIN importar el monto.' }
      ],
      pdfPage: 24, srcLabel: 'PDF M2 pág. 24 ↗'
    },
    {
      id: 'c09', fam: 'jus', hard: true,
      code: 'EXP. #09 · AMPLIACIÓN DE DEMANDA · CPCCyT',
      facts: [
        ['🏛️ Inicio válido', 'Paz Letrado · 14 JUS'],
        ['➕ Ampliación', '+ 10 JUS (Total: 24 JUS)'],
        ['🔗 Origen', 'Misma causa obligacional'],
        ['⚖️ Marco', 'Art. 7 inc. V CPCCyT']
      ],
      story: 'Un juicio de consumo se inicia válidamente en Juzgado de Paz por 14 JUS. Meses después el actor amplía la demanda por la misma causa obligacional sumando 10 JUS (total 24 JUS).',
      q: '¿Debe declararse incompetente el Juez de Paz y remitir la causa a Civil?',
      opts: [
        'NO: la ampliación por la misma causa no altera la competencia de Paz',
        'SÍ: al exceder los 20 JUS de capital debe remitirse al Juzgado Civil',
        'SÍ: salvo que el demandado consienta expresamente continuar ante Paz',
        'NO: pero únicamente si el incremento proviene de intereses y no de capital'
      ],
      ans: 0,
      hint: 'Regla del art. 7 inc. V CPCCyT sobre ampliación de demanda o reconvención fundada en la misma causa obligacional.',
      steps: [
        { k: 'ok', t: 'Art. 7 inc. V CPCCyT (M2 pág. 28): la ampliación de demanda o reconvención fundada en la misma causa obligacional NO altera la competencia aunque sumada exceda el límite de 20 JUS.' },
        { k: 'note', t: 'Diferente es la acumulación objetiva inicial (art. 7 inc. IV), donde sí se toma el monto total de las acciones acumuladas al demandar.' }
      ],
      pdfPage: 28, srcLabel: 'PDF M2 pág. 28 ↗'
    },

    // --- APREMIO (ARTS. 248, 250, 258 CPCCyT) ---
    {
      id: 'c10', fam: 'apremio', hard: true,
      code: 'EXP. #10 · HONORARIOS EN APREMIO · ART. 248 CPCCyT',
      facts: [
        ['💵 Crédito cobrado', '$1.500.000 (Apremio)'],
        ['💼 Reclamo recaudador', '$375.000 (25%) al Municipio'],
        ['🏛️ Ente ejecutante', 'Municipalidad'],
        ['⚖️ Marco', 'Art. 248 inc. IV CPCCyT']
      ],
      story: 'Un recaudador fiscal cobra $1.500.000 en un apremio municipal y le reclama a la Municipalidad que lo designó $375.000 (25%) en concepto de honorarios profesionales.',
      q: '¿Corresponde hacer lugar a ese reclamo de honorarios?',
      opts: [
        'NO: nunca cobra al ente que lo nombró y el tope al ejecutado es 20% ($300.000)',
        'Parcialmente: el Municipio debe abonarle, pero reducido al tope legal del 20% ($300.000)',
        'SÍ: el tope del 20% solo rige frente al ejecutado, pero puede pactar 25% con el Municipio',
        'NO: únicamente porque los recaudadores perciben sueldo estatal y nunca cobran honorarios'
      ],
      ans: 0,
      hint: 'Dos reglas del art. 248 inc. IV: ¿a quién puede cobrarle un recaudador y cuál es el porcentaje máximo?',
      steps: [
        { k: 'bad', t: 'Prohibición absoluta (art. 248 IV): recaudadores y oficiales ad-hoc NO tienen derecho a cobrar honorarios al ente que los nombró EN NINGÚN CASO.' },
        { k: 'bad', t: 'Tope 20%: solo perciben del ejecutado vencido en costas y jamás puede superar el 20% del crédito cobrado ($300.000 sobre $1.500.000).' }
      ],
      pdfPage: 44, srcLabel: 'PDF M2 págs. 43–44 y 48 ↗'
    },
    {
      id: 'c11', fam: 'apremio', hard: true,
      code: 'EXP. #11 · CAUTELAR PREVIA · ART. 250 INC. II CPCCyT',
      facts: [
        ['🔒 Traba embargo', '1° de marzo (antes del apremio)'],
        ['📨 Recurso adm.', 'En trámite (firme el 1° de noviembre)'],
        ['📅 Pedido caducidad', '1° de octubre (7 meses tras traba)'],
        ['⚖️ Marco', 'Art. 250 inc. II CPCCyT']
      ],
      story: 'El fisco traba un embargo preventivo el 1° de marzo. El contribuyente planteó recursos administrativos aún en trámite (recién quedarán firmes el 1° de noviembre). En octubre, pasados 7 meses desde la traba, pide declarar la caducidad automática del embargo.',
      q: '¿Corresponde declarar caduco el embargo preventivo?',
      opts: [
        'NO: el plazo se extiende hasta 6 meses después de firme la vía administrativa',
        'SÍ: caduca automáticamente a los 6 meses corridos desde la traba, sin excepciones',
        'NO: porque la caducidad de medidas cautelares previas en Apremio es de 1 año',
        'SÍ: salvo que el ente recaudador haya prestado contracautela del art. 112 CPCCyT'
      ],
      ans: 0,
      hint: 'Regla general = 6 meses desde la traba; ¿qué pasa si el afectado planteó recursos en sede administrativa?',
      steps: [
        { k: 'note', t: 'Regla general (art. 250 inc. II): caduca automáticamente a los 6 meses desde la traba si no se inicia apremio.' },
        { k: 'ok', t: 'EXCEPCIÓN EXPRESA (M2 pág. 45): si el afectado planteó recursos en sede administrativa, se extiende hasta 6 meses posteriores a que quede firme la resolución que agote esa vía (1° de mayo siguiente).' }
      ],
      pdfPage: 45, srcLabel: 'PDF M2 pág. 45 ↗'
    },
    {
      id: 'c12', fam: 'apremio', hard: false,
      code: 'EXP. #12 · EMERGENCIA PROVINCIAL · ART. 258 INC. VI',
      facts: [
        ['🌋 Emergencia', 'Declarada hace 8 meses (aluvión)'],
        ['📄 Documentación', 'Certif. damnificado + propiedad'],
        ['📨 Petición', 'Levantar embargo + suspender juicio'],
        ['⚖️ Marco', 'Art. 258 inc. VI CPCCyT']
      ],
      story: 'A los 8 meses de declarada la emergencia provincial por aluvión, un ejecutado en apremio acompaña certificado administrativo de damnificado y escritura de propiedad pidiendo levantar el embargo y suspender el trámite del juicio.',
      q: '¿Qué debe disponer el Juez Tributario?',
      opts: [
        'Levanta el embargo (dentro del año), pero NO suspende el trámite del juicio',
        'Levanta el embargo y suspende la tramitación del juicio hasta completar 1 año',
        'Rechaza ambos pedidos porque el beneficio de emergencia rige solo por 6 meses',
        'Mantiene el embargo vigente salvo que sustituya el bien por dinero en efectivo'
      ],
      ans: 0,
      hint: 'Art. 258 inc. VI combina un plazo máximo (1 año) con una aclaración tajante sobre la marcha del expediente.',
      steps: [
        { k: 'ok', t: 'Plazo y requisitos: 8 meses ≤ 1 año desde la declaración administrativa + certificado de damnificado + prueba de propiedad → procede levantar embargo / inembargabilidad.' },
        { k: 'bad', t: 'Trampa clásica (M2 pág. 51): «no suspenderá la tramitación del proceso».' }
      ],
      pdfPage: 51, srcLabel: 'PDF M2 pág. 51 ↗'
    },
    {
      id: 'c13', fam: 'apremio', hard: true,
      code: 'EXP. #13 · EXCEPCIONES EN APREMIO · ART. 250 CPCCyT',
      facts: [
        ['⏱️ Presentación', 'Día 4 tras sentencia monitoria'],
        ['⚖️ Defensas', 'Inconstitucionalidad + testigos de pago'],
        ['📄 Recibos', 'Sin recibos oficiales ni res. firme'],
        ['⚖️ Marco', 'Art. 250 incs. VI, VII y VIII']
      ],
      story: 'Dentro de los 5 días, un ejecutado en apremio plantea la inconstitucionalidad del impuesto y ofrece prueba testimonial para acreditar que pagó la deuda, sin acompañar recibos oficiales ni resolución firme.',
      q: '¿Cómo debe proceder el Juez según el art. 250 inc. VIII?',
      opts: [
        'Rechaza sin más trámite ambas defensas y queda ejecutoriada la sentencia monitoria',
        'Corre traslado por 5 días al fisco y abre prueba por 30 días para oír a los testigos',
        'Rechaza la inconstitucionalidad, pero admite la prueba testimonial sobre el pago',
        'Suspende la ejecución y remite el planteo constitucional en consulta a la SCJM'
      ],
      ans: 0,
      hint: 'Verificá si esas defensas y ese medio de prueba están admitidos por el art. 250 incs. VI–VIII.',
      steps: [
        { k: 'bad', t: 'Art. 250 inc. VI: está PROHIBIDO cuestionar la inconstitucionalidad u origen del tributo en el juicio de apremio.' },
        { k: 'bad', t: 'Art. 250 inc. VII: el pago solo se acredita con recibos oficiales o constancias/resolución firme anterior (NO con testigos).' },
        { k: 'note', t: 'Art. 250 inc. VIII: oponer otras defensas o probarlas de modo no autorizado → rechazo sin más trámite y queda ejecutoriada la sentencia monitoria.' }
      ],
      pdfPage: 47, srcLabel: 'PDF M2 págs. 46–47 ↗'
    },

    // --- BLSG / SINTyS (AC. 32.299 · M2 PÁG. 20) ---
    {
      id: 'c14', fam: 'blsg', hard: true,
      code: 'EXP. #14 · CONSULTA BLSG / SINTyS · ACORDADA 32.299',
      facts: [
        ['💵 Ingresos', '8 SMVM exactos'],
        ['🏠 Inmuebles', '1 vivienda'],
        ['🚗 Automotores', '2 de 2024 + 1 de 2016 (10 años)'],
        ['⛵ Otros', '0 aeronaves · 0 embarcaciones']
      ],
      story: 'Desde la red interna del PJM se consulta el SINTyS para un pedido de Beneficio de Litigar sin Gastos (art. 96 Ley 9001): el solicitante gana 8 SMVM exactos, tiene 1 inmueble y 3 automotores (dos modelo 2024 y uno modelo 2016 de 10 años de antigüedad).',
      q: '¿Activa alguno de los 5 parámetros negativos del SINTyS (M2 pág. 20)?',
      opts: [
        'NO activa ninguno: 8 SMVM no supera 8 y solo hay 2 autos con menos de 7 años',
        'SÍ: posee 3 automotores registrados, lo cual ya alcanza el corte del 3° filtro',
        'SÍ: porque el parámetro de ingresos se dispara desde los 8 SMVM inclusive',
        'SÍ: porque ser titular registral de 1 inmueble excluye el beneficio automático'
      ],
      ans: 0,
      hint: 'Verbos exactos de los 5 filtros en M2 pág. 20: «supera 8», «2 o más inmuebles», «3 o más automotores con MENOS de 7 años».',
      steps: [
        { k: 'ok', t: 'Filtro 1 (> 8 SMVM): 8 exactos NO supera 8.' },
        { k: 'ok', t: 'Filtro 2 (≥ 2 inmuebles): tiene 1 inmueble → pasa.' },
        { k: 'ok', t: 'Filtro 3 (≥ 3 autos con < 7 años): el modelo 2016 tiene 10 años → solo tiene 2 autos menores a 7 años → pasa.' },
        { k: 'ok', t: 'Filtros 4 y 5 (aeronaves / embarcaciones): 0 y 0 → pasa limpio los 5 filtros.' }
      ],
      pdfPage: 20, srcLabel: 'PDF M2 pág. 20 (Ac. 32.299) ↗'
    },
    {
      id: 'c15', fam: 'blsg', hard: false,
      code: 'EXP. #15 · CONSULTA BLSG / SINTyS · ACORDADA 32.299',
      facts: [
        ['💵 Ingresos', '3 SMVM'],
        ['🏠 Inmuebles', '0 (alquila)'],
        ['🚗 Automotores', '1 auto de 2019'],
        ['⛵ Otros bienes', '1 lancha registrada']
      ],
      story: 'Un litigante de bajos ingresos (3 SMVM, sin inmuebles, 1 solo auto) tramita el BLSG, pero la consulta al SINTyS detecta la titularidad de 1 embarcación registrada a su nombre.',
      q: '¿Qué informa el reporte automatizado de BLSG / SINTyS?',
      opts: [
        'Activa alerta en el 5° parámetro (posee embarcaciones), pese a sus bajos ingresos',
        'No activa ninguna alerta porque el promedio global de los 5 filtros queda debajo del tope',
        'Solo activa alerta si posee 2 o más embarcaciones con menos de 7 años de antigüedad',
        'No lo informa: el SINTyS solo cruza ingresos, inmuebles y parque automotor'
      ],
      ans: 0,
      hint: 'Los 5 parámetros del SINTyS (M2 pág. 20) se evalúan individualmente; revisá los parámetros 4 y 5.',
      steps: [
        { k: 'bad', t: 'Parámetros 4 y 5 (M2 pág. 20): «Posee aeronaves» y «Posee embarcaciones» — basta 1 sola, sin importar antigüedad ni ingresos.' },
        { k: 'note', t: 'El reporte se obtiene en blsg.pjm.gob.ar (solo Red interna PJM, Ac. 32.299); si da alerta, el art. 96 inc. A II y B CPCCyT permite tramitar incidente judicial probando vulnerabilidad.' }
      ],
      pdfPage: 20, srcLabel: 'PDF M2 págs. 18–20 ↗'
    },

    // --- JUICIO POR JURADOS (LEY 9106 · M2 PÁGS. 95–99) ---
    {
      id: 'c16', fam: 'jurados', hard: true,
      code: 'EXP. #16 · VEREDICTO EN JURADOS · LEY 9106',
      facts: [
        ['⚖️ Delito', 'Homicidio simple consumado (art. 79)'],
        ['🔄 Instancia', '2.º juicio (el 1.º se estancó)'],
        ['🗳️ Votación', '11 Culpable · 1 No Culpable'],
        ['⚖️ Marco', 'Ley 9106 (M2 pág. 99)']
      ],
      story: 'Tras un 1.º juicio por jurados estancado, la fiscalía insistió y se realizó un nuevo juicio ante otro jurado. Tras deliberar, los 12 titulares quedan 11 por culpable y 1 por no culpable, sin lograr alcanzar la unanimidad.',
      q: '¿Qué consecuencia jurídica dispone la Ley 9106?',
      opts: [
        'Absolución definitiva: el 2.º jurado estancado produce la absolución',
        'Condena válida: en un 2.º juicio bastan 10 de 12 votos (mayoría agravada)',
        'Disolución del jurado y derecho fiscal a pedir un 3.º y último juicio',
        'Desempate técnico del juez director para dictar sentencia condenatoria'
      ],
      ans: 0,
      hint: 'En Mendoza (Ley 9106) el veredicto exige UNANIMIDAD de los 12 titulares; ¿qué ocurre ante un 2.º estancamiento?',
      steps: [
        { k: 'bad', t: '11 a 1 NO es veredicto válido: en Mendoza se exige UNANIMIDAD (12 de 12, más allá de toda duda razonable).' },
        { k: 'ok', t: 'Regla del estancamiento (M2 pág. 99): 1.º estancamiento → nuevo juicio si la acusación insiste; 2.º jurado estancado → ABSOLUCIÓN.' }
      ],
      pdfPage: 99, srcLabel: 'PDF M2 pág. 99 ↗'
    },
    {
      id: 'c17', fam: 'jurados', hard: true,
      code: 'EXP. #17 · COMPETENCIA PENAL · LEY 9106',
      facts: [
        ['⚖️ Imputación', 'Homicidio agravado (art. 80)'],
        ['📋 Grado de ejecución', 'Tentativa (víctima sobrevivió)'],
        ['📍 Lugar', 'Ciudad de Mendoza (1ª Circ.)'],
        ['⚖️ Marco', 'Ley 9106 (M2 págs. 95–96)']
      ],
      story: 'Se eleva a juicio oral una causa por homicidio agravado (art. 80 CP) en grado de tentativa porque la víctima sobrevivió. La querella solicita la conformación de un Jurado Popular.',
      q: '¿Qué tribunal debe juzgar esta causa en debate oral?',
      opts: [
        'Tribunal Penal Colegiado (TPC): la Ley 9106 solo abarca delitos consumados',
        'Juicio por Jurados: el art. 80 va siempre a jurados, consumado o tentado',
        'Juzgado Penal Colegiado (JPC): al ser tentativa baja a juez de garantías',
        'Juicio por Jurados con 8 titulares: la tentativa reduce el número del panel'
      ],
      ans: 0,
      hint: 'M2 págs. 95–96 antepone una palabra clave decisiva a la lista de los 6 delitos de la Ley 9106.',
      steps: [
        { k: 'bad', t: 'Ley 9106 (M2 págs. 95–96): solo van a Juicio por Jurados los 6 delitos CONSUMADOS (arts. 79, 79+41 bis, 80, 124, 165 y 166 inc. 1) y sus conexos.' },
        { k: 'ok', t: 'Al ser TENTATIVA (no consumado) → juicio oral técnico ante Tribunal Penal Colegiado (TPC).' }
      ],
      pdfPage: 95, srcLabel: 'PDF M2 págs. 95–96 ↗'
    },
    {
      id: 'c18', fam: 'jurados', hard: false,
      code: 'EXP. #18 · DETERMINACIÓN DE PENA · LEY 9106',
      facts: [
        ['🗳️ Veredicto', 'Culpable por unanimidad (12/12)'],
        ['⚖️ Delito', 'Homicidio simple consumado (art. 79)'],
        ['📏 Escala penal', 'Divisible (no prevé perpetua)'],
        ['⚖️ Marco', 'Ley 9106 (M2 pág. 99)']
      ],
      story: 'Los 12 jurados declaran culpable por unanimidad al imputado por homicidio simple consumado (delito que no tiene pena fija de prisión perpetua). Ahora corresponde determinar la cantidad de años de prisión.',
      q: '¿Cómo se define la pena concreta según M2 pág. 99?',
      opts: [
        'En Audiencia de Cesura SIN jurado, donde el juez técnico debate y fija la pena',
        'Los mismos 12 jurados vuelven a deliberar para votar por unanimidad los años',
        'Se incorporan los 4 jurados suplentes para consensuar la pena junto al juez',
        'El juez aplica automáticamente el mínimo de la escala sin audiencia posterior'
      ],
      ans: 0,
      hint: 'División de roles en Ley 9106: el jurado decide culpabilidad; ¿quién interviene en la Audiencia de Cesura?',
      steps: [
        { k: 'ok', t: 'M2 pág. 99: si el delito por el que se condena NO prevé prisión perpetua, se celebra Audiencia de Cesura SIN jurado para debatir y determinar la pena.' },
        { k: 'note', t: 'Además, durante todo el debate ni el juez ni el jurado pueden hacer preguntas a testigos (el juez solo resuelve objeciones).' }
      ],
      pdfPage: 99, srcLabel: 'PDF M2 págs. 98–99 ↗'
    },

    // --- LABORAL (LEYES 8990, 9017 Y 26.844) ---
    {
      id: 'c19', fam: 'laboral', hard: true,
      code: 'EXP. #19 · ACCIDENTE LABORAL · M2 PÁG. 76',
      facts: [
        ['👷 Trabajador', 'No registrado (en negro)'],
        ['🏥 Hecho', 'Accidente de trabajo (fractura)'],
        ['🛡️ Cobertura', 'Empleador sin ART contratada'],
        ['⚖️ Marco', 'Ley 9017 (M2 pág. 76)']
      ],
      story: 'Un trabajador no registrado sufre un accidente laboral y su empleador carece de ART. El abogado duda si debe transitar primero la instancia obligatoria ante la Comisión Médica N° 4 de la SRT.',
      q: '¿Qué camino corresponde según M2 pág. 76?',
      opts: [
        'Dirige el reclamo directamente contra su empleador ante Cámara Laboral, sin pasar por SRT',
        'Debe transitar obligatoriamente la Comisión Médica SRT N° 4 antes de accionar en Cámara',
        'Debe agotar la Subsecretaría de Trabajo para que dicte resolución previa apelable',
        'Debe demandar ante Juzgado de Paz Letrado si la indemnización no excede 20 JUS'
      ],
      ans: 0,
      hint: 'M2 pág. 76 distingue expresamente qué hacer cuando el empleador no tiene ART o la relación no está registrada.',
      steps: [
        { k: 'ok', t: 'M2 pág. 76: ante accidentes/enfermedades con ART rige la instancia previa obligatoria ante Comisiones Médicas SRT (CM N° 4 Mza / N° 27 SR); si no tiene ART o la relación no está registrada, debe dirigir el reclamo directamente contra su empleador.' },
        { k: 'note', t: 'Recordá además: Laboral nunca va a Juzgado de Paz (entienden las 12 Cámaras del Trabajo en instancia única).' }
      ],
      pdfPage: 76, srcLabel: 'PDF M2 pág. 76 ↗'
    },
    {
      id: 'c20', fam: 'laboral', hard: false,
      code: 'EXP. #20 · CASAS PARTICULARES · LEY 26.844',
      facts: [
        ['🏠 Régimen', 'Casas particulares (Ley 26.844)'],
        ['📄 Paso 1', 'OCL → cierra sin acuerdo'],
        ['⚖️ Competencia', 'Siguiente instancia tras OCL'],
        ['📄 Fuente', 'M2 pág. 77']
      ],
      story: 'Una empleada de casas particulares reclama diferencias salariales. Pasó por la Oficina de Conciliación Laboral (OCL) sin lograr acuerdo y su abogado quiere iniciar demanda directa en la Cámara del Trabajo.',
      q: '¿Qué organismo debe dictar la resolución definitiva antes de la Cámara Laboral?',
      opts: [
        'Subsecretaría de Trabajo (la Cámara Laboral solo interviene en apelación)',
        'Cámara del Trabajo en instancia única tras sorteo obligatorio por MECLA',
        'Suprema Corte de Justicia en instancia originaria por régimen especial',
        'Comisión Médica N° 4 de la SRT como instancia administrativa previa'
      ],
      ans: 0,
      hint: 'Es una de las 2 grandes excepciones al circuito laboral común (junto con Empleo Público → SCJM).',
      steps: [
        { k: 'ok', t: 'Servicio Doméstico (Ley 26.844 · M2 pág. 77): OCL → Subsecretaría de Trabajo dicta la resolución definitiva → Cámaras Laborales SOLO en grado de apelación.' },
        { k: 'note', t: 'Contraste: Empleo Público provincial va directo a la SCJM (no hay fuero contencioso administrativo).' }
      ],
      pdfPage: 77, srcLabel: 'PDF M2 pág. 77 ↗'
    },

    // --- PENAL JUVENIL (LEYES 27.801 Y 9735 · M2 PÁGS. 102–105) ---
    {
      id: 'c21', fam: 'juvenil', hard: true,
      code: 'EXP. #21 · RÉGIMEN PENAL JUVENIL · REFORMA 2026',
      facts: [
        ['🎂 Edad', '14 años y 2 meses'],
        ['⚖️ Hecho', 'Hurto simple en grado de tentativa'],
        ['📜 Normativa', 'Ley 27.801 + Ley 9735 (2026)'],
        ['📄 Fuente', 'M2 págs. 102–103']
      ],
      story: 'Un adolescente de 14 años y 2 meses es aprehendido intentando hurtar un teléfono en un comercio (delito leve en grado de tentativa). La defensa plantea que es inimputable por su edad y por la levedad del hecho tentado.',
      q: 'Bajo el régimen penal juvenil 2026 (M2 págs. 102–103), ¿es punible?',
      opts: [
        'SÍ: rige desde los 14 años (hasta 0 hs de los 18) por todos los delitos, leves o tentados',
        'NO: entre 14 y 15 años solo son punibles los delitos graves con pena mayor a 3 años',
        'NO: la tentativa queda excluida del régimen penal juvenil para menores de 16 años',
        'SÍ: pero únicamente si actuó en participación conjunta con al menos un adulto'
      ],
      ans: 0,
      hint: 'M2 págs. 102–103 remarca expresamente el piso de edad (14 años) y el alcance sobre delitos leves y tentativa.',
      steps: [
        { k: 'ok', t: 'Edad (M2 pág. 102): punibles desde los 14 años hasta las 0 horas del día en que cumplen 18 años.' },
        { k: 'ok', t: 'Alcance (M2 págs. 102–103): por TODOS los delitos, incluso los más leves y en modalidad tentada.' },
        { k: 'note', t: 'Interviene Fiscalía Penal de Menores (adultos solo si hay participación conjunta con mayores) y el LeD Penal Juvenil es siempre privado.' }
      ],
      pdfPage: 102, srcLabel: 'PDF M2 págs. 102–103 ↗'
    },
    {
      id: 'c22', fam: 'juvenil', hard: true,
      code: 'EXP. #22 · DETENCIÓN E INTERNACIÓN · M2 PÁGS. 104–105',
      facts: [
        ['📍 Lugar', 'Tunuyán (4ª Circunscripción)'],
        ['⏱️ Etapa 1', 'Detención provisoria tras aprehensión'],
        ['🏛️ Etapa 2', 'Privación de libertad institucionalizada'],
        ['⚖️ Dependencia', 'Seguridad vs. Educación/Infancias']
      ],
      story: 'Aprehenden a un adolescente de 16 años en Tunuyán (4ª Circ.). Primero requiere detención provisoria y luego el juez penal juvenil dispone su internación institucionalizada.',
      q: '¿Dónde cumple cada etapa y de qué Ministerio depende la internación?',
      opts: [
        'Comisaría de adultos separado (sin UPANA en 4ª) → Ex COSE (Min. de Educación/Infancias)',
        'UPANA Tunuyán (Min. de Educación/Infancias) → Ex COSE (Min. de Seguridad y Justicia)',
        'Ambas etapas en sede UPANA de 4ª Circ. bajo órbita del Ministerio de Seguridad y Justicia',
        'Comisaría de adultos separado → Penal de adultos en pabellón juvenil (Min. de Seguridad)'
      ],
      ans: 0,
      hint: 'Recordá en qué 4 sedes existe UPANA (Godoy Cruz, San Rafael, Alvear, Junín) y de qué Ministerio depende el Ex COSE.',
      steps: [
        { k: 'note', t: 'UPANA (Min. de Seguridad y Justicia) solo tiene sedes en Godoy Cruz (ex DINAF), San Rafael, Alvear y Junín — NO hay en 4ª Circ., donde permanecen en comisarías de adultos inevitablemente separados.' },
        { k: 'ok', t: 'Ex COSE (Dir. de Internación) y Dir. de Medidas Alternativas dependen de la Dir. Gral. de Responsabilidad Penal Juvenil → Subsecretaría de Infancias (Ministerio de Educación, Cultura, Infancias y DGE).' }
      ],
      pdfPage: 104, srcLabel: 'PDF M2 págs. 104–105 ↗'
    }
  ];

  // ==================== 2. MOTOR DE EXPEDIENTES PRÁCTICOS ====================
  function buildCasesPlayer() {
    const host = document.getElementById('sub-casos-play');
    if (!host) return;

    let famFilter = 'all';
    let onlyHard = false;
    let queue = [];
    let pos = 0;
    let ok = 0;
    let missed = [];
    let answered = false;
    let lastPick = -1;
    let showHint = false;

    function filteredSource() {
      return CASES.filter(c => (famFilter === 'all' || c.fam === famFilter) && (!onlyHard || c.hard));
    }

    function prepareQueue(list) {
      return shuffle(list).map(c => {
        const indexed = c.opts.map((t, idx) => ({ t, isOk: idx === c.ans }));
        const mixed = shuffle(indexed);
        return {
          ...c,
          mixedOpts: mixed.map(x => x.t),
          mixedAns: mixed.findIndex(x => x.isOk)
        };
      });
    }

    function startRound(customList) {
      const src = Array.isArray(customList) && customList.length > 0 ? customList : filteredSource();
      queue = prepareQueue(src);
      pos = 0;
      ok = 0;
      missed = [];
      answered = false;
      lastPick = -1;
      showHint = false;
      render();
    }

    function pick(idx) {
      if (answered || pos >= queue.length) return;
      const cur = queue[pos];
      if (idx < 0 || idx >= cur.mixedOpts.length) return;
      answered = true;
      lastPick = idx;
      if (idx === cur.mixedAns) ok++;
      else missed.push(cur);
      render();
    }

    function next() {
      if (!answered) return;
      pos++;
      answered = false;
      lastPick = -1;
      showHint = false;
      render();
    }

    function render() {
      const hardTotal = CASES.filter(c => (famFilter === 'all' || c.fam === famFilter) && c.hard).length;
      let html = '<div class="game-toolbar">';
      html += '  <div class="pills-row">';
      FAMILIES.forEach(f => {
        const cnt = f.id === 'all' ? CASES.length : CASES.filter(c => c.fam === f.id).length;
        html += '<button type="button" class="pill' + (famFilter === f.id ? ' active' : '') + '" data-cfam="' + f.id + '" aria-pressed="' + (famFilter === f.id) + '">' + esc(f.label) + ' (' + cnt + ')</button>';
      });
      html += '  </div>';
      html += '  <div class="pills-row">';
      html += '    <button type="button" class="pill pill-fire' + (onlyHard ? ' active' : '') + '" data-chard aria-pressed="' + onlyHard + '">🔥 Solo Difíciles (' + hardTotal + ')</button>';
      html += '    <button type="button" class="tool-btn" data-crestart>🔄 Mezclar</button>';
      html += '  </div>';
      html += '</div>';

      if (queue.length === 0) {
        html += '<div class="dossier-card"><div class="dossier-body" style="text-align:center;"><p>No hay expedientes en este filtro. Desactivá «Solo Difíciles» o elegí otra familia.</p></div></div>';
      } else if (pos >= queue.length) {
        const pct = Math.round((ok / queue.length) * 100);
        html += '<div class="dossier-card"><div class="dossier-head"><span class="dossier-code">BALANCE DE MESA DE ENTRADAS</span><span class="diff-pill">' + ok + ' / ' + queue.length + ' (' + pct + '%)</span></div>';
        html += '<div class="dossier-body" style="text-align:center;">';
        html += '<h3 style="margin:0 0 8px;">🏆 Ronda de expedientes completada</h3>';
        html += '<p style="font-size:15.5px;font-weight:800;margin:0 0 14px;">Resueltos bien: ' + ok + ' de ' + queue.length + ' (' + pct + '%)</p>';
        if (missed.length > 0) {
          html += '<div class="win-review" style="text-align:left;margin-bottom:14px;"><strong>Los ' + missed.length + ' expedientes donde caíste:</strong><br>' + missed.map(m => '• <strong>' + esc(m.code) + ':</strong> ' + esc(m.mixedOpts[m.mixedAns])).join('<br>') + '</div>';
        } else {
          html += '<div class="win-review" style="margin-bottom:14px;">¡100% impecable! Ni una sola trampa te frenó.</div>';
        }
        html += '<div class="win-btns">';
        if (missed.length > 0) html += '<button type="button" class="tool-btn primary" data-cretry>🎯 Rejugar solo los ' + missed.length + ' que fallé</button>';
        html += '<button type="button" class="tool-btn' + (missed.length === 0 ? ' primary' : '') + '" data-crestart>🔄 Nueva ronda mezclada</button>';
        html += '</div></div></div>';
      } else {
        const cur = queue[pos];
        html += '<article class="dossier-card">';
        html += '  <header class="dossier-head">';
        html += '    <span class="dossier-code">' + esc(cur.code) + '</span>';
        html += '    <div class="dossier-badges">';
        html += '      <span class="diff-pill' + (cur.hard ? ' is-hard' : '') + '">' + (cur.hard ? '🔥 Trampa fina' : '🎯 Caso práctico') + '</span>';
        html += '      <span class="diff-pill">Caso ' + (pos + 1) + ' / ' + queue.length + ' · Aciertos: ' + ok + '</span>';
        html += '    </div>';
        html += '  </header>';
        html += '  <div class="dossier-body">';
        html += '    <div class="fact-grid">';
        cur.facts.forEach(f => {
          html += '      <div class="fact-tile"><div class="fact-lbl">' + esc(f[0]) + '</div><div class="fact-val">' + esc(f[1]) + '</div></div>';
        });
        html += '    </div>';
        html += '    <p class="dossier-story">' + esc(cur.story) + '</p>';
        html += '    <p class="dossier-q">' + esc(cur.q) + '</p>';
        html += '    <div class="case-opts">';
        cur.mixedOpts.forEach((opt, i) => {
          let cls = 'case-opt';
          if (answered) {
            if (i === cur.mixedAns) cls += ' opt-ok';
            else if (i === lastPick) cls += ' opt-err';
          }
          html += '      <button type="button" class="' + cls + '" data-copt="' + i + '"' + (answered ? ' disabled' : '') + '><kbd class="kbd-num">' + (i + 1) + '</kbd><span>' + esc(opt) + '</span></button>';
        });
        html += '    </div>';

        if (!answered) {
          html += '    <div style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">';
          html += '      <span style="font-size:12px;color:var(--muted);">Atajos: teclas <b>1–' + cur.mixedOpts.length + '</b> para decidir · <b>H</b> = pista lógica</span>';
          html += '      <button type="button" class="tool-btn" data-chint>💡 Ver pista lógica (H)</button>';
          html += '    </div>';
          if (showHint) {
            html += '    <div class="game-feedback state-warn" style="margin-top:10px;">💡 Pista lógica: ' + esc(cur.hint) + '</div>';
          }
        } else {
          const isOk = lastPick === cur.mixedAns;
          html += '    <div class="calc-box ' + (isOk ? 'state-ok' : 'state-err') + '" role="status" aria-live="polite">';
          html += '      <div class="calc-title">' + (isOk ? '✅ ¡Resolución correcta! Verificación paso a paso:' : '❌ Cuidado con la trampa — Verificación paso a paso:') + '</div>';
          html += '      <ul class="calc-steps">';
          cur.steps.forEach(st => {
            const ic = st.k === 'ok' ? '✓ ' : st.k === 'bad' ? '✗ ' : '⚡ ';
            const cls = st.k === 'ok' ? 'step-ok' : st.k === 'bad' ? 'step-bad' : 'step-note';
            html += '        <li class="' + cls + '">' + ic + esc(st.t) + '</li>';
          });
          html += '      </ul>';
          html += '      <div class="calc-foot">';
          html += '        <a class="source-link" href="' + PDF_M2 + '#page=' + cur.pdfPage + '" target="_blank" rel="noopener">' + esc(cur.srcLabel) + '</a>';
          html += '        <button type="button" class="tool-btn primary" data-cnext>' + (pos + 1 < queue.length ? 'Siguiente expediente (Enter) →' : 'Ver balance final (Enter)') + '</button>';
          html += '      </div>';
          html += '    </div>';
        }
        html += '  </div>';
        html += '</article>';
      }

      host.innerHTML = html;

      host.querySelectorAll('[data-cfam]').forEach(b => b.addEventListener('click', () => {
        famFilter = b.dataset.cfam;
        startRound();
        if (window.M2Labs && window.M2Labs.syncUrl) window.M2Labs.syncUrl({ push: false });
      }));
      const ch = host.querySelector('[data-chard]');
      if (ch) ch.addEventListener('click', () => {
        onlyHard = !onlyHard;
        startRound();
        if (window.M2Labs && window.M2Labs.syncUrl) window.M2Labs.syncUrl({ push: false });
      });
      host.querySelectorAll('[data-crestart]').forEach(b => b.addEventListener('click', () => startRound()));
      const cr = host.querySelector('[data-cretry]');
      if (cr) cr.addEventListener('click', () => startRound(missed.slice()));
      host.querySelectorAll('[data-copt]').forEach(b => b.addEventListener('click', () => pick(parseInt(b.dataset.copt, 10))));
      const chint = host.querySelector('[data-chint]');
      if (chint) chint.addEventListener('click', () => { showHint = true; render(); });
      const cnext = host.querySelector('[data-cnext]');
      if (cnext) cnext.addEventListener('click', next);
    }

    if (window.M2Labs && window.M2Labs.registerInteractive) {
      window.M2Labs.registerInteractive({
        isVisible: () => host.offsetParent !== null && pos < queue.length,
        onKey: (e) => {
          if (!answered) {
            if (e.key === 'h' || e.key === 'H') { e.preventDefault(); showHint = true; render(); return true; }
            const idx = parseInt(e.key, 10) - 1;
            if (!Number.isNaN(idx) && idx >= 0 && idx < queue[pos].mixedOpts.length) {
              e.preventDefault();
              pick(idx);
              return true;
            }
          } else if (e.key === 'Enter') {
            if (e.target && e.target.closest('button, a, summary, [role="button"], [role="tab"]')) return false;
            e.preventDefault();
            next();
            return true;
          }
          return false;
        }
      });
    }

    startRound();

    if (window.M2Labs && window.M2Labs.registerSubController) {
      window.M2Labs.registerSubController('casos-play', {
        getParams() {
          return {
            fam: famFilter !== 'all' ? famFilter : null,
            dificil: onlyHard ? '1' : null
          };
        },
        applyParams(p) {
          const wantFam = p.get('fam');
          const nextFam = FAMILIES.some(f => f.id === wantFam) ? wantFam : 'all';
          const nextHard = p.get('dificil') === '1';
          if (nextFam !== famFilter || nextHard !== onlyHard) {
            famFilter = nextFam;
            onlyHard = nextHard;
            startRound();
          }
        }
      });
    }
  }

  // ==================== 3. SIMULADORES EN VIVO (ART. 45 LCQ · CORTE JUS · BLSG/SINTyS) ====================
  function buildLiveSimulators() {
    const host = document.getElementById('sub-casos-sim');
    if (!host) return;

    host.innerHTML = [
      '<div class="mnemo-strip"><strong>Laboratorio de Cuentas en Vivo:</strong> Mové los controles para probar casos límite (empates exactos, exclusión de cónyuge, intereses en JUS y autos de 6 vs. 7 años en BLSG) y ver cómo cambia la resolución judicial al instante.</div>',
      '<div class="sim-grid">',

      // 1. SIMULADOR ART. 45 LCQ (ancho completo)
      '  <section class="sim-card sim-wide">',
      '    <div class="card-head"><h3>1. Doble Mayoría Asimétrica · Art. 45 LCQ (Concurso Preventivo y Consumidor)</h3><span class="badge-chip red">Personas: &gt; 50% · Capital: ≥ 2/3</span></div>',
      '    <div class="pills-row" style="margin-top:8px;">',
      '      <span class="pills-label">Cargar trampa:</span>',
      '      <button type="button" class="pill" data-p45="tie">Empate 5/10 con 83% $</button>',
      '      <button type="button" class="pill" data-p45="spouse">Trampa del cónyuge</button>',
      '      <button type="button" class="pill" data-p45="capfail">75% personas, 62% $</button>',
      '      <button type="button" class="pill" data-p45="exact">6/10 y 2/3 exactos (OK)</button>',
      '    </div>',
      '    <div class="sim-controls">',
      '      <div class="sim-field"><label>Total acreedores verificados <strong id="v45Tot">10</strong></label><input id="s45Tot" type="range" min="2" max="20" value="10"></div>',
      '      <div class="sim-field"><label>Excluidos (cónyuge/parientes/socios) <strong id="v45Exc">0</strong></label><input id="s45Exc" type="range" min="0" max="19" value="0"></div>',
      '      <div class="sim-field"><label>Acreedores computables que firmaron <strong id="v45Yes">5</strong></label><input id="s45Yes" type="range" min="0" max="20" value="5"></div>',
      '      <div class="sim-field"><label>Capital computable total <strong id="v45Cap">$900.000</strong></label><input id="s45Cap" type="range" min="100000" max="2000000" step="50000" value="900000"></div>',
      '      <div class="sim-field"><label>Capital computable que firmó <strong id="v45CapYes">$750.000</strong></label><input id="s45CapYes" type="range" min="0" max="2000000" step="25000" value="750000"></div>',
      '    </div>',
      '    <div class="meter-row">',
      '      <div class="meter-box" id="m45Pers"><div class="meter-top"><span>👥 Condición 1 · Personas (&gt; 50%)</span><span id="m45PersVal">5 / 10</span></div><div class="meter-track"><div class="meter-fill" id="m45PersBar" style="width:50%;"></div><div class="meter-mark" style="left:50%;" title="50% (debe superarse)"></div></div><div class="meter-sub" id="m45PersSub"></div></div>',
      '      <div class="meter-box" id="m45Cap"><div class="meter-top"><span>💵 Condición 2 · Capital (≥ 2/3 = 66,67%)</span><span id="m45CapVal">83,3%</span></div><div class="meter-track"><div class="meter-fill" id="m45CapBar" style="width:83%;"></div><div class="meter-mark" style="left:66.67%;" title="2/3 (66,67%)"></div></div><div class="meter-sub" id="m45CapSub"></div></div>',
      '    </div>',
      '    <div class="verdict-bar" id="v45Out"></div>',
      '  </section>',

      // 2. SIMULADOR JUS Y PAZ
      '  <section class="sim-card">',
      '    <div class="card-head"><h3>2. Corte JUS · Paz vs. Civil vs. Peq. Causas</h3><span class="badge-chip">Arts. 5 B, 7 y 218</span></div>',
      '    <div class="sim-controls">',
      '      <div class="sim-field"><label>Materia del juicio</label><select id="jMat"><option value="danos">Daños / Responsabilidad Civil</option><option value="consumo">Consumo (acción individual)</option><option value="desalojo">Desalojo / Locación (+ daños)</option><option value="monitorio">Proceso Monitorio (pagaré/expensas)</option><option value="vecinal">Conflicto entre vecinos</option></select></div>',
      '      <div class="sim-field"><label>Capital nominal (JUS) <strong id="vjCap">18</strong></label><input id="jCap" type="range" min="1" max="50" step="0.5" value="18"></div>',
      '      <div class="sim-field"><label>Intereses y costas (JUS) <strong id="vjInt">7</strong></label><input id="jInt" type="range" min="0" max="20" step="0.5" value="7"></div>',
      '      <div class="sim-field" style="justify-content:center;"><label class="sim-check" id="jAmpLbl"><input id="jAmp" type="checkbox"> ¿Ampliación por misma causa ya en Paz?</label></div>',
      '    </div>',
      '    <div class="verdict-bar" id="jOut"></div>',
      '  </section>',

      // 3. SIMULADOR BLSG / SINTyS
      '  <section class="sim-card">',
      '    <div class="card-head"><h3>3. Los 5 Filtros BLSG / SINTyS</h3><span class="badge-chip teal">Art. 96 · Ac. 32.299</span></div>',
      '    <div class="sim-controls">',
      '      <div class="sim-field"><label>Ingresos (SMVM) <strong id="vbSmvm">8</strong></label><input id="bSmvm" type="range" min="0" max="14" step="0.5" value="8"></div>',
      '      <div class="sim-field"><label>Inmuebles <strong id="vbInm">1</strong></label><input id="bInm" type="range" min="0" max="4" value="1"></div>',
      '      <div class="sim-field"><label>Automotores con &lt; 7 años <strong id="vbAut">2</strong></label><input id="bAut" type="range" min="0" max="5" value="2"></div>',
      '      <div class="sim-field" style="justify-content:center;gap:8px;"><label class="sim-check"><input id="bAero" type="checkbox"> Posee aeronaves</label><label class="sim-check"><input id="bEmb" type="checkbox"> Posee embarcaciones</label></div>',
      '    </div>',
      '    <div class="filter-pills" id="bPills"></div>',
      '    <div class="verdict-bar" id="bOut"></div>',
      '  </section>',
      '</div>'
    ].join('');

    // --- Lógica Simulador 1: Art. 45 LCQ ---
    const s45Tot = host.querySelector('#s45Tot');
    const s45Exc = host.querySelector('#s45Exc');
    const s45Yes = host.querySelector('#s45Yes');
    const s45Cap = host.querySelector('#s45Cap');
    const s45CapYes = host.querySelector('#s45CapYes');

    function update45() {
      const tot = parseInt(s45Tot.value, 10);
      const maxExc = Math.max(0, tot - 1);
      s45Exc.max = String(maxExc);
      if (parseInt(s45Exc.value, 10) > maxExc) s45Exc.value = String(maxExc);
      const exc = parseInt(s45Exc.value, 10);
      const comp = Math.max(1, tot - exc);

      s45Yes.max = String(comp);
      if (parseInt(s45Yes.value, 10) > comp) s45Yes.value = String(comp);
      const yes = parseInt(s45Yes.value, 10);

      const cap = parseInt(s45Cap.value, 10);
      s45CapYes.max = String(cap);
      if (parseInt(s45CapYes.value, 10) > cap) s45CapYes.value = String(cap);
      const capYes = parseInt(s45CapYes.value, 10);

      host.querySelector('#v45Tot').textContent = tot + ' (' + comp + ' comp.)';
      host.querySelector('#v45Exc').textContent = String(exc);
      host.querySelector('#v45Yes').textContent = yes + ' / ' + comp;
      host.querySelector('#v45Cap').textContent = fmtMoney(cap);
      host.querySelector('#v45CapYes').textContent = fmtMoney(capYes);

      const needPers = Math.floor(comp / 2) + 1;
      const persPct = (yes / comp) * 100;
      const persOk = yes >= needPers;

      const needCap = Math.ceil((cap * 2) / 3);
      const capPct = cap > 0 ? (capYes / cap) * 100 : 0;
      const capOk = capYes * 3 >= cap * 2;

      const mp = host.querySelector('#m45Pers');
      mp.className = 'meter-box ' + (persOk ? 'm-ok' : 'm-bad');
      host.querySelector('#m45PersVal').textContent = yes + ' / ' + comp + ' (' + persPct.toFixed(1) + '%)';
      host.querySelector('#m45PersBar').style.width = Math.min(100, persPct) + '%';
      host.querySelector('#m45PersSub').textContent = (persOk ? '✓ Cumple mayoría absoluta' : '✗ Falta: necesita al menos ' + needPers + ' de ' + comp + ' (más de la mitad)');

      const mc = host.querySelector('#m45Cap');
      mc.className = 'meter-box ' + (capOk ? 'm-ok' : 'm-bad');
      host.querySelector('#m45CapVal').textContent = fmtMoney(capYes) + ' (' + capPct.toFixed(1) + '%)';
      host.querySelector('#m45CapBar').style.width = Math.min(100, capPct) + '%';
      host.querySelector('#m45CapSub').textContent = (capOk ? '✓ Cumple 2/3 del capital (' + fmtMoney(needCap) + ')' : '✗ Falta: 2/3 del capital = ' + fmtMoney(needCap) + ' (faltan ' + fmtMoney(needCap - capYes) + ')');

      const out = host.querySelector('#v45Out');
      if (persOk && capOk) {
        out.className = 'verdict-bar v-ok';
        out.textContent = '✅ DOBLE MAYORÍA CUMPLIDA (art. 45 LCQ): en Preventivo → Existencia de acuerdo (5 d. gráfico M2 pág. 111; 3 d. texto literal art. 49 LCQ) → Homologación (10 d., art. 52). En Consumidor → Homologación (art. 364, o previa Oposición art. 366 de 4×10 d.).';
      } else {
        out.className = 'verdict-bar v-bad';
        out.textContent = '❌ NO ALCANZA LA DOBLE MAYORÍA: ' + (!persOk && !capOk ? 'fallan personas Y capital' : !persOk ? 'cumple capital pero FALLA mayoría absoluta de personas' : 'cumple personas pero FALLA 2/3 del capital') + ' → Preventivo: Salvataje (art. 48) o Quiebra indirecta · Consumidor: Conciliación (370) / Parcial (365) / Conclusión (372).';
      }
    }

    [s45Tot, s45Exc, s45Yes, s45Cap, s45CapYes].forEach(el => el.addEventListener('input', update45));
    host.querySelectorAll('[data-p45]').forEach(b => b.addEventListener('click', () => {
      // Restablecer límites máximos antes de asignar valores para evitar recorte (clamping) del navegador
      s45Exc.max = '19';
      s45Yes.max = '20';
      s45CapYes.max = '2000000';
      const p = b.dataset.p45;
      if (p === 'tie') { s45Tot.value = 10; s45Exc.value = 0; s45Yes.value = 5; s45Cap.value = 900000; s45CapYes.value = 750000; }
      else if (p === 'spouse') { s45Tot.value = 5; s45Exc.value = 1; s45Yes.value = 2; s45Cap.value = 450000; s45CapYes.value = 250000; }
      else if (p === 'capfail') { s45Tot.value = 8; s45Exc.value = 0; s45Yes.value = 6; s45Cap.value = 1200000; s45CapYes.value = 750000; }
      else if (p === 'exact') { s45Tot.value = 10; s45Exc.value = 0; s45Yes.value = 6; s45Cap.value = 900000; s45CapYes.value = 600000; }
      update45();
    }));

    // --- Lógica Simulador 2: Corte JUS ---
    const jMat = host.querySelector('#jMat');
    const jCap = host.querySelector('#jCap');
    const jInt = host.querySelector('#jInt');
    const jAmp = host.querySelector('#jAmp');
    const jAmpLbl = host.querySelector('#jAmpLbl');

    function updateJus() {
      const mat = jMat.value;
      const cap = parseFloat(jCap.value);
      const intr = parseFloat(jInt.value);
      const alwaysPaz = (mat === 'desalojo' || mat === 'monitorio' || mat === 'vecinal');
      jAmp.disabled = alwaysPaz;
      if (jAmpLbl) jAmpLbl.classList.toggle('is-disabled', alwaysPaz);
      const amp = !alwaysPaz && jAmp.checked;

      host.querySelector('#vjCap').textContent = cap + ' JUS';
      host.querySelector('#vjInt').textContent = intr + ' JUS (Total c/int: ' + (cap + intr) + ')';

      const out = host.querySelector('#jOut');
      if (alwaysPaz) {
        out.className = 'verdict-bar v-ok';
        out.textContent = '✅ JUZGADO DE PAZ LETRADO SIN TOPE DE MONTO: ' + (mat === 'desalojo' ? 'Desalojos, locaciones y daños acumulados van siempre a Paz (art. 5 B incs. a, b y d).' : mat === 'monitorio' ? 'Los procesos de estructura monitoria van siempre a Paz Letrada (art. 5 B inc. c; salvo Apremio Tributario ante Juzgados Tributarios, art. 248+).' : 'Conflictos vecinales (sin derechos reales, delitos ni contravenciones) tramitan en Paz por Pequeñas Causas (art. 5 B inc. f y art. 218).');
      } else if (amp && cap > 20) {
        out.className = 'verdict-bar v-warn';
        out.textContent = '⚡ SIGUE EN JUZGADO DE PAZ LETRADO (art. 7 inc. V): aunque la ampliación llegue a ' + cap + ' JUS (> 20 JUS), fundarse en la misma causa obligacional NO altera la competencia de Paz.';
      } else if (mat === 'consumo' && cap <= 3) {
        out.className = 'verdict-bar v-ok';
        out.textContent = '✅ PEQUEÑAS CAUSAS (Juzgado de Paz · art. 218): consumo individual ≤ 3 JUS (' + cap + ' JUS nominales; intereses de ' + intr + ' JUS se excluyen). Totalmente gratuito · Audiencia única 15–30 días.';
      } else if (cap <= 20) {
        out.className = 'verdict-bar v-ok';
        out.textContent = '✅ JUZGADO DE PAZ LETRADO (art. 5 B y art. 7): capital nominal de ' + cap + ' JUS no excede los 20 JUS (los ' + intr + ' JUS de intereses y accesorios se excluyen del cómputo).';
      } else {
        out.className = 'verdict-bar v-bad';
        out.textContent = '🏛️ JUZGADO CIVIL Y COMERCIAL (> 20 JUS): el capital nominal de ' + cap + ' JUS excede el tope de 20 JUS de la Justicia de Paz (los ' + intr + ' JUS de intereses tampoco se computan).';
      }
    }
    [jMat, jCap, jInt, jAmp].forEach(el => {
      el.addEventListener('input', updateJus);
      el.addEventListener('change', updateJus);
    });

    // --- Lógica Simulador 3: BLSG / SINTyS ---
    const bSmvm = host.querySelector('#bSmvm');
    const bInm = host.querySelector('#bInm');
    const bAut = host.querySelector('#bAut');
    const bAero = host.querySelector('#bAero');
    const bEmb = host.querySelector('#bEmb');

    function updateBlsg() {
      const smvm = parseFloat(bSmvm.value);
      const inm = parseInt(bInm.value, 10);
      const aut = parseInt(bAut.value, 10);
      const aero = bAero.checked;
      const emb = bEmb.checked;

      host.querySelector('#vbSmvm').textContent = smvm + ' SMVM';
      host.querySelector('#vbInm').textContent = String(inm);
      host.querySelector('#vbAut').textContent = String(aut);

      const checks = [
        { lbl: '> 8 SMVM', hit: smvm > 8 },
        { lbl: '≥ 2 inmuebles', hit: inm >= 2 },
        { lbl: '≥ 3 autos < 7 años', hit: aut >= 3 },
        { lbl: 'Aeronaves', hit: aero },
        { lbl: 'Embarcaciones', hit: emb }
      ];
      host.querySelector('#bPills').innerHTML = checks.map(c => '<span class="fp-chip' + (c.hit ? ' hit' : '') + '">' + (c.hit ? '✗ ' : '✓ ') + esc(c.lbl) + '</span>').join('');

      const hits = checks.filter(c => c.hit);
      const out = host.querySelector('#bOut');
      if (hits.length === 0) {
        out.className = 'verdict-bar v-ok';
        out.textContent = '✅ PASA LOS 5 FILTROS SINTyS (Ac. 32.299): no supera 8 SMVM, tiene menos de 2 inmuebles, menos de 3 automotores con <7 años, sin aeronaves ni embarcaciones.';
      } else {
        out.className = 'verdict-bar v-bad';
        out.textContent = '🚫 ALERTA EN ' + hits.length + ' FILTRO(S) SINTyS: ' + hits.map(h => h.lbl).join(' · ') + ' (blsg.pjm.gob.ar, solo Red interna PJM). No impide el beneficio en forma absoluta: art. 96 inc. A II y B CPCCyT habilita tramitar incidente judicial probando vulnerabilidad.';
      }
    }
    [bSmvm, bInm, bAut, bAero, bEmb].forEach(el => {
      el.addEventListener('input', updateBlsg);
      el.addEventListener('change', updateBlsg);
    });

    update45();
    updateJus();
    updateBlsg();
  }

  buildCasesPlayer();
  buildLiveSimulators();
})();
