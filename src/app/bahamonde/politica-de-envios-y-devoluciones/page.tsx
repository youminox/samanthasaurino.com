import React from "react";
import type { Metadata } from "next";
import { LegalPageShell } from "@/components/bahamonde/LegalPageShell";
import { BAHAMONDE_SITE } from "@/content/bahamonde/site";

export const metadata: Metadata = {
  title: "Política de Envíos, Cambios y Devoluciones",
  description: "Plazos y tarifas de envío en Lima y provincias del Perú, cambios de talla y garantía de 14 días.",
};

export default function BahamondeShippingReturnsPage() {
  return (
    <LegalPageShell
      title="Envíos, Cambios y Devoluciones"
      eyebrow="Logística & Garantía Perú"
      updatedAt="2026"
      currentPath="/bahamonde/politica-de-envios-y-devoluciones/"
    >
      <h2>1. Tiempos y Tarifas de Envío</h2>
      <p>
        Realizamos despachos a todo el Perú dentro de <strong>1 a 3 días hábiles</strong> posteriores a la confirmación de tu compra:
      </p>
      <ul>
        <li>
          <strong>Lima Metropolitana:</strong> entrega a domicilio en 1 a 2 días hábiles — <strong>S/ 10.00</strong>.
        </li>
        <li>
          <strong>Provincias del Perú:</strong> entrega en 2 a 7 días hábiles — <strong>S/ 19.00</strong>.
        </li>
        <li>
          <strong>Pedidos superiores a S/ 299.00:</strong> <strong>Envío Gratis</strong> a todo el Perú + Gift Sorpresa incluido.
        </li>
      </ul>

      <h2>2. Cambios de Talla</h2>
      <p>
        Si necesitas cambiar la talla de tu prenda una vez entregado el pedido, podemos gestionarlo sujeto a disponibilidad de stock en nuestro atelier. La prenda debe encontrarse sin uso, sin perfumes ni manchas, con sus etiquetas originales intactas y en su empaque original. El cliente asume el costo de delivery adicional del cambio.
      </p>

      <h2>3. Devoluciones y Reembolsos (Plazo 14 Días)</h2>
      <p>
        Aceptamos devoluciones dentro de los <strong>14 días calendario</strong> desde el despacho únicamente en caso de prenda defectuosa, dañada o error en el artículo enviado. Una vez recibida en nuestro atelier y verificada (hasta 2 días hábiles), el reembolso al método de pago original se gestiona en un plazo máximo de 14 días (3 a 5 días hábiles según la entidad bancaria).
      </p>

      <h2>4. Canales de Gestión</h2>
      <p>
        Para iniciar un cambio o reportar una incidencia, contáctanos por WhatsApp al{" "}
        <strong>{BAHAMONDE_SITE.whatsappDisplay}</strong> o escríbenos a{" "}
        <strong>{BAHAMONDE_SITE.email}</strong> adjuntando tu número de pedido y fotos de la prenda.
      </p>
    </LegalPageShell>
  );
}
