"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BAHAMONDE_COLLECTIONS } from "@/content/bahamonde/catalog";

const FEATURED_SLUGS = ["tops", "vestidos", "faldas", "bikinis", "bodys", "covers"];

export function CollectionsBento() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const featured = BAHAMONDE_COLLECTIONS.filter((c) =>
    FEATURED_SLUGS.includes(c.slug)
  );

  return (
    <section className="py-20 lg:py-28 bg-[#F8F7F3]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#5A0E0E] font-semibold mb-2">
              Curaduría por Categoría
            </p>
            <h2 className="font-bh-serif text-4xl sm:text-5xl text-[#141414] leading-[1.03]">
              Explora cada universo<span className="text-[#5A0E0E]">.</span>
            </h2>
          </div>
          <Link
            href="/bahamonde/catalogo/"
            className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#5A0E0E] underline underline-offset-4 hover:text-[#141414]"
          >
            Todas las colecciones →
          </Link>
        </div>

        {/* Interactive Desktop Expandable Strips + Mobile Editorial Grid */}
        <div className="hidden lg:flex gap-3 h-[520px]">
          {featured.map((col) => {
            const isHovered = hoveredSlug === col.slug;
            const someoneHovered = hoveredSlug !== null;
            return (
              <Link
                key={col.slug}
                href={`/bahamonde/coleccion/${col.slug}/`}
                onMouseEnter={() => setHoveredSlug(col.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                style={{
                  flex: isHovered ? "2.4 1 0%" : someoneHovered ? "0.85 1 0%" : "1 1 0%",
                  transition: "flex 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="relative rounded-3xl overflow-hidden group border border-black/10 bg-[#141414]"
              >
                <Image
                  src={col.heroImage}
                  alt={col.name}
                  fill
                  sizes="33vw"
                  className={`object-cover object-top transition-all duration-700 ${
                    isHovered
                      ? "scale-105 brightness-95"
                      : someoneHovered
                      ? "scale-100 brightness-75 saturate-75"
                      : "scale-100 brightness-90"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-md text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#141414]">
                    {col.productSlugs.length} piezas
                  </span>
                  <span className="w-9 h-9 rounded-full bg-white/90 text-[#141414] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 group-hover:bg-[#5A0E0E] group-hover:text-white">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="absolute inset-x-5 bottom-5 text-white">
                  <p className="text-[9.5px] uppercase tracking-[0.2em] text-[#DFC9CA] font-medium">
                    {col.eyebrow}
                  </p>
                  <h3 className="font-bh-serif text-3xl mt-1 leading-none">
                    {col.name}
                  </h3>
                  <p
                    className={`text-xs text-white/80 mt-2 max-w-xs leading-relaxed transition-all duration-500 ${
                      isHovered
                        ? "opacity-100 max-h-24"
                        : "opacity-0 max-h-0 overflow-hidden"
                    }`}
                  >
                    {col.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Mobile / Tablet 2-Column Editorial Bento */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 lg:hidden">
          {featured.map((col) => (
            <Link
              key={col.slug}
              href={`/bahamonde/coleccion/${col.slug}/`}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden group border border-black/10"
            >
              <Image
                src={col.heroImage}
                alt={col.name}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute inset-x-3.5 bottom-3.5 text-white">
                <p className="text-[9px] uppercase tracking-[0.16em] text-[#DFC9CA]">
                  {col.productSlugs.length} piezas
                </p>
                <h3 className="font-bh-serif text-2xl leading-tight mt-0.5">
                  {col.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
