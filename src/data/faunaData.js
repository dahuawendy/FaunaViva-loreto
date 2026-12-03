export const SPECIES_CATEGORIES = {
  es: [
    { id: 'all', label: 'Todas' },
    { id: 'aves', label: 'Aves' },
    { id: 'primates', label: 'Primates' },
    { id: 'reptiles', label: 'Tortugas y Reptiles' },
    { id: 'mamiferos', label: 'Mamíferos y Acuáticos' },
  ],
  en: [
    { id: 'all', label: 'All' },
    { id: 'aves', label: 'Birds' },
    { id: 'primates', label: 'Primates' },
    { id: 'reptiles', label: 'Turtles & Reptiles' },
    { id: 'mamiferos', label: 'Mammals & Aquatic' },
  ],
}

export const TRAFFICKING_GALLERY = {
  es: [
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
  ],
  en: [
    {
      id: 'rescate',
      image: '/images/rescate-cautiverio.jpg',
      alt: 'Spider monkey rescued from illegal wildlife trafficking under rehabilitation',
      badge: 'Trafficking rescue',
      title: 'Victims of illegal trade',
      description:
        'Infant primates and other mammals are separated from their mothers to be sold illegally; survivors require years of rehabilitation.',
    },
    {
      id: 'cautiverio',
      image: '/images/loro-cautiverio.jpg',
      alt: 'Amazon parrot kept in domestic captivity',
      badge: 'Illegal pet trade',
      title: 'Birds deprived of freedom',
      description:
        'Captured parrots and macaws end up in cages or backyards, suffering chronic stress while losing their vital role in the forest.',
    },
    {
      id: 'loreto-contexto',
      image: '/images/belen-iquitos.jpg',
      alt: 'Commercial and riverfront area of Belen in Iquitos, Loreto',
      badge: 'Loreto context',
      title: 'Surveillance at ports and markets',
      description:
        'Along river routes and market zones like Belén (Iquitos), citizen reporting is vital so SERFOR, GERFOR, and the police can intervene in time.',
    },
  ],
}

export const PROBLEM_CARDS = {
  es: [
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
  ],
  en: [
    {
      id: 'impacto-ecologico',
      image: '/images/impacto-ecologico.jpg',
      imageAlt: 'Amazon rainforest in the Loreto region, Peru',
      tag: 'Ecological Impact',
      title: 'Forests without natural regeneration',
      description:
        'When birds, primates, and turtles are extracted from Loreto forests, seed dispersal stops, natural pest control collapses, and the entire Amazonian food web weakens.',
    },
    {
      id: 'cadena-sufrimiento',
      image: '/images/cadena-sufrimiento.jpg',
      imageAlt: 'Wild birds crowded in cages for illegal trade',
      tag: 'Chain of Suffering',
      title: 'High mortality during capture and transit',
      description:
        'Captured animals are transported crowded inside boxes, sacks, or boats without water or ventilation; many die before reaching markets or homes.',
    },
  ],
}

export const LEGAL_FRAMEWORK = {
  es: {
    eyebrow: 'Protección Jurídica',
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
  },
  en: {
    eyebrow: 'Legal Protection',
    title: 'Legal framework in Peru',
    subtitle:
      'Peruvian law protects wild fauna and imposes administrative and criminal penalties across the entire illegal trafficking chain.',
    laws: [
      {
        badge: 'Law No. 29763',
        heading: 'Forestry and Wildlife Law',
        detail:
          'Regulates sustainable management, establishes official permits, and enforces administrative fines and confiscations for unauthorized extraction or possession.',
      },
      {
        badge: 'Penal Code · Art. 308',
        heading: '3 to 5 years in prison and fines',
        detail:
          'Punishes anyone who buys, sells, transports, stores, imports, or exports wildlife without a valid permit with imprisonment and 180 to 400 day-fines.',
      },
      {
        badge: 'Penal Code · Art. 309',
        heading: '4 to 7 years for aggravated offenses',
        detail:
          'Sentences increase when species are protected or endangered, or when extracted from Protected Natural Areas or indigenous/community territories.',
      },
    ],
  },
}

