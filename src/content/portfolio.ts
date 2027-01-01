export const CONTACT_EMAIL = "sachasaor2003@gmail.com";

const CONTACT_SUBJECT = "Consulta de Branding y Diseño — samanthasaurino.com";
const CONTACT_BODY =
  "Hola Sam,\n\nVi tu portafolio en samanthasaurino.com y me gustaría conversar contigo sobre un proyecto de branding y diseño.\n\nMi marca o negocio es: ";

export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  CONTACT_SUBJECT
)}&body=${encodeURIComponent(CONTACT_BODY)}`;

export const CONTACT_GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  CONTACT_EMAIL
)}&su=${encodeURIComponent(CONTACT_SUBJECT)}&body=${encodeURIComponent(
  CONTACT_BODY
)}`;

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PortfolioNavLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

export interface ProjectItem {
  number: string;
  category: string;
  name: string;
  subtitle: string;
  displayUrl: string;
  href: string;
  isExternal: boolean;
  ctaLabel: string;
  previews: {
    desktop: { src: string; alt: string };
    catalog: { src: string; alt: string; label: string };
    mobile: { src: string; alt: string };
  };
}

export const portfolioData = {
  navLinks: [
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Servicios", href: "#servicios" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Contacto", href: "#contacto" },
  ] as PortfolioNavLink[],

  hero: {
    heading: "Hola, soy Sam",
    tagline:
      "emprendedora y diseñadora de marcas que transforma visiones en identidades memorables",
    portraitSrc: "/images/sam-3d-portrait.png",
    portraitAlt: "Retrato 3D glossy de Samantha Saurino — Emprendedora, Diseño y Branding",
    ctaLabel: "Contáctame",
  },

  marquee: {
    row1: [
      {
        src: "/images/belle364/brand-skincare-hero.webp",
        alt: "Belle 364 — Identidad de cuidado facial",
      },
      {
        src: "/bahamonde/runway/look-1.webp",
        alt: "Bahamonde — Dirección editorial look 1",
      },
      {
        src: "/images/belle364/packaging-boxes.webp",
        alt: "Belle 364 — Diseño de cajas y packaging",
      },
      {
        src: "/bahamonde/products/vestido-drapeado-1.jpg",
        alt: "Bahamonde — Catálogo de colección",
      },
      {
        src: "/images/belle364/lifestyle-femenino.webp",
        alt: "Belle 364 — Línea de cuidado femenino",
      },
      {
        src: "/bahamonde/runway/look-3.webp",
        alt: "Bahamonde — Dirección editorial look 3",
      },
      {
        src: "/images/belle364/faja-pack-rosado.webp",
        alt: "Belle 364 — Empaque Faja Facial Rosado",
      },
      {
        src: "/bahamonde/products/top-minimal-1.jpg",
        alt: "Bahamonde — Estética minimalista",
      },
      {
        src: "/images/belle364/packaging-bag.webp",
        alt: "Belle 364 — Bolsa oficial de marca",
      },
    ],
    row2: [
      {
        src: "/bahamonde/runway/look-2.webp",
        alt: "Bahamonde — Dirección editorial look 2",
      },
      {
        src: "/images/belle364/packaging-open.webp",
        alt: "Belle 364 — Experiencia de unboxing",
      },
      {
        src: "/bahamonde/products/vestido-asimetrico-1.jpg",
        alt: "Bahamonde — Diseño e-commerce de moda",
      },
      {
        src: "/images/belle364/lifestyle-masculino.webp",
        alt: "Belle 364 — Línea de cuidado masculino",
      },
      {
        src: "/bahamonde/runway/look-4.webp",
        alt: "Bahamonde — Dirección editorial look 4",
      },
      {
        src: "/images/belle364/cinta-facial-adhesiva.webp",
        alt: "Belle 364 — Cinta facial adhesiva",
      },
      {
        src: "/bahamonde/runway/look-5.webp",
        alt: "Bahamonde — Dirección editorial look 5",
      },
      {
        src: "/images/belle364/packaging-card.webp",
        alt: "Belle 364 — Papelería de marca",
      },
      {
        src: "/bahamonde/runway/look-6.webp",
        alt: "Bahamonde — Dirección editorial look 6",
      },
    ],
  },

  about: {
    heading: "Sobre mí",
    paragraph:
      "Soy emprendedora y fundadora de Belle 364. Combino visión de negocio, diseño y branding para construir marcas con identidad sólida, estética cuidada y una experiencia memorable. Acompaño a negocios que buscan destacar y proyectar su mejor versión. Construyamos algo extraordinario juntos.",
    ctaLabel: "Contáctame",
  },

  services: {
    heading: "Servicios",
    items: [
      {
        number: "01",
        name: "Branding & Identidad Visual",
        description:
          "Sistemas de marca completos —desde logotipo y paleta hasta guías visuales— diseñados para comunicar solidez, coherencia y elegancia.",
      },
      {
        number: "02",
        name: "Dirección Creativa & Packaging",
        description:
          "Diseño de empaques, estética de producto y experiencia de unboxing pensados para elevar el valor percibido desde el primer contacto.",
      },
      {
        number: "03",
        name: "Diseño Web & E-commerce",
        description:
          "Sitios web y tiendas online modernas, claras y orientadas a conversión con foco en tipografía, composición y experiencia de usuario.",
      },
      {
        number: "04",
        name: "Desarrollo de Marca Propia",
        description:
          "Visión estratégica integral basada en experiencia real emprendiendo: desde el concepto inicial hasta una marca lista para vender.",
      },
      {
        number: "05",
        name: "Consultoría de Posicionamiento",
        description:
          "Acompañamiento en narrativa, diferenciación y presencia visual para marcas y negocios que buscan destacar en su categoría.",
      },
    ] as ServiceItem[],
  },

  projects: {
    heading: "Proyectos",
    items: [
      {
        number: "01",
        category: "Marca Propia · Branding & E-commerce",
        name: "Belle 364",
        subtitle: "Identidad visual, packaging y tienda online de cuidado personal",
        displayUrl: "belle364.com",
        href: "https://belle364.com/",
        isExternal: true,
        ctaLabel: "Ver Sitio Web",
        previews: {
          desktop: {
            src: "/images/previews/belle364-desktop.webp",
            alt: "Vista previa escritorio de belle364.com",
          },
          catalog: {
            src: "/images/previews/belle364-catalog.webp",
            alt: "Vista previa del catálogo de productos en belle364.com",
            label: "Tienda · Categorías",
          },
          mobile: {
            src: "/images/previews/belle364-mobile.webp",
            alt: "Vista previa móvil de belle364.com",
          },
        },
      },
      {
        number: "02",
        category: "Diseño Web & Dirección Digital",
        name: "Bahamonde",
        subtitle: "Experiencia e-commerce editorial, catálogo y narrativa de marca",
        displayUrl: "samanthasaurino.com/bahamonde",
        href: "/bahamonde/",
        isExternal: false,
        ctaLabel: "Ver Sitio Web",
        previews: {
          desktop: {
            src: "/images/previews/bahamonde-desktop.webp",
            alt: "Vista previa escritorio del sitio web Bahamonde",
          },
          catalog: {
            src: "/images/previews/bahamonde-catalog.webp",
            alt: "Vista previa del catálogo interactivo Bahamonde",
            label: "Catálogo · Colección",
          },
          mobile: {
            src: "/images/previews/bahamonde-mobile.webp",
            alt: "Vista previa móvil del sitio web Bahamonde",
          },
        },
      },
    ] as ProjectItem[],
  },

  faqs: {
    eyebrow: "Preguntas Frecuentes",
    heading: "Resolvemos tus dudas",
    items: [
      {
        question: "¿Qué incluye un proyecto de branding e identidad visual?",
        answer:
          "Cada sistema de branding se diseña a medida e incluye diagnóstico de marca, logotipo principal y variaciones, paleta cromática, sistema tipográfico, dirección visual y manual de uso para que tu marca mantenga coherencia en empaques, web y todos sus puntos de contacto.",
      },
      {
        question: "¿Puedo contratar solo diseño de packaging o solo diseño web e-commerce?",
        answer:
          "Sí. Puedes trabajar un lanzamiento integral desde cero (identidad, packaging y tienda online) o enfocarte en una etapa específica como el rediseño de tu tienda e-commerce, la experiencia de unboxing o una consultoría de posicionamiento visual.",
      },
      {
        question: "¿Cuánto tiempo toma desarrollar una marca o tienda online?",
        answer:
          "Un proyecto de identidad visual suele tomar entre 3 y 4 semanas, mientras que un diseño web o tienda e-commerce completa toma entre 3 y 6 semanas según el alcance, el catálogo y las integraciones requeridas.",
      },
      {
        question: "¿Trabajas solo con marcas en Perú o también con clientes en otros países?",
        answer:
          "Trabajo con emprendedores y marcas establecidas en Lima, todo el Perú y Latinoamérica (así como proyectos hispanohablantes en Estados Unidos y Europa), con un proceso 100% remoto, ordenado y entregas claras en cada fase.",
      },
      {
        question: "¿Cómo iniciamos un proyecto de branding o diseño juntas?",
        answer:
          "Solo haz clic en Contáctame o escríbeme a sachasaor2003@gmail.com contándome brevemente sobre tu marca, tus objetivos y qué necesitas. Te responderé con los siguientes pasos y una propuesta adaptada a tu negocio.",
      },
    ] as FaqItem[],
  },
};
