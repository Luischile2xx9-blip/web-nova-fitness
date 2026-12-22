/**
 * ============================================================================
 * FUENTE ÚNICA DE VERDAD — NOVAFITNESS GYM (TILTIL, CHILE)
 * ============================================================================
 * Edita únicamente este archivo para actualizar planes, precios, horarios,
 * entrenador, datos bancarios, fotos locales en /public/galeria/ o FAQ.
 */

const WHATSAPP_NUMERO = '56983204902'

export function buildWhatsAppUrl(mensaje) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`
}

export const novaData = {
  marca: {
    nombre: 'NovaFitness GYM',
    nombreCorto: 'NovaFitness',
    lema: 'FUERZA • DISCIPLINA • CONSTANCIA',
    ciudadBadge: 'Tiltil, RM',
    logoUrl: '/logo-nova.png',
    logoAlt: 'Logo oficial de NovaFitness GYM',
    descripcionHero:
      'Tu espacio de entrenamiento en Tiltil con uso libre de máquinas, sin pago de matrícula y planes accesibles para entrenar a tu ritmo en un ambiente cómodo y seguro.',
  },

  beneficios: [
    'Uso libre de máquinas',
    'Sin pago de matrícula',
    'Ambiente cómodo y seguro',
    'Entrena a tu ritmo',
  ],

  navegacion: [
    { label: 'Planes', href: '#planes' },
    { label: 'Personalizado', href: '#personalizado' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Pagos', href: '#pagos' },
    { label: 'Ubicación', href: '#ubicacion' },
  ],

  contacto: {
    whatsappDisplay: '+56 9 8320 4902',
    whatsappNumero: WHATSAPP_NUMERO,
    whatsappGeneralUrl: buildWhatsAppUrl(
      'Hola NovaFitness GYM! Quiero hacer una consulta sobre inscripción y horarios en Tiltil.'
    ),
    instagramHandle: '@nova_fitnessgym',
    instagramUrl: 'https://www.instagram.com/nova_fitnessgym/',
    direccion: 'Barros Arana #620, Tiltil, Región Metropolitana, Chile',
    direccionCorta: 'Barros Arana #620, Tiltil',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Barros+Arana+620,+Tiltil,+Chile',
  },

  // --------------------------------------------------------------------------
  // PLANES Y PRECIOS (CLP) — EDITABLES
  // --------------------------------------------------------------------------
  planes: [
    {
      id: 'mensual',
      nombre: 'Plan Mensual',
      precio: '$35.000',
      periodo: '/ mes',
      subtexto: 'Acceso libre todo el mes, sin matrícula',
      destacado: false,
      etiqueta: null,
      detalles: [
        'Uso libre de máquinas y zona de pesas',
        'Sin pago de matrícula ni amarres',
        'Ideal para comenzar a tu ritmo',
      ],
      whatsappMensaje:
        'Hola NovaFitness GYM! Quiero inscribirme en el Plan Mensual ($35.000). ¿Me indican los pasos?',
    },
    {
      id: 'trimestral',
      nombre: 'Plan Trimestral',
      precio: '$95.000',
      periodo: 'por 3 meses',
      subtexto: 'Equivale a $31.667 / mes',
      destacado: false,
      etiqueta: 'Ahorra $10.000',
      detalles: [
        '3 meses continuos de acceso libre',
        'Sin pago de matrícula',
        'Excelente opción para crear hábito',
      ],
      whatsappMensaje:
        'Hola NovaFitness GYM! Quiero inscribirme en el Plan Trimestral ($95.000 - $31.667/mes). ¿Cómo procedo?',
    },
    {
      id: 'semestral',
      nombre: 'Plan Semestral',
      precio: '$170.000',
      periodo: 'por 6 meses',
      subtexto: 'Equivale a $28.333 / mes',
      destacado: true,
      etiqueta: 'Mejor Valor',
      detalles: [
        'El menor valor mensual del gimnasio',
        '6 meses de uso libre de máquinas',
        'Sin pago de matrícula · Ahorra $40.000',
      ],
      whatsappMensaje:
        'Hola NovaFitness GYM! Quiero inscribirme en el Plan Semestral Mejor Valor ($170.000 - $28.333/mes).',
    },
    {
      id: 'escolar',
      nombre: 'Plan Escolar',
      precio: '$25.000',
      periodo: '/ mes',
      subtexto: 'Con certificado de alumno regular',
      destacado: false,
      etiqueta: 'Estudiantes',
      detalles: [
        'Tarifa preferencial para escolares',
        'Uso libre de máquinas en horario vigente',
        'Presentar certificado de alumno regular',
      ],
      whatsappMensaje:
        'Hola NovaFitness GYM! Quiero inscribirme en el Plan Escolar ($25.000 con certificado de alumno regular).',
    },
    {
      id: 'universitario',
      nombre: 'Plan Universitario',
      precio: '$30.000',
      periodo: '/ mes',
      subtexto: 'Con certificado de alumno regular',
      destacado: false,
      etiqueta: 'Educación Superior',
      detalles: [
        'Tarifa preferencial para universitarios/IP/CFT',
        'Uso libre de máquinas sin matrícula',
        'Presentar certificado de alumno regular',
      ],
      whatsappMensaje:
        'Hola NovaFitness GYM! Quiero inscribirme en el Plan Universitario ($30.000 con certificado de alumno regular).',
    },
    {
      id: 'duplas',
      nombre: 'Promo Duplas / Parejas',
      precio: '$60.000',
      periodo: '2 personas / mes',
      subtexto: '$30.000 cada uno al inscribirse juntos',
      destacado: false,
      etiqueta: 'Promo 2x',
      detalles: [
        'Válido para 2 personas (pareja o amigos)',
        'Solo $30.000 por persona al mes',
        'Uso libre de máquinas sin matrícula',
      ],
      whatsappMensaje:
        'Hola NovaFitness GYM! Queremos inscribirnos en la Promo Duplas / Parejas (2 personas por $60.000 / $30.000 c/u).',
    },
  ],

  // --------------------------------------------------------------------------
  // ENTRENAMIENTO PERSONALIZADO — EDITABLE
  // --------------------------------------------------------------------------
  personalizado: {
    etiqueta: 'Acompañamiento 1 a 1',
    titulo: 'Entrenamiento Personalizado',
    precio: '$65.000',
    frecuencia: '12 sesiones al mes · 3 días a la semana',
    descripcion:
      'Planificación adaptada a tus objetivos (fuerza, recomposición corporal, técnica o acondicionamiento), con corrección de postura y seguimiento constante sesión a sesión.',
    // [EDITABLE] Datos del entrenador
    entrenador: {
      nombre: 'Bayron Rojas',
      titulo: 'Licenciado en Ciencias de la Actividad Física',
      notaEditable: 'Entrenador a cargo (dato editable en novaFitness.js)',
    },
    incluye: [
      '12 sesiones guiadas al mes (3 veces por semana)',
      'Evaluación inicial y planificación según tu objetivo',
      'Corrección técnica y progresión segura de cargas',
      'Acceso incluido a las máquinas durante tus sesiones',
    ],
    whatsappUrl: buildWhatsAppUrl(
      'Hola NovaFitness GYM! Me interesa el plan de Entrenamiento Personalizado ($65.000 · 12 sesiones al mes) con Bayron Rojas. ¿Qué cupos y horarios tienen disponibles?'
    ),
  },

  // --------------------------------------------------------------------------
  // GALERÍA LOCAL (/public/galeria/) — CERO IMÁGENES EXTERNAS
  // --------------------------------------------------------------------------
  // Guarda las fotos reales en /public/galeria/ y pega aquí su ruta local,
  // por ejemplo: '/galeria/maquinas.jpg'. Mientras `imagen` sea "", se muestra
  // una tarjeta oscura elegante lista para reemplazar.
  galeria: [
    {
      id: 'maquinas',
      titulo: 'Zona de Máquinas',
      subtitulo: 'Equipamiento de uso libre',
      archivoSugerido: '/galeria/maquinas.jpg',
      imagen: '',
    },
    {
      id: 'pesas',
      titulo: 'Peso Libre y Mancuernas',
      subtitulo: 'Fuerza y musculación',
      archivoSugerido: '/galeria/peso-libre.jpg',
      imagen: '',
    },
    {
      id: 'cardio',
      titulo: 'Zona Funcional y Cardio',
      subtitulo: 'Acondicionamiento físico',
      archivoSugerido: '/galeria/cardio.jpg',
      imagen: '',
    },
    {
      id: 'ambiente',
      titulo: 'Espacio NovaFitness',
      subtitulo: 'Ambiente cómodo y seguro en Tiltil',
      archivoSugerido: '/galeria/espacio.jpg',
      imagen: '',
    },
  ],

  // --------------------------------------------------------------------------
  // PAGOS — DATOS DE TRANSFERENCIA OFICIALES
  // --------------------------------------------------------------------------
  pagos: {
    transferencia: {
      titular: 'Nova Fitness Gym SpA',
      rut: '78.352.241-1',
      banco: 'Mercado Pago',
      tipoCuenta: 'Cuenta Vista',
      numeroCuenta: '1079784808',
    },
    whatsappComprobanteUrl: buildWhatsAppUrl(
      'Hola NovaFitness GYM! Adjunto mi comprobante de transferencia para activar mi plan.'
    ),
    presencial: {
      titulo: 'Pago presencial en recepción',
      descripcion:
        'Puedes inscribirte y pagar directamente al llegar al gimnasio en Barros Arana #620, Tiltil, durante nuestros horarios de atención.',
      detalles: [
        'Activación inmediata en recepción',
        'Sin cobro de matrícula',
        'Consulta en recepción por medios de pago vigentes (efectivo / transferencia)',
      ],
    },
  },

  // --------------------------------------------------------------------------
  // HORARIOS DE ATENCIÓN
  // --------------------------------------------------------------------------
  // Cierre confirmado a las 23:00 hrs. Las horas de apertura (mañana, tarde o
  // sábado) se pueden ajustar fácilmente en este bloque sin tocar los componentes.
  horarios: {
    bloques: [
      {
        dia: 'Lunes a Viernes — Mañana',
        hora: '06:00 a 13:00 hrs',
        estado: 'abierto',
      },
      {
        dia: 'Lunes a Viernes — Cierre mediodía',
        hora: '13:00 a 15:00 hrs',
        estado: 'pausa',
      },
      {
        dia: 'Lunes a Viernes — Tarde / Noche',
        hora: '16:00 a 23:00 hrs',
        estado: 'abierto',
      },
      {
        dia: 'Sábado',
        hora: '09:00 a 13:00 hrs',
        estado: 'abierto',
      },
      {
        dia: 'Domingo',
        hora: 'Cerrado',
        estado: 'cerrado',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // PREGUNTAS FRECUENTES (FAQ) — EDITABLES
  // --------------------------------------------------------------------------
  faq: [
    {
      pregunta: '¿Se paga matrícula al inscribirse?',
      respuesta:
        'No. En NovaFitness GYM no cobramos matrícula en ninguno de nuestros planes. Solo pagas el valor del plan que elijas.',
    },
    {
      pregunta: '¿Qué necesito para acceder al Plan Escolar o Universitario?',
      respuesta:
        'Solo debes presentar tu certificado de alumno regular vigente al momento de inscribirte por WhatsApp o en recepción.',
    },
    {
      pregunta: '¿Cómo funciona la Promo Duplas / Parejas?',
      respuesta:
        'Inscribiéndose dos personas juntas (pareja, amigos o familiares) pagan $60.000 en total por el mes ($30.000 cada uno), con uso libre de máquinas y sin matrícula.',
    },
    {
      pregunta: '¿Qué incluye el Entrenamiento Personalizado?',
      respuesta:
        'Incluye 12 sesiones al mes (3 días a la semana) con seguimiento guiado y planificación personalizada junto a nuestro entrenador, por $65.000 mensuales.',
    },
    {
      pregunta: '¿Cómo confirmo mi cupo si pago por transferencia?',
      respuesta:
        'Realizas la transferencia usando los datos de la sección de Pagos y envías el comprobante directo a nuestro WhatsApp (+56 9 8320 4902) indicando tu nombre y el plan elegido.',
    },
  ],
}
