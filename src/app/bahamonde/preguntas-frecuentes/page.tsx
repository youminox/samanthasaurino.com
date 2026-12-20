"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { FAQ_CATEGORIES, buildWhatsAppUrl } from "@/content/bahamonde/site";

export default function BahamondeFaqPage() {
  const [activeCat, setActiveCat] = useState(FAQ_CATEGORIES[0].id);
  const [openQ, setOpenQ] = useState<string>(FAQ_CATEGORIES[0].items[0].q);

  const current =
    FAQ_CATEGORIES.find((c) => c.id === activeCat) ?? FAQ_CATEGORIES[0];

  return (
    <div className="pt-28 pb-24 bg-[#F8F7F3] min-h-screen">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#5A0E0E] font-semibold mb-2">
            Centro de Ayuda · BAHAMONDE Perú
          </p>
          <h1 className="font-bh-serif text-4xl sm:text-5xl text-[#141414]">
            Preguntas Frecuentes<span className="text-[#5A0E0E]">.</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5350] mt-2.5">
            Todo lo que necesitas saber sobre pedidos, entregas en Lima y provincias, gift sorpresa y cambios de talla.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCat(cat.id);
                setOpenQ(cat.items[0].q);
              }}
              className={`px-5 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activeCat === cat.id
                  ? "bg-[#5A0E0E] text-white"
                  : "bg-white border border-black/10 text-[#5C5350] hover:text-[#141414]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="rounded-3xl bg-white border border-black/[0.08] divide-y divide-black/[0.08] overflow-hidden">
          {current.items.map((item) => {
            const isOpen = openQ === item.q;
            return (
              <div key={item.q} className="p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => setOpenQ(isOpen ? "" : item.q)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-bh-serif text-xl sm:text-2xl text-[#141414]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#5A0E0E] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden text-xs sm:text-sm text-[#5C5350] leading-relaxed pt-3"
                    >
                      {item.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href={buildWhatsAppUrl("Hola BAHAMONDE! Tengo una consulta sobre mi pedido.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            ¿Aún tienes dudas? Escríbenos por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
