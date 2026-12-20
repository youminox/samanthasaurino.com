import React from "react";
import type { Metadata } from "next";
import { LegalPageShell } from "@/components/bahamonde/LegalPageShell";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "Información sobre el uso de cookies técnicas y almacenamiento local en BAHAMONDE.",
};

export default function BahamondeCookiesPage() {
  return (
    <LegalPageShell
      title="Política de Cookies"
      eyebrow="Transparencia Digital"
      updatedAt="2026"
      currentPath="/bahamonde/politica-de-cookies/"
    >
      <h2>1. ¿Qué son las Cookies?</h2>
      <p>
        Las cookies y tecnologías de almacenamiento local son pequeños archivos que tu navegador guarda para recordar tu bolsa de compras, tus prendas favoritas y mejorar la velocidad de navegación.
      </p>

      <h2>2. Tipos de Cookies Utilizadas</h2>
      <ul>
        <li>
          <strong>Técnicas y funcionales (esenciales):</strong> mantienen los artículos en tu bolsa de compras, tus favoritos y tus selecciones de talla mientras exploras el catálogo.
        </li>
        <li>
          <strong>Analíticas (opcionales):</strong> permiten comprender qué colecciones y tallas despiertan mayor interés para mejorar la experiencia de compra.
        </li>
      </ul>

      <h2>3. Gestión y Desactivación</h2>
      <p>
        Puedes restringir, bloquear o eliminar las cookies desde la configuración de tu navegador (Chrome, Safari, Firefox o Edge) en cualquier momento. Ten en cuenta que deshabilitar el almacenamiento local puede impedir que tu bolsa de compras conserve sus artículos entre visitas.
      </p>
    </LegalPageShell>
  );
}
