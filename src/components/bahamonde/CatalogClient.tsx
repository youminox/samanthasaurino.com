"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import {
  BAHAMONDE_COLLECTIONS,
  BAHAMONDE_PRODUCTS,
} from "@/content/bahamonde/catalog";
import { ProductCard } from "./ProductCard";
import { OutfitCarousel } from "./OutfitCarousel";
import { useBahamondeStore } from "./BahamondeStoreContext";

export function CatalogClient() {
  const searchParams = useSearchParams();
  const initialFav = searchParams.get("favoritos") === "1";
  const { wishlist } = useBahamondeStore();

  const [collectionFilter, setCollectionFilter] = useState<string>("all");
  const [availability, setAvailability] = useState<
    "all" | "in-stock" | "restock" | "favorites"
  >(initialFav ? "favorites" : "all");
  const [colorFilter, setColorFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">(
    "featured"
  );

  const filteredProducts = useMemo(() => {
    let list = [...BAHAMONDE_PRODUCTS];

    if (collectionFilter !== "all") {
      list = list.filter((p) => p.collections.includes(collectionFilter));
    }
    if (availability === "in-stock") {
      list = list.filter((p) => p.inStock);
    } else if (availability === "restock") {
      list = list.filter((p) => !p.inStock);
    } else if (availability === "favorites") {
      list = list.filter((p) => wishlist.includes(p.slug));
    }

    if (colorFilter !== "all") {
      list = list.filter((p) =>
        p.colors.some((c) =>
          c.name.toLowerCase().includes(colorFilter.toLowerCase())
        )
      );
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => Number(b.inStock) - Number(a.inStock));
    }

    return list;
  }, [collectionFilter, availability, colorFilter, sortBy, wishlist]);

  return (
    <div className="pt-24 bg-[#F8F7F3]">
      {/* Trylook 3D Outfit Carousel integrated right into Catalog */}
      <OutfitCarousel compactHeading />

      {/* Full Filterable 23-Product Catalog Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#5A0E0E] font-semibold mb-1.5">
              Catálogo Completo · 23 Diseños Canónicos
            </p>
            <h1 className="font-bh-serif text-4xl sm:text-5xl text-[#141414]">
              Toda la colección BAHAMONDE
            </h1>
          </div>
          <p className="text-xs text-[#5C5350] tabular-nums">
            Mostrando <strong className="text-[#141414]">{filteredProducts.length}</strong>{" "}
            de {BAHAMONDE_PRODUCTS.length} diseños
          </p>
        </div>

        {/* Filter Bar */}
        <div className="rounded-3xl bg-white border border-black/[0.08] p-4 sm:p-5 mb-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#5C5350] font-semibold mr-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#5A0E0E]" />
              Colección:
            </span>
            <button
              type="button"
              onClick={() => setCollectionFilter("all")}
              className={`px-3.5 py-1.5 rounded-full text-[10.5px] font-semibold uppercase tracking-[0.12em] cursor-pointer transition-colors ${
                collectionFilter === "all"
                  ? "bg-[#141414] text-white"
                  : "bg-[#F8F7F3] text-[#5C5350] hover:text-[#141414]"
              }`}
            >
              Todas
            </button>
            {BAHAMONDE_COLLECTIONS.map((col) => (
              <button
                key={col.slug}
                type="button"
                onClick={() => setCollectionFilter(col.slug)}
                className={`px-3.5 py-1.5 rounded-full text-[10.5px] font-semibold uppercase tracking-[0.12em] cursor-pointer transition-colors ${
                  collectionFilter === col.slug
                    ? "bg-[#5A0E0E] text-white"
                    : "bg-[#F8F7F3] text-[#5C5350] hover:text-[#141414]"
                }`}
              >
                {col.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-black/[0.06]">
            {/* Availability & Color */}
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "all", label: "Todos" },
                  { id: "in-stock", label: "En stock (11)" },
                  { id: "restock", label: "Restock VIP (12)" },
                  { id: "favorites", label: `Favoritos (${wishlist.length})` },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAvailability(opt.id)}
                  className={`px-3 py-1.5 rounded-full text-[10.5px] font-medium border cursor-pointer transition-colors ${
                    availability === opt.id
                      ? "bg-[#141414] text-white border-[#141414]"
                      : "bg-white text-[#5C5350] border-black/10 hover:border-black/30"
                  }`}
                >
                  {opt.label}
                </button>
              ))}

              <span className="h-4 w-px bg-black/10 mx-1 hidden sm:inline-block" />

              {["all", "Negro", "Blanco", "Azul Cielo"].map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setColorFilter(color)}
                  className={`px-3 py-1.5 rounded-full text-[10.5px] font-medium border cursor-pointer transition-colors ${
                    colorFilter === color
                      ? "bg-[#5A0E0E] text-white border-[#5A0E0E]"
                      : "bg-white text-[#5C5350] border-black/10 hover:border-black/30"
                  }`}
                >
                  {color === "all" ? "Todos los colores" : color}
                </button>
              ))}
            </div>

            {/* Sort */}
            <select
              aria-label="Ordenar productos"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
              }
              className="px-3.5 py-2 rounded-full bg-[#F8F7F3] border border-black/10 text-xs font-medium text-[#141414] focus:outline-none focus:border-[#5A0E0E]"
            >
              <option value="featured">Ordenar: Destacados (En stock primero)</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center rounded-3xl bg-white border border-black/[0.07]">
            <p className="font-bh-serif text-3xl text-[#141414] mb-2">
              No hay prendas con esos filtros
            </p>
            <p className="text-xs text-[#5C5350] mb-5">
              Prueba limpiando el filtro de color o disponibilidad para ver toda la colección.
            </p>
            <button
              type="button"
              onClick={() => {
                setCollectionFilter("all");
                setAvailability("all");
                setColorFilter("all");
              }}
              className="px-6 py-3 rounded-full bg-[#141414] text-white text-[11px] uppercase tracking-[0.14em] font-semibold cursor-pointer"
            >
              Ver los 23 productos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12">
            {filteredProducts.map((product, idx) => (
              <ProductCard key={product.slug} product={product} index={idx} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
