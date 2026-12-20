import type { BahamondeCollection, BahamondeProduct } from "./types";

export const BAHAMONDE_PRODUCTS: BahamondeProduct[] = [
  // ─── 1. TOP 90S ────────────────────────────────────────────────────────────
  {
    slug: "top-90s",
    name: "Top 90s",
    price: 165,
    currency: "PEN",
    inStock: true,
    isBestSeller: true,
    badge: "Best Seller",
    collections: ["tops"],
    shortTagline: "Halter minimalista con espalda descubierta y doble forro.",
    description:
      "Inspirado en la silueta limpia de los años 90, nuestro Top 90s llega a la altura del ombligo con tiras halter ajustables al cuello y espalda completamente descubierta. Confeccionado en doble capa de tela second-skin para ofrecer sujeción impecable sin necesidad de usar sostén.",
    highlights: [
      "Doble forro en la misma tela — cero transparencias, no requiere sostén",
      "Espalda descubierta con tiras halter regulables",
      "Confeccionado en nuestro atelier en Perú",
    ],
    composition: "80% nailon, 20% elastano (second-skin stretch 4 direcciones)",
    care: [
      "Lavar a mano con agua fría y jabón suave",
      "No usar blanqueador ni secadora",
      "Secar a la sombra sobre superficie plana",
    ],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Calce ceñido al cuerpo (second-skin). Pide tu talla habitual.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/top-90s-2.jpg", inStock: true },
      { name: "Azul Cielo", hex: "#84CAEF", image: "/bahamonde/products/top-90s-1.jpg", inStock: true },
      { name: "Blanco", hex: "#FFFFFF", image: "/bahamonde/products/top-90s-3.jpg", inStock: true },
    ],
    gallery: [
      "/bahamonde/products/top-90s-2.jpg",
      "/bahamonde/products/top-90s-1.jpg",
      "/bahamonde/products/top-90s-3.jpg",
    ],
    rating: 4.98,
    reviewCount: 184,
    completeTheLookSlugs: ["falda-casual", "falda-globo"],
  },

  // ─── 2. MINITOP 90S ────────────────────────────────────────────────────────
  {
    slug: "minitop-90s",
    name: "Minitop 90s",
    price: 150,
    currency: "PEN",
    inStock: true,
    isBestSeller: true,
    badge: "Favorito",
    collections: ["tops"],
    shortTagline: "Crop halter escote en V sin costuras visibles, doble capa.",
    description:
      "La versión más audaz de nuestro ícono noventero. El Minitop 90s presenta un escote en V favorecedor y corte cropped debajo del busto con terminaciones limpias sin costuras visibles. Su doble capa elástica abraza la figura con total comodidad.",
    highlights: [
      "Corte cropped debajo del busto con escote en V estilizador",
      "Acabado seamless de doble capa — sujeción segura sin sostén",
      "Ideal para combinar con faldas de tiro bajo o pantalones sastre",
    ],
    composition: "80% nailon, 20% elastano",
    care: ["Lavar a mano con agua fría", "No retorcer ni usar secadora", "Secar a la sombra"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Ajuste ceñido y elástico. Si dudas entre dos tallas, elige la mayor.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/minitop-90s-1.jpg", inStock: true },
      { name: "Azul Cielo", hex: "#84CAEF", image: "/bahamonde/products/minitop-90s-2.jpg", inStock: true },
      { name: "Blanco", hex: "#FFFFFF", image: "/bahamonde/products/minitop-90s-3.jpg", inStock: true },
    ],
    gallery: [
      "/bahamonde/products/minitop-90s-1.jpg",
      "/bahamonde/products/minitop-90s-2.jpg",
      "/bahamonde/products/minitop-90s-3.jpg",
    ],
    rating: 4.97,
    reviewCount: 142,
    completeTheLookSlugs: ["falda-casual", "falda-globo"],
  },

  // ─── 3. TOP MINIMAL ────────────────────────────────────────────────────────
  {
    slug: "top-minimal",
    name: "Top minimal",
    price: 95,
    currency: "PEN",
    inStock: true,
    isBestSeller: true,
    badge: "Esencial",
    collections: ["tops"],
    shortTagline: "Tank cropped de cuello redondo y soporte doble en busto.",
    description:
      "El básico definitivo de tu cápsula. Un tank sin mangas de cuello redondo y largo justo arriba del ombligo, confeccionado con forro interior en la misma tela para estilizar y sostener sin marcas. Perfecto para el día a día o layering nocturno.",
    highlights: [
      "Básico atemporal en tejido ultra suave de alta recuperación",
      "Doble capa en busto que elimina transparencias",
      "Precio ideal para combinar y superar S/ 299 con envío gratis",
    ],
    composition: "80% nailon, 20% elastano",
    care: ["Lavar a mano con agua fría", "No planchar directamente", "Secar en plano"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Calce regular-ceñido con gran elasticidad.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/top-minimal-2.jpg", inStock: true },
      { name: "Blanco", hex: "#FFFFFF", image: "/bahamonde/products/top-minimal-3.jpg", inStock: true },
      { name: "Azul Cielo", hex: "#84CAEF", image: "/bahamonde/products/top-minimal-1.jpg", inStock: true },
    ],
    gallery: [
      "/bahamonde/products/top-minimal-2.jpg",
      "/bahamonde/products/top-minimal-3.jpg",
      "/bahamonde/products/top-minimal-1.jpg",
    ],
    rating: 4.99,
    reviewCount: 215,
    completeTheLookSlugs: ["falda-casual", "vestido-asimetrico"],
  },

  // ─── 4. TOP ASIMÉTRICO ─────────────────────────────────────────────────────
  {
    slug: "top-asimetrico",
    name: "Top asimétrico",
    price: 140,
    currency: "PEN",
    inStock: true,
    isBestSeller: true,
    badge: "Diseño Atelier",
    collections: ["tops"],
    shortTagline: "Un hombro descubierto con lazo removible en el brazo.",
    description:
      "Sensualidad escultórica en clave minimalista. El Top Asimétrico deja un hombro al descubierto y suma un lazo removible y regulable en el brazo que puedes atar según tu estilo. Totalmente forrado en la misma tela elástica.",
    highlights: [
      "Lazo removible y ajustable en el brazo — dos formas de llevarlo",
      "Doble forro moldeador, sin necesidad de sostén",
      "Favorece clavículas y hombros con corte limpio",
    ],
    composition: "80% nailon, 20% elastano",
    care: ["Lavar a mano con agua fría", "Retirar el lazo antes de lavar", "Secar a la sombra"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Calce fiel a la talla, se adapta suavemente al torso.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/top-asimetrico-3.jpg", inStock: true },
      { name: "Blanco", hex: "#FFFFFF", image: "/bahamonde/products/top-asimetrico-2.jpg", inStock: true },
      { name: "Azul Cielo", hex: "#84CAEF", image: "/bahamonde/products/top-asimetrico-1.jpg", inStock: true },
    ],
    gallery: [
      "/bahamonde/products/top-asimetrico-3.jpg",
      "/bahamonde/products/top-asimetrico-2.jpg",
      "/bahamonde/products/top-asimetrico-1.jpg",
    ],
    rating: 4.98,
    reviewCount: 129,
    completeTheLookSlugs: ["falda-globo", "falda-casual"],
  },

  // ─── 5. VESTIDO ASIMÉTRICO ─────────────────────────────────────────────────
  {
    slug: "vestido-asimetrico",
    name: "Vestido asimétrico",
    price: 300,
    currency: "PEN",
    inStock: true,
    isBestSeller: true,
    badge: "Envío Gratis + Gift",
    collections: ["vestidos"],
    shortTagline: "Mini vestido de un hombro con cutout en cintura y lazo caído.",
    description:
      "Nuestra pieza estrella para noches de impacto. El Vestido Asimétrico combina un escote de un solo hombro con un sutil cutout en la cintura y un lazo ajustable en la cadera que alarga visualmente las piernas. Totalmente forrado para una caída impecable.",
    highlights: [
      "Supera S/ 299 — incluye Envío Gratis + Gift Sorpresa inmediato",
      "Cutout estratégico en cintura con lazo ajustable y caída fluida",
      "Forro interior completo para máxima seguridad al caminar y bailar",
    ],
    composition: "95% poliéster, 5% elastano de tacto sedoso",
    care: ["Lavar a mano con agua fría", "Planchar a vapor suave", "No usar secadora"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Silueta bodycon adaptable gracias al lazo lateral regulable.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/vestido-asimetrico-1.jpg", inStock: true },
      { name: "Blanco", hex: "#FFFFFF", image: "/bahamonde/products/vestido-asimetrico-2.jpg", inStock: true },
      { name: "Azul Cielo", hex: "#84CAEF", image: "/bahamonde/products/vestido-asimetrico-3.jpg", inStock: true },
    ],
    gallery: [
      "/bahamonde/products/vestido-asimetrico-1.jpg",
      "/bahamonde/products/vestido-asimetrico-2.jpg",
      "/bahamonde/products/vestido-asimetrico-3.jpg",
    ],
    rating: 4.99,
    reviewCount: 206,
    completeTheLookSlugs: ["top-minimal", "cover"],
  },

  // ─── 6. BODY CONTOUR ───────────────────────────────────────────────────────
  {
    slug: "body-contour",
    name: "Body contour",
    price: 209,
    currency: "PEN",
    inStock: true,
    isBestSeller: true,
    badge: "2 en 1 · Swim & Body",
    collections: ["bodys", "tops", "bikinis"],
    shortTagline: "Enterizo / body de un hombro con lazo ajustable, stretch 4D.",
    description:
      "Versatilidad sin esfuerzo del beach club a una cena al atardecer. El Body Contour moldea el torso con un tejido elástico en 4 direcciones totalmente forrado y una tira anudada en un hombro que eleva cualquier silueta.",
    highlights: [
      "Doble uso: funciona como traje de baño enterizo y como body de noche",
      "Tejido compresivo suave en 4 direcciones con forro completo",
      "Tira regulable en hombro para personalizar el soporte",
    ],
    composition: "80% nailon, 20% elastano (resistente a cloro y agua salada)",
    care: ["Enjuagar con agua dulce después de playa/piscina", "Lavar a mano con jabón neutro", "Secar a la sombra"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Efecto moldeador cómodo. Elige tu talla habitual.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/body-contour-1.jpg", inStock: true },
      { name: "Blanco", hex: "#FFFFFF", image: "/bahamonde/products/body-contour-2.jpg", inStock: true },
      { name: "Azul Cielo", hex: "#84CAEF", image: "/bahamonde/products/body-contour-3.jpg", inStock: true },
    ],
    gallery: [
      "/bahamonde/products/body-contour-1.jpg",
      "/bahamonde/products/body-contour-2.jpg",
      "/bahamonde/products/body-contour-3.jpg",
    ],
    rating: 4.98,
    reviewCount: 158,
    completeTheLookSlugs: ["cover", "falda-casual"],
  },

  // ─── 7. FALDA CASUAL ───────────────────────────────────────────────────────
  {
    slug: "falda-casual",
    name: "Falda casual",
    price: 218,
    currency: "PEN",
    inStock: true,
    isBestSeller: true,
    badge: "Con short interno",
    collections: ["faldas"],
    shortTagline: "Falda-short de tiro bajo en popelina con vuelo sutil y cierre lateral.",
    description:
      "Movimiento coqueto con total seguridad. Nuestra Falda Casual es una falda-short con pretina de doble capa que enmarca la cintura baja, short interno invisible y cierre lateral oculto. Confeccionada en popelina de algodón estructurada.",
    highlights: [
      "Short interior oculto para moverte con total tranquilidad",
      "Pretina doble capa que estiliza abdomen y cadera",
      "Popelina de algodón transpirable con caída estructurada",
    ],
    composition: "65% algodón, 30% poliéster, 5% elastano",
    care: ["Lavar con colores similares en ciclo delicado", "Planchar a temperatura baja", "Secar colgada"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Tiro medio-bajo con cierre lateral. Revisa tu medida de cadera.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/falda-casual-1.jpg", inStock: true },
      { name: "Blanco", hex: "#FFFFFF", image: "/bahamonde/products/falda-casual-2.jpg", inStock: true },
    ],
    gallery: [
      "/bahamonde/products/falda-casual-1.jpg",
      "/bahamonde/products/falda-casual-2.jpg",
    ],
    rating: 4.97,
    reviewCount: 112,
    completeTheLookSlugs: ["top-90s", "top-minimal"],
  },

  // ─── 8. FALDA GLOBO ────────────────────────────────────────────────────────
  {
    slug: "falda-globo",
    name: "Falda globo",
    price: 188,
    currency: "PEN",
    inStock: true,
    badge: "Tendencia",
    collections: ["faldas"],
    shortTagline: "Mini falda volumen globo con cintura elástica y cordón regulable.",
    description:
      "El volumen tendencia del momento reinterpretado con la delicadeza minimalista de BAHAMONDE. Confeccionada en popelina ligera con forro interno, cintura elástica cómoda y lazo frontal para ajustar el tiro alto o bajo.",
    highlights: [
      "Silueta globo arquitectónica que mantiene su volumen todo el día",
      "Cintura elástica con lazo frontal regulable (tiro alto o bajo)",
      "Totalmente forrada en el interior",
    ],
    composition: "65% algodón, 30% poliéster, 5% elastano",
    care: ["Lavar a mano o ciclo suave en agua fría", "Secar a la sombra", "Vaporizar para dar volumen"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Calce adaptable gracias a la cintura elástica con cordón.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blanco", hex: "#FFFFFF", image: "/bahamonde/products/falda-globo-1.jpg", inStock: true },
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/falda-globo-2.jpg", inStock: true },
    ],
    gallery: [
      "/bahamonde/products/falda-globo-1.jpg",
      "/bahamonde/products/falda-globo-2.jpg",
    ],
    rating: 4.96,
    reviewCount: 88,
    completeTheLookSlugs: ["top-asimetrico", "minitop-90s"],
  },

  // ─── 9. BIKINI LOW LINE ────────────────────────────────────────────────────
  {
    slug: "bikini-low-line",
    name: "Bikini low line",
    price: 290,
    currency: "PEN",
    inStock: true,
    isBestSeller: true,
    badge: "Resort Edit",
    collections: ["bikinis"],
    shortTagline: "Top asimétrico de un hombro + bottom low-line de cobertura favorecedora.",
    description:
      "Diseño resort contemporáneo inspirado en el verano limeño. Incluye top asimétrico con lazo en hombro y bottom tipo boxer de tiro bajo que estiliza la cadera con confort total. Doble forro y elasticidad en 4 direcciones.",
    highlights: [
      "Set de 2 piezas: top asimétrico + bottom low-line moderno",
      "Forro completo que no se transparenta al mojarse",
      "Añade el Cover y desbloquea Envío Gratis + Gift Sorpresa",
    ],
    composition: "80% nailon, 20% elastano (protección UV y secado rápido)",
    care: ["Enjuagar con agua fría tras cada uso", "Secar a la sombra", "No planchar"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Cobertura media-alta en bottom con calce cómodo sin apretar.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Azul Cielo", hex: "#84CAEF", image: "/bahamonde/products/bikini-low-line-1.jpg", inStock: true },
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/bikini-low-line-2.jpg", inStock: true },
      { name: "Blanco", hex: "#FFFFFF", image: "/bahamonde/products/bikini-low-line-3.jpg", inStock: true },
    ],
    gallery: [
      "/bahamonde/products/bikini-low-line-1.jpg",
      "/bahamonde/products/bikini-low-line-2.jpg",
      "/bahamonde/products/bikini-low-line-3.jpg",
    ],
    rating: 4.98,
    reviewCount: 131,
    completeTheLookSlugs: ["cover", "top-minimal"],
  },

  // ─── 10. BIKINI CLÁSICO SEMIHILO ───────────────────────────────────────────
  {
    slug: "bikini-clasico-semihilo",
    name: "Bikini clásico semihilo",
    price: 249,
    currency: "PEN",
    inStock: true,
    badge: "Clásico Verano",
    collections: ["bikinis"],
    shortTagline: "Triángulo halter con copas removibles y bottom semihilo en V.",
    description:
      "Un clásico perfeccionado en cada milímetro. El top triángulo halter incluye copas removibles y tiras finas ajustables, combinado con un bottom corte en V con amarres laterales regulables y acabado semihilo ultra favorecedor.",
    highlights: [
      "Copas removibles y tiras 100% ajustables en cuello, espalda y cadera",
      "Corte en V delantero que alarga visualmente las piernas",
      "Tela doble de secado rápido y tacto sedoso",
    ],
    composition: "80% nailon, 20% elastano",
    care: ["Lavar a mano con agua fría después de playa o piscina", "No exprimir", "Secar a la sombra"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Totalmente regulable gracias a sus amarres laterales.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blanco", hex: "#FFFFFF", image: "/bahamonde/products/bikini-clasico-semihilo-1.jpg", inStock: true },
      { name: "Azul Cielo", hex: "#84CAEF", image: "/bahamonde/products/bikini-clasico-semihilo-2.jpg", inStock: true },
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/bikini-clasico-semihilo-3.jpg", inStock: true },
    ],
    gallery: [
      "/bahamonde/products/bikini-clasico-semihilo-1.jpg",
      "/bahamonde/products/bikini-clasico-semihilo-2.jpg",
      "/bahamonde/products/bikini-clasico-semihilo-3.jpg",
    ],
    rating: 4.97,
    reviewCount: 94,
    completeTheLookSlugs: ["cover", "body-contour"],
  },

  // ─── 11. COVER ─────────────────────────────────────────────────────────────
  {
    slug: "cover",
    name: "Cover",
    price: 129,
    currency: "PEN",
    inStock: true,
    badge: "Complemento Resort",
    collections: ["covers"],
    shortTagline: "Mini pareo envolvente en malla traslúcida con amarre frontal.",
    description:
      "El toque final para elevar cualquier bikini o body. Confeccionado en malla ligera traslúcida de una capa con abertura frontal y lazo regulable a la cintura. Se seca en minutos y no ocupa espacio en tu bolso de playa.",
    highlights: [
      "Amarre frontal regulable: llévalo al centro o de costado",
      "Malla ultraligera y suave que no pica ni arruga",
      "Combina tono a tono con nuestros bikinis y Body Contour",
    ],
    composition: "85% poliéster, 15% elastano",
    care: ["Lavar a mano con agua fría", "Secar colgado a la sombra"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Envolvente regulable; se adapta fácilmente a la cadera.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blanco", hex: "#FFFFFF", image: "/bahamonde/products/cover-1.jpg", inStock: true },
      { name: "Azul Cielo", hex: "#84CAEF", image: "/bahamonde/products/cover-2.jpg", inStock: true },
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/cover-3.jpg", inStock: true },
    ],
    gallery: [
      "/bahamonde/products/cover-1.jpg",
      "/bahamonde/products/cover-2.jpg",
      "/bahamonde/products/cover-3.jpg",
    ],
    rating: 4.98,
    reviewCount: 77,
    completeTheLookSlugs: ["body-contour", "bikini-low-line"],
  },

  // ─── 12. CAPA MUSE (NEW CAPSULE) ───────────────────────────────────────────
  {
    slug: "capa-muse",
    name: "Capa muse",
    price: 350,
    currency: "PEN",
    inStock: false,
    isNewCapsule: true,
    badge: "New Capsule · Restock VIP",
    collections: ["new-capsule", "covers"],
    shortTagline: "Capa asimétrica en tul texturizado con lunares Blanco Marfil.",
    description:
      "La obra maestra de New Capsule Edición 02. Una capa traslúcida de caída asimétrica en tul delicado con lunares bordados, creada para transformar cualquier conjunto minimalista en un look de editorial.",
    highlights: [
      "Pieza ícono de New Capsule Edición 02 — edición limitada de atelier",
      "Tul liviano traslúcido con caída fluida y movimiento etéreo",
      "Regístrate en Lista VIP para acceso anticipado al próximo lote",
    ],
    composition: "Tul texturizado premium de poliéster ligero",
    care: ["Lavar a mano con extremo cuidado en agua fría", "No planchar", "Guardar colgada"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Caída fluida envolvente de ajuste libre.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blanco Marfil", hex: "#F5F2EB", image: "/bahamonde/products/capa-muse-1.jpg", inStock: false },
    ],
    gallery: ["/bahamonde/products/capa-muse-1.jpg"],
    rating: 5.0,
    reviewCount: 46,
    completeTheLookSlugs: ["falda-silhouette", "top-minimal"],
  },

  // ─── 13. VESTIDO DRAPEADO ──────────────────────────────────────────────────
  {
    slug: "vestido-drapeado",
    name: "Vestido drapeado",
    price: 380,
    currency: "PEN",
    inStock: false,
    badge: "Lista VIP Restock",
    collections: ["vestidos"],
    shortTagline: "Mini vestido halter espalda descubierta con cola lateral drapeada.",
    description:
      "Esculpido para robar todas las miradas. El Vestido Drapeado fusiona un escote halter en V, espalda descubierta, fruncido estratégico y una caída lateral con ruedo ondulado que se mueve con cada paso.",
    highlights: [
      "Fruncido lateral que estiliza cintura y cadera al instante",
      "Cola lateral drapeada con caída fluida de alfombra roja",
      "Completamente forrado — alta demanda en cada reposición",
    ],
    composition: "95% poliéster, 5% elastano",
    care: ["Lavar a mano con agua fría", "Vaporizar suavemente", "No usar secadora"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Silueta ceñida elástica con ajuste regulable en cuello.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/vestido-drapeado-1.jpg", inStock: false },
      { name: "Azul Cielo", hex: "#84CAEF", image: "/bahamonde/products/vestido-drapeado-2.jpg", inStock: false },
      { name: "Blanco", hex: "#FFFFFF", image: "/bahamonde/products/vestido-drapeado-3.jpg", inStock: false },
    ],
    gallery: [
      "/bahamonde/products/vestido-drapeado-1.jpg",
      "/bahamonde/products/vestido-drapeado-2.jpg",
      "/bahamonde/products/vestido-drapeado-3.jpg",
    ],
    rating: 4.99,
    reviewCount: 68,
    completeTheLookSlugs: ["vestido-asimetrico", "top-90s"],
  },

  // ─── 14. TOP HALO ──────────────────────────────────────────────────────────
  {
    slug: "top-halo",
    name: "Top halo",
    price: 180,
    currency: "PEN",
    inStock: false,
    isNewCapsule: true,
    badge: "New Capsule",
    collections: ["new-capsule", "tops"],
    shortTagline: "Halter de escote recto con elegante caída posterior en espalda.",
    description:
      "Minimalismo arquitectónico. El Top Halo destaca por su escote cuadrado recto adelante y un detalle de caída suave en la espalda que lo convierte en una prenda inolvidable para noches elegantes.",
    highlights: [
      "Escote recto limpio de inspiración atelier",
      "Detalle de banda caída en espalda descubierta",
      "Parte de la colección limitada New Capsule Edición 02",
    ],
    composition: "Tejido elastizado premium con forro interno",
    care: ["Lavar a mano con agua fría", "Secar a la sombra"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Calce entallado limpio.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/top-halo-2.jpg", secondaryImages: ["/bahamonde/products/top-halo-1.jpg"], inStock: false },
    ],
    gallery: [
      "/bahamonde/products/top-halo-2.jpg",
      "/bahamonde/products/top-halo-1.jpg",
    ],
    rating: 4.98,
    reviewCount: 41,
    completeTheLookSlugs: ["pantalon-sway", "capri-atelier"],
  },

  // ─── 15. POLO SECOND SKIN ──────────────────────────────────────────────────
  {
    slug: "polo-second-skin",
    name: "Polo second skin",
    price: 109,
    currency: "PEN",
    inStock: false,
    isNewCapsule: true,
    badge: "New Capsule",
    collections: ["new-capsule", "tops"],
    shortTagline: "Tee entallado de manga corta en tejido segunda piel ultra suave.",
    description:
      "La camiseta perfecta existe. Confeccionada en tejido elástico efecto segunda piel, cuello redondo limpio y mangas entalladas que abrazan los brazos sin apretar. Un básico elevado de lujo silencioso.",
    highlights: [
      "Tejido segunda piel de tacto ultra suave y transpirable",
      "Largo ideal para llevar con faldas o pantalones de tiro medio",
      "Acabados limpios de atelier",
    ],
    composition: "Mezcla elastizada second-skin de alta recuperación",
    care: ["Lavar a mano o en bolsa de lavado en frío", "No usar secadora"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Ajuste entallado cómodo. Pide tu talla habitual.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blanco Marfil", hex: "#F5F2EB", image: "/bahamonde/products/polo-second-skin-1.jpg", inStock: false },
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/polo-second-skin-2.jpg", inStock: false },
    ],
    gallery: [
      "/bahamonde/products/polo-second-skin-1.jpg",
      "/bahamonde/products/polo-second-skin-2.jpg",
    ],
    rating: 4.96,
    reviewCount: 53,
    completeTheLookSlugs: ["falda-silhouette", "pantalon-sway"],
  },

  // ─── 16. CAMISA FRAME ──────────────────────────────────────────────────────
  {
    slug: "camisa-frame",
    name: "Camisa frame",
    price: 130,
    currency: "PEN",
    inStock: false,
    isNewCapsule: true,
    badge: "New Capsule",
    collections: ["new-capsule", "tops"],
    shortTagline: "Camisa entallada manga corta con cierre frontal y pinzas en cintura.",
    description:
      "Sastrería femenina en su forma más precisa. La Camisa Frame reemplaza los botones tradicionales por un cierre frontal limpio y suma costuras modeladoras que definen la cintura con elegancia moderna.",
    highlights: [
      "Cierre frontal oculto de acabado minimalista",
      "Pinzas estratégicas que esculpen la cintura",
      "Color Blanco Óptico luminoso y versátil",
    ],
    composition: "Popelina sastre con toque de elastano",
    care: ["Lavar en ciclo delicado con agua fría", "Planchar a temperatura media"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Corte entallado sastrero. Revisa medida de busto.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blanco Óptico", hex: "#FAFAFA", image: "/bahamonde/products/camisa-frame-1.jpg", inStock: false },
    ],
    gallery: ["/bahamonde/products/camisa-frame-1.jpg"],
    rating: 4.97,
    reviewCount: 34,
    completeTheLookSlugs: ["capri-atelier", "falda-casual"],
  },

  // ─── 17. PAÑUELO VERSO ─────────────────────────────────────────────────────
  {
    slug: "panuelo-verso",
    name: "Pañuelo verso",
    price: 99,
    currency: "PEN",
    inStock: false,
    isNewCapsule: true,
    badge: "Multipropósito",
    collections: ["new-capsule", "tops", "covers"],
    shortTagline: "Pañuelo cuadrado de lunares wearable como top, cintura o cuello.",
    description:
      "Un accesorio camaleónico de espíritu parisino. Confeccionado en seda ligera con estampado de lunares clásicos, diseñado para llevarlo como top strapless, atado a la cadera sobre pantalones negros o al cuello.",
    highlights: [
      "Más de 4 formas de uso: top, pareo de cadera, cuello o cartera",
      "Estampado de lunares atemporal de New Capsule Edición 02",
      "Tacto sedoso ultraligero",
    ],
    composition: "Seda sintética ligera de tacto satinado",
    care: ["Lavar a mano en agua fría", "Planchar a vapor suave"],
    modelInfo: "La modelo mide 1.68 m.",
    fitNotes: "Talla única / adaptable.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blanco Lunares", hex: "#F7F5F0", image: "/bahamonde/products/panuelo-verso-1.jpg", inStock: false },
      { name: "Negro Lunares", hex: "#1A1A1A", image: "/bahamonde/products/panuelo-verso-2.jpg", inStock: false },
    ],
    gallery: [
      "/bahamonde/products/panuelo-verso-1.jpg",
      "/bahamonde/products/panuelo-verso-2.jpg",
    ],
    rating: 4.95,
    reviewCount: 29,
    completeTheLookSlugs: ["pantalon-sway", "falda-casual"],
  },

  // ─── 18. MINIFALDA MINIMAL ─────────────────────────────────────────────────
  {
    slug: "minifalda-minimal",
    name: "Minifalda minimal",
    price: 198,
    currency: "PEN",
    inStock: false,
    badge: "Con short interno",
    collections: ["faldas"],
    shortTagline: "Minifalda recta second-skin con short interior oculto.",
    description:
      "Líneas puras que favorecen al instante. Confeccionada en nuestro emblemático tejido elastizado second-skin con short interno integrado para caminar con total confianza.",
    highlights: [
      "Short interior oculto en la misma tela suave",
      "Corte recto minimalista que combina con todos nuestros tops",
      "Cero arrugas — perfecta para viajes",
    ],
    composition: "80% nailon, 20% elastano",
    care: ["Lavar a mano en agua fría", "Secar a la sombra"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Calce ceñido elástico.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blanco", hex: "#FFFFFF", image: "/bahamonde/products/minifalda-minimal-1.jpg", inStock: false },
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/minifalda-minimal-2.jpg", inStock: false },
      { name: "Azul Cielo", hex: "#84CAEF", image: "/bahamonde/products/minifalda-minimal-3.jpg", inStock: false },
    ],
    gallery: [
      "/bahamonde/products/minifalda-minimal-1.jpg",
      "/bahamonde/products/minifalda-minimal-2.jpg",
      "/bahamonde/products/minifalda-minimal-3.jpg",
    ],
    rating: 4.97,
    reviewCount: 62,
    completeTheLookSlugs: ["top-90s", "top-minimal"],
  },

  // ─── 19. FALDA SILHOUETTE ──────────────────────────────────────────────────
  {
    slug: "falda-silhouette",
    name: "Falda silhouette",
    price: 210,
    currency: "PEN",
    inStock: false,
    isNewCapsule: true,
    badge: "New Capsule",
    collections: ["new-capsule", "faldas"],
    shortTagline: "Mini falda sastre de corte recto ligeramente estructurado.",
    description:
      "Elegancia pulida en cada costura. La Falda Silhouette presenta un corte recto ligeramente estructurado que enmarca la cadera sin ceñir de más, ideal tanto para el día con polo second skin como de noche con Capa Muse.",
    highlights: [
      "Patronaje sastrero limpio con caída estructurada",
      "Forro interno suave para confort todo el día",
      "Pieza clave de New Capsule Edición 02",
    ],
    composition: "Tejido sastre ligero con forro suave",
    care: ["Lavado delicado en frío", "Planchar a vapor suave"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Corte recto a la cadera. Revisa nuestra guía en cm.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blanco Marfil", hex: "#F5F2EB", image: "/bahamonde/products/falda-silhouette-2.jpg", inStock: false },
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/falda-silhouette-1.jpg", inStock: false },
    ],
    gallery: [
      "/bahamonde/products/falda-silhouette-2.jpg",
      "/bahamonde/products/falda-silhouette-1.jpg",
    ],
    rating: 4.98,
    reviewCount: 39,
    completeTheLookSlugs: ["capa-muse", "polo-second-skin"],
  },

  // ─── 20. FALDA WHISPER ─────────────────────────────────────────────────────
  {
    slug: "falda-whisper",
    name: "Falda whisper",
    price: 250,
    currency: "PEN",
    inStock: false,
    isNewCapsule: true,
    badge: "New Capsule",
    collections: ["new-capsule", "faldas"],
    shortTagline: "Mini falda de tul drapeado traslúcido sobre forro elástico suave.",
    description:
      "Textura etérea con sensualidad sutil. La Falda Whisper superpone un delicado tul drapeado sobre un forro elástico opaco en tono Blanco Marfil que abraza las curvas con suavidad.",
    highlights: [
      "Drapeado artesanal que estiliza visualmente la cadera",
      "Forro elástico opaco de tacto sedoso",
      "Edición limitada de atelier",
    ],
    composition: "Tul fino drapeado con forro elástico suave",
    care: ["Lavar a mano en agua fría", "No retorcer"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Ajuste ceñido elástico muy cómodo.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blanco Marfil", hex: "#F5F2EB", image: "/bahamonde/products/falda-whisper-1.jpg", inStock: false },
    ],
    gallery: ["/bahamonde/products/falda-whisper-1.jpg"],
    rating: 4.99,
    reviewCount: 27,
    completeTheLookSlugs: ["top-90s", "capa-muse"],
  },

  // ─── 21. CAPRI ATELIER ─────────────────────────────────────────────────────
  {
    slug: "capri-atelier",
    name: "Capri atelier",
    price: 250,
    currency: "PEN",
    inStock: false,
    isNewCapsule: true,
    badge: "New Capsule",
    collections: ["new-capsule", "pantalones"],
    shortTagline: "Pantalón capri ceñido bajo rodilla con costuras frontales alargadoras.",
    description:
      "El regreso más sofisticado del pantalón capri. Confeccionado en tejido estructurado de ajuste ceñido justo debajo de la rodilla, con costuras verticales al frente que alargan la silueta de las piernas.",
    highlights: [
      "Costuras frontales estilizadas que afinan y alargan la pierna",
      "Largo preciso debajo de la rodilla, perfecto con kitten heels",
      "Diseño icónico de New Capsule Edición 02",
    ],
    composition: "Tejido elastizado estructurado de alta densidad",
    care: ["Lavar en frío en ciclo suave", "Secar a la sombra"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Ajuste entallado de tiro medio.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/capri-atelier-1.jpg", inStock: false },
      { name: "Blanco Marfil", hex: "#F5F2EB", image: "/bahamonde/products/capri-atelier-2.jpg", inStock: false },
    ],
    gallery: [
      "/bahamonde/products/capri-atelier-1.jpg",
      "/bahamonde/products/capri-atelier-2.jpg",
    ],
    rating: 4.97,
    reviewCount: 44,
    completeTheLookSlugs: ["top-halo", "camisa-frame"],
  },

  // ─── 22. PANTALÓN SWAY ─────────────────────────────────────────────────────
  {
    slug: "pantalon-sway",
    name: "Pantalón sway",
    price: 299,
    currency: "PEN",
    inStock: false,
    isNewCapsule: true,
    badge: "New Capsule · Lino",
    collections: ["new-capsule", "pantalones"],
    shortTagline: "Pantalón wide-leg en lino transpirable de tiro medio y bolsillos.",
    description:
      "Fluidez natural y elegancia relajada. El Pantalón Sway cae desde la cintura media en una pierna ancha impecable, confeccionado en lino ligero transpirable con bolsillos laterales funcionales.",
    highlights: [
      "Lino fresco y fluido ideal para el clima de Perú todo el año",
      "Pierna ancha wide-leg que estiliza con sandalias o tacos",
      "Bolsillos laterales discretos y caída impecable",
    ],
    composition: "Lino ligero transpirable premium",
    care: ["Lavar a mano o ciclo delicado en frío", "Planchar a vapor húmedo"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Tiro medio con caída holgada elegante.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/pantalon-sway-2.jpg", inStock: false },
      { name: "Blanco Marfil", hex: "#F5F2EB", image: "/bahamonde/products/pantalon-sway-1.jpg", inStock: false },
    ],
    gallery: [
      "/bahamonde/products/pantalon-sway-2.jpg",
      "/bahamonde/products/pantalon-sway-1.jpg",
    ],
    rating: 4.99,
    reviewCount: 51,
    completeTheLookSlugs: ["top-halo", "top-90s"],
  },

  // ─── 23. PANTALON MINIMAL ──────────────────────────────────────────────────
  {
    slug: "pantalon-minimal",
    name: "Pantalon minimal",
    price: 240,
    currency: "PEN",
    inStock: false,
    badge: "Lino & Viscosa",
    collections: ["pantalones"],
    shortTagline: "Pantalón sastre recto extra-largo de tiro medio-bajo para tacos.",
    description:
      "Concebido para alargar la figura al máximo. El Pantalon Minimal presenta un corte recto extra-largo diseñado para lucirse con tacones, en una mezcla noble de lino y viscosa que aporta caída pesada y frescura.",
    highlights: [
      "Corte extra-largo estilizador pensado para tacones",
      "Mezcla noble 60% lino y 40% viscosa de caída elegante",
      "Tiro medio-bajo de estética minimalista 90s",
    ],
    composition: "60% lino, 40% viscosa",
    care: ["Lavar a mano con agua fría", "Planchar a vapor suave"],
    modelInfo: "La modelo mide 1.68 m y usa talla S.",
    fitNotes: "Largo pensado para tacones; calce recto fluido.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Negro", hex: "#141414", image: "/bahamonde/products/pantalon-minimal-1.jpg", inStock: false },
      { name: "Blanco Marfil", hex: "#F5F2EB", image: "/bahamonde/products/pantalon-minimal-2.jpg", inStock: false },
    ],
    gallery: [
      "/bahamonde/products/pantalon-minimal-1.jpg",
      "/bahamonde/products/pantalon-minimal-2.jpg",
    ],
    rating: 4.96,
    reviewCount: 48,
    completeTheLookSlugs: ["top-90s", "top-minimal"],
  },
];