export const SPECIES_LIST = {
  es: [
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
  ],
  en: [
    {
      id: 'guacamayo',
      category: 'aves',
      categoryLabel: 'Birds',
      image: '/images/guacamayo.jpg',
      imageAlt: 'Pair of wild scarlet macaws in the Amazon',
      name: 'Amazon Macaws & Parrots',
      scientific: 'Ara macao / Amazona spp.',
      status: 'High illegal demand',
      statusLevel: 'danger',
      ecologicalRole: 'Key seed dispersers across the Amazon canopy.',
      whyNotPet:
        'They need to fly miles in flocks every day. In cages they suffer chronic stress, feather plucking, and severe depression.',
    },
    {
      id: 'tucan',
      category: 'aves',
      categoryLabel: 'Birds',
      image: '/images/tucan.jpg',
      imageAlt: 'White-throated Amazon toucan',
      name: 'Amazon Toucans',
      scientific: 'Ramphastos tucanus',
      status: 'Illegal trade',
      statusLevel: 'warn',
      ecologicalRole: 'Regenerate fruit trees by dispersing intact seeds.',
      whyNotPet:
        'Their specialized fruit-based diet is nearly impossible to replicate in captivity, leading to severe liver disease.',
    },
    {
      id: 'monos',
      category: 'primates',
      categoryLabel: 'Primates',
      image: '/images/maquisapa.jpg',
      imageAlt: 'Peruvian spider monkey (Ateles chamek)',
      name: 'Spider, Tamarin & Squirrel Monkeys',
      scientific: 'Ateles chamek / Leontocebus / Saimiri',
      status: 'Vulnerable / Endangered',
      statusLevel: 'danger',
      ecologicalRole: 'Control insect populations and maintain forest plant diversity.',
      whyNotPet:
        'Poachers often kill mothers to take infants. As they mature, frustration causes aggression and risk of zoonotic diseases.',
    },
    {
      id: 'perezoso',
      category: 'mamiferos',
      categoryLabel: 'Mammals',
      image: '/images/perezoso.jpg',
      imageAlt: 'Brown-throated three-toed sloth',
      name: 'Three-Toed Sloth',
      scientific: 'Bradypus variegatus',
      status: 'Exploited in tourism',
      statusLevel: 'danger',
      ecologicalRole: 'Lives in forest canopies and hosts unique micro-ecosystems in its fur.',
      whyNotPet:
        'Being handled for tourist photos causes extreme stress and heart strain; away from its trees it quickly suffers malnutrition.',
    },
    {
      id: 'taricaya',
      category: 'reptiles',
      categoryLabel: 'Turtles & Reptiles',
      image: '/images/taricaya.jpg',
      imageAlt: 'Yellow-spotted river turtle (Podocnemis unifilis)',
      name: 'Taricaya & Yellow-Footed Tortoise',
      scientific: 'Podocnemis unifilis / Chelonoidis denticulatus',
      status: 'Special protection',
      statusLevel: 'warn',
      ecologicalRole: 'Keep waterways healthy and disperse seeds in flooded forests.',
      whyNotPet:
        'Egg poaching and confinement in small tubs stunt their growth and deplete river populations across Loreto.',
    },
    {
      id: 'manati',
      category: 'mamiferos',
      categoryLabel: 'Aquatic Mammals',
      image: '/images/manati-iquitos.jpg',
      imageAlt: 'Amazonian manatee under rehabilitation in Iquitos, Loreto',
      name: 'Amazonian Manatee',
      scientific: 'Trichechus inunguis',
      status: 'Threatened species',
      statusLevel: 'danger',
      ecologicalRole: 'Regulates aquatic vegetation in oxbow lakes and Amazonian rivers.',
      whyNotPet:
        'Calves orphaned by illegal hunting require specialized veterinary care at authorized rescue centers in Loreto.',
    },
  ],
}

