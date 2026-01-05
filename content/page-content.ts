/**
 * CONTENIDO DE LA PÁGINA PRINCIPAL - KATUN ARIVIA
 * Estructura de contenido SEO optimizada para impresoras multifuncionales A3
 */

export const heroContent = {
  title: "Katun Arivia",
  subtitle: "La Nueva Era de Impresión Multifuncional Rentable",
  description: "No estamos reinventando la industria, solo la hacemos más rentable, confiable y accesible para tu negocio.",
  cta: {
    primary: "Descarga el Catálogo",
    secondary: "Solicita Consultoría TCO"
  }
}

export const valuePropositions = [
  {
    id: 1,
    title: "Maximiza tu Rentabilidad con el Mejor TCO del Mercado",
    description: "Mayor margen de beneficio con plazos de hasta 36 meses. Tecnología LED avanzada que ofrece calidad superior, mayor vida útil y menor consumo energético frente al láser tradicional. Respaldado con 3 años de garantía.",
    keywords: ["TCO", "rentabilidad", "tecnología LED", "garantía 3 años"],
    icon: "$"
  },
  {
    id: 2,
    title: "Tecnología y Rendimiento sin Compromisos",
    description: "Escaneo de hasta 270 ipm, resolución 1200 x 2400 dpi y alimentadores de un solo paso incluidos. Imprime sobre adhesivos, etiquetas y banners con versatilidad total para medios especiales.",
    keywords: ["270 ipm", "1200x2400 dpi", "alimentador un solo paso", "medios especiales"],
    icon: "⚙"
  },
  {
    id: 3,
    title: "11 Modelos A3 Diseñados para Cada Necesidad",
    description: "Serie Color (C2125 hasta C4165) y Serie Monocromática (M2125 hasta M4155). Equipos robustos de piso diseñados para alto volumen. Soporte de papel hasta 300 gr y sistemas avanzados de reciclado de tóner integrados.",
    keywords: ["11 modelos A3", "serie color", "serie monocromática", "alto volumen"],
    icon: "◆"
  },
  {
    id: 4,
    title: "KDFM: Software Incluido Gratis por 3 Años",
    description: "Licencia KDFM completa con cada equipo Arivia. Gestión digital total con Partner Portal y e-commerce integrado. Previsión extensa de partes y consumibles para operación continua sin interrupciones.",
    keywords: ["KDFM gratis", "Partner Portal", "e-commerce", "gestión digital"],
    icon: "◉"
  },
  {
    id: 5,
    title: "Más que una Impresora, un Socio Estratégico",
    description: "Reemplazos completos (Assy's) para continuidad operativa. Disponibilidad total de consumibles y repuestos. Acceso exclusivo a Partner Portal para pedidos rápidos y gestión eficiente de tu flota.",
    keywords: ["socio estratégico", "continuidad operativa", "consumibles", "repuestos"],
    icon: "★"
  }
]

export const productSeries = {
  color: {
    name: "Serie Color (C-Series)",
    models: [
      { model: "C2125", speed: "25 ppm", type: "Color A3" },
      { model: "C2130", speed: "30 ppm", type: "Color A3" },
      { model: "C3135", speed: "35 ppm", type: "Color A3" },
      { model: "C3145", speed: "45 ppm", type: "Color A3" },
      { model: "C4155", speed: "55 ppm", type: "Color A3" },
      { model: "C4165", speed: "65 ppm", type: "Color A3" }
    ],
    specs: {
      resolution: "1200 x 2400 dpi",
      paperWeight: "hasta 300 gr",
      scanSpeed: "hasta 270 ipm"
    }
  },
  monochrome: {
    name: "Serie Monocromática (M-Series)",
    models: [
      { model: "M2125", speed: "25 ppm", type: "Mono A3" },
      { model: "M2130", speed: "30 ppm", type: "Mono A3" },
      { model: "M3135", speed: "35 ppm", type: "Mono A3" },
      { model: "M3145", speed: "45 ppm", type: "Mono A3" },
      { model: "M4155", speed: "55 ppm", type: "Mono A3" }
    ],
    specs: {
      resolution: "1200 x 2400 dpi",
      paperWeight: "hasta 300 gr",
      scanSpeed: "hasta 270 ipm"
    }
  },
  upcoming: {
    name: "Próximamente",
    description: "Nueva línea de modelos A4",
    launchDate: "Principios de 2026"
  }
}

export const technicalSpecs = {
  title: "Tecnología y Rendimiento sin Compromisos",
  features: [
    {
      name: "Velocidad Extrema",
      description: "Escaneo de hasta 270 ipm y alimentadores de un solo paso incluidos en todos los modelos.",
      benefit: "Mayor productividad y flujo de trabajo optimizado"
    },
    {
      name: "Versatilidad de Medios",
      description: "Imprime sobre adhesivos, etiquetas y banners de forma sencilla.",
      benefit: "Amplía tus servicios de impresión especializada"
    },
    {
      name: "Sostenibilidad",
      description: "Sistemas avanzados de reciclado de tóner integrados.",
      benefit: "Reducción de costos operativos y huella ambiental"
    },
    {
      name: "Equipos Robustos",
      description: "Unidades de piso diseñadas para alto volumen de trabajo.",
      benefit: "Durabilidad y confiabilidad en entornos exigentes"
    }
  ]
}

export const partnerEcosystem = {
  title: "Más que una Impresora, un Socio Estratégico",
  benefits: [
    {
      name: "Software Incluido",
      description: "Licencia KDFM gratis por 3 años con cada equipo Arivia.",
      value: "Ahorro de miles de dólares en software de gestión"
    },
    {
      name: "Disponibilidad Total",
      description: "Previsión extensa de partes y consumibles para que nunca te detengas.",
      value: "Operación continua sin interrupciones"
    },
    {
      name: "Gestión Digital",
      description: "Acceso a Partner Portal con e-commerce para pedidos rápidos.",
      value: "Gestión eficiente y centralizada de tu flota"
    }
  ]
}

export const seoKeywords = {
  primary: [
    "impresoras multifuncionales A3",
    "Katun Arivia",
    "soluciones de impresión para empresas",
    "tecnología de impresión LED"
  ],
  secondary: [
    "impresoras rentables para negocios",
    "bajo TCO impresión",
    "distribuidor de impresoras A3",
    "impresión de banners y etiquetas"
  ],
  technical: [
    "alimentador de un solo paso",
    "resolución 1200 x 2400 dpi",
    "escaneo 270 ipm",
    "KDFM gestión de flota"
  ]
}

export const ctaSection = {
  title: "¿Listo para maximizar tu rentabilidad?",
  subtitle: "Descubre cómo Katun Arivia puede transformar tu operación de impresión",
  buttons: {
    primary: {
      text: "Descarga el Catálogo",
      action: "download_catalog"
    },
    secondary: {
      text: "Solicita Consultoría TCO",
      action: "request_consultation"
    }
  }
}

export const metadata = {
  title: "Katun Arivia | Impresoras Multifuncionales A3 - La Nueva Era de Impresión Rentable",
  description: "Impresoras multifuncionales A3 con tecnología LED avanzada. Mejor TCO del mercado, 3 años de garantía, KDFM incluido. 11 modelos para empresas. Soluciones de impresión rentables y confiables.",
  keywords: "impresoras multifuncionales A3, Katun Arivia, soluciones de impresión empresas, tecnología LED, bajo TCO impresión, impresoras rentables negocios, KDFM, impresión banners etiquetas, resolución 1200x2400 dpi, distribuidor impresoras A3"
}