export const BAHAMONDE_COLLECTIONS: BahamondeCollection[] = [
  {
    slug: "tops",
    name: "Tops",
    eyebrow: "Segunda piel · Doble forro",
    description:
      "Siluetas minimalistas en tejido second-skin con doble capa para usar sin sostén. Desde nuestro icónico Top 90s hasta cortes asimétricos de atelier.",
    heroImage: "/bahamonde/products/top-90s-2.jpg",
    accentNote: "4 diseños en stock inmediato",
    productSlugs: [
      "top-90s",
      "minitop-90s",
      "top-minimal",
      "top-asimetrico",
      "top-halo",
      "polo-second-skin",
      "camisa-frame",
      "panuelo-verso",
    ],
  },
  {
    slug: "vestidos",
    name: "Vestidos",
    eyebrow: "Sensualidad nocturna",
    description:
      "Mini vestidos escultóricos con cutouts precisos, espaldas descubiertas y caídas fluidas diseñadas para destacar sin esfuerzo.",
    heroImage: "/bahamonde/products/vestido-asimetrico-1.jpg",
    accentNote: "Envío Gratis + Gift incluidos",
    productSlugs: ["vestido-asimetrico", "vestido-drapeado"],
  },
  {
    slug: "faldas",
    name: "Faldas",
    eyebrow: "Movimiento & confianza",
    description:
      "Faldas-short con short interno invisible, siluetas globo tendencia y minis sastreras en popelina y tul drapeado.",
    heroImage: "/bahamonde/products/falda-casual-1.jpg",
    accentNote: "Shorts internos ocultos",
    productSlugs: [
      "falda-casual",
      "falda-globo",
      "minifalda-minimal",
      "falda-silhouette",
      "falda-whisper",
    ],
  },
  {
    slug: "bikinis",
    name: "Bikinis",
    eyebrow: "Resort & Verano Perú",
    description:
      "Trajes de baño minimalistas en 4-way stretch con forro completo. Pensados para el sol de Punta Hermosa, Asia y escapadas de playa.",
    heroImage: "/bahamonde/products/bikini-low-line-1.jpg",
    accentNote: "Forro completo · Cero transparencias",
    productSlugs: ["bikini-low-line", "bikini-clasico-semihilo", "body-contour"],
  },
  {
    slug: "bodys",
    name: "Bodys",
    eyebrow: "Versatilidad 2 en 1",
    description:
      "Piezas moldeadoras de un hombro que transicionan sin esfuerzo del resort a una cena nocturna.",
    heroImage: "/bahamonde/products/body-contour-1.jpg",
    accentNote: "Uso como body o traje de baño",
    productSlugs: ["body-contour"],
  },
  {
    slug: "covers",
    name: "Covers",
    eyebrow: "Capas traslúcidas",
    description:
      "Pareos envolventes en malla ligera, capas de tul con lunares y pañuelos versátiles para elevar tu styling.",
    heroImage: "/bahamonde/products/cover-2.jpg",
    accentNote: "Styling resort & editorial",
    productSlugs: ["cover", "capa-muse", "panuelo-verso"],
  },
  {
    slug: "pantalones",
    name: "Pantalones",
    eyebrow: "Sastrería fluida & lino",
    description:
      "Capris con costuras alargadoras y pantalones wide-leg en lino transpirable confeccionados en nuestro atelier.",
    heroImage: "/bahamonde/products/pantalon-sway-2.jpg",
    accentNote: "Lista VIP de próximo restock",
    productSlugs: ["capri-atelier", "pantalon-sway", "pantalon-minimal"],
  },
  {
    slug: "new-capsule",
    name: "New Capsule · Ed. 02",
    eyebrow: "Edición Limitada de Atelier",
    description:
      "Nuestra cápsula editorial más deseada en tonos Blanco Marfil, Negro y lunares. Regístrate en la lista VIP para recibir alerta antes del restock.",
    heroImage: "/bahamonde/products/capa-muse-1.jpg",
    accentNote: "Acceso prioritario por WhatsApp",
    productSlugs: [
      "capa-muse",
      "top-halo",
      "polo-second-skin",
      "camisa-frame",
      "panuelo-verso",
      "falda-silhouette",
      "falda-whisper",
      "capri-atelier",
      "pantalon-sway",
    ],
  },
];

export function getProductBySlug(slug: string): BahamondeProduct | undefined {
  return BAHAMONDE_PRODUCTS.find((p) => p.slug === slug);
}

export function getCollectionBySlug(slug: string): BahamondeCollection | undefined {
  return BAHAMONDE_COLLECTIONS.find((c) => c.slug === slug);
}

export function getProductsForCollection(collectionSlug: string): BahamondeProduct[] {
  const col = getCollectionBySlug(collectionSlug);
  if (!col) return [];
  return col.productSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is BahamondeProduct => Boolean(p));
}
