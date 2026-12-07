'use strict';

// =========================================================================
// SUB-FLUJOS INTERNOS DESPLEGABLES · PROCESOS JUDICIALES MENDOZA (M2 2026)
// Auditado contra PDF oficial Módulo 2 2026 (incl. gráficos págs. 95, 97, 98,
// 111–113 y Anexo CPPJ pág. 109), Ley 24.522, Ley 9001, Ley 27.801 y Ley 9735.
// Cada conector explicita: plazo + hito disparador exacto ("Desde: ...") +
// discrepancias gráfico M2 vs. texto legal cuando existen.
// =========================================================================
window.PROC_SUBFLOWS = {
  // Aliases para que las tarjetas de los 3 comparadores gemelos también desplieguen el zoom interno
  __aliases: {
    'tc-p1': 'cp-1', 'tc-p2': 'cp-2', 'tc-p3': 'cp-4', 'tc-p4': 'cp-5',
    'tc-q1': 'q-sen', 'tc-q2': 'q-ver', 'tc-q3': 'q-liq', 'tc-q4': 'q-cla',
    'tc-c1': 'cs-1', 'tc-c2': 'cs-2', 'tc-c3': 'cs-2', 'tc-c4': 'cs-opo',
    't1-1': 'm-sm', 't1-3': 'm-tras',
    't2-1': 'd-sm', 't2-3': 'd-sm',
    't3-1': 'a-bol', 't3-2': 'a-op', 't3-4': 'a-pru',
    'cl-2': 'c-con', 'cl-3': 'c-ini', 'cl-4': 'c-sen',
    'la-1': 'l-prev', 'la-2': 'l-con', 'la-3': 'l-aud', 'la-5': 'l-sen',
    'fa-2': 'f-1ra', 'fa-3': 'f-1ra', 'fa-4': 'f-cam'
  },

  // =======================================================================
  // 1. CONCURSO PREVENTIVO (LEY 24.522 · GRÁFICO OFICIAL M2 PÁG. 111)
  // =======================================================================
  'cp-1': {
    eyebrow: 'ZOOM INTERNO · CONCURSO PREVENTIVO · ARTS. 11–14 Y 27–30 LCQ',
    title: 'Dentro de Apertura del Concurso Preventivo (5 sub-etapas)',
    subtitle: 'La ventana de verificación tempestiva (15–20 días) NO corre desde el auto de apertura, sino desde el día estimado de fin de publicación de edictos.',
    pdfPage: 111,
    steps: [
      {
        num: 1, actor: 'Deudor',
        title: 'Petición de Concurso',
        desc: 'Presentación voluntaria acreditando cesación de pagos y requisitos formales del art. 11 LCQ.',
        art: 'Arts. 2, 6 y 11 LCQ',
        nextPlazo: '10 d. prórroga', nextFam: 'medio',
        nextTrigger: 'Desde la presentación (solo si invoca causal fundada, art. 11 in fine)'
      },
      {
        num: 2, actor: 'Juez Concursal',
        title: 'Resolución de Apertura (art. 14)',
        desc: 'Fija fecha de sorteo/aceptación del síndico y todo el calendario concursal (verificación e informes).',
        badge: '5 días', badgeFam: 'corto',
        badgeTrigger: 'Desde presentado el pedido o vencida la prórroga de 10 d.',
        art: 'Arts. 13 y 14 LCQ',
        nextPlazo: '2 d. (M2) / 3 d. (LCQ)', nextFam: 'express',
        nextTrigger: 'Desde notificada la Resolución de Apertura'
      },
      {
        num: 3, actor: 'Deudor',
        title: 'Libros y Gastos de Correspondencia',
        desc: 'Presenta libros contables y deposita gastos de correspondencia. Gráfico M2 pág. 111 indica 2 días; texto literal art. 14 incs. 5 y 8 fija hasta 3 días.',
        art: 'Art. 14 incs. 5 y 8 LCQ',
        nextPlazo: '5 días', nextFam: 'corto',
        nextTrigger: 'Dentro de los 5 d. de notificada la Apertura (publica por 5 d.)'
      },
      {
        num: 4, actor: 'Deudor',
        title: 'Publicación de Edictos',
        desc: 'Publica edictos durante 5 días en diario legal y otro de amplia circulación (otra jurisdicción: hasta 20 d., art. 28).',
        art: 'Arts. 27 y 28 LCQ',
        nextPlazo: '5 días', nextFam: 'corto',
        nextTrigger: 'Desde la 1ª publicación de edictos'
      },
      {
        num: 5, actor: 'Síndico',
        title: 'Cartas Certificadas a Acreedores',
        desc: 'El síndico remite cartas certificadas a los acreedores denunciados (su omisión NO invalida el proceso).',
        art: 'Art. 29 LCQ'
      }
    ],
    bridge: {
      plazo: '15–20 días', fam: 'medio',
      trigger: 'Desde el día estimado en que concluye la publicación de edictos (art. 14 inc. 3)',
      nextNodeId: 'cp-2',
      nextTitle: 'Verificación de Créditos',
      why: 'Los acreedores de causa/título anterior acuden al estudio del síndico con sus títulos.'
    },
    branches: [
      {
        kind: 'red', title: '🚫 Rechazo inicial (art. 13)',
        text: 'Si el deudor no es sujeto concursable, no completa requisitos del art. 11 (tras los 10 d. de prórroga), está en inhibición del art. 59 o el juez es incompetente → rechazo apelable.'
      },
      {
        kind: 'red', title: '🚫 Desistimiento sanción (art. 30)',
        text: 'Si tras abrirse el concurso el deudor NO presenta libros, NO deposita gastos de correspondencia o NO publica edictos en plazo → se lo tiene por desistido automáticamente.'
      }
    ]
  },

  'cp-2': {
    eyebrow: 'ZOOM INTERNO · CONCURSO PREVENTIVO · ARTS. 32–36 LCQ',
    title: 'Dentro de Verificación de Créditos (4 sub-etapas)',
    subtitle: '¡Dato clave! Los 10 días de la Sentencia Verificatoria corren recién DESPUÉS del Informe Individual del síndico (paso 4), nunca desde el pedido inicial.',
    pdfPage: 111,
    steps: [
      {
        num: 1, actor: 'Acreedor → Síndico',
        title: 'Pedido de Verificación Tempestiva',
        desc: 'Acreedores de causa/título anterior y garantes presentan monto, causa, privilegio y arancel ante el Síndico.',
        badge: '15 a 20 días', badgeFam: 'medio',
        badgeTrigger: 'Desde fecha estimada de fin de publicación de edictos (art. 14 inc. 3)',
        art: 'Art. 32 LCQ',
        nextPlazo: '10 días', nextFam: 'medio',
        nextTrigger: 'Desde vencido el plazo para pedir verificación tempestiva'
      },
      {
        num: 2, actor: 'Deudor y Acreedores',
        title: 'Observaciones e Impugnaciones',
        desc: 'En el domicilio del Síndico revisan los legajos de los demás acreedores y formulan impugnaciones por escrito.',
        art: 'Art. 34 (1° párr.) LCQ',
        nextPlazo: '48 horas', nextFam: 'express',
        nextTrigger: 'Desde el cierre del período de observaciones de 10 d.'
      },
      {
        num: 3, actor: 'Síndico → Juzgado',
        title: 'Remisión de Copias de Impugnaciones',
        desc: 'El síndico eleva al Juzgado un juego de copias de todas las observaciones/impugnaciones recibidas.',
        art: 'Art. 34 (in fine) LCQ',
        nextPlazo: '20 días', nextFam: 'medio',
        nextTrigger: 'Desde vencido el plazo de observaciones de 10 d. (art. 14 inc. 9)'
      },
      {
        num: 4, actor: 'Síndico → Juzgado',
        title: 'Informe Individual del Síndico',
        desc: 'Dictamen técnico fundado crédito por crédito aconsejando verificar, declarar admisible o inadmisible cada acreencia.',
        art: 'Art. 35 LCQ'
      }
    ],
    bridge: {
      plazo: '10 días', fam: 'medio',
      trigger: 'DESPUÉS de presentado el Informe Individual del síndico (paso 4)',
      nextNodeId: 'cp-3',
      nextTitle: 'Sentencia Verificatoria e Informes (arts. 36–42)',
      why: 'Con el Informe Individual en mano, el juez dicta la resolución verificatoria en 10 días.'
    },
    branches: [
      {
        kind: 'warn', title: '⏱️ Si el acreedor llega fuera de término → Verificación Tardía',
        plazo: '2 años', fam: 'largo',
        text: 'Tramita por incidente separado (art. 56 LCQ) con costas al tardío (o acción individual tras concluido el concurso). Prescripción concursal: 2 años desde la presentación en concurso (o 6 meses desde sentencia firme en juicio excluido del art. 21).'
      }
    ]
  },

  'cp-3': {
    eyebrow: 'ZOOM INTERNO · CONCURSO PREVENTIVO · ARTS. 36–42 LCQ',
    title: 'De la Sentencia Verificatoria a la Categorización (5 sub-etapas)',
    subtitle: 'Atención a los 2 disparadores distintos: Revisión (20 d.) y Dolo (90 d.) nacen en el PASO 1; Exclusividad (90–120 d.) nace recién en el PASO 5.',
    pdfPage: 111,
    steps: [
      {
        num: 1, actor: 'Juez Concursal',
        title: 'Sentencia Verificatoria (art. 36)',
        desc: 'Declara créditos verificados (no observados: cosa juzgada salvo dolo), admisibles o inadmisibles (observados).',
        badge: '10 días', badgeFam: 'medio',
        badgeTrigger: 'Desde presentado el Informe Individual (art. 35)',
        art: 'Art. 36 LCQ',
        nextPlazo: '10 días', nextFam: 'medio',
        nextTrigger: 'Desde la fecha en que debe dictarse la resolución art. 36'
      },
      {
        num: 2, actor: 'Deudor',
        title: 'Propuesta de Categorización',
        desc: 'Agrupa acreedores en al menos 3 categorías (quirografarios, quirografarios laborales si hay, privilegiados).',
        art: 'Art. 41 LCQ',
        nextPlazo: '10 d. (M2) / 30 d. (LCQ)', nextFam: 'medio',
        nextTrigger: 'Gráfico M2: 10 d. tras Propuesta · Ley art. 39: 30 d. desde Informe Individual'
      },
      {
        num: 3, actor: 'Síndico → Juzgado',
        title: 'Informe General del Síndico',
        desc: 'Analiza causas del desequilibrio, época de cesación de pagos, activo/pasivo y opina sobre la categorización.',
        art: 'Art. 39 LCQ',
        nextPlazo: '10 días', nextFam: 'medio',
        nextTrigger: 'Desde presentado el Informe General (se agregan sin sustanciación)'
      },
      {
        num: 4, actor: 'Deudor y Acreedores',
        title: 'Observaciones al Informe General',
        desc: 'El deudor y quienes solicitaron verificación pueden observar el Informe General (especialmente fecha de cesación).',
        art: 'Art. 40 LCQ',
        nextPlazo: '10 días', nextFam: 'medio',
        nextTrigger: 'Desde finalizado el plazo de observaciones del art. 40'
      },
      {
        num: 5, actor: 'Juez Concursal',
        title: 'Resolución de Categorización',
        desc: 'Fija definitivamente las categorías de acreedores y conforma el nuevo Comité de Control. Notificada por ministerio de la ley.',
        art: 'Art. 42 LCQ'
      }
    ],
    bridge: {
      plazo: '90–120 días', fam: 'largo',
      trigger: 'DESPUÉS de notificada por ministerio de la ley la Resolución de Categorización (paso 5)',
      nextNodeId: 'cp-4',
      nextTitle: 'Período de Exclusividad (arts. 43 y 45)',
      why: 'Recién con las categorías firmes empieza a correr el plazo para juntar conformidades.'
    },
    branches: [
      {
        kind: 'warn', title: '⚖️ Rama eventual desde PASO 1 → Recurso de Revisión (art. 37)',
        plazo: '20 días', fam: 'medio',
        text: 'Corre dentro de los 20 días siguientes a la fecha de la Sentencia Verificatoria (solo para admisibles/inadmisibles). Si no se deduce, hace cosa juzgada salvo dolo.'
      },
      {
        kind: 'red', title: '⚖️ Rama eventual desde PASO 1 → Acción por Dolo (art. 38)',
        plazo: '90 días', fam: 'largo',
        text: 'Tramita por vía ordinaria y caduca a los 90 días desde la fecha de la Sentencia Verificatoria (no impide cumplir el acuerdo).'
      }
    ]
  },

  'cp-4': {
    eyebrow: 'ZOOM INTERNO · CONCURSO PREVENTIVO · ARTS. 43, 45, 46 Y 48 LCQ',
    title: 'Dentro del Período de Exclusividad (hitos hacia atrás y doble mayoría)',
    subtitle: 'Ojo: los plazos de 20 días y 5 días se cuentan HACIA ATRÁS (de anticipación) respecto del día de vencimiento del período de exclusividad.',
    pdfPage: 111,
    steps: [
      {
        num: 1, actor: 'Deudor',
        title: 'Inicio de Negociación de Propuestas',
        desc: 'Negocia conformidades escritas con firma certificada y fecha posterior a la última propuesta en cada categoría.',
        badge: '90 d. (máx. 120 d.)', badgeFam: 'largo',
        badgeTrigger: 'Desde notificada por ministerio de la ley la Res. de Categorización (art. 42)',
        art: 'Art. 43 LCQ',
        nextPlazo: '20 d. ANTES', nextFam: 'medio',
        nextTrigger: 'Anticipación mínima antes del vencimiento de Exclusividad'
      },
      {
        num: 2, actor: 'Deudor → Expediente',
        title: 'Exteriorización Pública de Propuesta',
        desc: 'Debe hacer pública su propuesta en el expediente. Si no la exterioriza a tiempo → Salvataje (art. 48) o Quiebra indirecta.',
        art: 'Art. 43 (penúlt. párr.) LCQ',
        nextPlazo: '5 d. ANTES', nextFam: 'corto',
        nextTrigger: 'Anticipación al vencimiento de Exclusividad (no se hace si ya obtuvo mayorías)'
      },
      {
        num: 3, actor: 'Juez, Deudor y Acreedores',
        title: 'Audiencia Informativa',
        desc: 'Última oportunidad para explicar y modificar la propuesta ante el Juez, Comité y acreedores (art. 43 ult. párr.).',
        art: 'Arts. 14 inc. 10 y 43 LCQ',
        nextPlazo: 'Hasta el vencim.', nextFam: 'paso',
        nextTrigger: 'Hasta el día del vencimiento del período de exclusividad'
      },
      {
        num: 4, actor: 'Deudor → Juzgado',
        title: 'Acreditación de Doble Mayoría (art. 45)',
        desc: 'Mayoría absoluta de acreedores (> 50% personas; empate NO alcanza) + 2/3 del capital computable por categoría. Excluye cónyuge, parientes 4°/2°/adopt., cesionarios 1 año y socios/adm. (salvo acc. no controlantes).',
        art: 'Art. 45 LCQ'
      }
    ],
    bridge: {
      plazo: '5 d. (M2) / 3 d. (LCQ)', fam: 'corto',
      trigger: 'Presentadas las conformidades con doble mayoría art. 45',
      nextNodeId: 'cp-5',
      nextTitle: 'Homologación y Fin (arts. 49–59)',
      why: 'El juez dicta la Resolución de Existencia de Acuerdo (art. 49) y abre impugnaciones.'
    },
    branches: [
      {
        kind: 'red', title: '🚫 Sin mayorías (art. 46) → Salvataje (art. 48) o Quiebra indirecta',
        plazo: '2 d. + 5 d.', fam: 'corto',
        text: 'Si no logra la doble mayoría: para SRL, SA, cooperativas y soc. c/part. estatal se abre Registro de Salvataje/Cramdown en 2 días por 5 días; sin inscriptos (o si no aplica art. 48) → Quiebra indirecta.'
      }
    ]
  },

  'cp-5': {
    eyebrow: 'ZOOM INTERNO · CONCURSO PREVENTIVO · ARTS. 49–59 Y 63 LCQ',
    title: 'De la Existencia de Acuerdo al Cumplimiento Final (6 sub-etapas)',
    subtitle: 'Incluye las precisiones del gráfico oficial M2 pág. 111 vs. texto literal de la Ley 24.522 (art. 49: 5 d. vs. 3 d.; errata caja «Conclusión art. 50» = art. 59).',
    pdfPage: 111,
    steps: [
      {
        num: 1, actor: 'Juez Concursal',
        title: 'Existencia de Acuerdo (art. 49)',
        desc: 'Gráfico M2 pág. 111 fija 5 días; texto literal art. 49 LCQ dice 3 días desde presentadas las conformidades.',
        badge: '5 d. (M2) / 3 d. (LCQ)', badgeFam: 'corto',
        badgeTrigger: 'Desde acompañadas las conformidades del art. 45',
        art: 'Art. 49 LCQ',
        nextPlazo: '5 días', nextFam: 'corto',
        nextTrigger: 'Desde notificada por ministerio de la ley la Res. art. 49'
      },
      {
        num: 2, actor: 'Acreedores con voto',
        title: 'Impugnaciones al Acuerdo',
        desc: 'Solo por 5 causales taxativas (error en cómputo, falta de representación, exageración fraudulenta, ocultación activo, violación formas).',
        art: 'Art. 50 LCQ',
        nextPlazo: '10 d. (M2)', nextFam: 'medio',
        nextTrigger: 'Vencido plazo sin impugnaciones o al rechazarlas (art. 52 sin plazo literal)'
      },
      {
        num: 3, actor: 'Juez Concursal',
        title: 'Homologación del Acuerdo',
        desc: 'Aprobación judicial del acuerdo. El juez jamás homologa propuestas abusivas o en fraude a la ley (inc. 4).',
        art: 'Art. 52 LCQ',
        nextPlazo: 'Ejec. medidas', nextFam: 'paso',
        nextTrigger: 'Constituidas garantías y dispuesta inhibición general'
      },
      {
        num: 4, actor: 'Juez Concursal',
        title: 'Conclusión del Concurso (art. 59)',
        desc: 'Cesa la intervención del síndico y mantiene inhibición general. (Nota: el gráfico M2 pág. 111 imprime por errata «art. 50»; es art. 59 LCQ).',
        art: 'Art. 59 LCQ',
        nextPlazo: '1 día', nextFam: 'express',
        nextTrigger: 'Dictada la resolución de conclusión'
      },
      {
        num: 5, actor: 'Deudor / Juzgado',
        title: 'Edicto de Conclusión',
        desc: 'Publicación por 1 día en diario de publicaciones legales y uno de amplia circulación (resolución apelable).',
        art: 'Art. 59 LCQ',
        nextPlazo: 'Pago acuerdo', nextFam: 'paso',
        nextTrigger: 'Una vez cumplidas íntegramente las prestaciones acordadas'
      },
      {
        num: 6, actor: 'Juez (a pedido deudor)',
        title: 'Declaración Judicial de Cumplimiento',
        desc: 'Previa vista a controladores. Dispara inhibición de 1 año para pedir nuevo concurso preventivo o convertir quiebra.',
        art: 'Art. 59 (in fine) LCQ'
      }
    ],
    branches: [
      {
        kind: 'red', title: '🚫 Si prospera impugnación (art. 51) o incumple el acuerdo (art. 63)',
        text: 'Impugnación admitida → Quiebra indirecta (o Salvataje art. 48 si corresponde). Incumplimiento total/parcial o imposibilidad manifiesta → Quiebra indirecta (art. 63).'
      },
      {
        kind: 'warn', title: '⏱️ Período de inhibición tras cumplimiento (art. 59 in fine)',
        plazo: '1 año', fam: 'largo',
        text: 'El deudor no puede presentar nueva petición de concurso preventivo ni convertir quiebra en concurso hasta pasado 1 año desde la declaración judicial de cumplimiento.'
      }
    ]
  },

  // =======================================================================
  // 2. QUIEBRA (LEY 24.522 · GRÁFICO OFICIAL M2 PÁG. 112)
  // =======================================================================
  'q-sen': {
    eyebrow: 'ZOOM INTERNO · QUIEBRA · ARTS. 83–90, 94, 100 Y 110 LCQ',
    title: 'Orígenes, Sentencia de Quiebra, Edictos y Trío de Defensas (4 sub-etapas)',
    subtitle: 'Desde la Sentencia salen DOS carriles simultáneos: (1) Verificación e Informes (20 d. tras edictos) y (2) Incautación → Liquidación en paralelo (art. 203).',
    pdfPage: 112,
    steps: [
      {
        num: 1, actor: 'Acreedor / Deudor / Juez',
        title: 'Origen de la Quiebra',
        desc: 'Directa Necesaria (acreedor: emplaza al deudor 5 d. art. 84, sin antequiebra), Directa Voluntaria (deudor, art. 86) o Indirecta (fracaso/incumplimiento preventivo).',
        art: 'Arts. 77, 83–86 LCQ',
        nextPlazo: 'Sentencia', nextFam: 'paso',
        nextTrigger: 'Acreditados presupuestos (o vencidos 5 d. del art. 84)'
      },
      {
        num: 2, actor: 'Juez Concursal',
        title: 'Sentencia de Quiebra (art. 88)',
        desc: 'Desapoderamiento (art. 110), libros en 24 hs (inc. 4), domicilio en 48 hs (inc. 7), inventario en 30 d. (inc. 10) y sorteo de síndico (inc. 11).',
        art: 'Arts. 88 y 110 LCQ',
        nextPlazo: '24 hs → 5 días', nextFam: 'corto',
        nextTrigger: 'Secretario ordena edictos dentro de 24 hs del auto; publican 5 d.'
      },
      {
        num: 3, actor: 'Secretario (de oficio)',
        title: 'Publicación de Edictos (sin pago previo)',
        desc: 'Publicados durante 5 días en diario legal. La fecha estimada de fin de edictos dispara los 20 días de verificación; la última publicación dispara Conversión (10 d.).',
        art: 'Art. 89 LCQ',
        nextPlazo: 'En paralelo', nextFam: 'paso',
        nextTrigger: 'Al aceptar el cargo el Síndico (art. 88 inc. 11)'
      },
      {
        num: 4, actor: 'Síndico',
        title: 'Aceptación e Incautación de Bienes',
        desc: 'El síndico acepta cargo, clausura/incauta bienes y dispara la Liquidación EN PARALELO a los informes (art. 203).',
        art: 'Arts. 177 y 203 LCQ'
      }
    ],
    bridge: {
      plazo: '20 días', fam: 'medio',
      trigger: 'Desde la fecha estimada de fin de publicación de edictos (art. 88 in fine)',
      nextNodeId: 'q-ver',
      nextTitle: 'Informes del Síndico (art. 200)',
      why: 'En Quiebra la verificación tempestiva es siempre de 20 días (en Preventivo es 15–20 d.).'
    },
    branches: [
      {
        kind: 'warn', title: '⚖️ Defensa 1 · Reposición (art. 94) e Incompetencia (art. 100)',
        plazo: '5 días', fam: 'corto',
        text: 'Solo quiebra pedida por acreedor (Reposición). Corren 5 días desde conocimiento de la sentencia (clausura/incautación) o hasta el 5° día posterior a la última publicación de edictos.'
      },
      {
        kind: 'ok', title: '🔄 Defensa 2 · Conversión a Concurso Preventivo (art. 90)',
        plazo: '10 días', fam: 'medio',
        text: 'Corre dentro de los 10 días desde la última publicación de edictos (art. 89). Vedada si quebró por incumplimiento de acuerdo o en período de inhibición.'
      }
    ]
  },

  'q-ver': {
    eyebrow: 'ZOOM INTERNO · QUIEBRA · ARTS. 200, 201, 35–40 Y 117 LCQ',
    title: 'Dentro de Verificación e Informes en Quiebra (7 sub-etapas)',
    subtitle: '¡Trampa cronológica! La Liquidación (art. 203) NO espera a terminar estos informes: avanza en paralelo desde la Incautación.',
    pdfPage: 112,
    steps: [
      {
        num: 1, actor: 'Acreedores → Síndico',
        title: 'Verificación Tempestiva',
        desc: 'Acreedores anteriores insinúan sus créditos ante el Síndico.',
        badge: '20 días', badgeFam: 'medio',
        badgeTrigger: 'Desde fecha estimada de fin de edictos (art. 88)',
        art: 'Arts. 88 y 200 LCQ',
        nextPlazo: '10 d. (+48 hs)', nextFam: 'medio',
        nextTrigger: 'Desde vencida verificación (síndico remite copias en 48 hs)'
      },
      {
        num: 2, actor: 'Deudor y Acreedores',
        title: 'Observaciones de Créditos',
        desc: 'Impugnan créditos ante el Síndico durante 10 días; el síndico eleva copias al juzgado en 48 hs.',
        art: 'Art. 200 LCQ',
        nextPlazo: '20 días', nextFam: 'medio',
        nextTrigger: 'Desde vencido el período de observaciones (art. 88)'
      },
      {
        num: 3, actor: 'Síndico → Juzgado',
        title: 'Informe Individual',
        desc: 'Dictamen técnico crédito por crédito presentado al juez.',
        art: 'Arts. 200 y 35 LCQ',
        nextPlazo: '10 días', nextFam: 'medio',
        nextTrigger: 'DESPUÉS de presentado el Informe Individual'
      },
      {
        num: 4, actor: 'Juez Concursal',
        title: 'Resolución Verificatoria',
        desc: 'Decide verificados, admisibles o inadmisibles. (Revisión 20 d. art. 37 y Dolo 90 d. art. 38 corren desde aquí).',
        art: 'Arts. 200 y 36 LCQ',
        nextPlazo: '10 días', nextFam: 'medio',
        nextTrigger: 'Desde la Resolución Verificatoria'
      },
      {
        num: 5, actor: 'Síndico / Acreedores',
        title: 'Comité de Control (art. 201)',
        desc: 'El síndico promueve la constitución del comité de control con acreedores y representantes de trabajadores.',
        art: 'Art. 201 LCQ',
        nextPlazo: '20 d. (M2) / 30 d. (LCQ)', nextFam: 'medio',
        nextTrigger: 'M2: 20 d. tras Resol. · Ley art. 39: 30 d. desde Informe Individual'
      },
      {
        num: 6, actor: 'Síndico → Juzgado',
        title: 'Informe General del Síndico',
        desc: 'Determina causas de insolvencia, fecha inicial de cesación de pagos (CDF) y composición del patrimonio.',
        art: 'Arts. 200 y 39 LCQ',
        nextPlazo: '10 d. / 30 d.', nextFam: 'largo',
        nextTrigger: 'Desde presentado el Informe General (2 plazos paralelos)'
      },
      {
        num: 7, actor: 'Partes e Interesados',
        title: 'Obs. Informe (10 d.) y Obs. CDF (30 d.)',
        desc: 'Dos plazos simultáneos desde el Informe General: 10 días para observar el Informe (art. 40) y 30 días para observar la fecha de cesación de pagos (art. 117).',
        art: 'Arts. 40 y 117 LCQ'
      }
    ],
    bridge: {
      plazo: 'En paralelo (art. 203)', fam: 'paso',
      trigger: 'Comienza de inmediato desde Incautación (NO espera a los informes)',
      nextNodeId: 'q-liq',
      nextTitle: 'Liquidación y Reparto (arts. 203–222)',
      why: 'Salvo reposición, conversión admitida o continuación de explotación, el síndico realiza bienes ya.'
    }
  },

  'q-liq': {
    eyebrow: 'ZOOM INTERNO · QUIEBRA · ARTS. 203, 217, 218 Y 221–222 LCQ',
    title: 'Dentro de Liquidación, Informe Final y Reparto (7 sub-etapas)',
    subtitle: 'El Informe Final corre recién desde aprobada la ÚLTIMA enajenación; y la aprobación del Proyecto recién cuando quedan FIRMES los honorarios.',
    pdfPage: 112,
    steps: [
      {
        num: 1, actor: 'Síndico / Enajenador',
        title: 'Realización de Bienes',
        desc: 'Comienza de inmediato (art. 203). Art. 217 LCQ fija 4 meses desde la fecha de quiebra (o firmeza si hubo reposición), prorrogables 90 d. (no impreso en gráfico M2).',
        badge: '4 meses (+90 d.)', badgeFam: 'largo',
        badgeTrigger: 'Desde la fecha de quiebra (art. 217 LCQ)',
        art: 'Arts. 203 y 217 LCQ',
        nextPlazo: 'Aprobación', nextFam: 'paso',
        nextTrigger: 'Aprobada judicialmente la última enajenación'
      },
      {
        num: 2, actor: 'Síndico → Juzgado',
        title: 'Informe Final y Proyecto de Distribución',
        desc: 'Rendición de cuentas, resultado de bienes liquidados, reserva de gastos y proyecto de reparto entre acreedores.',
        badge: '10 días', badgeFam: 'medio',
        badgeTrigger: 'DESPUÉS de aprobada la última enajenación',
        art: 'Art. 218 LCQ',
        nextPlazo: 'Al presentarse', nextFam: 'paso',
        nextTrigger: 'Al presentarse el Informe Final'
      },
      {
        num: 3, actor: 'Juez Concursal',
        title: 'Regulación de Honorarios',
        desc: 'El juez regula honorarios de síndico y letrados (apelables ante la Cámara de Apelaciones).',
        art: 'Arts. 218 y 265–272 LCQ',
        nextPlazo: '2 días', nextFam: 'express',
        nextTrigger: 'Presentado el Informe Final y regulados honorarios de 1ª inst.'
      },
      {
        num: 4, actor: 'Juzgado',
        title: 'Edictos del Informe Final',
        desc: 'Publicación por 2 días en diario de publicaciones legales haciendo conocer informe, proyecto y honorarios.',
        art: 'Art. 218 LCQ',
        nextPlazo: '10 días', nextFam: 'medio',
        nextTrigger: 'Siguientes a la publicación de edictos (art. 218)'
      },
      {
        num: 5, actor: 'Fallido y Acreedores',
        title: 'Observaciones al Informe Final',
        desc: 'Solo admisibles por omisiones, errores o falsedades del informe en cualquiera de sus puntos.',
        art: 'Art. 218 LCQ',
        nextPlazo: 'Máx. 10 días', nextFam: 'medio',
        nextTrigger: 'DESPUÉS de quedar FIRMES las regulaciones de honorarios'
      },
      {
        num: 6, actor: 'Juez Concursal',
        title: 'Aprobación del Proyecto de Distribución',
        desc: 'Resuelve observaciones (en su caso con audiencia) y aprueba el estado definitivo de distribución.',
        art: 'Art. 218 LCQ',
        nextPlazo: 'Aprobado', nextFam: 'paso',
        nextTrigger: 'Aprobado el estado de distribución'
      },
      {
        num: 7, actor: 'Banco / Juzgado',
        title: 'Pago de Dividendos Concursales',
        desc: 'Transferencias/pagos a acreedores. Bienes desafectados o posteriores van a distribuciones complementarias (art. 222).',
        art: 'Arts. 221 y 222 LCQ'
      }
    ],
    bridge: {
      plazo: 'Clausura', fam: 'paso',
      trigger: 'Efectuada la distribución final (art. 230) o por falta de activo (art. 232)',
      nextNodeId: 'q-cla',
      nextTitle: 'Clausura → 2 años → Conclusión',
      why: 'La clausura NO cierra la quiebra: deja latente la reapertura por 2 años.'
    }
  },

  'q-cla': {
    eyebrow: 'ZOOM INTERNO · QUIEBRA · ARTS. 225–233 LCQ',
    title: 'Clausura vs. Conclusión de la Quiebra (y los 5 modos anticipados)',
    subtitle: 'Los 2 años corren desde la resolución de Clausura. Pero los 5 modos de Conclusión anticipada operan SIN pasar por la clausura.',
    pdfPage: 112,
    steps: [
      {
        num: 1, actor: 'Juez Concursal',
        title: 'Clausura del Procedimiento',
        desc: 'Por distribución final (art. 230) o por falta de activo tras la verificación (art. 232 → presunción de fraude y comunicación penal, art. 233).',
        art: 'Arts. 230 y 232–233 LCQ',
        nextPlazo: '2 años', nextFam: 'largo',
        nextTrigger: 'Desde la resolución de clausura sin reapertura por nuevos bienes'
      },
      {
        num: 2, actor: 'Juez Concursal',
        title: 'Conclusión de la Quiebra',
        desc: 'Transcurridos 2 años sin reapertura, el juez puede disponer la conclusión definitiva de la quiebra.',
        art: 'Art. 231 LCQ'
      }
    ],
    branches: [
      {
        kind: 'ok', title: '⚡ 5 Modos de Conclusión Anticipada (SIN pasar por 2 años de clausura)',
        text: 'Avenimiento (art. 225: unanimidad acreedores, desde verificación hasta última enajenación) · Pago total (art. 228) · Cartas de pago (art. 229) · Inexistencia de acreedores (art. 229) · Modos mixtos.'
      }
    ]
  },

  // =======================================================================
  // 3. CONCURSO DEL CONSUMIDOR (CPCCyT ARTS. 359–372 · M2 PÁG. 113)
  // =======================================================================
  'cs-1': {
    eyebrow: 'ZOOM INTERNO · CONCURSO DEL CONSUMIDOR · ARTS. 359–363 Y 372 CPCCyT',
    title: 'Apertura, Edictos y Relación 5 + 25 = 30 días (3 sub-etapas)',
    subtitle: 'NO hay etapa verificatoria porque el deudor ya acompaña listado de acreedores y propuesta. Nota legal: 5 d. edictos + 25 d. (M2 pág. 113) = 30 d. del art. 363 CPCCyT.',
    pdfPage: 113,
    steps: [
      {
        num: 1, actor: 'Consumidor',
        title: 'Petición con Propuesta Incluida',
        desc: 'Persona humana sin actividad económica organizada acompaña activo/pasivo, acreedores, juicios y texto del acuerdo propuesto.',
        art: 'Arts. 359–360 CPCCyT',
        nextPlazo: '5 días (M2)', nextFam: 'corto',
        nextTrigger: 'Desde presentada la petición (plazo del gráfico M2 pág. 113)'
      },
      {
        num: 2, actor: 'Juez Concursal',
        title: 'Resolución de Apertura',
        desc: 'Ordena notificar por cédula a acreedores denunciados y publicar edictos. Sin etapa verificatoria.',
        art: 'Art. 361 CPCCyT',
        nextPlazo: '5 días', nextFam: 'corto',
        nextTrigger: 'Publicación de edictos (diario legal + diario gran circulación)'
      },
      {
        num: 3, actor: 'Consumidor / Juzgado',
        title: 'Edictos + Suspensión de Descuentos',
        desc: 'Cumplida la notificación a acreedores y ordenada la publicación de edictos → suspende descuentos sobre sueldo y acciones patrimoniales (salvo art. 21 LCQ).',
        art: 'Art. 362 CPCCyT'
      }
    ],
    bridge: {
      plazo: '25 d. (M2) / 30 d. (363)', fam: 'largo',
      trigger: 'M2 pág. 113: 25 d. tras los 5 d. de edictos (= 30 d. desde orden de edictos, art. 363)',
      nextNodeId: 'cs-2',
      nextTitle: 'Conformidades (Mayorías art. 45 / 364)',
      why: 'Único plazo de 25 días en todo M2. Mediación facultativa en sede judicial hasta 15 d. (art. 369).'
    },
    branches: [
      {
        kind: 'red', title: '🚫 Incumplimiento de edictos o cargas → Conclusión (art. 372)',
        text: 'Si el consumidor no cumple las cargas de arts. 361–364 → fracaso y conclusión del trámite.'
      }
    ]
  },

  'cs-2': {
    eyebrow: 'ZOOM INTERNO · CONCURSO DEL CONSUMIDOR · ARTS. 363–365 CPCCyT Y ART. 45 LCQ',
    title: 'Conformidades y Doble Mayoría (sin etapa verificatoria)',
    subtitle: 'Si reúne mayorías y nadie se opone en 10 días, el juez homologa DIRECTAMENTE (art. 364) sin pasar por los 40 días de oposición.',
    pdfPage: 113,
    steps: [
      {
        num: 1, actor: 'Consumidor',
        title: 'Negociación y Conformidades',
        desc: 'Junta conformidades de acreedores quirografarios. Puede pedir mediación judicial facultativa (máx. 15 d., art. 369).',
        badge: '25 d. (M2) / 30 d. (363)', badgeFam: 'largo',
        badgeTrigger: 'Tras edictos (M2 pág. 113) / desde orden de edictos (art. 363)',
        art: 'Arts. 363 y 369 CPCCyT',
        nextPlazo: 'Cómputo art. 45', nextFam: 'paso',
        nextTrigger: 'Al vencer el plazo de conformidades'
      },
      {
        num: 2, actor: 'Juez Concursal',
        title: 'Control de Doble Mayoría',
        desc: 'Exige mayoría absoluta de acreedores (> 50%) + 2/3 del pasivo quirografario total (con exclusiones de cónyuge/parientes del art. 45 LCQ).',
        art: 'Art. 364 CPCCyT / Art. 45 LCQ'
      }
    ],
    bridge: {
      plazo: '10 d. espera', fam: 'medio',
      trigger: 'Vencido el plazo de conformidades: si SÍ hay mayorías y nadie se opone → Homologación directa (364)',
      nextNodeId: 'cs-opo',
      nextTitle: 'Si alguien se opone → Oposición (art. 366)',
      why: 'Solo cuando un acreedor deduce oposición corren los 4 bloques de 10 días antes de homologar.'
    },
    branches: [
      {
        kind: 'warn', title: '🔀 Si NO alcanza las mayorías → 3 salidas del art. 365/370/372',
        text: 'Audiencia Conciliatoria (art. 370; si incomparecencia total → Plan de Saneamiento 1 año art. 371) · Homologación Parcial (art. 365) · Conclusión/Fracaso (art. 372).'
      }
    ]
  },

  'cs-opo': {
    eyebrow: 'ZOOM INTERNO · CONCURSO DEL CONSUMIDOR · ART. 366 CPCCyT',
    title: 'Trámite de Oposición Previo a Homologar (4 bloques × 10 días)',
    subtitle: 'Solo tramita si SÍ hubo mayorías y algún acreedor se opone. Sin oposición (vencidos los 10 d. del paso 1), el juez homologa directamente (art. 364).',
    pdfPage: 113,
    steps: [
      {
        num: 1, actor: 'Acreedor denunciado u omitido',
        title: 'Deducción de Oposición',
        desc: 'Solo por omisiones o exageraciones del activo/pasivo o por inexistencia de mayorías legales.',
        badge: '10 días', badgeFam: 'medio',
        badgeTrigger: 'Desde vencido el lapso para acompañar conformidades',
        art: 'Art. 366 CPCCyT',
        nextPlazo: '10 d. (M2)', nextFam: 'medio',
        nextTrigger: 'Presentada la oposición (plazo impreso en gráfico M2 pág. 113)'
      },
      {
        num: 2, actor: 'Deudor',
        title: 'Vista al Deudor',
        desc: 'El consumidor responde los fundamentos de la oposición planteada por el acreedor.',
        art: 'Gráfico M2 pág. 113',
        nextPlazo: '10 días', nextFam: 'medio',
        nextTrigger: 'Dispuesta la apertura a prueba (de ser necesario)'
      },
      {
        num: 3, actor: 'Partes / Juez',
        title: 'Período de Prueba',
        desc: 'Sustanciación de pruebas pertinentes sobre la causal de oposición.',
        art: 'Art. 366 CPCCyT',
        nextPlazo: '10 días', nextFam: 'medio',
        nextTrigger: 'DESPUÉS de finalizado el período probatorio'
      },
      {
        num: 4, actor: 'Juez Concursal',
        title: 'Resolución de la Oposición',
        desc: 'Si la rechaza → Homologación (art. 364; alcanza solo créditos denunciados, art. 367; nulidad por dolo, art. 368).',
        art: 'Arts. 364 y 366–368 CPCCyT'
      }
    ],
    bridge: {
      plazo: 'Rechazada op.', fam: 'paso',
      trigger: 'Superada la oposición (o vencidos los 10 d. del paso 1 sin oposición)',
      nextNodeId: 'cs-hom',
      nextTitle: 'Homologación (art. 364)',
      why: 'El acuerdo homologado produce los efectos del art. 56 LCQ respecto de los créditos denunciados.'
    }
  },

  'cs-no': {
    eyebrow: 'ZOOM INTERNO · CONCURSO DEL CONSUMIDOR · ARTS. 365 Y 370–372 CPCCyT',
    title: 'Las 3 salidas cuando NO se reúnen las mayorías',
    subtitle: 'Disparador: vencimiento del plazo de conformidades (25/30 días) sin lograr la doble mayoría del art. 364.',
    pdfPage: 113,
    steps: [
      {
        num: 1, actor: 'Deudor → Juez',
        title: 'Audiencia Conciliatoria (art. 370)',
        desc: 'A pedido del deudor acreditando diligencias agotadas. Acreedor incompareciente = rebelde (excluido de base y alcanzado por el acuerdo).',
        art: 'Art. 370 CPCCyT',
        nextPlazo: 'Si incomp. total', nextFam: 'paso',
        nextTrigger: 'Incomparecencia total de acreedores a la audiencia'
      },
      {
        num: 2, actor: 'Juez Concursal',
        title: 'Plan de Saneamiento (art. 371)',
        desc: 'Ante incomparecencia total, puede aprobarse plan comprometiendo al menos el tope embargable del salario durante 1 año.',
        badge: '1 año', badgeFam: 'largo',
        art: 'Art. 371 CPCCyT'
      }
    ],
    branches: [
      {
        kind: 'ok', title: '✅ Homologación Parcial (art. 365)',
        text: 'A pedido de parte si estaba prevista en la propuesta y permite superar la crisis: rige solo entre firmantes y es oponible en quiebra posterior.'
      },
      {
        kind: 'red', title: '🚫 Fracaso / Conclusión del trámite (art. 372)',
        text: 'Procede ante incumplimiento de cargas de arts. 361–364 o fracaso de la conciliación del art. 370.'
      }
    ]
  },

  // =======================================================================
  // 4. PROCESO ORDINARIO CIVIL Y PEQUEÑAS CAUSAS (LEY 9001 · M2 PÁGS. 4–10, 33–34)
  // =======================================================================
  'c-con': {
    eyebrow: 'ZOOM INTERNO · CIVIL ORDINARIO · ARTS. 160, 161, 165, 168 Y 172 CPCCyT',
    title: 'De la Contestación de Demanda a la Audiencia Inicial (3 sub-etapas)',
    subtitle: 'Precisión clave: M2 pág. 34 resume «a los 20 días de contestar»; en Ley 9001 existe en el medio el traslado del responde al actor por 10 días (art. 165).',
    pdfPage: 34,
    steps: [
      {
        num: 1, actor: 'Demandado',
        title: 'Contestación de Demanda',
        desc: 'Opone defensas, excepciones previas y ofrece TODA su prueba (si reside fuera del país, juez fija hasta 3 meses, art. 160).',
        badge: '20 días', badgeFam: 'medio',
        badgeTrigger: 'Desde la notificación del traslado de demanda (dom. real/social, art. 68)',
        art: 'Arts. 68, 160 y 161 CPCCyT',
        nextPlazo: '10 días (Ley 9001)', nextFam: 'medio',
        nextTrigger: 'Traslado del responde al actor (art. 165 CPCCyT)'
      },
      {
        num: 2, actor: 'Actor',
        title: 'Traslado del Responde (art. 165)',
        desc: 'Amplía prueba por hechos nuevos/reconvención, contesta excepciones y se expide sobre documental (si objeta presupuestos: 5 d. al demandado, art. 168 II).',
        art: 'Arts. 165 y 168 II CPCCyT',
        nextPlazo: '20 días', nextFam: 'medio',
        nextTrigger: 'Cumplidas las etapas previas (M2 pág. 34: 20 d. de contestar)'
      },
      {
        num: 3, actor: 'Juez Civil / Paz',
        title: 'Fijación de Audiencia Inicial',
        desc: 'Salvo declaración de puro derecho (auto apelable con efecto suspensivo, art. 172 I), fija la Audiencia Inicial dentro de los 20 días.',
        art: 'Art. 172 I–II CPCCyT'
      }
    ],
    bridge: {
      plazo: 'Audiencia', fam: 'paso',
      trigger: 'Notificada a domicilio real, dirección electrónica y domicilio procesal',
      nextNodeId: 'c-ini',
      nextTitle: 'Audiencia Inicial y Prueba NO Oral',
      why: 'El juez dirige personalmente (bajo nulidad), concilia, sanea y admite prueba.'
    }
  },

  'c-ini': {
    eyebrow: 'ZOOM INTERNO · CIVIL ORDINARIO · ARTS. 172, 173, 186 Y 200 CPCCyT',
    title: 'Dentro de Audiencia Inicial y Prueba NO Oral (3 sub-etapas)',
    subtitle: 'Entre Inicial y Final corre TODA la prueba no oral. El plazo ≥ 10 días (10 a 20 d. en art. 200 I) rige SOLO si el juez no fijó la fecha de la Final en la Inicial.',
    pdfPage: 9,
    steps: [
      {
        num: 1, actor: 'Juez (indelegable) y Partes',
        title: 'Desarrollo de Audiencia Inicial',
        desc: 'Conciliación → rectificación errores → resolución excepciones previas y saneamiento → fijación definitiva de hechos controvertidos.',
        art: 'Arts. 172 y 173 CPCCyT',
        nextPlazo: 'En la misma aud.', nextFam: 'paso',
        nextTrigger: 'Si no hubo conciliación'
      },
      {
        num: 2, actor: 'Juez Civil / Paz',
        title: 'Admisión de Prueba y Calendario',
        desc: 'Admite/rechaza prueba (rechazo apelable abreviado sin suspensivo), designa peritos, fija plazo de prueba NO oral (inc. g) y fecha de Audiencia Final (inc. h).',
        art: 'Art. 173 incs. f–h CPCCyT',
        nextPlazo: 'Plazo fijado', nextFam: 'largo',
        nextTrigger: 'Desde la Audiencia Inicial (ampliable 1 vez; exhorto testimonial: 2 d., art. 186)'
      },
      {
        num: 3, actor: 'Partes y Peritos',
        title: 'Producción de Prueba NO Oral',
        desc: 'Se producen oficios, informes y dictámenes periciales ANTES de la Audiencia Final.',
        art: 'Arts. 173 inc. g y 180 CPCCyT'
      }
    ],
    bridge: {
      plazo: '10–20 d. (M2: ≥10 d.)', fam: 'medio',
      trigger: 'Si NO se fijó fecha en Inicial: una vez producida o caduca toda la prueba no oral (art. 200 I)',
      nextNodeId: 'c-fin',
      nextTitle: 'Audiencia Final (oral y videograbada)',
      why: 'En ella se reciben peritos, testigos y alegatos orales de 20 minutos.'
    },
    branches: [
      {
        kind: 'red', title: '🚫 Incomparecencia injustificada a la Audiencia Inicial (art. 172 IV)',
        text: 'Falta 1 parte → no suspende y puede tenerse por desistida su prueba no incorporada. Faltan AMBAS → nueva audiencia única; si reiteran → sobreseimiento y archivo.'
      }
    ]
  },

  'c-fin': {
    eyebrow: 'ZOOM INTERNO · CIVIL ORDINARIO · ARTS. 86, 185, 200 Y 201 CPCCyT',
    title: 'Notificaciones Previas y Debate en Audiencia Final (4 sub-etapas)',
    subtitle: '¡Hito clave! Los 30 días para dictar sentencia corren DESPUÉS de firme el llamamiento de autos para sentencia (paso 4), no al abrir la audiencia.',
    pdfPage: 10,
    steps: [
      {
        num: 1, actor: 'Partes y Tribunal',
        title: 'Notificaciones Previas',
        desc: 'Partes notifican testigos (>13 años, art. 185) y peritos (nuevo domicilio hasta 5 d. antes, bajo desistimiento, art. 200 IV). Tribunal notifica Amigos, MPF y Pupilar.',
        badge: 'Hasta 5 d. antes', badgeFam: 'corto',
        art: 'Arts. 185 y 200 IV CPCCyT',
        nextPlazo: 'Día audiencia', nextFam: 'paso',
        nextTrigger: 'Apertura de la Audiencia Final'
      },
      {
        num: 2, actor: 'Juez (videograbada)',
        title: 'Conciliación + Interrogatorio Oral',
        desc: 'Intento de conciliación (mediador máx. 30 min) → lectura de prueba/convenios → interrogatorio en orden estricto: 1° Peritos → 2° Testigos (prorrogable hasta 5 d., art. 201 II.e).',
        art: 'Art. 201 CPCCyT',
        nextPlazo: '20 min c/u', nextFam: 'express',
        nextTrigger: 'Concluida la recepción de prueba oral'
      },
      {
        num: 3, actor: 'Abogados / Amigos',
        title: 'Alegatos Orales (20 min por parte)',
        desc: 'Las partes alegan oralmente sobre el mérito de la prueba (+ Amigos del Tribunal si intervienen).',
        art: 'Art. 201 CPCCyT',
        nextPlazo: 'Llamamiento', nextFam: 'paso',
        nextTrigger: 'Finalizados los alegatos'
      },
      {
        num: 4, actor: 'Juez Civil / Paz',
        title: 'Llamamiento de Autos para Sentencia',
        desc: 'Recién cuando este decreto queda FIRME comienza a correr el plazo de 30 días para sentenciar.',
        art: 'Art. 86 inc. IV CPCCyT'
      }
    ],
    bridge: {
      plazo: '30 días', fam: 'largo',
      trigger: 'DESPUÉS de quedar firme el llamamiento de autos para sentencia (art. 86 IV)',
      nextNodeId: 'c-sen',
      nextTitle: 'Sentencia → Cámara (5 d.) → SCJM',
      why: 'Sentencia de 1ª instancia apelable ante Cámara Civil en 5 días (art. 133 II).'
    },
    branches: [
      {
        kind: 'warn', title: '⏱️ Suspensión excepcional de la Audiencia Final (art. 200 VI)',
        plazo: 'Máx. 15 días', fam: 'medio',
        text: 'Solo por causa grave/excepcional puede suspenderse la Audiencia Final por un plazo máximo de 15 días.'
      }
    ]
  },

  'c-sen': {
    eyebrow: 'ZOOM INTERNO · CIVIL ORDINARIO · ARTS. 86 Y 133 CPCCyT',
    title: 'Sentencia de 1ª Instancia, Apelación y SCJM (3 escalones)',
    subtitle: 'Plazos transversales del art. 86: Decretos 2 d. (desde cargo) · Autos 10 d. (desde en estado) · Sentencias 30 d. (desde llamamiento firme).',
    pdfPage: 7,
    steps: [
      {
        num: 1, actor: 'Juez Civil (>20 JUS) o Paz (≤20 JUS)',
        title: 'Sentencia de 1ª Instancia',
        desc: 'Dictada dentro de los 30 días de firme el llamamiento de autos para sentencia.',
        badge: '30 días', badgeFam: 'largo',
        badgeTrigger: 'Desde firme el llamamiento de autos (art. 86 IV)',
        art: 'Art. 86 inc. IV CPCCyT',
        nextPlazo: '5 días', nextFam: 'corto',
        nextTrigger: 'Desde notificada la sentencia de 1ª instancia'
      },
      {
        num: 2, actor: 'Cámara de Apelaciones Civil',
        title: '2ª Instancia (Apelación Ordinaria)',
        desc: 'Revisión ordinaria de hecho y derecho por las Cámaras Civiles (5 en 1ª Circ., 2 en 2ª Circ.).',
        art: 'Art. 133 inc. II CPCCyT',
        nextPlazo: 'Rec. Extraord.', nextFam: 'paso',
        nextTrigger: 'Contra sentencia definitiva de Cámara'
      },
      {
        num: 3, actor: 'SCJM (Sala de 3 Ministros)',
        title: 'Recurso Extraordinario Provincial',
        desc: 'Sorteo aleatorio entre los 7 ministros conformando Sala de 3 (art. 7 Ley 9423).',
        art: 'Ley 9423 art. 7'
      }
    ]
  },

  'p-aud': {
    eyebrow: 'ZOOM INTERNO · PEQUEÑAS CAUSAS · ART. 218 CPCCyT',
    title: 'Dentro de la Audiencia Única de Pequeñas Causas (4 pasos)',
    subtitle: 'Fijada entre 15 y 30 días desde interpuesta la demanda (con traslado simultáneo). Tope consumo: ≤ 3 JUS en M2 pág. 33 (elevado a ≤ 5 JUS en Ley 9001 vigente).',
    pdfPage: 33,
    steps: [
      {
        num: 1, actor: 'Juez de Paz (bajo nulidad)',
        title: 'Comparecencia Personal Obligatoria',
        desc: 'Gratuidad total. Control de presencia de ambas partes (incomparecencia tiene sanciones severas abajo).',
        art: 'Art. 218 IV.a–b CPCCyT',
        nextPlazo: 'En el acto', nextFam: 'paso',
        nextTrigger: 'Abierta la audiencia única'
      },
      {
        num: 2, actor: 'Actor y Demandado',
        title: 'Ratificación y Contestación Oral',
        desc: 'Actor ratifica y demandado contesta oralmente (puede dejar memorial). PROHIBIDA la reconvención (inc. VI).',
        art: 'Art. 218 IV.d y VI CPCCyT',
        nextPlazo: 'En el acto', nextFam: 'paso',
        nextTrigger: 'Trabada la litis oralmente'
      },
      {
        num: 3, actor: 'Juez de Paz',
        title: 'Intento de Conciliación',
        desc: 'Si acuerdan, la homologación judicial otorga fuerza ejecutiva inmediata al acuerdo.',
        art: 'Art. 218 IV.e CPCCyT',
        nextPlazo: 'En el acto', nextFam: 'paso',
        nextTrigger: 'Si fracasa la conciliación'
      },
      {
        num: 4, actor: 'Partes y Testigos',
        title: 'Prueba Concentrada',
        desc: 'Intercambio de instrumental + hasta 2 testigos por parte (salvo complejidad, carga del oferente) + informes escritos de expertos.',
        art: 'Art. 218 III.e y IV.j CPCCyT'
      }
    ],
    bridge: {
      plazo: 'Inmediata (o 5 d.)', fam: 'corto',
      trigger: 'Al finalizar la audiencia (excepcionalmente hasta 5 días por complejidad, art. 218 V.a)',
      nextNodeId: 'p-sen',
      nextTitle: 'Sentencia Oral Documentada',
      why: 'Solo apelable en forma abreviada; si apela el proveedor, sin efecto suspensivo ni gratuidad.'
    },
    branches: [
      {
        kind: 'red', title: '🚫 Incomparecencia injustificada (art. 218 IV.b)',
        text: 'Si falta el ACTOR → desistimiento del proceso. Si falta el DEMANDADO → se tienen por ciertos los hechos y reconocida la documental.'
      }
    ]
  },

  // =======================================================================
  // 5. PROCESOS MONITORIOS (COMÚN Y DESALOJO · ARTS. 232–245 Y 252–253 CPCCyT)
  // =======================================================================
  'm-sm': {
    eyebrow: 'ZOOM INTERNO · MONITORIO COMÚN · ARTS. 234 Y 235 CPCCyT',
    title: 'De la Sentencia Monitoria al Filtro de Oposición (3 sub-etapas)',
    subtitle: '¡Hito clave! Los 5 días para oponerse corren desde la NOTIFICACIÓN de la sentencia monitoria al demandado (no desde su dictado).',
    pdfPage: 30,
    steps: [
      {
        num: 1, actor: 'Juez de Paz Letrado',
        title: 'Dictado de Sentencia Monitoria',
        desc: 'Sin oír previamente al demandado (inaudita parte), verificando título suficiente (art. 232; pagaré consumo integrado art. 245).',
        badge: '5 días', badgeFam: 'corto',
        badgeTrigger: 'Desde presentada la demanda (art. 234 II)',
        art: 'Art. 234 II CPCCyT',
        nextPlazo: '5 días', nextFam: 'corto',
        nextTrigger: 'DESPUÉS de notificada la Sentencia Monitoria con copias (art. 234 III)'
      },
      {
        num: 2, actor: 'Demandado',
        title: 'Oposición (solo 9 excepciones taxativas)',
        desc: 'Debe fundarse y ofrecer prueba idónea (NUNCA exclusivamente testimonial, art. 235 IV). Mismo plazo de 5 d. (desde conocimiento) para nulidad de la vía (art. 234 IV).',
        art: 'Art. 235 I–II y IV CPCCyT',
        nextPlazo: 'Control formal', nextFam: 'paso',
        nextTrigger: 'Presentado el escrito de oposición'
      },
      {
        num: 3, actor: 'Juez de Paz',
        title: 'Filtro de Admisibilidad (art. 235 III)',
        desc: 'Si admite formalmente la oposición → suspende ejecución (sin levantar embargos) y corre traslado 5 d. al actor.',
        art: 'Arts. 235 III y 236 I CPCCyT'
      }
    ],
    bridge: {
      plazo: '5 días', fam: 'corto',
      trigger: 'Admitida formalmente la oposición (traslado notificado al actor)',
      nextNodeId: 'm-tras',
      nextTitle: 'Traslado al Actor → Prueba → Sentencia (10 d.)',
      why: 'El actor contesta la oposición y ofrece toda su prueba en 5 días.'
    },
    branches: [
      {
        kind: 'red', title: '🚫 Rechazo in limine (sin trámite · art. 235 III)',
        text: 'Si la defensa no está entre las 9 excepciones taxativas, carece de fundamento o solo ofrece testigos → rechazo sin más trámite y queda firme la sentencia monitoria.'
      }
    ]
  },

  'm-tras': {
    eyebrow: 'ZOOM INTERNO · MONITORIO COMÚN · ARTS. 236, 252 Y 253 CPCCyT',
    title: 'Traslado al Actor, Prueba, Sentencia Definitiva y Recursos (4 sub-etapas)',
    subtitle: '¡Ojo! Los 10 días de la Sentencia Definitiva corren DESPUÉS de quedar en estado la causa (esto es, tras la audiencia de prueba si hubo prueba).',
    pdfPage: 31,
    steps: [
      {
        num: 1, actor: 'Actor',
        title: 'Contestación de Oposición',
        desc: 'Responde defensas del ejecutado y acompaña/ofrece toda su prueba.',
        badge: '5 días', badgeFam: 'corto',
        badgeTrigger: 'Desde notificado el traslado de la oposición (art. 236 I)',
        art: 'Art. 236 I CPCCyT',
        nextPlazo: 'Brevedad', nextFam: 'paso',
        nextTrigger: 'Contestada la oposición o vencido el plazo'
      },
      {
        num: 2, actor: 'Juez y Partes',
        title: 'Admisión y Audiencia de Prueba',
        desc: 'Si hay prueba admisible, el juez fija audiencia de sustanciación a la mayor brevedad.',
        art: 'Art. 236 II CPCCyT',
        nextPlazo: '10 días', nextFam: 'medio',
        nextTrigger: 'DESPUÉS de quedar en estado la causa (tras audiencia de prueba)'
      },
      {
        num: 3, actor: 'Juez de Paz',
        title: 'Sentencia Definitiva (+ Multa 5–30%)',
        desc: 'Confirma o revoca la sentencia monitoria; puede imponer multa del 5% al 30% por temeridad o malicia.',
        art: 'Art. 236 III CPCCyT',
        nextPlazo: '3 días', nextFam: 'express',
        nextTrigger: 'Desde notificada la Sentencia Definitiva (art. 252 I)'
      },
      {
        num: 4, actor: 'Cámara Civil',
        title: 'Apelación Abreviada (3 días)',
        desc: 'Se apela ante Cámara Civil en 3 días. (Juicio de conocimiento posterior en títulos ejecutivos: caduca a los 60 días de ejecutoriada, art. 253).',
        art: 'Arts. 252 I y 253 CPCCyT'
      }
    ]
  },

  'd-sm': {
    eyebrow: 'ZOOM INTERNO · MONITORIO DE DESALOJO · ART. 237 CPCCyT',
    title: 'Desalojo Monitorio: Notificación por Oficial, 15 días y Prueba Limitada (4 sub-etapas)',
    subtitle: 'Nota importante: en M2 pág. 31 hay una errata de copy-paste que menciona «5 días» dos líneas después de «15 días»; en Ley 9001 art. 237 son siempre 15 días.',
    pdfPage: 31,
    steps: [
      {
        num: 1, actor: 'Juez de Paz Letrado',
        title: 'Sentencia Monitoria de Desahucio',
        desc: 'Con contrato escrito de locación o comodato (+ intimaciones previas), ordena desalojo en 15 días.',
        badge: '5 días', badgeFam: 'corto',
        badgeTrigger: 'Desde solicitada la apertura (art. 234 II / 237 II.2)',
        art: 'Art. 237 II.2 CPCCyT',
        nextPlazo: 'Notif. Oficial', nextFam: 'paso',
        nextTrigger: 'En domicilio real/especial y en el inmueble'
      },
      {
        num: 2, actor: 'Oficial Notificador',
        title: 'Constatación de Ocupantes y Menores',
        desc: 'Constata ocupantes; si hay NNA o vulnerables da intervención a ETI / Organismo local / Municipio y MP Pupilar (art. 103 CCCN).',
        art: 'Art. 237 II.3–8 CPCCyT',
        nextPlazo: '15 días', nextFam: 'medio',
        nextTrigger: 'DESPUÉS de notificada la sentencia monitoria por el Oficial'
      },
      {
        num: 3, actor: 'Locatario / Garante / Ocupante',
        title: 'Oposición (solo documental y pericial)',
        desc: 'En desalojo (art. 232 c) la prueba de la oposición está limitada a DOCUMENTAL y PERICIAL (rechazo in limine si no cumple, art. 237 II.9 y 11).',
        art: 'Arts. 235 IV y 237 II.7–11 CPCCyT',
        nextPlazo: '5 d. → 10 d.', nextFam: 'medio',
        nextTrigger: 'Traslado 5 d. al actor → 10 d. sentencia desde firme autos para resolver'
      },
      {
        num: 4, actor: 'Juez / Cámara Civil',
        title: 'Sentencia Definitiva y Apelación (3 d.)',
        desc: 'Apelable en 3 días en forma abreviada y con efecto suspensivo (art. 237 II.15).',
        art: 'Art. 237 II.12 y 15 CPCCyT'
      }
    ]
  },

  // =======================================================================
  // 6. JUICIO DE APREMIO (ARTS. 246–261 CPCCyT · M2 PÁGS. 42–52)
  // =======================================================================
  'a-bol': {
    eyebrow: 'ZOOM INTERNO · JUICIO DE APREMIO · ARTS. 248–250 CPCCyT',
    title: 'Los 3 hitos distintos de «5 días» al inicio del Apremio',
    subtitle: '¡No confundir los tres «5 días»! (1) Boleta administrativa ≥ 5 d. → (2) Sentencia monitoria en 5 d. → (3) Oposición en 5 d. recién DESPUÉS de notificada la sentencia.',
    pdfPage: 46,
    steps: [
      {
        num: 1, actor: 'Ente Fiscal / Recaudador',
        title: 'Emplazamiento con Boleta de Deuda',
        desc: 'Emite boleta con 6 requisitos obligatorios (art. 249). Emplaza pago administrativo por plazo NO inferior a 5 días (admite domicilio fiscal electrónico).',
        badge: 'Mín. 5 días', badgeFam: 'corto',
        badgeTrigger: 'Desde notificación administrativa de la Boleta de Deuda',
        art: 'Arts. 249 y 250 I CPCCyT',
        nextPlazo: 'Si no paga', nextFam: 'paso',
        nextTrigger: 'Vencido el emplazamiento administrativo impago'
      },
      {
        num: 2, actor: 'Recaudador (Registro vigente)',
        title: 'Demanda Judicial de Apremio',
        desc: 'Recaudador inscripto en el Registro (incompatibilidad si es recaudador fiscal: no puede litigar contra el Estado) inicia demanda ante Juez Tributario.',
        art: 'Arts. 248 y 250 I CPCCyT',
        nextPlazo: '5 días', nextFam: 'corto',
        nextTrigger: 'Desde presentada la demanda judicial (art. 234 II / 250 IV)'
      },
      {
        num: 3, actor: 'Juez Tributario',
        title: 'Sentencia Monitoria de Apremio',
        desc: 'Controla los 6 recaudos de la Boleta de Deuda y dicta sentencia monitoria inaudita parte.',
        art: 'Art. 250 IV CPCCyT'
      }
    ],
    bridge: {
      plazo: '5 días', fam: 'corto',
      trigger: 'DESPUÉS de notificada la Sentencia Monitoria al ejecutado (art. 250 V)',
      nextNodeId: 'a-op',
      nextTitle: 'Oposición Ejecutado (solo 10 excepciones)',
      why: 'Recién con la sentencia monitoria notificada corre el plazo de 5 días para excepcionar.'
    }
  },

  'a-op': {
    eyebrow: 'ZOOM INTERNO · JUICIO DE APREMIO · ART. 250 INCS. V–VIII Y ART. 260 CPCCyT',
    title: 'Las 4 actitudes del Ejecutado y el Filtro de Rechazo In Limine',
    subtitle: 'Solo si la defensa encuadra en las 10 excepciones taxativas Y acompaña prueba autorizada (recibo oficial/res. firme anterior) se corre traslado 5 d. a la actora.',
    pdfPage: 47,
    steps: [
      {
        num: 1, actor: 'Ejecutado',
        title: 'Oposición dentro de 5 días',
        desc: 'Solo 10 excepciones taxativas (art. 250 VI). Prohibido cuestionar inconstitucionalidad u origen del tributo. APA no impide apremio salvo res. SCJM.',
        badge: '5 días', badgeFam: 'corto',
        badgeTrigger: 'Desde notificada la Sentencia Monitoria (art. 250 V)',
        art: 'Art. 250 V–VI CPCCyT',
        nextPlazo: 'Control art. 250 VII', nextFam: 'paso',
        nextTrigger: 'Al presentarse las excepciones'
      },
      {
        num: 2, actor: 'Juez Tributario',
        title: 'Filtro de Prueba y Taxatividad',
        desc: 'Pago, exención o prórroga SOLO se prueban con recibo oficial o resolución firme ANTERIOR a la notificación de la boleta (nunca testigos).',
        art: 'Art. 250 VII–VIII CPCCyT'
      }
    ],
    bridge: {
      plazo: '5 días', fam: 'corto',
      trigger: 'Solo si el juez ADMITE formalmente la excepción → traslado a la Actora',
      nextNodeId: 'a-tras',
      nextTitle: 'Traslado Actora (5 días)',
      why: 'Si no encuadra o falta prueba oficial, se rechaza sin más trámite y queda ejecutoriada.'
    },
    branches: [
      {
        kind: 'red', title: '🚫 Rechazo sin más trámite (art. 250 VIII)',
        text: 'Oponer defensa fuera de las 10 taxativas o sin prueba documental/resolución firme anterior → rechazo in limine sin traslado y sentencia monitoria ejecutoriada.'
      },
      {
        kind: 'warn', title: '📋 Las otras 3 actitudes posibles del ejecutado',
        text: '(1) Comparecer y fijar domicilio sin contestar (evita Estrados) · (2) Allanarse / pago voluntario (art. 260: liquidación, vista y pago) · (3) No comparecer (notificación por Estrados, art. 21).'
      }
    ]
  },

  'a-pru': {
    eyebrow: 'ZOOM INTERNO · JUICIO DE APREMIO · ARTS. 250 VIII–X, 236 III Y 252 I CPCCyT',
    title: 'De la Admisión de Prueba a la Sentencia y Apelación (3 sub-etapas)',
    subtitle: 'Los 30 días de prueba corren recién tras el traslado de 5 d. Y el auto admisorio del tribunal. (Nota: art. 250 IX cita por errata «235 III», pero los 10 d. están en art. 236 III).',
    pdfPage: 47,
    steps: [
      {
        num: 1, actor: 'Partes',
        title: 'Producción Total de Prueba Admitida',
        desc: 'Toda la prueba debe producirse dentro de 30 días bajo apercibimiento de caducidad de prueba (art. 179 IV).',
        badge: '30 días', badgeFam: 'largo',
        badgeTrigger: 'Vencido traslado 5 d. a la actora + auto del Tribunal admitiendo prueba',
        art: 'Art. 250 VIII CPCCyT',
        nextPlazo: '10 días', nextFam: 'medio',
        nextTrigger: 'DESPUÉS de quedar en estado la causa (art. 236 III / remisión 250 IX)'
      },
      {
        num: 2, actor: 'Juez Tributario',
        title: 'Sentencia de Apremio',
        desc: 'Resuelve la oposición confirmando o revocando la ejecución.',
        art: 'Arts. 250 IX y 236 III CPCCyT',
        nextPlazo: '3 días', nextFam: 'express',
        nextTrigger: 'DESPUÉS de notificada la sentencia que resuelve la oposición'
      },
      {
        num: 3, actor: 'Cámara Civil',
        title: 'Apelación (una de las dos «A» de 3 d.)',
        desc: 'Apelación en 3 días ante Cámara Civil (luego recurso extraordinario ante SCJM).',
        art: 'Art. 252 I CPCCyT'
      }
    ],
    branches: [
      {
        kind: 'ok', title: '🏠 Recupero del bien adjudicado a la actora (art. 250 X)',
        plazo: '6 meses', fam: 'largo',
        text: 'En subasta con adjudicación a la actora, el ejecutado puede recobrar el bien dentro de los 6 meses desde la adjudicación judicial pagando deuda, intereses y costas.'
      }
    ]
  },

  'a-cau': {
    eyebrow: 'ZOOM INTERNO · APREMIO · ART. 250 INC. II CPCCyT',
    title: 'Embargo Preventivo Previo y Regla de Caducidad (3 sub-etapas)',
    subtitle: 'Regla general = 6 meses desde la traba; PERO con recursos administrativos se estira hasta 6 meses DESPUÉS de firme la vía administrativa.',
    pdfPage: 45,
    steps: [
      {
        num: 1, actor: 'Ente / Recaudador',
        title: 'Pedido Cautelar con Certificación',
        desc: 'Sin cumplir requisitos del art. 112 (no acredita peligro en la demora ni contracautela).',
        art: 'Art. 250 II CPCCyT',
        nextPlazo: '2 días', nextFam: 'express',
        nextTrigger: 'Desde la presentación del pedido cautelar'
      },
      {
        num: 2, actor: 'Juez Tributario',
        title: 'Resolución Cautelar',
        desc: 'Despacha embargo preventivo (cuentas bancarias vía oficio BCRA; Inhibición General desde el inicio del juicio sin art. 112).',
        art: 'Art. 250 II CPCCyT',
        nextPlazo: '6 meses', nextFam: 'largo',
        nextTrigger: 'Desde la traba de la medida (si no se inicia juicio de apremio)'
      },
      {
        num: 3, actor: 'Automática',
        title: 'Caducidad Automática',
        desc: 'Si no se promueve el apremio en 6 meses desde la traba, la medida caduca automáticamente.',
        art: 'Art. 250 II CPCCyT'
      }
    ],
    branches: [
      {
        kind: 'warn', title: '⚡ Excepción por recursos en sede administrativa (art. 250 II)',
        plazo: '6 m. tras firmeza', fam: 'largo',
        text: 'Si el contribuyente planteó recursos administrativos, la caducidad se extiende hasta 6 meses POSTERIORES a que quede firme la resolución que agote la vía administrativa.'
      }
    ]
  },

  'a-ter': {
    eyebrow: 'ZOOM INTERNO · APREMIO · ARTS. 254, 258 Y 261 CPCCyT',
    title: 'Embargos, Sustitución, Terceros y Dinero Embargado (4 reglas)',
    subtitle: 'Cada incidencia tiene su propia regla de vista, apelación y efecto suspensivo.',
    pdfPage: 50,
    steps: [
      {
        num: 1, actor: 'Art. 254',
        title: 'Orden de Embargo',
        desc: '1° bienes que ofrezca el ejecutado (si son suficientes) → 2° los que denuncie el actor → 3° los que seleccione el Oficial de Justicia.',
        art: 'Art. 254 CPCCyT',
        nextPlazo: 'Incidentes', nextFam: 'paso'
      },
      {
        num: 2, actor: 'Ejecutado (art. 258 II–IV)',
        title: 'Sustitución / Limitación',
        desc: 'Con vista al actor, SALVO depósito de dinero en efectivo suficiente (sustituye SIN vista). Apelación abreviada: ampliación sin suspensivo; demás con suspensivo.',
        art: 'Art. 258 II–IV CPCCyT',
        nextPlazo: 'Tercero: 5 d.', nextFam: 'corto',
        nextTrigger: 'Vista a las partes ante pedido de tercero perjudicado'
      },
      {
        num: 3, actor: 'Tercero (art. 258 V)',
        title: 'Levantamiento por Tercero',
        desc: 'Previa vista de 5 días. Si el juez rechaza el levantamiento, es INAPELABLE (el tercero debe iniciar tercería).',
        art: 'Art. 258 V CPCCyT',
        nextPlazo: 'Sent. firme', nextFam: 'paso',
        nextTrigger: 'Firme la sentencia con dinero embargado'
      },
      {
        num: 4, actor: 'Juez (art. 261)',
        title: 'Pago Inmediato (Dinero)',
        desc: 'Firme la sentencia, se practica liquidación, vista a partes y pago inmediato al actor (sin subasta).',
        art: 'Art. 261 CPCCyT'
      }
    ]
  },

  // =======================================================================
  // 7. PROCESO LABORAL (CPL LEY 2144 / 9109 · LEYES 8990, 9017, 26.844 · M2 PÁGS. 70–86)
  // =======================================================================
  'l-prev': {
    eyebrow: 'ZOOM INTERNO · LABORAL · LEYES 8990 Y 9017 (M2 PÁGS. 76–77)',
    title: 'Dos Instancias Administrativas Previas (según tipo de reclamo)',
    subtitle: '«Sin acuerdo» aplica solo a la OCL (despido). En accidentes con ART se agota Comisión Médica SRT; sin ART o en negro va DIRECTO al empleador.',
    pdfPage: 76,
    steps: [
      {
        num: 1, actor: 'Despido (Ley 8990)',
        title: 'OCL — Conciliación Obligatoria',
        desc: 'Órgano descentralizado de la Subsecretaría de Trabajo (Poder Ejecutivo). Abogados conciliadores. Si acuerdan → homologación adm. (evita juicio).',
        art: 'Ley Prov. 8990 · M2 pág. 76',
        nextPlazo: 'O bien (según caso)', nextFam: 'paso',
        nextTrigger: 'Vías alternativas: Despido → OCL · Accidente/Enf. → SRT'
      },
      {
        num: 2, actor: 'Accidentes / Enf. (Ley 9017)',
        title: 'Comisión Médica SRT (CM N° 4 / N° 27)',
        desc: 'Obligatoria antes de demandar a la ART por accidentes (en ocasión o in itínere) y enfermedades profesionales. CM N° 4 (Mendoza), CM N° 27 (San Rafael), deleg. San Martín y Tunuyán.',
        art: 'Ley Prov. 9017 / 27.348 · M2 pág. 76'
      }
    ],
    bridge: {
      plazo: 'Habilita juicio', fam: 'paso',
      trigger: 'Con certificado de fracaso OCL o agotada la vía de Comisión Médica SRT',
      nextNodeId: 'l-dem',
      nextTitle: 'Demanda en MECLA',
      why: 'Se inicia el proceso ordinario laboral ante las 12 Cámaras del Trabajo.'
    },
    branches: [
      {
        kind: 'ok', title: '⚡ Bypass directo SIN Comisión Médica SRT (M2 pág. 76)',
        text: 'Si el empleador NO tiene ART contratada o la relación laboral NO está registrada, el trabajador dirige su reclamo directamente contra su empleador.'
      },
      {
        kind: 'warn', title: '🏠 Servicio Doméstico (Ley 26.844) y Empleo Público',
        text: 'Casas particulares: tras fracaso en OCL resuelve la Subsecretaría de Trabajo (Cámara Laboral solo apela). Empleo Público provincial: agotada vía adm. → directo a SCJM.'
      }
    ]
  },

  'l-dem': {
    eyebrow: 'ZOOM INTERNO · LABORAL · M2 PÁGS. 74, 80 Y 84',
    title: 'De MECLA a la Notificación de la Demanda (4 sub-etapas)',
    subtitle: '¡Trampa de disparador! Los 8 días hábiles para contestar NO corren desde MECLA, sino recién desde la notificación al demandado en domicilio real o social.',
    pdfPage: 84,
    steps: [
      {
        num: 1, actor: 'Trabajador (opcional)',
        title: 'Poder Apud Acta Gratuito',
        desc: 'Otorgado ante Secretario de MECLA de cada circunscripción, válido solo para 1 juicio determinado (alternativa: firma conjunta con abogado o poder notarial).',
        art: 'M2 pág. 74',
        nextPlazo: 'Ingreso', nextFam: 'paso'
      },
      {
        num: 2, actor: 'Actora → MECLA',
        title: 'Demanda Escrita y Sorteo',
        desc: 'MECLA sortea entre 12 Cámaras (7 en 1ª, 2 en 2ª, 2 en 3ª, 1 en 4ª). Excepción 4ª Circ.: hay 1 sola Cámara → remite directo SIN sorteo.',
        art: 'M2 págs. 80 y 84',
        nextPlazo: 'Control inicial', nextFam: 'paso'
      },
      {
        num: 3, actor: 'Cámara Laboral',
        title: 'Control Formal y Pedidos Urgentes',
        desc: 'Controla datos del actor, personería, domicilio del demandado (evitando nombres de fantasía) y resuelve medidas inaudita parte (embargos/autosatisfactivas) ANTES de notificar.',
        art: 'M2 pág. 84',
        nextPlazo: 'Traslado', nextFam: 'paso'
      },
      {
        num: 4, actor: 'Cámara → Demandado',
        title: 'Decreto de Traslado y Cédula',
        desc: 'Notificación de la demanda en el domicilio real o social del demandado. Recién aquí arranca el reloj de 8 días hábiles.',
        art: 'M2 págs. 80 y 84'
      }
    ],
    bridge: {
      plazo: '8 días hábiles', fam: 'corto',
      trigger: 'DESPUÉS de notificada la demanda en domicilio real o social del demandado',
      nextNodeId: 'l-con',
      nextTitle: 'Contestación y Traslado (3 d. actor)',
      why: 'El demandado (empleador o ART) contesta por escrito y ofrece toda su prueba.'
    }
  },

  'l-con': {
    eyebrow: 'ZOOM INTERNO · LABORAL · M2 PÁGS. 80 Y 84–85',
    title: 'Contestación (8 días hábiles) y Traslado a la Actora (3 días)',
    subtitle: 'Aclaración clave: los 3 días NO son el plazo para fijar la Audiencia Inicial, sino el plazo que tiene la ACTORA para responder el traslado de la contestación.',
    pdfPage: 85,
    steps: [
      {
        num: 1, actor: 'Empleador o ART',
        title: 'Contestación Escrita de Demanda',
        desc: 'Contesta hechos, opone defensas y ofrece toda la prueba por escrito.',
        badge: '8 días hábiles', badgeFam: 'corto',
        badgeTrigger: 'Posteriores a la notificación de la demanda en domicilio real/social',
        art: 'CPL · M2 págs. 80 y 84',
        nextPlazo: 'Control', nextFam: 'paso'
      },
      {
        num: 2, actor: 'Cámara Laboral',
        title: 'Control de Tempestividad y Forma',
        desc: 'Verifica personería, datos y presentación dentro de los 8 días hábiles.',
        art: 'M2 pág. 85',
        nextPlazo: '3 días', nextFam: 'express',
        nextTrigger: 'Desde el traslado de la contestación conferido por el tribunal'
      },
      {
        num: 3, actor: 'Actora',
        title: 'Respuesta al Traslado (3 días)',
        desc: 'La actora contesta argumentos/documental introducidos en la contestación de demanda.',
        art: 'CPL · M2 pág. 85'
      }
    ],
    bridge: {
      plazo: 'Audiencia Inicial', fam: 'paso',
      trigger: 'Cumplidos contestación y traslado de 3 días (en accidentes, puede anticiparse pericia médica)',
      nextNodeId: 'l-aud',
      nextTitle: 'Inicial → Prueba → Vista de Causa',
      why: 'Con la litis trabada, el tribunal celebra la Audiencia Inicial obligatoria e indelegable.'
    }
  },

  'l-aud': {
    eyebrow: 'ZOOM INTERNO · LABORAL · M2 PÁGS. 80–82 Y 85–86',
    title: 'De la Audiencia Inicial a la Vista de Causa y Alegatos (5 sub-etapas)',
    subtitle: 'Dato oficial 2025 (M2 pág. 86): cerca del 70% de los juicios ordinarios laborales termina antes por sentencia homologatoria de acuerdo.',
    pdfPage: 85,
    steps: [
      {
        num: 1, actor: 'Perito Médico (solo accidentes)',
        title: 'Pericia Médica Anticipada (opcional)',
        desc: 'En accidentes/enfermedades profesionales puede adelantarse ANTES de la Audiencia Inicial para facilitar conciliación.',
        art: 'CPL · M2 pág. 85',
        nextPlazo: 'Previa a Inicial', nextFam: 'paso'
      },
      {
        num: 2, actor: 'Juez (indelegable) y Partes',
        title: 'Audiencia Inicial Obligatoria',
        desc: 'Cierra etapa introductoria: intenta conciliación (si acuerdan → sentencia homologatoria) y, si no, fija hechos y admite/rechaza prueba.',
        art: 'M2 págs. 80 y 85',
        nextPlazo: 'Impulso art. 19', nextFam: 'paso',
        nextTrigger: 'Desde admitida la prueba en Audiencia Inicial'
      },
      {
        num: 3, actor: 'Partes + Tribunal',
        title: 'Período Probatorio Escrito',
        desc: 'Impulso procesal COMPARTIDO (art. 19 CPL ref. 2018; antes de oficio): documental, oficios/informes y pericias.',
        art: 'Art. 19 CPL · M2 págs. 81 y 85',
        nextPlazo: 'Prueba escrita OK', nextFam: 'paso',
        nextTrigger: 'Una vez producida toda la prueba escrita admitida'
      },
      {
        num: 4, actor: 'Cámara (1 o 3 jueces)',
        title: 'Audiencia de Vista de Causa (Oral)',
        desc: 'Prueba oral concentrada: absolución de posiciones (partes) y declaraciones testimoniales (terceros no familiares).',
        art: 'M2 págs. 81 y 86',
        nextPlazo: 'Último testigo', nextFam: 'paso',
        nextTrigger: 'Rendida toda la prueba oral en la misma Vista de Causa'
      },
      {
        num: 5, actor: 'Abogados de las Partes',
        title: 'Período Discusorio (Alegatos)',
        desc: 'Valoración oral de la prueba rendida (M2 no fija plazo en minutos en Laboral).',
        art: 'M2 pág. 82'
      }
    ],
    bridge: {
      plazo: 'Instancia única', fam: 'paso',
      trigger: 'Finalizado el debate de la Vista de Causa',
      nextNodeId: 'l-sen',
      nextTitle: 'Sentencia → Recurso Extraord. SCJM',
      why: 'No existe 2ª instancia ordinaria (aun cuando resuelva un solo juez en sala unipersonal).'
    }
  },

  'l-sen': {
    eyebrow: 'ZOOM INTERNO · LABORAL · M2 PÁGS. 73–75 Y 86 · LEY 9423 ART. 7',
    title: 'Sentencia de Instancia Única, Costas y Recurso ante SCJM (3 bloques)',
    subtitle: 'El trabajador inicia gratis y, aunque pierda en costas, queda exento de Tasa de Justicia.',
    pdfPage: 86,
    steps: [
      {
        num: 1, actor: 'Cámara Laboral (3 o 1 juez)',
        title: 'Sentencia de Instancia Única',
        desc: 'Colegiada de 3 jueces (1 preopinante + 2 adhesión/disidencia; mayoría 2/3) o sala unipersonal de 1 juez.',
        art: 'M2 pág. 86',
        nextPlazo: 'Costas', nextFam: 'paso'
      },
      {
        num: 2, actor: 'Régimen de Gratuidad',
        title: 'Costas y Tasa de Justicia',
        desc: 'Inicio gratuito para ambos. Si pierde en costas: trabajador paga honorarios, Derecho Fijo y Aportes Ley 5059 pero EXENTO de Tasa de Justicia; empleador/ART pagan todo.',
        art: 'M2 págs. 73–74',
        nextPlazo: 'Directo SCJM', nextFam: 'paso',
        nextTrigger: 'Contra sentencia definitiva de Cámara (sin 2ª instancia ordinaria)'
      },
      {
        num: 3, actor: 'SCJM (Sala de 3 Ministros)',
        title: 'Recurso Extraordinario Provincial',
        desc: 'Resuelto por Sala sorteada de 3 ministros (art. 7 Ley 9423).',
        art: 'Ley 9423 art. 7 · M2 págs. 74–75'
      }
    ]
  },

  // =======================================================================
  // 8. FUERO DE FAMILIA Y VIOLENCIA FAMILIAR (LEY 9120 / 9609 · M2 PÁGS. 63–70)
  // =======================================================================
  'f-1ra': {
    eyebrow: 'ZOOM INTERNO · FAMILIA · LEY 9120 + REFORMA LEY 9609 (2025) · M2 PÁGS. 64–70',
    title: 'Dentro de 1ª Instancia de Familia: Ecosistema, 4 Procesos e Intervenciones',
    subtitle: 'Los 4 tipos de proceso y la intervención de MPF, MPD, Asesoría de NNA (art. 103 CCCN) y Abogado del Niño ocurren DENTRO de 1ª instancia (no en Cámara).',
    pdfPage: 64,
    steps: [
      {
        num: 1, actor: 'Iurix Flex (único fuero)',
        title: 'Ingreso Digital y Órgano Departamental',
        desc: 'Portal de Gestión → Iurix Flex (Ac. 30.171) + Agenda Electrónica + SINEJ. GEJUAF (Gran Mza, San Rafael, San Martín, Tunuyán), Unipersonales (Lavalle, Malargüe, Alvear, Rivadavia, Tupungato, San Carlos) o Paz con competencia familiar (2ª/3ª Circ.).',
        art: 'Ac. 30.171 · M2 págs. 64–65, 69–70',
        nextPlazo: '4 estructuras', nextFam: 'paso'
      },
      {
        num: 2, actor: 'Juez de Familia',
        title: '4 Procesos (Ley 9120 + Ley 9609)',
        desc: 'Ordinario por audiencias, Abreviado, Urgente y Especiales (ej. adopción vía RPA arts. 9–11). Reforma Ley 9609 (feb. 2025): agiliza adopciones, notificaciones tecnológicas y derechos NNA.',
        art: 'Ley 9120 y Ley 9609 · M2 pág. 69',
        nextPlazo: 'Participación', nextFam: 'paso'
      },
      {
        num: 3, actor: 'MPF · MPD · Pupilar · NNA',
        title: 'Intervenciones Necesarias y NNA',
        desc: 'Fiscalías Civiles (MPF), Co-defensores (MPD) y Asesorías NNA/Cap. Restringida (art. 103 CCCN). NNA: derecho a ser oído y Abogado del Niño (Registro SCJ Res. Pres. 35.565). Auxiliares: CAI, RPA, Abogados Ad-Hoc pagos por el PJ.',
        art: 'Art. 103 CCCN · M2 págs. 65–69'
      }
    ],
    bridge: {
      plazo: 'Apelación', fam: 'paso',
      trigger: 'Contra resoluciones recurribles de 1ª instancia',
      nextNodeId: 'f-cam',
      nextTitle: 'Cámara de Familia → SCJM',
      why: '2ª instancia en Cámara de Familia y Violencia Familiar; luego Recurso Extraordinario ante SCJM.'
    }
  },

  'f-cam': {
    eyebrow: 'ZOOM INTERNO · FAMILIA · M2 PÁG. 64 · LEY 9423',
    title: 'Instancias Recursivas en Familia (2 escalones)',
    subtitle: 'A diferencia de Laboral, Familia SÍ tiene doble instancia ordinaria antes de llegar a la SCJM.',
    pdfPage: 64,
    steps: [
      {
        num: 1, actor: 'Cámara de Familia y VF',
        title: '2ª Instancia — Apelación',
        desc: 'Revisa decisiones apelables de los Juzgados de Familia de 1ª instancia.',
        art: 'M2 pág. 64',
        nextPlazo: 'Rec. Extraord.', nextFam: 'paso',
        nextTrigger: 'Contra sentencia definitiva de Cámara'
      },
      {
        num: 2, actor: 'SCJM (Sala de 3 Ministros)',
        title: 'Recurso Extraordinario Provincial',
        desc: 'Sala sorteada de 3 ministros conforme art. 7 Ley 9423.',
        art: 'Ley 9423 art. 7'
      }
    ]
  },

  'f-vu1': {
    eyebrow: 'ZOOM INTERNO · VIOLENCIA FAMILIAR · LEY 9120 / 26.485 / 8.225 (M2 PÁG. 66 · M4 PÁG. 6)',
    title: 'Ruta Urgente de Violencia Familiar (SIN Mediación)',
    subtitle: '¡Ojo con la secuencia! Las medidas urgentes de protección NO deben demorarse esperando dictamen previo del CAI: el CAI asiste a requerimiento del juez.',
    pdfPage: 66,
    steps: [
      {
        num: 1, actor: 'Víctima / Denunciante',
        title: 'Pedido Urgente (Bypass Mediación)',
        desc: 'Violencia Familiar está excluida de la mediación previa del art. 23 Ley 9120. Patrocinio gratuito: Co-defensores MPD o Abogados Ad-Hoc (Ley 8.653, pagos por el PJ).',
        art: 'Ley 9120 · M2 págs. 65–67',
        nextPlazo: 'Inmediato', nextFam: 'express',
        nextTrigger: 'Ingresada la denuncia/pedido urgente'
      },
      {
        num: 2, actor: 'Juez de Familia',
        title: 'Medidas Urgentes de Protección',
        desc: 'Prohibición de acercamiento, exclusión del hogar y/o Monitoreo Electrónico (Ley 8.931) sin esperar dictamen previo.',
        art: 'Leyes 26.485, 8.225 y 8.931 · M4 pág. 6',
        nextPlazo: 'A pedido juez', nextFam: 'paso'
      },
      {
        num: 3, actor: 'CAI (Equipo Especializado VF)',
        title: 'Evaluación Interdisciplinaria',
        desc: 'Medicina, psicología y trabajo social del CAI (SCJ) asisten a requerimiento del magistrado para seguimiento y evaluación de riesgo.',
        art: 'M2 pág. 66'
      }
    ]
  },

  // =======================================================================
  // 9. PENAL COMÚN Y JUICIO POR JURADOS (LEY 6730 / 9040 / 9106 · M2 PÁGS. 87–101)
  // =======================================================================
  'pe-ipp': {
    eyebrow: 'ZOOM INTERNO · PENAL COMÚN · M2 PÁGS. 87–95 (GRÁFICO PÁG. 95)',
    title: 'Dentro de la IPP y Control de Garantías del JPC (4 sub-etapas)',
    subtitle: 'El control de garantías del JPC NO es solo posterior a la IPP: acompaña DURANTE toda la investigación (allanamientos, comunicaciones, prisión preventiva).',
    pdfPage: 95,
    steps: [
      {
        num: 1, actor: 'MPF (Fiscal)',
        title: 'Inicio y Dirección de la IPP',
        desc: 'El Fiscal dirige la investigación como titular de la acción penal pública; defensa técnica garantizada desde el primer acto.',
        art: 'M2 págs. 90 y 93',
        nextPlazo: 'Imputación', nextFam: 'paso'
      },
      {
        num: 2, actor: 'MPF / Defensa',
        title: 'Imputación y Defensa Material',
        desc: 'El fiscal formula imputación; el imputado goza de defensa material y derecho a guardar silencio.',
        art: 'M2 págs. 90 y 93',
        nextPlazo: 'Durante IPP', nextFam: 'paso'
      },
      {
        num: 3, actor: '7 JPC (Garantías)',
        title: 'Control Jurisdiccional Durante la IPP',
        desc: '7 JPC (2 en 1ª, 3 en 2ª, 1 en 3ª, 1 en 4ª): autoriza allanamientos fundados, intervención de datos/comunicaciones, prisión preventiva (excepcional) y nulidades.',
        art: 'M2 págs. 90–91 y 95',
        nextPlazo: 'Si hay mérito', nextFam: 'paso'
      },
      {
        num: 4, actor: 'MPF (Fiscal)',
        title: 'Acusación Fiscal',
        desc: 'Con elementos suficientes, formula acusación abriendo el control de etapa intermedia ante JPC.',
        art: 'M2 pág. 93'
      }
    ],
    bridge: {
      plazo: 'Etapa intermedia', fam: 'paso',
      trigger: 'Formulada la acusación fiscal',
      nextNodeId: 'pe-ogap',
      nextTitle: 'Control JPC + OGAP (soporte) → Elevación',
      why: 'La elevación a juicio bifurca: 6 delitos consumados Ley 9106 → Jurados; resto → TPC.'
    }
  },

  'pe-ogap': {
    eyebrow: 'ZOOM INTERNO · PENAL COMÚN · LEY 9040 · M2 PÁGS. 94–96 Y 100–101',
    title: 'Etapa Intermedia (JPC), Rol Transversal de OGAP y Bifurcación a Juicio',
    subtitle: 'OGAP NO es una instancia jurisdiccional intermedia: es la oficina administrativa transversal que gestiona audiencias, salas, Colegio de Jueces y videograbación para JPC y TPC.',
    pdfPage: 94,
    steps: [
      {
        num: 1, actor: 'JPC (Garantías)',
        title: 'Control de Acusación / Salidas',
        desc: 'Audiencia oral para controlar la acusación, resolver suspensión de juicio a prueba, abreviados o elevar a juicio.',
        art: 'M2 págs. 88 y 94',
        nextPlazo: 'Soporte transversal', nextFam: 'paso'
      },
      {
        num: 2, actor: 'OGAP (Ley 9040)',
        title: 'Gestión Administrativa (Administrador)',
        desc: 'Agenda Electrónica, salas, asignación/reemplazo en Colegio de Jueces, traslados y videograbación Teams/Kenos (Ac. 32.182: presencial/virtual/mixta).',
        art: 'Ley 9040 · Ac. 32.182 · M2 págs. 94 y 100–101',
        nextPlazo: 'Elevación', nextFam: 'paso',
        nextTrigger: 'Resuelta la elevación a juicio oral'
      },
      {
        num: 3, actor: 'Bifurcación legal',
        title: 'Juicio Técnico (TPC) vs. Jurados',
        desc: 'Si es alguno de los 6 delitos CONSUMADOS de Ley 9106 (+ conexos) → Juicio por Jurados (Carril B). Resto de los delitos → debate técnico ante TPC (4 TPC; 4ª Circ. usa TPC de 1ª).',
        art: 'Ley 9106 · M2 págs. 95–96'
      }
    ],
    branches: [
      {
        kind: 'warn', title: '📌 Apelaciones Penales en Audiencia Oral (OAP · art. 47 Ley 6730 ref. Ley 9735)',
        text: 'Las apelaciones contra resoluciones de Garantías, Ejecución y JPC se sortean por las Oficinas de Apelaciones Penales (OAP) entre jueces de TPC en coordinación con OGAP.'
      }
    ]
  },

  'ju-sor': {
    eyebrow: 'ZOOM INTERNO · JUICIO POR JURADOS · GRÁFICOS OFICIALES M2 PÁG. 97',
    title: 'De la Elevación al Sorteo Final de 12+4 Jurados (5 sub-fases oficiales)',
    subtitle: '¡Aclaración clave! Las «4 recusaciones sin causa» ocurren DENTRO del Desarrollo del Voir Dire, ANTES del Sorteo Final de 12 titulares + 4 suplentes.',
    pdfPage: 97,
    steps: [
      {
        num: 1, actor: 'Juez y Partes',
        title: 'Audiencia Preliminar',
        desc: 'Previa al sorteo en los 6 delitos consumados de Ley 9106 (arts. 79, 79/41 bis, 80, 124, 165 y 166 inc. 1 CP + conexos).',
        art: 'Gráfico 1 M2 pág. 97',
        nextPlazo: 'Finalizada Prelim.', nextFam: 'paso',
        nextTrigger: 'Luego de finalizada la Audiencia Preliminar'
      },
      {
        num: 2, actor: 'Oficina Central de Jurados',
        title: 'Sorteo de 48 (o 96) Ciudadanos',
        desc: 'Del listado principal anual (padrón electoral; carga pública, 18–75 años).',
        art: 'M2 págs. 96–97',
        nextPlazo: 'Voir Dire', nextFam: 'paso'
      },
      {
        num: 3, actor: 'Juez Técnico',
        title: 'Voir Dire · Inicio y Filtro Legal',
        desc: 'Con los 48 (o 96) presentes, el juez informa el propósito y verifica requisitos, incompatibilidades e inhabilidades (arts. 4 y 5 Ley 9106).',
        art: 'Gráfico 2 M2 pág. 97',
        nextPlazo: 'Recusaciones', nextFam: 'paso'
      },
      {
        num: 4, actor: 'Fiscalía y Defensa',
        title: 'Voir Dire · Desarrollo (CON y 4 SIN causa)',
        desc: 'Las partes interrogan a los candidatos, plantean recusaciones CON causa y ejercen hasta 4 recusaciones SIN causa cada parte.',
        badge: 'Hasta 4 sin causa', badgeFam: 'corto',
        art: 'Gráfico 2 M2 pág. 97',
        nextPlazo: 'Sorteo Final', nextFam: 'paso',
        nextTrigger: 'Resueltas todas las recusaciones y excusaciones'
      },
      {
        num: 5, actor: 'En audiencia',
        title: 'Sorteo Final: 12 Titulares + 4 Suplentes',
        desc: 'Sorteo final entre los candidatos presentes respetando estricta PARIDAD DE GÉNERO.',
        badge: '12 + 4 (paridad)', badgeFam: 'medio',
        art: 'Gráfico 2 M2 pág. 97'
      }
    ],
    bridge: {
      plazo: 'Debate Oral', fam: 'paso',
      trigger: 'Finalizada la selección y sorteados los 12 titulares + 4 suplentes',
      nextNodeId: 'ju-deb',
      nextTitle: 'Debate Oral (6 pasos oficiales M2 pág. 98)',
      why: 'Comienza con Juramento e Instrucciones Generales del juez técnico al jurado.'
    }
  },

  'ju-deb': {
    eyebrow: 'ZOOM INTERNO · JUICIO POR JURADOS · GRÁFICO OFICIAL M2 PÁG. 98',
    title: 'Los 6 Pasos Obligatorios del Debate Oral con Jurados',
    subtitle: 'Regla de hierro de M2 pág. 98: durante la prueba, NI el juez NI el jurado pueden hacer preguntas a testigos (el juez solo resuelve objeciones).',
    pdfPage: 98,
    steps: [
      {
        num: 1, actor: 'Juez Técnico → Jurados',
        title: 'Juramento e Instrucciones Generales',
        desc: 'Los 12 titulares + 4 suplentes juran y reciben reglas generales del debate.',
        art: 'Gráfico M2 pág. 98',
        nextPlazo: 'Paso 2', nextFam: 'paso'
      },
      {
        num: 2, actor: '1° Fiscalía · 2° Defensa',
        title: 'Alegatos de Apertura',
        desc: 'Cada parte presenta su teoría del caso en orden estricto (primero Fiscalía, luego Defensa).',
        art: 'M2 pág. 98',
        nextPlazo: 'Paso 3', nextFam: 'paso'
      },
      {
        num: 3, actor: 'Partes (Testigos/Peritos)',
        title: 'Producción de Prueba',
        desc: 'Examen directo y contraexamen. El juez SOLO resuelve objeciones; ni juez ni jurado hacen preguntas.',
        art: 'M2 pág. 98',
        nextPlazo: 'Fin prueba', nextFam: 'paso'
      },
      {
        num: 4, actor: 'Fiscalía y Defensa',
        title: 'Alegatos de Clausura',
        desc: 'Valoración final de la prueba producida y pedido concreto de veredicto.',
        art: 'M2 pág. 98',
        nextPlazo: 'Paso 5', nextFam: 'paso'
      },
      {
        num: 5, actor: 'Juez Técnico → Jurados',
        title: 'Instrucciones Finales + Formulario',
        desc: 'Explica valoración probatoria, derecho aplicable y estándar («más allá de toda duda razonable») y entrega el formulario de veredicto.',
        art: 'M2 págs. 98–99',
        nextPlazo: 'Tiempo razonable', nextFam: 'paso'
      },
      {
        num: 6, actor: '12 Jurados Titulares',
        title: 'Deliberación Secreta',
        desc: 'Los 12 titulares deliberan durante un tiempo razonable buscando UNANIMIDAD (12 de 12).',
        art: 'M2 pág. 99'
      }
    ],
    bridge: {
      plazo: '12 / 12 Unánime', fam: 'express',
      trigger: 'Al concluir la deliberación (o agotado el tiempo razonable sin unanimidad)',
      nextNodeId: 'ju-bif',
      nextTitle: '¿Veredicto? (3 salidas reales)',
      why: 'Culpable (12/12), No Culpable (12/12) o Jurado Estancado (1° vs. 2° estancamiento).'
    }
  },

  'ju-cul': {
    eyebrow: 'ZOOM INTERNO · JUICIO POR JURADOS · M2 PÁG. 99 · LEY 9423 ART. 2 INC. 3',
    title: 'Tras Veredicto Culpable (12/12): Perpetua vs. Cesura → SCJM Pleno (7)',
    subtitle: 'El jurado decide SOLO la culpabilidad; si el delito tiene pena divisible, la pena la fija el juez técnico SIN el jurado en Audiencia de Cesura.',
    pdfPage: 99,
    steps: [
      {
        num: 1, actor: 'Juez Técnico (SIN jurado)',
        title: 'Audiencia de Cesura (si NO es perpetua)',
        desc: 'Si el delito prevé prisión perpetua → sentencia directa. Si NO prevé perpetua → Audiencia de Cesura sin jurado para debatir y determinar años de pena.',
        art: 'Ley 9106 · M2 pág. 99',
        nextPlazo: 'Sentencia', nextFam: 'paso'
      },
      {
        num: 2, actor: 'Juez Técnico',
        title: 'Sentencia Condenatoria',
        desc: 'Dicta la condena conforme al veredicto unánime del jurado y la pena determinada.',
        art: 'M2 pág. 99',
        nextPlazo: 'Impugnación Defensa', nextFam: 'paso'
      },
      {
        num: 3, actor: 'SCJM en Pleno (7 Ministros)',
        title: 'Revisión por la SCJM en Pleno',
        desc: 'La impugnación de condena dictada en Juicio por Jurados la resuelve la Suprema Corte EN PLENO (7 ministros).',
        badge: 'Pleno (7)', badgeFam: 'corto',
        art: 'Art. 2 inc. 3 Ley 9423'
      }
    ],
    branches: [
      {
        kind: 'ok', title: '✅ Si el veredicto es No Culpable (12/12) → Absolución',
        text: 'Goza de protección especialmente intensa frente a su revisión (Ley 9106, M2 pág. 99).'
      },
      {
        kind: 'warn', title: '🔄 3ª salida real: Jurado Estancado (sin unanimidad 12/12)',
        text: '1.º Estancamiento → se disuelve y, si la acusación insiste, nuevo juicio ante otro jurado. 2.º Jurado estancado → ABSOLUCIÓN definitiva (M2 pág. 99).'
      }
    ]
  },

  'ju-abs': {
    eyebrow: 'ZOOM INTERNO · JUICIO POR JURADOS · M2 PÁG. 99',
    title: 'Absolución y Regla del 1.º vs. 2.º Estancamiento',
    subtitle: 'Dos caminos llegan a Absolución: veredicto unánime de No Culpable (12/12) O segundo jurado estancado.',
    pdfPage: 99,
    steps: [
      {
        num: 1, actor: '12 Jurados',
        title: 'Sin Unanimidad (1.º Estancamiento)',
        desc: 'Ej. 11–1 o 10–2 tras tiempo razonable: NO hay veredicto válido. Se disuelve el jurado.',
        art: 'M2 pág. 99',
        nextPlazo: 'Si acusa insiste', nextFam: 'paso',
        nextTrigger: 'Decisión de la acusación de continuar'
      },
      {
        num: 2, actor: 'Nuevo Jurado (12 nuevos)',
        title: '2.º Juicio por Jurados',
        desc: 'Si la acusación insiste se sortea un jurado nuevo; si vuelve a estancarse sin unanimidad → ABSOLUCIÓN definitiva.',
        art: 'M2 pág. 99'
      }
    ],
    branches: [
      {
        kind: 'ok', title: '🛡️ Veredicto Unánime de No Culpable (12/12)',
        text: 'Produce absolución inmediata con protección especialmente intensa frente a su revisión.'
      }
    ]
  },

  // =======================================================================
  // 10. PENAL JUVENIL (LEYES 27.801 Y 9735 + ANEXO CPPJ 2026 · M2 PÁGS. 102–109)
  // =======================================================================
  'pj-1': {
    eyebrow: 'ZOOM INTERNO · PENAL JUVENIL · LEY 27.801 Y CPPJ 2026 (ANEXO M2 PÁG. 109)',
    title: 'Piso de Edad (14–18 años) y las 3 Rutas Iniciales',
    subtitle: 'La punibilidad rige desde los 14 hasta las 0:00 hs del cumpleaños 18 por TODOS los delitos (incluidos leves y tentados). Todos los plazos del CPPJ son en días hábiles (art. 4).',
    pdfPage: 102,
    steps: [
      {
        num: 1, actor: 'Control de Edad',
        title: 'Verificación de Edad al Momento del Hecho',
        desc: 'Ante duda sobre la edad → presunción de menor edad / no punibilidad y norma más favorable (Ley 27.801 arts. 1–2; CPPJ art. 1).',
        art: 'M2 págs. 102–103 · CPPJ art. 1',
        nextPlazo: 'Si 14–18 años', nextFam: 'paso'
      },
      {
        num: 2, actor: 'Fiscal Penal Juvenil',
        title: 'Con Detención vs. Simple Citación',
        desc: 'Si NO requiere detención → comparecencia por simple citación (art. 36 CPPJ) con defensa técnica, padres e informe diagnóstico UMA. Si hay aprehensión → pasa a UPANA (máx. 3 hs).',
        art: 'Art. 36 CPPJ (Ley 9735)'
      }
    ],
    bridge: {
      plazo: 'Máx. 3 horas', fam: 'express',
      trigger: 'En caso de aprehensión policial → disposición exclusiva del Fiscal Penal Juvenil',
      nextNodeId: 'pj-2',
      nextTitle: 'UPANA, Imputación (12+12 hs) y DRPJ',
      why: 'El fiscal ordinario NO puede alojar al adolescente en comisaría común (art. 25 CPPJ).'
    },
    branches: [
      {
        kind: 'ok', title: '🧒 Si tiene MENOS de 14 años (No punible · arts. 92–94 CPPJ)',
        text: 'Exclusión de persecución penal: comprobación limitada del Fiscal (sin imputación ni culpabilidad) + intervención inmediata a ETI y Defensa → cese/archivo + compulsa a Justicia de Paz por responsabilidad parental.'
      }
    ]
  },

  'pj-2': {
    eyebrow: 'ZOOM INTERNO · PENAL JUVENIL · CPPJ ANEXO LEY 9735 ARTS. 25–28 Y 37–38',
    title: 'Cadena de Horas tras la Aprehensión (UPANA · Imputación · Diagnóstico UMA)',
    subtitle: 'UPANA (Min. Seguridad) tiene sedes en Godoy Cruz (ex DINAF), San Rafael, Alvear y Junín; en 4ª Circ. (sin UPANA): comisaría de adultos inevitablemente separados.',
    pdfPage: 105,
    steps: [
      {
        num: 1, actor: 'Policía → Fiscal Juvenil',
        title: 'Aprehensión y Examen Médico',
        desc: 'Aviso inmediato al Fiscal Penal Juvenil y padres/referentes + examen médico obligatorio sin dilación.',
        art: 'Art. 37 CPPJ',
        nextPlazo: 'Máx. 3 horas', nextFam: 'express',
        nextTrigger: 'Improrrogable desde aprehensión/puesta a disposición (art. 25)'
      },
      {
        num: 2, actor: 'Fiscal Penal Juvenil',
        title: 'Traslado a UPANA o Reintegro Familiar',
        desc: 'Alojamiento excepcional y transitorio en UPANA: tope MÁXIMO 12 días (nunca punitivo ni sustituto de internación, art. 26).',
        badge: 'Máx. 12 días UPANA', badgeFam: 'medio',
        art: 'Arts. 25 y 26 CPPJ · M2 pág. 105',
        nextPlazo: '12 hs (+12 hs)', nextFam: 'express',
        nextTrigger: 'Desde el momento mismo de la puesta a disposición (art. 27)'
      },
      {
        num: 3, actor: 'Fiscal Penal Juvenil',
        title: 'Imputación Formal',
        desc: 'Plazo máximo 12 horas (prorrogables fundadamente por otras 12 hs) desde la puesta a disposición.',
        art: 'Art. 27 CPPJ',
        nextPlazo: 'Máx. 3 hs → 48 hs', nextFam: 'express',
        nextTrigger: 'MPF avisa a DRPJ en 3 hs desde imputación → UMA eleva diagnóstico en 48 hs'
      },
      {
        num: 4, actor: 'DRPJ / UMA',
        title: 'Informe de Diagnóstico Situacional',
        desc: 'Operador toma contacto inmediato y eleva informe diagnóstico al Fiscal en 48 horas.',
        art: 'Art. 28 CPPJ'
      }
    ],
    bridge: {
      plazo: '5 d. req. PP / 3 d. Flag.', fam: 'corto',
      trigger: 'Desde la imputación formal ante el Juez Penal Juvenil',
      nextNodeId: 'pj-3',
      nextTitle: '7 Juzgados Penales Juveniles',
      why: 'Control de garantías, prisión preventiva, flagrancia, salidas alternativas y juicios correccionales.'
    }
  },

  'pj-3': {
    eyebrow: 'ZOOM INTERNO · PENAL JUVENIL · CPPJ ARTS. 13, 29, 32–34, 41–52 Y 63–69',
    title: 'Dentro de 1ª Instancia: IPP, Prisión Preventiva, Flagrancia y Salidas',
    subtitle: 'El Juez Penal Juvenil NO siempre eleva al Tribunal: juzga y sentencia directamente en delitos correccionales (arts. 13 y 59) y resuelve salidas alternativas.',
    pdfPage: 103,
    steps: [
      {
        num: 1, actor: 'Fiscal / Juez Juvenil',
        title: 'IPP Juvenil (3 a 12 meses)',
        desc: 'Dura 3 meses desde la imputación (+3 m. prórroga judicial; casos gravísimos/complejos: tope absoluto 12 meses). Pericia psiquiátrica obligatoria CMF (art. 32).',
        badge: '3 m. (máx. 12 m.)', badgeFam: 'largo',
        badgeTrigger: 'Desde la imputación formal (art. 29 CPPJ)',
        art: 'Arts. 29 y 32 CPPJ',
        nextPlazo: '5 d. req. PP', nextFam: 'corto',
        nextTrigger: 'Requerimiento fiscal de PP desde imputación (ampl. resuelve en 1 d. fatal +5 d.)'
      },
      {
        num: 2, actor: 'Juez Penal Juvenil',
        title: 'Audiencia Oral de Prisión Preventiva',
        desc: 'Con informe UMA y víctima citada; resolución oral inmediata. Tope PP: 3 meses desde detención efectiva (prórrogas de 3 m. hasta máx. 18 m.). Prioridad: Monitoreo / Domiciliaria. Si dicta PP → traslado inmediato de UPANA a DRPJ.',
        badge: 'PP: 3 m. (máx. 18 m.)', badgeFam: 'largo',
        art: 'Arts. 26 y 41–43 CPPJ',
        nextPlazo: 'Si Flagrancia: 3 d.', nextFam: 'express',
        nextTrigger: 'Audiencia Inicial de Flagrancia en máx. 3 d. (+3 d.) desde imputación'
      },
      {
        num: 3, actor: 'Juez Penal Juvenil',
        title: 'Flagrancia o Juicio Correccional',
        desc: 'En audiencia inicial de flagrancia está PROHIBIDO resolver juicio abreviado (arts. 62 y 63 d). Si es delito correccional → juzga y sentencia el propio Juez Penal Juvenil (arts. 13 y 59).',
        art: 'Arts. 13, 59, 62 y 63 CPPJ'
      }
    ],
    bridge: {
      plazo: 'No correccional', fam: 'paso',
      trigger: 'Si no hubo salida alternativa ni sobreseimiento y el delito es no correccional',
      nextNodeId: 'pj-4',
      nextTitle: '2 Tribunales Penales Juveniles',
      why: 'Mendoza (1ª+3ª Circ.) y San Rafael (2ª+4ª Circ.) · Debate estrictamente reservado SIN jurados.'
    },
    branches: [
      {
        kind: 'ok', title: '🤝 Salidas Alternativas (hasta apertura debate · arts. 64–69 CPPJ)',
        plazo: '1 a 3 años (prob.)', fam: 'largo',
        text: 'Criterio de oportunidad (máx. ≤6 años sin muerte/violencia grave) · Mediación SCJM (art. 67, consentimiento víctima, oposición fiscal vinculante) · Suspensión a prueba (1 a 3 años → sobreseimiento definitivo).'
      },
      {
        kind: 'warn', title: '🛡️ Medidas de Custodia / Resguardo (arts. 45–52 CPPJ) e Inimputabilidad',
        plazo: 'Convoca ≤ 2 d.', fam: 'express',
        text: 'Convocatoria de audiencia dentro de 2 d. hábiles (art. 47); prórroga/modificación en 48 hs; accesorias en 1 d.; cese automático a los 18 años (aviso 24 hs). Si pericia CMF prueba inimputabilidad → sobreseimiento + remisión a Juez de Familia (art. 34).'
      }
    ]
  },

  'pj-4': {
    eyebrow: 'ZOOM INTERNO · PENAL JUVENIL · LEY 27.801 ARTS. 11–19 · CPPJ ARTS. 12, 53–62 Y 70–75',
    title: 'Debate Reservado, Topes Punitivos y Revisión Amplia (4 sub-etapas)',
    subtitle: 'EXCLUSIÓN ABSOLUTA DE JUICIO POR JURADOS (arts. 53 y 58 CPPJ). Prohibida la prisión perpetua; tope máximo absoluto: 15 años.',
    pdfPage: 103,
    steps: [
      {
        num: 1, actor: '2 Tribunales (3 jueces)',
        title: 'Debate Oral y Reservado (SIN Jurados)',
        desc: 'Regla colegiada (+ competencia de apelación de Jueces Juveniles; unipersonal en flagrancia). Abreviado excepcional, no vinculante y vedado en audiencia inicial de flagrancia.',
        art: 'Arts. 12, 53 y 62 CPPJ',
        nextPlazo: 'Sentencia', nextFam: 'paso'
      },
      {
        num: 2, actor: 'Tribunal Penal Juvenil',
        title: 'Topes de Pena (Ley 27.801)',
        desc: 'Prohibida perpetua; MÁXIMO 15 años de privación de libertad. Reemplazo OBLIGATORIO por penas alternativas si ≤ 3 años; FACULTATIVO si > 3 a 10 años (sin muerte/violencia grave).',
        badge: 'Máx. 15 años', badgeFam: 'largo',
        art: 'Arts. 11, 12, 15 y 19 Ley 27.801',
        nextPlazo: '10 días', nextFam: 'medio',
        nextTrigger: 'Desde notificada la sentencia condenatoria (art. 73 CPPJ)'
      },
      {
        num: 3, actor: 'Adolescente / Defensa',
        title: 'Recurso de Revisión Amplia',
        desc: 'Solo contra condena, por escrito fundado. Trámite escrito; audiencia oral opcional dentro de los 10 días siguientes.',
        art: 'Arts. 71–74 CPPJ',
        nextPlazo: '5 días', nextFam: 'corto',
        nextTrigger: 'Posteriores a informes orales o vencido el plazo escrito (art. 74)'
      },
      {
        num: 4, actor: 'Tribunal Revisor / Ejecución',
        title: 'Resolución y Control de Ejecución',
        desc: 'Resuelve en 5 días. El control de ejecución de la condena corresponde al MISMO órgano que la dictó (art. 14 CPPJ).',
        art: 'Arts. 14 y 74 CPPJ'
      }
    ],
    branches: [
      {
        kind: 'warn', title: '⚖️ Reglas con coimputados adultos (arts. 57–61 CPPJ)',
        text: 'Delitos de Jurados → separación OBLIGATORIA (adultos a Jurados; joven a Tribunal Juvenil técnico). Correccionales → separación OBLIGATORIA. Juicio técnico conjunto → Tribunal mixto (2 jueces juveniles + 1 penal ordinario) con reserva estricta.'
      }
    ]
  },

  'pj-5a': {
    eyebrow: 'ZOOM INTERNO · EJECUCIÓN PENAL JUVENIL · LEY 27.801 Y CPPJ ARTS. 79–91',
    title: 'Ex COSE (Unidad de Privación de Libertad · DRPJ) y Régimen Progresivo',
    subtitle: 'Depende de DRPJ → Subsec. de Infancias (Min. Educación, Cultura, Infancias y DGE). La progresividad NO es automática: exige evolución favorable en audiencia oral.',
    pdfPage: 104,
    steps: [
      {
        num: 1, actor: 'DRPJ / Ex COSE',
        title: 'Régimen Cerrado + Supervisor',
        desc: 'Proyecto de Reintegración Social con Supervisor Especializado (entrevistas semanales, informes mensuales; al juez cada ≤ 3 meses; informe trimestral director).',
        art: 'Arts. 19 CPPJ · 23 y 34 Ley 27.801',
        nextPlazo: '1/3 condena', nextFam: 'largo',
        nextTrigger: 'Cumplido 1/3 de la condena con evolución favorable (art. 89)'
      },
      {
        num: 2, actor: 'Juez de Ejecución (mismo órgano)',
        title: 'Semiabierto / Salidas Programadas',
        desc: 'Progresión controlada en audiencia oral. Si se deniega, reconsideración en plazo ≤ 3 meses (art. 90 CPPJ).',
        art: 'Arts. 89 y 90 CPPJ',
        nextPlazo: '1/2 condena', nextFam: 'largo',
        nextTrigger: 'Cumplida la mitad de la condena (art. 89)'
      },
      {
        num: 3, actor: 'Centro Abierto (art. 84)',
        title: 'Régimen Abierto / Egreso Progresivo',
        desc: 'Transición socioeducativa hacia la vida en comunidad.',
        art: 'Arts. 84 y 89 CPPJ',
        nextPlazo: '2/3 condena', nextFam: 'largo',
        nextTrigger: 'Cumplidos 2/3 (con pericia favorable, conformidad MPF y opinión víctima)'
      },
      {
        num: 4, actor: 'Juez + Supervisor',
        title: 'Sustitución del Remanente y Extinción',
        desc: 'Sustitución por penas alternativas (domiciliaria supervisada o libertad asistida, art. 91). Al finalizar → Informe Final → extinción total (art. 79).',
        art: 'Arts. 79 y 91 CPPJ · 19 Ley 27.801'
      }
    ],
    branches: [
      {
        kind: 'warn', title: '🎂 Al cumplir 18 años durante la internación (art. 81 CPPJ / art. 30 Ley 27.801)',
        text: 'Se gestiona traslado a establecimiento de mayores en sector diferenciado; puede permanecer hasta fin de año calendario si conviene a su educación o salud.'
      }
    ]
  },

  'pj-5b': {
    eyebrow: 'ZOOM INTERNO · EJECUCIÓN PENAL JUVENIL · LEY 9735 ART. 6 · LEY 27.801 ARTS. 12–15',
    title: 'Medidas Alternativas (UMA · DRPJ) y Audiencia de Incumplimiento',
    subtitle: 'Ley 9735 art. 6 la organiza como Unidad de Medidas Alternativas (UMA: Guardia 24/365, Abordaje en Territorio y Dispositivo Residencial abierto) bajo Min. Educación/Infancias.',
    pdfPage: 105,
    steps: [
      {
        num: 1, actor: 'UMA (DRPJ · Min. Educación)',
        title: 'Ejecución de Penas Alternativas (art. 12)',
        desc: 'Amonestación, prohibición de contacto, servicios comunitarios, reparación, monitoreo, etc. Tope general: 3 años (incs. b–g, art. 15 Ley 27.801).',
        badge: 'Tope 3 años', badgeFam: 'largo',
        art: 'Arts. 12 y 15 Ley 27.801',
        nextPlazo: 'Si incumple', nextFam: 'paso',
        nextTrigger: 'Informe inmediato del Supervisor Especializado (art. 56 CPPJ)'
      },
      {
        num: 2, actor: 'Órgano Condenante',
        title: 'Audiencia Oral Contradictoria (art. 56)',
        desc: 'Excepción a la inmutabilidad de la pena: el juez puede (a) readecuar, (b) intensificar, o (c) revocar e imponer pena privativa de libertad efectiva.',
        art: 'Art. 56 CPPJ'
      }
    ]
  }
};
