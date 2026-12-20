import React from "react";
import type { Metadata } from "next";
import { LegalPageShell } from "@/components/bahamonde/LegalPageShell";
import { BAHAMONDE_SITE } from "@/content/bahamonde/site";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: "Política de protección de datos personales de BAHAMONDE conforme a la Ley N.° 29733 del Perú.",
};

export default function BahamondePrivacyPage() {
  return (
    <LegalPageShell
      title="Política de Privacidad"
      eyebrow="Protección de Datos · Ley N.° 29733"
      updatedAt="2026"
      currentPath="/bahamonde/politica-de-privacidad/"
    >
      <h2>1. Compromiso de Privacidad</h2>
      <p>
        En <strong>{BAHAMONDE_SITE.brandName}</strong> protegemos tus datos personales conforme a la{" "}
        <strong>Ley N.° 29733 (Ley de Protección de Datos Personales del Perú)</strong> y su Reglamento (D.S. N.° 003-2013-JUS). Esta política explica cómo recopilamos, utilizamos y resguardamos tu información cuando realizas compras o te suscribes a nuestro club.
      </p>

      <h2>2. Datos que Recopilamos</h2>
      <ul>
        <li>Datos identificativos y de contacto: nombres, apellidos, correo electrónico y número de WhatsApp/teléfono.</li>
        <li>Datos de envío y facturación: dirección, distrito, provincia y referencias de entrega.</li>
        <li>Preferencias comerciales: tallas consultadas, lista de espera VIP (Restock) y suscripción al newsletter.</li>
      </ul>

      <h2>3. Finalidad del Tratamiento</h2>
      <p>Utilizamos tus datos estrictamente para:</p>
      <ul>
        <li>Gestionar pedidos, envíos a Lima y provincias, emisión de comprobantes y seguimiento de entrega.</li>
        <li>Atender consultas de tallas, cambios, devoluciones y reclamos a través del Libro de Reclamaciones.</li>
        <li>Enviarte alertas de restock de New Capsule o beneficios del Club #BebesMias solo si brindas tu consentimiento.</li>
      </ul>

      <h2>4. Derechos ARCO</h2>
      <p>
        En cualquier momento puedes ejercer tus derechos de <strong>Acceso, Rectificación, Cancelación y Oposición (ARCO)</strong> escribiendo a{" "}
        <strong>{BAHAMONDE_SITE.email}</strong> con el asunto &ldquo;Derechos ARCO — Protección de Datos&rdquo;.
      </p>
    </LegalPageShell>
  );
}
