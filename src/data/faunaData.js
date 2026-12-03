export const SPECIES_CATEGORIES = [
  { id: 'all', label: 'Todas' },
  { id: 'aves', label: 'Aves' },
  { id: 'primates', label: 'Primates' },
  { id: 'reptiles', label: 'Tortugas y Reptiles' },
  { id: 'mamiferos', label: 'Mamíferos y Acuáticos' },
]

export const TRAFFICKING_GALLERY = [
  {
    id: 'rescate',
    image: '/images/rescate-cautiverio.jpg',
    alt: 'Mono araña rescatado del tráfico ilegal de fauna silvestre en rehabilitación',
    badge: 'Rescate del tráfico ilegal',
    title: 'Víctimas del comercio clandestino',
    description:
      'Crías de primates y otros mamíferos son separadas de sus madres para ser vendidas ilegalmente; las que sobreviven requieren años de rehabilitación.',
  },
  {
    id: 'cautiverio',
    image: '/images/loro-cautiverio.jpg',
    alt: 'Loro amazónico en cautiverio doméstico',
    badge: 'Mascotismo ilegal',
    title: 'Aves privadas de su libertad',
    description:
      'Loros y guacamayos capturados terminan en jaulas o patios domésticos, sufriendo estrés crónico y pérdida de su función en el bosque.',
  },
  {
    id: 'loreto-contexto',
    image: '/images/belen-iquitos.jpg',
    alt: 'Zona comercial y fluvial de Belén en Iquitos, Loreto',
    badge: 'Contexto en Loreto',
    title: 'Vigilancia en puertos y mercados',
    description:
      'En rutas fluviales y zonas de comercio como Belén (Iquitos), la denuncia ciudadana es clave para que SERFOR, GERFOR y la PNP actúen a tiempo.',
  },
]

export const PROBLEM_CARDS = [
  {
    id: 'impacto-ecologico',
    image: '/images/impacto-ecologico.jpg',
    imageAlt: 'Bosque amazónico en la región Loreto, Perú',
    tag: 'Impacto Ecológico',
    title: 'Bosques sin regeneración natural',
    description:
      'Cuando extraen aves, primates y tortugas de los bosques de Loreto, se interrumpe la dispersión de semillas, se pierde control natural de plagas y se debilita toda la cadena trófica amazónica.',
  },
  {
    id: 'cadena-sufrimiento',
    image: '/images/cadena-sufrimiento.jpg',
    imageAlt: 'Aves silvestres hacinadas en jaulas para comercio ilegal',
    tag: 'Cadena de Sufrimiento',
    title: 'Alta mortalidad en captura y traslado',
    description:
      'Los animales capturados viajan hacinados en cajas, sacos o embarcaciones sin agua ni ventilación; una gran parte muere antes de llegar a mercados o viviendas.',
  },
]

export const LEGAL_FRAMEWORK = {
  title: 'Marco legal en el Perú',
  subtitle:
    'La legislación peruana protege la fauna silvestre y sanciona administrativa y penalmente toda la cadena del tráfico ilícito.',
  laws: [
    {
      badge: 'Ley N.º 29763',
      heading: 'Ley Forestal y de Fauna Silvestre',
      detail:
        'Regula el aprovechamiento sostenible, establece los permisos oficiales y fija sanciones administrativas y decomisos frente a la extracción o tenencia sin autorización.',
    },
    {
      badge: 'Código Penal · Art. 308',
      heading: '3 a 5 años de prisión y multas',
      detail:
        'Sanciona con pena privativa de libertad y 180 a 400 días-multa a quien adquiera, venda, transporte, almacene, importe o exporte fauna silvestre sin permiso válido.',
    },
    {
      badge: 'Código Penal · Art. 309',
      heading: '4 a 7 años en formas agravadas',
      detail:
        'La pena aumenta cuando las especies están protegidas o en peligro de extinción, o cuando provienen de Áreas Naturales Protegidas o territorios comunales.',
    },
  ],
}

