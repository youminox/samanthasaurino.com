"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Sparkles, X } from "lucide-react";

const IMPROVEMENTS = [
  "Home enfocado en prendas En Stock (hoy su web actual muestra 21/21 agotados en Home)",
  "Hero interactivo Runway Store + Catálogo 3D Outfit Carousel con pines clicables y bundle 10% OFF",
  "Catálogo depurado a 23 fichas limpias con selector de color (sin las 54 URLs duplicadas de Wix)",
  "Motor de ticket promedio S/ 299: barra gamificada en bolsa + Gift Sorpresa automático",
  "Sección de reseñas verificadas en Perú clicables directo a cada prenda + WhatsApp & Yape/Plin",
  "Cumplimiento legal Perú completo: Privacidad, Términos, Cookies y Libro de Reclamaciones",
];

export function BahamondeDemoBadge() {
  const [dismissed, setDismissed] = useState(false);
  const [openPitch, setOpenPitch] = useState(false);

  if (dismissed) return null;

  return (
    <>
      <div className="fixed bottom-4 left-3 sm:left-4 z-40 max-w-[calc(100vw-185px)] sm:max-w-none flex items-center gap-1 rounded-full bg-[#141414]/92 text-[#F8F7F3] pl-2.5 sm:pl-3.5 pr-1.5 sm:pr-2 py-2 shadow-[0_12px_32px_rgba(20,20,20,0.28)] border border-white/15 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setOpenPitch(true)}
          className="flex items-center gap-2 text-left cursor-pointer group min-w-0"
        >
          <span className="w-2 h-2 rounded-full bg-[#E6A4A4] animate-pulse shrink-0" />
          <span className="text-[10.5px] sm:text-[11px] font-medium tracking-[0.02em] group-hover:text-[#F3D2D2] transition-colors truncate">
            Propuesta de Rediseño por <strong>Samantha Saurino</strong>
          </span>
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Ocultar aviso de propuesta"
          className="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <AnimatePresence>
        {openPitch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenPitch(false)}
            className="fixed inset-0 z-[70] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#F8F7F3] p-6 sm:p-8 shadow-2xl border border-black/10"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5A0E0E]/10 text-[#5A0E0E] text-[10px] font-semibold uppercase tracking-[0.14em]">
                    <Sparkles className="w-3 h-3" />
                    Demo Comercial · Samantha Saurino
                  </span>
                  <h3 className="font-bh-serif text-3xl text-[#141414] mt-2">
                    Mejoras diseñadas para elevar ventas en BAHAMONDE
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenPitch(false)}
                  aria-label="Cerrar resumen"
                  className="w-8 h-8 rounded-full hover:bg-black/5 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ul className="space-y-2.5 my-5">
                {IMPROVEMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs text-[#141414] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#5A0E0E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-4 border-t border-black/10">
                <span className="text-[11px] text-[#5C5350]">
                  Alojado en samanthasaurino.com/bahamonde
                </span>
                <button
                  type="button"
                  onClick={() => setOpenPitch(false)}
                  className="px-5 py-2.5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] uppercase tracking-[0.14em] font-medium transition-colors cursor-pointer"
                >
                  Seguir explorando
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
