export const BAHAMONDE_SITE = {
  brandName: "BAHAMONDE",
  wordmark: "bahamonde.",
  monogram: "PB©",
  tagline: "Sensualidad, minimalismo y elegancia",
  origin: "Hecho en nuestro atelier en Perú",
  basePath: "/bahamonde",
  currencySymbol: "S/",
  freeShippingThreshold: 299,
  shippingLima: 10,
  shippingProvinces: 19,
  whatsappNumber: "51993770088",
  whatsappDisplay: "+51 993 770 088",
  email: "bahamondep1@gmail.com",
  schedule: "Lunes a Viernes · 8:00 a.m. – 5:00 p.m. (Hora Perú)",
  addressLima: "179 Jirón Centenario, Lima 15063, Perú",
  addressAtelier: "Atelier BAHAMONDE · Lima & Trujillo, Perú",
  instagramHandle: "@bahamondebrand",
  tiktokHandle: "@bahamondebrand",
  paymentMethods: ["Yape", "Plin", "Visa", "Mastercard", "Amex"],
  announcements: [
    "Envío Gratis + Gift Sorpresa desde S/ 299",
    "Hecho en nuestro Atelier en Perú · Doble Forro",
    "Envío Express Lima (1–2 días) · Yape, Plin y Tarjetas",
  ],
};

export const SIZE_GUIDE_ROWS = [
  {
    size: "S",
    busto: "86 – 91 cm",
    cintura: "67 – 72 cm",
    cadera: "94 – 99 cm",
    equivalencia: "34 – 36",
  },
  {
    size: "M",
    busto: "93 – 98 cm",
    cintura: "74 – 79 cm",
    cadera: "100 – 105 cm",
    equivalencia: "38",
  },
  {
    size: "L",
    busto: "100 – 105 cm",
    cintura: "81 – 86 cm",
    cadera: "106 – 111 cm",
    equivalencia: "40 – 42",
  },
];

export const FAQ_CATEGORIES = [
  {
    id: "pedidos",
    label: "Mis pedidos",
    items: [
      {
        q: "¿Cómo realizo un pedido en BAHAMONDE?",
        a: "Selecciona tu prenda, elige el color y tu talla (puedes consultar nuestra Guía de Tallas en cm) y haz clic en «Añadir a la bolsa». Desde el carrito podrás completar tus datos de envío en Lima o provincias y pagar con Tarjeta, Yape o Plin, o cerrar tu pedido directamente asistida por nuestro WhatsApp.",
      },
      {
        q: "¿Cómo hago seguimiento a mi pedido?",
        a: "Una vez que tu prenda salga de nuestro atelier, recibirás un correo electrónico y un mensaje con tu código de seguimiento para rastrear tu entrega en tiempo real.",
      },
      {
        q: "¿Puedo modificar o cancelar mi compra?",
        a: "Sí, puedes solicitar cambios de dirección, talla o cancelaciones siempre que el pedido aún se encuentre en preparación en almacén. Escríbenos cuanto antes a bahamondep1@gmail.com o por WhatsApp al +51 993 770 088.",
      },
      {
        q: "¿Cómo funciona el Gift Sorpresa?",
        a: "Todos los pedidos que superen los S/ 299.00 desbloquean automáticamente envío gratis a todo el Perú más un Gift Sorpresa curado en nuestro atelier sin costo adicional.",
      },
    ],
  },
  {
    id: "envios",
    label: "Envíos",
    items: [
      {
        q: "¿Cuánto demora el envío a Lima y Provincias?",
        a: "Despachamos en 1 a 3 días hábiles desde la confirmación del pago. En Lima Metropolitana el delivery a domicilio tarda 1 a 2 días hábiles (S/ 10.00). Para otras provincias del Perú, el plazo estimado es de 2 a 7 días hábiles (S/ 19.00).",
      },
      {
        q: "¿Cuándo el envío es gratis?",
        a: "El envío es 100% gratuito a todo el Perú en pedidos iguales o superiores a S/ 299.00, e incluye además nuestro Gift Sorpresa.",
      },
      {
        q: "¿Puedo coordinar una entrega urgente en Lima?",
        a: "Si necesitas tu look para un evento el mismo día o al día siguiente en Lima, escríbenos por WhatsApp al +51 993 770 088 antes de finalizar tu compra para verificar disponibilidad de motorizado express.",
      },
    ],
  },
  {
    id: "cambios",
    label: "Cambios, devoluciones y reembolso",
    items: [
      {
        q: "¿Cuál es la política de devoluciones?",
        a: "Aceptamos devoluciones dentro de los 14 días calendario desde el despacho únicamente si la prenda presenta algún defecto de fábrica, daño o error en el artículo enviado. Debe estar sin uso, con todas sus etiquetas originales y en su empaque sellado.",
      },
      {
        q: "¿Puedo hacer cambio de talla?",
        a: "Sí. Si tu pedido ya salió de preparación y necesitas otra talla, gestionamos el cambio de talla sujeto a disponibilidad de stock asumiendo el costo de delivery adicional.",
      },
      {
        q: "¿En cuánto tiempo se procesa un reembolso?",
        a: "Una vez verificada la prenda (hasta 2 días hábiles tras su recepción en nuestro atelier), el reembolso al método de pago original se completa dentro de un máximo de 14 días (3 a 5 días hábiles de abono bancario). Las prendas en liquidación o Sale son venta final.",
      },
    ],
  },
];

export function formatPen(amount: number): string {
  return `S/ ${amount.toFixed(2).replace(/\.00$/, "")}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BAHAMONDE_SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
