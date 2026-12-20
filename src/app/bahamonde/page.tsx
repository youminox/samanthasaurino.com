import React from "react";
import { RunwayHero } from "@/components/bahamonde/RunwayHero";
import { KineticMarquee } from "@/components/bahamonde/KineticMarquee";
import { BestSellersShelf } from "@/components/bahamonde/BestSellersShelf";
import { OutfitCarousel } from "@/components/bahamonde/OutfitCarousel";
import { CollectionsBento } from "@/components/bahamonde/CollectionsBento";
import { AtelierStorytelling } from "@/components/bahamonde/AtelierStorytelling";
import { NewCapsuleVipSection } from "@/components/bahamonde/NewCapsuleVipSection";
import { VenzzioReviewsSection } from "@/components/bahamonde/VenzzioReviewsSection";

export default function BahamondeHomePage() {
  return (
    <>
      {/* 1. Hero Editorial Interactivo — Inspiración Noct (runway-store) */}
      <RunwayHero />

      {/* 2. Cinta Cinética Editorial de Valor & Confianza */}
      <KineticMarquee />

      {/* 3. Disponibles Ahora — Best Sellers En Stock con Quick-Add */}
      <BestSellersShelf />

      {/* 4. Catálogo Interactivo 3D — Inspiración Trylook (outfit-carousel) */}
      <OutfitCarousel />

      {/* 5. Bento Editorial Expandible de Colecciones */}
      <CollectionsBento />

      {/* 6. Storytelling Interactivo del Atelier en Perú */}
      <AtelierStorytelling />

      {/* 7. New Capsule Edición 02 — Spotlight & Lista VIP Restock */}
      <NewCapsuleVipSection />

      {/* 8. Prueba Social Verificada Estilo Venzzio + Comunidad #BebesMias */}
      <VenzzioReviewsSection />
    </>
  );
}
