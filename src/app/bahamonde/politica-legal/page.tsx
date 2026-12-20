import React from "react";
import type { Metadata } from "next";
import { LegalPageShell } from "@/components/bahamonde/LegalPageShell";
import { BAHAMONDE_SITE } from "@/content/bahamonde/site";

export const metadata: Metadata = {
  title: "Aviso y Política Legal",
  description: "Información legal, titularidad comercial y propiedad intelectual de BAHAMONDE Perú.",
};

export default function BahamondeLegalNoticePage() {
  return (
    <LegalPageShell
      title="Aviso y Política Legal"
      eyebrow="Identificación Comercial"
      updatedAt="2026"
      currentPath="/bahamonde/politica-legal/"
    >
      <h2>1. Titularidad y Objeto</h2>
      <p>
        El presente sitio web corresponde a la propuesta interactiva de tienda virtual de la marca{" "}
        <strong>{BAHAMONDE_SITE.brandName} ({BAHAMONDE_SITE.monogram})</strong>, dedicada al diseño y comercialización de prendas femeninas minimalistas confeccionadas en su atelier en la República del Perú.
      </p>
      <ul>
        <li>
          <strong>Nombre comercial:</strong> {BAHAMONDE_SITE.brandName}
        </li>
        <li>
          <strong>Domicilio comercial:</strong> {BAHAMONDE_SITE.addressLima}
        </li>
        <li>
          <strong>Correo electrónico oficial:</strong> {BAHAMONDE_SITE.email}
        </li>
        <li>
          <strong>WhatsApp de atención:</strong> {BAHAMONDE_SITE.whatsappDisplay}
        </li>
      </ul>

      <h2>2. Propiedad Intelectual e Industrial</h2>
      <p>
        Todos los diseños de prendas, fotografías de catálogo, logotipos, monogramas ({BAHAMONDE_SITE.monogram}), textos editoriales y elementos gráficos pertenecen a sus respectivos titulares y se encuentran protegidos por las normas de propiedad intelectual vigentes en el Perú y tratados internacionales. Queda prohibida su reproducción no autorizada con fines comerciales.
      </p>

      <h2>3. Condiciones de Acceso y Uso</h2>
      <p>
        El acceso y navegación por esta tienda online atribuyen la condición de usuario e implican el compromiso de hacer un uso diligente y lícito del sitio, respetando los derechos de terceros y la legislación peruana aplicable.
      </p>

      <h2>4. Legislación Aplicable y Jurisdicción</h2>
      <p>
        El presente Aviso Legal se rige íntegramente por las leyes de la República del Perú, incluyendo el Código de Protección y Defensa del Consumidor (Ley N.° 29571) y normativa complementaria de INDECOPI.
      </p>
    </LegalPageShell>
  );
}
