import React from "react";
import type { Metadata } from "next";
import { LegalPageShell } from "@/components/bahamonde/LegalPageShell";
import { BAHAMONDE_SITE } from "@/content/bahamonde/site";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description: "Condiciones generales de compra, precios en soles (PEN), pagos y garantías de BAHAMONDE Perú.",
};

export default function BahamondeTermsPage() {
  return (
    <LegalPageShell
      title="Términos y Condiciones"
      eyebrow="Condiciones de Compra"
      updatedAt="2026"
      currentPath="/bahamonde/terminos-y-condiciones/"
    >
      <h2>1. Moneda, Precios y Disponibilidad</h2>
      <p>
        Todos los precios mostrados en <strong>{BAHAMONDE_SITE.brandName}</strong> están expresados en{" "}
        <strong>Soles Peruanos (S/ · PEN)</strong> e incluyen los impuestos aplicables según ley. La disponibilidad de stock se indica de forma transparente en cada prenda; los diseños marcados como <em>Próximo Restock VIP</em> corresponden a lotes limitados de atelier en reposición.
      </p>

      <h2>2. Promoción de Envío Gratis y Gift Sorpresa</h2>
      <p>
        Todos los pedidos cuyo subtotal final sea igual o superior a <strong>S/ 299.00</strong> incluyen envío gratuito a todo el Perú más un Gift Sorpresa seleccionado por nuestro atelier, sujeto a stock de campaña.
      </p>

      <h2>3. Medios de Pago Aceptados</h2>
      <p>
        Aceptamos pagos mediante tarjetas de crédito y débito (Visa, Mastercard, American Express), transferencias instantáneas <strong>Yape y Plin</strong>, y coordinación asistida vía WhatsApp oficial ({BAHAMONDE_SITE.whatsappDisplay}).
      </p>

      <h2>4. Modificaciones y Cancelaciones</h2>
      <p>
        Los pedidos pueden modificarse o cancelarse únicamente mientras se encuentren en estado de preparación en almacén, escribiendo a {BAHAMONDE_SITE.email} o a nuestro WhatsApp oficial.
      </p>

      <h2>5. Prendas en Liquidación (Sale)</h2>
      <p>
        Las prendas adquiridas con descuento de liquidación o campaña <em>Sale</em> constituyen venta final y no admiten cambios, devoluciones ni reembolsos, salvo defecto comprobado de fabricación.
      </p>
    </LegalPageShell>
  );
}
