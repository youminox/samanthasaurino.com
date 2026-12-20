import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogClient } from "@/components/bahamonde/CatalogClient";

export const metadata: Metadata = {
  title: "Catálogo & Arma tu Look 3D",
  description:
    "Explora los 23 diseños de BAHAMONDE con nuestro carrusel interactivo 3D, filtros por colección y color, y envío gratis + gift sorpresa desde S/ 299.",
};

export default function BahamondeCatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-32 text-center text-sm text-[#5C5350]">
          Cargando catálogo BAHAMONDE...
        </div>
      }
    >
      <CatalogClient />
    </Suspense>
  );
}
