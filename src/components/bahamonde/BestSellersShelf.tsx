"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BAHAMONDE_PRODUCTS } from "@/content/bahamonde/catalog";
import { ProductCard } from "./ProductCard";

const TABS = [
  { id: "all", label: "Todos (11)" },
  { id: "tops", label: "Tops" },
  { id: "vestidos", label: "Vestidos" },
  { id: "faldas", label: "Faldas" },
  { id: "swim", label: "Bikinis & Bodys" },
];

export function BestSellersShelf() {
  const [activeTab, setActiveTab] = useState("all");

  const inStockProducts = useMemo(
    () => BAHAMONDE_PRODUCTS.filter((p) => p.inStock),
    []
  );

  const filtered = useMemo(() => {
    if (activeTab === "all") return inStockProducts.slice(0, 8);
    if (activeTab === "swim") {
      return inStockProducts.filter(
        (p) =>
          p.collections.includes("bikinis") ||
          p.collections.includes("bodys") ||
          p.collections.includes("covers")
      );
    }
    return inStockProducts.filter((p) => p.collections.includes(activeTab));
  }, [activeTab, inStockProducts]);

  return (
    <section className="py-20 lg:py-28 bg-[#F8F7F3]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header + Animated Pill Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#5A0E0E] font-semibold mb-2">
              Envío Inmediato · En Stock Ahora
            </p>
            <h2 className="font-bh-serif text-4xl sm:text-5xl text-[#141414] leading-[1.03]">
              Disponibles para estrenar hoy<span className="text-[#5A0E0E]">.</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#5C5350] mt-2.5 max-w-xl">
              Pasa el cursor sobre los colores para ver cada tono al instante y elige tu talla en un clic sin salir de aquí.
            </p>
          </div>

          {/* Animated layoutId Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-white border border-black/[0.08] self-start lg:self-auto">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-2 rounded-full text-[10.5px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    isActive ? "text-white" : "text-[#5C5350] hover:text-[#141414]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="bestSellersTabPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#141414]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12">
          {filtered.map((product, idx) => (
            <ProductCard key={product.slug} product={product} index={idx} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/bahamonde/catalogo/"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] font-semibold uppercase tracking-[0.18em] transition-all hover:scale-[1.02] shadow-[0_12px_30px_rgba(20,20,20,0.14)]"
          >
            Ver los 23 diseños del catálogo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
