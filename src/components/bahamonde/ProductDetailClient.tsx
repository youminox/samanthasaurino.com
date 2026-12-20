"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Check,
  ChevronDown,
  ChevronRight,
  Gift,
  Heart,
  MessageCircle,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import type {
  BahamondeColorName,
  BahamondeProduct,
  BahamondeSize,
} from "@/content/bahamonde/types";
import { BAHAMONDE_COLLECTIONS, getProductBySlug } from "@/content/bahamonde/catalog";
import { BAHAMONDE_SITE, buildWhatsAppUrl, formatPen } from "@/content/bahamonde/site";
import { useBahamondeStore } from "./BahamondeStoreContext";
import { VenzzioReviewsSection } from "./VenzzioReviewsSection";

interface ProductDetailClientProps {
  product: BahamondeProduct;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    openSizeGuide,
    openWaitlist,
  } = useBahamondeStore();

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<BahamondeSize>("S");
  const [activeImage, setActiveImage] = useState(product.colors[0].image);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>("desc");
  const [showStickyBar, setShowStickyBar] = useState(false);

  const selectedColor = product.colors[selectedColorIdx] ?? product.colors[0];

  useEffect(() => {
    setActiveImage(selectedColor.image);
  }, [selectedColor]);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const primaryCollection = BAHAMONDE_COLLECTIONS.find(
    (c) => c.slug === product.collections[0]
  );

  const crossSellProducts = useMemo(() => {
    return product.completeTheLookSlugs
      .map((s) => getProductBySlug(s))
      .filter((p): p is BahamondeProduct => Boolean(p));
  }, [product.completeTheLookSlugs]);

  const missingForFreeShipping = Math.max(
    0,
    BAHAMONDE_SITE.freeShippingThreshold - product.price
  );

  const handleMainAction = () => {
    if (!product.inStock) {
      openWaitlist(product.slug);
      return;
    }
    addToCart({
      slug: product.slug,
      name: product.name,
      price: product.price,
      color: selectedColor.name,
      size: selectedSize,
      image: selectedColor.image,
    });
  };

  const handleSelectColorByName = (colorName: BahamondeColorName) => {
    const idx = product.colors.findIndex((c) => c.name === colorName);
    if (idx >= 0) setSelectedColorIdx(idx);
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hola BAHAMONDE! Me interesa la prenda "${product.name}" en color ${selectedColor.name}, talla ${selectedSize} (${formatPen(product.price)}). ¿Me puedes asesorar?`
  );

  return (
    <div className="pt-28 bg-[#F8F7F3] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pb-20">
        {/* Breadcrumb */}
        <nav
          aria-label="Ruta de navegación"
          className="flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#5C5350] mb-8"
        >
          <Link href="/bahamonde/" className="hover:text-[#5A0E0E]">
            Inicio
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          {primaryCollection && (
            <>
              <Link
                href={`/bahamonde/coleccion/${primaryCollection.slug}/`}
                className="hover:text-[#5A0E0E]"
              >
                {primaryCollection.name}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            </>
          )}
          <span className="text-[#141414] font-semibold">{product.name}</span>
        </nav>

        {/* Main 2-Column Conversion Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Editorial Interactive Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible sm:w-24 shrink-0">
              {product.gallery.map((imgUrl, i) => {
                const isActive = activeImage === imgUrl;
                return (
                  <button
                    key={`${imgUrl}-${i}`}
                    type="button"
                    onClick={() => {
                      setActiveImage(imgUrl);
                      const matchingColorIdx = product.colors.findIndex(
                        (c) => c.image === imgUrl
                      );
                      if (matchingColorIdx >= 0) setSelectedColorIdx(matchingColorIdx);
                    }}
                    className={`relative w-20 sm:w-24 aspect-[3/4] rounded-2xl overflow-hidden bg-[#EFEAE6] shrink-0 border-2 transition-all cursor-pointer ${
                      isActive
                        ? "border-[#5A0E0E] shadow-md"
                        : "border-transparent opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={imgUrl}
                      alt={`${product.name} vista ${i + 1}`}
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>

            {/* Hero Photo Frame */}
            <div className="flex-1">
              <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden bg-[#EFEAE6] border border-black/[0.07] group">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage}
                    initial={{ opacity: 0.4, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeImage}
                      alt={`${product.name} — ${selectedColor.name}`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {product.badge && (
                    <span className="px-3 py-1.5 rounded-full bg-white/92 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.14em] text-[#141414]">
                      {product.badge}
                    </span>
                  )}
                  <span
                    className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] ${
                      product.inStock
                        ? "bg-emerald-900/90 text-white"
                        : "bg-[#5A0E0E] text-white"
                    }`}
                  >
                    {product.inStock ? "Disponible hoy" : "Próximo Restock VIP"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Ampliar fotografía"
                  className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-black/10 flex items-center justify-center text-[#141414] shadow-md transition-transform hover:scale-105 cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Sticky High-Conversion Buy Box */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="rounded-[2rem] bg-white border border-black/[0.08] p-6 sm:p-8 shadow-[0_14px_40px_rgba(20,20,20,0.04)] space-y-6">
              {/* Rating + Title + Price */}
              <div>
                <a
                  href="#resenas-verificadas"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5350] hover:text-[#5A0E0E] mb-2"
                >
                  <span className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className="w-3.5 h-3.5 fill-[#EAB308] text-[#EAB308]"
                      />
                    ))}
                  </span>
                  <strong className="text-[#141414] tabular-nums">
                    {product.rating.toFixed(2)}
                  </strong>
                  <span>({product.reviewCount} reseñas verificadas)</span>
                </a>

                <h1 className="font-bh-serif text-4xl sm:text-[44px] text-[#141414] leading-[1.03]">
                  {product.name}
                </h1>

                <p className="text-xs sm:text-sm text-[#5C5350] mt-2">
                  {product.shortTagline}
                </p>

                <div className="flex items-baseline justify-between gap-3 mt-4">
                  <span className="font-bh-serif text-4xl text-[#141414] tabular-nums">
                    {formatPen(product.price)}
                  </span>
                  <span className="text-[10.5px] uppercase tracking-[0.14em] font-semibold text-[#5A0E0E]">
                    Hecho en Atelier Perú
                  </span>
                </div>

                {/* S/ 299 Incentive Callout */}
                <div className="mt-4 px-3.5 py-2.5 rounded-xl bg-[#F8F2F1] border border-[#5A0E0E]/15 flex items-center gap-2.5 text-xs">
                  <Gift className="w-4 h-4 text-[#5A0E0E] shrink-0" />
                  {missingForFreeShipping === 0 ? (
                    <span className="text-[#5A0E0E] font-semibold">
                      ¡Esta prenda desbloquea Envío Gratis + Gift Sorpresa!
                    </span>
                  ) : (
                    <span className="text-[#141414]">
                      Agrega{" "}
                      <strong className="text-[#5A0E0E] tabular-nums">
                        {formatPen(missingForFreeShipping)}
                      </strong>{" "}
                      más y llévate <strong>Envío Gratis + Gift Sorpresa</strong>.
                    </span>
                  )}
                </div>
              </div>

              {/* Color Selector */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="uppercase tracking-[0.14em] text-[10.5px] font-semibold text-[#5C5350]">
                    Color:{" "}
                    <strong className="text-[#141414]">{selectedColor.name}</strong>
                  </span>
                  <span className="text-[11px] text-[#5C5350]">
                    {product.colors.length}{" "}
                    {product.colors.length === 1 ? "tono" : "tonos"}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                        idx === selectedColorIdx
                          ? "border-[#5A0E0E] bg-[#5A0E0E]/[0.05] text-[#141414] shadow-sm"
                          : "border-black/15 bg-white text-[#5C5350] hover:border-black"
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/25 shrink-0"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector + Size Guide Modal Trigger */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="uppercase tracking-[0.14em] text-[10.5px] font-semibold text-[#5C5350]">
                    Talla: <strong className="text-[#141414]">{selectedSize}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={openSizeGuide}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#5A0E0E] underline underline-offset-4 hover:text-[#141414] cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    Guía de tallas (cm)
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`py-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        selectedSize === sz
                          ? "bg-[#141414] text-white border-[#141414] shadow-md"
                          : "bg-white text-[#141414] border-black/15 hover:border-[#141414]"
                      }`}
                    >
                      Talla {sz}
                    </button>
                  ))}
                </div>

                <p className="text-[11px] text-[#5C5350] mt-2.5">
                  {product.modelInfo} {product.fitNotes}
                </p>
              </div>

              {/* Primary + Secondary CTAs */}
              <div className="space-y-2.5 pt-1">
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={handleMainAction}
                    className="flex-1 py-4 px-6 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-all shadow-[0_12px_28px_rgba(20,20,20,0.18)] cursor-pointer"
                  >
                    {product.inStock ? (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        Añadir a la bolsa — {formatPen(product.price)}
                      </>
                    ) : (
                      <>
                        <Bell className="w-4 h-4" />
                        Avísame cuando vuelva (VIP)
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.slug)}
                    aria-label="Guardar en favoritos"
                    className="w-13 h-13 rounded-full border border-black/15 hover:border-[#5A0E0E] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isWishlisted(product.slug)
                          ? "fill-[#5A0E0E] text-[#5A0E0E]"
                          : "text-[#141414]"
                      }`}
                    />
                  </button>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-full border border-black/15 hover:border-[#5A0E0E] hover:text-[#5A0E0E] text-[#141414] text-[11px] font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Consultar o pedir por WhatsApp
                </a>
              </div>

              {/* Peru Trust & Shipping Inline Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-black/[0.08] text-[11px]">
                <div className="flex items-start gap-2.5">
                  <Truck className="w-4 h-4 text-[#5A0E0E] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#141414]">Envíos a todo Perú</p>
                    <p className="text-[#5C5350]">
                      Express 3h · Same Day · Next Day · Olva/Shalom ·{" "}
                      <Link
                        href="/bahamonde/politica-de-envios/"
                        className="text-[#5A0E0E] underline underline-offset-2 font-semibold"
                      >
                        Ver tiempos
                      </Link>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#5A0E0E] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#141414]">Pagos 100% seguros</p>
                    <p className="text-[#5C5350]">Yape · Plin · Visa · Mastercard · Amex</p>
                  </div>
                </div>
              </div>

              {/* Structured Accordions */}
              <div className="divide-y divide-black/10 border-t border-black/10 pt-2">
                {[
                  {
                    id: "desc",
                    title: "Descripción & Beneficios",
                    content: (
                      <div className="space-y-3 text-xs text-[#5C5350] leading-relaxed">
                        <p>{product.description}</p>
                        <ul className="space-y-1.5">
                          {product.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2 text-[#141414]">
                              <Check className="w-3.5 h-3.5 text-[#5A0E0E] shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ),
                  },
                  {
                    id: "comp",
                    title: "Composición & Cuidados",
                    content: (
                      <div className="space-y-2.5 text-xs text-[#5C5350] leading-relaxed">
                        <p>
                          <strong className="text-[#141414]">Composición:</strong>{" "}
                          {product.composition}
                        </p>
                        <ul className="list-disc pl-4 space-y-1">
                          {product.care.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    ),
                  },
                  {
                    id: "ship",
                    title: "Envíos, Cambios y Garantía (14 días)",
                    content: (
                      <p className="text-xs text-[#5C5350] leading-relaxed">
                        Despachamos en 1–3 días hábiles desde nuestro atelier en Perú. Envío gratis + Gift Sorpresa desde S/ 299. Cambios de talla disponibles sujetos a stock y devoluciones garantizadas dentro de los 14 días ante defectos o error de envío.
                      </p>
                    ),
                  },
                ].map((acc) => {
                  const isOpen = openAccordion === acc.id;
                  return (
                    <div key={acc.id} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(isOpen ? "" : acc.id)}
                        className="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#141414] cursor-pointer"
                      >
                        <span>{acc.title}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isOpen ? "rotate-180 text-[#5A0E0E]" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pt-3"
                          >
                            {acc.content}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cross-Sell: Completa el Look (AOV Booster > S/ 299) */}
            {crossSellProducts.length > 0 && (
              <div className="rounded-3xl bg-white border border-black/[0.08] p-5 sm:p-6">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#5A0E0E] font-semibold mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Completa el look y activa Envío Gratis
                </p>
                <div className="space-y-3">
                  {crossSellProducts.map((cp) => (
                    <div
                      key={cp.slug}
                      className="flex items-center gap-3.5 p-2.5 rounded-2xl bg-[#F8F7F3] border border-black/[0.06]"
                    >
                      <Link
                        href={`/bahamonde/producto/${cp.slug}/`}
                        className="relative w-14 h-18 rounded-xl overflow-hidden shrink-0"
                      >
                        <Image
                          src={cp.colors[0].image}
                          alt={cp.name}
                          fill
                          sizes="56px"
                          className="object-cover object-top"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/bahamonde/producto/${cp.slug}/`}
                          className="text-xs font-semibold text-[#141414] hover:text-[#5A0E0E] truncate block"
                        >
                          {cp.name}
                        </Link>
                        <p className="text-[11px] text-[#5C5350] tabular-nums">
                          {formatPen(cp.price)} · {cp.colors[0].name}
                        </p>
                      </div>
                      {cp.inStock ? (
                        <button
                          type="button"
                          onClick={() =>
                            addToCart({
                              slug: cp.slug,
                              name: cp.name,
                              price: cp.price,
                              color: cp.colors[0].name,
                              size: selectedSize,
                              image: cp.colors[0].image,
                            })
                          }
                          className="px-3.5 py-2 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[10px] font-semibold uppercase tracking-[0.12em] cursor-pointer transition-colors"
                        >
                          + Añadir
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openWaitlist(cp.slug)}
                          className="px-3 py-2 rounded-full border border-black/15 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5A0E0E] cursor-pointer"
                        >
                          Restock VIP
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Venzzio-Style Verified Reviews tailored to this Product */}
      <VenzzioReviewsSection
        productSlug={product.slug}
        productName={product.name}
        onSelectColorFromReview={handleSelectColorByName}
        showUgcStrip={false}
      />

      {/* Venzzio-Inspired Floating Sticky Purchase Bar on Scroll */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-22 right-4 sm:bottom-24 sm:right-6 z-40 max-w-md rounded-2xl bg-[#141414]/95 text-[#F8F7F3] p-3 pr-3.5 shadow-[0_16px_40px_rgba(20,20,20,0.35)] border border-white/15 backdrop-blur-md flex items-center gap-3"
          >
            <div className="relative w-11 h-12 rounded-xl overflow-hidden shrink-0">
              <Image
                src={selectedColor.image}
                alt={product.name}
                fill
                sizes="44px"
                className="object-cover object-top"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold truncate">
                {product.name} · {selectedColor.name}
              </p>
              <p className="text-[10.5px] text-[#DFC9CA] tabular-nums">
                {product.rating.toFixed(2)} ★ · {formatPen(product.price)} · Talla{" "}
                {selectedSize}
              </p>
            </div>
            <button
              type="button"
              onClick={handleMainAction}
              className="px-4 py-2.5 rounded-xl bg-[#5A0E0E] hover:bg-[#7A1818] text-white text-[10.5px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap cursor-pointer transition-colors"
            >
              {product.inStock ? "Añadir" : "Lista VIP"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox Zoom */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Cerrar zoom"
              className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl aspect-[3/4] rounded-3xl overflow-hidden bg-[#141414]"
            >
              <Image
                src={activeImage}
                alt={product.name}
                fill
                sizes="80vw"
                className="object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
