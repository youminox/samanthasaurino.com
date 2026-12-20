"use client";

import React from "react";
import { Sparkles } from "lucide-react";

const ITEMS_ROW_1 = [
  "HECHO EN NUESTRO ATELIER EN PERÚ",
  "ENVÍO GRATIS + GIFT SORPRESA DESDE S/ 299",
  "DOBLE FORRO SECOND-SKIN SIN SOSTÉN",
  "YAPE · PLIN · TARJETAS",
  "ENVÍO EXPRESS LIMA 1–2 DÍAS",
  "SENSUALIDAD · MINIMALISMO · ELEGANCIA",
];

export function KineticMarquee() {
  return (
    <div className="w-full bg-[#141414] text-[#F8F7F3] py-3.5 overflow-hidden border-y border-white/10 select-none">
      <div className="bh-marquee-track items-center">
        {[...ITEMS_ROW_1, ...ITEMS_ROW_1].map((text, idx) => (
          <div
            key={`${text}-${idx}`}
            className="flex items-center gap-6 pr-6 text-[10.5px] uppercase tracking-[0.22em] font-medium text-[#F8F7F3]/90 whitespace-nowrap"
          >
            <span>{text}</span>
            <Sparkles className="w-3 h-3 text-[#DFC9CA]" />
          </div>
        ))}
      </div>
    </div>
  );
}
