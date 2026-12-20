"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Bell, Heart, ShoppingBag } from "lucide-react";
import type { BahamondeProduct, BahamondeSize } from "@/content/bahamonde/types";
import { formatPen } from "@/content/bahamonde/site";
import { useBahamondeStore } from "./BahamondeStoreContext";

interface ProductCardProps {
  product: BahamondeProduct;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, openWaitlist } = useBahamondeStore();
  const [activeColorIdx, setActiveColorIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  const activeColor = product.colors[activeColorIdx] ?? product.colors[0];
  const secondaryImg =
    product.colors[(activeColorIdx + 1) % product.colors.length]?.image ??
    product.gallery[1] ??
    activeColor.image;

  const displayImage =
    hovered && product.colors.length > 1 && activeColorIdx === 0
      ? activeColor.image
      : activeColor.image;

  const wishlisted = isWishlisted(product.slug);

  const handleQuickAdd = (size: BahamondeSize) => {
    if (!product.inStock) {
      openWaitlist(product.slug);
      return;
    }
    addToCart({
      slug: product.slug,
      name: product.name,
      price: product.price,
      color: activeColor.name,
      size,
      image: activeColor.image,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex flex-col"
    >
      {/* Image Frame 3:4 */}
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#EFEAE6] border border-black/[0.06]">
        <Link
          href={`/bahamonde/producto/${product.slug}/`}
          className="block relative w-full h-full"
        >
          <Image
            src={displayImage}
            alt={`${product.name} — ${activeColor.name}`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          {/* Subtle second angle preview dot indicator if multiple images */}
          {secondaryImg !== displayImage && (
            <span className="sr-only">{product.colors.length} colores</span>
          )}
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {product.badge && (
            <span
              className={`px-2.5 py-1 rounded-full text-[9px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md ${
                product.inStock
                  ? "bg-white/90 text-[#141414]"
                  : "bg-[#141414]/85 text-[#DFC9CA]"
              }`}
            >
              {product.badge}
            </span>
          )}
          {!product.inStock && (
            <span className="px-2.5 py-1 rounded-full bg-[#5A0E0E] text-white text-[9px] font-semibold uppercase tracking-[0.14em]">
              Restock VIP
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-label={`Guardar ${product.name} en favoritos`}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/85 hover:bg-white backdrop-blur-md flex items-center justify-center text-[#141414] shadow-sm transition-transform hover:scale-105 cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 ${
              wishlisted ? "fill-[#5A0E0E] text-[#5A0E0E]" : ""
            }`}
          />
        </button>

        {/* Slide-Up Quick-Add Size Bar on Hover */}
        <div className="absolute inset-x-2.5 bottom-2.5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          {product.inStock ? (
            <div className="rounded-xl bg-white/95 backdrop-blur-md p-2.5 shadow-lg border border-black/10">
              <p className="text-[9px] uppercase tracking-[0.16em] text-[#5C5350] text-center font-semibold mb-1.5 flex items-center justify-center gap-1">
                <ShoppingBag className="w-3 h-3 text-[#5A0E0E]" />
                Añadir rápido · Talla
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => handleQuickAdd(sz)}
                    className="py-1.5 rounded-lg bg-[#F8F7F3] hover:bg-[#141414] hover:text-white text-[11px] font-semibold text-[#141414] transition-colors cursor-pointer"
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => openWaitlist(product.slug)}
              className="w-full py-2.5 px-3 rounded-xl bg-[#141414]/92 hover:bg-[#5A0E0E] text-white text-[10px] font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-1.5 shadow-lg cursor-pointer transition-colors"
            >
              <Bell className="w-3.5 h-3.5" />
              Avísame al volver
            </button>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="pt-3.5 px-0.5 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/bahamonde/producto/${product.slug}/`}
            className="text-sm font-semibold text-[#141414] group-hover:text-[#5A0E0E] transition-colors leading-snug"
          >
            {product.name}
          </Link>
          <span className="text-sm font-medium text-[#141414] tabular-nums shrink-0">
            {formatPen(product.price)}
          </span>
        </div>

        <p className="text-[11px] text-[#5C5350] line-clamp-1">
          {product.shortTagline}
        </p>

        {/* Live Color Swatches */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5">
            {product.colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                title={c.name}
                aria-label={`Ver color ${c.name}`}
                onMouseEnter={() => setActiveColorIdx(idx)}
                onClick={() => setActiveColorIdx(idx)}
                className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                  idx === activeColorIdx
                    ? "ring-1 ring-offset-2 ring-[#5A0E0E] scale-110 border-black/25"
                    : "border-black/25 hover:scale-110"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
            <span className="text-[10px] text-[#5C5350] ml-1">
              {activeColor.name}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
