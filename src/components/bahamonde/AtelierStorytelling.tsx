"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CHAPTERS = [
  {
    number: "01",
    title: "Segunda Piel · Doble Forro",
    subtitle: "80% Nailon · 20% Elastano 4-Way Stretch",
    body: "Cada top y bikini BAHAMONDE está confeccionado en doble capa de la misma tela ultra suave. Ofrece soporte natural para que puedas llevar tus escotes halter y espaldas descubiertas sin sostén y sin transparencias.",
    image: "/bahamonde/products/top-90s-2.jpg",
    stat: "0% transparencias",
  },
  {
    number: "02",
    title: "Sensualidad Minimalista",
    subtitle: "Cortes precisos que celebran tu silueta",
    body: "Eliminamos todo lo innecesario para enfocarnos en líneas limpias, cutouts estratégicos y drapeados fluidos. Prendas diseñadas para acompañarte de un sunset en Punta Hermosa a una cena en Barranco.",
    image: "/bahamonde/products/vestido-asimetrico-1.jpg",
    stat: "Patronaje exclusivo",
  },
  {
    number: "03",
    title: "Hecho en Nuestro Atelier en Perú",
    subtitle: "Producción local consciente en lotes pequeños",
    body: "No producimos en masa. Cada cápsula se corta, cose y revisa prenda por prenda en nuestro atelier peruano, garantizando costuras limpias, calce real y una experiencia de unboxing inolvidable.",
    image: "/bahamonde/products/capa-muse-1.jpg",
    stat: "Atelier Perú",
  },
];

export function AtelierStorytelling() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-20 lg:py-28 bg-[#EFEAE6] border-y border-black/[0.08]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Dynamic Editorial Photo Frame */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden bg-[#DFC9CA] shadow-[0_24px_60px_rgba(20,20,20,0.12)] border border-black/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={CHAPTERS[active].number}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={CHAPTERS[active].image}
                    alt={CHAPTERS[active].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-black/10 flex items-center justify-between">
                <div>
                  <p className="text-[9.5px] uppercase tracking-[0.18em] text-[#5A0E0E] font-semibold">
                    Capítulo {CHAPTERS[active].number}
                  </p>
                  <p className="text-xs font-semibold text-[#141414]">
                    {CHAPTERS[active].subtitle}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#5A0E0E] text-white text-[10px] font-semibold uppercase tracking-[0.1em] shrink-0">
                  {CHAPTERS[active].stat}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Chapters */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#5A0E0E] font-semibold mb-2">
                Manifiesto BAHAMONDE
              </p>
              <h2 className="font-bh-serif text-4xl sm:text-5xl text-[#141414] leading-[1.04]">
                Diseñado para sentirse como una{" "}
                <span className="italic text-[#5A0E0E]">segunda piel</span>.
              </h2>
            </div>

            <div className="space-y-3">
              {CHAPTERS.map((chap, idx) => {
                const isSelected = active === idx;
                return (
                  <button
                    key={chap.number}
                    type="button"
                    onClick={() => setActive(idx)}
                    onMouseEnter={() => setActive(idx)}
                    className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "bg-white border-[#5A0E0E]/35 shadow-[0_12px_32px_rgba(90,14,14,0.08)]"
                        : "bg-white/45 border-black/[0.07] hover:bg-white/80"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-bh-serif text-2xl tabular-nums ${
                            isSelected ? "text-[#5A0E0E]" : "text-[#5C5350]/50"
                          }`}
                        >
                          {chap.number}
                        </span>
                        <h3 className="font-bh-serif text-2xl sm:text-[26px] text-[#141414]">
                          {chap.title}
                        </h3>
                      </div>
                      <span
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${
                          isSelected ? "bg-[#5A0E0E]" : "bg-black/15"
                        }`}
                      />
                    </div>
                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden text-xs sm:text-sm text-[#5C5350] leading-relaxed pl-10 pt-2.5"
                        >
                          {chap.body}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>

            <Link
              href="/bahamonde/la-marca/"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              Conoce nuestra historia
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
