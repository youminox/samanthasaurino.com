"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Check, Star } from "lucide-react";
import {
  BAHAMONDE_REVIEWS,
  BAHAMONDE_REVIEW_STATS,
  BEBES_MIAS_UGC,
} from "@/content/bahamonde/reviews";
import type { BahamondeColorName } from "@/content/bahamonde/types";
import { formatPen } from "@/content/bahamonde/site";

interface VenzzioReviewsSectionProps {
  /** If provided (on a PDP), prioritizes reviews for this product and enables variant selection */
  productSlug?: string;
  productName?: string;
  onSelectColorFromReview?: (color: BahamondeColorName) => void;
  showUgcStrip?: boolean;
}

const REVIEW_FILTERS = ["Todas", "Tops", "Vestidos", "Faldas", "Bikinis", "Bodys"] as const;

export function VenzzioReviewsSection({
  productSlug,
  productName,
  onSelectColorFromReview,
  showUgcStrip = true,
}: VenzzioReviewsSectionProps) {
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof REVIEW_FILTERS)[number]>("Todas");

  const visibleReviews = useMemo(() => {
    if (productSlug) {
      const exact = BAHAMONDE_REVIEWS.filter((r) => r.productSlug === productSlug);
      const others = BAHAMONDE_REVIEWS.filter((r) => r.productSlug !== productSlug);
      return [...exact, ...others].slice(0, 6);
    }
    if (selectedFilter === "Todas") return BAHAMONDE_REVIEWS.slice(0, 6);
    return BAHAMONDE_REVIEWS.filter((r) => r.category === selectedFilter);
  }, [productSlug, selectedFilter]);

  return (
    <section
      id="resenas-verificadas"
      className="py-20 lg:py-28 bg-[#FFFFFF] border-t border-black/[0.08]"
      aria-label="Reseñas verificadas de clientas en Perú"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Centered Header (Venzzio Conversion Architecture adapted to BAHAMONDE) */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#5A0E0E]/[0.08] text-[#5A0E0E] text-[10px] font-bold uppercase tracking-[0.18em]">
            Prueba social verificada en Perú
          </span>

          <h2 className="font-bh-serif text-4xl sm:text-5xl text-[#141414] leading-[1.06] mt-4">
            {productName
              ? `Más de ${BAHAMONDE_REVIEW_STATS.totalReviews.toLocaleString("es-PE")} #BebesMias Confían en BAHAMONDE`
              : `Más de ${BAHAMONDE_REVIEW_STATS.totalReviews.toLocaleString("es-PE")} #BebesMias Confían en BAHAMONDE`}
          </h2>

          <p className="text-xs sm:text-sm text-[#5C5350] mt-3">
            El {BAHAMONDE_REVIEW_STATS.fiveStarPercent}% de nuestras clientas en Lima y provincias nos califica con 5 estrellas.
          </p>
        </div>

        {/* Summary Score & Animated Distribution Card (Venzzio signature layout) */}
        <div className="rounded-3xl bg-[#F8F7F3] border border-black/[0.08] p-6 sm:p-8 lg:px-10 mb-8 shadow-[0_8px_30px_rgba(20,20,20,0.03)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Big Rating Score Left */}
            <div className="md:col-span-3 flex flex-col items-center justify-center md:border-r md:border-black/10 md:pr-6">
              <span className="font-bh-sans text-5xl font-bold text-[#141414] tracking-tight tabular-nums">
                {BAHAMONDE_REVIEW_STATS.averageRating.toFixed(2)}
              </span>
              <div className="flex items-center gap-1 my-2" aria-label="4.98 de 5 estrellas">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className="w-4 h-4 fill-[#EAB308] text-[#EAB308]"
                  />
                ))}
              </div>
              <p className="text-xs text-[#5C5350] tabular-nums">
                Basado en{" "}
                <strong className="text-[#141414]">
                  {BAHAMONDE_REVIEW_STATS.totalReviews.toLocaleString("es-PE")} reseñas
                </strong>
              </p>
            </div>

            {/* Animated Bars Right */}
            <div className="md:col-span-9 space-y-3">
              {BAHAMONDE_REVIEW_STATS.breakdown.map((row) => {
                const pct = Math.max(
                  1.5,
                  (row.count / BAHAMONDE_REVIEW_STATS.totalReviews) * 100
                );
                return (
                  <div key={row.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-8 font-semibold text-[#141414] flex items-center gap-0.5 tabular-nums shrink-0">
                      {row.stars}
                      <Star className="w-3 h-3 fill-[#141414] text-[#141414]" />
                    </span>
                    <div className="flex-1 h-2.5 rounded-full bg-black/[0.07] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-[#141414]"
                      />
                    </div>
                    <span className="w-12 text-right font-semibold text-[#141414] tabular-nums shrink-0">
                      {row.count.toLocaleString("es-PE")}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Filters (Home mode) */}
        {!productSlug && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {REVIEW_FILTERS.map((cat) => {
              const active = selectedFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedFilter(cat)}
                  className={`relative px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#5A0E0E] text-white"
                      : "bg-[#F8F7F3] text-[#5C5350] hover:text-[#141414] border border-black/[0.08]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Shoppable Review Cards Grid (Exact Venzzio Conversion Card Pattern) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visibleReviews.map((rev, idx) => {
              const isSameProduct = productSlug && rev.productSlug === productSlug;
              return (
                <motion.article
                  layout
                  key={rev.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="rounded-3xl bg-white border border-black/[0.09] hover:border-[#5A0E0E]/35 hover:shadow-[0_14px_34px_rgba(20,20,20,0.06)] transition-all p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    {/* Stars + Fit Note */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-[#EAB308] text-[#EAB308]"
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-[#5C5350]">
                        {rev.dateLabel}
                      </span>
                    </div>

                    {/* Quoted Bold Title */}
                    <h3 className="font-bh-sans text-[15px] font-bold text-[#141414] leading-snug">
                      &ldquo;{rev.title}&rdquo;
                    </h3>

                    {/* Authentic Body */}
                    <p className="text-xs text-[#5C5350] leading-[1.68] mt-2.5">
                      {rev.body}
                    </p>

                    {rev.fitSummary && (
                      <p className="text-[10.5px] font-medium text-[#5A0E0E] mt-2.5">
                        {rev.fitSummary}
                      </p>
                    )}
                  </div>

                  <div className="space-y-3.5">
                    {/* Shoppable Purchased-Garment Pill (Venzzio signature widget) */}
                    {isSameProduct && onSelectColorFromReview ? (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectColorFromReview(rev.colorName);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="w-full flex items-center gap-3 p-2.5 rounded-2xl bg-[#F8F7F3] hover:bg-[#F1E8E6] border border-black/[0.07] transition-colors text-left cursor-pointer group"
                      >
                        <div className="relative w-10 h-11 rounded-lg overflow-hidden bg-white shrink-0">
                          <Image
                            src={rev.productImage}
                            alt={rev.productName}
                            fill
                            sizes="40px"
                            className="object-cover object-top"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#5C5350]">
                            MODELO COMPRADO · ELEGIR ↑
                          </p>
                          <p className="text-xs font-bold text-[#141414] truncate">
                            {rev.productName} · {rev.colorName} / {rev.sizeBought}
                          </p>
                        </div>
                        <ArrowUp className="w-3.5 h-3.5 text-[#5A0E0E] shrink-0 group-hover:-translate-y-0.5 transition-transform" />
                      </button>
                    ) : (
                      <Link
                        href={`/bahamonde/producto/${rev.productSlug}/`}
                        className="w-full flex items-center gap-3 p-2.5 rounded-2xl bg-[#F8F7F3] hover:bg-[#F1E8E6] border border-black/[0.07] transition-colors group"
                      >
                        <div className="relative w-10 h-11 rounded-lg overflow-hidden bg-white shrink-0">
                          <Image
                            src={rev.productImage}
                            alt={rev.productName}
                            fill
                            sizes="40px"
                            className="object-cover object-top"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#5C5350]">
                            PRENDA COMPRADA · VER ↑
                          </p>
                          <p className="text-xs font-bold text-[#141414] truncate">
                            {rev.productName} · {rev.colorName} / {rev.sizeBought}
                          </p>
                        </div>
                        <ArrowUp className="w-3.5 h-3.5 text-[#5A0E0E] shrink-0 group-hover:-translate-y-0.5 transition-transform" />
                      </Link>
                    )}

                    {/* Author + Verified Footer */}
                    <div className="flex items-center justify-between pt-2 border-t border-black/[0.06] text-[11px]">
                      <span className="font-medium text-[#5C5350]">
                        {rev.author} · {rev.city}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <Check className="w-3.5 h-3.5" />
                        Compra verificada
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* #BebesMias Shoppable Community Strip */}
        {showUgcStrip && (
          <div className="mt-16 pt-14 border-t border-black/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#5A0E0E] font-semibold mb-1">
                  Comunidad en Instagram · #BebesMias
                </p>
                <h3 className="font-bh-serif text-3xl sm:text-4xl text-[#141414]">
                  Cómo lo llevan nuestras <span className="italic text-[#5A0E0E]">bebés</span>
                </h3>
              </div>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#141414] hover:text-[#5A0E0E]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                @bahamondebrand
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
              {BEBES_MIAS_UGC.map((ugc) => (
                <Link
                  key={ugc.id}
                  href={`/bahamonde/producto/${ugc.productSlug}/`}
                  className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#EFEAE6] border border-black/[0.08]"
                >
                  <Image
                    src={ugc.image}
                    alt={`${ugc.handle} usando ${ugc.productName}`}
                    fill
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[9.5px] font-medium">
                    {ugc.handle}
                  </div>
                  <div className="absolute inset-x-3 bottom-3 text-white">
                    <p className="text-[11px] leading-snug line-clamp-2 text-white/90 mb-2">
                      {ugc.caption}
                    </p>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#141414] text-[9.5px] font-bold uppercase tracking-[0.1em]">
                      {ugc.productName} · {formatPen(ugc.price)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
