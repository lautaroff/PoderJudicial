'use strict';

(function () {
  const PDF_M1 = 'biblioteca/2026/programa/Concurso-Ingreso-2026-SCJM-Modulo-1-Organizacion-del-Estado-Material-de-Estudio.pdf';
  const PDF_M2 = 'biblioteca/2026/programa/Concurso-Ingreso-2026-SCJM-Modulo-2-El-Poder-Judicial-de-Mendoza-Material-de-Estudio.pdf';

  const NODE_DATA = {
    scjm: {
      badge: 'Cúpula · M1 págs. 26–30',
      title: 'Suprema Corte de Justicia de Mendoza (SCJM)',
      items: [
        ['Composición (art. 143 C.M.)', 'Mínimo 7 miembros (sin límite máximo) + 1 Procurador General. Designados por el Gobernador con acuerdo del Senado.'],
        ['Función Administrativa y Superintendencia', 'Cabeza del PJ, potestad disciplinaria, reglamentos internos, nombramiento de empleados, licencias, ferias, matrícula (abogados, escribanos, procuradores, peritos) y jurisdicción voluntaria.'],
        ['Función Jurisdiccional y Dirimente (Ley 9423)', 'Jurisdiccional: constitucionalidad, conflictos de poderes/tribunales, contencioso-administrativo en única instancia, pena capital en pleno, cárceles, recursos y queja. Dirimente: prudencial (no jurisdiccional), solución gradual bajo buena fe.']
      ],
      trap: 'A diferencia de la CSJN (la CN no fija número; Ley 26.183 fija 5), la Constitución de Mendoza SÍ fija un mínimo de 7 miembros.',
      links: [{ label: 'PDF M1 pág. 28 ↗', href: PDF_M1 + '#page=28' }, { label: 'Hoja de Oro M1 ↗', href: 'hoja-de-oro.html#mod1' }]
    },
    salas: {
      badge: 'Salas · Ingreso y Remoción · M1 págs. 27–30',
      title: 'Salas I, II y III · Designación y Remoción',
      items: [
        ['Sala Tercera (Acordadas)', 'Dicta las acordadas reglamentarias que fijan el funcionamiento interno de todas las dependencias del Poder Judicial.'],
        ['Remoción SCJM: Juicio Político', '4 causales en Mendoza: mal desempeño, delito en funciones, crímenes comunes y desorden de conducta. Cualquier habitante en plenitud de derechos civiles puede acusar ante Diputados.'],
        ['Inferiores: Consejo + Jury', 'Ingreso: Consejo de la Magistratura (terna vinculante de 3) → Gobernador → Senado en sesión pública. Remoción: Jury de Enjuiciamiento (SCJM + igual n.º senadores + igual n.º diputados).']
      ],
      trap: 'No confundas Juicio Político (ministros de la SCJM) con Jury de Enjuiciamiento (jueces de 1ª instancia y Cámaras provinciales).',
      links: [{ label: 'PDF M1 pág. 27 ↗', href: PDF_M1 + '#page=27' }]
    },
    depscj: {
      badge: 'Dependencias Directas SCJ · M2 pág. 69 · M4 pág. 9',
      title: 'Oficinas Directas de la SCJM',
      items: [
        ['Oficina de Profesionales de la SCJ', 'Lleva el Registro de Abogados/as del Niño (reglamentado por Resolución de Presidencia N.º 35.565).'],
        ['Dirección de la Mujer, Género y Diversidad', '«Dra. Carmen María Argibay»: órgano de aplicación del Protocolo contra Violencia Laboral (Acordada 30.979).']
      ],
      trap: 'El Registro de Abogados/as del Niño NO lo lleva el Ministerio Público de la Defensa y Pupilar: lo lleva la Oficina de Profesionales de la SCJ.',
      links: [{ label: 'PDF M2 pág. 69 ↗', href: PDF_M2 + '#page=69' }]
    },
    contencioso: {
      badge: 'Instancia Única · M1 pág. 29 · M2 pág. 77',
      title: 'Empleo Público y Contencioso-Administrativo',
      items: [
        ['Por qué va directo a la SCJM', 'En Mendoza no existe un fuero contencioso-administrativo de primera instancia.'],
        ['Requisito previo', 'Previa denegación expresa o tácita de la autoridad administrativa competente, la SCJM decide la causa contencioso-administrativa en única instancia (art. 144 C.M.).']
      ],
      trap: 'Los reclamos de empleo público provincial NO tramitan ante las Cámaras Laborales: van directo ante la SCJM.',
      links: [{ label: 'PDF M2 pág. 77 ↗', href: PDF_M2 + '#page=77' }]
    },
    mpf: {
      badge: 'Ley 8008 · M1 págs. 27–28 · M2 págs. 65 y 104',
      title: 'Ministerio Público Fiscal (MPF)',
      items: [
        ['Autoridad máxima', 'Procurador General (designado por PE con acuerdo del Senado; inamovible mientras dure buena conducta). Defiende la legalidad y los intereses generales de la sociedad.'],
        ['En Fuero de Familia', 'Está conformado por las Fiscalías Civiles del Poder Judicial.'],
        ['En Penal y Penal Juvenil', 'Penal adultos: Unidades Fiscales (investigan y acusan). Penal Juvenil: Fiscalías Penales de Menores (adultos solo si participan mayores y menores en un mismo hecho).']
      ],
      trap: 'En Familia el MPF son las Fiscalías Civiles — nunca las confundas con las Asesorías de NNA (que son del MPD y Pupilar).',
      links: [{ label: 'PDF M1 pág. 27 ↗', href: PDF_M1 + '#page=27' }, { label: 'PDF M2 pág. 65 ↗', href: PDF_M2 + '#page=65' }]
    },
    mpd: {
      badge: 'Ley 8928 · M1 pág. 28 · M2 págs. 65 y 104',
      title: 'Ministerio Público de la Defensa y Pupilar',
      items: [
        ['Autoridad máxima', 'Defensor/a General (PE con acuerdo del Senado). Permanece 5 años en funciones y puede ser confirmado/a.'],
        ['En Fuero de Familia', 'Conformado por el Cuerpo de Co-defensores de Familia y las Asesorías de NNA y Personas con Capacidad Restringida (pata Pupilar, art. 103 CCCN, participación necesaria).'],
        ['En Penal Juvenil', 'Defensores/as Penales Juveniles especializados en toda la provincia (distintos de los defensores de adultos).']
      ],
      trap: 'El Defensor General dura 5 años (confirmable). Y el Registro de Abogados del Niño NO depende del MPD, sino de la Oficina de Profesionales de la SCJ.',
      links: [{ label: 'PDF M1 pág. 28 ↗', href: PDF_M1 + '#page=28' }]
    },
    'cam-civil': {
      badge: '2ª Instancia · M2',
      title: 'Cámaras de Apelaciones Civiles',
      items: [
        ['Función', 'Revisan en segunda instancia las sentencias y resoluciones apelables dictadas por Juzgados Civiles, de Paz, Tributarios y Concursales.'],
        ['Recurso posterior', 'Sus decisiones definitivas pueden ser recurridas por vía extraordinaria ante la SCJM.']
      ],
      trap: 'A diferencia del Fuero Laboral (instancia única), los fueros Civil, Paz, Tributario, Concursal y Familia son de doble instancia.',
      links: [{ label: 'Hoja de Oro M2 ↗', href: 'hoja-de-oro.html#mod2' }]
    },
    'cam-fam': {
      badge: '2ª Instancia · M2 pág. 64',
      title: 'Cámara de Familia y Violencia Familiar',
      items: [
        ['Función', 'Órgano de segunda instancia que revisa las decisiones de los GEJUAF y Juzgados Unipersonales de Familia de la provincia.']
      ],
      trap: 'Es una Cámara especializada de Familia y Violencia Familiar (distinta de las Cámaras Civiles).',
      links: [{ label: 'PDF M2 pág. 64 ↗', href: PDF_M2 + '#page=64' }]
    },
    'trib-penal': {
      badge: 'Juicio Oral · M2 págs. 94 y 103–104',
      title: 'Tribunales Orales (Penal y Penal Juvenil)',
      items: [
        ['Penal Colegiado (Adultos)', 'Tribunales Penales Colegiados (TPC). En la 4ª Circunscripción intervienen los TPC de la 1ª Circunscripción.'],
        ['Penal Juvenil (2 Tribunales de 3 jueces)', 'Mendoza recibe causas de 1ª y 3ª Circunscripciones. San Rafael recibe causas de 2ª y 4ª Circunscripciones.']
      ],
      trap: '¡Cruce clásico! En Penal Adultos 4ª Circ. va a 1ª Circ.; en Penal Juvenil 4ª Circ. va a San Rafael (2ª Circ.).',
      links: [{ label: 'PDF M2 pág. 103 ↗', href: PDF_M2 + '#page=103' }]
    },
    civil: {
      badge: 'CPCCyT Ley 9001 · M2 págs. 2–52',
      title: 'Fuero Civil, Comercial, Paz y Tributario',
      items: [
        ['Cuantía en JUS (art. 5 y 7)', 'Pequeñas Causas (Paz): ≤ 3 JUS (consumo/vecinal, gratuito). Paz Letrado: ≤ 20 JUS + desalojos, locaciones, monitorios. Civil y Comercial: > 20 JUS + amparo y hábeas data.'],
        ['Paz Letrado Departamental', 'Suma competencia Contravencional (Ley 9099, sin patrocinio obligatorio ni defensa gratuita, fuera de lista pública), Tributario Municipal y Familia residual (art. 15 Ley 9120).'],
        ['Plazos críticos', 'Contestación civil: 20 d. · Oposición monitorio común y apremio: 5 d. · Oposición desalojo: 15 d. · Prueba total apremio: 30 d. · Apelación apremio: 3 d.']
      ],
      trap: 'En el juicio de apremio NO puede plantearse la inconstitucionalidad del tributo y la prueba debe producirse totalmente en 30 días.',
      links: [{ label: 'PDF M2 pág. 24 ↗', href: PDF_M2 + '#page=24' }, { label: 'PDF M2 pág. 47 ↗', href: PDF_M2 + '#page=47' }]
    },
    concursal: {
      badge: 'Ley 24.522 + CPCCyT arts. 359–372 · M2 págs. 52–63',
      title: 'Fuero Concursal',
      items: [
        ['Organización en Mendoza (pág. 62)', '1ª y 4ª Circ.: 1°, 2° y 3° Juzgados Concursales. 2ª Circ.: TGA N° 1 (San Rafael) y 3° Civil (Alvear). 3ª Circ.: 4° Juzgado Civil.'],
        ['Rol del Síndico', 'En Preventivo vigila (el deudor conserva administración y legitimación). En Quiebra desplaza, administra y liquida (art. 110 LCQ).'],
        ['Plazos del Gráfico de Quiebra (pág. 112)', 'Tras sentencia art. 88, el deudor puede pedir: Reposición (5 d.), Incompetencia (5 d.) y Conversión (10 d.).']
      ],
      trap: 'Acordate del trío 5–5–10 de la Quiebra (Conversión = 10 días) y que en Concurso del Consumidor no hay etapa verificatoria (25 días conformidades).',
      links: [{ label: 'PDF M2 pág. 62 ↗', href: PDF_M2 + '#page=62' }, { label: 'Gráfico Quiebra pág. 112 ↗', href: PDF_M2 + '#page=112' }]
    },
    familia: {
      badge: 'Ley 9120 / Ley 9609 · M2 págs. 63–70',
      title: 'Fuero de Familia y Violencia Familiar',
      items: [
        ['Sistema Informático Exclusivo', 'Es el ÚNICO fuero de Mendoza que utiliza Iurix Flex (complementado por Agenda Electrónica, Portal, SINEJ y Bus Federal).'],
        ['Organización y 4 Procesos', 'GEJUAF + Juzgados Unipersonales (departamentalizados) + Paz residual en 2ª y 3ª Circ. → 2ª Inst.: Cámara de Familia y VF. 4 procesos: ordinario por audiencias, abreviado, urgente y especiales.'],
        ['Reforma Ley 9609 (febrero 2025)', 'Fin principal: agilizar procesos de adopción, incorporar nuevas tecnologías de notificación y priorizar protección de derechos de NNA.']
      ],
      trap: 'MPF = Fiscalías Civiles. MPD = Co-defensores + Asesorías NNA. Abogados Ad-Hoc = paga el Poder Judicial. Registro Abogados del Niño = Oficina de Profesionales SCJ.',
      links: [{ label: 'PDF M2 pág. 65 ↗', href: PDF_M2 + '#page=65' }, { label: 'PDF M2 pág. 69 ↗', href: PDF_M2 + '#page=69' }]
    },
    laboral: {
      badge: 'CPL · M2 págs. 70–86',
      title: 'Fuero Laboral (Instancia Única)',
      items: [
        ['12 Cámaras en Instancia Única', '7 en 1ª Circ., 2 en 2ª, 2 en 3ª y 1 en 4ª. Integradas por 3 jueces (fallan en colegiada o sala unipersonal); sus sentencias solo se recurren ante la SCJM.'],
        ['Sistema y Resoluciones', 'Iurix ADF + MECLA (sorteo y poder apud acta gratuito) + SINEJ + BNA Net + ReDAM. 4 resoluciones: Constancias, Decretos, Autos y Sentencia.'],
        ['Plazos y Gratuidad', 'Contestación demanda: 8 días hábiles + 3 días traslado al actor. En costas, el trabajador paga todo EXCEPTO Tasa de Justicia.']
      ],
      trap: 'Que una Cámara Laboral falle en sala unipersonal (1 solo juez) NO cambia nada: sigue siendo instancia única recurrible solo ante la SCJM.',
      links: [{ label: 'PDF M2 pág. 75 ↗', href: PDF_M2 + '#page=75' }]
    },
    penal: {
      badge: 'Ley 6730 · 9040 · 9106 · M2 págs. 86–101',
      title: 'Fuero Penal Colegiado',
      items: [
        ['Colegios de Jueces + OGAP', 'Sistema acusatorio (quien investiga no juzga). JPC y TPC como colegios de jueces; OGAP asume toda la gestión administrativa.'],
        ['Juicio por Jurados (Ley 9106)', 'Delitos consumados arts. 79, 79+41 bis, 80, 124, 165, 166 inc. 1 CP + conexos. 12 titulares + 4 suplentes (18–75 años, paridad, carga pública).'],
        ['Reglas del Debate y Cesura', 'Ni juez ni jurado pueden preguntar. Veredicto unánime (2.º estancamiento = absolución). Condena sin prisión perpetua → audiencia de cesura sin el jurado.']
      ],
      trap: 'Sistema informático: LeD (audiencias videograbadas con Teams/Kenos por Ac. 32.182). En 4ª Circ. intervienen los TPC de 1ª Circ.',
      links: [{ label: 'PDF M2 pág. 95 ↗', href: PDF_M2 + '#page=95' }, { label: 'PDF M2 pág. 98 ↗', href: PDF_M2 + '#page=98' }]
    },
    juvenil: {
      badge: 'Ley 27.801 + Ley 9735 · M2 págs. 102–109',
      title: 'Fuero Penal Juvenil',
      items: [
        ['Punibilidad y Sistema', '14 años hasta las 0 hs. del día que cumplen 18 (todos los delitos, incluso leves y tentados). Sistema: LeD Penal Juvenil (SIEMPRE PRIVADO).'],
        ['7 Juzgados + 2 Tribunales', 'Juzgados unipersonales: 3 (1ª), 2 (2ª: S. Rafael y Alvear), 1 (3ª: S. Martín), 1 (4ª: Tunuyán) + Malargüe multifuero. 2 Tribunales (3 jueces): Mendoza (1ª+3ª) y San Rafael (2ª+4ª).'],
        ['5 Principios Específicos', 'Legalidad, excepcionalidad de la privación de libertad, especialización, igualdad y no discriminación, y no regresividad.']
      ],
      trap: 'Fiscalías de adultos solo intervienen si en un mismo hecho se investiga participación conjunta de mayores y menores.',
      links: [{ label: 'PDF M2 pág. 103 ↗', href: PDF_M2 + '#page=103' }, { label: 'PDF M2 pág. 108 ↗', href: PDF_M2 + '#page=108' }]
    },
    'soporte-civil': {
      badge: 'BLSG y Apremio · M2 págs. 17–20 y 43–52',
      title: 'Mesas, BLSG Automatizado y Apremio',
      items: [
        ['BLSG vía SINTyS (5 parámetros excluyentes)', 'Se deniega si: supera 8 SMVM, tiene ≥2 inmuebles, ≥3 automotores <7 años, aeronaves o embarcaciones → Incidente de BLSG.'],
        ['Recaudadores Fiscales (Apremio)', 'Honorarios solo al ejecutado con tope del 20%. Hasta 2 Oficiales de Justicia Ad-Hoc + 2 Receptores Ad-Hoc, vigencia 2 años.']
      ],
      trap: 'Notificación en domicilio real (art. 68 inc. 1): traslado de demanda, citación a comparendo/audiencias y medidas precautorias una vez cumplidas.',
      links: [{ label: 'PDF M2 pág. 20 ↗', href: PDF_M2 + '#page=20' }]
    },
    'aux-familia': {
      badge: 'Dependencia SCJ · M2 págs. 65–67',
      title: 'Los 5 Organismos Auxiliares de Familia',
      items: [
        ['1) CAI + Equipo Especializado en VF', 'Dependiente de SCJ. El Equipo de Violencia Familiar se integra con área médica, psicología y trabajo social.'],
        ['2) RPA · 3) Mediadores', 'RPA (Adopción): asiento en Ciudad de Mendoza + delegación en San Rafael. Cuerpo de Mediadores: previo y obligatorio (art. 23 Ley 9120).'],
        ['4) Abogados Ad-Hoc · 5) Personas de Apoyo', 'Abogados del foro local cuyos honorarios están a cargo del Poder Judicial. Personas de Apoyo para capacidad restringida sin entorno familiar.']
      ],
      trap: 'Todos estos 5 organismos dependen jerárquica y funcionalmente de la SCJM.',
      links: [{ label: 'PDF M2 pág. 66 ↗', href: PDF_M2 + '#page=66' }]
    },
    'prev-laboral': {
      badge: 'Instancias Previas · M2 págs. 76–77',
      title: 'Los 4 Caminos Previos en Laboral',
      items: [
        ['Despido común (Ley 8990)', 'OCL obligatoria → Cámara Laboral (instancia única).'],
        ['Accidente / Enfermedad (Ley 9017)', 'Comisión Médica SRT obligatoria (CM N° 4 Capital · CM N° 27 San Rafael; deleg. adm. San Martín y Tunuyán) → Cámara Laboral.'],
        ['Servicio Doméstico (Ley 26.844)', 'OCL → si no concilian, Subsecretaría de Trabajo de Mendoza → Cámara Laboral SOLO en grado de apelación.']
      ],
      trap: 'En servicio doméstico la Cámara Laboral NO interviene en instancia única tras la OCL: primero resuelve la Subsecretaría de Trabajo.',
      links: [{ label: 'PDF M2 pág. 77 ↗', href: PDF_M2 + '#page=77' }]
    },
    ogap: {
      badge: 'Ley 9040 · M2 págs. 94–95',
      title: 'Oficinas de Gestión Administrativa Penal (OGAP)',
      items: [
        ['Misión central', 'Separar la gestión administrativa de la función jurisdiccional para que los jueces se concentren en escuchar, controlar legalidad y resolver.'],
        ['Funciones', 'Agenda de audiencias, organización de salas/tecnología (Teams/Kenos), asignación y reemplazo de jueces, coordinación de traslados, RRHH y atención al público.']
      ],
      trap: 'Los jueces penales ya no administran un juzgado tradicional: actúan como colegios de jueces asistidos por la OGAP.',
      links: [{ label: 'PDF M2 pág. 95 ↗', href: PDF_M2 + '#page=95' }]
    },
    'ejec-juvenil': {
      badge: 'Circuito Ejecutivo · M2 págs. 104–105',
      title: 'UPANA, Ex COSE y Medidas Alternativas',
      items: [
        ['UPANA (Min. Seguridad y Justicia)', 'Comisarías especializadas en Godoy Cruz (ex DINAF), San Rafael, Alvear y Junín. SOLO para detención temporaria o provisoria.'],
        ['Dirección de Internación («Ex COSE»)', 'Dependiente de la Dirección de Responsabilidad Penal Juvenil: único lugar para privación de libertad institucionalizada.'],
        ['Dirección de Medidas Alternativas', 'Ejecuta y sigue medidas de proyecto de vida y penas no privativas de libertad.']
      ],
      trap: 'Nunca pongas que las UPANA alojan condenados: solo sirven para detención temporaria/provisoria.',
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
        ['1ª y 4ª Circunscripciones', '1°, 2° y 3° Juzgados de Procesos Concursales (Mendoza es una de las 5 jurisdicciones del país con juzgados específicos).'],
        ['2ª y 3ª Circunscripciones', '2ª Circ.: TGA N° 1 (San Rafael) y 3° Civil (Alvear). 3ª Circ.: 4° Juzgado Civil.']
      ],
      trap: 'En Concursal, Valle de Uco (4ª) sube al Norte hacia los 3 Juzgados Concursales de la 1ª Circunscripción.'
    },
    laboral: {
      badge: 'Capa Territorial · Laboral + SRT',
      title: '12 Cámaras Laborales y Comisiones Médicas SRT',
      c1: ['7 Cámaras Laborales', 'CM N° 4 (Capital)'],
      c2: ['2 Cámaras Laborales', 'CM N° 27 (San Rafael)'],
      c3: ['2 Cámaras Laborales', 'Deleg. adm. SRT (S. Martín)'],
      c4: ['1 Cámara Laboral', 'Deleg. adm. SRT (Tunuyán)'],
      arrows: [],
      items: [
        ['12 Cámaras en Instancia Única', 'Distribución exacta: 7 en 1ª · 2 en 2ª · 2 en 3ª · 1 en 4ª. Ninguna circunscripción es absorbida.'],
        ['Comisiones Médicas SRT (solo 2)', 'CM N° 4 en Ciudad de Mendoza y CM N° 27 en San Rafael. En San Martín y Tunuyán hay delegaciones administrativas.']
      ],
      trap: 'No confundas Comisiones Médicas (solo 2: N° 4 y N° 27) con delegaciones administrativas (San Martín y Tunuyán).'
    },
    penal: {
      badge: 'Capa Territorial · Penal Colegiado',
      title: 'Fuero Penal Colegiado (Adultos)',
      c1: ['JPC y TPC propios', 'TPC atienden también 4ª'],
      c2: ['JPC y TPC propios', 'Zona Sur'],
      c3: ['JPC y TPC propios', 'Zona Este'],
      c4: ['JPC en Tunuyán', 'Juicios TPC → 1ª Circ.'],
      arrows: [
        { d: 'M 340 236 Q 308 194 353 159', color: '#285dab', marker: 'url(#map-arr-north)', label: '4ª → TPC de 1ª Circ.', lx: 124, ly: 196 }
      ],
      items: [
        ['Absorción de Tribunales (TPC)', 'En la 4ª Circunscripción, cuando interviene Tribunal Penal Colegiado, actúan los TPC de la 1ª Circunscripción.'],
        ['Gestión administrativa', 'En todas las circunscripciones las OGAP (Ley 9040) organizan audiencias, salas y reemplazos.']
      ],
      trap: 'Penal Adultos (TPC) y Concursal suben de 4ª → 1ª. Solo Penal Juvenil baja de 4ª → 2ª (San Rafael).'
    },
    familia: {
      badge: 'Capa Territorial · Familia + RPA',
      title: 'Fuero de Familia Departamentalizado y RPA',
      c1: ['6 GEJUAF + Unip. Lavalle', 'Sede Central RPA'],
      c2: ['GEJUAF SR + Mal./Alv.', 'Delegación RPA + Paz'],
      c3: ['GEJUAF SM + Rivadavia', '+ Paz residual'],
      c4: ['GEJUAF Tunuyán', '+ Tupungato y S. Carlos'],
      arrows: [],
      items: [
        ['1ª Circ. (7 deptos.)', 'GEJUAF en Capital, Guaymallén, Godoy Cruz, Las Heras, Maipú y Luján + Juzgado Unipersonal en Lavalle.'],
        ['2ª, 3ª y 4ª Circ.', '2ª: GEJUAF San Rafael + Unip. Malargüe/Alvear. 3ª: GEJUAF San Martín + Unip. Rivadavia. 4ª: GEJUAF Tunuyán + Unip. Tupungato/San Carlos.'],
        ['RPA y Paz residual', 'RPA: asiento en Ciudad de Mendoza y delegación en San Rafael. Juzgados de Paz con competencia familiar residual en 2ª y 3ª Circ.']
      ],
      trap: 'Lavalle es el único departamento de 1ª Circ. con Juzgado Unipersonal de Familia (los otros 6 tienen GEJUAF).'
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
  let memoryMode = false;
  let challengeMode = false;
  let challengeIdx = 0;
  let challengeAnswered = false;
  let stats = loadStats();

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
  function switchView(v) {
    activeView = v;
    viewTabs.forEach(t => {
      const on = t.dataset.view === v;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    viewPanels.forEach(p => p.classList.toggle('hide', p.id !== 'view-' + v));
    updateMemoryCounter();
  }
  viewTabs.forEach(t => t.addEventListener('click', () => switchView(t.dataset.view)));

  // ==================== TREE INSPECTOR (OCULTABLE) ====================
  const treeGrid = document.getElementById('treeGrid');
  const toggleInspectorBtn = document.getElementById('toggleInspectorBtn');
  let inspectorOpen = false;

  function setInspectorOpen(open) {
    inspectorOpen = open;
    treeGrid.classList.toggle('inspector-collapsed', !open);
    toggleInspectorBtn.textContent = open ? '✕ Ocultar ficha' : '📋 Ficha';
    toggleInspectorBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  toggleInspectorBtn.addEventListener('click', () => setInspectorOpen(!inspectorOpen));

  function renderTreeInspector(id, autoOpen) {
    const d = NODE_DATA[id];
    if (!d) return;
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
    if (autoOpen) setInspectorOpen(true);
  }

  document.querySelectorAll('#svgTree .svg-node').forEach(node => {
    node.addEventListener('click', (e) => {
      if (wasDragging) return;
      if (memoryMode && e.target.closest('.mem-item')) return;
      if (challengeMode && CHALLENGES[challengeIdx].view === 'tree') {
        handleChallengePick(node.dataset.id, node);
        return;
      }
      renderTreeInspector(node.dataset.id, true);
    });
  });

  // ==================== ROUTE HIGHLIGHTING ====================
  document.querySelectorAll('#view-tree .pill[data-route]').forEach(btn => {
    btn.addEventListener('click', () => {
      const route = btn.dataset.route;
      document.querySelectorAll('#view-tree .pill[data-route]').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('#svgTree .svg-node, #svgTree .svg-edge').forEach(el => {
        if (route === 'all') {
          el.classList.remove('dimmed', 'flow-anim');
        } else {
          const tags = (el.dataset.tags || '').split(' ');
          const match = tags.includes(route);
          el.classList.toggle('dimmed', !match);
          if (el.classList.contains('edge-flow')) {
            el.classList.toggle('flow-anim', match);
          }
        }
      });
    });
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

  function renderMapLayer(key) {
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
    btn.addEventListener('click', () => renderMapLayer(btn.dataset.layer));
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

  memoryToggle.addEventListener('click', () => {
    memoryMode = !memoryMode;
    document.body.classList.toggle('memory-mode', memoryMode);
    memoryToggle.classList.toggle('active', memoryMode);
    memoryToggle.setAttribute('aria-pressed', memoryMode ? 'true' : 'false');
    revealAllBtn.classList.toggle('hide', !memoryMode);
    if (memoryMode) {
      document.querySelectorAll('.mem-item').forEach(i => i.classList.remove('revealed'));
    }
    updateMemoryCounter();
  });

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
  function loadChallengeQuestion() {
    clearChallengeMarks();
    challengeAnswered = false;
    const ch = CHALLENGES[challengeIdx];
    switchView(ch.view);
    if (ch.view === 'map' && ch.layer) renderMapLayer(ch.layer);
    if (ch.view === 'tree') {
      document.querySelector('#view-tree .pill[data-route="all"]').click();
      vb = { ...BASE_VB };
      applyVB();
    }
    challengeEyebrow.textContent = '🎯 Desafío ' + (challengeIdx + 1) + ' de ' + CHALLENGES.length + ' · Hacé clic en el diagrama';
    challengePrompt.textContent = ch.q;
    challengeFeedback.textContent = ch.view === 'tree'
      ? 'Tocá directamente el órgano/bloque correcto en el Árbol Jerárquico.'
      : 'Tocá directamente la circunscripción correcta en el Mapa de Mendoza.';
    updateScoreUI();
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

  function setChallengeMode(on) {
    challengeMode = on;
    challengeToggle.classList.toggle('challenge-active', on);
    challengeToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    challengeBar.classList.toggle('hide', !on);
    if (on) {
      if (memoryMode) memoryToggle.click();
      loadChallengeQuestion();
    } else {
      clearChallengeMarks();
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

  // ==================== INIT ====================
  renderTreeInspector('scjm');
  renderMapLayer('juvenil');
  applyVB();
})();
