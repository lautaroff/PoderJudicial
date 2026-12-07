'use strict';

(function () {
  const PDF_M2 = 'biblioteca/2026/programa/Concurso-Ingreso-2026-SCJM-Modulo-2-El-Poder-Judicial-de-Mendoza-Material-de-Estudio.pdf';

  // 4 familias cromáticas de PLAZOS + 1 familia neutra para transiciones sin plazo
  const PILL_FAM = {
    express: { bg: '#fdf0f2', stroke: '#a63749', text: '#a63749', isTime: true },  // Hasta 3 días / hs
    corto:   { bg: '#fff8e6', stroke: '#9a6e14', text: '#9a6e14', isTime: true },  // 5 a 8 días
    medio:   { bg: '#edf3fc', stroke: '#285dab', text: '#285dab', isTime: true },  // 10 a 20 días
    largo:   { bg: '#eaf6f6', stroke: '#0b7274', text: '#0b7274', isTime: true },  // 25 días, meses o años
    paso:    { bg: '#f1f5f8', stroke: '#7b92a6', text: '#355066', isTime: false }  // Transición (sin plazo)
  };

  const FUERO_COL = {
    civil:     { stroke: '#285dab', tint: '#edf3fc' },
    concursal: { stroke: '#0b7274', tint: '#eaf6f6' },
    familia:   { stroke: '#7354a5', tint: '#f3effa' },
    laboral:   { stroke: '#936c17', tint: '#fdf6e3' },
    penal:     { stroke: '#af466c', tint: '#fbecf2' },
    juvenil:   { stroke: '#1c354a', tint: '#e8eff5' }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==================== CATÁLOGO AUDITADO: 9 RECORRIDOS + 3 GEMELOS TRAMPOSOS ====================
  // viewBox ancho = 1400 para garantizar pasillos amplios (>= 92 px) y cero colisiones.
  const PROCESSES = {
    civil: {
      group: 'main',
      dot: '#285dab',
      label: '1. Civil y Pequeñas Causas',
      title: 'Civil Común (Conocimiento) y Pequeñas Causas',
      badge: 'CPCCyT Ley 9001 · M2 págs. 4–10 y 33–34',
      vbH: 504,
      lanes: [
        { y: 54, h: 184, title: 'CARRIL A · CONOCIMIENTO (Resp. civil y consumo: Civil > 20 JUS · Paz ≤ 20 JUS sin intereses · Doble Instancia)', color: '#285dab' },
        { y: 252, h: 184, title: 'CARRIL B · PEQUEÑAS CAUSAS (Justicia de Paz · Consumo indiv. ≤ 3 JUS y vecinales* · Gratuito)', color: '#0b7274' }
      ],
      nodes: [
        // Carril A (completo y explícito según M2 págs. 4–10 y 34)
        { id: 'c-dem', kind: 'start', x: 26, y: 108, w: 154, h: 90, title: 'Demanda MEV', sub: 'Notifica domicilio\nreal, legal, especial\no social (art. 68)', fuero: 'civil',
          info: ['Inicio digital (art. 55 CPCCyT)', 'Se presenta en Mesa de Entradas Virtual (MEV) con ficha (Auto Adm. 31/07/97) y se sortea juzgado. El traslado de demanda se notifica en el domicilio real, legal, especial o social (art. 68 inc. 1).', 'Resoluciones del juez (art. 86): Decretos 2 días · Autos 10 días · Sentencias 30 días.'] },
        { id: 'c-con', kind: 'step', x: 274, y: 106, w: 158, h: 94, head: 'DEFENSA', title: 'Contestación', sub: 'Responde demanda\ny ofrece toda prueba', fuero: 'civil',
          info: ['Contestación de demanda', 'El demandado dispone de 20 días para contestar y ofrecer toda su prueba. A diferencia de Laboral (8 días hábiles), aquí rige el plazo amplio de 20 días.'] },
        { id: 'c-ini', kind: 'step', x: 526, y: 102, w: 204, h: 102, head: 'INDELEGABLE (ART. 172)', title: 'Audiencia Inicial', sub: 'Personal (no suspende si falta)\nConcilia · sanea · prueba no oral\nFija fecha Audiencia Final', fuero: 'civil',
          info: ['Audiencia Inicial (art. 172 · M2 págs. 8 y 34)', 'Se fija a los 20 días de contestar (notificación al domicilio real, dirección electrónica y domicilio procesal electrónico). Comparecencia personal (incomparecencia injustificada no suspende). El juez intenta conciliación, resuelve excepciones previas, fija hechos, admite prueba (incluida prueba no oral) y fija de común acuerdo la fecha de Audiencia Final.'] },
        { id: 'c-fin', kind: 'step', x: 896, y: 102, w: 204, h: 102, head: 'PRUEBA ORAL · VIDEO', title: 'Audiencia Final', sub: 'Partes notif. testigos y peritos\nInterroga peritos → testigos\nAlegatos 20 min · Autos Sent.', fuero: 'civil',
          info: ['Audiencia Final y regla de los 10 días (M2 págs. 9–10 y 34)', 'Si en la Inicial NO se fijó fecha (art. 173 inc. h), debe fijarse en un plazo mínimo de 10 días (excepción a la regla general de 5 días). Las PARTES notifican a testigos y peritos; el TRIBUNAL notifica a Amigos del Tribunal, MPF y Pupilar. Oral, pública, continua y videograbada: conciliación, interrogatorio (peritos → testigos), alegatos orales (20 min c/u) y llamamiento de autos.'] },
        { id: 'c-sen', kind: 'final', x: 1188, y: 102, w: 186, h: 102, head: 'DOBLE INSTANCIA', title: 'Sentencia → Cámara', sub: 'Desde llamamiento firme\nCámara Civil → SCJM', fuero: 'civil',
          info: ['Sentencia y Doble Instancia (art. 86)', 'El juez dicta sentencia en 30 días desde que queda firme el decreto de llamamiento de autos. Es apelable ante la Cámara de Apelaciones Civil (2ª instancia) y luego recurrible extraordinariamente ante la SCJM.'] },

        // Carril B: Pequeñas causas
        { id: 'p-rec', kind: 'start', x: 26, y: 300, w: 214, h: 102, title: 'Pequeñas Causas', sub: 'Consumo indiv. ≤ 3 JUS\nVecinales (sin d. reales,\ndelitos ni faltas)', fuero: 'concursal',
          info: ['Pequeñas Causas (art. 218 CPCCyT · M2 pág. 33)', 'Tramita ante Justicia de Paz (Oficina de Pequeñas Causas). Es gratuito. El tope de ≤ 3 JUS aplica a conflictos individuales de consumo; en vecinales quedan excluidos derechos reales sobre inmuebles, delitos, contravenciones o faltas.'] },
        { id: 'p-aud', kind: 'step', x: 350, y: 300, w: 216, h: 102, head: 'AUDIENCIA ÚNICA ORAL', title: 'Contestación y Prueba', sub: 'Demandado contesta y ofrece\nprueba oral · Concilia y\nproduce todo en el acto', fuero: 'concursal',
          info: ['Audiencia única concentrada (págs. 33–34)', 'Al fijar la audiencia (entre 15 y 30 días) se ordena el traslado de demanda. En esa misma audiencia el demandado contesta y ofrece prueba oralmente, se intenta conciliar y se produce la prueba.'] },
        { id: 'p-sen', kind: 'final', x: 662, y: 300, w: 196, h: 102, head: 'EN EL ACTO', title: 'Sentencia Inmediata', sub: 'Dictada en la\nmisma audiencia', fuero: 'concursal',
          info: ['Sentencia en la misma audiencia', 'El juez de Paz dicta sentencia inmediatamente al cerrar la audiencia única (sin esperar los 30 días del proceso ordinario).'] }
      ],
      arrows: [
        { from: [180, 152], to: [272, 152], pill: '20 días', subPill: 'desde notif.', fam: 'medio', quizQ: '¿Plazo para contestar demanda en proceso civil de conocimiento?', quizOpts: ['8 días', '15 días', '20 días', '30 días'], quizAns: '20 días', quizExp: 'Familia del 20: contestar una demanda civil completa lleva 20 días desde la notificación.' },
        { from: [432, 152], to: [524, 152], pill: '20 días', fam: 'medio', quizQ: '¿A cuántos días de contestar la demanda se fija la Audiencia Inicial civil?', quizOpts: ['5 días', '10 días', '20 días', '30 días'], quizAns: '20 días', quizExp: 'Audiencia Inicial a los 20 días de contestar (M2 pág. 34; en Ley 9001 art. 165 media traslado de 10 días al actor).' },
        { from: [730, 152], to: [894, 152], pill: 'Si no fijó: ≥ 10 días', subPill: 'tras prueba no oral', fam: 'medio', quizQ: 'Si en la Audiencia Inicial NO se fijó fecha de Audiencia Final (art. 173 inc. h), ¿en qué plazo mínimo debe fijarse?', quizOpts: ['Mínimo 3 días', 'Mínimo 5 días', 'Mínimo 10 días', 'Mínimo 20 días'], quizAns: 'Mínimo 10 días', quizExp: 'Regla general de audiencias: 5 días antes. Excepción de Audiencia Final sin fecha previa en la Inicial: plazo mínimo de 10 días (M2 pág. 9; 10 a 20 d. en art. 200 I).' },
        { from: [1100, 152], to: [1186, 152], pill: '30 días', subPill: 'llam. firme', fam: 'largo', quizQ: '¿Plazo del juez civil para dictar Sentencia de conocimiento (art. 86)?', quizOpts: ['10 días', '15 días', '20 días', '30 días'], quizAns: '30 días', quizExp: 'Escalera del art. 86 CPCCyT: Decretos 2 días · Autos 10 días · Sentencias 30 días desde el llamamiento firme.' },
        { from: [240, 350], to: [348, 350], pill: '15 a 30 días', fam: 'largo', quizQ: '¿En qué rango de días se fija la audiencia única de Pequeñas Causas?', quizOpts: ['3 a 5 días', '5 a 10 días', '10 a 20 días', '15 a 30 días'], quizAns: '15 a 30 días', quizExp: 'No confundir el monto de consumo (≤ 3 JUS) con el plazo de la audiencia (15 a 30 días).' },
        { from: [566, 350], to: [660, 350], pill: 'En el acto', fam: 'paso' }
      ],
      flags: [
        { x: 882, y: 294, w: 492, h: 112, kind: 'gold', title: '⚡ Reglas clave de Civil y Paz (M2 págs. 6–10 y 16)', text: 'Decretos: 2 días · Autos: 10 días · Pliego por exhorto: 2 días\nTestigos: mayores de 13 años · Regla general audiencias: 5 días antes\nFeria: enero + 10 d. háb. (10–31 jul.) · Horas hábiles: 7:00 a 21:00 hs\nLista notifica día sig. hábil (cautelares reservadas) · Archivo: 6 meses' }
      ],
      trap: 'No confundas Pequeñas Causas (≤ 3 JUS, audiencia en 15–30 días con sentencia en el acto) con Paz Letrado (≤ 20 JUS) ni Civil (> 20 JUS, contestación 20 días, sentencia 30 días).',
      pdfPage: 8
    },

    monitorios: {
      group: 'main',
      dot: '#285dab',
      label: '2. Monitorios',
      title: 'Monitorio Común, Desalojo y Pagaré de Consumo',
      badge: 'CPCCyT arts. 232–245 · M2 págs. 30–33',
      vbH: 604,
      lanes: [
        { y: 54, h: 214, title: 'CARRIL A · MONITORIO COMÚN (Paz Letrado · Cheque, pagaré, mutuo, alquileres, prenda, hipoteca, expensas, tarjeta, trib. municipal)', color: '#285dab' },
        { y: 280, h: 214, title: 'CARRIL B · MONITORIO DE DESALOJO (arts. 237–238 · Locación o comodato escrito · Vencimiento o falta de pago)', color: '#a63749' }
      ],
      nodes: [
        // Carril A
        { id: 'm-dem', kind: 'start', x: 26, y: 120, w: 170, h: 90, title: 'Demanda (art. 234)', sub: 'Título ejecutivo, inst.\npúblico o privado\ncertificado', fuero: 'civil',
          info: ['Monitorio Común (M2 págs. 29–30 y 32–33)', 'Tramita ante Paz Letrado. Procede con título con fuerza ejecutiva, instrumento público o privado reconocido/certificado (cheque, pagaré, mutuo, alquileres, prenda art. 242, hipoteca, expensas art. 243, tarjeta art. 244 y tributario municipal).'] },
        { id: 'm-sm', kind: 'step', x: 284, y: 114, w: 204, h: 102, head: 'SIN CONTRADICTORIO PREVIO', title: 'Sentencia Monitoria', sub: 'Ordena pago y traba\nembargo en el acto\n(Prenda: secuestro)', fuero: 'civil',
          info: ['Sentencia Monitoria inicial (M2 págs. 4, 29 y 32)', 'El juez examina el título sin oír antes al demandado y dicta sentencia monitoria en 5 días, ordenando el pago y trabando embargo en la misma resolución (en Prenda art. 242 / Ley 12.962 ordena el secuestro del vehículo).'] },
        { id: 'm-bif', kind: 'diamond', x: 564, y: 128, w: 92, h: 74, title: '¿Se opone?', fuero: 'civil',
          info: ['Bifurcación tras notificación', 'Si el demandado NO se opone en 5 días, el juez confirma la sentencia y pasa a ejecución/subasta. Si SÍ opone defensas taxativas (art. 235), se corre traslado al actor por 5 días.'] },
        { id: 'm-tras', kind: 'step', x: 760, y: 88, w: 204, h: 82, head: 'SÍ · DEFENSAS ART. 235', title: 'Traslado al Actor', sub: 'Contesta defensas\nSi hay prueba: fija audiencia', fuero: 'civil',
          info: ['Traslado de la oposición (5 días)', 'El actor tiene 5 días para contestar las defensas del art. 235. Si se ofreció prueba, el juez fija audiencia para sustanciarla.'] },
        { id: 'm-firme', kind: 'step', x: 760, y: 178, w: 204, h: 82, head: 'NO SE OPONE', title: 'Queda Firme', sub: 'Confirma sentencia →\nEjecución / Subasta', fuero: 'concursal',
          info: ['Confirmación y subasta', 'Vencidos los 5 días sin oposición, el juez confirma la sentencia monitoria y avanza la ejecución/subasta de bienes.'] },
        { id: 'm-fin', kind: 'final', x: 1064, y: 86, w: 308, h: 86, head: 'RESOLUCIÓN DEFINITIVA', title: 'Sentencia Definitiva', sub: 'En 10 días (NO 30)\nApelable ante Cámara Civil', fuero: 'civil',
          info: ['Sentencia monitoria definitiva', 'El juez tiene 10 días para resolver las defensas y dictar sentencia definitiva (apelable ante Cámara Civil).'] },

        // Carril B: Desalojo
        { id: 'd-dem', kind: 'start', x: 26, y: 346, w: 170, h: 90, title: 'Demanda Desalojo', sub: 'Locación / comodato\nescrito (vencimiento\no falta de pago)', fuero: 'penal',
          info: ['Monitorio de Desalojo (arts. 237–238 · M2 pág. 31)', 'Procede por vencimiento de contrato o falta de pago, acompañando contrato escrito de locación o comodato.'] },
        { id: 'd-sm', kind: 'step', x: 284, y: 340, w: 204, h: 102, head: 'EXAMEN DE TÍTULO', title: 'Sentencia Monitoria', sub: 'Oficial notifica y constata\nocupantes y calidad\n(menores: ETI / Municipio)', fuero: 'penal',
          info: ['Sentencia monitoria de desalojo (M2 págs. 31–32)', 'Se dicta en 5 días y otorga al demandado un plazo de 15 días para defenderse. Al notificar, el Oficial de Justicia constata ocupantes y su calidad; si hay menores, interviene ETI (Equipos Técnicos Interdisciplinarios) / Municipalidad / Asesoría NNA.'] },
        { id: 'd-bif', kind: 'diamond', x: 564, y: 354, w: 92, h: 74, title: '¿Se opone?', fuero: 'penal',
          info: ['¡Única excepción de 15 días!', 'En desalojo el demandado tiene 15 días (el triple que el común) para oponer defensas del art. 235. Si no opone, queda firme; si opone, sigue igual que el monitorio común.'] },
        { id: 'd-tras', kind: 'step', x: 760, y: 314, w: 204, h: 82, head: 'SÍ · DEFENSAS ART. 235', title: 'Traslado al Actor', sub: 'Contesta defensas\nSi hay prueba: fija audiencia', fuero: 'penal',
          info: ['Traslado al actor (5 días)', 'Igual que en el monitorio común: el actor tiene 5 días para responder y si hay prueba se fija audiencia para sustanciarla.'] },
        { id: 'd-firme', kind: 'step', x: 760, y: 404, w: 204, h: 82, head: 'NO SE OPONE', title: 'Queda Firme', sub: 'Confirma sentencia →\nRestitución inmueble', fuero: 'concursal',
          info: ['Confirmación', 'Si no opone defensas en 15 días, el juez confirma la orden de desalojo y restitución del inmueble.'] },
        { id: 'd-fin', kind: 'final', x: 1064, y: 312, w: 308, h: 86, head: 'RESOLUCIÓN DEFINITIVA', title: 'Sentencia Definitiva', sub: 'En 10 días (NO 30)\n→ Restitución del inmueble', fuero: 'penal',
          info: ['Sentencia definitiva de desalojo', 'El juez resuelve la oposición y dicta sentencia definitiva en 10 días.'] }
      ],
      arrows: [
        { from: [196, 165], to: [282, 165], pill: '5 días', fam: 'corto', quizQ: '¿En qué plazo dicta el juez la sentencia monitoria inicial?', quizOpts: ['2 días', '5 días', '10 días', '15 días'], quizAns: '5 días', quizExp: 'En todos los monitorios (común y desalojo), la sentencia monitoria inicial se dicta en 5 días sin oír antes al demandado.' },
        { from: [488, 165], to: [562, 165], pill: '5 días', subPill: 'desde notif.', fam: 'corto', quizQ: '¿Plazo del demandado para oponerse en un Monitorio Común?', quizOpts: ['3 días', '5 días', '10 días', '15 días'], quizAns: '5 días', quizExp: 'Monitorio Común = 5 días desde la notificación de la sentencia monitoria (solo Desalojo sube a 15 días).' },
        { from: [656, 152], to: [758, 129], pill: 'SÍ: 5 días', fam: 'corto', color: '#226a4a', quizQ: 'Si hay oposición en Monitorio, ¿qué plazo tiene el actor para contestar?', quizOpts: ['3 días', '5 días', '10 días', '15 días'], quizAns: '5 días', quizExp: 'Familia del 5: traslado al actor en monitorio = 5 días (solo si pasa el filtro de admisibilidad art. 235 III).' },
        { from: [656, 178], to: [758, 220], pill: 'NO', fam: 'paso', color: '#a63749' },
        { from: [964, 129], to: [1062, 129], pill: '10 días', subPill: 'en estado', fam: 'medio', quizQ: '¿Plazo del juez para dictar la Sentencia Definitiva en proceso monitorio?', quizOpts: ['5 días', '10 días', '20 días', '30 días'], quizAns: '10 días', quizExp: '¡Cuidado con el 30! 30 días es conocimiento civil; la sentencia definitiva monitoria es en 10 días desde que queda en estado (tras prueba si hubo).' },

        { from: [196, 391], to: [282, 391], pill: '5 días', fam: 'corto' },
        { from: [488, 391], to: [562, 391], pill: '15 días', subPill: 'desde notif.', fam: 'medio', color: '#a63749', quizQ: '¿Plazo del demandado para oponerse en el Monitorio de Desalojo?', quizOpts: ['5 días', '10 días', '15 días', '20 días'], quizAns: '15 días', quizExp: 'Desalojo (arts. 237–238, contrato escrito de locación o comodato) es la gran excepción: otorga 15 días desde la notificación por Oficial.' },
        { from: [656, 378], to: [758, 355], pill: 'SÍ: 5 días', fam: 'corto', color: '#226a4a' },
        { from: [656, 404], to: [758, 446], pill: 'NO', fam: 'paso', color: '#a63749' },
        { from: [964, 355], to: [1062, 355], pill: '10 días', subPill: 'autos firme', fam: 'medio' }
      ],
      flags: [
        { x: 26, y: 510, w: 1346, h: 78, kind: 'gold', title: '⚡ Pagaré de Consumo (art. 245 CPCCyT · «Título complejo» · M2 págs. 30–31)', text: 'Si se presume relación de consumo, el juez —de oficio o a pedido de parte— exige integrar el pagaré con la documentación causal (ej. mutuo) formando un «título complejo».\nHace prevalecer el art. 42 CN, art. 36 LDC y arts. 1097/1119/1120 CCCN (derecho de información) frente a la abstracción cambiaria.' }
      ],
      trap: 'Monitorio Común = 5 → 5 → 5 → 10. Monitorio de Desalojo = 5 → 15 → 5 → 10. ¡La sentencia definitiva del monitorio se dicta en 10 días, NO en 30 días!',
      pdfPage: 30
    },

    apremio: {
      group: 'main',
      dot: '#285dab',
      label: '3. Apremio y Cautelar',
      title: 'Proceso Tributario (Apremio) y Medida Cautelar Previa',
      badge: 'CPCCyT arts. 246–261 · M2 págs. 43–52',
      vbH: 548,
      lanes: [
        { y: 54, h: 184, title: 'CARRIL A · JUICIO DE APREMIO (Créditos tributarios y no tributarios · Recaudador: tope 20% solo al ejecutado)', color: '#285dab' },
        { y: 254, h: 184, title: 'CARRIL B · CAUTELAR PREVIA E INCIDENTES INDEPENDIENTES (4 reglas clave de Apremio)', color: '#9a6e14' }
      ],
      dividers: [
        { x: 540, y1: 282, y2: 426 },
        { x: 814, y1: 282, y2: 426 },
        { x: 1084, y1: 282, y2: 426 }
      ],
      nodes: [
        // Carril A
        { id: 'a-bol', kind: 'filter', x: 26, y: 102, w: 192, h: 100, head: 'PASO PREVIO + DEMANDA', title: 'Boleta y Demanda', sub: 'Pago ≥ 5 d. (dom. fiscal\nelectrónico) · Demanda y\nsentencia monitoria', fuero: 'laboral',
          info: ['Boleta de Deuda y Demanda (arts. 246–250 · M2 págs. 42–45 y 48–49)', 'Abarca créditos tributarios y no tributarios (ATM, Municipios, Cajas, Colegios). Competencia: domicilio fiscal/especial o lugar del bien/hecho gravado.\n• 6 requisitos de la Boleta de Deuda (art. 249): 1) Número; 2) Nombre del recaudador; 3) Nombre y domicilio del deudor; 4) Importe y naturaleza discriminado por conceptos; 5) Lugar y fecha de libramiento; 6) Plazo de pago administrativo NO inferior a 5 días (admite domicilio fiscal electrónico y firma electrónica timbrada).\n• Cambios de sujeto/domicilio se anotan en la boleta con firma del funcionario antes de notificar. Si no paga, demanda y sentencia monitoria.'] },
        { id: 'a-op', kind: 'step', x: 306, y: 102, w: 198, h: 100, head: 'SOLO 10 EXCEPCIONES', title: 'Oposición Ejecutado', sub: 'Otra exc.: rechazo sin trámite\nNo cuestiona tributo · Ausente:\nEstrados · APA no impide*', fuero: 'civil',
          info: ['Las 10 Excepciones, Prueba y 4 Actitudes del Demandado (art. 250 V–VII · págs. 46–47 y 51–52)', '• 4 caminos del demandado: 1) Comparecer y fijar domicilio sin contestar (evita Estrados); 2) Allanarse / cumplimiento voluntario (art. 260); 3) No comparecer (notifica en Estrados, art. 21); 4) Oponer excepciones en 5 días.\n• Las 10 excepciones taxativas: a) Incompetencia; b) Pago total o parcial; c) Exención fundada en ley; d) Prórroga; e) Litispendencia; f) Cosa juzgada (judicial o administrativa); g) Pendencia de recurso administrativo (de fecha anterior al requerimiento); h) Prescripción; i) Inhabilidad extrínseca del título (solo defectos formales); j) Falta de legitimidad sustancial pasiva.\n• Prueba estricta (inc. VII): pago, exención y prórroga solo con recibos oficiales o resolución firme ANTERIOR a la notificación de la boleta. Otra excepción o prueba distinta → rechazo sin trámite. Prohibido cuestionar inconstitucionalidad u origen del tributo; la APA NO impide apremio (*salvo resolución SCJM).'] },
        { id: 'a-tras', kind: 'step', x: 586, y: 102, w: 164, h: 100, head: 'DEFENSA FISCO', title: 'Traslado Actora', sub: 'Contesta defensas\ndel ejecutado', fuero: 'civil',
          info: ['Traslado a la parte actora', 'De las excepciones opuestas se corre traslado a la actora por 5 días.'] },
        { id: 'a-pru', kind: 'step', x: 838, y: 102, w: 192, h: 100, head: 'PRUEBA Y SENTENCIA', title: 'Prueba → Sentencia', sub: 'Toda la prueba en 30 días\nSentencia: art. 235 inc. III\n(régimen monitorio: 10 d.)', fuero: 'civil',
          info: ['Producción de prueba y Sentencia (art. 250 inc. VIII · pág. 47)', 'Los 30 días son el plazo máximo para producir TODA la prueba admitida; luego el juez dicta sentencia remitiendo al art. 235 inc. III (régimen monitorio = 10 días).'] },
        { id: 'a-ap', kind: 'final', x: 1126, y: 102, w: 246, h: 100, head: 'UNA DE LAS DOS «A»', title: 'Apelación → Cámara', sub: 'Cámara Civil\n(Recurso extraord. → SCJM)', fuero: 'civil',
          info: ['Apelación rápida (M2 pág. 52)', 'Las dos únicas cosas de 3 días en Apremio empiezan con «A»: Apelación de la sentencia (3 días) y traslado de Ampliación (3 días).'] },

        // Carril B: 4 bloques separados con divisores verticales
        { id: 'a-cau', kind: 'step', x: 26, y: 300, w: 212, h: 102, head: '1. CAUTELAR PREVIA', title: 'Embargo antes juicio', sub: 'Sin art. 112 (certif.) · 2 días\nSustituible · Cuentas: BCRA\nInhibición general sin art. 112', fuero: 'laboral',
          info: ['Cautelar Preventiva (art. 250 inc. II · págs. 45 y 49–50)', 'Puede pedirse antes del apremio sin cumplir el art. 112 CPCCyT (basta certificación de deuda). El juez resuelve en 2 días. Sustituible por garantía real o seguro de caución; embargo de cuentas vía oficio al BCRA; Inhibición General sin art. 112.'] },
        { id: 'a-cad', kind: 'step', x: 330, y: 300, w: 194, h: 102, head: 'CADUCA AUTOMÁTICO', title: 'Si no inicia juicio', sub: 'Cae embargo preventivo\nSalvo rec. adm.: 6 meses\ndesde firmeza administrativa', fuero: 'penal',
          info: ['Caducidad automática y prórroga (pág. 45)', 'Si no se promueve demanda en 6 meses caduca automáticamente. EXCEPCIÓN: si el afectado planteó recursos en sede administrativa, el plazo se extiende hasta 6 meses posteriores a que quede firme la resolución que agote la vía administrativa.'] },
        { id: 'a-ter', kind: 'step', x: 556, y: 300, w: 242, h: 102, head: '2. EMBARGOS Y TERCERO (258)', title: 'Levantamiento / Sustit.', sub: 'Tercero: vista 5 d. (→ tercería)\nDinero efectivo: sustituye SIN vista\nAmpl. s/susp. · Demás c/susp.', fuero: 'concursal',
          info: ['Orden de Embargo, Dinero y Tercero (arts. 254, 258 y 261 · págs. 50–51)', '• Orden de embargo (art. 254): si la sentencia no indica bienes, se traba en orden: 1° lo que ofrezca el ejecutado → 2° lo que indique el actor → 3° lo que determine el Oficial de Justicia.\n• Dinero embargado (art. 261): firme la sentencia → liquidación → vista al ejecutado → pago inmediato al acreedor.\n• Tercero perjudicado (art. 258 V): vista 5 días; si se rechaza no hay recurso (va a tercería).\n• Ejecutado pide sustituir con dinero efectivo suficiente: SIN vista a la contraria.\n• Apelación: ampliación de embargo = SIN efecto suspensivo; limitación/sustitución/levantamiento = CON efecto suspensivo.'] },
        { id: 'a-amp', kind: 'step', x: 834, y: 300, w: 230, h: 102, head: '3. OTRA «A» = 3 DÍAS', title: 'Ampliación Ejecución', sub: 'Si vencen nuevos períodos\nTraslado ejecutado: 3 días', fuero: 'civil',
          info: ['Ampliación (art. 251 · pág. 49)', 'Dictada la sentencia, si vencen nuevos períodos del impuesto puede ampliarse la ejecución con traslado al ejecutado por 3 días.'] },
        { id: 'a-eme', kind: 'step', x: 1102, y: 300, w: 270, h: 102, head: '4. AUXILIARES Y EMERGENCIA', title: '2-2-2 y Emergencia 1 año', sub: '2 Ofic. + 2 Recep. (2 a., caución)\nEmerg. 1 a. (certif.+prop.): NO susp.\nRecaud.: no transa sin autoriz.', fuero: 'juvenil',
          info: ['Recaudadores, Registro y Emergencia (art. 248, 250 III y 258 VI · págs. 43–48 y 51)', '• Registro de Recaudadores (público, gratuito, internet): a cargo de Oficina de Profesionales en 1ª Circ. y Delegaciones de la SCJ en las restantes.\n• Incompatibilidad y límites: recaudadores de entes FISCALES no pueden litigar contra Estado/Municipios (NO rige para recaudadores de entes NO fiscales como Cajas o Colegios). No pueden cobrar fuera del juicio ni desistir/transar sin autorización escrita; son personalmente responsables si el crédito prescribe por su dolo o culpa. Honorarios: tope 20% solo al ejecutado.\n• Auxiliares (2-2-2): hasta 2 Oficiales + 2 Receptores Ad-Hoc por recaudador, vigencia 2 años renovable con caución art. 112 inc. III.\n• Emergencia provincial: hasta 1 año desde declaración adm. (certificado damnificado + propiedad) para inembargabilidad/levantamiento, pero NO suspende el juicio.'] }
      ],
      arrows: [
        { from: [218, 152], to: [304, 152], pill: '5 días', subPill: 'tras notif. SM', fam: 'corto', quizQ: '¿Plazo del ejecutado para oponer excepciones en Apremio?', quizOpts: ['3 días', '5 días', '10 días', '15 días'], quizAns: '5 días', quizExp: 'Familia del 5 en Apremio: oposición = 5 días desde notificada la sentencia monitoria (solo 10 excepciones taxativas).' },
        { from: [504, 152], to: [584, 152], pill: '5 días', subPill: 'si admite', fam: 'corto' },
        { from: [750, 152], to: [836, 152], pill: '30 días', subPill: 'auto prueba', fam: 'largo', quizQ: '¿Plazo total máximo para producir TODA la prueba admitida en Apremio?', quizOpts: ['10 días', '15 días', '20 días', '30 días'], quizAns: '30 días', quizExp: 'Familia del 30: toda la prueba admitida en Apremio debe producirse en 30 días desde el auto admisorio (sentencia: 10 días, art. 236 inc. III).' },
        { from: [1030, 152], to: [1124, 152], pill: '3 días', subPill: 'desde notif.', fam: 'express', quizQ: '¿Plazo para apelar la sentencia en el proceso de Apremio?', quizOpts: ['2 días', '3 días', '5 días', '10 días'], quizAns: '3 días', quizExp: 'Las dos «A» de Apremio son de 3 días: Apelación (3 días) y Ampliación (3 días).' },
        { from: [238, 351], to: [328, 351], pill: '6 meses', subPill: 'desde traba*', fam: 'largo', quizQ: '¿En cuánto tiempo caduca la cautelar previa de Apremio si no se inicia demanda (sin recursos adm.)?', quizOpts: ['2 meses', '3 meses', '6 meses', '1 año'], quizAns: '6 meses', quizExp: 'Caduca a los 6 meses automáticamente desde la traba, salvo recursos administrativos (en cuyo caso corre 6 meses desde su firmeza).' }
      ],
      flags: [
        { x: 26, y: 454, w: 1346, h: 76, kind: 'red', title: '🚫 Trampas clásicas de Apremio (art. 250 incs. VI–VII y art. 258 inc. VI)', text: '1) Prohibido cuestionar inconstitucionalidad u origen del tributo · *Acción Procesal Administrativa (APA) NO impide apremio salvo resolución de la SCJM.\n2) La emergencia provincial (hasta 1 año desde declaración adm.) permite inembargabilidad o levantar embargos, pero NO suspende la tramitación del juicio.' }
      ],
      trap: 'En Apremio casi todo es 5 días (boleta, oposición, traslado, vista tercero). Solo las dos «A» son 3 días (Apelación y Ampliación). Emergencia (1 año) levanta embargos pero NO suspende el juicio.',
      pdfPage: 45
    },

    preventivo: {
      group: 'main',
      dot: '#0b7274',
      label: '4. Concurso Preventivo',
      title: 'Concurso Preventivo — Salvar la Empresa (Síndico VIGILA)',
      badge: 'Ley 24.522 · Gráfico oficial M2 pág. 111',
      vbH: 500,
      lanes: [
        { y: 54, h: 204, title: 'TRONCO CRONOLÓGICO DEL CONCURSO PREVENTIVO (El deudor conserva la administración; el síndico vigila)', color: '#0b7274' },
        { y: 274, h: 122, title: 'VÍAS DE IMPUGNACIÓN POSTERIORES A LA SENTENCIA VERIFICATORIA (Ramas eventuales)', color: '#285dab' }
      ],
      nodes: [
        { id: 'cp-1', kind: 'start', x: 26, y: 108, w: 192, h: 100, title: 'Apertura (art. 14)', sub: 'Prórroga 10 · Apertura 5\nLibros/gastos 2 · Edictos 5\n(No cumple → Desist. 30)', fuero: 'concursal',
          info: ['Inicio Concurso Preventivo (M2 pág. 111)', 'Si faltan requisitos formales: prórroga de 10 días. Resolución de apertura (art. 14): 5 días + sorteo/aceptación del síndico. Libros y gastos de correspondencia: 2 días; publicación de edictos: 5 días. El incumplimiento produce Desistimiento (art. 30).'] },
        { id: 'cp-2', kind: 'step', x: 306, y: 108, w: 198, h: 100, head: 'CRÉDITOS', title: 'Verificación de Créditos', sub: 'Obs.: 10 d. + 48 hs síndico\nInforme Individual: 20 días\n(Tarde: Verificación Tardía)', fuero: 'concursal',
          info: ['Etapa Verificatoria (M2 págs. 61 y 111)', 'Verificación tempestiva ante el síndico (15 a 20 días) → Observaciones (10 días + 48 hs del síndico) → Informe Individual (20 días). Quien llega fuera de término tramita el expediente satélite de Verificación Tardía.'] },
        { id: 'cp-3', kind: 'step', x: 590, y: 108, w: 204, h: 100, head: 'RESOLUCIÓN E INFORMES', title: 'Sentencia Verificatoria', sub: 'Prop. categ. 10 · Gral. 10\nObs. 10 · Resolución de\ncategorización (42): 10 d.', fuero: 'concursal',
          info: ['Sentencia Verificatoria e Informe General (pág. 111)', 'El juez dicta sentencia verificatoria en 10 días. Luego corren los 10 días de: Propuesta de categorización (art. 41) → Informe General del síndico (art. 39) → Observaciones (art. 40) y Resolución de categorización (art. 42), hito que abre la Exclusividad.'] },
        { id: 'cp-4', kind: 'step', x: 886, y: 108, w: 192, h: 100, head: 'NEGOCIAR ACUERDO', title: 'Exclusividad', sub: 'Propuesta 20 d. · Inf. 5 d.\nSin acuerdo / incumple →\nSalvataje (48) o Quiebra ind.', fuero: 'concursal',
          info: ['Período de Exclusividad (90 a 120 días · arts. 43 y 45 LCQ)', '• Plazo: 90 a 120 días para obtener conformidades por escrito con firma certificada y fecha posterior a la última propuesta (exteriorizar propuesta 20 d. antes; audiencia informativa 5 d. antes).\n• ¡DOBLE MAYORÍA ASIMÉTRICA (art. 45 LCQ — NO es 2/3 y 2/3!): 1) Personas = MAYORÍA ABSOLUTA de acreedores (más de la mitad en cada categoría); 2) Deuda = 2/3 (dos terceras partes) del capital computable en cada categoría.\n• Exclusiones del cómputo: cónyuge, parientes hasta 4° consanguinidad / 2° afinidad o adoptivos, cesionarios dentro del año anterior y socios/administradores (salvo accionistas no controlantes).\n• Si fracasa o no exterioriza propuesta → Salvataje (art. 48) o Quiebra indirecta.'] },
        { id: 'cp-5', kind: 'final', x: 1178, y: 106, w: 196, h: 104, head: 'HOMOLOG. Y CUMPLIMIENTO', title: 'Homologación y Fin', sub: 'Exist. 5 · Impugna 5 · Homol. 10\nEdicto 1 · Cumplimiento judicial\n(Incumple → Quiebra indirecta)', fuero: 'concursal',
          info: ['Homologación, Cumplimiento o Quiebra Indirecta (págs. 59–60 y 111)', 'Con mayorías (art. 45): Existencia de acuerdo (5 d. según gráfico M2 pág. 111; 3 d. en texto literal art. 49 LCQ) → Impugnaciones (5 d., art. 50) → Homologación (10 d., art. 52) → Edicto (1 d.) → Conclusión y declaración judicial de cumplimiento. Si se impugna con éxito o se incumple el acuerdo → Quiebra indirecta.'] },

        // Ramas eventuales debajo de Sentencia Verificatoria
        { id: 'cp-rev', kind: 'step', x: 468, y: 308, w: 236, h: 74, head: 'IMPUGNACIÓN (ART. 37)', title: 'Recurso de Revisión', sub: 'Desde sentencia verificatoria', fuero: 'civil',
          info: ['Recurso de Revisión (art. 37 LCQ)', 'Si un acreedor o el deudor discrepa con lo resuelto en la sentencia verificatoria, tiene 20 días para pedir revisión.'] },
        { id: 'cp-dol', kind: 'step', x: 750, y: 308, w: 244, h: 74, head: 'FRAUDE (ART. 38)', title: 'Acción por Dolo', sub: 'Si hubo fraude en el crédito', fuero: 'penal',
          info: ['Acción por Dolo (art. 38 LCQ)', 'Si hubo fraude o dolo en la verificación de un crédito, el plazo para atacar la sentencia verificatoria es de 90 días.'] }
      ],
      arrows: [
        { from: [218, 158], to: [304, 158], pill: '15–20 días', subPill: 'tras edictos', fam: 'medio', quizQ: '¿Plazo de verificación tempestiva de créditos en Concurso Preventivo?', quizOpts: ['5–10 días', '10–15 días', '15–20 días', '20–30 días'], quizAns: '15–20 días', quizExp: 'Verificación tempestiva en Concurso Preventivo = 15 a 20 días desde el día estimado de fin de edictos (en Quiebra = 20 días).' },
        { from: [504, 158], to: [588, 158], pill: '10 días', subPill: 'tras Inf. Ind.', fam: 'medio', quizQ: 'Tras el Informe Individual (20 d.), ¿en cuánto dicta el juez la Sentencia Verificatoria?', quizOpts: ['5 días', '10 días', '15 días', '20 días'], quizAns: '10 días', quizExp: 'Familia del 10: Sentencia verificatoria = 10 días DESPUÉS de presentado el Informe Individual del síndico.' },
        { from: [794, 158], to: [884, 158], pill: '90–120 días', subPill: 'tras art. 42', fam: 'largo', quizQ: '¿Cuánto dura el Período de Exclusividad en el Concurso Preventivo?', quizOpts: ['30–60 días', '60–90 días', '90–120 días', '20–40 días'], quizAns: '90–120 días', quizExp: 'Dura 90 a 120 días contados desde notificada por ministerio de la ley la Resolución de Categorización (art. 42).' },
        { from: [1078, 158], to: [1176, 158], pill: 'Con mayorías', fam: 'paso' },
        { from: [656, 208], to: [586, 306], pill: '20 días', fam: 'medio', quizQ: '¿Plazo del recurso de Revisión (art. 37) contra la sentencia verificatoria?', quizOpts: ['5 días', '10 días', '20 días', '90 días'], quizAns: '20 días', quizExp: 'Revisión = 20 días (familia del 20); Dolo = 90 días.' },
        { from: [734, 208], to: [846, 306], pill: '90 días', fam: 'largo', quizQ: '¿Plazo de la acción por Dolo (art. 38) en Concurso Preventivo?', quizOpts: ['20 días', '30 días', '60 días', '90 días'], quizAns: '90 días', quizExp: 'Descubrir un fraude lleva tiempo: acción por Dolo = 90 días.' }
      ],
      flags: [
        { x: 26, y: 414, w: 1348, h: 68, kind: 'gold', title: '📍 Organización de Juzgados Concursales en Mendoza (M2 pág. 62)', text: '• 1ª Circunscripción (Gran Mendoza) y 4ª Circ. (Valle de Uco): 1°, 2° y 3° Juzgados de Procesos Concursales.\n• 2ª Circ. (Sur): Tribunal de Gestión Asociada Civil N° 1 (San Rafael) y 3° Civil (General Alvear)  ·  3ª Circ. (Este): 4° Juzgado Civil.' }
      ],
      trap: 'Revisión (20 días) y Dolo (90 días) NO son etapas obligatorias entre Verificación e Informes: son impugnaciones eventuales que nacen después de la Sentencia Verificatoria (10 días).',
      pdfPage: 111
    },

    quiebra_consumidor: {
      group: 'main',
      dot: '#0b7274',
      label: '5. Quiebra y Consumidor',
      title: 'Quiebra (Ley 24.522) y Concurso del Consumidor (Mendoza)',
      badge: 'Gráficos oficiales M2 págs. 112 y 113',
      vbH: 594,
      lanes: [
        { y: 54, h: 204, title: 'CARRIL A · QUIEBRA (Síndico DESPLAZA · Defensas deudor: Reposición 5 · Incompetencia 5 · Conversión 10 días)', color: '#a63749' },
        { y: 272, h: 224, title: 'CARRIL B · CONCURSO DEL CONSUMIDOR (Persona humana sin activ. económica organizada · SIN etapa verificatoria)', color: '#285dab' }
      ],
      nodes: [
        // Carril A: Quiebra
        { id: 'q-sen', kind: 'start', x: 26, y: 106, w: 218, h: 102, title: 'Sentencia (art. 88)', sub: 'Directa (vol. 86/nec. 83) o Ind.\nEdictos 24 hs/5 d. · Incautación\nDefensas deudor: 5 / 5 / 10 días', fuero: 'penal',
          info: ['Sentencia de Quiebra, Orígenes y Defensas (M2 págs. 59–60 y 112)', 'Origen: Directa Voluntaria (deudor art. 86), Directa Necesaria (acreedor arts. 83/90) o Indirecta (fracaso preventivo). Produce desapoderamiento (art. 110) e incautación de bienes. Edictos en 24 hs por 5 días. Trío del deudor: Reposición (5 d.), Incompetencia (5 d.), Conversión (10 d.).'] },
        { id: 'q-ver', kind: 'step', x: 334, y: 106, w: 214, h: 102, head: 'VERIFICACIÓN E INFORMES', title: 'Informes del Síndico', sub: 'Obs. 10 · Indiv. 20 · Resol. 10\nComité 10 · Gral. 20 · Obs. 10\nCesación de Pagos (CDF): 30 d.', fuero: 'penal',
          info: ['Verificación e Informes en Quiebra (pág. 112)', 'Verificación (20 d.) → Observaciones (10 d.) → Informe Individual (20 d.) → Resolución (10 d.) → Comité de control (10 d.) → Informe General (20 d.) → Observaciones al Informe General (10 d.) y a la Fecha de Cesación de Pagos (CDF, art. 117): 30 días.'] },
        { id: 'q-liq', kind: 'step', x: 646, y: 106, w: 214, h: 102, head: 'VENTA Y DISTRIBUCIÓN', title: 'Liquidación y Reparto', sub: 'Aprob. última enajenación →\nInf. Final 10 · Hon. 218 (Cám.)\nEdictos 2 d. · Obs. · Dividendos', fuero: 'penal',
          info: ['Liquidación, Informe Final y Dividendos (pág. 112)', '⚠️ En el gráfico oficial NO figura impreso ningún plazo de 4 meses para liquidar. A los 10 días de aprobada la última enajenación: Informe Final y proyecto de distribución → Honorarios art. 218 (apelables ante Cámara) → Edictos 2 días → Observaciones → Aprobación → Pago de Dividendos.'] },
        { id: 'q-cla', kind: 'step', x: 966, y: 106, w: 132, h: 102, head: 'PAUSA', title: 'Clausura', sub: 'Queda en espera\nsi surgen bienes', fuero: 'penal',
          info: ['Clausura del procedimiento', 'Ya se liquidó y pagó dividendos (o falta activo). El procedimiento se clausura provisoriamente; si aparecen bienes nuevos dentro de 2 años, se reabre.'] },
        { id: 'q-con', kind: 'final', x: 1188, y: 104, w: 186, h: 104, head: 'CIERRE DEFINITIVO', title: 'Conclusión', sub: 'O antes: avenimiento,\npago total, cartas, sin\nacreed. o modos mixtos', fuero: 'penal',
          info: ['Conclusión definitiva de la quiebra (pág. 112)', 'Pasados 2 años desde la Clausura sin reapertura, concluye definitivamente. También concluye antes por 5 vías: avenimiento, pago total, cartas de pago, ausencia de acreedores o modos mixtos.'] },

        // Carril B: Consumidor (secuencia fiel a M2 pág. 113: Oposición art. 366 ocurre ANTES de homologar cuando hay mayorías!)
        { id: 'cs-1', kind: 'start', x: 26, y: 344, w: 204, h: 102, title: 'Apertura (5 días)', sub: 'Notif. acreed. · Susp. descuentos\ny acciones · Edictos 5 días\n(Incumpl. → Conclusión 372)', fuero: 'civil',
          info: ['Apertura Concurso del Consumidor (M2 págs. 60 y 113)', 'Para persona humana sin actividad económica organizada (deudas de consumo). Apertura en 5 días (notificación a acreedores, suspende descuentos sobre sueldo y acciones judiciales) → Edictos en 5 días. El incumplimiento de edictos o cargas produce Conclusión (art. 372). ¡NO hay etapa verificatoria!'] },
        { id: 'cs-2', kind: 'step', x: 320, y: 346, w: 180, h: 98, head: 'SIN VERIFICACIÓN', title: 'Conformidades', sub: 'Busca mayorías\ndel art. 45 LCQ', fuero: 'civil',
          info: ['Conformidades en 25 días (M2 pág. 113 · mayorías art. 364 CPCCyT / art. 45 LCQ)', '• Es el único plazo de 25 días de todo el Módulo 2 (gráfico oficial pág. 113). El consumidor junta conformidades de sus acreedores durante 25 días.\n• Doble mayoría aplicable (art. 45 LCQ): MAYORÍA ABSOLUTA de acreedores (más de la mitad) QUE REPRESENTEN 2/3 del capital computable (se excluyen cónyuge, parientes hasta 4° consang. / 2° afin. o adoptivos y cesionarios del año anterior).'] },
        { id: 'cs-bif', kind: 'diamond', x: 586, y: 358, w: 94, h: 74, title: '¿Mayoría?', fuero: 'civil',
          info: ['Bifurcación del gráfico pág. 113 (art. 45 LCQ)', '• Si SÍ reúne la doble mayoría (más de la mitad de personas + 2/3 del capital): si un acreedor se opone tramita Oposición (art. 366: 4 bloques de 10 días) ANTES de homologar; sin oposición o rechazada → Homologación (art. 364).\n• Si NO reúne mayorías → Conciliación (art. 370), Homologación parcial (art. 365) o Conclusión (art. 372).'] },
        { id: 'cs-opo', kind: 'step', x: 774, y: 304, w: 244, h: 86, head: 'SI HAY OPOSICIÓN (ART. 366)', title: 'Oposición (previa)', sub: 'Oposición acreedor 10 · Vista 10\nPrueba 10 · Resolución 10 días', fuero: 'civil',
          info: ['Trámite de Oposición (art. 366 · previo a homologar)', 'Si hay mayorías y un acreedor se opone al acuerdo, corren 4 bloques de 10 días antes de homologar: Oposición (10 d.) → Vista al deudor (10 d.) → Prueba (10 d.) → Resolución (10 d.).'] },
        { id: 'cs-hom', kind: 'final', x: 1126, y: 304, w: 246, h: 86, head: 'SÍ HAY MAYORÍAS', title: 'Homologación (364)', sub: 'Sin oposición o rechazada:\nAcuerdo homologado', fuero: 'concursal',
          info: ['Homologación (art. 364 CPCCyT)', 'Con las mayorías reunidas (sin oposición o superada la del art. 366), el juez homologa el acuerdo del consumidor.'] },
        { id: 'cs-no', kind: 'step', x: 774, y: 400, w: 340, h: 84, head: 'NO HAY MAYORÍAS', title: 'Conciliación / Parcial / Conclusión', sub: 'Conciliatoria (370) · Parcial (365)\nConclusión del concurso (art. 372)', fuero: 'laboral',
          info: ['Salida sin mayorías', 'El juez puede citar a audiencia conciliatoria (art. 370), disponer homologación parcial (art. 365) o concluir el concurso (art. 372).'] }
      ],
      arrows: [
        { from: [244, 157], to: [332, 157], pill: '20 días', subPill: 'tras edictos', fam: 'medio', quizQ: 'En Quiebra, ¿cuál es el plazo para la verificación tempestiva de créditos ante el síndico?', quizOpts: ['5 días', '10 días', '15 días', '20 días'], quizAns: '20 días', quizExp: 'En Quiebra la verificación es de 20 días desde el fin estimado de edictos (en Concurso Preventivo es de 15 a 20 días).' },
        { from: [548, 157], to: [644, 157], pill: 'Paralela (203)', subPill: 'desde Incaut.', fam: 'paso' },
        { from: [860, 157], to: [964, 157], pill: 'Dividendos', fam: 'paso' },
        { from: [1098, 157], to: [1186, 157], pill: '2 años', subPill: 'desde Clausura', fam: 'largo', quizQ: 'En Quiebra, ¿cuánto tiempo pasa desde la Clausura hasta la Conclusión?', quizOpts: ['6 meses', '1 año', '2 años', '5 años'], quizAns: '2 años', quizExp: 'Clausura (pausa) + 2 años sin nuevos bienes → Conclusión definitiva.' },

        { from: [230, 395], to: [318, 395], pill: '25 días', subPill: 'tras edictos', fam: 'largo', quizQ: '¿Plazo para juntar conformidades en el Concurso del Consumidor?', quizOpts: ['10 días', '15 días', '20 días', '25 días'], quizAns: '25 días', quizExp: 'Es el único plazo de 25 días de todo el Módulo 2 (5 d. edictos + 25 d. = 30 d. desde orden de edictos en art. 363 CPCCyT).' },
        { from: [500, 395], to: [584, 395], pill: 'Mayorías', fam: 'paso' },
        { from: [680, 382], to: [772, 347], pill: 'SÍ (45)', fam: 'paso', color: '#226a4a' },
        { from: [680, 408], to: [772, 443], pill: 'NO', fam: 'paso', color: '#a63749' },
        { from: [1018, 347], to: [1124, 347], pill: '4 × 10 días', subPill: 'solo si opone', fam: 'medio', quizQ: 'En Concurso del Consumidor, ¿cómo son los 4 bloques de la Oposición (art. 366) antes de homologar?', quizOpts: ['4 × 5 días', '4 × 10 días', '4 × 15 días', '4 × 20 días'], quizAns: '4 × 10 días', quizExp: 'Solo si hay oposición corren 4 × 10 días (Oposición → Vista → Prueba → Resolución); sin oposición, homologa directo (art. 364).' }
      ],
      flags: [
        { x: 26, y: 512, w: 1348, h: 64, kind: 'red', title: '⚠️ Aclaraciones clave de los gráficos oficiales (M2 págs. 112–113)', text: '1) En Quiebra, los 30 días de observaciones son a la Fecha de Cesación de Pagos (CDF), NO del Comité.  2) En el gráfico de Quiebra NO está impreso un plazo de 4 meses para liquidar.' }
      ],
      trap: 'Quiebra: el trío 5/5/10 es una defensa eventual del deudor; los 2 años corren DESDE la Clausura hasta la Conclusión. Consumidor: la Oposición (4×10 días) se vincula a la Homologación (cuando SÍ hay mayorías).',
      pdfPage: 112
    },

    laboral: {
      group: 'main',
      dot: '#936c17',
      label: '6. Laboral',
      title: 'Fuero Laboral — Proceso Ordinario y los 4 Caminos Previos',
      badge: 'CPL + Leyes 8990, 9017 y 26.844 · M2 págs. 70–86',
      vbH: 508,
      lanes: [
        { y: 54, h: 192, title: 'CARRIL A · JUICIO LABORAL COMÚN (Despido / Accidente · 12 Cámaras en INSTANCIA ÚNICA)', color: '#936c17' },
        { y: 262, h: 154, title: 'CARRIL B · LAS 2 EXCEPCIONES (Servicio Doméstico y Empleo Público Provincial)', color: '#1c354a' }
      ],
      dividers: [
        { x: 774, y1: 292, y2: 404 }
      ],
      nodes: [
        // Carril A
        { id: 'l-prev', kind: 'filter', x: 26, y: 102, w: 178, h: 102, head: 'FILTRO ADMINISTRATIVO', title: 'OCL o Comisión Médica', sub: 'Despido → OCL (Ley 8990)\nAccid./Enf. → CM SRT (9017)\nCM 4 Mza · 27 SR (S.M./Tun.)', fuero: 'laboral',
          info: ['Filtros administrativos previos (págs. 76–77)', 'Despido común → OCL obligatoria (acuerdo homologa Subsecretaría; fracaso exige certificado de fracaso). Accidente/Enfermedad → Comisión Médica SRT (CM N°4 Capital y CM N°27 San Rafael; delegaciones en San Martín y Tunuyán). Excepción: sin ART o relación en negro → demanda directa al empleador.'] },
        { id: 'l-dem', kind: 'start', x: 300, y: 104, w: 162, h: 98, title: 'Demanda MECLA', sub: 'Apud acta gratis\n4ª Circ.: sin sorteo\nUrgentes inaudita parte', fuero: 'laboral',
          info: ['Ingreso por MECLA y control inicial (págs. 74, 80 y 84)', 'Sortea una de las 12 Cámaras Laborales (7/2/2/1), salvo 4ª Circ. (1 sola Cámara: remite directo sin sorteo). Poder apud acta gratis para 1 juicio. La Cámara controla no usar nombres de fantasía y resuelve medidas urgentes inaudita parte ANTES de notificar.'] },
        { id: 'l-con', kind: 'step', x: 576, y: 102, w: 170, h: 102, head: 'DEFENSA', title: 'Contestación', sub: 'Desde notif. real/social\nEmpleador o ART (sin ART\no negro: directo empleador)', fuero: 'laboral',
          info: ['Contestación (8 días hábiles) + Traslado (3 días) (pág. 84)', 'Los 8 días hábiles corren desde la notificación en domicilio real o social. Si no hay ART o trabajo en negro, se demanda directo al empleador. Luego traslado al actor por 3 días.'] },
        { id: 'l-aud', kind: 'step', x: 844, y: 102, w: 204, h: 102, head: 'PRUEBA + VISTA', title: 'Inicial → Prueba → Vista', sub: 'Inicial indeleg. (accid.: pericia\nprevia) · Prueba escrita (19)\nVista + aleg. (~70% acuerda)', fuero: 'laboral',
          info: ['Audiencia Inicial, Pericia anticipada y Vista de Causa (págs. 81–86)', 'Audiencia Inicial obligatoria e indelegable; SOLO en accidentes/enfermedades puede anticiparse pericia médica antes de la Inicial. Prueba escrita con impulso compartido (art. 19, ref. 2018) → Vista de Causa oral. Dato oficial 2025: ~70% finaliza por acuerdo homologado.'] },
        { id: 'l-sen', kind: 'final', x: 1146, y: 100, w: 228, h: 106, head: 'INSTANCIA ÚNICA', title: 'Sentencia → SCJM', sub: 'Cámara (3 jueces o unip.)\nSin 2ª inst. · Gratis inicio\nTrabaj. exento Tasa Justicia', fuero: 'laboral', gold: true,
          info: ['Instancia Única y Gratuidad (M2 págs. 74–75)', 'Falla la Cámara Laboral (colegiada 3 jueces —preopinante + mayoría 2/3— o sala unipersonal), siempre en instancia única: solo se recurre ante la SCJM. Gratuidad inicial para AMBAS partes; en costas, el trabajador paga todo EXCEPTO Tasa de Justicia.'] },

        // Carril B: Excepciones separadas por divisor vertical
        { id: 'l-dom1', kind: 'filter', x: 26, y: 310, w: 162, h: 78, head: 'DOMÉSTICO 26.844', title: '1. OCL previa', sub: 'Si no concilia...', fuero: 'laboral',
          info: ['Servicio Doméstico (Ley 26.844)', 'Primero se sustancia obligatoriamente ante la OCL.'] },
        { id: 'l-dom2', kind: 'filter', x: 268, y: 310, w: 206, h: 78, head: 'RESUELVE EL CASO', title: '2. Subsecretaría Trabajo', sub: 'Dicta resolución definitiva', fuero: 'laboral',
          info: ['Subsecretaría de Trabajo de Mendoza', 'Es el ÚNICO conflicto laboral que pasa a la Subsecretaría de Trabajo para que dicte resolución definitiva.'] },
        { id: 'l-dom3', kind: 'final', x: 552, y: 308, w: 202, h: 82, head: 'SOLO EN APELACIÓN', title: '3. Cámara Laboral', sub: 'Revisa a Subsecretaría', fuero: 'concursal',
          info: ['Intervención solo en apelación', 'La Cámara Laboral únicamente interviene en grado de apelación tras la resolución definitiva de la Subsecretaría.'] },

        { id: 'l-pub1', kind: 'filter', x: 800, y: 310, w: 214, h: 78, head: 'EMPLEO PÚBLICO', title: 'Reclamo al Estado', sub: 'Denegación administrativa', fuero: 'juvenil',
          info: ['Agotamiento de vía administrativa', 'El empleado público reclama primero a la Administración hasta obtener denegación expresa o tácita.'] },
        { id: 'l-pub2', kind: 'final', x: 1114, y: 308, w: 258, h: 82, head: 'SIN CÁMARA LABORAL', title: 'Directo a la SCJM', sub: 'Instancia única contenciosa\n(No hay fuero contencioso-adm.)', fuero: 'juvenil', gold: true,
          info: ['Contencioso-Administrativo directo SCJM (pág. 77)', 'En Mendoza no existe fuero contencioso-administrativo: entra directo a la SCJM en instancia única (art. 144 C.M.).'] }
      ],
      arrows: [
        { from: [204, 153], to: [298, 153], pill: 'Sin acuerdo', fam: 'paso' },
        { from: [462, 153], to: [574, 153], pill: '8 días hábiles', subPill: 'notif. real/soc.', fam: 'corto', quizQ: '¿Plazo para contestar demanda en el proceso ordinario Laboral (desde notificación real/social)?', quizOpts: ['5 días', '8 días hábiles', '10 días', '20 días'], quizAns: '8 días hábiles', quizExp: 'Fórmula laboral 8 + 3: contestación en 8 días hábiles desde notificación real/social, traslado al actor en 3 días.' },
        { from: [746, 153], to: [842, 153], pill: '3 días actor', subPill: 'trasl. contest.', fam: 'express', quizQ: 'En Laboral, ¿qué plazo tiene el actor para el traslado de la contestación?', quizOpts: ['2 días', '3 días', '5 días', '8 días'], quizAns: '3 días', quizExp: 'Fórmula laboral 8 + 3: los 3 días son el traslado a la actora para responder la contestación (no el plazo a la audiencia).' },
        { from: [1048, 153], to: [1144, 153], pill: 'Inst. única', fam: 'paso', color: '#9a6e14' },
        { from: [188, 349], to: [266, 349], pill: 'Sin acuerdo', fam: 'paso' },
        { from: [474, 349], to: [550, 349], pill: 'Apela', fam: 'paso' },
        { from: [1014, 349], to: [1112, 349], pill: 'Directo', fam: 'paso', color: '#9a6e14' }
      ],
      flags: [
        { x: 26, y: 432, w: 1346, h: 60, kind: 'gold', title: '💡 Por qué es Instancia Única aunque antes pases por OCL o SRT', text: 'OCL (pide certificado de fracaso) y Comisiones Médicas SRT son filtros administrativos (Poder Ejecutivo), NO jueces. Adentro del Poder Judicial solo hay 1 escalón: la Cámara Laboral → SCJM.' }
      ],
      trap: 'Fórmula Laboral = 8 días hábiles + 3 días traslado actor. Servicio doméstico es el único que va a Subsecretaría de Trabajo (Cámara solo apela). Empleo público va directo a SCJM.',
      pdfPage: 75
    },

    familia: {
      group: 'main',
      dot: '#7354a5',
      label: '7. Familia',
      title: 'Fuero de Familia — Mediación Previa y los 4 Procesos',
      badge: 'Ley 9120 / Reforma Ley 9609 (feb. 2025) · M2 págs. 63–70',
      vbH: 540,
      lanes: [
        { y: 54, h: 192, title: 'CARRIL A · CONFLICTOS FAMILIARES COMUNES (Acciones art. 23 Ley 9120 · Alimentos, cuidado personal, comunicación)', color: '#7354a5' },
        { y: 260, h: 152, title: 'CARRIL B · PROCESO URGENTE DE VIOLENCIA FAMILIAR (Sin mediación · Resguardo inmediato)', color: '#af466c' }
      ],
      nodes: [
        { id: 'f-med', kind: 'filter', x: 26, y: 102, w: 204, h: 102, head: 'OBLIGATORIA ART. 23', title: 'Cuerpo de Mediadores', sub: 'Depende de la SCJM\nBusca acuerdo sin juicio', fuero: 'laboral',
          info: ['Mediación previa obligatoria (art. 23 Ley 9120)', 'El Cuerpo de Mediadores depende jerárquica y funcionalmente de la SCJM y actúa antes de la instancia judicial.'] },
        { id: 'f-1ra', kind: 'step', x: 328, y: 102, w: 248, h: 102, head: '1ª INSTANCIA · IURIX FLEX', title: 'GEJUAF o Unipersonal', sub: 'Lavalle unip. · S. Martín (Col.\nJunín) vs. Rivadavia (Junín)\nPaz residual en 2ª y 3ª Circ.', fuero: 'familia',
          info: ['1ª Instancia Departamentalizada (M2 pág. 65)', 'ÚNICO fuero que usa Iurix Flex (Ac. 30.171). GEJUAF en departamentos grandes y Unipersonal en Lavalle, Malargüe, Alvear, Rivadavia (+ Junín), Tupungato y San Carlos. Ojo 3ª Circ.: GEJUAF San Martín incluye La Colonia Junín, Santa Rosa y La Paz; Unipersonal Rivadavia toma Rivadavia y Junín.'] },
        { id: 'f-4p', kind: 'step', x: 672, y: 102, w: 244, h: 102, head: '4 PROCESOS LEY 9120', title: 'Ordinario por audiencias', sub: 'Abreviado, Urgente y Especiales\nReforma Ley 9609 (2025):\nadopciones, notif. tech y NNA', fuero: 'familia',
          info: ['4 tipos de procesos y Reforma Ley 9609 (págs. 68–69)', 'Ordinario por audiencias, abreviado, urgente y especiales (ej. adopción con RPA: sede Mendoza y deleg. San Rafael). La Ley 9609 (feb. 2025) agiliza adopciones, suma notificaciones tecnológicas y prioriza derechos de NNA.\nAbogado/a del Niño (art. 20 · Res. 35.565): participar no implica siempre ser parte → (1) derecho a ser oído y (2) asistencia letrada autónoma (Oficina de Profesionales SCJ).'] },
        { id: 'f-cam', kind: 'final', x: 1018, y: 100, w: 354, h: 106, head: 'DOBLE INSTANCIA', title: 'Cámara de Familia → SCJM', sub: 'MPF: Fiscalías Civiles\nMPD y Pupilar (art. 103 CCCN):\ndirecta o complementaria', fuero: 'familia',
          info: ['2ª Instancia, Ministerios y 5 Auxiliares SCJ (págs. 65–67)', 'Cámara de Familia y Violencia Familiar → SCJM.\nMPF: Fiscalías Civiles. MPD y Pupilar: Co-defensores + Asesorías de NNA y Personas con Capacidad Restringida (art. 103 CCCN: intervención necesaria, directa o complementaria).\n5 Auxiliares SCJ: 1) CAI + Eq. VF, 2) RPA (Mendoza + San Rafael), 3) Mediadores, 4) Abogados Ad-Hoc (paga PJ), 5) Registro Personas de Apoyo.'] },

        // Carril B: Violencia Familiar Urgente
        { id: 'f-vu1', kind: 'start', x: 26, y: 306, w: 204, h: 78, title: 'Pedido Urgente', sub: 'SIN mediación previa\n(Riesgo / violencia)', fuero: 'penal',
          info: ['Violencia Familiar: Proceso Urgente', 'En violencia familiar NO se pasa por mediación. Se pide resguardo directo ante el Juzgado de Familia o Paz (y si hubo delito penal, corre también por Fuero Penal).'] },
        { id: 'f-vu2', kind: 'step', x: 344, y: 304, w: 264, h: 82, head: 'ORGANISMO AUXILIAR SCJ', title: 'CAI · Equipo Violencia', sub: 'Medicina, psicología y trabajo\nsocial (asiste a pedido del juez)', fuero: 'penal',
          info: ['Equipo Especializado en Violencia Familiar del CAI (M2 pág. 66)', 'Depende de la SCJ y asiste al magistrado a su requerimiento. Integrado por profesionales del área médica, psicología y trabajo social.'] },
        { id: 'f-vu3', kind: 'final', x: 710, y: 302, w: 340, h: 86, head: 'RESGUARDO INMEDIATO', title: 'Medidas de Protección', sub: 'Exclusión, prohibición acercamiento\ny patrocinio gratuito (Ad-Hoc / MPD)', fuero: 'penal',
          info: ['Medidas urgentes + Asistencia letrada gratuita', 'Exclusión del hogar, prohibición de acercamiento, monitoreo electrónico (M4 pág. 6, Ley 8.931). Asistencia gratuita vía Co-defensores MPD o Abogados Ad-Hoc (paga el Poder Judicial).'] }
      ],
      arrows: [
        { from: [230, 153], to: [326, 153], pill: 'Sin acuerdo', fam: 'paso' },
        { from: [576, 153], to: [670, 153], pill: '4 procesos', fam: 'paso' },
        { from: [916, 153], to: [1016, 153], pill: 'Apelación', fam: 'paso' },
        { from: [230, 345], to: [342, 345], pill: 'Juez pide CAI', fam: 'paso' },
        { from: [608, 345], to: [708, 345], pill: 'Asistencia', fam: 'paso' }
      ],
      quizCards: [
        { nodeId: 'f-1ra', q: '¿Qué sistema informático exclusivo utiliza el Fuero de Familia?', opts: ['Iurix ADF', 'Iurix Flex', 'LeD', 'MECLA'], ans: 'Iurix Flex', exp: 'Familia es el ÚNICO fuero de Mendoza que utiliza Iurix Flex.' },
        { nodeId: 'f-cam', q: '¿Qué oficinas actúan como Ministerio Público Fiscal en Familia?', opts: ['Asesorías de NNA', 'Fiscalías Civiles', 'Co-defensores', 'Oficina de Profesionales'], ans: 'Fiscalías Civiles', exp: 'En Familia el MPF son las Fiscalías Civiles (Asesorías NNA y Co-defensores son del MPD y Pupilar).' },
        { nodeId: 'f-4p', q: '¿Qué órgano lleva el Registro de Abogados/as del Niño?', opts: ['Ministerio Público Defensa', 'Oficina de Profesionales SCJ', 'Registro de Adopción', 'Colegio de Abogados'], ans: 'Oficina de Profesionales SCJ', exp: 'El Registro de Abogados/as del Niño lo lleva la Oficina de Profesionales de la SCJ (Res. 35.565).' },
        { nodeId: 'f-vu3', q: '¿Quién paga los honorarios del Registro de Abogados Ad-Hoc en Familia?', opts: ['Colegio de Abogados', 'El Poder Judicial', 'El Ministerio Público', 'La parte demandada'], ans: 'El Poder Judicial', exp: 'Los honorarios de los Abogados Ad-Hoc en Familia están a cargo del Poder Judicial (M2 pág. 67).' }
      ],
      flags: [
        { x: 26, y: 428, w: 1348, h: 94, kind: 'gold', title: '⚡ Los 5 cruces y organismos auxiliares SCJ de Familia (M2 págs. 65–69)', text: '1) MPF = Fiscalías Civiles  ·  2) MPD/Pupilar = Co-defensores + Asesorías NNA y Cap. Restringida (art. 103 CCCN).\n3) RPA Adopción (SCJ): sede Mendoza + deleg. San Rafael · Abogados Ad-Hoc (paga el Poder Judicial) · Registro Personas de Apoyo (Ac. 29.212).\n4) Abogado/a del Niño (art. 20 · Res. 35.565): NNA no siempre es parte → ser oído + patrocinio autónomo (Oficina de Profesionales SCJ).' }
      ],
      trap: 'GEJUAF NO es 2ª instancia: es 1ª instancia departamentalizada (en 1ª Circ. solo Lavalle es unipersonal). La 2ª instancia es la Cámara de Familia y Violencia Familiar.',
      pdfPage: 65
    },

    penal: {
      group: 'main',
      dot: '#af466c',
      label: '8. Penal y Jurados',
      title: 'Fuero Penal Colegiado (Acusatorio) y Juicio por Jurados',
      badge: 'Leyes 6730, 9040 y 9106 · M2 págs. 88–101',
      vbH: 604,
      lanes: [
        { y: 54, h: 174, title: 'CARRIL A · PROCESO PENAL COMÚN (Acusatorio · LeD Ac. 30.171 + MeeD/SINEJ + OGAP · Colegio de Jueces Ley 9040)', color: '#af466c' },
        { y: 242, h: 254, title: 'CARRIL B · JUICIO POR JURADOS (Ley 9106 · 6 delitos consumados + conexos · Tras Elevación y Aud. Preliminar)', color: '#1c354a' }
      ],
      nodes: [
        // Carril A
        { id: 'pe-ipp', kind: 'start', x: 26, y: 102, w: 236, h: 100, title: 'Investigación (IPP)', sub: 'MPF investiga y acusa (no juzga)\n7 JPC (2/3/1/1): prisión prev.,\nallanamientos y nulidades', fuero: 'penal',
          info: ['Investigación Penal Preparatoria + 7 JPC (M2 págs. 93–95)', 'Modelo acusatorio: el MPF investiga y acusa; los 7 Juzgados Penales Colegiados (2 en 1ª, 3 en 2ª, 1 en 3ª, 1 en 4ª) controlan garantías (prisión preventiva, allanamientos, nulidades). Quien investiga nunca juzga.'] },
        { id: 'pe-ogap', kind: 'step', x: 356, y: 102, w: 238, h: 100, head: 'ETAPA INTERMEDIA + OGAP (9040)', title: 'Audiencias JPC · OGAP', sub: 'Control acusación · Prob. (SJP)\nOGAP (Admin.): agenda, salas,\nTeams/Kenos (pres./virt./mixta)', fuero: 'penal',
          info: ['Control JPC y Gestión OGAP (Ley 9040 · págs. 94 y 100–101)', 'Los JPC resuelven suspensión de juicio a prueba y control de acusación/elevación. La OGAP (a cargo de un Administrador) gestiona transversalmente agenda, salas, reemplazos y videograbación (Ac. 32.182) en modalidad presencial, virtual o mixta.'] },
        { id: 'pe-tpc', kind: 'step', x: 684, y: 102, w: 244, h: 100, head: 'JUICIO ORAL TÉCNICO', title: 'Tribunal Penal Colegiado', sub: '4 TPC (2/1/1/0) · Sin jurado\nColegio de Jueces (Ley 9040)\n4ª Circ. → TPC de 1ª Circ.', fuero: 'penal',
          info: ['4 Tribunales Penales Colegiados (pág. 95)', '2 en 1ª Circ., 1 en 2ª, 1 en 3ª y 0 en 4ª (en Valle de Uco intervienen los TPC de la 1ª Circ.). Resuelven en juicio oral los delitos no incluidos en Ley 9106.'] },
        { id: 'pe-fin', kind: 'final', x: 1020, y: 100, w: 352, h: 104, head: 'REVISIÓN EXTRAORDINARIA', title: 'Sentencia → SCJM', sub: 'Sala sorteada de 3 ministros\n(Art. 2 Ley 9423 · JPC/TPC\nconforman Colegio de Jueces)', fuero: 'penal',
          info: ['Recursos en causas penales comunes', 'Los recursos extraordinarios penales comunes los resuelve una sala sorteada de 3 ministros de la SCJM (en cambio, si hubo veredicto de Jurados, va al Pleno de los 7 ministros).'] },

        // Carril B: Jurados (con hitos oficiales de págs. 97–99)
        { id: 'ju-sor', kind: 'start', x: 26, y: 318, w: 204, h: 102, title: 'Sorteo (48 o 96) + Voir Dire', sub: 'Of. Central (padrón) · Arts. 4–5\nRecusa con causa + 4 sin causa\n→ sorteo final (12 + 4 supl.)', fuero: 'juvenil',
          info: ['Tras Audiencia Preliminar: Sorteo y Voir Dire (Ley 9106 · pág. 97)', 'Carga pública, 18–75 años, paridad. Oficina Central de Juicios por Jurados sortea 48 (o 96) del padrón electoral anual → Voir Dire: control arts. 4 y 5, preguntas, recusaciones CON causa + hasta 4 SIN causa → sorteo final en audiencia de 12 titulares + 4 suplentes.'] },
        { id: 'ju-deb', kind: 'step', x: 326, y: 318, w: 214, h: 102, head: '12 TITULARES + 4 SUPLENTES', title: 'Debate Oral', sub: 'Instr. Grales · Apertura · Prueba\nClausura · Instr. Finales + Form.\nNi juez ni jurado preguntan', fuero: 'juvenil',
          info: ['Secuencia oficial del Debate (M2 págs. 98–99)', 'Juramento e Instrucciones Generales → Alegatos Apertura (1.º Fiscalía, 2.º Defensa) → Prueba (examen/contraexamen; juez solo resuelve objeciones) → Clausura → Instrucciones Finales + Formulario (más allá de toda duda razonable) → Deliberación. NI juez NI jurados pueden preguntar.'] },
        { id: 'ju-bif', kind: 'diamond', x: 614, y: 332, w: 94, h: 74, title: '¿Veredicto?', fuero: 'juvenil',
          info: ['Veredicto UNÁNIME de los 12 titulares (M2 pág. 99)', '• Unánime Culpable → Sentencia del juez (+ Cesura SIN jurado si no prevé perpetua).\n• Unánime No Culpable → Absolución con protección reforzada.\n• 1.º Estancamiento → se disuelve y puede hacerse nuevo juicio si la acusación decide continuar; 2.º jurado estancado → Absolución.'] },
        { id: 'ju-cul', kind: 'step', x: 804, y: 274, w: 244, h: 86, head: 'UNÁNIME CULPABLE', title: 'Sentencia (+ Cesura)', sub: 'Si NO es perpetua: Cesura\nSIN jurado para debatir pena', fuero: 'juvenil',
          info: ['Condena y Audiencia de Cesura (M2 pág. 99)', 'Si prevé prisión perpetua, el juez dicta condena directa. Si NO prevé perpetua, se celebra Audiencia de Cesura (SIN jurado) para debatir el monto de la pena. La defensa puede impugnar la condena.'] },
        { id: 'ju-abs', kind: 'step', x: 804, y: 374, w: 244, h: 104, head: 'NO CULPABLE O 2.º ESTANCAMIENTO', title: 'Absolución', sub: 'No culpable: protección reforzada\n1.º estanc.: nuevo juicio si acusa\ninsiste · 2.º jurado: absuelve', fuero: 'concursal',
          info: ['No culpabilidad y 2.º Estancamiento (M2 pág. 99)', 'El veredicto unánime de no culpabilidad tiene protección especialmente intensa frente a su revisión. Ante un 1.º estancamiento se disuelve el jurado y puede hacerse nuevo juicio si la acusación decide continuar; recién si un 2.º jurado se estanca corresponde la absolución.'] },
        { id: 'ju-pleno', kind: 'final', x: 1134, y: 272, w: 238, h: 90, head: 'ART. 2 LEY 9423', title: 'SCJM en Pleno (7)', sub: 'Defensa impugna condena\nCausas derivadas de jurados', fuero: 'juvenil', gold: true,
          info: ['Competencia obligatoria del Pleno (Ley 9423)', 'Toda causa derivada de veredicto en juicio por jurados (con o sin prisión perpetua) corresponde a la Suprema Corte en Pleno (los 7 ministros).'] }
      ],
      arrows: [
        { from: [262, 152], to: [354, 152], pill: 'Control JPC', fam: 'paso' },
        { from: [594, 152], to: [682, 152], pill: 'Elevación', fam: 'paso' },
        { from: [928, 152], to: [1018, 152], pill: 'Recurso', fam: 'paso' },

        { from: [230, 369], to: [324, 369], pill: '4 sin causa', subPill: 'Voir Dire → 12+4', fam: 'paso', memKey: true, quizQ: '¿Cuántas recusaciones SIN causa admite el Voir Dire en Juicio por Jurados?', quizOpts: ['2 sin causa', '4 sin causa', '6 sin causa', '12 sin causa'], quizAns: '4 sin causa', quizExp: 'En Voir Dire (tras sortear 48 o 96 ciudadanos) hay recusaciones con causa + hasta 4 sin causa por parte, y luego Sorteo Final de 12+4.' },
        { from: [540, 369], to: [612, 369], pill: 'Unánime', fam: 'paso', memKey: true, quizQ: '¿Qué mayoría exigen los 12 jurados titulares para dictar veredicto en Mendoza?', quizOpts: ['Mayoría simple (7/12)', 'Dos tercios (8/12)', '10 de 12 votos', 'Unánime (12/12)'], quizAns: 'Unánime (12/12)', quizExp: 'En Mendoza (Ley 9106) el veredicto del jurado popular siempre exige UNANIMIDAD de los 12 titulares.' },
        { from: [708, 355], to: [802, 317], pill: 'Culpable', fam: 'paso', color: '#226a4a' },
        { from: [708, 383], to: [802, 424], pill: 'No culpable', fam: 'paso', color: '#a63749' },
        { from: [1048, 317], to: [1132, 317], pill: 'Pleno (7)', fam: 'paso', memKey: true, color: '#9a6e14', quizQ: '¿Qué conformación de la SCJM resuelve las causas derivadas de veredicto de Jurados?', quizOpts: ['Sala sorteada de 3', 'SCJM en Pleno (7)', 'Sala Administrativa', 'Presidencia y 2 Vices'], quizAns: 'SCJM en Pleno (7)', quizExp: 'Art. 2 inc. 3 Ley 9423: las causas derivadas de juicio por jurados van al Pleno (los 7 ministros).' }
      ],
      quizCards: [
        { nodeId: 'ju-abs', q: '¿Qué ocurre si un primer jurado se estanca y un SEGUNDO jurado vuelve a estancarse?', opts: ['Decide el juez técnico', 'Se sortea un tercer jurado', 'Corresponde la absolución', 'Resuelve el Pleno SCJM'], ans: 'Corresponde la absolución', exp: '1.º estancamiento = nuevo juicio si la acusación insiste; si el 2.º jurado vuelve a estancarse = absolución (M2 pág. 99).' }
      ],
      flags: [
        { x: 26, y: 514, w: 1346, h: 74, kind: 'red', title: '⚡ Los 6 delitos consumados de Juicio por Jurados (Ley 9106 · M2 págs. 95–96)', text: 'Arts. 79 (homicidio simple), 79 en función del 41 bis (homicidio con arma de fuego), 80 (homicidios calificados),\n124 (abuso sexual seguido de muerte), 165 (robo seguido de muerte) y 166 inc. 1 (robo calificado por lesiones graves) + delitos conexos.' }
      ],
      trap: '1.º estancamiento = se disuelve y puede hacerse nuevo juicio con OTRO jurado; recién si el 2.º jurado se estanca = absolución. Ni juez ni jurado preguntan. Recursos de jurados van al Pleno (7).',
      pdfPage: 96
    },

    juvenil: {
      group: 'main',
      dot: '#1c354a',
      label: '9. Penal Juvenil',
      title: 'Fuero Penal Juvenil (14 a 18 años) y Circuito Ejecutivo',
      badge: 'Ley Nac. 27.801 + Ley Prov. 9735 · M2 págs. 102–109',
      vbH: 526,
      lanes: [
        { y: 54, h: 232, title: 'PROCESO PENAL JUVENIL (LeD Penal Juvenil = SIEMPRE PRIVADO · Todos los delitos, incluso leves y tentados)', color: '#1c354a' },
        { y: 300, h: 134, title: 'MINISTERIOS ESPECIALIZADOS, VÍCTIMA QUERELLANTE Y LOS 5 PRINCIPIOS DEL SISTEMA', color: '#0b7274' }
      ],
      nodes: [
        { id: 'pj-1', kind: 'start', x: 26, y: 134, w: 170, h: 86, title: 'Punible: 14–18 años', sub: 'Hasta 0 hs al cumplir 18\n(Todos los delitos)', fuero: 'juvenil',
          info: ['Franja etaria punible (Ley 27.801 · M2 pág. 102)', 'Desde los 14 años hasta las cero (0) horas del día en que cumplen 18 años, por todos los delitos tipificados (incluso los más leves y en modalidad tentada).'] },
        { id: 'pj-2', kind: 'filter', x: 292, y: 126, w: 204, h: 102, head: 'MINISTERIO DE SEGURIDAD', title: 'UPANA (Comisarías)', sub: 'G. Cruz, S. Rafael, Alvear, Junín\nSin UPANA (4ª): comisaría de\nadultos SEPARADOS', fuero: 'laboral',
          info: ['UPANA — Ministerio de Seguridad y Justicia (pág. 105)', 'Comisarías especializadas en Godoy Cruz (ex DINAF), San Rafael, General Alvear y Junín (NO hay en 4ª Circ.). SOLO detención temporaria/provisoria. Donde no existe UPANA permanecen en comisarías de adultos pero inevitablemente separados de estos.'] },
        { id: 'pj-3', kind: 'step', x: 586, y: 126, w: 200, h: 102, head: '1ª INSTANCIA (1 JUEZ)', title: '7 Juzgados Juveniles', sub: '3(1ª) · 2(2ª) · 1(3ª) · 1(4ª)\n+ Malargüe multifuero', fuero: 'civil',
          info: ['7 Juzgados Penales Juveniles unipersonales (pág. 103)', '3 en 1ª Circ. (Mendoza), 2 en 2ª (San Rafael y Alvear), 1 en 3ª (San Martín), 1 en 4ª (Tunuyán) + Juzgado Penal de Malargüe con competencia multifuero.'] },
        { id: 'pj-4', kind: 'step', x: 874, y: 126, w: 202, h: 102, head: 'JUICIO (3 JUECES)', title: '2 Tribunales Juveniles', sub: 'Resuelven colegiado o individual\nMendoza: 1ª + 3ª Circ.\nSan Rafael: 2ª + 4ª Circ.', fuero: 'civil',
          info: ['2 Tribunales Penales Juveniles (págs. 103–104)', 'Integrados por 3 jueces que pueden resolver en forma colegiada O individual. Mendoza recibe causas de 1ª y 3ª Circ.; San Rafael recibe causas de 2ª y 4ª Circ.'] },
        { id: 'pj-5a', kind: 'final', x: 1168, y: 86, w: 206, h: 86, head: 'DGRPJ (MIN. EDUCACIÓN)', title: 'Ex COSE (Internación)', sub: 'Dir. Internación: único lugar\nde privación institucionalizada', fuero: 'penal',
          info: ['Dirección de Internación («Ex COSE»)', 'Depende de la Dir. General de Responsabilidad Penal Juvenil (Subsec. Infancias, Min. Educación/DGE): único lugar para privación de libertad institucionalizada.'] },
        { id: 'pj-5b', kind: 'final', x: 1168, y: 186, w: 206, h: 86, head: 'DGRPJ (MIN. EDUCACIÓN)', title: 'Medidas Alternativas', sub: 'Proyecto de vida y penas a\ncondenados (sin internación)', fuero: 'concursal',
          info: ['Dirección de Medidas Alternativas (págs. 104–105)', 'También depende de DGRPJ (Min. Educación/Infancias): ejecuta medidas alternativas de proyecto de vida y penas a jóvenes condenados ("herramienta más potente").'] },

        { id: 'pj-m', kind: 'step', x: 26, y: 332, w: 642, h: 88, head: 'MINISTERIOS ESPECIALIZADOS Y VÍCTIMA (M2 pág. 104)', title: 'Fiscalías de Menores + Defensores Penales Juveniles', sub: 'Fiscalía adultos SOLO si participan mayores + menores · Defensoría gratuita distinta a adultos\nVíctima: puede constituirse en querellante particular con patrocinio letrado', fuero: 'concursal',
          info: ['Fiscalías, Defensorías y Víctima querellante (pág. 104)', 'Defensores Penales Juveniles (distintos a adultos) actúan cuando el joven utiliza defensa gratuita estatal. Las víctimas pueden constituirse en querellante particular con patrocinio letrado.'] },
        { id: 'pj-p', kind: 'step', x: 694, y: 332, w: 680, h: 88, head: '5 PRINCIPIOS DEL SISTEMA PENAL JUVENIL (M2 pág. 106)', title: 'Legalidad · Excepcionalidad de privación de libertad · Especialización', sub: 'Igualdad y no discriminación · No regresividad', fuero: 'concursal',
          info: ['5 Principios específicos (CIDH)', 'La privación de libertad es siempre excepcional (último recurso). El legajo LeD Penal Juvenil es SIEMPRE PRIVADO.'] }
      ],
      arrows: [
        { from: [196, 177], to: [290, 177], pill: 'Si detiene', fam: 'paso' },
        { from: [496, 177], to: [584, 177], pill: 'Juzgado', fam: 'paso' },
        { from: [786, 177], to: [872, 177], pill: 'Juicio', fam: 'paso' },
        { from: [1076, 158], to: [1166, 129], pill: 'Internación', fam: 'paso', color: '#a63749' },
        { from: [1076, 196], to: [1166, 229], pill: 'Alternativa', fam: 'paso', color: '#226a4a' }
      ],
      quizCards: [
        { nodeId: 'pj-2', q: '¿De qué ministerio provincial dependen las comisarías especializadas UPANA?', opts: ['Educación / DGE', 'Seguridad y Justicia', 'Suprema Corte', 'Ministerio Público Fiscal'], ans: 'Seguridad y Justicia', exp: 'UPANA son comisarías (detención temporaria) → Ministerio de Seguridad y Justicia. Ex COSE sí depende de Educación/Infancias.' },
        { nodeId: 'pj-3', q: '¿Cómo se distribuyen los 7 Juzgados Penales Juveniles (1ª / 2ª / 3ª / 4ª)?', opts: ['4 / 1 / 1 / 1', '3 / 2 / 1 / 1', '3 / 1 / 2 / 1', '2 / 2 / 2 / 1'], ans: '3 / 2 / 1 / 1', exp: '3 en 1ª (Mza), 2 en 2ª (San Rafael y Alvear), 1 en 3ª (San Martín), 1 en 4ª (Tunuyán) + Malargüe multifuero.' },
        { nodeId: 'pj-4', q: '¿Qué circunscripciones absorbe el Tribunal Penal Juvenil de San Rafael?', opts: ['1ª y 3ª Circ.', '2ª y 3ª Circ.', '2ª y 4ª Circ.', 'Solo 2ª Circ.'], ans: '2ª y 4ª Circ.', exp: 'San Rafael absorbe 2ª y 4ª Circunscripciones; Mendoza absorbe 1ª y 3ª.' }
      ],
      flags: [
        { x: 26, y: 448, w: 1348, h: 64, kind: 'gold', title: '🔒 LeD Penal Juvenil (Ac. 31.782) SIEMPRE PRIVADO · Videograbación Ac. 32.182 (Teams/Kenos) + MeeD/SINEJ', text: 'Reemplaza la Ley 6354 (nuevo CPPJ + Ley 9735) · En desuso "Fuero Penal de Menores" (2021) · Coordinación SCJ (Ac. 29.260).' }
      ],
      trap: 'UPANA (comisaría temporaria) = Ministerio de SEGURIDAD y Justicia. Ex COSE y Medidas Alternativas = Ministerio de EDUCACIÓN / Infancias. Y Valle de Uco (4ª) baja al Tribunal de San Rafael.',
      pdfPage: 103
    },

    // ==================== 3 GEMELOS TRAMPOSOS ====================
    twin_exec: {
      group: 'twin',
      dot: '#9a6e14',
      label: '⚖️ Monitorio vs. Desalojo vs. Apremio',
      title: 'Gemelos Tramposos A · Monitorio Común vs. Desalojo vs. Apremio',
      badge: 'Comparador anti-cruces de plazos · M2 págs. 30–31 y 45–52',
      vbH: 570,
      lanes: [
        { y: 50, h: 156, title: 'CARRIL 1 · MONITORIO COMÚN (Paz Letrado · Cheques, pagarés, alquileres, prenda → 5 · 5 · 5 · 10)', color: '#285dab' },
        { y: 218, h: 156, title: 'CARRIL 2 · MONITORIO DE DESALOJO (Locación/comodato escrito · Vencimiento o falta de pago → 5 · 15 · 5 · 10)', color: '#af466c' },
        { y: 386, h: 162, title: 'CARRIL 3 · APREMIO TRIBUTARIO (Cobro fiscal → Boleta ≥5 · 5 · 5 · 30 prueba · 3 apelación)', color: '#9a6e14' }
      ],
      nodes: [
        // Común
        { id: 't1-1', kind: 'start', x: 26, y: 94, w: 192, h: 88, title: 'Demanda y Sentencia', sub: 'Sentencia 5 d. · Embargo\n(Prenda: secuestro)', fuero: 'civil', info: ['Monitorio Común', 'Sentencia monitoria inicial en 5 días sin contradictorio previo; ordena pago y traba embargo (Prenda: secuestro).'] },
        { id: 't1-2', kind: 'step', x: 308, y: 94, w: 174, h: 88, head: 'OPOSICIÓN', title: 'Defensas (art. 235)', sub: 'Plazo normal\nSi no opone: firme', fuero: 'civil', info: ['Oposición: 5 días', 'Plazo normal de la familia del 5.'] },
        { id: 't1-3', kind: 'step', x: 580, y: 94, w: 174, h: 88, head: 'TRASLADO', title: 'Contesta Actor', sub: 'Luego audiencia\nde prueba', fuero: 'civil', info: ['Traslado al actor: 5 días', 'El actor contesta defensas en 5 días; si hay prueba se fija audiencia.'] },
        { id: 't1-4', kind: 'final', x: 852, y: 92, w: 214, h: 92, head: 'DEFINITIVA', title: 'Sentencia Final', sub: 'En 10 días\n(NO 30 días)', fuero: 'civil', info: ['Sentencia definitiva', 'Plazo del juez: 10 días.'] },

        // Desalojo
        { id: 't2-1', kind: 'start', x: 26, y: 262, w: 192, h: 88, title: 'Demanda y Sentencia', sub: 'Sentencia 5 d. · Oficial\nconstata ocup./menores', fuero: 'penal', info: ['Monitorio de Desalojo', 'Sentencia monitoria inicial en 5 días; el Oficial de Justicia verifica ocupantes y calidad (si hay menores: ETI / Municipio).'] },
        { id: 't2-2', kind: 'step', x: 308, y: 262, w: 174, h: 88, head: '¡EXCEPCIÓN!', title: 'Oposición amplia', sub: 'Triple plazo (art. 235)\nSi no opone: firme', fuero: 'penal', info: ['Oposición de 15 días', '¡Único monitorio que sube de 5 a 15 días! (arts. 237–238).'] },
        { id: 't2-3', kind: 'step', x: 580, y: 262, w: 174, h: 88, head: 'TRASLADO', title: 'Contesta Actor', sub: 'Vuelve a 5 días +\nAudiencia de prueba', fuero: 'penal', info: ['Traslado: 5 días', 'Igual que el monitorio común: 5 días y audiencia de prueba si corresponde.'] },
        { id: 't2-4', kind: 'final', x: 852, y: 260, w: 214, h: 92, head: 'DEFINITIVA', title: 'Sentencia Final', sub: 'En 10 días (NO 30)\n→ Restitución inmueble', fuero: 'penal', info: ['Sentencia definitiva', '10 días para resolver oposición y ordenar restitución.'] },

        // Apremio
        { id: 't3-1', kind: 'filter', x: 26, y: 428, w: 192, h: 92, head: 'BOLETA → SENTENCIA', title: 'Boleta (mín. 5 días)', sub: 'Demanda + Sent. monitoria\nCautelar: 2 d. / cad. 6 m.*', fuero: 'laboral', info: ['Boleta de Deuda', 'Pago administrativo mínimo 5 días. Cautelar previa: resuelve en 2 d., caduca en 6 meses (*se extiende si hay recursos administrativos).'] },
        { id: 't3-2', kind: 'step', x: 308, y: 428, w: 174, h: 92, head: '10 EXCEPCIONES', title: 'Oposición ejecutado', sub: 'Sin cuestionar tributo\nOtra: rechazo sin trámite', fuero: 'laboral', info: ['Oposición en Apremio: 5 días', 'Solo 10 excepciones taxativas; otra excepción se rechaza sin más trámite.'] },
        { id: 't3-3', kind: 'step', x: 580, y: 428, w: 174, h: 92, head: 'TRASLADO', title: 'Contesta Fisco', sub: 'Tercero embargo:\nvista 5 días', fuero: 'laboral', info: ['Traslado actora: 5 días', 'Y si un tercero pide levantar embargo: vista 5 días.'] },
        { id: 't3-4', kind: 'step', x: 852, y: 428, w: 184, h: 92, head: 'PRUEBA TOTAL', title: 'Prueba → Sentencia', sub: 'Toda prueba en 30 d.\nSent.: art. 235 inc. III', fuero: 'laboral', info: ['Prueba total: 30 días', 'Toda la prueba admitida en 30 días; sentencia remite al art. 235 inc. III (10 días).'] },
        { id: 't3-5', kind: 'final', x: 1132, y: 426, w: 242, h: 94, head: 'LAS DOS «A» = 3 DÍAS', title: 'Apelación → Cámara', sub: 'Ampliación: 3 días\nCámara Civil', fuero: 'laboral', info: ['Apelación y Ampliación = 3 días', 'Las dos únicas cosas de 3 días en Apremio empiezan con «A».'] }
      ],
      arrows: [
        { from: [218, 138], to: [306, 138], pill: '5 días', fam: 'corto' },
        { from: [482, 138], to: [578, 138], pill: '5 días', fam: 'corto' },
        { from: [754, 138], to: [850, 138], pill: '10 días', fam: 'medio' },
        { from: [218, 306], to: [306, 306], pill: '15 días', fam: 'medio', color: '#a63749', quizQ: '¿Qué plazo de oposición diferencia al Monitorio de Desalojo del Monitorio Común?', quizOpts: ['5 días', '10 días', '15 días', '20 días'], quizAns: '15 días', quizExp: 'Solo cambia la oposición: 15 días en Desalojo vs. 5 días en Monitorio Común.' },
        { from: [482, 306], to: [578, 306], pill: '5 días', fam: 'corto' },
        { from: [754, 306], to: [850, 306], pill: '10 días', fam: 'medio' },
        { from: [218, 474], to: [306, 474], pill: '5 días', fam: 'corto' },
        { from: [482, 474], to: [578, 474], pill: '5 días', fam: 'corto' },
        { from: [754, 474], to: [850, 474], pill: '30 días', fam: 'largo', quizQ: 'En Apremio, ¿plazo total de prueba admitida?', quizOpts: ['10 días', '15 días', '20 días', '30 días'], quizAns: '30 días', quizExp: 'Prueba total en Apremio = 30 días.' },
        { from: [1036, 474], to: [1130, 474], pill: '3 días', fam: 'express', quizQ: 'En Apremio, ¿plazo para apelar sentencia?', quizOpts: ['2 días', '3 días', '5 días', '10 días'], quizAns: '3 días', quizExp: 'Apelación y Ampliación en Apremio = 3 días.' }
      ],
      flags: [
        { x: 1102, y: 92, w: 272, h: 264, kind: 'gold', title: '🎯 Resumen visual', text: '• Común (Paz Letrado):\nSent. 5 · Op. 5 · Trasl. 5 · Fin 10\n• Desalojo (Paz Letrado):\nSent. 5 · Op. 15 · Trasl. 5 · Fin 10\n• Apremio (Tributario):\nBoleta ≥5 · 5 · 5 · Prueba 30 · 3\n\nPagaré Consumo (245):\n«título complejo».\nCautelar*: 2 d. / 6 m. (+ rec. adm.)' }
      ],
      trap: 'En los tres el traslado al actor es 5 días, pero solo Desalojo sube la oposición a 15 días y solo Apremio fija 30 días de prueba total (M2 destaca especialmente la apelación de 3 días en Apremio, aunque en Ley 9001 también rige en monitorios arts. 237 y 252).',
      pdfPage: 30
    },

    twin_conc: {
      group: 'twin',
      dot: '#9a6e14',
      label: '⚖️ Preventivo vs. Quiebra vs. Consumidor',
      title: 'Gemelos Tramposos B · Preventivo vs. Quiebra vs. Consumidor',
      badge: 'Comparador lado a lado · Ley 24.522 + CPCCyT · M2 págs. 111–113',
      vbH: 570,
      lanes: [
        { y: 50, h: 156, title: 'CARRIL 1 · CONCURSO PREVENTIVO (Salvar empresa · Síndico VIGILA)', color: '#0b7274' },
        { y: 218, h: 156, title: 'CARRIL 2 · QUIEBRA (Liquidar bienes · Síndico DESPLAZA, administra y liquida)', color: '#a63749' },
        { y: 386, h: 162, title: 'CARRIL 3 · CONCURSO DEL CONSUMIDOR (Mendoza · SIN etapa verificatoria)', color: '#285dab' }
      ],
      nodes: [
        // Preventivo
        { id: 'tc-p1', kind: 'start', x: 26, y: 92, w: 184, h: 92, title: 'Apertura (5 días)', sub: 'Prórroga 10 · Libros 2\nEdictos 5 (no cumple\n→ Desistimiento 30)', fuero: 'concursal', info: ['Concurso Preventivo', 'El deudor sigue administrando bajo vigilancia del síndico. Incumplir libros/gastos (2 d.) o edictos (5 d.) = Desistimiento art. 30.'] },
        { id: 'tc-p2', kind: 'step', x: 304, y: 92, w: 194, h: 92, head: 'VERIFICACIÓN', title: 'Tempestiva 15–20 d.', sub: 'Indiv. 20 · Sent. 10\nGral. 10 · Rev. 20 / Dolo 90', fuero: 'concursal', info: ['Etapa verificatoria completa', 'Revisión 20 días · Dolo 90 días · Resolución de categorización (art. 42) abre Exclusividad.'] },
        { id: 'tc-p3', kind: 'step', x: 604, y: 92, w: 200, h: 92, head: 'NEGOCIACIÓN', title: 'Exclusividad', sub: 'Propuesta 20 d. antes\nAudiencia Inf. 5 días', fuero: 'concursal', info: ['Exclusividad', '90 a 120 días para juntar mayorías (art. 45).'] },
        { id: 'tc-p4', kind: 'final', x: 912, y: 90, w: 244, h: 96, head: 'ACUERDO Y CUMPLIMIENTO', title: 'Homologación y Fin', sub: 'Exist. 5 · Impugna 5 · Homol. 10\nEdicto 1 · Cumplimiento judicial\nFracaso → Salvataje / Quiebra ind.', fuero: 'concursal', info: ['Homologación o Quiebra indirecta', 'Si fracasa el acuerdo o se incumple: Salvataje (art. 48) o Quiebra indirecta.'] },

        // Quiebra
        { id: 'tc-q1', kind: 'start', x: 26, y: 260, w: 184, h: 92, title: 'Sentencia art. 88', sub: 'Directa / Indirecta\nEdictos 24 hs · Incaut.\nDeudor: 5 / 5 / 10 días', fuero: 'penal', info: ['Quiebra', 'Directa (voluntaria/necesaria) o Indirecta. Desapoderamiento e incautación. Reposición 5, Incompetencia 5, Conversión 10.'] },
        { id: 'tc-q2', kind: 'step', x: 304, y: 260, w: 194, h: 92, head: 'VERIFICACIÓN', title: 'Informes del Síndico', sub: 'Indiv. 20 · Comité 10 · Gral. 20\nCesación Pagos (CDF): 30 d.', fuero: 'penal', info: ['Verificación en Quiebra', 'Observaciones al Informe General = 10 días; a Fecha de Cesación de Pagos (CDF) = 30 días.'] },
        { id: 'tc-q3', kind: 'step', x: 604, y: 260, w: 200, h: 92, head: 'VENTA BIENES', title: 'Liquidación y Reparto', sub: 'Sin 4 meses en gráfico\nInf. Final 10 · Hon. · Ed. 2 d.', fuero: 'penal', info: ['Liquidación', 'Informe final a los 10 días de aprobada la última enajenación → Honorarios → Edictos 2 d. → Dividendos.'] },
        { id: 'tc-q4', kind: 'final', x: 912, y: 258, w: 244, h: 96, head: 'PAUSA → CIERRE', title: 'Clausura → Conclusión', sub: 'Desde Clausura: 2 años sin\nnuevos bienes (o pago / avenim.\ncartas / sin acreed. / mixtos)', fuero: 'penal', info: ['Clausura a Conclusión', 'Los 2 años corren DESDE la Clausura hasta la Conclusión si no surgen nuevos bienes.'] },

        // Consumidor
        { id: 'tc-c1', kind: 'start', x: 26, y: 428, w: 184, h: 92, title: 'Apertura (5 días)', sub: 'Pers. humana · Susp.\ndesc./acc. · Edictos 5 d.\n(Incumpl. → Concl. 372)', fuero: 'civil', info: ['Consumidor', 'Regulado por CPCCyT de Mendoza (arts. 359–372). Incumplimiento produce Conclusión art. 372.'] },
        { id: 'tc-c2', kind: 'step', x: 304, y: 428, w: 194, h: 92, head: '¡NO VERIFICA!', title: 'Sin Verificación', sub: 'Directo a juntar\nconformidades', fuero: 'civil', info: ['Sin etapa verificatoria', 'Ahorra meses de trámite: va directo a conformidades en 25 días.'] },
        { id: 'tc-c3', kind: 'step', x: 604, y: 428, w: 200, h: 92, head: 'CONFORMIDADES', title: 'Mayorías art. 45', sub: 'Con mayoría: Homologa 364\nSin: Concilia / Parcial (370)', fuero: 'civil', info: ['Conformidades en 25 días', 'Único plazo de 25 días del Módulo 2.'] },
        { id: 'tc-c4', kind: 'final', x: 912, y: 426, w: 244, h: 96, head: 'SI HAY OPOSICIÓN (366)', title: 'Oposición (previa)', sub: 'Solo con mayorías (antes\nde homologar): Opos. 10 ·\nVista 10 · Prueba 10 · Res. 10', fuero: 'civil', info: ['Oposición art. 366 (previa a homologar)', 'Si hay mayorías y un acreedor se opone: 4 bloques iguales de 10 días cada uno antes de homologar.'] }
      ],
      arrows: [
        { from: [210, 138], to: [302, 138], pill: '15–20 días', fam: 'medio' },
        { from: [498, 138], to: [602, 138], pill: '90–120 días', fam: 'largo', quizQ: '¿Cuánto dura el Período de Exclusividad en el Concurso Preventivo?', quizOpts: ['30–60 días', '60–90 días', '90–120 días', '120–180 días'], quizAns: '90–120 días', quizExp: 'El período de exclusividad (90 a 120 días) es propio del Concurso Preventivo.' },
        { from: [804, 138], to: [910, 138], pill: 'Con mayorías', fam: 'paso' },

        { from: [210, 306], to: [302, 306], pill: '20 días', fam: 'medio' },
        { from: [498, 306], to: [602, 306], pill: 'Liquida', fam: 'paso' },
        { from: [804, 306], to: [910, 306], pill: 'Dividendos', fam: 'paso' },

        { from: [210, 474], to: [302, 474], pill: 'Directo', fam: 'paso' },
        { from: [498, 474], to: [602, 474], pill: '25 días', fam: 'largo', quizQ: '¿Qué plazo de conformidades otorga el Concurso del Consumidor (sin etapa verificatoria)?', quizOpts: ['15 días', '20 días', '25 días', '30 días'], quizAns: '25 días', quizExp: 'El Concurso del Consumidor (CPCCyT Mendoza) no tiene etapa verificatoria y da 25 días para conformidades.' },
        { from: [804, 474], to: [910, 474], pill: '4 × 10 días', fam: 'medio' }
      ],
      quizCards: [
        { nodeId: 'tc-q1', q: '¿Cuál es el rol del síndico en Concurso Preventivo vs. Quiebra?', opts: ['Vigila / Desplaza', 'Desplaza / Vigila', 'Desplaza en ambos', 'Solo actúa en Quiebra'], ans: 'Vigila / Desplaza', exp: 'En Preventivo el síndico VIGILA; en Quiebra DESPLAZA al fallido, administra y liquida (art. 110 LCQ).' }
      ],
      flags: [
        { x: 1178, y: 92, w: 196, h: 428, kind: 'gold', title: '🧭 Mapa rápido', text: 'Preventivo:\n• Síndico vigila\n• Verif.: 15–20 d.\n• Excl.: 90–120 d.\n\nQuiebra:\n• Síndico desplaza\n• Deudor: 5 / 5 / 10\n• Clausura→Concl.:\n  2 años\n\nConsumidor:\n• Sin verificación\n• Conform.: 25 d.\n• Opos.: 4 × 10 d.' }
      ],
      trap: 'Tres rasgos irrepetibles: Preventivo = Exclusividad 90–120 días; Quiebra = Conversión 10 días + 2 años Clausura→Conclusión; Consumidor = SIN verificación + 25 días conformidades.',
      pdfPage: 111
    },

    twin_civlab: {
      group: 'twin',
      dot: '#9a6e14',
      label: '⚖️ Civil vs. Laboral vs. Familia',
      title: 'Gemelos Tramposos C · Civil vs. Laboral vs. Familia (Arranque y Salida)',
      badge: 'Comparador por columnas: ingreso, defensa e instancias · M2',
      vbH: 668,
      lanes: [
        { y: 50, h: 156, title: 'CARRIL 1 · CIVIL COMÚN (Iurix ADF · Sin filtro previo · Doble instancia)', color: '#285dab' },
        { y: 218, h: 156, title: 'CARRIL 2 · LABORAL (Iurix ADF · Filtro Poder Ejecutivo OCL/SRT · INSTANCIA ÚNICA)', color: '#936c17' },
        { y: 386, h: 162, title: 'CARRIL 3 · FAMILIA (¡ÚNICO Iurix Flex! · Filtro Poder Judicial Mediadores SCJ · Doble instancia)', color: '#7354a5' }
      ],
      nodes: [
        // Civil
        { id: 'cl-1', kind: 'start', x: 26, y: 98, w: 174, h: 80, title: 'Demanda MEV', sub: 'Sin filtro previo\nIurix ADF', fuero: 'civil', info: ['Civil', 'Entra directo por MEV; notificación en domicilio real, legal, especial o social.'] },
        { id: 'cl-2', kind: 'step', x: 294, y: 96, w: 180, h: 84, head: 'DEFENSA AMPLIA', title: 'Contestación Civil', sub: 'Audiencia Inicial\na los 20 días', fuero: 'civil', info: ['20 días', 'Defensa completa civil = 20 días; Audiencia Inicial a los 20 días.'] },
        { id: 'cl-3', kind: 'step', x: 584, y: 96, w: 204, h: 84, head: '1ª INSTANCIA', title: 'Juzgado Civil / Paz', sub: 'Sent. 30 d. (Final video)\nPaz ≤ 20 JUS (resp./cons.)', fuero: 'civil', info: ['1ª Instancia Civil/Paz', 'El corte de 20 JUS rige para responsabilidad civil y consumo (sobre capital nominal sin intereses). Desalojos, locaciones y monitorios van a Paz sin tope.'] },
        { id: 'cl-4', kind: 'step', x: 874, y: 96, w: 176, h: 84, head: '2ª INSTANCIA', title: 'Cámara Civil', sub: 'Apelación ordinaria', fuero: 'civil', info: ['Doble instancia', 'Hay Cámara de Apelaciones arriba del juzgado.'] },
        { id: 'cl-5', kind: 'final', x: 1140, y: 94, w: 230, h: 88, head: 'EXTRAORDINARIO', title: 'SCJM', sub: 'Sala sorteada de 3', fuero: 'civil', info: ['SCJM', 'Recurso extraordinario provincial.'] },

        // Laboral
        { id: 'la-1', kind: 'filter', x: 26, y: 264, w: 174, h: 84, head: 'FILTRO EJECUTIVO', title: 'OCL / Com. Médica', sub: 'No son jueces · MECLA\n(4ª Circ. sin sorteo)', fuero: 'laboral', info: ['Filtro Poder Ejecutivo + MECLA', 'OCL (despido) o Comisión Médica SRT (accidentes) → Demanda ante MECLA (poder apud acta gratis; 4ª Circ. sin sorteo).'] },
        { id: 'la-2', kind: 'step', x: 294, y: 264, w: 180, h: 84, head: 'DEFENSA LABORAL', title: 'Contestación Laboral', sub: 'Empleador o ART\nLuego traslado 3 días', fuero: 'laboral', info: ['8 días hábiles + 3 días', '8 días hábiles desde notificación real/social + 3 días de traslado al actor.'] },
        { id: 'la-3', kind: 'step', x: 584, y: 264, w: 204, h: 84, head: 'ÚNICA INSTANCIA', title: '12 Cámaras Laborales', sub: '7/2/2/1 (coleg. o unip.)\nVista Causa (~70% acuerda)', fuero: 'laboral', info: ['12 Cámaras Laborales', 'Audiencia Inicial (+ pericia médica previa solo en accidentes) → Prueba art. 19 → Vista de Causa (~70% acuerda en 2025).'] },
        { id: 'la-5', kind: 'final', x: 1140, y: 262, w: 230, h: 88, head: 'SIN 2ª INSTANCIA', title: 'Directo SCJM', sub: 'Sin Cámara arriba\n(Doméstico: solo apela)', fuero: 'laboral', gold: true, info: ['Instancia Única', 'No existe Cámara de Apelaciones laboral: sube directo a SCJM.'] },

        // Familia (orden real de entrada: Mediación → GEJUAF 1ª Inst. → 4 Procesos → Cámara → SCJM)
        { id: 'fa-1', kind: 'filter', x: 26, y: 432, w: 174, h: 84, head: 'FILTRO SCJM · ART. 23', title: 'Mediadores SCJ', sub: 'Poder Judicial (PJ)\nSalvo violencia urgente', fuero: 'familia', info: ['Cuerpo de Mediadores SCJ', 'Depende del Poder Judicial (SCJM). Obligatorio en acciones del art. 23 Ley 9120.'] },
        { id: 'fa-2', kind: 'step', x: 294, y: 432, w: 180, h: 84, head: '1ª INSTANCIA · FLEX', title: 'GEJUAF / Unipersonal', sub: 'Lavalle unipersonal en 1ª\nPaz residual en 2ª y 3ª', fuero: 'familia', info: ['1ª Instancia Familia (Iurix Flex)', 'GEJUAF es 1ª instancia, NO 2ª instancia. Único fuero que usa Iurix Flex.'] },
        { id: 'fa-3', kind: 'step', x: 584, y: 432, w: 204, h: 84, head: '4 PROCESOS (9120/9609)', title: 'Ordinario por aud.', sub: 'Abreviado, Urgente y Esp.\n(Ley 9609: feb. 2025)', fuero: 'familia', info: ['4 tipos de procesos y Reforma Ley 9609', 'Ordinario por audiencias, abreviado, urgente y especiales.'] },
        { id: 'fa-4', kind: 'step', x: 874, y: 432, w: 176, h: 84, head: '2ª INSTANCIA', title: 'Cámara de Familia', sub: 'Familia y Violencia\nFamiliar', fuero: 'familia', info: ['Cámara de Familia y Violencia Familiar', 'Revisa apelaciones de 1ª instancia de toda la provincia.'] },
        { id: 'fa-5', kind: 'final', x: 1140, y: 430, w: 230, h: 88, head: 'EXTRAORDINARIO', title: 'SCJM', sub: 'Sala sorteada de 3', fuero: 'familia', info: ['SCJM', 'Recurso extraordinario provincial.'] }
      ],
      arrows: [
        { from: [200, 138], to: [292, 138], pill: '20 días', fam: 'medio', quizQ: '¿Plazo para contestar demanda en Civil común?', quizOpts: ['8 días hábiles', '10 días', '15 días', '20 días'], quizAns: '20 días', quizExp: 'Civil = 20 días; Laboral = 8 días hábiles (+ 3 días traslado actor).' },
        { from: [474, 138], to: [582, 138], pill: 'Inicial/Final', fam: 'paso' },
        { from: [788, 138], to: [872, 138], pill: 'Apela', fam: 'paso' },
        { from: [1050, 138], to: [1138, 138], pill: 'Recurso', fam: 'paso' },

        { from: [200, 306], to: [292, 306], pill: '8 días háb.', fam: 'corto', quizQ: '¿Cuál es el plazo de contestación de demanda en el proceso ordinario Laboral?', quizOpts: ['5 días', '8 días hábiles', '10 días', '20 días'], quizAns: '8 días hábiles', quizExp: 'En Laboral: 8 días hábiles para contestar demanda + 3 días de traslado al actor.' },
        { from: [474, 306], to: [582, 306], pill: '3 d. → Vista', fam: 'express' },
        { from: [788, 306], to: [1138, 306], pill: 'INSTANCIA ÚNICA → DIRECTO SCJM', fam: 'paso', memKey: true, color: '#9a6e14', quizQ: '¿Qué fuero NO tiene 2ª instancia ordinaria y salta directo a la SCJM?', quizOpts: ['Civil y Comercial', 'Fuero de Familia', 'Fuero Laboral', 'Fuero Concursal'], quizAns: 'Fuero Laboral', quizExp: 'El Fuero Laboral (12 Cámaras) actúa en instancia única: solo se recurre ante la SCJM.' },

        { from: [200, 474], to: [292, 474], pill: 'Sin acuerdo', fam: 'paso' },
        { from: [474, 474], to: [582, 474], pill: '4 procesos', fam: 'paso' },
        { from: [788, 474], to: [872, 474], pill: 'Apela', fam: 'paso' },
        { from: [1050, 474], to: [1138, 474], pill: 'Recurso', fam: 'paso' }
      ],
      quizCards: [
        { nodeId: 'fa-2', q: '¿Cuál es el único de estos tres fueros que utiliza Iurix Flex?', opts: ['Civil Común', 'Fuero Laboral', 'Fuero de Familia', 'Los tres usan Flex'], ans: 'Fuero de Familia', exp: 'Civil y Laboral usan Iurix ADF; solo Familia usa Iurix Flex.' }
      ],
      flags: [
        { x: 26, y: 562, w: 1344, h: 90, kind: 'gold', title: '⚡ 3 cruces clave entre Civil, Laboral y Familia (M2 págs. 65–77 y 84–86)', text: '1) Filtros previos: Civil sin filtro · Laboral = Poder Ejecutivo (OCL / Com. Médicas SRT) · Familia = Poder Judicial (Cuerpo de Mediadores SCJ).\n2) Excepciones Laboral: Servicio Doméstico (OCL → Subsec. Trabajo resuelve → Cámara solo apela) · Empleo Público → directo SCJM.\n3) Gratuidad: Laboral gratis al inicio ambas partes (trabajador exento Tasa Justicia + apud acta MECLA) · Familia: MPD / Ad-Hoc (paga PJ).' }
      ],
      trap: 'Civil y Familia tienen 2ª instancia en Cámara (4 paradas), mientras Laboral pega el salto dorado directo desde la Cámara Laboral hasta la SCJM. Y solo Familia usa Iurix Flex.',
      pdfPage: 74
    }
  };

  function getSubflow(nodeId) {
    const reg = window.PROC_SUBFLOWS;
    if (!reg || !nodeId) return null;
    const targetId = (reg.__aliases && reg.__aliases[nodeId]) ? reg.__aliases[nodeId] : nodeId;
    return reg[targetId] || null;
  }

  // ==================== RENDERIZADOR SVG EN 3 CAPAS ESTRICTAS (0 COLISIONES) ====================
  // Capa 1: Carriles, divisores y trazos de flechas (con puntas 100% libres)
  // Capa 2: Cajas (Nodos) y Banderines (con soporte multilínea \n)
  // Capa 3: Píldoras (ubicadas ARRIBA del eje horizontal de cada flecha para nunca morder cajas ni puntas!)
  function buildProcessSVG(key, quizState) {
    const P = PROCESSES[key];
    const h = P.vbH || 480;
    const layerBase = [];
    const layerNodes = [];
    const layerPills = [];

    // Leyenda superior SVG: solo formas de estaciones (los colores de plazos ya viven 1:1 arriba en .proc-legend)
    layerBase.push('<g transform="translate(22, 12)">');
    layerBase.push('<text x="0" y="14" font-size="11" font-weight="800" fill="#536c7d" letter-spacing="0.5">FORMAS DE ESTACIÓN:</text>');
    layerBase.push('<rect x="156" y="1" width="18" height="18" rx="9" fill="#1c354a"/><text x="180" y="14" font-size="11" font-weight="700" fill="#355066">Inicio del proceso</text>');
    layerBase.push('<rect x="312" y="1" width="18" height="18" rx="4" fill="#fff8e6" stroke="#9a6e14" stroke-dasharray="3 2" stroke-width="1.5"/><text x="336" y="14" font-size="11" font-weight="700" fill="#355066">Paso previo (administrativo o mediación)</text>');
    layerBase.push('<polygon points="602,1 612,10 602,19 592,10" fill="#1c354a" stroke="#9a6e14" stroke-width="1.2"/><text x="618" y="14" font-size="11" font-weight="700" fill="#355066">Decisión / Bifurcación</text>');
    layerBase.push('<rect x="774" y="1" width="18" height="18" rx="4" fill="#ffffff" stroke="#285dab" stroke-width="2"/><text x="798" y="14" font-size="11" font-weight="700" fill="#355066">Estación judicial (clic = ficha)</text>');
    layerBase.push('<rect x="994" y="1" width="18" height="18" rx="4" fill="#ffffff" stroke="#9a6e14" stroke-width="2.5"/><text x="1018" y="14" font-size="11" font-weight="700" fill="#355066">Cierre / Sentencia / Recurso</text>');
    layerBase.push('</g>');

    // Carriles (swimlanes)
    (P.lanes || []).forEach(ln => {
      layerBase.push('<rect x="14" y="' + ln.y + '" width="1372" height="' + ln.h + '" rx="12" fill="#ffffff" fill-opacity="0.74" stroke="#d5e0e8" stroke-width="1.3"/>');
      layerBase.push('<rect x="14" y="' + ln.y + '" width="6" height="' + ln.h + '" rx="3" fill="' + ln.color + '"/>');
      layerBase.push('<text x="32" y="' + (ln.y + 21) + '" font-size="11" font-weight="800" fill="' + ln.color + '" letter-spacing="0.5">' + esc(ln.title) + '</text>');
    });

    // Divisores verticales punteados (ej. Apremio Carril B y Laboral Carril B)
    (P.dividers || []).forEach(dv => {
      layerBase.push('<line x1="' + dv.x + '" y1="' + dv.y1 + '" x2="' + dv.x + '" y2="' + dv.y2 + '" stroke="#b9cbda" stroke-width="1.6" stroke-dasharray="5 4"/>');
    });

    // Flechas (Capa 1) y Píldoras (Capa 3)
    (P.arrows || []).forEach((ar, idx) => {
      const [x1, y1] = ar.from;
      const [x2, y2] = ar.to;
      const col = ar.color || '#355066';
      let mk = 'url(#pr-arr-ink)';
      if (col === '#226a4a') mk = 'url(#pr-arr-ok)';
      else if (col === '#a63749') mk = 'url(#pr-arr-red)';
      else if (col === '#9a6e14') mk = 'url(#pr-arr-gold)';
      const sw = col === '#9a6e14' ? '3' : '2.2';

      const isHoriz = Math.abs(y1 - y2) < 4;
      let d;
      if (isHoriz) {
        d = 'M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2;
      } else {
        const mx = (x1 + x2) / 2;
        d = 'M ' + x1 + ' ' + y1 + ' C ' + mx + ' ' + y1 + ', ' + mx + ' ' + y2 + ', ' + x2 + ' ' + y2;
      }
      layerBase.push('<path d="' + d + '" stroke="' + col + '" stroke-width="' + sw + '" fill="none" marker-end="' + mk + '"/>');

      if (ar.pill) {
        const fam = PILL_FAM[ar.fam] || PILL_FAM.paso;
        const cx = (x1 + x2) / 2;
        // En flechas horizontales la píldora va ARRIBA de la línea (cy - 22) dejando línea + punta 100% libres!
        const cy = isHoriz ? (y1 - 22) : ((y1 + y2) / 2);
        const pw = Math.max(54, ar.pill.length * 6.8 + 16);
        const px = cx - pw / 2;
        const py = cy - 11;

        const aKey = 'a:' + idx;
        const isQuizActive = quizState && quizState.active && quizState.activeKey === aKey;
        const isQuizDoneOk = quizState && quizState.active && quizState.done[aKey] === 'ok';
        const isQuizDoneErr = quizState && quizState.active && quizState.done[aKey] === 'err';
        const isQuizHidden = quizState && quizState.active && ar.quizQ && !isQuizDoneOk && !isQuizDoneErr;

        if (isQuizActive) {
          layerPills.push('<g class="quiz-pill-active">');
          layerPills.push('<rect x="' + (px - 2) + '" y="' + (py - 2) + '" width="' + (pw + 4) + '" height="26" rx="13" fill="#fff8e6" stroke="#9a6e14" stroke-width="2.6"/>');
          layerPills.push('<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12.5" font-weight="900" fill="#9a6e14" class="svg-mono">? ? ?</text>');
          layerPills.push('</g>');
        } else if (isQuizHidden) {
          layerPills.push('<rect x="' + px + '" y="' + py + '" width="' + pw + '" height="22" rx="11" fill="#1c354a"/>');
          layerPills.push('<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#f4d88c" class="svg-mono">?</text>');
        } else {
          const bg = isQuizDoneOk ? '#ebf7f1' : isQuizDoneErr ? '#fdf0f2' : fam.bg;
          const st = isQuizDoneOk ? '#226a4a' : isQuizDoneErr ? '#a63749' : fam.stroke;
          const tx = isQuizDoneOk ? '#226a4a' : isQuizDoneErr ? '#a63749' : fam.text;
          // Modo memoria tapa SOLO plazos reales (isTime) o claves explícitas (memKey), nunca conectores "paso"!
          const canMask = (fam.isTime || Boolean(ar.memKey)) && !(quizState && quizState.active);
          if (canMask) layerPills.push('<g class="mem-item">');
          layerPills.push('<rect x="' + px + '" y="' + py + '" width="' + pw + '" height="22" rx="11" fill="' + bg + '" stroke="' + st + '" stroke-width="1.6"/>');
          layerPills.push('<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="' + tx + '" class="svg-mono">' + esc(ar.pill) + '</text>');
          if (canMask) {
            layerPills.push('<rect class="mem-mask" x="' + px + '" y="' + py + '" width="' + pw + '" height="22" rx="11"/>');
            layerPills.push('</g>');
          }
          if (ar.subPill && isHoriz) {
            layerPills.push('<text x="' + cx + '" y="' + (y1 + 14) + '" text-anchor="middle" font-size="9" font-weight="700" fill="#536c7d">' + esc(ar.subPill) + '</text>');
          }
        }
      }
    });

    // Helper para subtítulos de 1 o 2 líneas (\n)
    function renderSubLines(sub, cx, startY, color) {
      if (!sub) return;
      const lines = String(sub).split('\n');
      lines.forEach((ln, i) => {
        layerNodes.push('<text x="' + cx + '" y="' + (startY + i * 15) + '" text-anchor="middle" font-size="11" fill="' + color + '">' + esc(ln) + '</text>');
      });
    }

    // Nodos / Estaciones (Capa 2)
    (P.nodes || []).forEach(n => {
      const fc = FUERO_COL[n.fuero] || FUERO_COL.civil;
      const cx = n.x + n.w / 2;
      const subLines = n.sub ? String(n.sub).split('\n').length : 0;
      const nKey = 'n:' + n.id;
      const isNodeQuizActive = quizState && quizState.active && quizState.activeKey === nKey;
      const isNodeQuizDoneOk = quizState && quizState.active && quizState.done[nKey] === 'ok';
      const isNodeQuizDoneErr = quizState && quizState.active && quizState.done[nKey] === 'err';
      const extraCls = isNodeQuizActive ? ' quiz-node-active' : (isNodeQuizDoneOk ? ' challenge-ok' : (isNodeQuizDoneErr ? ' challenge-err' : ''));
      layerNodes.push('<g class="svg-node proc-node' + extraCls + '" data-proc-node="' + esc(n.id) + '">');

      if (isNodeQuizActive) {
        layerNodes.push('<rect class="node-box" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="12" fill="#fff8e6" stroke="#9a6e14" stroke-width="3"/>');
        layerNodes.push('<text x="' + cx + '" y="' + (n.y + n.h / 2 - 4) + '" text-anchor="middle" font-size="16" font-weight="900" fill="#9a6e14" class="svg-mono">? ? ?</text>');
        layerNodes.push('<text x="' + cx + '" y="' + (n.y + n.h / 2 + 16) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#536c7d">Respondé arriba</text>');
      } else if (n.kind === 'start') {
        layerNodes.push('<rect class="node-box" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="22" fill="#1c354a" stroke="' + fc.stroke + '" stroke-width="2.2"/>');
        const ty = subLines >= 2 ? (n.y + 27) : (n.y + 30);
        layerNodes.push('<text x="' + cx + '" y="' + ty + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">' + esc(n.title) + '</text>');
        renderSubLines(n.sub, cx, ty + 18, '#d6e5f2');
      } else if (n.kind === 'filter') {
        layerNodes.push('<rect class="node-box" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="11" fill="#fff8e6" stroke="#9a6e14" stroke-width="2.2" stroke-dasharray="6 4"/>');
        layerNodes.push('<text x="' + cx + '" y="' + (n.y + 18) + '" text-anchor="middle" font-size="10" font-weight="800" fill="#9a6e14" letter-spacing="0.4">' + esc(n.head || 'PASO PREVIO') + '</text>');
        layerNodes.push('<text x="' + cx + '" y="' + (n.y + 38) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1c354a">' + esc(n.title) + '</text>');
        renderSubLines(n.sub, cx, n.y + 56, '#536c7d');
      } else if (n.kind === 'diamond') {
        const cy = n.y + n.h / 2;
        const pts = cx + ',' + n.y + ' ' + (n.x + n.w) + ',' + cy + ' ' + cx + ',' + (n.y + n.h) + ' ' + n.x + ',' + cy;
        layerNodes.push('<polygon class="node-box" points="' + pts + '" fill="#1c354a" stroke="#9a6e14" stroke-width="2.2"/>');
        layerNodes.push('<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">' + esc(n.title) + '</text>');
      } else if (n.kind === 'final') {
        const st = n.gold ? '#9a6e14' : fc.stroke;
        const tint = n.gold ? '#fff8e6' : fc.tint;
        layerNodes.push('<rect class="node-box" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="12" fill="#ffffff" stroke="' + st + '" stroke-width="2.6"/>');
        layerNodes.push('<rect x="' + (n.x + 4) + '" y="' + (n.y + 4) + '" width="' + (n.w - 8) + '" height="' + (n.h - 8) + '" rx="9" fill="none" stroke="' + st + '" stroke-opacity="0.42" stroke-width="1.2"/>');
        layerNodes.push('<rect x="' + (n.x + 5) + '" y="' + (n.y + 5) + '" width="' + (n.w - 10) + '" height="22" rx="7" fill="' + tint + '"/>');
        layerNodes.push('<text x="' + cx + '" y="' + (n.y + 20) + '" text-anchor="middle" font-size="10" font-weight="800" fill="' + st + '" letter-spacing="0.4">' + esc(n.head || 'CIERRE') + '</text>');
        layerNodes.push('<text x="' + cx + '" y="' + (n.y + 44) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1c354a">' + esc(n.title) + '</text>');
        renderSubLines(n.sub, cx, n.y + 61, '#536c7d');
      } else {
        layerNodes.push('<rect class="node-box" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="11" fill="#ffffff" stroke="' + fc.stroke + '" stroke-width="2"/>');
        layerNodes.push('<rect x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="24" rx="11" fill="' + fc.tint + '"/>');
        layerNodes.push('<text x="' + cx + '" y="' + (n.y + 16) + '" text-anchor="middle" font-size="10" font-weight="800" fill="' + fc.stroke + '" letter-spacing="0.4">' + esc(n.head || 'PASO') + '</text>');
        layerNodes.push('<text x="' + cx + '" y="' + (n.y + 43) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1c354a">' + esc(n.title) + '</text>');
        renderSubLines(n.sub, cx, n.y + 60, '#536c7d');
      }

      // Pastilla visual "⤢ N etapas" en esquina superior derecha (nunca pisa subtítulos ni flechas inferiores; oculta en quiz activo)
      const sfObj = (!(quizState && quizState.active) && n.kind !== 'diamond') ? getSubflow(n.id) : null;
      if (sfObj && sfObj.steps && sfObj.steps.length > 0) {
        const lbl = '⤢ ' + sfObj.steps.length + ' etapas';
        const bw = Math.max(62, lbl.length * 6.0 + 13);
        const bx = n.x + n.w - bw - 6;
        const by = n.y - 9;
        layerNodes.push('<g class="node-zoom-pill">');
        layerNodes.push('<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="15.5" rx="7.75" fill="#1c354a" stroke="#f6e1a8" stroke-width="1.2"/>');
        layerNodes.push('<text x="' + (bx + bw / 2) + '" y="' + (by + 10.8) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#f6e1a8">' + esc(lbl) + '</text>');
        layerNodes.push('</g>');
      }
      layerNodes.push('</g>');
    });

    // Banderines de Trampa / Excepción (Capa 2 — atenuados automáticamente en modo quiz)
    (P.flags || []).forEach(fl => {
      const isRed = fl.kind === 'red';
      const bg = isRed ? '#fdf0f2' : '#fff8e6';
      const st = isRed ? '#a63749' : '#9a6e14';
      const bd = isRed ? '#e4aeb7' : '#e3c882';
      layerNodes.push('<g class="proc-flag">');
      layerNodes.push('<rect x="' + fl.x + '" y="' + fl.y + '" width="' + fl.w + '" height="' + fl.h + '" rx="9" fill="' + bg + '" stroke="' + bd + '" stroke-width="1.3"/>');
      layerNodes.push('<rect x="' + fl.x + '" y="' + fl.y + '" width="5" height="' + fl.h + '" rx="2.5" fill="' + st + '"/>');
      const titleY = fl.text ? (fl.y + 21) : (fl.y + fl.h / 2 + 4);
      layerNodes.push('<text x="' + (fl.x + 16) + '" y="' + titleY + '" font-size="11.5" font-weight="800" fill="' + st + '">' + esc(fl.title) + '</text>');
      if (fl.text) {
        String(fl.text).split('\n').forEach((ln, i) => {
          layerNodes.push('<text x="' + (fl.x + 16) + '" y="' + (fl.y + 40 + i * 17) + '" font-size="11.5" fill="#1c354a">' + esc(ln) + '</text>');
        });
      }
      layerNodes.push('</g>');
    });

    return [
      '<svg id="svgProcess" viewBox="0 0 1400 ' + h + '" style="min-width:1020px;" aria-label="' + esc(P.title) + '">',
      '<defs>',
      '<marker id="pr-arr-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 1L10 5L0 9z" fill="#355066"/></marker>',
      '<marker id="pr-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 1L10 5L0 9z" fill="#226a4a"/></marker>',
      '<marker id="pr-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 1L10 5L0 9z" fill="#a63749"/></marker>',
      '<marker id="pr-arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L10 5L0 9z" fill="#9a6e14"/></marker>',
      '</defs>',
      layerBase.join(''),
      layerNodes.join(''),
      layerPills.join(''),
      '</svg>'
    ].join('');
  }

  // ==================== CONTROLADOR DE LA PESTAÑA 4 ====================
  function initProcessesTab() {
    const pillsMain = document.getElementById('procPillsMain');
    const pillsTwins = document.getElementById('procPillsTwins');
    const canvasHost = document.getElementById('procCanvasHost');
    const procTitle = document.getElementById('procTitle');
    const procBadge = document.getElementById('procBadge');
    const procPdfLink = document.getElementById('procPdfLink');
    const procInspector = document.getElementById('procInspector');
    const procSubflowDrawer = document.getElementById('procSubflowDrawer');
    const procGrid = document.getElementById('procGrid');
    const procToggleIns = document.getElementById('procToggleInspectorBtn');
    const procFsBtn = document.getElementById('procFsBtn');
    const procMemBtn = document.getElementById('procMemBtn');
    const procQuizBtn = document.getElementById('procQuizBtn');
    const procQuizBar = document.getElementById('procQuizBar');
    const procQuizPrompt = document.getElementById('procQuizPrompt');
    const procQuizScore = document.getElementById('procQuizScore');
    const procQuizOpts = document.getElementById('procQuizOpts');
    const procQuizFb = document.getElementById('procQuizFb');
    const procQuizExit = document.getElementById('procQuizExit');

    if (!pillsMain || !canvasHost) return;

    let currentProc = 'civil';
    let selectedNodeId = null;
    let insOpen = false;
    let isProcFs = false;
    let quiz = { active: false, queue: [], pos: 0, activeKey: null, done: {}, ok: 0 };

    if (procMemBtn) {
      procMemBtn.addEventListener('click', () => {
        if (quiz.active) stopQuiz();
        const topMem = document.getElementById('memoryToggle');
        if (topMem) topMem.click();
        procMemBtn.setAttribute('aria-pressed', document.body.classList.contains('memory-mode') ? 'true' : 'false');
      });
      const topMem = document.getElementById('memoryToggle');
      if (topMem) {
        topMem.addEventListener('click', () => {
          setTimeout(() => {
            procMemBtn.setAttribute('aria-pressed', document.body.classList.contains('memory-mode') ? 'true' : 'false');
          }, 0);
        });
      }
    }

    function syncProcUrl(opts) {
      if (window.EstructuraRoute && window.EstructuraRoute.isActiveView('processes')) {
        window.EstructuraRoute.sync(opts);
      }
    }

    Object.keys(PROCESSES).forEach(k => {
      const p = PROCESSES[k];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.proc = k;
      btn.className = p.group === 'twin' ? 'pill pill-twin' : 'pill';
      btn.innerHTML = (p.group === 'main' ? '<span class="proc-dot" style="background:' + p.dot + '"></span>' : '') + esc(p.label);
      btn.addEventListener('click', () => {
        stopQuiz(true, { sync: false });
        selectProcess(k, { push: true });
      });
      (p.group === 'twin' ? pillsTwins : pillsMain).appendChild(btn);
    });

    function setInsOpen(open, opts) {
      insOpen = open;
      procGrid.classList.toggle('inspector-collapsed', !open);
      procToggleIns.textContent = open ? '✕ Ocultar ficha' : '📋 Ficha';
      procToggleIns.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!opts || opts.sync !== false) syncProcUrl({ push: false });
    }
    procToggleIns.addEventListener('click', () => {
      if (quiz.active) return;
      setInsOpen(!insOpen);
    });

    function setProcFullscreen(on) {
      isProcFs = on;
      document.body.classList.toggle('proc-fullscreen', on);
      procFsBtn.textContent = on ? '✕ Salir (Esc)' : '⛶ Pantalla completa';
      if (on && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else if (!on && document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
    procFsBtn.addEventListener('click', () => setProcFullscreen(!isProcFs));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && isProcFs) setProcFullscreen(false);
    });
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && isProcFs) setProcFullscreen(false);
    });

    function closeSubflow(opts) {
      if (!procSubflowDrawer) return;
      procSubflowDrawer.classList.add('hide');
      procSubflowDrawer.innerHTML = '';
      if (typeof window.__updateStructureMemoryCounter === 'function') {
        window.__updateStructureMemoryCounter();
      }
      if (!opts || opts.sync !== false) syncProcUrl({ push: false });
    }

    function renderSubflow(nodeObj, autoScroll) {
      if (!procSubflowDrawer || quiz.active) return;
      const sf = nodeObj ? getSubflow(nodeObj.id) : null;
      if (!sf || !sf.steps || !sf.steps.length) {
        closeSubflow();
        return;
      }
      const P = PROCESSES[currentProc];
      const accent = (FUERO_COL[nodeObj.fuero] || FUERO_COL.civil).stroke;
      const pdfP = sf.pdfPage || P.pdfPage;

      function renderPlazoPill(plazo, fam) {
        if (!plazo) return '';
        const fKey = fam || 'paso';
        const isMask = fKey !== 'paso';
        return '<span class="sf-plazo f-' + fKey + (isMask ? ' mem-item' : '') + '">' + esc(plazo) + '</span>';
      }

      function renderConnector(plazo, fam, trigger) {
        let out = '<div class="sf-conn">';
        if (plazo) out += renderPlazoPill(plazo, fam);
        out += '<div class="sf-arrow-line" aria-hidden="true"><svg viewBox="0 0 110 14"><line x1="2" y1="7" x2="98" y2="7" stroke="#355066" stroke-width="2.2"/><polygon points="96,2 108,7 96,12" fill="#355066"/></svg></div>';
        out += '<div class="sf-arrow-vert" aria-hidden="true">↓</div>';
        if (trigger) out += '<div class="sf-trigger"><strong>Desde:</strong> ' + esc(trigger) + '</div>';
        out += '</div>';
        return out;
      }

      let html = '<div class="sf-head">';
      html += '  <div class="sf-head-left">';
      html += '    <span class="sf-eyebrow">' + esc(sf.eyebrow || 'ZOOM INTERNO DE LA ESTACIÓN') + '</span>';
      html += '    <h3 class="sf-title">' + esc(sf.title) + '</h3>';
      if (sf.subtitle) html += '    <p class="sf-subtitle">' + esc(sf.subtitle) + '</p>';
      html += '  </div>';
      html += '  <div class="sf-head-actions">';
      html += '    <a class="flow-tag flow-tag-link" href="' + PDF_M2 + '#page=' + pdfP + '" target="_blank" rel="noopener">PDF M2 pág. ' + pdfP + ' ↗</a>';
      html += '    <button type="button" class="sf-close-btn" id="closeSubflowBtn" title="Cerrar sub-flujo">✕ Cerrar desglose</button>';
      html += '  </div>';
      html += '</div>';

      html += '<div class="sf-scroll"><div class="sf-rail">';
      sf.steps.forEach((st, idx) => {
        const stepAccent = st.accent || accent;
        html += '<div class="sf-step" style="--sf-accent:' + stepAccent + '">';
        html += '  <div class="sf-step-top"><span class="sf-num">' + esc(st.num != null ? st.num : (idx + 1)) + '</span><span class="sf-actor">' + esc(st.actor || '') + '</span></div>';
        html += '  <div class="sf-step-title">' + esc(st.title) + '</div>';
        if (st.badge) {
          html += '  <div style="margin:2px 0;">' + renderPlazoPill(st.badge, st.badgeFam || 'medio') + '</div>';
        }
        if (st.badgeTrigger) {
          html += '  <div class="sf-trigger" style="text-align:left;"><strong>Desde:</strong> ' + esc(st.badgeTrigger) + '</div>';
        }
        html += '  <div class="sf-step-desc">' + esc(st.desc) + '</div>';
        if (st.art) html += '  <div class="sf-step-art">' + esc(st.art) + '</div>';
        html += '</div>';

        if (idx < sf.steps.length - 1) {
          html += renderConnector(st.nextPlazo || 'Luego', st.nextFam || 'paso', st.nextTrigger || '');
        }
      });

      if (sf.bridge) {
        const b = sf.bridge;
        html += renderConnector(b.plazo || 'Sigue', b.fam || 'paso', b.trigger || '');
        const hasTarget = Boolean(b.nextNodeId && (P.nodes || []).some(n => n.id === b.nextNodeId));
        const tag = hasTarget ? 'button type="button"' : 'div';
        const closeTag = hasTarget ? 'button' : 'div';
        html += '<' + tag + ' class="sf-next-card"' + (hasTarget ? ' data-sf-jump="' + esc(b.nextNodeId) + '"' : '') + '>';
        html += '  <span class="sf-next-kicker">Siguiente estación</span>';
        html += '  <span class="sf-next-title">' + esc(b.nextTitle) + '</span>';
        if (b.why) html += '  <span class="sf-next-why">' + esc(b.why) + '</span>';
        if (hasTarget) html += '  <span class="sf-next-go">Abrir estación →</span>';
        html += '</' + closeTag + '>';
      }
      html += '</div></div>';

      if (sf.branches && sf.branches.length > 0) {
        html += '<div class="sf-branches">';
        sf.branches.forEach(br => {
          const bCls = br.kind === 'red' ? ' is-red' : (br.kind === 'ok' ? ' is-ok' : '');
          html += '<div class="sf-branch' + bCls + '">';
          html += '  <div class="sf-branch-head"><span class="sf-branch-title">' + esc(br.title) + '</span>' + (br.plazo ? renderPlazoPill(br.plazo, br.fam || 'largo') : '') + '</div>';
          html += '  <div>' + esc(br.text) + '</div>';
          html += '</div>';
        });
        html += '</div>';
      }

      procSubflowDrawer.innerHTML = html;
      procSubflowDrawer.classList.remove('hide');

      const closeBtn = document.getElementById('closeSubflowBtn');
      if (closeBtn) closeBtn.addEventListener('click', closeSubflow);

      procSubflowDrawer.querySelectorAll('[data-sf-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetId = btn.dataset.sfJump;
          selectNodeById(targetId, true);
        });
      });

      if (typeof window.__updateStructureMemoryCounter === 'function') {
        window.__updateStructureMemoryCounter();
      }
      if (autoScroll && procSubflowDrawer.scrollIntoView) {
        procSubflowDrawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    function selectNodeById(id, scrollToDrawer, opts) {
      if (quiz.active) return;
      const P = PROCESSES[currentProc];
      const nodeObj = (P.nodes || []).find(n => n.id === id);
      if (!nodeObj) return;
      selectedNodeId = id;
      canvasHost.querySelectorAll('.proc-node').forEach(x => x.classList.toggle('selected', x.dataset.procNode === id));
      renderInspector(nodeObj);
      setInsOpen(true, { sync: false });
      renderSubflow(nodeObj, Boolean(scrollToDrawer));
      if (!opts || opts.sync !== false) syncProcUrl({ push: Boolean(opts && opts.push) });
    }

    function renderInspector(nodeObj) {
      const P = PROCESSES[currentProc];
      let html = '<div class="ins-top"><span class="ins-badge">' + esc(P.badge) + '</span><button type="button" class="ins-close" id="closeProcInsBtn" title="Ocultar ficha">✕</button></div>';
      if (nodeObj && nodeObj.info) {
        html += '<h2 class="ins-title">' + esc(nodeObj.title) + '</h2>';
        const sf = getSubflow(nodeObj.id);
        if (sf && sf.steps && sf.steps.length) {
          html += '<div class="ins-subflow-cta"><span>🔎 <strong>' + sf.steps.length + ' sub-etapas internas</strong> desplegadas debajo del diagrama</span><button type="button" id="focusSubflowBtn">Ver desglose ↓</button></div>';
        }
        const bodyHtml = esc(nodeObj.info[1] + (nodeObj.info[2] ? '\n' + nodeObj.info[2] : '')).replace(/\n/g, '<br>');
        html += '<ul class="ins-list"><li><strong>' + esc(nodeObj.info[0]) + '</strong>' + bodyHtml + '</li></ul>';
      } else {
        html += '<h2 class="ins-title">' + esc(P.title) + '</h2>';
        html += '<ul class="ins-list"><li><strong>Cómo leer este recorrido</strong>Hacé clic en cualquier estación del diagrama para abrir sus detalles normativos. Las tarjetas con pastilla <strong>⤢ N etapas</strong> despliegan su gráfico interno paso a paso con el hito exacto desde donde corre cada plazo.</li></ul>';
      }
      html += '<div class="ins-trap"><b>⚡ Trampa clave de este proceso</b>' + esc(P.trap) + '</div>';
      html += '<div class="ins-links"><a href="' + PDF_M2 + '#page=' + P.pdfPage + '" target="_blank" rel="noopener">Abrir PDF M2 pág. ' + P.pdfPage + ' ↗</a><a href="laboratorios.html#casos">🧮 Practicar Casos ↗</a><a href="hoja-de-oro.html#mod2">Hoja de Oro M2 ↗</a></div>';
      procInspector.innerHTML = html;
      const closeBtn = document.getElementById('closeProcInsBtn');
      if (closeBtn) closeBtn.addEventListener('click', () => setInsOpen(false));
      const focusSf = document.getElementById('focusSubflowBtn');
      if (focusSf && nodeObj) {
        focusSf.addEventListener('click', () => {
          renderSubflow(nodeObj, true);
        });
      }
    }

    function paintSVG() {
      const P = PROCESSES[currentProc];
      canvasHost.innerHTML = buildProcessSVG(currentProc, quiz);
      canvasHost.querySelectorAll('.proc-node').forEach(el => {
        if (selectedNodeId && el.dataset.procNode === selectedNodeId) el.classList.add('selected');
        el.addEventListener('click', (e) => {
          if (document.body.classList.contains('memory-mode') && e.target.closest('.mem-item')) return;
          if (quiz.active) return;
          selectNodeById(el.dataset.procNode, true, { push: true });
        });
      });
      if (typeof window.__updateStructureMemoryCounter === 'function') {
        window.__updateStructureMemoryCounter();
      }
    }

    function selectProcess(key, opts) {
      if (!PROCESSES[key]) key = 'civil';
      currentProc = key;
      selectedNodeId = null;
      const P = PROCESSES[key];
      document.querySelectorAll('#view-processes .pill[data-proc]').forEach(b => b.classList.toggle('active', b.dataset.proc === key));
      procTitle.textContent = P.title;
      procBadge.textContent = P.badge;
      if (procPdfLink) {
        procPdfLink.href = PDF_M2 + '#page=' + P.pdfPage;
        procPdfLink.textContent = 'PDF M2 pág. ' + P.pdfPage + ' ↗';
      }
      const hasQuiz = (P.arrows || []).some(a => a.quizQ) || ((P.quizCards || []).length > 0);
      procQuizBtn.classList.toggle('hide', !hasQuiz);
      closeSubflow({ sync: false });
      renderInspector(null);
      paintSVG();
      if (!opts || opts.sync !== false) syncProcUrl({ push: Boolean(opts && opts.push) });
    }

    // ==================== MICRO-EJERCICIO DE PLAZOS Y CLAVES (FLECHAS + ESTACIONES) ====================
    function stopQuiz(skipPaint, opts) {
      quiz = { active: false, queue: [], pos: 0, activeKey: null, done: {}, ok: 0 };
      document.body.classList.remove('proc-quiz-on');
      procQuizBar.classList.add('hide');
      procQuizBar.classList.remove('state-ok', 'state-err');
      procQuizBtn.classList.remove('challenge-active');
      if (procToggleIns) procToggleIns.disabled = false;
      if (!skipPaint) paintSVG();
      if (!opts || opts.sync !== false) syncProcUrl({ push: false });
    }

    function loadQuizStep() {
      procQuizBar.classList.remove('state-ok', 'state-err');
      if (procQuizScore) procQuizScore.textContent = '✓ ' + quiz.ok + ' / ' + quiz.queue.length;
      if (quiz.pos >= quiz.queue.length) {
        quiz.activeKey = null;
        paintSVG();
        procQuizBar.classList.add('state-ok');
        procQuizPrompt.textContent = '🏆 Recorrido completado: ' + quiz.ok + ' / ' + quiz.queue.length + ' aciertos';
        procQuizOpts.innerHTML = '<button type="button" class="tool-btn primary" id="retryProcQuiz">Repetir recorrido</button>';
        procQuizFb.textContent = 'Probá otro proceso arriba o activá 🧠 Memoria para repasar tapando los plazos.';
        document.getElementById('retryProcQuiz').addEventListener('click', startQuiz);
        return;
      }
      const item = quiz.queue[quiz.pos];
      quiz.activeKey = item.key;
      paintSVG();
      procQuizPrompt.textContent = '⏱️ Pregunta ' + (quiz.pos + 1) + ' de ' + quiz.queue.length + ': ' + item.q;
      procQuizFb.textContent = item.type === 'node'
        ? 'Elegí la respuesta que corresponde a la estación resaltada con «? ? ?»'
        : 'Elegí el dato que corresponde a la flecha marcada con «? ? ?»';
      procQuizOpts.innerHTML = item.opts.map(opt =>
        '<button type="button" class="quiz-chip" data-opt="' + esc(opt) + '">' + esc(opt) + '</button>'
      ).join('');

      let answered = false;
      procQuizOpts.querySelectorAll('.quiz-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const picked = btn.dataset.opt;
          const isOk = picked === item.ans;
          quiz.done[item.key] = isOk ? 'ok' : 'err';
          if (isOk) quiz.ok++;
          if (procQuizScore) procQuizScore.textContent = '✓ ' + quiz.ok + ' / ' + quiz.queue.length;
          procQuizBar.classList.add(isOk ? 'state-ok' : 'state-err');
          procQuizFb.textContent = (isOk ? '✅ ¡Exacto! ' : '❌ Era «' + item.ans + '». ') + item.exp;

          procQuizOpts.querySelectorAll('.quiz-chip').forEach(c => {
            c.disabled = true;
            if (c.dataset.opt === item.ans) c.classList.add('chip-ok');
            else if (c === btn && !isOk) c.classList.add('chip-err');
          });
          const nextBtn = document.createElement('button');
          nextBtn.type = 'button';
          nextBtn.className = 'tool-btn primary';
          nextBtn.textContent = quiz.pos + 1 < quiz.queue.length ? 'Siguiente →' : 'Ver resultado';
          nextBtn.addEventListener('click', () => {
            quiz.pos++;
            loadQuizStep();
          });
          procQuizOpts.appendChild(nextBtn);
          quiz.activeKey = null;
          paintSVG();
        });
      });
    }

    function startQuiz(opts) {
      selectedNodeId = null;
      closeSubflow({ sync: false });
      setInsOpen(false, { sync: false });
      renderInspector(null);
      if (procToggleIns) procToggleIns.disabled = true;
      if (document.body.classList.contains('memory-mode')) {
        const memBtn = document.getElementById('memoryToggle');
        if (memBtn) memBtn.click();
      }
      const P = PROCESSES[currentProc];
      const queue = [];
      (P.arrows || []).forEach((a, i) => {
        if (a.quizQ) queue.push({ type: 'arrow', key: 'a:' + i, q: a.quizQ, opts: a.quizOpts, ans: a.quizAns, exp: a.quizExp });
      });
      (P.quizCards || []).forEach(c => {
        queue.push({ type: 'node', key: 'n:' + c.nodeId, q: c.q, opts: c.opts, ans: c.ans, exp: c.exp });
      });
      if (!queue.length) return;
      quiz = { active: true, queue: queue, pos: 0, activeKey: queue[0].key, done: {}, ok: 0 };
      document.body.classList.add('proc-quiz-on');
      procQuizBar.classList.remove('hide');
      procQuizBtn.classList.add('challenge-active');
      loadQuizStep();
      if (!opts || opts.sync !== false) syncProcUrl({ push: Boolean(opts && opts.push) });
    }

    procQuizBtn.addEventListener('click', () => {
      if (quiz.active) stopQuiz();
      else startQuiz({ push: true });
    });
    procQuizExit.addEventListener('click', () => stopQuiz());

    selectProcess('civil', { sync: false });

    if (window.EstructuraRoute) {
      window.EstructuraRoute.register('processes', {
        getState() {
          const sfVisible = procSubflowDrawer && !procSubflowDrawer.classList.contains('hide');
          const segs = (selectedNodeId && (insOpen || sfVisible))
            ? ['procesos', currentProc, selectedNodeId]
            : ['procesos', currentProc];
          return {
            segments: segs,
            params: quiz.active ? { quiz: '1' } : {}
          };
        },
        applyState(parsed) {
          const segs = parsed.segments || [];
          const p = parsed.params || new URLSearchParams();
          const procKey = segs[1] || p.get('proc') || 'civil';
          const nodeSlug = segs[2] || p.get('paso') || p.get('nodo') || '';
          const wantQuiz = p.get('quiz') === '1';
          stopQuiz(true, { sync: false });
          selectProcess(PROCESSES[procKey] ? procKey : 'civil', { sync: false });
          if (wantQuiz) {
            startQuiz({ sync: false });
          } else if (nodeSlug) {
            selectNodeById(nodeSlug, false, { sync: false });
          } else {
            setInsOpen(false, { sync: false });
          }
        }
      });
    }
  }

  window.addEventListener('DOMContentLoaded', initProcessesTab);
})();