export const PREVENTION_CITIZENS = {
  es: [
    'No compres ni aceptes animales silvestres como regalo o mascota, aunque sean crías.',
    'Rechaza la venta ilegal de fauna en mercados, puertos fluviales y grupos de redes sociales.',
    'Evita artesanías elaboradas con partes de animales silvestres protegidos (plumas, pieles, dientes o caparazones), respetando y valorando la artesanía cultural sostenible de Loreto.',
    'Comparte información verificada en tu colegio, universidad, barrio o comunidad.',
  ],
  en: [
    'Do not buy or accept wild animals as gifts or pets, even if they are infants.',
    'Reject illegal wildlife sales at markets, river ports, and social media groups.',
    'Avoid crafts made from parts of protected wild animals (feathers, pelts, teeth, or shells), while respecting and valuing Loreto’s sustainable cultural crafts.',
    'Share verified educational information at your school, university, neighborhood, or community.',
  ],
}

export const PREVENTION_TOURISTS = {
  es: [
    'Tómate fotografías manteniendo distancia, sin tocar, manipular ni sacar de su hábitat a los animales.',
    'Elige operadores y albergues que promuevan la observación responsable de fauna en libertad.',
    'Evita consumir platos elaborados con especies protegidas o en peligro de extinción.',
    'Reporta de inmediato si presencias exhibición abusiva o venta ilícita durante tu recorrido.',
  ],
  en: [
    'Take photographs while keeping a safe distance—never touch, handle, or remove animals from their habitat.',
    'Choose tour operators and lodges that practice responsible wildlife observation in the wild.',
    'Avoid eating dishes prepared with protected or endangered species.',
    'Report immediately if you witness abusive display or illegal sale during your trip.',
  ],
}

export const RESCUE_CENTERS = {
  es: [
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
  ],
  en: [
    {
      id: 'crea',
      name: 'Amazon Rescue Center (CREA)',
      subtitle: 'Iquitos–Nauta Highway · San Juan Bautista, Loreto',
      type: 'Authorized Rescue & Rehabilitation Center',
      description:
        'Leading non-profit center in Loreto dedicated to rescuing, treating, rehabilitating, and releasing Amazonian manatees and confiscated wildlife.',
      highlights: [
        'Direct coordination with GERFOR Loreto for custody of rescued fauna.',
        'Specialized rehabilitation for Amazonian manatees, primates, sloths, and turtles.',
        'Environmental education programs for local students and visitors in Iquitos.',
      ],
      lat: -3.81817,
      lng: -73.32096,
    },
    {
      id: 'gerfor',
      name: 'GERFOR Loreto — Control & Custody',
      subtitle: 'Av. José Abelardo Quiñones Km 1.5 · Belén, Iquitos',
      type: 'Regional Forestry & Wildlife Authority',
      description:
        'Loreto Regional Government authority handling regional reports, control operations, and legal transfer of rescued wildlife.',
      highlights: [
        'Regional wildlife alert hotline: +51 929 970 825 (#CuidaTuFauna).',
        'Initial veterinary assessment and legal transfer to authorized rescue centers.',
        'Inspections at river ports, markets, and roads across Loreto.',
      ],
      lat: -3.76491,
      lng: -73.25921,
    },
    {
      id: 'quistococha',
      name: 'Quistococha Conservation Complex',
      subtitle: 'Iquitos–Nauta Highway Km 6.5 · San Juan Bautista, Loreto',
      type: 'Regional Conservation & Refuge Area',
      description:
        'Natural reserve and regional park in Iquitos caring for native Amazonian species with public environmental education.',
      highlights: [
        'Educational space focused on Loreto’s Amazonian biodiversity.',
        'Responsible observation of native fauna without habitat extraction.',
        'Supports regional environmental awareness campaigns.',
      ],
      lat: -3.78676,
      lng: -73.29979,
    },
  ],
}

