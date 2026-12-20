import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  BAHAMONDE_COLLECTIONS,
  getCollectionBySlug,
  getProductsForCollection,
} from "@/content/bahamonde/catalog";
import { ProductCard } from "@/components/bahamonde/ProductCard";

export function generateStaticParams() {
  return BAHAMONDE_COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return { title: "Colección no encontrada" };
  return {
    title: `${collection.name} · Colección BAHAMONDE`,
    description: collection.description,
  };
}

export default async function BahamondeCollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const products = getProductsForCollection(slug).sort(
    (a, b) => Number(b.inStock) - Number(a.inStock)
  );
  const inStockCount = products.filter((p) => p.inStock).length;

  return (
    <div className="pt-28 pb-24 bg-[#F8F7F3] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Ruta de navegación"
          className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#5C5350] mb-8"
        >
          <Link href="/bahamonde/" className="hover:text-[#5A0E0E]">
            Inicio
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          <Link href="/bahamonde/catalogo/" className="hover:text-[#5A0E0E]">
            Catálogo
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          <span className="text-[#141414] font-semibold">{collection.name}</span>
        </nav>

        {/* Editorial Collection Header */}
        <div className="rounded-[2rem] bg-white border border-black/[0.08] p-7 sm:p-10 lg:p-12 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#5A0E0E] font-semibold mb-2">
              {collection.eyebrow}
            </p>
            <h1 className="font-bh-serif text-4xl sm:text-5xl lg:text-6xl text-[#141414] leading-[1.02]">
              {collection.name}
              <span className="text-[#5A0E0E]">.</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#5C5350] leading-relaxed mt-3.5">
              {collection.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="px-4 py-2 rounded-full bg-[#F8F7F3] border border-black/10 text-xs font-semibold text-[#141414]">
              {products.length} {products.length === 1 ? "diseño" : "diseños"}
            </span>
            <span className="px-4 py-2 rounded-full bg-[#5A0E0E]/10 text-[#5A0E0E] text-xs font-semibold">
              {inStockCount > 0
                ? `${inStockCount} disponibles hoy`
                : collection.accentNote}
            </span>
          </div>
        </div>

        {/* Collection Quick Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-9">
          {BAHAMONDE_COLLECTIONS.map((col) => (
            <Link
              key={col.slug}
              href={`/bahamonde/coleccion/${col.slug}/`}
              className={`px-4 py-2 rounded-full text-[10.5px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-colors ${
                col.slug === slug
                  ? "bg-[#141414] text-white"
                  : "bg-white border border-black/[0.08] text-[#5C5350] hover:border-[#5A0E0E] hover:text-[#5A0E0E]"
              }`}
            >
              {col.name}
            </Link>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12">
          {products.map((product, idx) => (
            <ProductCard key={product.slug} product={product} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