export const SPECIES_LIST = [
  {
    id: 'guacamayo',
    category: 'aves',
    categoryLabel: 'Aves',
    image: '/images/guacamayo.jpg',
    imageAlt: 'Pareja de guacamayos rojos amazónicos en libertad',
    name: 'Guacamayos y Loros Amazónicos',
    scientific: 'Ara macao / Amazona spp.',
    status: 'Alta demanda ilegal',
    statusLevel: 'danger',
    ecologicalRole: 'Dispersores clave de semillas en el dosel amazónico.',
    whyNotPet:
      'Necesitan volar kilómetros en bandada cada día. En jaulas sufren estrés crónico, picaje (automutilación) y pérdida de plumaje.',
  },
  {
    id: 'tucan',
    category: 'aves',
    categoryLabel: 'Aves',
    image: '/images/tucan.jpg',
    imageAlt: 'Tucán amazónico de garganta blanca',
    name: 'Tucanes Amazónicos',
    scientific: 'Ramphastos tucanus',
    status: 'Comercio ilícito',
    statusLevel: 'warn',
    ecologicalRole: 'Regeneran árboles frutales al esparcir semillas intactas.',
    whyNotPet:
      'Su dieta frugívora especializada es casi imposible de replicar en cautiverio, causándoles enfermedades hepáticas graves.',
  },
  {
    id: 'monos',
    category: 'primates',
    categoryLabel: 'Primates',
    image: '/images/maquisapa.jpg',
    imageAlt: 'Mono maquisapa peruano (Ateles chamek)',
    name: 'Monos Maquisapa, Pichico y Fraile',
    scientific: 'Ateles chamek / Leontocebus / Saimiri',
    status: 'Vulnerable / En peligro',
    statusLevel: 'danger',
    ecologicalRole: 'Controlan insectos y mantienen la diversidad vegetal del bosque.',
    whyNotPet:
      'Para capturar una cría suelen matar a la madre. Al madurar desarrollan conductas agresivas por frustración y pueden transmitir zoonosis.',
  },
  {
    id: 'perezoso',
    category: 'mamiferos',
    categoryLabel: 'Mamíferos',
    image: '/images/perezoso.jpg',
    imageAlt: 'Perezoso de tres dedos (Bradypus variegatus)',
    name: 'Perezoso de Tres Dedos',
    scientific: 'Bradypus variegatus',
    status: 'Explotado en turismo',
    statusLevel: 'danger',
    ecologicalRole: 'Habita las copas de los árboles y sostiene microecosistemas en su pelaje.',
    whyNotPet:
      'Ser manipulado para fotos turísticas le provoca estrés extremo y alteraciones cardíacas; fuera de su árbol suele morir por desnutrición.',
  },
  {
    id: 'taricaya',
    category: 'reptiles',
    categoryLabel: 'Tortugas y Reptiles',
    image: '/images/taricaya.jpg',
    imageAlt: 'Tortuga taricaya amazónica (Podocnemis unifilis)',
    name: 'Tortuga Taricaya y Motelo',
    scientific: 'Podocnemis unifilis / Chelonoidis denticulatus',
    status: 'Protección especial',
    statusLevel: 'warn',
    ecologicalRole: 'Limpian cuerpos de agua y dispersan semillas en bosques inundables.',
    whyNotPet:
      'El saqueo de huevos y la retención en recipientes pequeños impide su crecimiento normal y diezma sus poblaciones en ríos de Loreto.',
  },
  {
    id: 'manati',
    category: 'mamiferos',
    categoryLabel: 'Mamíferos Acuáticos',
    image: '/images/manati-iquitos.jpg',
    imageAlt: 'Manatí amazónico en rehabilitación en Iquitos, Loreto',
    name: 'Manatí Amazónico',
    scientific: 'Trichechus inunguis',
    status: 'Especie amenazada',
    statusLevel: 'danger',
    ecologicalRole: 'Regula la vegetación acuática en cochas y ríos amazónicos.',
    whyNotPet:
      'Las crías quedan huérfanas por caza ilegal y requieren rehabilitación especializada en centros autorizados de Loreto.',
  },
]

export const PREVENTION_CITIZENS = [
  'No compres ni aceptes animales silvestres como regalo o mascota, aunque sean crías.',
  'Rechaza la venta ilegal de fauna en mercados, puertos fluviales y grupos de redes sociales.',
  'Evita artesanías elaboradas con partes de animales silvestres protegidos (plumas, pieles, dientes o caparazones), respetando y valorando la artesanía cultural sostenible de Loreto.',
  'Comparte información verificada en tu colegio, universidad, barrio o comunidad.',
]

