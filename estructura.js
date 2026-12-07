'use strict';

(function () {
  const PDF_M1 = 'biblioteca/2026/programa/Concurso-Ingreso-2026-SCJM-Modulo-1-Organizacion-del-Estado-Material-de-Estudio.pdf';
  const PDF_M2 = 'biblioteca/2026/programa/Concurso-Ingreso-2026-SCJM-Modulo-2-El-Poder-Judicial-de-Mendoza-Material-de-Estudio.pdf';
  const PDF_9423 = 'biblioteca/2026/referencias/Ley-9423.pdf';

  const NODE_DATA = {
    scjm: {
      badge: 'Cúpula · Art. 143–144 C.M. · Ley 9423 · M1 págs. 26–30',
      title: 'Suprema Corte de Justicia de Mendoza (SCJM)',
      items: [
        ['Composición y asiento (art. 143 C.M. y art. 1 Ley 9423)', 'Mínimo 7 miembros (sin límite máximo en la C.M.; la Ley 9423 fija 7 ministros) + 1 Procurador General. Competencia en toda la provincia con asiento en la Ciudad de Mendoza. Designación: Gobernador con acuerdo del Senado.'],
        ['1) Función Administrativa y de Superintendencia', 'Cabeza del Poder Judicial: facultades disciplinarias sobre magistrados, funcionarios y empleados; dicta Reglamento Interno y General; nombra empleados; otorga licencias y ferias; lleva matrícula de abogados, escribanos, procuradores y peritos; ejerce «jurisdicción voluntaria» (sucesiones, partidas, certificaciones).'],
        ['2) Función Jurisdiccional (art. 144 C.M. y art. 2 Ley 9423)', 'Inconstitucionalidad (originaria o apelación); conflictos entre poderes públicos, tribunales o municipalidades; causas contencioso-administrativas en única instancia; juicio por jurados; incidencia colectiva; pena capital en pleno y reducción de penas; jurisdicción exclusiva en régimen interno de cárceles; recursos y queja por retardo.'],
        ['3) Función Dirimente (M1 pág. 29)', 'Naturaleza prudencial (NO jurisdiccional): busca resolver conflictos de modo gradual sin arbitrariedad y aplicando sus decisiones bajo el criterio de buena fe.'],
        ['Soporte Interno (art. 11 Ley 9423)', 'Cuenta con 2 Secretarías Judiciales (una de competencia originaria y otra de apelación/revisión extraordinaria), una Oficina de Gestión instrumental y el/la Administrador/a General.']
      ],
      trap: 'A diferencia de la CSJN (la CN no fija número; Ley 26.183 fija 5), la Constitución de Mendoza SÍ fija un mínimo de 7 miembros. Los reglamentos salen como Acordadas y los actos particulares como Resoluciones (ambos en Boletín Oficial, art. 6 Ley 9423).',
      links: [
        { label: 'PDF M1 pág. 28 ↗', href: PDF_M1 + '#page=28' },
        { label: 'Ley 9423 completa ↗', href: PDF_9423 },
        { label: 'Hoja de Oro M1 ↗', href: 'hoja-de-oro.html#mod1' }
      ]
    },
    salas: {
      badge: 'Salas (Ley 9423) · Ingreso y Remoción · M1 págs. 27–30',
      title: 'Pleno, Colegio de Jueces, Sala Administrativa y Remoción',
      items: [
        ['¿Cómo se dividen los 7 Ministros? (Ley 9423)', 'La Ley 9423 derogó la vieja Ley 4.969 (donde existían Sala I Civil/Comercial y Sala II Penal/Laboral fijas). Hoy los 7 ministros trabajan en 3 modalidades: en Pleno (los 7), en Colegio de Jueces/zas (salas sorteadas de 3) y en la Sala Administrativa (3 autoridades).'],
        ['Sala Administrativa — «Sala Tercera» (arts. 3–6 Ley 9423 y M1 pág. 27)', 'Integrada por la Presidencia + Vicepresidencia 1ª + Vicepresidencia 2ª (duran 2 años, reelegibles; Presidencia elegida por 2/3 en 2 rondas o mayoría simple en 3ª). Dicta Acordadas reglamentarias de oficinas, nombra funcionarios/empleados, fija ferias/asuetos, atiende quejas por retardo, ejerce facultad disciplinaria, controla presupuesto/RRHH/matrículas y resuelve recursos contra el Administrador General.'],
        ['Salas Jurisdiccionales — Colegio de Jueces/zas (arts. 7–8 Ley 9423)', 'Para toda causa que no corresponda al Pleno, al ingresar se sortean de modo auditable 3 de los 7 ministros para formar la Sala de esa causa (el 1.º sorteado dirige el proceso y marca el orden de votos). Las subrogancias también se cubren por sorteo.'],
        ['Tribunal en Pleno y Sentencia Plenaria (arts. 2, 9 y 10 Ley 9423)', 'Los 7 ministros deciden en Pleno (mayoría simple) en inconstitucionalidad, conflictos de poderes/municipios, causas de jurados, reglamentos e incidencia colectiva. Pueden convocar a Pleno o Plenario (para unificar doctrina) 2 miembros de la sala sorteada o 3 ministros.'],
        ['Ingreso y Remoción de Magistrados (M1 págs. 27 y 30)', '• SCJM: Gobernador + Senado. Remoción por Juicio Político con 4 causales (mal desempeño, delito en funciones, crímenes comunes y desorden de conducta); cualquier habitante en plenitud de derechos civiles puede acusar ante Diputados.\n• Inferiores (1ª inst. y Cámaras): Consejo de la Magistratura (terna vinculante de 3) → Gobernador → Senado en sesión pública. Remoción: Jury de Enjuiciamiento (SCJM + igual n.º senadores + igual n.º diputados).']
      ],
      trap: 'No mezcles: las salas jurisdiccionales hoy son por sorteo de 3 ministros (Colegio de Jueces), mientras la Sala Administrativa / Sala Tercera (Presidencia + Vices 1ª y 2ª, mandato 2 años) maneja la administración y acordadas reglamentarias. Y recordá: Juicio Político = SCJM; Jury de Enjuiciamiento = jueces inferiores.',
      links: [
        { label: 'Ley 9423 completa ↗', href: PDF_9423 },
        { label: 'PDF M1 pág. 27 ↗', href: PDF_M1 + '#page=27' },
        { label: 'PDF M1 pág. 30 ↗', href: PDF_M1 + '#page=30' }
      ]
    },
    depscj: {
      badge: 'Dependencias Directas SCJ · M2 pág. 69 · M4 págs. 9–10',
      title: 'Oficinas Directas de la SCJM',
      items: [
        ['Oficina de Profesionales de la SCJ (M2 pág. 69)', 'Lleva el Registro de Abogados/as del Niño (reglamentado por Resolución de Presidencia N.º 35.565), que garantiza asistencia técnica letrada autónoma al NNA (art. 12 CIDN, art. 26 CCCN y art. 20 3.º párr. CPFyVF).'],
        ['Dirección de la Mujer, Género y Diversidad «Dra. Carmen María Argibay»', 'Órgano de aplicación del Protocolo de Prevención y Actuación contra la Violencia Laboral (Acordada 30.979, 08/03/2023, Convenio 190 OIT). Abarca a todo el personal y profesionales externos, presencial y remoto, en las 4 Circunscripciones.'],
        ['Reglas del Protocolo Acordada 30.979', 'Sin abogado obligatorio; exige Acta de Consentimiento Informado (Anexo I); NO admite denuncias anónimas ni colectivas sin firma individual; divulgar datos = falta grave. Resguardo: separación de espacios, trabajo remoto/traslado, licencias (Leyes 9263 y 5811) y compulsas con conformidad.'],
        ['Otras oficinas bajo la Sala Administrativa (Ley 9423)', 'Delegaciones Administrativas en las 4 Circunscripciones, Oficina de Matrículas Profesionales, Direcciones de Registros Públicos y Archivo Notarial y Judicial.']
      ],
      trap: 'El Registro de Abogados/as del Niño NO lo lleva el Ministerio Público de la Defensa y Pupilar: lo lleva la Oficina de Profesionales de la SCJ.',
      links: [
        { label: 'PDF M2 pág. 69 ↗', href: PDF_M2 + '#page=69' },
        { label: 'Hoja de Oro M4 ↗', href: 'hoja-de-oro.html#mod4' }
      ]
    },
    contencioso: {
      badge: 'Instancia Única · Art. 144 C.M. · M1 pág. 29 · M2 pág. 77',
      title: 'Empleo Público y Contencioso-Administrativo',
      items: [
        ['¿Por qué va directo a la SCJM?', 'Porque en la Provincia de Mendoza NO existe un fuero contencioso-administrativo de primera instancia ni cámaras contencioso-administrativas.'],
        ['Competencia en única instancia (art. 144 C.M.)', 'La SCJM decide las causas contencioso-administrativas en instancia única (incluidos los reclamos laborales de empleados públicos provinciales o municipales, regidos por el Estatuto del Empleado Público, Dec. Ley 560/73 modif. Ley 9665).'],
        ['Requisito previo obligatorio', 'Debe existir denegación previa —expresa o tácita (por silencio)— de la autoridad administrativa competente (agotamiento de la vía administrativa).'],
        ['Reclamos contra reglamentos (art. 2 Ley 9423)', 'Las acciones procesales administrativas referidas a reclamos contra reglamentos (art. 187 LPA) son competencia del Tribunal en Pleno (los 7 ministros).']
      ],
      trap: 'Los juicios de empleo público NO van a las Cámaras Laborales ni pasan por OCL: tras agotar la vía administrativa, entran directo ante la SCJM en única instancia.',
      links: [
        { label: 'PDF M1 pág. 29 ↗', href: PDF_M1 + '#page=29' },
        { label: 'PDF M2 pág. 77 ↗', href: PDF_M2 + '#page=77' }
      ]
    },
    mpf: {
      badge: 'Ley 8008 · M1 págs. 27–28 · M2 págs. 65, 94 y 104',
      title: 'Ministerio Público Fiscal (MPF)',
      items: [
        ['Misión y Autoridad Máxima (Ley 8008)', 'Defiende la legalidad, los intereses generales de la sociedad y el debido proceso legal. Ejercido por el Procurador General (designado por el Gobernador con acuerdo del Senado; inamovible mientras dure buena conducta).'],
        ['Actuación en Fuero de Familia (M2 pág. 65)', 'Conformado por las Fiscalías Civiles del Poder Judicial.'],
        ['Actuación en Fuero Penal (M2 pág. 94)', 'Impulsa la persecución penal e investiga los delitos en el sistema acusatorio (separación estricta: el MPF investiga y acusa, el juez juzga). En violencia de género con retractación (Res. PG 437/2018), tiene impulso de oficio obligatorio en delitos de acción pública.'],
        ['Actuación en Penal Juvenil (M2 pág. 104)', 'Intervienen las Fiscalías Penales de Menores especializadas. Las fiscalías de adultos SOLO intervienen si en un mismo hecho se investiga participación criminal conjunta de mayores y menores de edad.']
      ],
      trap: 'En Familia el MPF son las Fiscalías Civiles — nunca las confundas con las Asesorías de NNA (que son del Ministerio Público de la Defensa y Pupilar).',
      links: [
        { label: 'PDF M1 pág. 27 ↗', href: PDF_M1 + '#page=27' },
        { label: 'PDF M2 pág. 65 ↗', href: PDF_M2 + '#page=65' }
      ]
    },
    mpd: {
      badge: 'Ley 8928 · M1 pág. 28 · M2 págs. 65 y 104',
      title: 'Ministerio Público de la Defensa y Pupilar',
      items: [
        ['Misión y Autoridad Máxima (Ley 8928)', 'Asistencia técnico-jurídica para garantizar el acceso a la justicia de las personas en situación de vulnerabilidad. Cabeza: Defensor/a General (PE con acuerdo del Senado; dura 5 años y puede ser confirmado/a por el Gobernador con acuerdo del Senado).'],
        ['Pata de Defensa en Familia (M2 pág. 65)', 'Cuerpo de Co-defensores de Familia: brindan patrocinio y defensa técnica a personas en procesos familiares y de violencia familiar.'],
        ['Pata Pupilar en Familia (art. 103 CCCN)', 'Asesorías de Niños, Niñas y Adolescentes y Personas con Capacidad Restringida: su participación es NECESARIA (directa o complementaria) siempre que se discutan derechos de NNA o personas con capacidad restringida.'],
        ['Defensa en Penal y Penal Juvenil (M2 pág. 104)', 'Defensores Oficiales en causas penales de adultos y Defensores/as Penales Juveniles especializados (funcionarios distintos a los de adultos) presentes en toda la provincia.']
      ],
      trap: 'El Defensor General dura 5 años (confirmable), a diferencia del Procurador General y jueces. Y el Registro de Abogados del Niño NO depende del MPD, sino de la Oficina de Profesionales de la SCJ.',
      links: [
        { label: 'PDF M1 pág. 28 ↗', href: PDF_M1 + '#page=28' },
        { label: 'PDF M2 pág. 65 ↗', href: PDF_M2 + '#page=65' }
      ]
    },
    'cam-civil': {
      badge: '2ª Instancia · CPCCyT · M2',
      title: 'Cámaras de Apelaciones Civiles, Comerciales, Minas, Paz y Tributario',
      items: [
        ['Función y Alcance', 'Constituyen la segunda instancia revisora de las sentencias y autos apelables dictados por los Juzgados Civiles y Comerciales (GEJUAS), Juzgados de Paz Letrados, Juzgados Tributarios y Juzgados Concursales.'],
        ['Doble Instancia Garantizada', 'A diferencia del Fuero Laboral (que nace en Cámara y es instancia única), en Civil, Paz, Tributario y Concursal existe revisión ordinaria ante Cámara antes de los recursos extraordinarios ante la SCJM.'],
        ['Plazo de apelación especial en Apremio', 'En el proceso tributario (apremio), la apelación contra la sentencia debe interponerse en 3 días (M2 pág. 48).']
      ],
      trap: 'Las sentencias de los juzgados de 1ª instancia civil/paz/tributario/concursal suben primero a la Cámara de Apelaciones; recién después se recurre extraordinariamente ante la SCJM.',
      links: [{ label: 'Hoja de Oro M2 ↗', href: 'hoja-de-oro.html#mod2' }]
    },
    'cam-fam': {
      badge: '2ª Instancia · Ley 9120 · M2 pág. 64',
      title: 'Cámara de Familia y Violencia Familiar',
      items: [
        ['Competencia (M2 pág. 64)', 'Órgano colegiado de segunda instancia especializado que revisa por vía de apelación las resoluciones y sentencias de todos los GEJUAF y Juzgados Unipersonales de Familia y Violencia Familiar de Mendoza.'],
        ['Especialización', 'Es una Cámara exclusiva para la materia de Familia y Violencia Familiar, separada de las Cámaras Civiles, aplicando el principio rector del interés superior del niño (art. 3 CIDN).'],
        ['Recurso posterior', 'Sus decisiones definitivas son recurribles extraordinariamente ante la SCJM.']
      ],
      trap: 'No confundas la Cámara de Familia y VF (2ª instancia del fuero) con las Cámaras Laborales (que actúan en instancia única sin 1ª instancia previa).',
      links: [{ label: 'PDF M2 pág. 64 ↗', href: PDF_M2 + '#page=64' }]
    },
    'trib-penal': {
      badge: 'Juicio Oral · M2 págs. 94–99 y 103–104',
      title: 'Tribunales Orales (TPC Adultos y Tribunales Penales Juveniles)',
      items: [
        ['Tribunales Penales Colegiados — TPC (Adultos)', 'Organizados como colegios de jueces (Ley 9040) junto con las OGAP. En la 4ª Circunscripción (Valle de Uco), cuando interviene TPC, actúan los TPC de la 1ª Circunscripción.'],
        ['Juicio por Jurados en TPC (Ley 9106)', 'Juez técnico dirige el debate y da instrucciones; 12 jurados titulares + 4 suplentes emiten veredicto unánime en delitos consumados arts. 79, 79+41 bis, 80, 124, 165 y 166 inc. 1 CP + conexos. Las causas derivadas de veredicto de jurados suben al Pleno de la SCJM (art. 2 Ley 9423).'],
        ['2 Tribunales Penales Juveniles (3 jueces c/u)', 'Pueden resolver en forma colegiada o individual. Mendoza absorbe 1ª y 3ª Circunscripciones; San Rafael absorbe 2ª y 4ª Circunscripciones.']
      ],
      trap: '¡Cruce territorial mortal! Desde Valle de Uco (4ª Circ.): Penal Adultos (TPC) sube a 1ª Circ. (Mendoza), pero Penal Juvenil baja a 2ª Circ. (San Rafael).',
      links: [
        { label: 'PDF M2 pág. 95 ↗', href: PDF_M2 + '#page=95' },
        { label: 'PDF M2 pág. 103 ↗', href: PDF_M2 + '#page=103' }
      ]
    },
    civil: {
      badge: 'CPCCyT Ley 9001 · M2 págs. 2–52',
      title: 'Fuero Civil, Comercial, Paz y Tributario',
      items: [
        ['Competencia por Cuantía — Unidad JUS (arts. 5 y 7)', '1 JUS = 1/10 asignación básica del Juez de 1ª inst. (se fija en diciembre sobre capital nominal). Pequeñas Causas (Paz): ≤ 3 JUS (consumo/vecinal, gratuito, audiencia 15–30 d. con sentencia en el acto). Paz Letrado: ≤ 20 JUS + desalojos, locaciones, monitorios. Civil y Comercial: > 20 JUS + amparo y hábeas data.'],
        ['Paz Letrado Departamental (Ley 8279 y 9099)', 'Suma competencia Contravencional (Ley 9099: sin patrocinio obligatorio ni defensa gratuita estatal, 5 d. prueba tras indagatoria, excluido de lista pública), Tributario Municipal y Familia residual (art. 15 Ley 9120).'],
        ['Resoluciones y Plazos (CPCCyT)', 'Decretos: 2 d. · Autos: 10 d. · Sentencias: 30 d. · Conocimiento: contestación 20 d., audiencia inicial a 20 d. (regla gral. audiencias 5 d., final 10 d., alegatos 20 min, testigo > 13 años). Monitorio común: oposición 5 d. · Monitorio de desalojo: oposición 15 d.'],
        ['Tributario / Apremio (arts. 246–261)', 'Boleta pago adm. ≥ 5 d. · Cautelar previa resuelve en 2 d. (caduca en 6 meses) · Oposición (10 excepciones taxativas, prohibido plantear inconstitucionalidad del tributo): 5 d. · Traslado 5 d. · Prueba total: 30 d. · Apelación: 3 d. · Ampliación traslado: 3 d. · Levantamiento tercero: vista 5 d. · Emergencia: 1 año.'],
        ['Sistemas y Horarios', 'Iurix ADF + Portal + MEV + MeeD + SINEJ + Teams/Kenos + Bus Federal + BLSG. Horas hábiles: 7:00 a 21:00 hs. Ferias: todo enero + 10 días hábiles entre el 10 y 31 de julio. Paralización: 6 meses.']
      ],
      trap: 'Contestación civil = 20 d. · Oposición monitorio común y apremio = 5 d. · Oposición desalojo = 15 d. · Prueba total apremio = 30 d. · Notificación en domicilio real: traslado de demanda, comparendo/audiencias y precautorias cumplidas.',
      links: [
        { label: 'PDF M2 pág. 6 ↗', href: PDF_M2 + '#page=6' },
        { label: 'PDF M2 pág. 24 ↗', href: PDF_M2 + '#page=24' },
        { label: 'PDF M2 pág. 47 ↗', href: PDF_M2 + '#page=47' }
      ]
    },
    concursal: {
      badge: 'Ley 24.522 + CPCCyT arts. 359–372 · M2 págs. 52–63 y 111–113',
      title: 'Fuero Concursal',
      items: [
        ['¿Quién atiende Concursos y Quiebras en Mendoza? (pág. 62)', 'En casi todo el país los concursos los llevan jueces Civiles comunes; Mendoza es una de las solo 5 provincias con juzgados exclusivos (junto a Córdoba, Chaco, Salta y San Juan).\n• 1ª Circ. (Gran Mza) y 4ª Circ. (Valle de Uco): tienen 3 juzgados exclusivos en Ciudad de Mendoza (1°, 2° y 3° Juzgados de Procesos Concursales). Valle de Uco no tiene propio y va a la 1ª.\n• 2ª Circ. (Sur): no hay exclusivos; los atienden juzgados Civiles: el Tribunal de Gestión Asociada Civil N° 1 (TGA N° 1) en San Rafael y el 3° Juzgado Civil en General Alvear.\n• 3ª Circ. (Este): no hay exclusivos; los atiende el 4° Juzgado Civil (San Martín).'],
        ['Rol del Síndico', 'En Concurso Preventivo vigila (el deudor conserva administración y legitimación). En Quiebra hay desapoderamiento: el síndico desplaza al fallido, administra y liquida los bienes (art. 110 LCQ).'],
        ['Concurso Preventivo (Gráfico pág. 111)', '• Prórroga de requisitos: 10 días · Resolución de apertura (art. 14): 5 días · Edictos: 5 días (libros: 2 días).\n• Verificación tempestiva: 15–20 días · Observaciones: 10 días (+ 48 hs del síndico) · Informe Individual: 20 días · Sentencia verificatoria: 10 días (Revisión: 20 días; Dolo: 90 días).\n• Período de exclusividad: 90–120 días (propuesta 20 días antes) → Existencia 5 días → Impugnaciones 5 días → Homologación 10 días → Edicto 1 día.'],
        ['Quiebra (Gráfico pág. 112)', '• Tras la sentencia de quiebra (art. 88), el deudor tiene: Reposición (5 días), Incompetencia (5 días) y Conversión en concurso preventivo (10 días).\n• Edictos dentro de 24 hs (publicación 5 días). Verificación 20 días → Informe Individual 20 días → Resolución 10 días → Informe General 20 días (observaciones: 10 días / 30 días Comité).\n• Informe Final a los 10 días de la última enajenación → Edictos 2 días → Clausura → 2 años para Conclusión.'],
        ['Concurso del Consumidor (CPCCyT, pág. 113)', 'Sin etapa verificatoria. Apertura 5 d. (suspende descuentos y acciones), edictos 5 d., conformidades 25 d. Oposición en 4 bloques de 10 d. (Oposición → Vista → Prueba → Resolución). Sistema: Iurix ADF.']
      ],
      trap: 'Trío de la Quiebra (5–5–10): Reposición 5 d., Incompetencia 5 d., Conversión 10 d. Ojo: en el gráfico oficial de Quiebra NO está impreso el plazo de 4 meses para liquidar bienes.',
      links: [
        { label: 'PDF M2 pág. 62 ↗', href: PDF_M2 + '#page=62' },
        { label: 'Gráficos págs. 111–113 ↗', href: PDF_M2 + '#page=111' }
      ]
    },
    familia: {
      badge: 'Ley 9120 / Ley 9609 (feb. 2025) · M2 págs. 63–70',
      title: 'Fuero de Familia y Violencia Familiar',
      items: [
        ['Sistema Informático Exclusivo', 'Es el ÚNICO fuero del Poder Judicial de Mendoza que utiliza Iurix Flex (junto con Agenda Electrónica, Portal de Gestión, SINEJ, Bus Federal y correo oficial).'],
        ['Estructura Departamentalizada (M2 pág. 65)', '1ª Instancia: Tribunales de Gestión Judicial Asociada de Familia y Violencia Familiar (GEJUAF) + Juzgados Unipersonales de Familia (en 1ª Circ. solo Lavalle es unipersonal) + Juzgados de Paz con competencia residual donde no hay Juzgado de Familia (2ª y 3ª Circ.).\n2ª Instancia: Cámara de Familia y Violencia Familiar.'],
        ['Los 4 Procesos y Reforma Ley 9609 (pág. 69)', 'Procesos: ordinario por audiencias, abreviado, urgente y especiales. Reforma Ley 9609 (feb. 2025): agilizar procesos de adopción, sumar nuevas tecnologías de notificación y priorizar protección de NNA.'],
        ['Ministerios Públicos y Abogado del Niño', 'MPF = Fiscalías Civiles. MPD y Pupilar = Co-defensores de Familia + Asesorías de NNA y Cap. Restringida (art. 103 CCCN). Abogado/a del Niño (art. 12 CIDN / art. 26 CCCN): Registro llevado por Oficina de Profesionales de la SCJ (Res. 35.565).']
      ],
      trap: 'Los 4 cruces más preguntados: MPF = Fiscalías Civiles; Equipo VF del CAI = médica, psicología y trabajo social; Abogados Ad-Hoc = paga el Poder Judicial; Abogado del Niño = Oficina de Profesionales SCJ.',
      links: [
        { label: 'PDF M2 pág. 65 ↗', href: PDF_M2 + '#page=65' },
        { label: 'PDF M2 pág. 69 ↗', href: PDF_M2 + '#page=69' }
      ]
    },
    laboral: {
      badge: 'CPL · Leyes 8990, 9017 y 26.844 · M2 págs. 70–86',
      title: 'Fuero Laboral (Instancia Única)',
      items: [
        ['¿Por qué es Instancia Única si antes hay OCL o SRT? (M2 págs. 74–75)', 'La OCL (Oficina de Conciliación Laboral) y las Comisiones Médicas de la SRT son filtros ADMINISTRATIVOS previos (no son jueces). Una vez que entrás al Poder Judicial, NO existen juzgados laborales de 1ª instancia: el juicio nace y termina en una de las 12 Cámaras Laborales (7 en 1ª Circ., 2 en 2ª, 2 en 3ª y 1 en 4ª). Integradas por 3 jueces (fallan en colegiada o sala unipersonal), sus sentencias solo pueden recurrirse ante la SCJM.'],
        ['Principios, Gratuidad y Poder Apud Acta', 'Principio protectorio (3 reglas: in dubio pro operario, norma más favorable, condición más beneficiosa) + irrenunciabilidad (nulidad absoluta). Gratuidad inicial para ambas partes; en costas el trabajador paga todo EXCEPTO Tasa de Justicia. Poder apud acta: gratuito ante la Mesa de Entradas Central Laboral (MECLA) para un solo juicio.'],
        ['Proceso Ordinario y 4 Resoluciones (págs. 80–83)', '4 períodos: introductorio, probatorio, discusorio y decisorio. Contestación demanda: 8 días hábiles → Traslado actor: 3 días → Audiencia Inicial indelegable (en accidentes puede anticiparse pericia médica) → Prueba (impulso compartido art. 19) → Vista de Causa + Alegatos → Sentencia. 4 resoluciones: Constancias, Decretos, Autos y Sentencia.'],
        ['Sistemas Informáticos', 'Iurix ADF + Portal de Gestión + MECLA (Mesa de Entradas Central Laboral) + SINEJ (notificaciones electrónicas) + BNA Net (fondos y transferencias) + ReDAM.']
      ],
      trap: 'Que una Cámara Laboral falle con 1 solo juez (sala unipersonal) NO habilita apelación a otra cámara: sigue siendo instancia única recurrible solo ante la SCJM.',
      links: [
        { label: 'PDF M2 pág. 75 ↗', href: PDF_M2 + '#page=75' },
        { label: 'PDF M2 pág. 83 ↗', href: PDF_M2 + '#page=83' }
      ]
    },
    penal: {
      badge: 'Ley 6730 · Ley 9040 · Ley 9106 · M2 págs. 86–101',
      title: 'Fuero Penal Colegiado',
      items: [
        ['Sistema Acusatorio y Colegios de Jueces', 'Separación estricta entre investigar/acusar (Ministerio Público Fiscal) y juzgar: Juzgados Penales Colegiados (JPC, control/garantías) y Tribunales Penales Colegiados (TPC, juicios orales). Garantías: legalidad, ley penal más benigna, inocencia, juez natural, defensa y no autoincriminación. En 4ª Circ. los juicios de TPC los atienden los TPC de 1ª Circ.'],
        ['OGAP (Ley 9040)', 'Oficina de Gestión Administrativa Penal: asume toda la administración (agenda, salas, videograbación, reemplazos de jueces, traslados, atención al público) para que los jueces se dediquen solo a resolver.'],
        ['Juicio por Jurados (Ley 9106, págs. 96–99)', 'Delitos consumados arts. 79, 79+41 bis, 80, 124, 165 y 166 inc. 1 CP + conexos. 12 titulares + 4 suplentes (18–75 años, paridad de género, carga pública). Sorteo ≥ 48 ciudadanos → Voir Dire (4 recusaciones sin causa) → Debate (ni juez ni jurado preguntan) → Veredicto UNÁNIME (2.º estancamiento = absolución). Condena sin perpetua → audiencia de cesura sin jurado.'],
        ['Sistemas Informáticos', 'LeD (Res. 55/2020) + Agenda Electrónica + Teams/Kenos (Protocolo Ac. 32.182) + MeeD + SINEJ.']
      ],
      trap: 'En Juicio por Jurados: ni el juez técnico ni los jurados pueden hacer preguntas en el debate; la audiencia de cesura es SIN el jurado; y el 2.º estancamiento equivale a absolución.',
      links: [
        { label: 'PDF M2 pág. 95 ↗', href: PDF_M2 + '#page=95' },
        { label: 'PDF M2 pág. 98 ↗', href: PDF_M2 + '#page=98' }
      ]
    },
    juvenil: {
      badge: 'Ley Nac. 27.801 + Ley Prov. 9735 · M2 págs. 102–109',
      title: 'Fuero Penal Juvenil',
      items: [
        ['Punibilidad (Ley 27.801, pág. 102)', 'Adolescentes desde los 14 años hasta las cero (0) horas del día en que cumplen 18 años, por TODOS los delitos tipificados (incluso leves y tentados). En desuso la vieja expresión «penal de menores».'],
        ['Estructura Judicial (págs. 103–104)', '• 7 Juzgados unipersonales: 3 en 1ª (Mza), 2 en 2ª (San Rafael y Alvear), 1 en 3ª (San Martín), 1 en 4ª (Tunuyán) + Malargüe multifuero.\n• 2 Tribunales Penales Juveniles (3 jueces, colegiado o individual): Mendoza (1ª y 3ª Circ.) y San Rafael (2ª y 4ª Circ.).'],
        ['Ministerios Especializados y 5 Principios', 'Fiscalías Penales de Menores (fiscalías de adultos solo si participan mayores y menores en el mismo hecho) y Defensores Penales Juveniles especializados. 5 Principios (pág. 106): legalidad, excepcionalidad de privación de libertad, especialización, igualdad/no discriminación y no regresividad.'],
        ['Sistema Informático (pág. 108)', 'LeD Penal Juvenil (Ac. 31.782): a diferencia del legajo de adultos, es SIEMPRE PRIVADO. Complementado por Agenda Electrónica, Teams/Kenos, MeeD y SINEJ.']
      ],
      trap: 'Recordá la regla del mapa: Tribunal Penal Juvenil de Mendoza atiende 1ª y 3ª; el de San Rafael atiende 2ª y 4ª. Y el legajo LeD Penal Juvenil es SIEMPRE PRIVADO.',
      links: [
        { label: 'PDF M2 pág. 103 ↗', href: PDF_M2 + '#page=103' },
        { label: 'PDF M2 pág. 108 ↗', href: PDF_M2 + '#page=108' }
      ]
    },
    'soporte-civil': {
      badge: 'Notificaciones, BLSG y Apremio · M2 págs. 15–20 y 43–52',
      title: 'Mesas, Notificaciones, BLSG Automatizado y Apremio',
      items: [
        ['BLSG (Beneficio de Litigar Sin Gastos) vía SINTyS (Ac. 32.299)', 'Consulta automática en blsg.pjm.gob.ar. Se deniega si supera cualquiera de los 5 parámetros: más de 8 Salarios Mínimos Vitales y Móviles (SMVM), 2 o más inmuebles, 3 o más automotores con menos de 7 años, aeronaves o embarcaciones → decreto denegatorio + emplazamiento de gabelas + Incidente de BLSG.'],
        ['Notificaciones art. 68 CPCCyT (págs. 16–17)', '• Domicilio real/legal/especial: emplazamiento y traslado de demanda, citación a comparendo/audiencias y medidas precautorias una vez cumplidas.\n• Domicilio electrónico: conciliación, audiencia inicial y final, sentencia.\n• Domicilio procesal: todo lo del inc. 2 + admisión de prueba, alegar, dictámenes periciales, subastas y 1.ª providencia tras paralización (6 meses).'],
        ['Recaudadores Fiscales en Apremio (págs. 50–51)', 'Honorarios solo a cargo del ejecutado con tope del 20%. Cada recaudador puede proponer hasta 2 Oficiales de Justicia Ad-Hoc y 2 Receptores Ad-Hoc, con vigencia de 2 años.'],
        ['Herramientas Digitales Civil y Paz', 'MEV (Mesa de Entradas Virtual para demandas, ficha desde 31/07/97), MeeD (Mesa de Entradas de Escritos Digitales), Portal de Gestión, SINEJ (notificaciones electrónicas) y Bus Federal (Ac. 31.732).']
      ],
      trap: 'La 1.ª providencia tras 6 meses de paralización va al domicilio PROCESAL (inc. 3 ap. i), mientras el traslado de la demanda va al domicilio REAL (inc. 1 ap. a).',
      links: [
        { label: 'PDF M2 pág. 16 ↗', href: PDF_M2 + '#page=16' },
        { label: 'PDF M2 pág. 20 ↗', href: PDF_M2 + '#page=20' }
      ]
    },
    'aux-familia': {
      badge: 'Dependencia SCJM · M2 págs. 65–67',
      title: 'Los 5 Organismos Auxiliares de Familia (SCJ)',
      items: [
        ['1) Cuerpo Auxiliar Interdisciplinario (CAI) + Equipo VF', 'Depende de la SCJ y asiste al juez en NNA, conflictos familiares y violencia. Su Equipo Especializado en Violencia Familiar se compone de 3 áreas: área médica, psicología y trabajo social.'],
        ['2) Registro Provincial de Adopción (RPA)', 'Depende de la SCJ; competencia en toda la provincia; asiento físico en Ciudad de Mendoza (1ª Circ.) y delegación en San Rafael. Con Coordinadora Provincial y Equipo Interdisciplinario (arts. 9–11 Ley 9120).'],
        ['3) Cuerpo de Mediadores', 'Depende de la SCJ; actúa en forma previa a la instancia judicial buscando acuerdos consensuados. El art. 23 de la Ley 9120 fija las acciones con mediación previa y obligatoria.'],
        ['4) Registro de Abogados Ad-Hoc · 5) Personas de Apoyo', '• Ad-Hoc: abogados del foro local inscriptos (según acordadas SCJ) para asistencia técnica en Familia/VF; sus honorarios están a cargo del Poder Judicial.\n• Personas de Apoyo: colaboran en la administración de persona y bienes de personas con capacidad restringida sin entorno familiar/socioafectivo.']
      ],
      trap: 'Todos estos 5 organismos dependen jerárquica y funcionalmente de la SCJM — y recordá que el Registro de Abogados/as del Niño (figura aparte) lo lleva la Oficina de Profesionales de la SCJ.',
      links: [{ label: 'PDF M2 pág. 66 ↗', href: PDF_M2 + '#page=66' }]
    },
    'prev-laboral': {
      badge: 'Instancias Previas Obligatorias · M2 págs. 76–77',
      title: 'Los 4 Caminos Previos en Conflictos Laborales',
      items: [
        ['1) Despido y reclamos laborales comunes (Ley 8990)', 'Instancia administrativa previa obligatoria ante la Oficina de Conciliación Laboral (OCL). Si no hay acuerdo, recién ahí arranca el juicio judicial en instancia única ante la Cámara Laboral.'],
        ['2) Accidente de trabajo / Enfermedad profesional (Ley 9017)', 'Instancia administrativa previa obligatoria ante Comisión Médica de la Superintendencia de Riesgos del Trabajo (SRT). En Mendoza hay 2: CM N° 4 (Ciudad de Mendoza) y CM N° 27 (San Rafael), más delegaciones administrativas en San Martín y Tunuyán. Luego, Cámara Laboral.'],
        ['3) Servicio Doméstico (Ley Nacional 26.844)', 'Primero ante la OCL → si no concilian, pasa a la Subsecretaría de Trabajo de Mendoza (que dicta resolución definitiva) → la Cámara Laboral SOLO interviene en grado de apelación.'],
        ['4) Empleo Público Provincial', 'NO va a OCL ni a Cámara Laboral: por ser materia administrativa y no existir fuero contencioso-administrativo, tras agotar el reclamo administrativo se demanda directo ante la SCJM en instancia única.']
      ],
      trap: 'En servicio doméstico (Ley 26.844) la Cámara Laboral NO es instancia única: recién interviene en apelación después de la resolución de la Subsecretaría de Trabajo.',
      links: [{ label: 'PDF M2 pág. 77 ↗', href: PDF_M2 + '#page=77' }]
    },
    ogap: {
      badge: 'Ley 9040 · M2 págs. 94–95',
      title: 'Oficinas de Gestión Administrativa Penal (OGAP)',
      items: [
        ['Principio rector (Ley 9040)', 'Consolida la separación entre función jurisdiccional (jueces) y gestión administrativa (OGAP). Los jueces actúan en colegios y se dedican exclusivamente a escuchar, controlar legalidad y resolver.'],
        ['Funciones operativas concretas (M2 pág. 95)', '1) Administración de la agenda de audiencias; 2) Organización de salas y recursos tecnológicos (Teams/Kenos); 3) Asignación y eventual reemplazo de jueces; 4) Coordinación de traslados y logística; 5) Gestión de RRHH y materiales; 6) Atención e información al público y profesionales.']
      ],
      trap: 'Las solicitudes de audiencias se canalizan a la OGAP mediante la Agenda Electrónica de Audiencias, vinculada con el sistema LeD.',
      links: [{ label: 'PDF M2 pág. 95 ↗', href: PDF_M2 + '#page=95' }]
    },
    'ejec-juvenil': {
      badge: 'Circuito Ejecutivo · M2 págs. 104–105',
      title: 'UPANA, Ex COSE y Dirección de Medidas Alternativas',
      items: [
        ['UPANA — Unidad de Procedimientos y Abordaje de la Niñez', 'Comisarías especializadas (dependen del Min. de Seguridad y Justicia) en Godoy Cruz (predio ex DINAF), San Rafael, General Alvear y Junín. Límite estricto: SOLO detención temporaria o provisoria de jóvenes (donde no hay, quedan en comisaría de adultos inevitablemente separados).'],
        ['Dirección de Internación («Ex COSE»)', 'Dependiente de la Dirección General de Responsabilidad Penal Juvenil (Subsec. Infancias, Min. Educación/DGE): único establecimiento para privación de libertad institucionalizada.'],
        ['Dirección de Medidas Alternativas a la privación de libertad', 'También dependiente de la Dir. Provincial de Responsabilidad Penal Juvenil: ejecuta y hace seguimiento de medidas alternativas de proyecto de vida o de penas no privativas dispuestas por los jueces.']
      ],
      trap: 'Nunca pongas que las UPANA alojan condenados: solo sirven para detención temporaria/provisoria; la privación institucionalizada es exclusivamente en la Dirección de Internación («Ex COSE»).',
      links: [{ label: 'PDF M2 pág. 105 ↗', href: PDF_M2 + '#page=105' }]
    }
  };

  const CIRC_DEPTOS = {
    1: { name: '1ª Circunscripción (7 deptos.)', items: ['Capital', 'Lavalle', 'Godoy Cruz', 'Las Heras', 'Maipú', 'Guaymallén', 'Luján de Cuyo'], list: 'Capital, Lavalle, Godoy Cruz, Las Heras, Maipú, Guaymallén y Luján de Cuyo.' },
    2: { name: '2ª Circunscripción (3 deptos.)', items: ['San Rafael', 'General Alvear', 'Malargüe'], list: 'San Rafael, General Alvear y Malargüe.' },
    3: { name: '3ª Circunscripción (5 deptos.)', items: ['San Martín', 'Junín', 'Rivadavia', 'La Paz', 'Santa Rosa'], list: 'San Martín, Junín, Rivadavia, La Paz y Santa Rosa.' },
    4: { name: '4ª Circunscripción (3 deptos.)', items: ['Tunuyán', 'Tupungato', 'San Carlos'], list: 'Tunuyán, Tupungato y San Carlos.' }
  };

  const MAP_LAYERS = {
    juvenil: {
      badge: 'Capa Territorial · Penal Juvenil',
      title: 'Penal Juvenil: 7 Juzgados y 2 Tribunales',
      c1: ['3 Juzgados (Mza)', 'Trib. Mendoza (1ª + 3ª)'],
      c2: ['2 Juzg. + Malargüe', 'Trib. S. Rafael (2ª + 4ª)'],
      c3: ['1 Juzgado (S. Martín)', 'Juicio → Trib. Mendoza'],
      c4: ['1 Juzgado (Tunuyán)', 'Juicio → Trib. S. Rafael'],
      arrows: [
        { d: 'M 402 174 Q 422 126 368 149', color: '#285dab', marker: 'url(#map-arr-north)', label: '3ª → Trib. Mendoza', lx: 416, ly: 132 },
        { d: 'M 343 246 Q 392 302 411 364', color: '#a63749', marker: 'url(#map-arr-south)', label: '4ª → Trib. San Rafael', lx: 408, ly: 320 }
      ],
      items: [
        ['7 Juzgados unipersonales', '3 en 1ª (Mza), 2 en 2ª (San Rafael y Alvear), 1 en 3ª (San Martín), 1 en 4ª (Tunuyán) + Malargüe multifuero.'],
        ['2 Tribunales Penales Juveniles', 'Mendoza absorbe 1ª + 3ª Circ. · San Rafael absorbe 2ª + 4ª Circ.'],
        ['Sedes UPANA (temporaria)', 'Godoy Cruz (ex DINAF), San Rafael, General Alvear y Junín.']
      ],
      trap: 'Fijate el color de la flecha desde Valle de Uco (4ª): en Penal Juvenil BAJA al Sur (San Rafael, bordo), al revés que Concursal y Penal Adultos que SUBEN al Norte (1ª, azul).'
    },
    concursal: {
      badge: 'Capa Territorial · Concursal',
      title: 'Justicia Concursal en las 4 Circunscripciones',
      c1: ['1°, 2° y 3° Concursales', 'Absorbe también 4ª Circ.'],
      c2: ['TGA N° 1 (S. Rafael)', 'y 3° Civil (Gral. Alvear)'],
      c3: ['4° Juzgado Civil', '(competencia concursal)'],
      c4: ['Sin juzgado propio', 'Atendida por 1ª Circ.'],
      arrows: [
        { d: 'M 340 236 Q 308 194 353 159', color: '#285dab', marker: 'url(#map-arr-north)', label: '4ª → 1ª Circ. (Norte)', lx: 124, ly: 196 }
      ],
      items: [
        ['1ª y 4ª Circ. (juzgados exclusivos en Mendoza)', 'Solo existen 3 juzgados dedicados 100% a concursos y quiebras en toda la provincia (1°, 2° y 3° Juzgados de Procesos Concursales, en 1ª Circ.). Como el Valle de Uco (4ª) no tiene juzgado propio, sus causas concursales también van a esos 3 juzgados de Mendoza.'],
        ['2ª Circ. (Sur — atendido por juzgados Civiles)', 'No hay juzgados exclusivos de concursos: los juicios los llevan el Tribunal de Gestión Judicial Asociada Civil N° 1 (TGA N° 1) en San Rafael y el 3° Juzgado Civil en General Alvear.'],
        ['3ª Circ. (Este — atendido por un juzgado Civil)', 'Tampoco hay juzgado exclusivo: todos los concursos y quiebras de la Zona Este los atiende el 4° Juzgado Civil (con asiento en San Martín).']
      ],
      trap: 'En Concursal, Valle de Uco (4ª) sube al Norte hacia los 3 Juzgados Concursales de la 1ª Circunscripción.'
    },
    laboral: {
      badge: 'Capa Territorial · Laboral + SRT',
      title: '12 Cámaras Laborales y Comisiones Médicas SRT',
      c1: ['7 Cámaras Laborales', 'Comisión Méd. N° 4 (Mza)'],
      c2: ['2 Cámaras Laborales', 'Comisión Méd. N° 27 (SR)'],
      c3: ['2 Cámaras Laborales', 'Deleg. adm. SRT (S. Martín)'],
      c4: ['1 Cámara Laboral', 'Deleg. adm. SRT (Tunuyán)'],
      arrows: [],
      items: [
        ['12 Cámaras en Instancia Única Judicial', 'Distribución exacta: 7 en 1ª · 2 en 2ª · 2 en 3ª · 1 en 4ª. Ninguna circunscripción es absorbida. OCL y SRT son filtros administrativos previos; adentro del Poder Judicial hay una sola instancia (Cámara Laboral → recurso extraordinario ante SCJM).'],
        ['Comisiones Médicas SRT (solo 2 en Mendoza)', 'Comisión Médica N° 4 (Ciudad de Mendoza) y Comisión Médica N° 27 (San Rafael). En San Martín y Tunuyán hay solo delegaciones administrativas de la SRT.']
      ],
      trap: 'No confundas Comisiones Médicas (solo 2: N° 4 y N° 27) con delegaciones administrativas (San Martín y Tunuyán). Y recordá: OCL/SRT son administrativas, no son una 1ª instancia judicial.'
    },
    penal: {
      badge: 'Capa Territorial · Penal Colegiado',
      title: 'Fuero Penal Colegiado (Adultos)',
      c1: ['Juzg. y Trib. propios', 'Tribunales atienden 4ª'],
      c2: ['Juzg. y Trib. propios', 'Zona Sur'],
      c3: ['Juzg. y Trib. propios', 'Zona Este'],
      c4: ['Juzgado en Tunuyán', 'Juicios orales → 1ª Circ.'],
      arrows: [
        { d: 'M 340 236 Q 308 194 353 159', color: '#285dab', marker: 'url(#map-arr-north)', label: '4ª → Trib. Penal 1ª Circ.', lx: 112, ly: 196 }
      ],
      items: [
        ['Juzgados (JPC) vs. Tribunales (TPC)', 'En Penal de adultos existen Juzgados Penales Colegiados (JPC: garantías/control) y Tribunales Penales Colegiados (TPC: juicios orales). En el Valle de Uco (4ª Circ.) hay JPC en Tunuyán, pero cuando corresponde juicio ante Tribunal (TPC) intervienen los TPC de la 1ª Circunscripción.'],
        ['Gestión administrativa (OGAP — Ley 9040)', 'En todas las circunscripciones las Oficinas de Gestión Administrativa Penal (OGAP) organizan audiencias, salas, videograbación y reemplazos de jueces.']
      ],
      trap: 'Penal Adultos (TPC) y Concursal suben desde 4ª → 1ª (Norte). Solo Penal Juvenil baja desde 4ª → 2ª (San Rafael, Sur).'
    },
    familia: {
      badge: 'Capa Territorial · Familia y Adopción',
      title: 'Fuero de Familia Departamentalizado y RPA',
      c1: ['6 GEJUAF + Unip. Lavalle', 'Sede Central Adopción'],
      c2: ['GEJUAF S. Rafael + 2 Unip.', 'Deleg. Adopción + Paz'],
      c3: ['GEJUAF S. Martín + Rivad.', '+ Paz residual'],
      c4: ['GEJUAF Tunuyán + 2 Unip.', '(Tupungato y S. Carlos)'],
      arrows: [],
      items: [
        ['Qué es GEJUAF vs. Juzgado Unipersonal', 'Los GEJUAF son Tribunales de Gestión Judicial Asociada de Familia (varios jueces comparten oficina de gestión) ubicados en los departamentos más poblados; en los demás hay Juzgados Unipersonales de Familia.'],
        ['Distribución en las 4 Circunscripciones', '• 1ª Circ.: GEJUAF en Capital, Guaymallén, Godoy Cruz, Las Heras, Maipú y Luján + Juzgado Unipersonal en Lavalle.\n• 2ª Circ.: GEJUAF en San Rafael + Unipersonales en Malargüe y General Alvear.\n• 3ª Circ.: GEJUAF en San Martín (San Martín, La Colonia Junín, Santa Rosa y La Paz) + Unipersonal en Rivadavia (Rivadavia y Junín).\n• 4ª Circ.: GEJUAF en Tunuyán + Unipersonales en Tupungato y San Carlos.'],
        ['Registro Provincial de Adopción (RPA) y Paz residual', 'El RPA tiene sede central en Ciudad de Mendoza (1ª Circ.) y delegación en San Rafael (2ª Circ.). Donde no hay Juzgado de Familia, actúan Juzgados de Paz con competencia familiar residual (2ª y 3ª Circ.).']
      ],
      trap: 'Lavalle es el único departamento de la 1ª Circunscripción con Juzgado Unipersonal de Familia (los otros 6 tienen GEJUAF).'
    }
  };

  // 15 DESAFÍOS VISUALES "¿DÓNDE VA ESTO?"
  const CHALLENGES = [
    { view: 'tree', target: 'depscj', q: '¿Qué bloque lleva el Registro de Abogados/as del Niño en Mendoza?', exp: '¡Exacto! Lo lleva la Oficina de Profesionales de la SCJM (Res. Pres. 35.565), NO el Ministerio Público de la Defensa.' },
    { view: 'tree', target: 'mpf', q: '¿Qué bloque actúa como Ministerio Público Fiscal en el Fuero de Familia (Fiscalías Civiles)?', exp: '¡Correcto! En Familia el Ministerio Público Fiscal (Ley 8008) está conformado por las Fiscalías Civiles.' },
    { view: 'tree', target: 'contencioso', q: 'Un empleado público provincial agotó la vía administrativa: ¿a dónde ingresa su demanda judicial?', exp: '¡Bien! Como no hay fuero contencioso-administrativo, ingresa directo a la SCJM en única instancia.' },
    { view: 'tree', target: 'familia', q: '¿Cuál es el ÚNICO fuero del Poder Judicial de Mendoza que utiliza el sistema Iurix Flex?', exp: '¡Clavado! Familia y Violencia Familiar es el único fuero con Iurix Flex (Civil, Paz, Concursal y Laboral usan Iurix ADF).' },
    { view: 'tree', target: 'aux-familia', q: '¿Dónde se ubica el Equipo Especializado en Violencia Familiar (médica, psicología y trabajo social) y los Abogados Ad-Hoc?', exp: '¡Exacto! Son parte de los 5 Organismos Auxiliares de Familia bajo dependencia de la SCJM (honorarios Ad-Hoc a cargo del PJ).' },
    { view: 'tree', target: 'laboral', q: '¿Qué fuero cuenta con 12 Cámaras en INSTANCIA ÚNICA recurribles solo ante la SCJM?', exp: '¡Sí! Fuero Laboral: 12 Cámaras de 3 jueces (7/2/2/1), incluso si fallan en sala unipersonal.' },
    { view: 'tree', target: 'prev-laboral', q: 'Una trabajadora de servicio doméstico (Ley 26.844) no concilió en la OCL: ¿en qué bloque está la instancia previa que sigue?', exp: '¡Bien! Antes de cualquier apelación ante la Cámara Laboral, el caso pasa a la Subsecretaría de Trabajo de Mendoza.' },
    { view: 'tree', target: 'salas', q: '¿En qué bloque se ubican la Sala Tercera (acordadas reglamentarias) y el Jury de Enjuiciamiento?', exp: '¡Correcto! La Sala Tercera dicta acordadas reglamentarias de oficinas y el Jury remueve jueces inferiores.' },
    { view: 'tree', target: 'mpd', q: '¿De qué bloque dependen las Asesorías de NNA (art. 103 CCCN) y el Defensor General con mandato de 5 años?', exp: '¡Exacto! Ministerio Público de la Defensa y Pupilar (Ley 8928): Co-defensores + Asesorías de NNA.' },
    { view: 'tree', target: 'ogap', q: '¿Qué oficina creada por Ley 9040 libera a los jueces penales de administrar agendas, salas y reemplazos?', exp: '¡Sí! La OGAP (Oficina de Gestión Administrativa Penal) separa la gestión administrativa de la jurisdicción.' },
    { view: 'tree', target: 'ejec-juvenil', q: '¿En qué bloque están las UPANA (solo detención temporaria) y el «Ex COSE» (privación institucional)?', exp: '¡Correcto! Circuito Ejecutivo Penal Juvenil: UPANA = provisoria; Dirección de Internación («Ex COSE») = institucionalizada.' },
    { view: 'tree', target: 'concursal', q: '¿Qué fuero tiene el trío de plazos 5 / 5 / 10 días (Reposición, Incompetencia y Conversión de quiebra)?', exp: '¡Exacto! Fuero Concursal (Ley 24.522): Conversión de quiebra = 10 días.' },
    { view: 'map', layer: 'juvenil', target: '2', q: 'En Penal Juvenil, una causa iniciada en Tunuyán (4ª Circ.) sube a juicio oral: ¿en qué circunscripción se juzga?', exp: '¡Golazo! El Tribunal Penal Juvenil de San Rafael (2ª Circ.) absorbe 2ª y 4ª Circunscripción.' },
    { view: 'map', layer: 'concursal', target: '1', q: 'Un concurso preventivo de Tupungato (4ª Circ.): ¿qué circunscripción tiene los juzgados concursales competentes?', exp: '¡Exacto! 1ª y 4ª Circunscripción son atendidas por los 1°, 2° y 3° Juzgados Concursales de 1ª Circ.' },
    { view: 'map', layer: 'laboral', target: '2', q: '¿En qué circunscripción funcionan la Comisión Médica SRT N° 27 y la delegación del Registro Provincial de Adopción?', exp: '¡Perfecto! En la 2ª Circunscripción (San Rafael), junto con 2 Cámaras Laborales.' }
  ];

  // ==================== STATE ====================
  let activeView = 'tree';
  let activeLayer = 'juvenil';
  let activeRoute = 'all';
  let selectedTreeNode = 'scjm';
  let memoryMode = false;
  let challengeMode = false;
  let challengeIdx = 0;
  let challengeAnswered = false;
  let stats = loadStats();
  let isRestoringRoute = false;
  const subControllers = {};

  const VIEW_TO_SLUG = {
    tree: 'arbol',
    map: 'mapa',
    flows: 'circuitos',
    processes: 'procesos',
    notifications: 'notificaciones'
  };
  const SLUG_TO_VIEW = {
    arbol: 'tree',
    tree: 'tree',
    mapa: 'map',
    map: 'map',
    circuitos: 'flows',
    flows: 'flows',
    procesos: 'processes',
    processes: 'processes',
    notificaciones: 'notifications',
    notifications: 'notifications'
  };

  function syncUrl(opts) {
    if (isRestoringRoute || !window.PJMRoute) return;
    let segments = [VIEW_TO_SLUG[activeView] || 'arbol'];
    let params = {};

    if (activeView === 'tree') {
      if (inspectorOpen && selectedTreeNode) segments.push(selectedTreeNode);
      if (activeRoute && activeRoute !== 'all') params.ruta = activeRoute;
      if (challengeMode) {
        params.desafio = '1';
        params.q = String(challengeIdx + 1);
      }
    } else if (activeView === 'map') {
      if (activeLayer) segments.push(activeLayer);
      if (hoveredCirc && hoveredCirc !== 1) params.circ = String(hoveredCirc);
      if (challengeMode) {
        params.desafio = '1';
        params.q = String(challengeIdx + 1);
      }
    } else if (subControllers[activeView] && typeof subControllers[activeView].getState === 'function') {
      const sub = subControllers[activeView].getState();
      if (sub) {
        if (Array.isArray(sub.segments) && sub.segments.length) segments = sub.segments;
        if (sub.params && typeof sub.params === 'object') params = { ...sub.params };
      }
    }

    if (memoryMode) params.mem = '1';
    window.PJMRoute.write(segments, params, opts);
  }

  window.EstructuraRoute = {
    sync: (opts) => syncUrl(opts),
    isActiveView: (v) => activeView === v,
    register(viewName, controller) {
      subControllers[viewName] = controller;
      if (window.PJMRoute && activeView === viewName && typeof controller.applyState === 'function') {
        const parsed = window.PJMRoute.current();
        if (parsed.segments.length > 0 || parsed.raw) {
          isRestoringRoute = true;
          try { controller.applyState(parsed); } finally { isRestoringRoute = false; }
        }
        syncUrl({ push: false });
      }
    }
  };

  function loadStats() {
    try {
      return JSON.parse(localStorage.getItem('pjm-estructura-stats-2026')) || { ok: 0, total: 0, streak: 0 };
    } catch {
      return { ok: 0, total: 0, streak: 0 };
    }
  }
  function saveStats() {
    try { localStorage.setItem('pjm-estructura-stats-2026', JSON.stringify(stats)); } catch {}
  }

  // ==================== ELEMENTS ====================
  const viewTabs = document.querySelectorAll('.view-tab');
  const viewPanels = document.querySelectorAll('.view-panel');
  const treeInspector = document.getElementById('treeInspector');
  const mapInspector = document.getElementById('mapInspector');
  const mapArrows = document.getElementById('mapArrows');
  const memoryToggle = document.getElementById('memoryToggle');
  const revealAllBtn = document.getElementById('revealAllBtn');
  const memCounter = document.getElementById('memCounter');
  const challengeToggle = document.getElementById('challengeToggle');
  const challengeBar = document.getElementById('challengeBar');
  const challengeEyebrow = document.getElementById('challengeEyebrow');
  const challengePrompt = document.getElementById('challengePrompt');
  const challengeFeedback = document.getElementById('challengeFeedback');
  const challengeScore = document.getElementById('challengeScore');

  // ==================== VIEW SWITCHING ====================
  function switchView(v, opts) {
    activeView = v;
    viewTabs.forEach(t => {
      const on = t.dataset.view === v;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    viewPanels.forEach(p => p.classList.toggle('hide', p.id !== 'view-' + v));
    updateMemoryCounter();
    if (!opts || opts.sync !== false) syncUrl({ push: Boolean(opts && opts.push) });
  }
  viewTabs.forEach(t => t.addEventListener('click', () => switchView(t.dataset.view, { push: true })));

  // ==================== TREE INSPECTOR (OCULTABLE) ====================
  const treeGrid = document.getElementById('treeGrid');
  const toggleInspectorBtn = document.getElementById('toggleInspectorBtn');
  let inspectorOpen = false;

  function setInspectorOpen(open, opts) {
    inspectorOpen = open;
    treeGrid.classList.toggle('inspector-collapsed', !open);
    toggleInspectorBtn.textContent = open ? '✕ Ocultar ficha' : '📋 Ficha';
    toggleInspectorBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!opts || opts.sync !== false) syncUrl({ push: Boolean(opts && opts.push) });
  }
  toggleInspectorBtn.addEventListener('click', () => setInspectorOpen(!inspectorOpen));

  function renderTreeInspector(id, autoOpen, opts) {
    const d = NODE_DATA[id];
    if (!d) return;
    selectedTreeNode = id;
    document.querySelectorAll('#svgTree .svg-node').forEach(n => n.classList.toggle('selected', n.dataset.id === id));
    treeInspector.innerHTML =
      '<div class="ins-top"><span class="ins-badge">' + d.badge + '</span><button type="button" class="ins-close" id="closeInsBtn" title="Ocultar ficha para agrandar el árbol">✕</button></div>' +
      '<h2 class="ins-title">' + d.title + '</h2>' +
      '<ul class="ins-list">' +
      d.items.map(it => '<li><strong>' + it[0] + '</strong>' + it[1] + '</li>').join('') +
      '</ul>' +
      '<div class="ins-trap"><b>⚡ Trampa de examen</b>' + d.trap + '</div>' +
      (d.links ? '<div class="ins-links">' + d.links.map(l => '<a href="' + l.href + '" target="_blank" rel="noopener">' + l.label + '</a>').join('') + '</div>' : '');
    const closeBtn = document.getElementById('closeInsBtn');
    if (closeBtn) closeBtn.addEventListener('click', () => setInspectorOpen(false));
    if (autoOpen) setInspectorOpen(true, { push: Boolean(opts && opts.push), sync: !opts || opts.sync !== false });
    else if (!opts || opts.sync !== false) syncUrl({ push: false });
  }

  document.querySelectorAll('#svgTree .svg-node').forEach(node => {
    node.addEventListener('click', (e) => {
      if (wasDragging) return;
      if (memoryMode && e.target.closest('.mem-item')) return;
      if (challengeMode && CHALLENGES[challengeIdx].view === 'tree') {
        handleChallengePick(node.dataset.id, node);
        return;
      }
      renderTreeInspector(node.dataset.id, true, { push: true });
    });
  });

  // ==================== ROUTE HIGHLIGHTING ====================
  function applyTreeRoute(route, opts) {
    const btn = document.querySelector('#view-tree .pill[data-route="' + route + '"]') || document.querySelector('#view-tree .pill[data-route="all"]');
    activeRoute = btn ? btn.dataset.route : 'all';
    document.querySelectorAll('#view-tree .pill[data-route]').forEach(b => b.classList.toggle('active', b.dataset.route === activeRoute));
    document.querySelectorAll('#svgTree .svg-node, #svgTree .svg-edge').forEach(el => {
      if (activeRoute === 'all') {
        el.classList.remove('dimmed', 'flow-anim');
      } else {
        const tags = (el.dataset.tags || '').split(' ');
        const match = tags.includes(activeRoute);
        el.classList.toggle('dimmed', !match);
        if (el.classList.contains('edge-flow')) {
          el.classList.toggle('flow-anim', match);
        }
      }
    });
    if (!opts || opts.sync !== false) syncUrl({ push: Boolean(opts && opts.push) });
  }
  document.querySelectorAll('#view-tree .pill[data-route]').forEach(btn => {
    btn.addEventListener('click', () => applyTreeRoute(btn.dataset.route, { push: false }));
  });

  // ==================== PAN & ZOOM POR VIEWBOX (NÍTIDO) ====================
  const svgTree = document.getElementById('svgTree');
  const treeViewport = document.getElementById('treeViewport');
  const zoomReadout = document.getElementById('zoomReadout');
  const BASE_VB = { x: 0, y: 0, w: 1380, h: 770 };
  let vb = { ...BASE_VB };
  let isPanning = false;
  let wasDragging = false;
  let panStart = { x: 0, y: 0, vbx: 0, vby: 0 };

  function applyVB() {
    svgTree.setAttribute('viewBox', vb.x.toFixed(1) + ' ' + vb.y.toFixed(1) + ' ' + vb.w.toFixed(1) + ' ' + vb.h.toFixed(1));
    const pct = Math.round((BASE_VB.w / vb.w) * 100);
    zoomReadout.textContent = pct + '%';
  }
  function zoomAt(factor, cxRatio, cyRatio) {
    const newW = Math.max(540, Math.min(1680, vb.w * factor));
    const newH = newW * (BASE_VB.h / BASE_VB.w);
    vb.x += (vb.w - newW) * cxRatio;
    vb.y += (vb.h - newH) * cyRatio;
    vb.w = newW;
    vb.h = newH;
    applyVB();
  }
  document.getElementById('zoomIn').addEventListener('click', () => zoomAt(0.84, 0.5, 0.5));
  document.getElementById('zoomOut').addEventListener('click', () => zoomAt(1.18, 0.5, 0.5));
  document.getElementById('zoomFit').addEventListener('click', () => { vb = { ...BASE_VB }; applyVB(); });

  // Pantalla completa del Árbol Jerárquico
  const treeFsBtn = document.getElementById('treeFsBtn');
  let isTreeFs = false;
  function setTreeFullscreen(on) {
    isTreeFs = on;
    document.body.classList.toggle('tree-fullscreen', on);
    treeFsBtn.textContent = on ? '✕ Salir (Esc)' : '⛶ Pantalla completa';
    treeFsBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (on && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!on && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
  treeFsBtn.addEventListener('click', () => setTreeFullscreen(!isTreeFs));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isTreeFs) setTreeFullscreen(false);
  });
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && isTreeFs) setTreeFullscreen(false);
  });

  treeViewport.addEventListener('wheel', (e) => {
    if (!e.ctrlKey && Math.abs(e.deltaY) < 4) return;
    e.preventDefault();
    const rect = svgTree.getBoundingClientRect();
    const rx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ry = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    zoomAt(e.deltaY > 0 ? 1.1 : 0.9, rx, ry);
  }, { passive: false });

  treeViewport.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    isPanning = true;
    wasDragging = false;
    panStart = { x: e.clientX, y: e.clientY, vbx: vb.x, vby: vb.y };
    treeViewport.classList.add('dragging');
  });
  window.addEventListener('pointermove', (e) => {
    if (!isPanning) return;
    const dx = e.clientX - panStart.x;
    const dy = e.clientY - panStart.y;
    if (Math.hypot(dx, dy) > 5) wasDragging = true;
    if (!wasDragging) return;
    const rect = svgTree.getBoundingClientRect();
    vb.x = panStart.vbx - dx * (vb.w / rect.width);
    vb.y = panStart.vby - dy * (vb.h / rect.height);
    applyVB();
  });
  window.addEventListener('pointerup', () => {
    if (!isPanning) return;
    isPanning = false;
    treeViewport.classList.remove('dragging');
    setTimeout(() => { wasDragging = false; }, 30);
  });

  // ==================== MAPA DE MENDOZA ====================
  let hoveredCirc = 1;

  function renderMapLayer(key, opts) {
    if (!MAP_LAYERS[key]) return;
    activeLayer = key;
    const L = MAP_LAYERS[key];
    document.querySelectorAll('#view-map .pill[data-layer]').forEach(b => b.classList.toggle('active', b.dataset.layer === key));
    document.getElementById('m-c1-l1').textContent = L.c1[0];
    document.getElementById('m-c1-l2').textContent = L.c1[1];
    document.getElementById('m-c2-l1').textContent = L.c2[0];
    document.getElementById('m-c2-l2').textContent = L.c2[1];
    document.getElementById('m-c3-l1').textContent = L.c3[0];
    document.getElementById('m-c3-l2').textContent = L.c3[1];
    document.getElementById('m-c4-l1').textContent = L.c4[0];
    document.getElementById('m-c4-l2').textContent = L.c4[1];

    mapArrows.innerHTML = L.arrows.map(a => {
      const w = a.label.length * 7.2 + 16;
      return '<path class="flow-anim" d="' + a.d + '" stroke="' + a.color + '" stroke-width="3.6" fill="none" marker-end="' + a.marker + '"/>' +
        '<rect x="' + a.lx + '" y="' + (a.ly - 15) + '" width="' + w + '" height="22" rx="6" fill="#ffffff" stroke="' + a.color + '" stroke-width="1.6"/>' +
        '<text x="' + (a.lx + 8) + '" y="' + a.ly + '" font-size="11.5" font-weight="800" fill="' + a.color + '">' + a.label + '</text>';
    }).join('');

    renderMapInspector();
    if (!opts || opts.sync !== false) syncUrl({ push: Boolean(opts && opts.push) });
  }

  function renderMapInspector() {
    const L = MAP_LAYERS[activeLayer];
    const cInfo = CIRC_DEPTOS[hoveredCirc];
    mapInspector.innerHTML =
      '<span class="ins-badge">' + L.badge + '</span>' +
      '<h2 class="ins-title">' + L.title + '</h2>' +
      '<ul class="ins-list">' +
      L.items.map(it => '<li><strong>' + it[0] + '</strong>' + it[1] + '</li>').join('') +
      '</ul>' +
      '<div class="map-dept-box"><strong>📍 ' + cInfo.name + ' (tocá otra zona del mapa)</strong>' + cInfo.list + '</div>' +
      '<div class="ins-trap"><b>⚡ Clave visual de absorción</b>' + L.trap + '</div>';
  }

  document.querySelectorAll('#view-map .pill[data-layer]').forEach(btn => {
    btn.addEventListener('click', () => renderMapLayer(btn.dataset.layer, { push: true }));
  });

  const mapHoverDepto = document.getElementById('mapHoverDepto');
  const mapCanvasWrap = document.getElementById('mapCanvasWrap');
  const deptTooltip = document.getElementById('deptTooltip');

  document.querySelectorAll('#svgMendoza .depto-path').forEach(p => {
    p.addEventListener('mouseenter', () => {
      if (mapHoverDepto) {
        mapHoverDepto.textContent = '📍 ' + p.dataset.depto + ' · ' + p.dataset.circ + 'ª Circunscripción Judicial';
      }
    });
  });

  function showDeptTooltip(circ, triggerEl) {
    const info = CIRC_DEPTOS[circ];
    if (!info || !deptTooltip || !mapCanvasWrap) return;
    deptTooltip.innerHTML =
      '<div class="dept-tooltip-head">' + info.name + '</div>' +
      '<div class="dept-tooltip-pills">' + info.items.map(d => '<span>' + d + '</span>').join('') + '</div>';
    deptTooltip.classList.remove('hide');
    const wrapRect = mapCanvasWrap.getBoundingClientRect();
    const trigRect = triggerEl.getBoundingClientRect();
    const tipRect = deptTooltip.getBoundingClientRect();
    let left = trigRect.left - wrapRect.left;
    let top = trigRect.bottom - wrapRect.top + 6;
    if (left + tipRect.width > wrapRect.width - 10) {
      left = Math.max(10, wrapRect.width - tipRect.width - 10);
    }
    if (top + tipRect.height > wrapRect.height - 10) {
      top = Math.max(10, trigRect.top - wrapRect.top - tipRect.height - 6);
    }
    deptTooltip.style.left = left + 'px';
    deptTooltip.style.top = top + 'px';
    document.querySelectorAll('#svgMendoza .depto-path[data-circ="' + circ + '"]').forEach(el => el.classList.add('circ-hover'));
  }

  function hideDeptTooltip() {
    if (deptTooltip) deptTooltip.classList.add('hide');
    document.querySelectorAll('#svgMendoza .depto-path.circ-hover').forEach(el => el.classList.remove('circ-hover'));
  }

  document.querySelectorAll('#svgMendoza .dept-trigger').forEach(trig => {
    trig.addEventListener('mouseenter', () => showDeptTooltip(Number(trig.dataset.circ), trig));
    trig.addEventListener('mouseleave', hideDeptTooltip);
    trig.addEventListener('click', (e) => {
      e.stopPropagation();
      if (deptTooltip.classList.contains('hide')) showDeptTooltip(Number(trig.dataset.circ), trig);
      else hideDeptTooltip();
    });
  });
  document.addEventListener('click', hideDeptTooltip);

  document.querySelectorAll('#svgMendoza .map-circ').forEach(reg => {
    reg.addEventListener('mouseenter', () => {
      hoveredCirc = Number(reg.dataset.circ);
      renderMapInspector();
    });
    reg.addEventListener('click', (e) => {
      if (memoryMode && e.target.closest('.mem-item')) return;
      hoveredCirc = Number(reg.dataset.circ);
      if (challengeMode && CHALLENGES[challengeIdx].view === 'map') {
        handleChallengePick(reg.dataset.circ, reg);
        return;
      }
      renderMapInspector();
      syncUrl({ push: false });
    });
  });

  // ==================== MODO MEMORIA (MÁSCARAS SÓLIDAS) ====================
  function getVisibleMemItems() {
    const panel = document.getElementById('view-' + activeView);
    return panel ? Array.from(panel.querySelectorAll('.mem-item')) : [];
  }
  function updateMemoryCounter() {
    if (!memoryMode) {
      memCounter.classList.add('hide');
      return;
    }
    const items = getVisibleMemItems();
    const rev = items.filter(i => i.classList.contains('revealed')).length;
    memCounter.textContent = 'Destapadas ' + rev + ' / ' + items.length;
    memCounter.classList.remove('hide');
  }
  window.__updateStructureMemoryCounter = updateMemoryCounter;

  function setMemoryMode(on, opts) {
    memoryMode = Boolean(on);
    document.body.classList.toggle('memory-mode', memoryMode);
    memoryToggle.classList.toggle('active', memoryMode);
    memoryToggle.setAttribute('aria-pressed', memoryMode ? 'true' : 'false');
    revealAllBtn.classList.toggle('hide', !memoryMode);
    if (memoryMode) {
      document.querySelectorAll('.mem-item').forEach(i => i.classList.remove('revealed'));
    }
    updateMemoryCounter();
    if (!opts || opts.sync !== false) syncUrl({ push: false });
  }

  memoryToggle.addEventListener('click', () => setMemoryMode(!memoryMode));

  revealAllBtn.addEventListener('click', () => {
    getVisibleMemItems().forEach(i => i.classList.add('revealed'));
    updateMemoryCounter();
  });

  document.addEventListener('click', (e) => {
    if (!memoryMode) return;
    const item = e.target.closest('.mem-item');
    if (item) {
      e.stopPropagation();
      item.classList.toggle('revealed');
      updateMemoryCounter();
    }
  });

  // ==================== DESAFÍO "¿DÓNDE VA ESTO?" ====================
  function clearChallengeMarks() {
    document.querySelectorAll('.challenge-ok, .challenge-err').forEach(el => {
      el.classList.remove('challenge-ok', 'challenge-err');
    });
    challengeBar.classList.remove('state-ok', 'state-err');
  }
  function updateScoreUI() {
    challengeScore.textContent = 'Racha: ' + stats.streak + ' · ' + stats.ok + '/' + stats.total;
  }
  function loadChallengeQuestion(opts) {
    clearChallengeMarks();
    challengeAnswered = false;
    const ch = CHALLENGES[challengeIdx];
    switchView(ch.view, { sync: false });
    if (ch.view === 'map' && ch.layer) renderMapLayer(ch.layer, { sync: false });
    if (ch.view === 'tree') {
      applyTreeRoute('all', { sync: false });
      vb = { ...BASE_VB };
      applyVB();
    }
    challengeEyebrow.textContent = '🎯 Desafío ' + (challengeIdx + 1) + ' de ' + CHALLENGES.length + ' · Hacé clic en el diagrama';
    challengePrompt.textContent = ch.q;
    challengeFeedback.textContent = ch.view === 'tree'
      ? 'Tocá directamente el órgano/bloque correcto en el Árbol Jerárquico.'
      : 'Tocá directamente la circunscripción correcta en el Mapa de Mendoza.';
    updateScoreUI();
    if (!opts || opts.sync !== false) syncUrl({ push: false });
  }

  function handleChallengePick(pickedId, element) {
    if (challengeAnswered) return;
    const ch = CHALLENGES[challengeIdx];
    challengeAnswered = true;
    stats.total++;
    if (String(pickedId) === String(ch.target)) {
      stats.ok++;
      stats.streak++;
      element.classList.add('challenge-ok');
      challengeBar.classList.add('state-ok');
      challengeEyebrow.textContent = '✅ ¡Correcto!';
      challengeFeedback.textContent = ch.exp;
    } else {
      stats.streak = 0;
      element.classList.add('challenge-err');
      const rightEls = ch.view === 'tree'
        ? document.querySelectorAll('#svgTree .svg-node[data-id="' + ch.target + '"]')
        : document.querySelectorAll('#svgMendoza .map-circ[data-circ="' + ch.target + '"]');
      rightEls.forEach(el => el.classList.add('challenge-ok'));
      challengeBar.classList.add('state-err');
      challengeEyebrow.textContent = '❌ Casi — mirá el bloque resaltado en verde';
      challengeFeedback.textContent = ch.exp;
    }
    saveStats();
    updateScoreUI();
  }

  function setChallengeMode(on, opts) {
    challengeMode = Boolean(on);
    challengeToggle.classList.toggle('challenge-active', challengeMode);
    challengeToggle.setAttribute('aria-pressed', challengeMode ? 'true' : 'false');
    challengeBar.classList.toggle('hide', !challengeMode);
    if (challengeMode) {
      if (memoryMode) setMemoryMode(false, { sync: false });
      loadChallengeQuestion({ sync: !opts || opts.sync !== false });
    } else {
      clearChallengeMarks();
      if (!opts || opts.sync !== false) syncUrl({ push: false });
    }
  }

  challengeToggle.addEventListener('click', () => setChallengeMode(!challengeMode));
  document.getElementById('challengeExit').addEventListener('click', () => setChallengeMode(false));
  document.getElementById('challengeNext').addEventListener('click', () => {
    challengeIdx = (challengeIdx + 1) % CHALLENGES.length;
    loadChallengeQuestion();
  });

  // ==================== IMPRIMIR ====================
  document.getElementById('printBtn').addEventListener('click', () => window.print());

  // ==================== RESTAURAR DESDE URL SLUG ====================
  function applyRoute(parsed, isBoot) {
    isRestoringRoute = true;
    try {
      const segs = parsed.segments || [];
      const p = parsed.params || new URLSearchParams();
      const rawView = (segs[0] || '').toLowerCase();
      const targetView = SLUG_TO_VIEW[rawView] || 'tree';

      const wantMem = p.get('mem') === '1';
      if (wantMem !== memoryMode) setMemoryMode(wantMem, { sync: false });

      const wantChallenge = p.get('desafio') === '1';
      if (wantChallenge) {
        const qNum = parseInt(p.get('q') || '1', 10);
        if (!Number.isNaN(qNum) && qNum >= 1 && qNum <= CHALLENGES.length) {
          challengeIdx = qNum - 1;
        }
        setChallengeMode(true, { sync: false });
        return;
      } else if (challengeMode) {
        setChallengeMode(false, { sync: false });
      }

      switchView(targetView, { sync: false });

      if (targetView === 'tree') {
        const ruta = p.get('ruta') || 'all';
        applyTreeRoute(ruta, { sync: false });
        const nodeSlug = segs[1] || p.get('nodo') || '';
        if (nodeSlug && NODE_DATA[nodeSlug]) {
          renderTreeInspector(nodeSlug, true, { sync: false });
        } else {
          renderTreeInspector(selectedTreeNode || 'scjm', false, { sync: false });
          setInspectorOpen(false, { sync: false });
        }
      } else if (targetView === 'map') {
        const layerSlug = segs[1] || p.get('capa') || activeLayer;
        const circNum = parseInt(p.get('circ') || '1', 10);
        hoveredCirc = (!Number.isNaN(circNum) && CIRC_DEPTOS[circNum]) ? circNum : 1;
        renderMapLayer(MAP_LAYERS[layerSlug] ? layerSlug : 'juvenil', { sync: false });
      } else if (subControllers[targetView] && typeof subControllers[targetView].applyState === 'function') {
        subControllers[targetView].applyState(parsed);
      }
    } finally {
      isRestoringRoute = false;
    }
    if (!isBoot && !subControllers[activeView] && (activeView === 'processes' || activeView === 'notifications')) return;
    if (isBoot && (activeView === 'processes' || activeView === 'notifications')) return;
    syncUrl({ push: false });
  }

  // ==================== INIT ====================
  renderTreeInspector('scjm', false, { sync: false });
  renderMapLayer('juvenil', { sync: false });
  applyVB();
  if (window.PJMRoute) {
    const initial = window.PJMRoute.current();
    if (initial.raw) {
      applyRoute(initial, true);
    } else {
      syncUrl({ push: false });
    }
    window.PJMRoute.onChange(parsed => applyRoute(parsed, false));
  }
})();
