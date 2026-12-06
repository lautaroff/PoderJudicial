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
      vbH: 472,
      lanes: [
        { y: 54, h: 176, title: 'CARRIL A · PROCESO DE CONOCIMIENTO (Civil > 20 JUS · Paz ≤ 20 JUS · Doble Instancia)', color: '#285dab' },
        { y: 244, h: 162, title: 'CARRIL B · PEQUEÑAS CAUSAS (Justicia de Paz · Consumo ≤ 3 JUS y vecinales · Gratuito)', color: '#0b7274' }
      ],
      nodes: [
        // Carril A (completo y explícito según M2 págs. 8-10 y 34)
        { id: 'c-dem', kind: 'start', x: 26, y: 106, w: 154, h: 88, title: 'Demanda MEV', sub: 'Notifica domicilio\nreal / legal / especial', fuero: 'civil',
          info: ['Inicio digital (art. 55 CPCCyT)', 'Se presenta en Mesa de Entradas Virtual (MEV) con ficha (Auto Adm. 31/07/97) y se sortea juzgado. El traslado de demanda se notifica en el domicilio real, legal, especial o social (art. 68 inc. 1).', 'Resoluciones del juez (art. 86): Decretos 2 días · Autos 10 días · Sentencias 30 días.'] },
        { id: 'c-con', kind: 'step', x: 274, y: 104, w: 158, h: 92, head: 'DEFENSA', title: 'Contestación', sub: 'Responde demanda\ny ofrece toda prueba', fuero: 'civil',
          info: ['Contestación de demanda', 'El demandado dispone de 20 días para contestar y ofrecer toda su prueba. A diferencia de Laboral (8 días hábiles), aquí rige el plazo amplio de 20 días.'] },
        { id: 'c-ini', kind: 'step', x: 526, y: 100, w: 200, h: 100, head: 'INDELEGABLE (ART. 172)', title: 'Audiencia Inicial', sub: 'Concilia y admite prueba\nFija fecha Audiencia Final\n(notifica real y electrónico)', fuero: 'civil',
          info: ['Audiencia Inicial (art. 172 · M2 págs. 8 y 34)', 'Se fija a los 20 días de contestar la demanda (notificación por cédula al domicilio real, dirección electrónica y domicilio procesal electrónico). El juez la dirige en forma indelegable: intenta conciliación, sanea el proceso, admite prueba y fija de común acuerdo con las partes la fecha de la Audiencia Final.'] },
        { id: 'c-fin', kind: 'step', x: 894, y: 100, w: 204, h: 100, head: 'PRUEBA ORAL · VIDEO', title: 'Audiencia Final', sub: 'Concilia · Testigos y peritos\nAlegatos orales: 20 min c/u\nLlama autos para Sentencia', fuero: 'civil',
          info: ['Audiencia Final y regla de los 10 días (M2 págs. 9 y 34)', 'Si en la Audiencia Inicial NO se fijó la fecha de común acuerdo (art. 173 inc. h), luego debe fijarse en un plazo mínimo de 10 días (excepción a la regla general de 5 días para audiencias). Es oral, pública, continua y videograbada: se intenta conciliar, se produce la prueba oral, se alega (hasta 20 min por parte) y se llaman autos para sentencia.'] },
        { id: 'c-sen', kind: 'final', x: 1188, y: 100, w: 186, h: 100, head: 'DOBLE INSTANCIA', title: 'Sentencia → Cámara', sub: 'Desde llamamiento firme\nCámara Civil → SCJM', fuero: 'civil',
          info: ['Sentencia y Doble Instancia (art. 86)', 'El juez dicta sentencia en 30 días desde que queda firme el decreto de llamamiento de autos. Es apelable ante la Cámara de Apelaciones Civil (2ª instancia) y luego recurrible extraordinariamente ante la SCJM.'] },

        // Carril B: Pequeñas causas
        { id: 'p-rec', kind: 'start', x: 30, y: 298, w: 168, h: 80, title: 'Reclamo ≤ 3 JUS', sub: 'Consumo individual\no conflicto vecinal', fuero: 'concursal',
          info: ['Pequeñas Causas (art. 218 CPCCyT)', 'Tramita ante Justicia de Paz. Es gratuito y abarca conflictos individuales de consumo hasta 3 JUS y conflictos vecinales.'] },
        { id: 'p-aud', kind: 'step', x: 316, y: 296, w: 226, h: 84, head: 'AUDIENCIA ÚNICA', title: 'Contestación y Prueba', sub: 'Todo en forma oral\nen un solo acto', fuero: 'concursal',
          info: ['Audiencia única concentrada', 'Se fija entre 15 y 30 días desde el reclamo. En esa misma audiencia se contesta, se intenta conciliar y se produce toda la prueba oral.'] },
        { id: 'p-sen', kind: 'final', x: 646, y: 294, w: 218, h: 88, head: 'EN EL ACTO', title: 'Sentencia Inmediata', sub: 'Dictada en la\nmisma audiencia', fuero: 'concursal',
          info: ['Sentencia en la misma audiencia', 'El juez de Paz dicta sentencia inmediatamente al cerrar la audiencia única (sin esperar los 30 días del proceso ordinario).'] }
      ],
      arrows: [
        { from: [180, 150], to: [272, 150], pill: '20 días', fam: 'medio', quizQ: '¿Plazo para contestar demanda en proceso civil de conocimiento?', quizOpts: ['8 días', '15 días', '20 días', '30 días'], quizAns: '20 días', quizExp: 'Familia del 20: contestar una demanda civil completa lleva 20 días.' },
        { from: [432, 150], to: [524, 150], pill: '20 días', fam: 'medio', quizQ: '¿A cuántos días de contestar la demanda se fija la Audiencia Inicial civil?', quizOpts: ['5 días', '10 días', '20 días', '30 días'], quizAns: '20 días', quizExp: 'Audiencia Inicial a los 20 días de contestar (M2 pág. 34).' },
        { from: [726, 150], to: [892, 150], pill: 'Si no fijó: ≥ 10 días', fam: 'medio', quizQ: 'Si en la Audiencia Inicial NO se fijó fecha de Audiencia Final (art. 173 inc. h), ¿en qué plazo mínimo debe fijarse?', quizOpts: ['Mínimo 3 días', 'Mínimo 5 días', 'Mínimo 10 días', 'Mínimo 20 días'], quizAns: 'Mínimo 10 días', quizExp: 'Regla general de audiencias: 5 días antes. Excepción de Audiencia Final sin fecha previa en la Inicial: plazo mínimo de 10 días (M2 pág. 9).' },
        { from: [1098, 150], to: [1186, 150], pill: '30 días', fam: 'largo', quizQ: '¿Plazo del juez civil para dictar Sentencia de conocimiento (art. 86)?', quizOpts: ['10 días', '15 días', '20 días', '30 días'], quizAns: '30 días', quizExp: 'Escalera del art. 86 CPCCyT: Decretos 2 días · Autos 10 días · Sentencias 30 días desde el llamamiento firme.' },
        { from: [198, 338], to: [314, 338], pill: '15 a 30 días', fam: 'largo', quizQ: '¿En qué rango de días se fija la audiencia única de Pequeñas Causas?', quizOpts: ['3 a 5 días', '5 a 10 días', '10 a 20 días', '15 a 30 días'], quizAns: '15 a 30 días', quizExp: 'No confundir el monto (≤ 3 JUS) con el plazo de la audiencia (15 a 30 días).' },
        { from: [542, 338], to: [644, 338], pill: 'En el acto', fam: 'paso' }
      ],
      flags: [
        { x: 892, y: 292, w: 478, h: 92, kind: 'gold', title: '⚡ Reglas clave de Civil y Paz (M2 págs. 6–10)', text: 'Decretos: 2 días · Autos: 10 días · Pliego por exhorto: 2 días\nTestigos: mayores de 13 años · Regla general audiencias: 5 días antes\nParalización al archivo: 6 meses · Horas hábiles: 7:00 a 21:00 hs' }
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
      vbH: 576,
      lanes: [
        { y: 54, h: 204, title: 'CARRIL A · MONITORIO COMÚN (Cheque, pagaré común, alquileres, prenda, expensas, tarjeta)', color: '#285dab' },
        { y: 270, h: 204, title: 'CARRIL B · MONITORIO DE DESALOJO (arts. 237–238 · Contrato escrito de locación o comodato)', color: '#a63749' }
      ],
      nodes: [
        // Carril A
        { id: 'm-dem', kind: 'start', x: 30, y: 122, w: 146, h: 72, title: 'Demanda', sub: 'Con título base', fuero: 'civil',
          info: ['Monitorio Común (M2 págs. 30 y 32–33)', 'Procede con cheque, pagaré común, deuda de alquileres, prenda (art. 242), hipoteca, expensas (art. 243) y tarjeta de crédito (art. 244). El juez examina el título y dicta sentencia monitoria sin oír antes al demandado.'] },
        { id: 'm-sm', kind: 'step', x: 266, y: 118, w: 176, h: 80, head: 'JUEZ REVISA TÍTULO', title: 'Sentencia Monitoria', sub: 'Se notifica al\ndemandado', fuero: 'civil',
          info: ['Sentencia Monitoria inicial', 'El juez tiene 5 días desde la demanda para dictar sentencia monitoria. Luego se notifica al demandado para que decida si opone defensas.'] },
        { id: 'm-bif', kind: 'diamond', x: 536, y: 122, w: 92, h: 72, title: '¿Se opone?', fuero: 'civil',
          info: ['Bifurcación tras notificación', 'Si el demandado NO se opone en 5 días, el juez confirma la sentencia y se ejecuta. Si SÍ opone defensas (art. 235), se corre traslado al actor por 5 días.'] },
        { id: 'm-tras', kind: 'step', x: 740, y: 86, w: 196, h: 76, head: 'SÍ OPONE DEFENSA', title: 'Traslado al Actor', sub: 'Contesta + Prueba', fuero: 'civil',
          info: ['Traslado de la oposición', 'El actor tiene 5 días para contestar las defensas del demandado. Si se ofreció prueba, se fija audiencia para sustanciarla.'] },
        { id: 'm-firme', kind: 'step', x: 740, y: 176, w: 196, h: 66, head: 'NO SE OPONE', title: 'Queda Firme', sub: 'Pasa a ejecución', fuero: 'concursal',
          info: ['Confirmación automática', 'Vencidos los 5 días sin oposición, la sentencia monitoria dictada queda firme.'] },
        { id: 'm-fin', kind: 'final', x: 1040, y: 84, w: 326, h: 80, head: 'RESOLUCIÓN DEFINITIVA', title: 'Sentencia Definitiva', sub: 'En 10 días (NO 30) → Cámara Civil', fuero: 'civil',
          info: ['Sentencia monitoria definitiva', 'El juez tiene 10 días para resolver las defensas y dictar sentencia definitiva (apelable ante Cámara Civil).'] },

        // Carril B: Desalojo (estructura espejo completa, sin saltar traslado!)
        { id: 'd-dem', kind: 'start', x: 30, y: 338, w: 146, h: 72, title: 'Demanda', sub: 'Contrato escrito', fuero: 'penal',
          info: ['Monitorio de Desalojo (arts. 237–238)', 'Procede por vencimiento de contrato o falta de pago, acompañando contrato escrito de locación o comodato.'] },
        { id: 'd-sm', kind: 'step', x: 266, y: 334, w: 176, h: 80, head: 'EXAMEN DE TÍTULO', title: 'Sentencia Monitoria', sub: 'Oficial constata\nocupantes / menores', fuero: 'penal',
          info: ['Sentencia monitoria de desalojo (M2 págs. 31–32)', 'Se dicta en 5 días y otorga al demandado un plazo más amplio (15 días) para defenderse. El Oficial de Justicia constata ocupantes; si hay menores, se da intervención a ETI (Equipos Técnicos Interdisciplinarios) / Municipalidad / Asesoría NNA.'] },
        { id: 'd-bif', kind: 'diamond', x: 536, y: 338, w: 92, h: 72, title: '¿Se opone?', fuero: 'penal',
          info: ['¡Única excepción de 15 días!', 'En desalojo el demandado tiene 15 días (el triple que el común) por tratarse de vivienda. Si no opone, queda firme; si opone, sigue igual que el monitorio común.'] },
        { id: 'd-tras', kind: 'step', x: 740, y: 302, w: 196, h: 76, head: 'SÍ OPONE DEFENSA', title: 'Traslado al Actor', sub: 'Contesta + Prueba', fuero: 'penal',
          info: ['Traslado al actor (5 días)', 'Igual que en el monitorio común: el actor tiene 5 días para responder a la oposición y luego se sustanciará la prueba.'] },
        { id: 'd-firme', kind: 'step', x: 740, y: 392, w: 196, h: 66, head: 'NO SE OPONE', title: 'Queda Firme', sub: 'Restitución inmueble', fuero: 'concursal',
          info: ['Confirmación', 'Si no opone defensas en 15 días, queda firme la orden de desalojo.'] },
        { id: 'd-fin', kind: 'final', x: 1040, y: 300, w: 326, h: 80, head: 'RESOLUCIÓN DEFINITIVA', title: 'Sentencia Definitiva', sub: 'En 10 días → Restitución', fuero: 'penal',
          info: ['Sentencia definitiva de desalojo', 'El juez resuelve la oposición y dicta sentencia definitiva en 10 días.'] }
      ],
      arrows: [
        { from: [176, 158], to: [264, 158], pill: '5 días', fam: 'corto', quizQ: '¿En qué plazo dicta el juez la sentencia monitoria inicial?', quizOpts: ['2 días', '5 días', '10 días', '15 días'], quizAns: '5 días', quizExp: 'En todos los monitorios (común y desalojo), la sentencia monitoria inicial se dicta en 5 días.' },
        { from: [442, 158], to: [534, 158], pill: '5 días', fam: 'corto', quizQ: '¿Plazo del demandado para oponerse en un Monitorio Común?', quizOpts: ['3 días', '5 días', '10 días', '15 días'], quizAns: '5 días', quizExp: 'Monitorio Común = 5 días (solo Desalojo sube a 15 días).' },
        { from: [628, 146], to: [738, 124], pill: 'SÍ: 5 días', fam: 'corto', color: '#226a4a', quizQ: 'Si hay oposición en Monitorio, ¿qué plazo tiene el actor para contestar?', quizOpts: ['3 días', '5 días', '10 días', '15 días'], quizAns: '5 días', quizExp: 'Familia del 5: traslado al actor en monitorio = 5 días.' },
        { from: [628, 170], to: [738, 209], pill: 'NO', fam: 'paso', color: '#a63749' },
        { from: [936, 124], to: [1038, 124], pill: '10 días', fam: 'medio', quizQ: '¿Plazo del juez para dictar la Sentencia Definitiva en proceso monitorio?', quizOpts: ['5 días', '10 días', '20 días', '30 días'], quizAns: '10 días', quizExp: '¡Cuidado con el 30! 30 días es conocimiento civil; la sentencia definitiva monitoria es en 10 días.' },

        { from: [176, 374], to: [264, 374], pill: '5 días', fam: 'corto' },
        { from: [442, 374], to: [534, 374], pill: '15 días', fam: 'medio', color: '#a63749', quizQ: '¿Plazo del demandado para oponerse en el Monitorio de Desalojo?', quizOpts: ['5 días', '10 días', '15 días', '20 días'], quizAns: '15 días', quizExp: 'Desalojo es la gran excepción a los 5 días: otorga 15 días por tratarse de vivienda.' },
        { from: [628, 362], to: [738, 340], pill: 'SÍ: 5 días', fam: 'corto', color: '#226a4a' },
        { from: [628, 386], to: [738, 425], pill: 'NO', fam: 'paso', color: '#a63749' },
        { from: [936, 340], to: [1038, 340], pill: '10 días', fam: 'medio' }
      ],
      flags: [
        { x: 30, y: 488, w: 1340, h: 72, kind: 'gold', title: '⚡ Pagaré de Consumo (art. 245 CPCCyT + art. 36 Ley Defensa del Consumidor · M2 págs. 30–31)', text: 'Si debajo de un pagaré subyace una relación de consumo, el juez —de oficio o a pedido de parte— ordena acompañar toda la documentación extra firmada\n(por ejemplo, el contrato de mutuo) para controlar que se haya respetado el derecho de información del consumidor.' }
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
      vbH: 520,
      lanes: [
        { y: 54, h: 176, title: 'CARRIL A · JUICIO DE APREMIO (Cobro fiscal por Recaudador · Tope honorarios 20% solo al ejecutado)', color: '#285dab' },
        { y: 246, h: 176, title: 'CARRIL B · CAUTELAR PREVIA E INCIDENTES INDEPENDIENTES (4 reglas clave de Apremio)', color: '#9a6e14' }
      ],
      dividers: [
        { x: 540, y1: 274, y2: 410 },
        { x: 814, y1: 274, y2: 410 },
        { x: 1084, y1: 274, y2: 410 }
      ],
      nodes: [
        // Carril A (incluye Demanda + Sent. Monitoria y separa Prueba de Apelación)
        { id: 'a-bol', kind: 'filter', x: 30, y: 104, w: 186, h: 86, head: 'PASO PREVIO + DEMANDA', title: 'Boleta y Demanda', sub: 'Pago previo: mín. 5 días\nluego sentencia monitoria', fuero: 'laboral',
          info: ['Boleta de Deuda y Demanda (arts. 249–250)', 'La boleta da un plazo de pago administrativo mínimo de 5 días. Si no paga, el recaudador inicia el apremio y el juez dicta sentencia monitoria.'] },
        { id: 'a-op', kind: 'step', x: 308, y: 104, w: 186, h: 86, head: 'SOLO 10 EXCEPCIONES', title: 'Oposición Ejecutado', sub: 'Prohibido cuestionar\nel impuesto u origen', fuero: 'civil',
          info: ['Oposición de excepciones (art. 250 inc. V–VI)', 'El ejecutado tiene 5 días y SOLO puede oponer las 10 excepciones taxativas. Está PROHIBIDO cuestionar la inconstitucionalidad del tributo o el origen del crédito.'] },
        { id: 'a-tras', kind: 'step', x: 586, y: 104, w: 164, h: 86, head: 'DEFENSA FISCO', title: 'Traslado Actora', sub: 'Contesta defensas\ndel ejecutado', fuero: 'civil',
          info: ['Traslado a la parte actora', 'De las excepciones opuestas se corre traslado a la actora por 5 días.'] },
        { id: 'a-pru', kind: 'step', x: 842, y: 104, w: 184, h: 86, head: 'PRUEBA Y SENTENCIA', title: 'Prueba → Sentencia', sub: 'Producción total en\n30 días y resuelve', fuero: 'civil',
          info: ['Producción de prueba (art. 250 inc. VIII)', 'Admitida la prueba, debe producirse TOTALMENTE en el plazo máximo de 30 días, y luego el juez dicta sentencia sobre la oposición.'] },
        { id: 'a-ap', kind: 'final', x: 1126, y: 102, w: 244, h: 90, head: 'UNA DE LAS DOS «A»', title: 'Apelación → Cámara', sub: 'Cámara Civil\n(Recurso extraord. → SCJM)', fuero: 'civil',
          info: ['Apelación rápida (M2 pág. 52)', 'Las dos únicas cosas de 3 días en Apremio empiezan con «A»: Apelación de la sentencia (3 días) y traslado de Ampliación (3 días).'] },

        // Carril B: 4 bloques claramente separados con divisores verticales
        { id: 'a-cau', kind: 'step', x: 30, y: 294, w: 204, h: 92, head: '1. CAUTELAR PREVIA', title: 'Embargo antes juicio', sub: 'Sin art. 112 (basta certificado)\nJuez resuelve en 2 días', fuero: 'laboral',
          info: ['Cautelar Preventiva (art. 250 inc. II · pág. 45)', 'Puede pedirse antes del apremio sin cumplir el art. 112 CPCCyT (basta certificación de deuda). El juez resuelve en 2 días. Si no se inicia demanda en 6 meses (salvo recursos administrativos pendientes), caduca automáticamente.'] },
        { id: 'a-cad', kind: 'step', x: 334, y: 294, w: 186, h: 92, head: 'CADUCA AUTOMÁTICO', title: 'Si no inicia juicio', sub: 'Cae el embargo\npreventivo', fuero: 'penal',
          info: ['Caducidad automática a los 6 meses', 'Transcurridos 6 meses sin promover la demanda de apremio, la cautelar caduca de pleno derecho.'] },
        { id: 'a-ter', kind: 'step', x: 560, y: 294, w: 234, h: 92, head: '2. TERCERO PERJUDICADO', title: 'Levantamiento Embargo', sub: 'Vista a partes: 5 días\n(sin recurso → tercería)', fuero: 'concursal',
          info: ['Tercero perjudicado (art. 258 inc. V · pág. 51)', 'Cualquier tercero perjudicado por un embargo puede pedir su levantamiento; tramita con vista por 5 días a los demás interesados. Si se rechaza no hay recurso, pero puede iniciar tercería.'] },
        { id: 'a-amp', kind: 'step', x: 834, y: 294, w: 230, h: 92, head: '3. OTRA «A» = 3 DÍAS', title: 'Ampliación Ejecución', sub: 'Si vencen nuevos plazos\nTraslado: 3 días', fuero: 'civil',
          info: ['Ampliación (art. 251 · pág. 49)', 'Dictada la sentencia, si vencen nuevos períodos del impuesto puede ampliarse la ejecución con traslado al ejecutado por 3 días.'] },
        { id: 'a-eme', kind: 'step', x: 1104, y: 294, w: 266, h: 92, head: '4. AUXILIARES Y EMERGENCIA', title: '2-2-2 y Emergencia 1 año', sub: '2 Oficiales · 2 Receptores (2 años)\nEmergencia: inembargable, NO suspende', fuero: 'juvenil',
          info: ['Recaudadores y Emergencia Provincial (art. 258 inc. VI · pág. 51)', 'Cada recaudador puede proponer hasta 2 Oficiales Ad-Hoc y 2 Receptores Ad-Hoc (vigencia 2 años); honorarios tope 20% solo al ejecutado.\nEn emergencia provincial (terremotos, aluviones, siniestros), por hasta 1 año el damnificado puede pedir inembargabilidad / levantamiento de embargos, pero la ley aclara que NO suspende el proceso.'] }
      ],
      arrows: [
        { from: [216, 147], to: [306, 147], pill: '5 días', fam: 'corto', quizQ: '¿Plazo del ejecutado para oponer excepciones en Apremio?', quizOpts: ['3 días', '5 días', '10 días', '15 días'], quizAns: '5 días', quizExp: 'Familia del 5 en Apremio: oposición = 5 días (solo 10 excepciones taxativas).' },
        { from: [494, 147], to: [584, 147], pill: '5 días', fam: 'corto' },
        { from: [750, 147], to: [840, 147], pill: '30 días', fam: 'largo', quizQ: '¿Plazo total máximo para producir TODA la prueba admitida en Apremio?', quizOpts: ['10 días', '15 días', '20 días', '30 días'], quizAns: '30 días', quizExp: 'Familia del 30: toda la prueba admitida en Apremio debe producirse en 30 días.' },
        { from: [1026, 147], to: [1124, 147], pill: '3 días', fam: 'express', quizQ: '¿Plazo para apelar la sentencia en el proceso de Apremio?', quizOpts: ['2 días', '3 días', '5 días', '10 días'], quizAns: '3 días', quizExp: 'Las dos «A» de Apremio son de 3 días: Apelación (3 días) y Ampliación (3 días).' },
        { from: [234, 340], to: [332, 340], pill: '6 meses', fam: 'largo', quizQ: '¿En cuánto tiempo caduca la cautelar previa de Apremio si no se inicia demanda?', quizOpts: ['2 meses', '3 meses', '6 meses', '1 año'], quizAns: '6 meses', quizExp: 'El juez resuelve la cautelar previa en 2 días; si en 6 meses no se inicia demanda, caduca automáticamente.' }
      ],
      flags: [
        { x: 30, y: 438, w: 1340, h: 66, kind: 'red', title: '🚫 Dos trampas clásicas de Apremio (art. 250 inc. VI y art. 258 inc. VI)', text: '1) Prohibido cuestionar la inconstitucionalidad del tributo ni el origen del crédito ejecutado.\n2) La emergencia provincial (hasta 1 año) permite inembargabilidad o levantar embargos, pero NO suspende la tramitación del juicio.' }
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
      vbH: 486,
      lanes: [
        { y: 54, h: 196, title: 'TRONCO CRONOLÓGICO DEL CONCURSO PREVENTIVO (El deudor conserva la administración; el síndico vigila)', color: '#0b7274' },
        { y: 266, h: 122, title: 'VÍAS DE IMPUGNACIÓN POSTERIORES A LA SENTENCIA VERIFICATORIA (Ramas eventuales)', color: '#285dab' }
      ],
      nodes: [
        { id: 'cp-1', kind: 'start', x: 30, y: 112, w: 184, h: 86, title: 'Apertura (art. 14)', sub: 'Prórroga requisitos: 10 días\nApertura 5 · Edictos 5 días', fuero: 'concursal',
          info: ['Inicio Concurso Preventivo (M2 pág. 111)', 'Si faltan requisitos formales, el juez puede dar prórroga de 10 días. Resolución de apertura (art. 14): 5 días. Publicación de edictos: 5 días (presentación de libros: 2 días).'] },
        { id: 'cp-2', kind: 'step', x: 312, y: 110, w: 196, h: 90, head: 'CRÉDITOS', title: 'Verificación de Créditos', sub: 'Observaciones: 10 días + 48 hs\nInforme Individual: 20 días', fuero: 'concursal',
          info: ['Etapa Verificatoria (M2 pág. 111)', 'Verificación tempestiva ante el síndico (15 a 20 días) → Observaciones (10 días + 48 hs del síndico) → Informe Individual del síndico (20 días).'] },
        { id: 'cp-3', kind: 'step', x: 604, y: 110, w: 204, h: 90, head: 'RESOLUCIÓN E INFORMES', title: 'Sentencia Verificatoria', sub: 'Categorización: 10 días\nInforme General 10 · Obs. 10', fuero: 'concursal',
          info: ['Sentencia Verificatoria e Informe General', 'El juez dicta sentencia verificatoria en 10 días. Luego: Categorización (10 días) → Informe General del síndico (10 días) → Observaciones (10 días) y Resolución de categorización (10 días).'] },
        { id: 'cp-4', kind: 'step', x: 902, y: 110, w: 188, h: 90, head: 'NEGOCIAR ACUERDO', title: 'Exclusividad', sub: 'Propuesta: 20 días antes\nAudiencia Informativa: 5 días', fuero: 'concursal',
          info: ['Período de Exclusividad (90 a 120 días)', 'El deudor negocia las mayorías con los acreedores durante 90 a 120 días. Debe hacer pública su propuesta 20 días antes y se celebra audiencia informativa 5 días antes del vencimiento.'] },
        { id: 'cp-5', kind: 'final', x: 1192, y: 108, w: 178, h: 94, head: 'CIERRE ACUERDO', title: 'Homologación', sub: 'Existencia 5 · Impugna 5 días\nHomologa 10 · Edicto 1 día', fuero: 'concursal',
          info: ['Homologación o Quiebra Indirecta', 'Resolución de existencia de acuerdo (5 d.) → Impugnaciones (5 d.) → Homologación (10 d.) → Edicto (1 d.). Si fracasa el acuerdo: Salvataje o Quiebra indirecta.'] },

        // Ramas eventuales debajo de Sentencia Verificatoria (sin spoiler numérico: el plazo está en la flecha!)
        { id: 'cp-rev', kind: 'step', x: 468, y: 300, w: 236, h: 74, head: 'IMPUGNACIÓN (ART. 37)', title: 'Recurso de Revisión', sub: 'Desde sentencia verificatoria', fuero: 'civil',
          info: ['Recurso de Revisión (art. 37 LCQ)', 'Si un acreedor o el deudor discrepa con lo resuelto en la sentencia verificatoria, tiene 20 días para pedir revisión.'] },
        { id: 'cp-dol', kind: 'step', x: 750, y: 300, w: 244, h: 74, head: 'FRAUDE (ART. 38)', title: 'Acción por Dolo', sub: 'Si hubo fraude en el crédito', fuero: 'penal',
          info: ['Acción por Dolo (art. 38 LCQ)', 'Si hubo fraude o dolo en la verificación de un crédito, el plazo para atacar la sentencia verificatoria es de 90 días.'] }
      ],
      arrows: [
        { from: [214, 155], to: [310, 155], pill: '15–20 días', fam: 'medio', quizQ: '¿Plazo de verificación tempestiva de créditos en Concurso Preventivo?', quizOpts: ['5–10 días', '10–15 días', '15–20 días', '20–30 días'], quizAns: '15–20 días', quizExp: 'Verificación tempestiva en Concurso Preventivo = 15 a 20 días (en Quiebra = 20 días).' },
        { from: [508, 155], to: [602, 155], pill: '10 días', fam: 'medio', quizQ: 'Tras el Informe Individual (20 d.), ¿en cuánto dicta el juez la Sentencia Verificatoria?', quizOpts: ['5 días', '10 días', '15 días', '20 días'], quizAns: '10 días', quizExp: 'Familia del 10: Sentencia verificatoria = 10 días.' },
        { from: [808, 155], to: [900, 155], pill: '90–120 días', fam: 'largo', quizQ: '¿Cuánto dura el Período de Exclusividad en el Concurso Preventivo?', quizOpts: ['30–60 días', '60–90 días', '90–120 días', '20–40 días'], quizAns: '90–120 días', quizExp: 'Negociar con todos los acreedores dura de 3 a 4 meses: 90 a 120 días.' },
        { from: [1090, 155], to: [1190, 155], pill: '10 días', fam: 'medio' },
        { from: [666, 200], to: [586, 298], pill: '20 días', fam: 'medio', quizQ: '¿Plazo del recurso de Revisión (art. 37) contra la sentencia verificatoria?', quizOpts: ['5 días', '10 días', '20 días', '90 días'], quizAns: '20 días', quizExp: 'Revisión = 20 días (familia del 20); Dolo = 90 días.' },
        { from: [744, 200], to: [846, 298], pill: '90 días', fam: 'largo', quizQ: '¿Plazo de la acción por Dolo (art. 38) en Concurso Preventivo?', quizOpts: ['20 días', '30 días', '60 días', '90 días'], quizAns: '90 días', quizExp: 'Descubrir un fraude lleva tiempo: acción por Dolo = 90 días.' }
      ],
      flags: [
        { x: 30, y: 404, w: 1340, h: 66, kind: 'gold', title: '📍 Organización de Juzgados Concursales en Mendoza (M2 pág. 62)', text: '• 1ª Circunscripción (Gran Mendoza) y 4ª Circ. (Valle de Uco): 1°, 2° y 3° Juzgados de Procesos Concursales.\n• 2ª Circ. (Sur): Tribunal de Gestión Asociada Civil N° 1 (San Rafael) y 3° Civil (General Alvear)  ·  3ª Circ. (Este): 4° Juzgado Civil.' }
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
      vbH: 572,
      lanes: [
        { y: 54, h: 196, title: 'CARRIL A · QUIEBRA (Síndico DESPLAZA · Defensas deudor: Reposición 5 · Incompetencia 5 · Conversión 10 días)', color: '#a63749' },
        { y: 264, h: 218, title: 'CARRIL B · CONCURSO DEL CONSUMIDOR (CPCCyT arts. 359–372 · SIN etapa verificatoria)', color: '#285dab' }
      ],
      nodes: [
        // Carril A: Quiebra
        { id: 'q-sen', kind: 'start', x: 30, y: 108, w: 214, h: 94, title: 'Sentencia (art. 88)', sub: 'Edictos en 24 hs por 5 días\nDefensas deudor: 5 / 5 / 10 días', fuero: 'penal',
          info: ['Sentencia de Quiebra y Trío del Deudor (M2 pág. 112)', 'Produce desapoderamiento (art. 110 LCQ). Edictos dentro de las 24 hs por 5 días.\nEl deudor tiene 3 defensas eventuales (5 – 5 – 10): Reposición (5 días), Incompetencia (5 días) y Conversión en concurso preventivo (10 días).'] },
        { id: 'q-ver', kind: 'step', x: 344, y: 110, w: 214, h: 90, head: 'VERIFICACIÓN E INFORMES', title: 'Informes del Síndico', sub: 'Indiv. 20 · Resol. 10 · General 20\nCesación de Pagos: 30 días', fuero: 'penal',
          info: ['Verificación e Informes en Quiebra (pág. 112)', 'Verificación (20 d.) → Observaciones (10 d.) → Informe Individual (20 d.) → Resolución (10 d.) → Comité (10 d.) → Informe General (20 d.).\nObservaciones al Informe General: 10 días; observaciones a la Fecha de Cesación de Pagos (CDF, art. 117): 30 días.'] },
        { id: 'q-liq', kind: 'step', x: 656, y: 110, w: 198, h: 90, head: 'VENTA Y DISTRIBUCIÓN', title: 'Liquidación y Reparto', sub: 'Sin plazo de 4 meses impreso\nInforme Final en 10 días', fuero: 'penal',
          info: ['Liquidación de bienes e Informe Final', '⚠️ En el gráfico oficial M2 pág. 112 NO figura impreso ningún plazo de 4 meses para liquidar. A los 10 días de la última enajenación: Informe Final y proyecto de distribución → Honorarios → Edictos 2 días.'] },
        { id: 'q-cla', kind: 'step', x: 974, y: 110, w: 132, h: 90, head: 'PAUSA', title: 'Clausura', sub: 'Queda en espera\nsi surgen bienes', fuero: 'penal',
          info: ['Clausura del procedimiento', 'Ya se liquidó y repartió lo que había (o falta activo). El procedimiento se clausura provisoriamente; si aparecen bienes nuevos dentro de 2 años, se reabre.'] },
        { id: 'q-con', kind: 'final', x: 1198, y: 108, w: 172, h: 94, head: 'CIERRE DEFINITIVO', title: 'Conclusión', sub: 'O antes: avenimiento,\npago total o cartas', fuero: 'penal',
          info: ['Conclusión definitiva de la quiebra', 'Pasados 2 años desde la Clausura sin reapertura, concluye definitivamente. También concluye antes por avenimiento, pago total, cartas de pago o ausencia de acreedores.'] },

        // Carril B: Consumidor
        { id: 'cs-1', kind: 'start', x: 30, y: 344, w: 196, h: 86, title: 'Apertura (5 días)', sub: 'Suspende descuentos\ny acciones · Edictos 5 días', fuero: 'civil',
          info: ['Apertura Concurso del Consumidor (M2 pág. 113)', 'Petición → Apertura en 5 días (suspende descuentos sobre sueldo y acciones judiciales) → Edictos en 5 días (incumplimiento = conclusión art. 372). ¡NO existe etapa verificatoria!'] },
        { id: 'cs-2', kind: 'step', x: 326, y: 342, w: 184, h: 90, head: 'SIN VERIFICACIÓN', title: 'Conformidades', sub: 'Busca mayorías\ndel art. 45 LCQ', fuero: 'civil',
          info: ['Conformidades en 25 días', 'Es el único plazo de 25 días de todo el Módulo 2. El consumidor junta conformidades de sus acreedores durante 25 días.'] },
        { id: 'cs-bif', kind: 'diamond', x: 598, y: 350, w: 94, h: 74, title: '¿Mayoría?', fuero: 'civil',
          info: ['Bifurcación del gráfico pág. 113', 'Si SÍ reúne mayorías (art. 45) → Homologación (art. 364), donde un acreedor puede plantear Oposición (art. 366: 4 bloques de 10 días).\nSi NO reúne mayorías → Conciliación (art. 370), Homologación parcial (art. 365) o Conclusión (art. 372).'] },
        { id: 'cs-hom', kind: 'final', x: 786, y: 298, w: 222, h: 80, head: 'SÍ HAY MAYORÍAS', title: 'Homologación (364)', sub: 'Acuerdo homologado\njudicialmente', fuero: 'concursal',
          info: ['Homologación (art. 364 CPCCyT)', 'Con las mayorías reunidas, el juez homologa el acuerdo del consumidor.'] },
        { id: 'cs-opo', kind: 'step', x: 1106, y: 298, w: 264, h: 80, head: 'OPOSICIÓN (ART. 366)', title: 'Trámite de Oposición', sub: 'Oposición → Vista →\nPrueba → Resolución', fuero: 'civil',
          info: ['Trámite de Oposición (art. 366)', 'Si hay oposición al acuerdo/homologación, son 4 tramos iguales de 10 días cada uno: Oposición (10 d.) → Vista al deudor (10 d.) → Prueba (10 d.) → Resolución judicial (10 d.).'] },
        { id: 'cs-no', kind: 'step', x: 786, y: 392, w: 320, h: 74, head: 'NO HAY MAYORÍAS', title: 'Conciliación / Parcial / Conclusión', sub: 'Arts. 370 · 365 · 372 CPCCyT', fuero: 'laboral',
          info: ['Salida sin mayorías', 'El juez puede citar a audiencia conciliatoria (art. 370), disponer homologación parcial (art. 365) o concluir el concurso (art. 372).'] }
      ],
      arrows: [
        { from: [244, 155], to: [342, 155], pill: '20 días', fam: 'medio', quizQ: 'En Quiebra, ¿cuál es el plazo para la verificación tempestiva de créditos ante el síndico?', quizOpts: ['5 días', '10 días', '15 días', '20 días'], quizAns: '20 días', quizExp: 'En Quiebra la verificación es de 20 días (en Concurso Preventivo es de 15 a 20 días). Recordá también el trío del deudor: Reposición 5 d., Incompetencia 5 d., Conversión 10 d.' },
        { from: [558, 155], to: [654, 155], pill: 'Liquidación', fam: 'paso' },
        { from: [854, 155], to: [972, 155], pill: 'Edictos 2 días', fam: 'express' },
        { from: [1106, 155], to: [1196, 155], pill: '2 años', fam: 'largo', quizQ: 'En Quiebra, ¿cuánto tiempo pasa desde la Clausura hasta la Conclusión?', quizOpts: ['6 meses', '1 año', '2 años', '5 años'], quizAns: '2 años', quizExp: 'Clausura (pausa) + 2 años sin nuevos bienes → Conclusión definitiva.' },

        { from: [226, 387], to: [324, 387], pill: '25 días', fam: 'largo', quizQ: '¿Plazo para juntar conformidades en el Concurso del Consumidor?', quizOpts: ['10 días', '15 días', '20 días', '25 días'], quizAns: '25 días', quizExp: 'Es el único plazo de 25 días de todo el Módulo 2 (apertura 5 + edictos 5 + conformidades 25).' },
        { from: [510, 387], to: [596, 387], pill: 'Mayorías', fam: 'paso' },
        { from: [692, 374], to: [784, 338], pill: 'SÍ', fam: 'paso', color: '#226a4a' },
        { from: [692, 400], to: [784, 428], pill: 'NO', fam: 'paso', color: '#a63749' },
        { from: [1008, 338], to: [1104, 338], pill: '4 × 10 días', fam: 'medio', quizQ: 'En Concurso del Consumidor, ¿cómo son los 4 bloques de la Oposición (art. 366)?', quizOpts: ['4 × 5 días', '4 × 10 días', '4 × 15 días', '4 × 20 días'], quizAns: '4 × 10 días', quizExp: 'Oposición 10 d. → Vista 10 d. → Prueba 10 d. → Resolución 10 d.' }
      ],
      flags: [
        { x: 30, y: 496, w: 1340, h: 60, kind: 'red', title: '⚠️ Aclaraciones clave de los gráficos oficiales (M2 págs. 112–113)', text: '1) En Quiebra, los 30 días de observaciones son a la Fecha de Cesación de Pagos (CDF), NO del Comité.  2) En el gráfico de Quiebra NO está impreso un plazo de 4 meses para liquidar.' }
      ],
      trap: 'Quiebra: el trío 5/5/10 es una defensa eventual del deudor; los 2 años corren DESDE la Clausura hasta la Conclusión. Consumidor: la Oposición (4×10 días) se vincula a la Homologación (cuando SÍ hay mayorías).',
      pdfPage: 112
    },

    laboral: {
      group: 'main',
      dot: '#936c17',
      label: '6. Laboral',
      title: 'Fuero Laboral — Proceso Ordinario y los 4 Caminos Previos',
      badge: 'CPL + Leyes 8990, 9017 y 26.844 · M2 págs. 74–84',
      vbH: 492,
      lanes: [
        { y: 54, h: 180, title: 'CARRIL A · JUICIO LABORAL COMÚN (Despido / Accidente · 12 Cámaras en INSTANCIA ÚNICA)', color: '#936c17' },
        { y: 250, h: 152, title: 'CARRIL B · LAS 2 EXCEPCIONES (Servicio Doméstico y Empleo Público Provincial)', color: '#1c354a' }
      ],
      dividers: [
        { x: 774, y1: 280, y2: 392 }
      ],
      nodes: [
        // Carril A (gaps amplios para texto completo sin abreviar)
        { id: 'l-prev', kind: 'filter', x: 26, y: 104, w: 174, h: 86, head: 'FILTRO ADMINISTRATIVO', title: 'OCL o Comisión Médica', sub: 'N°4 Mendoza · N°27 S. Rafael\n(No son jueces)', fuero: 'laboral',
          info: ['Filtros administrativos previos', 'Despido común → OCL obligatoria (Ley 8990). Accidente/Enfermedad → Comisión Médica SRT (Ley 9017: CM N°4 Capital y CM N°27 San Rafael; delegaciones administrativas en San Martín y Tunuyán).'] },
        { id: 'l-dem', kind: 'start', x: 296, y: 108, w: 156, h: 78, title: 'Demanda MECLA', sub: 'Poder apud acta\ngratuito (1 juicio)', fuero: 'laboral',
          info: ['Ingreso por MECLA (M2 pág. 74)', 'Sortea una de las 12 Cámaras Laborales (7/2/2/1). Ante el secretario de MECLA el trabajador firma gratis el poder apud acta para ese único juicio.'] },
        { id: 'l-con', kind: 'step', x: 568, y: 104, w: 164, h: 86, head: 'DEFENSA', title: 'Contestación', sub: 'Empleador o ART\nLuego traslado actor', fuero: 'laboral',
          info: ['Contestación (8 días hábiles) + Traslado (3 días)', 'El empleador o ART contesta en 8 días hábiles; luego se corre traslado al actor por 3 días.'] },
        { id: 'l-aud', kind: 'step', x: 844, y: 104, w: 198, h: 86, head: 'PRUEBA + VISTA', title: 'Inicial → Prueba → Vista', sub: 'Prueba escrita + Vista oral\nImpulso compartido (art. 19)', fuero: 'laboral',
          info: ['Audiencia Inicial, Prueba escrita y Vista de Causa', '4 períodos: introductorio, probatorio, discusorio y decisorio. En accidentes puede anticiparse pericia médica. 4 resoluciones: Constancias, Decretos, Autos y Sentencia.'] },
        { id: 'l-sen', kind: 'final', x: 1134, y: 102, w: 238, h: 90, head: 'INSTANCIA ÚNICA', title: 'Sentencia → SCJM', sub: 'Colegiada o unipersonal\nTrabajador exento Tasa de Justicia', fuero: 'laboral', gold: true,
          info: ['Instancia Única y Gratuidad (M2 págs. 74–75)', 'Aunque falle 1 solo juez en sala unipersonal, sigue siendo instancia única: solo se recurre ante la SCJM. La gratuidad inicial rige para AMBAS partes (igualdad ante la ley); en costas, el trabajador paga todo EXCEPTO Tasa de Justicia.'] },

        // Carril B: Excepciones separadas por divisor vertical
        { id: 'l-dom1', kind: 'filter', x: 26, y: 298, w: 162, h: 78, head: 'DOMÉSTICO 26.844', title: '1. OCL previa', sub: 'Si no concilia...', fuero: 'laboral',
          info: ['Servicio Doméstico (Ley 26.844)', 'Primero se sustancia obligatoriamente ante la OCL.'] },
        { id: 'l-dom2', kind: 'filter', x: 268, y: 298, w: 206, h: 78, head: 'RESUELVE EL CASO', title: '2. Subsecretaría Trabajo', sub: 'Dicta resolución definitiva', fuero: 'laboral',
          info: ['Subsecretaría de Trabajo de Mendoza', 'Es el ÚNICO conflicto laboral que pasa a la Subsecretaría de Trabajo para que dicte resolución definitiva.'] },
        { id: 'l-dom3', kind: 'final', x: 552, y: 296, w: 202, h: 82, head: 'SOLO EN APELACIÓN', title: '3. Cámara Laboral', sub: 'Revisa a Subsecretaría', fuero: 'concursal',
          info: ['Intervención solo en apelación', 'La Cámara Laboral únicamente interviene en grado de apelación tras la resolución definitiva de la Subsecretaría.'] },

        { id: 'l-pub1', kind: 'filter', x: 800, y: 298, w: 214, h: 78, head: 'EMPLEO PÚBLICO', title: 'Reclamo al Estado', sub: 'Denegación administrativa', fuero: 'juvenil',
          info: ['Agotamiento de vía administrativa', 'El empleado público reclama primero a la Administración hasta obtener denegación expresa o tácita.'] },
        { id: 'l-pub2', kind: 'final', x: 1114, y: 296, w: 258, h: 82, head: 'SIN CÁMARA LABORAL', title: 'Directo a la SCJM', sub: 'Instancia única contenciosa', fuero: 'juvenil', gold: true,
          info: ['Contencioso-Administrativo directo SCJM', 'En Mendoza no existe fuero contencioso-administrativo: entra directo a la SCJM en instancia única (art. 144 C.M.).'] }
      ],
      arrows: [
        { from: [200, 147], to: [294, 147], pill: 'Sin acuerdo', fam: 'paso' },
        { from: [452, 147], to: [566, 147], pill: '8 días hábiles', fam: 'corto', quizQ: '¿Plazo para contestar demanda en el proceso ordinario Laboral?', quizOpts: ['5 días', '8 días hábiles', '10 días', '20 días'], quizAns: '8 días hábiles', quizExp: 'Fórmula laboral 8 + 3: contestación en 8 días hábiles, traslado al actor en 3 días.' },
        { from: [732, 147], to: [842, 147], pill: '3 días actor', fam: 'express', quizQ: 'En Laboral, ¿qué plazo tiene el actor para el traslado de la contestación?', quizOpts: ['2 días', '3 días', '5 días', '8 días'], quizAns: '3 días', quizExp: 'Fórmula laboral 8 + 3: traslado al actor = 3 días.' },
        { from: [1042, 147], to: [1132, 147], pill: 'Sin Cámara', fam: 'paso', color: '#9a6e14' },
        { from: [188, 337], to: [266, 337], pill: 'Pasa a', fam: 'paso' },
        { from: [474, 337], to: [550, 337], pill: 'Apela', fam: 'paso' },
        { from: [1014, 337], to: [1112, 337], pill: 'Directo', fam: 'paso', color: '#9a6e14' }
      ],
      flags: [
        { x: 26, y: 418, w: 1346, h: 60, kind: 'gold', title: '💡 Por qué es Instancia Única aunque antes pases por OCL o SRT', text: 'OCL y Comisiones Médicas SRT son filtros administrativos (Poder Ejecutivo), NO jueces. Adentro del Poder Judicial solo hay 1 escalón: la Cámara Laboral → SCJM.' }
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
      vbH: 500,
      lanes: [
        { y: 54, h: 178, title: 'CARRIL A · CONFLICTOS FAMILIARES COMUNES (Alimentos, cuidado, visitas, divorcio)', color: '#7354a5' },
        { y: 248, h: 152, title: 'CARRIL B · PROCESO URGENTE DE VIOLENCIA FAMILIAR (Sin mediación · Resguardo inmediato)', color: '#af466c' }
      ],
      nodes: [
        { id: 'f-med', kind: 'filter', x: 30, y: 104, w: 214, h: 86, head: 'OBLIGATORIA ART. 23', title: 'Cuerpo de Mediadores', sub: 'Depende de la SCJM\nBusca acuerdo sin juicio', fuero: 'laboral',
          info: ['Mediación previa obligatoria (art. 23 Ley 9120)', 'El Cuerpo de Mediadores depende jerárquica y funcionalmente de la SCJM y actúa antes de la instancia judicial.'] },
        { id: 'f-1ra', kind: 'step', x: 344, y: 104, w: 230, h: 86, head: '1ª INSTANCIA · IURIX FLEX', title: 'GEJUAF o Unipersonal', sub: 'Lavalle unipersonal en 1ª\nPaz residual en 2ª y 3ª Circ.', fuero: 'familia',
          info: ['1ª Instancia Departamentalizada (M2 pág. 65)', 'ÚNICO fuero que usa Iurix Flex. GEJUAF en departamentos grandes y Juzgado Unipersonal en Lavalle, Malargüe, Alvear, Rivadavia, Tupungato y San Carlos. Juzgados de Paz con competencia familiar residual en 2ª y 3ª Circ.'] },
        { id: 'f-4p', kind: 'step', x: 676, y: 104, w: 238, h: 86, head: '4 PROCESOS LEY 9120', title: 'Ordinario · Abreviado', sub: 'Urgente y Especiales\nReforma Ley 9609 (2025)', fuero: 'familia',
          info: ['4 tipos de procesos y Reforma Ley 9609 (pág. 69)', 'Ordinario por audiencias, abreviado, urgente y especiales (ej. adopción con RPA: sede Mendoza y delegación San Rafael). La Ley 9609 (feb. 2025) agiliza adopciones, suma notificaciones tecnológicas y prioriza derechos de NNA.'] },
        { id: 'f-cam', kind: 'final', x: 1018, y: 102, w: 352, h: 90, head: 'DOBLE INSTANCIA', title: 'Cámara de Familia → SCJM', sub: 'MPF: Fiscalías Civiles\nMPD: Co-defensores + Asesorías NNA', fuero: 'familia',
          info: ['2ª Instancia, Ministerios y 5 Auxiliares SCJ', 'Cámara de Familia y VF → recurso extraordinario SCJM.\n5 Auxiliares SCJ: 1) CAI + Equipo VF, 2) RPA (Mendoza + San Rafael), 3) Mediadores, 4) Abogados Ad-Hoc (paga el Poder Judicial), 5) Registro de Personas de Apoyo (Ac. 29.212/29.267).'] },

        // Carril B: Violencia Familiar Urgente
        { id: 'f-vu1', kind: 'start', x: 30, y: 294, w: 214, h: 78, title: 'Pedido Urgente', sub: 'SIN mediación previa\n(Riesgo / violencia)', fuero: 'penal',
          info: ['Violencia Familiar: Proceso Urgente', 'En violencia familiar NO se pasa por mediación. Se pide resguardo directo ante el Juzgado de Familia o Paz (y si hubo delito penal, corre también por Fuero Penal).'] },
        { id: 'f-vu2', kind: 'step', x: 344, y: 292, w: 264, h: 82, head: 'ORGANISMO AUXILIAR SCJ', title: 'CAI · Equipo Violencia', sub: 'Medicina, psicología\ny trabajo social', fuero: 'penal',
          info: ['Equipo Especializado en Violencia Familiar del CAI (M2 pág. 66)', 'Depende de la SCJ. Integrado por profesionales del área médica, psicología y trabajo social que asisten al juez en todos los casos de violencia familiar.'] },
        { id: 'f-vu3', kind: 'final', x: 710, y: 290, w: 340, h: 86, head: 'RESGUARDO INMEDIATO', title: 'Medidas de Protección', sub: 'Exclusión, prohibición acercamiento\ny patrocinio gratuito (Ad-Hoc / MPD)', fuero: 'penal',
          info: ['Medidas urgentes + Asistencia letrada gratuita', 'Exclusión del hogar, prohibición de acercamiento, monitoreo electrónico (M4 pág. 6, Ley 8.931). Asistencia gratuita vía Co-defensores MPD o Abogados Ad-Hoc (paga el Poder Judicial).'] }
      ],
      arrows: [
        { from: [244, 147], to: [342, 147], pill: 'Sin acuerdo', fam: 'paso' },
        { from: [574, 147], to: [674, 147], pill: '4 procesos', fam: 'paso' },
        { from: [914, 147], to: [1016, 147], pill: 'Apelación', fam: 'paso' },
        { from: [244, 333], to: [342, 333], pill: 'Urgente', fam: 'paso' },
        { from: [608, 333], to: [708, 333], pill: 'Dictamen', fam: 'paso' }
      ],
      quizCards: [
        { nodeId: 'f-1ra', q: '¿Qué sistema informático exclusivo utiliza el Fuero de Familia?', opts: ['Iurix ADF', 'Iurix Flex', 'LeD', 'MECLA'], ans: 'Iurix Flex', exp: 'Familia es el ÚNICO fuero de Mendoza que utiliza Iurix Flex.' },
        { nodeId: 'f-cam', q: '¿Qué oficinas actúan como Ministerio Público Fiscal en Familia?', opts: ['Asesorías de NNA', 'Fiscalías Civiles', 'Co-defensores', 'Oficina de Profesionales'], ans: 'Fiscalías Civiles', exp: 'En Familia el MPF son las Fiscalías Civiles (Asesorías NNA y Co-defensores son del MPD y Pupilar).' },
        { nodeId: 'f-4p', q: '¿Qué órgano lleva el Registro de Abogados/as del Niño?', opts: ['Ministerio Público Defensa', 'Oficina de Profesionales SCJ', 'Registro de Adopción', 'Colegio de Abogados'], ans: 'Oficina de Profesionales SCJ', exp: 'El Registro de Abogados/as del Niño lo lleva la Oficina de Profesionales de la SCJ (Res. 35.565).' },
        { nodeId: 'f-vu3', q: '¿Quién paga los honorarios del Registro de Abogados Ad-Hoc en Familia?', opts: ['Colegio de Abogados', 'El Poder Judicial', 'El Ministerio Público', 'La parte demandada'], ans: 'El Poder Judicial', exp: 'Los honorarios de los Abogados Ad-Hoc en Familia están a cargo del Poder Judicial (M2 pág. 67).' }
      ],
      flags: [
        { x: 30, y: 416, w: 1340, h: 68, kind: 'gold', title: '⚡ Los 4 cruces mortales de Familia (M2 págs. 65–69)', text: '1) MPF = Fiscalías Civiles  ·  2) MPD = Co-defensores + Asesorías NNA  ·  3) Abogados Ad-Hoc = paga el Poder Judicial\n4) Registro de Abogados/as del Niño = Oficina de Profesionales de la SCJ  ·  5) 5.º Auxiliar SCJ: Registro de Personas de Apoyo.' }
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
      vbH: 560,
      lanes: [
        { y: 54, h: 162, title: 'CARRIL A · PROCESO PENAL COMÚN (Sistema Acusatorio · Sistema LeD + Gestión OGAP)', color: '#af466c' },
        { y: 230, h: 224, title: 'CARRIL B · JUICIO POR JURADOS (Ley 9106 · 6 delitos graves consumados + conexos)', color: '#1c354a' }
      ],
      nodes: [
        // Carril A
        { id: 'pe-ipp', kind: 'start', x: 30, y: 102, w: 224, h: 84, title: 'Investigación (IPP)', sub: 'Fiscalía MPF investiga\nJPC controla garantías', fuero: 'penal',
          info: ['Investigación Penal Preparatoria + JPC (M2 págs. 93–94)', 'Modelo acusatorio: el MPF investiga y acusa; durante toda la IPP los Juzgados Penales Colegiados (JPC) controlan garantías y legalidad. Quien investiga nunca juzga.'] },
        { id: 'pe-ogap', kind: 'step', x: 356, y: 100, w: 220, h: 88, head: 'GESTIÓN PENAL (LEY 9040)', title: 'OGAP + Audiencias', sub: 'Agenda, salas, Teams/Kenos\ny reemplazo de jueces', fuero: 'penal',
          info: ['Oficina de Gestión Administrativa Penal (OGAP)', 'Separa la administración de la función jurisdiccional: administra agenda, salas, videograbación (Ac. 32.182), traslados y reemplazos.'] },
        { id: 'pe-tpc', kind: 'step', x: 678, y: 100, w: 236, h: 88, head: 'JUICIO ORAL TÉCNICO', title: 'Tribunal Penal Colegiado', sub: 'Delitos sin jurado popular\n4ª Circ. → TPC de 1ª Circ.', fuero: 'penal',
          info: ['Tribunales Penales Colegiados (TPC)', 'Resuelven en juicio oral todos los delitos no incluidos en la Ley 9106 de Jurados. En la 4ª Circunscripción (Valle de Uco) intervienen los TPC de la 1ª Circunscripción.'] },
        { id: 'pe-fin', kind: 'final', x: 1018, y: 98, w: 352, h: 92, head: 'REVISIÓN EXTRAORDINARIA', title: 'Sentencia → SCJM', sub: 'Sala sorteada de 3 ministros\n(Colegio de Jueces · Ley 9423)', fuero: 'penal',
          info: ['Recursos en causas penales comunes', 'Los recursos extraordinarios penales comunes los resuelve una sala sorteada de 3 ministros de la SCJM (en cambio, si hubo veredicto de Jurados, va al Pleno de los 7 ministros).'] },

        // Carril B: Jurados
        { id: 'ju-sor', kind: 'start', x: 30, y: 310, w: 176, h: 84, title: 'Sorteo ≥ 48 personas', sub: '18 a 75 años · Paridad\nCarga pública · Voir Dire', fuero: 'juvenil',
          info: ['Integración y Voir Dire (Ley 9106)', 'Carga pública, 18–75 años, paridad de género. Se sortean al menos 48 ciudadanos → audiencia de Voir Dire (4 recusaciones sin causa) → quedan 12 titulares + 4 suplentes.'] },
        { id: 'ju-deb', kind: 'step', x: 320, y: 308, w: 204, h: 88, head: '12 TITULARES + 4 SUPLENTES', title: 'Debate Oral', sub: 'Ni el juez ni el jurado\npueden hacer preguntas', fuero: 'juvenil',
          info: ['Regla estricta del Debate (M2 pág. 98)', 'El juez técnico dirige y da instrucciones sobre el derecho aplicable; el jurado determina los hechos. NI el juez técnico NI los jurados pueden formular preguntas.'] },
        { id: 'ju-bif', kind: 'diamond', x: 614, y: 316, w: 94, h: 72, title: '¿Veredicto?', fuero: 'juvenil',
          info: ['Veredicto UNÁNIME de los 12 titulares (M2 pág. 99)', '• Unánime Culpable → Sentencia del juez (+ Audiencia de Cesura SIN jurado si no prevé prisión perpetua).\n• Unánime No Culpable → Absolución inmediata.\n• 1.º Estancamiento → se disuelve el jurado y puede hacerse un nuevo juicio ante otro jurado. Si el 2.º jurado vuelve a estancarse → Absolución.'] },
        { id: 'ju-cul', kind: 'step', x: 800, y: 266, w: 246, h: 80, head: 'UNÁNIME CULPABLE', title: 'Sentencia (+ Cesura)', sub: 'Si NO es perpetua: Cesura\nSIN jurado para debatir pena', fuero: 'juvenil',
          info: ['Condena y Audiencia de Cesura (M2 pág. 99)', 'Si el delito prevé prisión perpetua, el juez dicta condena directa. Si NO prevé perpetua, se celebra Audiencia de Cesura (SIN jurado) para debatir el monto de la pena.'] },
        { id: 'ju-abs', kind: 'step', x: 800, y: 360, w: 246, h: 86, head: 'NO CULPABLE O 2.º ESTANCAMIENTO', title: 'Absolución', sub: '1.º estancamiento: nuevo juicio\n2.º jurado estancado: absuelve', fuero: 'concursal',
          info: ['No culpabilidad y 2.º Estancamiento (M2 pág. 99)', 'El veredicto unánime de no culpabilidad absuelve con protección reforzada. Si hay un 1.º estancamiento se disuelve el jurado y puede hacerse nuevo juicio ante otro jurado; recién si el 2.º jurado vuelve a estancarse corresponde la absolución.'] },
        { id: 'ju-pleno', kind: 'final', x: 1126, y: 264, w: 244, h: 84, head: 'ART. 2 LEY 9423', title: 'SCJM en Pleno (7)', sub: 'Causas derivadas de\nveredicto de jurados', fuero: 'juvenil', gold: true,
          info: ['Competencia obligatoria del Pleno (Ley 9423)', 'Toda causa derivada de veredicto en juicio por jurados (con o sin prisión perpetua) corresponde a la Suprema Corte en Pleno (los 7 ministros).'] }
      ],
      arrows: [
        { from: [254, 144], to: [354, 144], pill: 'Control JPC', fam: 'paso' },
        { from: [576, 144], to: [676, 144], pill: 'Elevación', fam: 'paso' },
        { from: [914, 144], to: [1016, 144], pill: 'Recurso', fam: 'paso' },

        { from: [206, 352], to: [318, 352], pill: '4 recusaciones', fam: 'paso', memKey: true, quizQ: '¿Cuántas recusaciones sin causa admite el Voir Dire en Juicio por Jurados?', quizOpts: ['2 recusaciones', '4 recusaciones', '6 recusaciones', '12 recusaciones'], quizAns: '4 recusaciones', quizExp: 'En Voir Dire (tras sortear ≥ 48 personas) cada parte tiene hasta 4 recusaciones sin causa.' },
        { from: [524, 352], to: [612, 352], pill: 'Unánime', fam: 'paso', memKey: true, quizQ: '¿Qué mayoría exigen los 12 jurados titulares para dictar veredicto en Mendoza?', quizOpts: ['Mayoría simple (7/12)', 'Dos tercios (8/12)', '10 de 12 votos', 'Unánime (12/12)'], quizAns: 'Unánime (12/12)', quizExp: 'En Mendoza (Ley 9106) el veredicto del jurado popular siempre exige UNANIMIDAD de los 12 titulares.' },
        { from: [708, 338], to: [798, 306], pill: 'Culpable', fam: 'paso', color: '#226a4a' },
        { from: [708, 366], to: [798, 400], pill: 'No culpable', fam: 'paso', color: '#a63749' },
        { from: [1046, 306], to: [1124, 306], pill: 'Pleno (7)', fam: 'paso', memKey: true, color: '#9a6e14', quizQ: '¿Qué conformación de la SCJM resuelve las causas derivadas de veredicto de Jurados?', quizOpts: ['Sala sorteada de 3', 'SCJM en Pleno (7)', 'Sala Administrativa', 'Presidencia y 2 Vices'], quizAns: 'SCJM en Pleno (7)', quizExp: 'Art. 2 inc. 3 Ley 9423: las causas derivadas de juicio por jurados van al Pleno (los 7 ministros).' }
      ],
      quizCards: [
        { nodeId: 'ju-abs', q: '¿Qué ocurre si un primer jurado se estanca y un SEGUNDO jurado vuelve a estancarse?', opts: ['Decide el juez técnico', 'Se sortea un tercer jurado', 'Corresponde la absolución', 'Resuelve el Pleno SCJM'], ans: 'Corresponde la absolución', exp: '1.º estancamiento = nuevo juicio ante otro jurado; si el 2.º jurado vuelve a estancarse = absolución (M2 pág. 99).' }
      ],
      flags: [
        { x: 30, y: 470, w: 1340, h: 74, kind: 'red', title: '⚡ Los 6 delitos consumados de Juicio por Jurados (Ley 9106 · M2 págs. 95–96)', text: 'Arts. 79 (homicidio simple), 79 en función del 41 bis (homicidio con arma de fuego), 80 (homicidios calificados),\n124 (abuso sexual seguido de muerte), 165 (robo seguido de muerte) y 166 inc. 1 (robo calificado por lesiones graves) + delitos conexos.' }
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
      vbH: 480,
      lanes: [
        { y: 54, h: 224, title: 'PROCESO PENAL JUVENIL (LeD Penal Juvenil = SIEMPRE PRIVADO · Todos los delitos, incluso leves y tentados)', color: '#1c354a' },
        { y: 294, h: 122, title: 'MINISTERIOS ESPECIALIZADOS Y LOS 5 PRINCIPIOS DEL SISTEMA JUVENIL', color: '#0b7274' }
      ],
      nodes: [
        { id: 'pj-1', kind: 'start', x: 26, y: 134, w: 174, h: 80, title: 'Punible: 14–18 años', sub: 'Hasta 0 hs al cumplir 18\n(Todos los delitos)', fuero: 'juvenil',
          info: ['Franja etaria punible (Ley 27.801 · M2 pág. 102)', 'Desde los 14 años hasta las cero (0) horas del día en que cumplen 18 años, por todos los delitos tipificados (incluso los más leves y en modalidad tentada).'] },
        { id: 'pj-2', kind: 'filter', x: 298, y: 130, w: 196, h: 86, head: 'MINISTERIO DE SEGURIDAD', title: 'UPANA (Comisarías)', sub: 'Detención temporaria\n(4 sedes en la provincia)', fuero: 'laboral',
          info: ['UPANA — Ministerio de Seguridad y Justicia (pág. 105)', 'Comisarías especializadas en Godoy Cruz (ex DINAF), San Rafael, General Alvear y Junín. SOLO pueden usarse para detención temporaria/provisoria (no todo joven queda detenido: principio de excepcionalidad).'] },
        { id: 'pj-3', kind: 'step', x: 586, y: 130, w: 204, h: 86, head: '1ª INSTANCIA (1 JUEZ)', title: '7 Juzgados Juveniles', sub: '3(1ª) · 2(2ª) · 1(3ª) · 1(4ª)\n+ Malargüe multifuero', fuero: 'civil',
          info: ['7 Juzgados Penales Juveniles unipersonales (pág. 103)', '3 en 1ª Circ. (Mendoza), 2 en 2ª (San Rafael y Alvear), 1 en 3ª (San Martín), 1 en 4ª (Tunuyán) + Juzgado Penal de Malargüe con competencia multifuero.'] },
        { id: 'pj-4', kind: 'step', x: 874, y: 130, w: 198, h: 86, head: 'JUICIO (3 JUECES)', title: '2 Tribunales Juveniles', sub: 'Mendoza: 1ª + 3ª Circ.\nSan Rafael: 2ª + 4ª Circ.', fuero: 'civil',
          info: ['2 Tribunales Penales Juveniles (págs. 103–104)', 'Integrados por 3 jueces (resuelven en forma colegiada o individual). Mendoza recibe causas de 1ª y 3ª Circ.; San Rafael recibe causas de 2ª y 4ª Circ.'] },
        { id: 'pj-5a', kind: 'final', x: 1168, y: 86, w: 206, h: 80, head: 'EDUCACIÓN / INFANCIAS', title: 'Ex COSE (Internación)', sub: 'Único lugar de privación\ninstitucionalizada', fuero: 'penal',
          info: ['Dirección de Internación («Ex COSE»)', 'Depende de la Dir. General de Responsabilidad Penal Juvenil (Subsec. Infancias, Min. Educación/DGE): único lugar para privación de libertad institucionalizada.'] },
        { id: 'pj-5b', kind: 'final', x: 1168, y: 184, w: 206, h: 80, head: 'EDUCACIÓN / INFANCIAS', title: 'Medidas Alternativas', sub: 'Proyecto de vida y penas\nno privativas de libertad', fuero: 'concursal',
          info: ['Dirección de Medidas Alternativas', 'También depende de Educación/Infancias: ejecuta y hace seguimiento de medidas alternativas de proyecto de vida o penas no privativas.'] },

        { id: 'pj-m', kind: 'step', x: 26, y: 326, w: 634, h: 74, head: 'MINISTERIOS ESPECIALIZADOS (M2 pág. 104)', title: 'Fiscalías Penales de Menores + Defensores Penales Juveniles', sub: 'Fiscalías de adultos SOLO si en un mismo hecho participan mayores y menores juntos', fuero: 'concursal',
          info: ['Fiscalías y Defensorías especializadas', 'Las víctimas pueden constituirse como querellante particular con patrocinio letrado.'] },
        { id: 'pj-p', kind: 'step', x: 688, y: 326, w: 686, h: 74, head: '5 PRINCIPIOS DEL SISTEMA PENAL JUVENIL (M2 pág. 106)', title: 'Legalidad · Excepcionalidad de privación de libertad · Especialización', sub: 'Igualdad y no discriminación · No regresividad', fuero: 'concursal',
          info: ['5 Principios específicos (CIDH)', 'La privación de libertad es siempre excepcional (último recurso). El legajo LeD Penal Juvenil es SIEMPRE PRIVADO.'] }
      ],
      arrows: [
        { from: [200, 173], to: [296, 173], pill: 'Si detiene', fam: 'paso' },
        { from: [494, 173], to: [584, 173], pill: 'Juzgado', fam: 'paso' },
        { from: [790, 173], to: [872, 173], pill: 'Juicio', fam: 'paso' },
        { from: [1072, 154], to: [1166, 126], pill: 'Internación', fam: 'paso', color: '#a63749' },
        { from: [1072, 192], to: [1166, 224], pill: 'Alternativa', fam: 'paso', color: '#226a4a' }
      ],
      quizCards: [
        { nodeId: 'pj-2', q: '¿De qué ministerio provincial dependen las comisarías especializadas UPANA?', opts: ['Educación / DGE', 'Seguridad y Justicia', 'Suprema Corte', 'Ministerio Público Fiscal'], ans: 'Seguridad y Justicia', exp: 'UPANA son comisarías (detención temporaria) → Ministerio de Seguridad y Justicia. Ex COSE sí depende de Educación/Infancias.' },
        { nodeId: 'pj-3', q: '¿Cómo se distribuyen los 7 Juzgados Penales Juveniles (1ª / 2ª / 3ª / 4ª)?', opts: ['4 / 1 / 1 / 1', '3 / 2 / 1 / 1', '3 / 1 / 2 / 1', '2 / 2 / 2 / 1'], ans: '3 / 2 / 1 / 1', exp: '3 en 1ª (Mza), 2 en 2ª (San Rafael y Alvear), 1 en 3ª (San Martín), 1 en 4ª (Tunuyán) + Malargüe multifuero.' },
        { nodeId: 'pj-4', q: '¿Qué circunscripciones absorbe el Tribunal Penal Juvenil de San Rafael?', opts: ['1ª y 3ª Circ.', '2ª y 3ª Circ.', '2ª y 4ª Circ.', 'Solo 2ª Circ.'], ans: '2ª y 4ª Circ.', exp: 'San Rafael absorbe 2ª y 4ª Circunscripciones; Mendoza absorbe 1ª y 3ª.' }
      ],
      flags: [
        { x: 26, y: 428, w: 1348, h: 40, kind: 'gold', title: '🔒 Publicidad: a diferencia de adultos, el Legajo Digital Penal Juvenil (LeD Penal Juvenil, Ac. 31.782) es SIEMPRE PRIVADO.', text: '' }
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
        { y: 50, h: 156, title: 'CARRIL 1 · MONITORIO COMÚN (Cheques, pagarés, alquileres → 5 · 5 · 5 · 10)', color: '#285dab' },
        { y: 218, h: 156, title: 'CARRIL 2 · MONITORIO DE DESALOJO (Vivienda / contrato escrito → 5 · 15 · 5 · 10)', color: '#af466c' },
        { y: 386, h: 162, title: 'CARRIL 3 · APREMIO TRIBUTARIO (Cobro fiscal → Boleta ≥5 · 5 · 5 · 30 prueba · 3 apelación)', color: '#9a6e14' }
      ],
      nodes: [
        // Común
        { id: 't1-1', kind: 'start', x: 26, y: 98, w: 186, h: 80, title: 'Demanda y Sentencia', sub: 'Juez dicta sentencia\nmonitoria en 5 días', fuero: 'civil', info: ['Monitorio Común', 'Sentencia monitoria inicial en 5 días sin oír antes al demandado.'] },
        { id: 't1-2', kind: 'step', x: 308, y: 96, w: 174, h: 84, head: 'OPOSICIÓN', title: 'Defensas (art. 235)', sub: 'Plazo normal\nSi no opone: firme', fuero: 'civil', info: ['Oposición: 5 días', 'Plazo normal de la familia del 5.'] },
        { id: 't1-3', kind: 'step', x: 580, y: 96, w: 174, h: 84, head: 'TRASLADO', title: 'Contesta Actor', sub: 'Luego audiencia\nde prueba', fuero: 'civil', info: ['Traslado al actor: 5 días', 'El actor contesta defensas en 5 días.'] },
        { id: 't1-4', kind: 'final', x: 852, y: 94, w: 214, h: 88, head: 'DEFINITIVA', title: 'Sentencia Final', sub: 'En 10 días\n(NO 30 días)', fuero: 'civil', info: ['Sentencia definitiva', 'Plazo del juez: 10 días.'] },

        // Desalojo
        { id: 't2-1', kind: 'start', x: 26, y: 266, w: 186, h: 80, title: 'Demanda y Sentencia', sub: 'Contrato escrito\nSentencia en 5 días', fuero: 'penal', info: ['Monitorio de Desalojo', 'Sentencia monitoria inicial en 5 días.'] },
        { id: 't2-2', kind: 'step', x: 308, y: 264, w: 174, h: 84, head: '¡EXCEPCIÓN!', title: 'Oposición amplia', sub: 'Triple plazo por\ntratarse de vivienda', fuero: 'penal', info: ['Oposición de 15 días', '¡Único monitorio que sube de 5 a 15 días!'] },
        { id: 't2-3', kind: 'step', x: 580, y: 264, w: 174, h: 84, head: 'TRASLADO', title: 'Contesta Actor', sub: 'Vuelve a ser\n5 días', fuero: 'penal', info: ['Traslado: 5 días', 'Igual que el monitorio común.'] },
        { id: 't2-4', kind: 'final', x: 852, y: 262, w: 214, h: 88, head: 'DEFINITIVA', title: 'Sentencia Final', sub: 'En 10 días\n(Menores: ETI / Municipio)', fuero: 'penal', info: ['Sentencia definitiva', '10 días. Si hay menores interviene ETI (Equipos Técnicos Interdisciplinarios) / Municipalidad / Asesoría.'] },

        // Apremio
        { id: 't3-1', kind: 'filter', x: 26, y: 432, w: 186, h: 84, head: 'BOLETA → SENTENCIA', title: 'Boleta (mín. 5 días)', sub: 'Luego demanda y\nsentencia monitoria', fuero: 'laboral', info: ['Boleta de Deuda', 'Pago administrativo mínimo 5 días. Cautelar previa: resuelve en 2 d., caduca en 6 meses.'] },
        { id: 't3-2', kind: 'step', x: 308, y: 432, w: 174, h: 84, head: '10 EXCEPCIONES', title: 'Oposición: 5 días', sub: 'Prohibido discutir\nel impuesto', fuero: 'laboral', info: ['Oposición en Apremio: 5 días', 'Solo 10 excepciones taxativas; sin inconstitucionalidad del tributo.'] },
        { id: 't3-3', kind: 'step', x: 580, y: 432, w: 174, h: 84, head: 'TRASLADO', title: 'Contesta Fisco', sub: 'Tercero embargo:\nvista 5 días', fuero: 'laboral', info: ['Traslado actora: 5 días', 'Y si un tercero pide levantar embargo: vista 5 días.'] },
        { id: 't3-4', kind: 'step', x: 852, y: 432, w: 182, h: 84, head: 'PRUEBA TOTAL', title: 'Prueba → Sentencia', sub: 'Toda la prueba\nadmitida y falla', fuero: 'laboral', info: ['Prueba total: 30 días', 'Toda la prueba admitida debe producirse en 30 días.'] },
        { id: 't3-5', kind: 'final', x: 1132, y: 430, w: 242, h: 88, head: 'LAS DOS «A» = 3 DÍAS', title: 'Apelación → Cámara', sub: 'Ampliación: 3 días\nCámara Civil', fuero: 'laboral', info: ['Apelación y Ampliación = 3 días', 'Las dos únicas cosas de 3 días en Apremio empiezan con «A».'] }
      ],
      arrows: [
        { from: [212, 138], to: [306, 138], pill: '5 días', fam: 'corto' },
        { from: [482, 138], to: [578, 138], pill: '5 días', fam: 'corto' },
        { from: [754, 138], to: [850, 138], pill: '10 días', fam: 'medio' },
        { from: [212, 306], to: [306, 306], pill: '15 días', fam: 'medio', color: '#a63749', quizQ: '¿Qué plazo de oposición diferencia al Monitorio de Desalojo del Monitorio Común?', quizOpts: ['5 días', '10 días', '15 días', '20 días'], quizAns: '15 días', quizExp: 'Solo cambia la oposición: 15 días en Desalojo vs. 5 días en Monitorio Común.' },
        { from: [482, 306], to: [578, 306], pill: '5 días', fam: 'corto' },
        { from: [754, 306], to: [850, 306], pill: '10 días', fam: 'medio' },
        { from: [212, 474], to: [306, 474], pill: '5 días', fam: 'corto' },
        { from: [482, 474], to: [578, 474], pill: '5 días', fam: 'corto' },
        { from: [754, 474], to: [850, 474], pill: '30 días', fam: 'largo', quizQ: 'En Apremio, ¿plazo total de prueba admitida?', quizOpts: ['10 días', '15 días', '20 días', '30 días'], quizAns: '30 días', quizExp: 'Prueba total en Apremio = 30 días.' },
        { from: [1034, 474], to: [1130, 474], pill: '3 días', fam: 'express', quizQ: 'En Apremio, ¿plazo para apelar sentencia?', quizOpts: ['2 días', '3 días', '5 días', '10 días'], quizAns: '3 días', quizExp: 'Apelación y Ampliación en Apremio = 3 días.' }
      ],
      flags: [
        { x: 1102, y: 94, w: 272, h: 256, kind: 'gold', title: '🎯 Resumen visual', text: '• Común:\nSent. 5 · Op. 5 · Trasl. 5 · Fin 10\n• Desalojo:\nSent. 5 · Op. 15 · Trasl. 5 · Fin 10\n• Apremio:\nBoleta ≥5 · 5 · 5 · Prueba 30 · 3\n\nVes de un vistazo dónde\ncambia cada número.' }
      ],
      trap: 'En los tres el traslado al actor es 5 días, pero solo Desalojo sube la oposición a 15 días y solo Apremio tiene prueba total de 30 días y apelación en 3 días.',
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
        { id: 'tc-p1', kind: 'start', x: 26, y: 98, w: 176, h: 80, title: 'Apertura (5 días)', sub: 'Prórroga formal: 10 días\nEdictos: 5 días', fuero: 'concursal', info: ['Concurso Preventivo', 'El deudor sigue administrando bajo vigilancia del síndico.'] },
        { id: 'tc-p2', kind: 'step', x: 302, y: 96, w: 196, h: 84, head: 'VERIFICACIÓN', title: 'Tempestiva 15–20 d.', sub: 'Informe Indiv. 20 días\nSentencia 10 días', fuero: 'concursal', info: ['Etapa verificatoria completa', 'Revisión 20 días · Dolo 90 días.'] },
        { id: 'tc-p3', kind: 'step', x: 604, y: 96, w: 204, h: 84, head: 'NEGOCIACIÓN', title: 'Exclusividad', sub: 'Propuesta 20 d. antes\nAudiencia Inf. 5 días', fuero: 'concursal', info: ['Exclusividad', '90 a 120 días para juntar mayorías.'] },
        { id: 'tc-p4', kind: 'final', x: 916, y: 94, w: 236, h: 88, head: 'FIN CON ACUERDO', title: 'Homologación', sub: 'Existencia 5 · Impugna 5\nHomologa 10 · Edicto 1', fuero: 'concursal', info: ['Homologación', 'O quiebra indirecta si fracasa el acuerdo.'] },

        // Quiebra
        { id: 'tc-q1', kind: 'start', x: 26, y: 266, w: 176, h: 80, title: 'Sentencia art. 88', sub: 'Edictos 24 hs / 5 días\nDeudor: 5 / 5 / 10 días', fuero: 'penal', info: ['Quiebra', 'Desapoderamiento (art. 110). Reposición 5, Incompetencia 5, Conversión 10.'] },
        { id: 'tc-q2', kind: 'step', x: 302, y: 264, w: 196, h: 84, head: 'VERIFICACIÓN', title: 'Informes del Síndico', sub: 'Indiv. 20 · General 20 días\nCesación Pagos: 30 días', fuero: 'penal', info: ['Verificación en Quiebra', 'Observaciones al Informe General = 10 días; a Fecha de Cesación de Pagos (CDF) = 30 días.'] },
        { id: 'tc-q3', kind: 'step', x: 604, y: 264, w: 204, h: 84, head: 'VENTA BIENES', title: 'Liquidación y Reparto', sub: 'Sin 4 meses en gráfico\nInforme Final 10 · Edictos 2', fuero: 'penal', info: ['Liquidación', 'Informe final a los 10 días de la última enajenación.'] },
        { id: 'tc-q4', kind: 'final', x: 916, y: 262, w: 236, h: 88, head: 'PAUSA → CIERRE', title: 'Clausura → Conclusión', sub: 'Sin nuevos bienes\n(o pago / avenimiento)', fuero: 'penal', info: ['Clausura a Conclusión', '2 años de espera tras la clausura.'] },

        // Consumidor
        { id: 'tc-c1', kind: 'start', x: 26, y: 434, w: 176, h: 80, title: 'Apertura (5 días)', sub: 'Suspende descuentos\ny acciones · Edictos 5 días', fuero: 'civil', info: ['Consumidor', 'Regulado por CPCCyT de Mendoza (arts. 359–372).'] },
        { id: 'tc-c2', kind: 'step', x: 302, y: 432, w: 196, h: 84, head: '¡NO VERIFICA!', title: 'Sin Verificación', sub: 'Directo a juntar\nconformidades', fuero: 'civil', info: ['Sin etapa verificatoria', 'Ahorra meses de trámite: va directo a conformidades en 25 días.'] },
        { id: 'tc-c3', kind: 'step', x: 604, y: 432, w: 204, h: 84, head: 'CONFORMIDADES', title: 'Mayorías art. 45', sub: 'Con mayoría: Homologa 364\nSin: Concilia / Parcial', fuero: 'civil', info: ['Conformidades en 25 días', 'Único plazo de 25 días del Módulo 2.'] },
        { id: 'tc-c4', kind: 'final', x: 916, y: 430, w: 236, h: 88, head: 'SI HAY OPOSICIÓN', title: 'Trámite de Oposición', sub: 'Oposición · Vista\nPrueba · Resolución', fuero: 'civil', info: ['Oposición art. 366', '4 bloques iguales de 10 días cada uno.'] }
      ],
      arrows: [
        { from: [202, 138], to: [300, 138], pill: '15–20 días', fam: 'medio' },
        { from: [498, 138], to: [602, 138], pill: '90–120 días', fam: 'largo', quizQ: '¿Cuánto dura el Período de Exclusividad en el Concurso Preventivo?', quizOpts: ['30–60 días', '60–90 días', '90–120 días', '120–180 días'], quizAns: '90–120 días', quizExp: 'El período de exclusividad (90 a 120 días) es propio del Concurso Preventivo.' },
        { from: [808, 138], to: [914, 138], pill: '10 días', fam: 'medio' },

        { from: [202, 306], to: [300, 306], pill: '20 días', fam: 'medio' },
        { from: [498, 306], to: [602, 306], pill: 'Liquida', fam: 'paso' },
        { from: [808, 306], to: [914, 306], pill: '2 años', fam: 'largo' },

        { from: [202, 474], to: [300, 474], pill: 'Directo', fam: 'paso' },
        { from: [498, 474], to: [602, 474], pill: '25 días', fam: 'largo', quizQ: '¿Qué plazo de conformidades otorga el Concurso del Consumidor (sin etapa verificatoria)?', quizOpts: ['15 días', '20 días', '25 días', '30 días'], quizAns: '25 días', quizExp: 'El Concurso del Consumidor (CPCCyT Mendoza) no tiene etapa verificatoria y da 25 días para conformidades.' },
        { from: [808, 474], to: [914, 474], pill: '4 × 10 días', fam: 'medio' }
      ],
      quizCards: [
        { nodeId: 'tc-q1', q: '¿Cuál es el rol del síndico en Concurso Preventivo vs. Quiebra?', opts: ['Vigila / Desplaza', 'Desplaza / Vigila', 'Desplaza en ambos', 'Solo actúa en Quiebra'], ans: 'Vigila / Desplaza', exp: 'En Preventivo el síndico VIGILA; en Quiebra DESPLAZA al fallido, administra y liquida (art. 110 LCQ).' }
      ],
      flags: [
        { x: 1178, y: 94, w: 196, h: 424, kind: 'gold', title: '🧭 Mapa rápido', text: 'Preventivo:\n• Síndico vigila\n• Verificación: 15–20 d.\n• Exclusividad: 90–120 d.\n\nQuiebra:\n• Síndico desplaza\n• Deudor: 5 / 5 / 10\n• Cierre: 2 años\n\nConsumidor:\n• Sin verificación\n• Conformidades: 25 d.\n• Oposición: 4 × 10 d.' }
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
      vbH: 570,
      lanes: [
        { y: 50, h: 156, title: 'CARRIL 1 · CIVIL COMÚN (Iurix ADF · Sin filtro previo · Doble instancia)', color: '#285dab' },
        { y: 218, h: 156, title: 'CARRIL 2 · LABORAL (Iurix ADF · Filtro adm. OCL/SRT · INSTANCIA ÚNICA)', color: '#936c17' },
        { y: 386, h: 162, title: 'CARRIL 3 · FAMILIA (¡ÚNICO Iurix Flex! · Mediación SCJ · Doble instancia)', color: '#7354a5' }
      ],
      nodes: [
        // Civil
        { id: 'cl-1', kind: 'start', x: 26, y: 98, w: 174, h: 80, title: 'Demanda MEV', sub: 'Sin filtro previo\nIurix ADF', fuero: 'civil', info: ['Civil', 'Entra directo por MEV; notificación en domicilio real.'] },
        { id: 'cl-2', kind: 'step', x: 294, y: 96, w: 184, h: 84, head: 'DEFENSA AMPLIA', title: 'Contestación Civil', sub: 'Audiencia Inicial\na los 20 días', fuero: 'civil', info: ['20 días', 'Defensa completa civil = 20 días.'] },
        { id: 'cl-3', kind: 'step', x: 572, y: 96, w: 196, h: 84, head: '1ª INSTANCIA', title: 'Juzgado Civil / Paz', sub: 'Sentencia: 30 días\nPaz ≤ 20 · Civil > 20', fuero: 'civil', info: ['1ª Instancia Civil/Paz', 'Civil > 20 JUS · Paz ≤ 20 JUS. Sentencia en 30 días.'] },
        { id: 'cl-4', kind: 'step', x: 862, y: 96, w: 184, h: 84, head: '2ª INSTANCIA', title: 'Cámara Civil', sub: 'Apelación ordinaria', fuero: 'civil', info: ['Doble instancia', 'Hay Cámara de Apelaciones arriba del juzgado.'] },
        { id: 'cl-5', kind: 'final', x: 1140, y: 94, w: 230, h: 88, head: 'EXTRAORDINARIO', title: 'SCJM', sub: 'Sala sorteada de 3', fuero: 'civil', info: ['SCJM', 'Recurso extraordinario provincial.'] },

        // Laboral
        { id: 'la-1', kind: 'filter', x: 26, y: 264, w: 174, h: 84, head: 'FILTRO PREVIO', title: 'OCL / Com. Médica', sub: 'No son jueces\nLuego Demanda MECLA', fuero: 'laboral', info: ['Filtro previo + MECLA', 'OCL (despido) o Comisión Médica SRT (accidentes) → Demanda ante MECLA (poder apud acta gratis).'] },
        { id: 'la-2', kind: 'step', x: 294, y: 264, w: 184, h: 84, head: 'DEFENSA LABORAL', title: 'Contestación Laboral', sub: 'Empleador o ART\nLuego traslado actor', fuero: 'laboral', info: ['8 días hábiles + 3 días', 'Más corto que Civil por carácter alimentario.'] },
        { id: 'la-3', kind: 'step', x: 572, y: 264, w: 196, h: 84, head: 'ÚNICA INSTANCIA', title: '12 Cámaras Laborales', sub: '7 / 2 / 2 / 1\n(colegiada o unipersonal)', fuero: 'laboral', info: ['12 Cámaras Laborales', 'El juicio arranca y termina en la Cámara Laboral (no existen juzgados laborales inferiores ni otra cámara arriba).'] },
        { id: 'la-5', kind: 'final', x: 1140, y: 262, w: 230, h: 88, head: 'SIN 2ª INSTANCIA', title: 'Directo SCJM', sub: 'Sin Cámara arriba\n(Doméstico: solo apela)', fuero: 'laboral', gold: true, info: ['Instancia Única', 'No existe Cámara de Apelaciones laboral: sube directo a SCJM.'] },

        // Familia
        { id: 'fa-1', kind: 'filter', x: 26, y: 432, w: 174, h: 84, head: 'PREVIO ART. 23', title: 'Mediadores SCJ', sub: 'Salvo violencia\nfamiliar urgente', fuero: 'familia', info: ['Cuerpo de Mediadores SCJ', 'Obligatorio en acciones del art. 23 Ley 9120.'] },
        { id: 'fa-2', kind: 'step', x: 294, y: 432, w: 184, h: 84, head: 'LEY 9120 / 9609', title: '4 Procesos Familia', sub: 'Ordinario, Abreviado,\nUrgente y Especiales', fuero: 'familia', info: ['4 tipos de procesos y sistema Iurix Flex', 'Ordinario por audiencias, abreviado, urgente y especiales. Familia es el único fuero que utiliza Iurix Flex.'] },
        { id: 'fa-3', kind: 'step', x: 572, y: 432, w: 196, h: 84, head: '1ª INSTANCIA', title: 'GEJUAF / Unipersonal', sub: 'Lavalle unipersonal en 1ª\nPaz residual en 2ª y 3ª', fuero: 'familia', info: ['1ª Instancia Familia', 'GEJUAF es 1ª instancia, NO 2ª instancia.'] },
        { id: 'fa-4', kind: 'step', x: 862, y: 432, w: 184, h: 84, head: '2ª INSTANCIA', title: 'Cámara de Familia', sub: 'Familia y Violencia\nFamiliar', fuero: 'familia', info: ['Cámara de Familia y Violencia Familiar', 'Revisa apelaciones de 1ª instancia de toda la provincia.'] },
        { id: 'fa-5', kind: 'final', x: 1140, y: 430, w: 230, h: 88, head: 'EXTRAORDINARIO', title: 'SCJM', sub: 'Sala sorteada de 3', fuero: 'familia', info: ['SCJM', 'Recurso extraordinario provincial.'] }
      ],
      arrows: [
        { from: [200, 138], to: [292, 138], pill: '20 días', fam: 'medio', quizQ: '¿Plazo para contestar demanda en Civil común?', quizOpts: ['8 días hábiles', '10 días', '15 días', '20 días'], quizAns: '20 días', quizExp: 'Civil = 20 días; Laboral = 8 días hábiles (+ 3 días traslado actor).' },
        { from: [478, 138], to: [570, 138], pill: 'Prueba', fam: 'paso' },
        { from: [768, 138], to: [860, 138], pill: 'Apela', fam: 'paso' },
        { from: [1046, 138], to: [1138, 138], pill: 'Recurso', fam: 'paso' },

        { from: [200, 306], to: [292, 306], pill: '8 + 3 días', fam: 'corto', quizQ: '¿Cuál es la fórmula de contestación y traslado al actor en el proceso ordinario Laboral?', quizOpts: ['5 + 5 días', '8 + 3 días', '10 + 5 días', '20 + 5 días'], quizAns: '8 + 3 días', quizExp: 'En Laboral: 8 días hábiles para contestar demanda + 3 días de traslado al actor.' },
        { from: [478, 306], to: [570, 306], pill: 'Audiencias', fam: 'paso' },
        { from: [768, 306], to: [1138, 306], pill: 'INSTANCIA ÚNICA → DIRECTO SCJM', fam: 'paso', memKey: true, color: '#9a6e14', quizQ: '¿Qué fuero NO tiene 2ª instancia ordinaria y salta directo a la SCJM?', quizOpts: ['Civil y Comercial', 'Fuero de Familia', 'Fuero Laboral', 'Fuero Concursal'], quizAns: 'Fuero Laboral', quizExp: 'El Fuero Laboral (12 Cámaras) actúa en instancia única: solo se recurre ante la SCJM.' },

        { from: [200, 474], to: [292, 474], pill: 'Sin acuerdo', fam: 'paso' },
        { from: [478, 474], to: [570, 474], pill: 'Juzgado', fam: 'paso' },
        { from: [768, 474], to: [860, 474], pill: 'Apela', fam: 'paso' },
        { from: [1046, 474], to: [1138, 474], pill: 'Recurso', fam: 'paso' }
      ],
      quizCards: [
        { nodeId: 'fa-2', q: '¿Cuál es el único de estos tres fueros que utiliza Iurix Flex?', opts: ['Civil Común', 'Fuero Laboral', 'Fuero de Familia', 'Los tres usan Flex'], ans: 'Fuero de Familia', exp: 'Civil y Laboral usan Iurix ADF; solo Familia usa Iurix Flex.' }
      ],
      flags: [],
      trap: 'Civil y Familia tienen 2ª instancia en Cámara (4 paradas), mientras Laboral pega el salto dorado directo desde la Cámara Laboral hasta la SCJM. Y solo Familia usa Iurix Flex.',
      pdfPage: 74
    }
  };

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

    Object.keys(PROCESSES).forEach(k => {
      const p = PROCESSES[k];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.proc = k;
      btn.className = p.group === 'twin' ? 'pill pill-twin' : 'pill';
      btn.innerHTML = (p.group === 'main' ? '<span class="proc-dot" style="background:' + p.dot + '"></span>' : '') + esc(p.label);
      btn.addEventListener('click', () => {
        stopQuiz(true);
        selectProcess(k);
      });
      (p.group === 'twin' ? pillsTwins : pillsMain).appendChild(btn);
    });

    function setInsOpen(open) {
      insOpen = open;
      procGrid.classList.toggle('inspector-collapsed', !open);
      procToggleIns.textContent = open ? '✕ Ocultar ficha' : '📋 Ficha';
      procToggleIns.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    procToggleIns.addEventListener('click', () => setInsOpen(!insOpen));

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

    function renderInspector(nodeObj) {
      const P = PROCESSES[currentProc];
      let html = '<div class="ins-top"><span class="ins-badge">' + esc(P.badge) + '</span><button type="button" class="ins-close" id="closeProcInsBtn" title="Ocultar ficha">✕</button></div>';
      if (nodeObj && nodeObj.info) {
        html += '<h2 class="ins-title">' + esc(nodeObj.title) + '</h2>';
        html += '<ul class="ins-list"><li><strong>' + esc(nodeObj.info[0]) + '</strong>' + esc(nodeObj.info[1]) + (nodeObj.info[2] ? '\n' + esc(nodeObj.info[2]) : '') + '</li></ul>';
      } else {
        html += '<h2 class="ins-title">' + esc(P.title) + '</h2>';
        html += '<ul class="ins-list"><li><strong>Cómo leer este recorrido</strong>Hacé clic en cualquier estación del diagrama para abrir sus detalles normativos y excepciones.</li></ul>';
      }
      html += '<div class="ins-trap"><b>⚡ Trampa clave de este proceso</b>' + esc(P.trap) + '</div>';
      html += '<div class="ins-links"><a href="' + PDF_M2 + '#page=' + P.pdfPage + '" target="_blank" rel="noopener">Abrir PDF M2 pág. ' + P.pdfPage + ' ↗</a><a href="hoja-de-oro.html#mod2">Hoja de Oro M2 ↗</a></div>';
      procInspector.innerHTML = html;
      const closeBtn = document.getElementById('closeProcInsBtn');
      if (closeBtn) closeBtn.addEventListener('click', () => setInsOpen(false));
    }

    function paintSVG() {
      const P = PROCESSES[currentProc];
      canvasHost.innerHTML = buildProcessSVG(currentProc, quiz);
      canvasHost.querySelectorAll('.proc-node').forEach(el => {
        el.addEventListener('click', (e) => {
          if (document.body.classList.contains('memory-mode') && e.target.closest('.mem-item')) return;
          const id = el.dataset.procNode;
          const nodeObj = (P.nodes || []).find(n => n.id === id);
          canvasHost.querySelectorAll('.proc-node').forEach(x => x.classList.toggle('selected', x === el));
          renderInspector(nodeObj);
          setInsOpen(true);
        });
      });
      if (typeof window.__updateStructureMemoryCounter === 'function') {
        window.__updateStructureMemoryCounter();
      }
    }

    function selectProcess(key) {
      currentProc = key;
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
      renderInspector(null);
      paintSVG();
    }

    // ==================== MICRO-EJERCICIO DE PLAZOS Y CLAVES (FLECHAS + ESTACIONES) ====================
    function stopQuiz(skipPaint) {
      quiz = { active: false, queue: [], pos: 0, activeKey: null, done: {}, ok: 0 };
      document.body.classList.remove('proc-quiz-on');
      procQuizBar.classList.add('hide');
      procQuizBar.classList.remove('state-ok', 'state-err');
      procQuizBtn.classList.remove('challenge-active');
      if (!skipPaint) paintSVG();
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

    function startQuiz() {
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
    }

    procQuizBtn.addEventListener('click', () => {
      if (quiz.active) stopQuiz();
      else startQuiz();
    });
    procQuizExit.addEventListener('click', stopQuiz);

    selectProcess('civil');
  }

  window.addEventListener('DOMContentLoaded', initProcessesTab);
})();