export const PREVENTION_TOURISTS = [
  'Tómate fotografías manteniendo distancia, sin tocar, manipular ni sacar de su hábitat a los animales.',
  'Elige operadores y albergues que promuevan la observación responsable de fauna en libertad.',
  'Evita consumir platos elaborados con especies protegidas o en peligro de extinción.',
  'Reporta de inmediato si presencias exhibición abusiva o venta ilícita durante tu recorrido.',
]

export const RESCUE_CENTERS = [
  {
    id: 'crea',
    name: 'Centro de Rescate Amazónico (CREA)',
    subtitle: 'Carretera Iquitos–Nauta · San Juan Bautista, Loreto',
    type: 'Centro de Rescate y Rehabilitación Autorizado',
    description:
      'Institución referente en Loreto dedicada al rescate, atención veterinaria, rehabilitación y liberación de manatíes amazónicos y fauna silvestre decomisada.',
    highlights: [
      'Coordinación directa con GERFOR Loreto para custodia de fauna rescatada.',
      'Rehabilitación especializada de manatíes amazónicos, primates, perezosos y tortugas.',
      'Programas de educación ambiental para estudiantes y visitantes en Iquitos.',
    ],
    lat: -3.81817,
    lng: -73.32096,
  },
  {
    id: 'gerfor',
    name: 'GERFOR Loreto — Control y Custodia',
    subtitle: 'Av. José Abelardo Quiñones Km 1.5 · Belén, Iquitos',
    type: 'Autoridad Regional Forestal y de Fauna Silvestre',
    description:
      'Entidad del Gobierno Regional de Loreto encargada de atender denuncias regionales, realizar operativos de control y derivar especímenes rescatados.',
    highlights: [
      'Recepción de alertas regionales al +51 929 970 825 (#CuidaTuFauna).',
      'Evaluación biológica inicial y traslado legal hacia centros de rescate autorizados.',
      'Fiscalización en puertos, mercados y carreteras de la región Loreto.',
    ],
    lat: -3.76491,
    lng: -73.25921,
  },
  {
    id: 'quistococha',
    name: 'Complejo de Conservación Quistococha',
    subtitle: 'Carretera Iquitos–Nauta Km 6.5 · San Juan Bautista, Loreto',
    type: 'Zona de Conservación y Refugio Regional',
    description:
      'Área natural y parque regional en Iquitos que alberga fauna amazónica bajo manejo y educación ambiental para la ciudadanía y turistas.',
    highlights: [
      'Espacio educativo sobre biodiversidad amazónica de Loreto.',
      'Observación controlada de especies nativas sin extracción de su entorno.',
      'Articulación con campañas regionales de sensibilización ambiental.',
    ],
    lat: -3.78676,
    lng: -73.29979,
  },
]

export const OFFICIAL_CHANNELS = [
  {
    name: 'Alerta SERFOR (Nacional)',
    detail: 'WhatsApp oficial (solo mensajes con foto, video y ubicación): 947 588 269',
    linkLabel: 'Abrir WhatsApp Alerta SERFOR',
    href: 'https://wa.me/51947588269',
    secondaryLabel: 'Plataforma web Alerta SERFOR',
    secondaryHref: 'https://appweb.serfor.gob.pe/alertaserfor/',
  },
  {
    name: 'GERFOR Loreto — #CuidaTuFauna',
    detail: 'Canal regional de alerta y fiscalización forestal y de fauna: +51 929 970 825',
    linkLabel: 'Llamar o escribir a GERFOR',
    href: 'tel:+51929970825',
    secondaryLabel: 'Correo: gerfor@regionloreto.gob.pe',
    secondaryHref: 'mailto:gerfor@regionloreto.gob.pe',
  },
  {
    name: 'Policía Ecológica PNP y FEMA',
    detail:
      'Central de Emergencias PNP: 105 · Fiscalías Especializadas en Materia Ambiental (Ministerio Público) para operativos y denuncias penales.',
    linkLabel: 'Llamar al 105 (Emergencia PNP)',
    href: 'tel:105',
  },
]