export const OFFICIAL_CHANNELS = {
  es: [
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
  ],
  en: [
    {
      name: 'Alerta SERFOR (National)',
      detail: 'Official WhatsApp (text messages with photo, video & location only): 947 588 269',
      linkLabel: 'Open Alerta SERFOR WhatsApp',
      href: 'https://wa.me/51947588269',
      secondaryLabel: 'Alerta SERFOR Web Portal',
      secondaryHref: 'https://appweb.serfor.gob.pe/alertaserfor/',
    },
    {
      name: 'GERFOR Loreto — #CuidaTuFauna',
      detail: 'Regional forestry & wildlife enforcement hotline: +51 929 970 825',
      linkLabel: 'Call GERFOR Loreto',
      href: 'tel:+51929970825',
      secondaryLabel: 'Email: gerfor@regionloreto.gob.pe',
      secondaryHref: 'mailto:gerfor@regionloreto.gob.pe',
    },
    {
      name: 'Ecological Police (PNP) & FEMA',
      detail:
        'PNP Emergency Line: 105 · Specialized Environmental Prosecutors (Ministerio Público) for raids and criminal prosecution.',
      linkLabel: 'Call 105 (PNP Emergency)',
      href: 'tel:105',
    },
  ],
}

export const UI_TEXT = {
  es: {
    nav: {
      problem: 'El Problema',
      species: 'Especies',
      legal: 'Marco Legal',
      prevent: 'Prevención',
      help: 'Centros y Canales',
      alertBtn: 'Alerta Anónima',
      translatorLabel: 'Traductor:',
      mobileProblem: 'El Problema en Loreto',
      mobileSpecies: 'Guía de Identificación',
      mobileLegal: 'Marco Legal en Perú',
      mobilePrevent: 'Prevención y Educación',
      mobileHelp: 'Centros y Canales',
      mobileAlert: 'Reportar de forma anónima',
    },
    hero: {
      badge: 'Amazonía Peruana · Región Loreto',
      title: 'Tecnología que protege, conciencia que libera',
      lead: 'El tráfico ilegal de fauna silvestre amenaza la biodiversidad de Loreto y condena a aves, primates, tortugas y manatíes al cautiverio. Infórmate, reconoce las especies vulnerables y reporta de manera segura.',
      ctaPrimary: 'Conoce cómo ayudar',
      ctaAlert: 'Alerta / Reporte Anónimo',
      photoAlt: 'Mono araña rescatado del tráfico ilegal de fauna silvestre en rehabilitación',
      photoTitle: 'Rescatado del tráfico ilegal de fauna silvestre',
      photoDesc:
        'Cada denuncia anónima oportuna ayuda a rescatar especies amazónicas para rehabilitarlas y proteger su hábitat.',
    },
    problem: {
      eyebrow: 'Dar a conocer',
      title: 'La realidad del tráfico ilegal de fauna en Loreto',
      subtitle:
        'Detrás de cada animal vendido como mascota o exhibido ilegalmente existe captura clandestina, maltrato y pérdida irreversible para nuestros bosques amazónicos.',
    },
    species: {
      eyebrow: 'Identificar',
      title: 'Guía de especies vulnerables en Loreto',
      subtitle:
        'Conoce qué especies sufren mayor presión por el comercio ilícito y por qué nunca deben vivir como mascotas.',
      searchPlaceholder: 'Buscar especie (ej. taricaya, loro)...',
      empty: 'No se encontraron especies con ese filtro. Prueba limpiar la búsqueda.',
      whyNotPetLabel: 'Por qué no es mascota:',
      roleLabel: 'Rol ecológico:',
    },
    prevention: {
      eyebrow: 'Prevenir',
      title: 'Educación y buenas prácticas para ciudadanos y turistas',
      subtitle:
        'Acciones concretas y responsables para convivir con la biodiversidad amazónica de Loreto respetando la fauna silvestre y las tradiciones locales sostenibles.',
      citizensTitle: 'Para ciudadanos de Loreto',
      touristsTitle: 'Para turistas y visitantes',
    },
    help: {
      eyebrow: 'Cómo ayudar mediante la web',
      title: 'Alerta anónima, canales oficiales y centros de rescate en Loreto',
      subtitle:
        'Reporta casos de venta ilegal, tenencia ilícita o animales silvestres en peligro y ubica los canales y centros autorizados en la región.',
      formTitle: 'Alerta / Reporte Anónimo',
      formSubtitle:
        'No solicitamos tu nombre ni DNI. Prepara tu reporte para enviarlo por mensaje a Alerta SERFOR.',
      caseTypeLabel: 'Tipo de situación',
      caseTypes: [
        'Venta ilegal en mercado o vía pública',
        'Venta por redes sociales / internet',
        'Tenencia ilegal en vivienda o local turístico',
        'Animal silvestre herido o desorientado',
      ],
      speciesLabel: 'Especie o descripción breve',
      speciesPlaceholder: 'Ej. 2 loros en jaula / mono pichico',
      locationLabel: 'Ubicación en Loreto',
      locationPlaceholder: 'Ej. Mercado Belén, distrito...',
      gpsBtn: 'GPS',
      gpsLoading: 'Buscando...',
      gpsReady: 'Listo',
      gpsUnsupported: 'Tu navegador no admite geolocalización. Escribe la dirección manualmente.',
      gpsDenied: 'No se pudo obtener el GPS. Ingresa la dirección manualmente.',
      gpsNoAddress:
        'No se pudo traducir la ubicación a una dirección exacta. Escríbela manualmente.',
      notesLabel: 'Detalles adicionales (opcional)',
      notesPlaceholder: 'Horario, puesto o referencia (adjunta foto en WA)',
      submitBtn: 'ENVIAR A SERFOR 947 588 269',
      channelsTitle: 'Canales oficiales de denuncia',
      channelsSubtitle:
        'Comunícate directamente con las autoridades competentes en Loreto y a nivel nacional.',
      centersTitle: 'Directorio de centros de rescate y mapa en Loreto',
      centersSubtitle:
        'Haz clic en un centro del directorio para desplegar su información detallada y ubicarlo exactamente en el mapa.',
      mapHint:
        'Ningún centro seleccionado aún. Selecciona uno de los centros arriba (o toca un marcador naranja en el mapa) para ver su ficha y ubicación exacta.',
    },
    footer: {
      desc: 'Tecnología que protege, conciencia que libera. Espacio dedicado a la protección de la fauna silvestre amazónica, pensado como una guía de conocimiento y aprendizaje continuo para ciudadanos, estudiantes y turistas en Loreto, Perú.',
      linksTitle: 'Enlaces rápidos',
      emergencyTitle: 'Emergencia ambiental',
      copyright:
        '© 2026 FaunaViva Loreto · Proyecto educativo y de impacto social para la Amazonía.',
    },
    floatingReport: '🚨 Reportar',
  },
  en: {
    nav: {
      problem: 'The Problem',
      species: 'Species',
      legal: 'Legal Framework',
      prevent: 'Prevention',
      help: 'Centers & Channels',
      alertBtn: 'Anonymous Alert',
      translatorLabel: 'Translator:',
      mobileProblem: 'The Problem in Loreto',
      mobileSpecies: 'Species Identification Guide',
      mobileLegal: 'Legal Framework in Peru',
      mobilePrevent: 'Prevention & Education',
      mobileHelp: 'Centers & Channels',
      mobileAlert: 'Report anonymously',
    },
    hero: {
      badge: 'Peruvian Amazon · Loreto Region',
      title: 'Technology that protects, awareness that frees',
      lead: 'Illegal wildlife trafficking threatens Loreto’s biodiversity and condemns birds, primates, turtles, and manatees to captivity. Learn, identify vulnerable species, and report safely.',
      ctaPrimary: 'Learn how to help',
      ctaAlert: 'Anonymous Alert / Report',
      photoAlt: 'Spider monkey rescued from illegal wildlife trafficking under rehabilitation',
      photoTitle: 'Rescued from illegal wildlife trafficking',
      photoDesc:
        'Every timely anonymous report helps rescue Amazonian species for rehabilitation and protects their natural habitat.',
    },
    problem: {
      eyebrow: 'Raise awareness',
      title: 'The reality of illegal wildlife trafficking in Loreto',
      subtitle:
        'Behind every wild animal sold as a pet or illegally displayed lies poaching, mistreatment, and irreversible harm to our Amazon forests.',
    },
    species: {
      eyebrow: 'Identify',
      title: 'Guide to vulnerable species in Loreto',
      subtitle:
        'Learn which species face the greatest pressure from illegal trade and why they should never be kept as pets.',
      searchPlaceholder: 'Search species (e.g. taricaya, macaw)...',
      empty: 'No species matched that filter. Try clearing the search box.',
      whyNotPetLabel: 'Why not a pet:',
      roleLabel: 'Ecological role:',
    },
    prevention: {
      eyebrow: 'Prevent',
      title: 'Education and best practices for citizens and tourists',
      subtitle:
        'Concrete, responsible actions to coexist with Loreto’s Amazonian biodiversity while respecting wildlife and sustainable local traditions.',
      citizensTitle: 'For Loreto citizens',
      touristsTitle: 'For tourists and visitors',
    },
    help: {
      eyebrow: 'How to help online',
      title: 'Anonymous alert, official channels & rescue centers in Loreto',
      subtitle:
        'Report illegal wildlife sales, unlawful possession, or injured wild animals, and locate official authorities and rescue centers in the region.',
      formTitle: 'Anonymous Alert / Report',
      formSubtitle:
        'We never ask for your name or ID. Prepare your report to send it directly to Alerta SERFOR.',
      caseTypeLabel: 'Type of incident',
      caseTypes: [
        'Illegal sale at market or public street',
        'Sale via social media / online',
        'Illegal possession at home or tourist venue',
        'Injured or disoriented wild animal',
      ],
      speciesLabel: 'Species or brief description',
      speciesPlaceholder: 'E.g. 2 parrots in small cage / tamarin monkey',
      locationLabel: 'Location in Loreto',
      locationPlaceholder: 'E.g. Belén Market, district...',
      gpsBtn: 'GPS',
      gpsLoading: 'Locating...',
      gpsReady: 'Ready',
      gpsUnsupported: 'Your browser does not support geolocation. Please type the address manually.',
      gpsDenied: 'Could not access GPS. Please enter the address manually.',
      gpsNoAddress:
        'Could not resolve an exact street address. Please type the location manually.',
      notesLabel: 'Additional details (optional)',
      notesPlaceholder: 'Time, stall reference (attach photo on WhatsApp)',
      submitBtn: 'ENVIAR A SERFOR 947 588 269',
      channelsTitle: 'Official reporting channels',
      channelsSubtitle:
        'Contact competent regional and national authorities directly in Loreto and Peru.',
      centersTitle: 'Rescue centers directory & Loreto map',
      centersSubtitle:
        'Click a center in the directory to open its details and view its exact location on the map.',
      mapHint:
        'No center selected yet. Choose one of the centers above (or click an orange pin on the map) to view its preview and exact location.',
    },
    footer: {
      desc: 'Technology that protects, awareness that frees. A platform dedicated to protecting Amazonian wildlife, serving as a knowledge guide and continuous learning space for citizens, students, and visitors in Loreto, Peru.',
      linksTitle: 'Quick links',
      emergencyTitle: 'Environmental emergency',
      copyright:
        '© 2026 FaunaViva Loreto · Educational and social impact project for the Amazon.',
    },
    floatingReport: '🚨 Report',
  },
}
