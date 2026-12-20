"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  Pause,
  Play,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import { OUTFIT_CAROUSEL_LOOKS } from "@/content/bahamonde/looks";
import { getProductBySlug } from "@/content/bahamonde/catalog";
import { formatPen } from "@/content/bahamonde/site";
import type { BahamondeSize } from "@/content/bahamonde/types";
import { useBahamondeStore } from "./BahamondeStoreContext";

const AUTOPLAY_MS = 5500;

interface OutfitCarouselProps {
  compactHeading?: boolean;
}

export function OutfitCarousel({ compactHeading = false }: OutfitCarouselProps) {
  const { addToCart, addBundleToCart, openWaitlist } = useBahamondeStore();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [inspectMode, setInspectMode] = useState(false);
  const [activePin, setActivePin] = useState<number | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, BahamondeSize>>({});
  const [needsSizeHint, setNeedsSizeHint] = useState(false);

  const count = OUTFIT_CAROUSEL_LOOKS.length;
  const activeLook = OUTFIT_CAROUSEL_LOOKS[activeIndex];

  // Autoplay unless inspecting or paused
  useEffect(() => {
    if (!isPlaying || inspectMode) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [isPlaying, inspectMode, count]);

  // Reset per-look UI on look switch
  useEffect(() => {
    setActivePin(null);
    setExpandedRow(null);
    setNeedsSizeHint(false);
  }, [activeIndex]);

  const resolvedItems = useMemo(() => {
    return activeLook.items
      .map((item) => {
        const product = getProductBySlug(item.productSlug);
        if (!product) return null;
        const colorVariant =
          product.colors.find((c) => c.name === item.colorName) ?? product.colors[0];
        return {
          ...item,
          product,
          colorVariant,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [activeLook]);

  const purchasableItems = resolvedItems.filter((i) => i.product.inStock);
  const bundleBaseItems =
    purchasableItems.length > 0 ? purchasableItems : resolvedItems;

  const bundleOriginalTotal = bundleBaseItems.reduce(
    (sum, i) => sum + i.product.price,
    0
  );
  const bundleFinalTotal = Math.round(
    bundleOriginalTotal * (1 - activeLook.discountPercent / 100)
  );

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  const handleStep = (dir: number) => {
    setInspectMode(false);
    setActiveIndex((prev) => (prev + dir + count) % count);
  };

  const handleBundleAdd = () => {
    const targetItems = purchasableItems;
    if (targetItems.length === 0) {
      openWaitlist(resolvedItems[0].product.slug);
      return;
    }

    const missing = targetItems.filter((i) => !selectedSizes[i.product.slug]);
    if (missing.length > 0) {
      setNeedsSizeHint(true);
      setExpandedRow(missing[0].product.slug);
      return;
    }

    addBundleToCart(
      targetItems.map((i) => ({
        slug: i.product.slug,
        name: i.product.name,
        price: i.product.price,
        color: i.colorVariant.name,
        size: selectedSizes[i.product.slug] ?? "S",
        image: i.colorVariant.image,
      })),
      activeLook.discountPercent
    );
    setNeedsSizeHint(false);
  };

  return (
    <section
      id="arma-tu-look"
      className="w-full bg-[#FFFFFF] border-y border-black/10"
      aria-label="Catálogo interactivo Arma tu Look 3D"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[760px]">
        {/* ────────────────────────────────────────────────────────────────── */}
        {/* LEFT 70% STAGE (Symmetric 3D Depth Arc + Optical Blur + Hotspots)  */}
        {/* ────────────────────────────────────────────────────────────────── */}
        <div className="lg:col-span-8 relative flex flex-col justify-between bg-gradient-to-b from-[#FFFFFF] via-[#FAF8F5] to-[#F2EDE9] overflow-hidden border-b lg:border-b-0 lg:border-r border-black/10">
          {/* Top ambient floor/spotlight gradients */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 42% at 50% 18%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 70%), linear-gradient(180deg, rgba(248,247,243,0) 64%, rgba(90,14,14,0.05) 100%)",
            }}
          />

          {/* Stage Header */}
          <div className="relative z-20 px-6 sm:px-10 pt-8 sm:pt-10 flex items-start justify-between gap-4">
            {inspectMode ? (
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#5A0E0E] font-semibold">
                  LOOK {activeLook.number} · MODO INSPECCIÓN
                </p>
                <h2 className="font-bh-serif text-3xl sm:text-4xl text-[#141414] mt-0.5">
                  {activeLook.title}
                </h2>
              </div>
            ) : (
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#5A0E0E] font-semibold mb-1.5">
                  Catálogo Interactivo · Shop the Look 3D
                </p>
                <h2
                  className={`font-bh-serif text-[#141414] tracking-[-0.02em] leading-[1.02] ${
                    compactHeading ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
                  }`}
                >
                  Prueba el Look<span className="text-[#5A0E0E]">.</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#5C5350] mt-2 max-w-md">
                  Seis looks completos estilizados de pies a cabeza. Toca la modelo central para activar los pines y comprar cada prenda.
                </p>
              </div>
            )}

            {inspectMode && (
              <button
                type="button"
                onClick={() => {
                  setInspectMode(false);
                  setActivePin(null);
                }}
                aria-label="Salir de modo inspección"
                className="w-10 h-10 rounded-full bg-white border border-black/15 hover:bg-[#141414] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* 3D Depth Arc Stage */}
          <div className="relative flex-1 min-h-[430px] sm:min-h-[510px] w-full flex items-end justify-center overflow-hidden my-2">
            {!inspectMode ? (
              <div className="relative w-full h-full">
                {OUTFIT_CAROUSEL_LOOKS.map((look, idx) => {
                  const offset = getRelativeOffset(idx);
                  const absOffset = Math.abs(offset);
                  if (absOffset > 2) return null;

                  // Exact Trylook curved depth metrics
                  const xPercent =
                    offset === 0
                      ? 50
                      : offset === -1
                      ? 25
                      : offset === 1
                      ? 75
                      : offset === -2
                      ? 8
                      : 92;

                  const translateY =
                    absOffset === 0 ? 0 : absOffset === 1 ? -46 : -78;
                  const scale =
                    absOffset === 0 ? 1 : absOffset === 1 ? 0.91 : 0.78;
                  const blurPx =
                    absOffset === 0 ? 0 : absOffset === 1 ? 1.8 : 3.8;
                  const zIndex =
                    absOffset === 0 ? 40 : absOffset === 1 ? 25 : 10;
                  const opacity =
                    absOffset === 0 ? 1 : absOffset === 1 ? 0.88 : 0.68;

                  return (
                    <motion.button
                      key={look.id}
                      type="button"
                      onClick={() => {
                        if (offset === 0) {
                          setInspectMode(true);
                          setActivePin(1);
                        } else {
                          setActiveIndex(idx);
                        }
                      }}
                      initial={false}
                      animate={{
                        left: `${xPercent}%`,
                        y: translateY,
                        scale,
                        opacity,
                        filter: `blur(${blurPx}px)`,
                      }}
                      transition={{
                        duration: 0.72,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        zIndex,
                        transformOrigin: "50% 100%",
                      }}
                      aria-label={
                        offset === 0
                          ? `Inspeccionar prendas de ${look.title}`
                          : `Ver look ${look.title}`
                      }
                      className={`absolute bottom-10 -translate-x-1/2 h-[370px] sm:h-[440px] flex flex-col items-center justify-end focus:outline-none ${
                        offset === 0 ? "cursor-zoom-in group" : "cursor-pointer"
                      }`}
                    >
                      {/* Main Silhouette */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={look.silhouetteImage}
                        alt={`${look.title} — BAHAMONDE`}
                        draggable={false}
                        className="h-full w-auto max-w-none object-contain object-bottom relative z-10"
                      />

                      {/* Ground Oval Shadow */}
                      <div
                        className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 w-[110px] h-4 rounded-full blur-md z-0"
                        style={{
                          background: "rgba(20, 20, 20, 0.22)",
                          opacity: absOffset === 0 ? 0.7 : 0.35,
                        }}
                      />

                      {/* Subtle Floor Reflection (.bh-floor-reflect) */}
                      {absOffset <= 1 && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={look.silhouetteImage}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          className="bh-floor-reflect absolute top-[98%] left-1/2 -translate-x-1/2 h-[34%] w-auto max-w-none object-contain object-top"
                        />
                      )}

                      {/* Center tap prompt pill */}
                      {offset === 0 && (
                        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 px-3.5 py-1.5 rounded-full bg-[#141414]/88 text-white text-[9.5px] uppercase tracking-[0.16em] whitespace-nowrap shadow-lg backdrop-blur-md opacity-90 group-hover:bg-[#5A0E0E] transition-colors">
                          Toca para ver pines ({resolvedItems.length})
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            ) : (
              /* LIGHTBOX INSPECTION MODE WITH PULSING NUMBERED HOTSPOT PINS */
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-[410px] sm:h-[470px] mb-6 flex items-end justify-center"
              >
                <div className="relative h-full inline-flex items-end justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeLook.silhouetteImage}
                    alt={activeLook.title}
                    className="h-full w-auto object-contain object-bottom"
                  />

                  {/* Interactive Numbered Hotspot Pins (1, 2, 3) */}
                  {resolvedItems.map((item) => {
                    const selected = activePin === item.pinNumber;
                    return (
                      <div
                        key={item.pinNumber}
                        style={{
                          left: `${item.xPercent}%`,
                          top: `${item.yPercent}%`,
                        }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-30"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setActivePin(item.pinNumber);
                            setExpandedRow(item.product.slug);
                          }}
                          className={`relative w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center transition-transform duration-300 cursor-pointer ${
                            selected
                              ? "bg-[#141414] text-white scale-115 shadow-lg"
                              : "bg-white/85 backdrop-blur-md text-[#141414] border border-black/25 hover:scale-110 bh-pin-pulse"
                          }`}
                        >
                          {item.pinNumber}
                        </button>

                        <AnimatePresence>
                          {selected && (
                            <motion.div
                              initial={{ opacity: 0, x: 8, scale: 0.94 }}
                              animate={{ opacity: 1, x: 0, scale: 1 }}
                              exit={{ opacity: 0, x: 4 }}
                              className="absolute left-10 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full bg-[#141414] text-white text-[10px] whitespace-nowrap shadow-xl flex items-center gap-2"
                            >
                              <span className="font-semibold">{item.product.name}</span>
                              <span className="text-[#DFC9CA] tabular-nums">
                                {formatPen(item.product.price)}
                              </span>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>

          {/* Bottom Scrubber / Expandable Progress Ticks Bar (Trylook Signature) */}
          <div className="relative z-20 px-4 sm:px-8 py-4 border-t border-black/10 bg-white/75 backdrop-blur-md">
            {inspectMode ? (
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#5C5350]">
                <span>Toca un pin numerado para resaltar la prenda</span>
                <button
                  type="button"
                  onClick={() => {
                    setInspectMode(false);
                    setActivePin(null);
                  }}
                  className="font-semibold text-[#5A0E0E] underline underline-offset-4 cursor-pointer"
                >
                  Volver al carrusel
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Look anterior"
                  className="w-9 h-9 rounded-full border border-black/15 hover:bg-[#141414] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>

                {/* Expandable Ticks */}
                <div className="flex-1 flex items-center gap-1.5 sm:gap-2 min-w-0">
                  {OUTFIT_CAROUSEL_LOOKS.map((look, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={look.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        style={{
                          flex: active ? "2.4 1 0%" : "1 1 0%",
                          transition:
                            "flex 0.7s cubic-bezier(0.2, 1.25, 0.3, 1)",
                        }}
                        className="group text-left py-1.5 min-w-0 cursor-pointer focus:outline-none"
                      >
                        <div className="flex items-center gap-1.5 text-[10px] tabular-nums mb-1.5 overflow-hidden">
                          <span
                            className={`font-semibold shrink-0 ${
                              active ? "text-[#141414]" : "text-[#5C5350]/65"
                            }`}
                          >
                            {look.number}
                          </span>
                          {active && (
                            <span className="hidden sm:inline truncate font-medium text-[#141414]">
                              {look.title}
                            </span>
                          )}
                        </div>
                        <div className="h-[2px] w-full bg-black/15 rounded-full overflow-hidden">
                          {active ? (
                            <motion.div
                              key={`${look.id}-${isPlaying}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{
                                duration: isPlaying ? AUTOPLAY_MS / 1000 : 0.4,
                                ease: "linear",
                              }}
                              style={{ transformOrigin: "left" }}
                              className="h-full bg-[#5A0E0E]"
                            />
                          ) : (
                            <div className="h-full w-0 group-hover:w-full bg-black/35 transition-all" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? "Pausar rotación" : "Reanudar rotación"}
                  className="w-9 h-9 rounded-full border border-black/15 hover:bg-[#141414] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Siguiente look"
                  className="w-9 h-9 rounded-full border border-black/15 hover:bg-[#141414] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ────────────────────────────────────────────────────────────────── */}
        {/* RIGHT 30% SHOPPABLE PANEL ("En este look" + Inline Size + Bundle)  */}
        {/* ────────────────────────────────────────────────────────────────── */}
        <div className="lg:col-span-4 bg-[#FAF9F7] flex flex-col justify-between">
          <div>
            <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#5C5350] font-semibold">
                  En este look · {activeLook.number}
                </p>
                <p className="text-xs text-[#141414] font-medium mt-0.5">
                  {activeLook.occasion}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setInspectMode((prev) => !prev);
                  setActivePin(1);
                }}
                className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#5A0E0E] underline underline-offset-4 cursor-pointer"
              >
                {inspectMode ? "Ocultar pines" : "Ver pines"}
              </button>
            </div>

            {/* 3 Vertical Product Rows */}
            <div className="divide-y divide-black/10">
              {resolvedItems.map((item) => {
                const isExpanded = expandedRow === item.product.slug;
                const isHighlighted = activePin === item.pinNumber;
                const chosenSize = selectedSizes[item.product.slug];

                return (
                  <div
                    key={`${activeLook.id}-${item.product.slug}`}
                    className={`p-5 transition-colors ${
                      isHighlighted ? "bg-[#F3EAE8]" : "hover:bg-white/70"
                    }`}
                  >
                    <div className="flex gap-4 items-center">
                      {/* 4:5 Real Product Thumbnail */}
                      <Link
                        href={`/bahamonde/producto/${item.product.slug}/`}
                        className="relative w-20 h-24 rounded-xl overflow-hidden bg-[#EFEAE6] shrink-0 group"
                      >
                        <Image
                          src={item.colorVariant.image}
                          alt={item.product.name}
                          fill
                          sizes="80px"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {item.isNew && (
                          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-[#141414] text-white text-[8px] font-bold uppercase tracking-[0.12em]">
                            NEW
                          </span>
                        )}
                        <span
                          className={`absolute top-1.5 right-1.5 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center transition-colors ${
                            isHighlighted
                              ? "bg-[#141414] text-white"
                              : "bg-white/90 text-[#141414] border border-black/15"
                          }`}
                        >
                          {item.pinNumber}
                        </span>
                      </Link>

                      <div className="flex-1 min-w-0">
                        <p className="text-[9.5px] uppercase tracking-[0.16em] text-[#5C5350]">
                          BAHAMONDE · {item.colorVariant.name}
                        </p>
                        <Link
                          href={`/bahamonde/producto/${item.product.slug}/`}
                          className="block text-sm font-semibold text-[#141414] hover:text-[#5A0E0E] truncate mt-0.5"
                        >
                          {item.product.name}
                        </Link>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm font-medium text-[#141414] tabular-nums">
                            {formatPen(item.product.price)}
                          </span>
                          {!item.product.inStock && (
                            <span className="text-[9px] uppercase tracking-[0.1em] px-2 py-0.5 rounded-full bg-[#5A0E0E]/10 text-[#5A0E0E] font-semibold">
                              Restock VIP
                            </span>
                          )}
                          {chosenSize && item.product.inStock && (
                            <span className="text-[10px] font-semibold text-emerald-800 inline-flex items-center gap-0.5">
                              <Check className="w-3 h-3" /> Talla {chosenSize}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Rotating + Button */}
                      <button
                        type="button"
                        onClick={() => {
                          if (!item.product.inStock) {
                            openWaitlist(item.product.slug);
                            return;
                          }
                          setExpandedRow(isExpanded ? null : item.product.slug);
                          setActivePin(item.pinNumber);
                        }}
                        aria-label={`Seleccionar talla para ${item.product.name}`}
                        className={`w-9 h-9 rounded-full border border-black/15 flex items-center justify-center transition-all duration-300 cursor-pointer shrink-0 ${
                          isExpanded
                            ? "bg-[#141414] text-white rotate-45"
                            : "bg-white text-[#141414] hover:border-[#141414] hover:rotate-90"
                        }`}
                      >
                        {item.product.inStock ? (
                          <Plus className="w-4 h-4" />
                        ) : (
                          <Bell className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Inline Size Picker Dropdown */}
                    <AnimatePresence>
                      {isExpanded && item.product.inStock && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 mt-3 border-t border-black/[0.07] flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              {(["S", "M", "L"] as const).map((sz) => (
                                <button
                                  key={sz}
                                  type="button"
                                  onClick={() => {
                                    setSelectedSizes((prev) => ({
                                      ...prev,
                                      [item.product.slug]: sz,
                                    }));
                                    setNeedsSizeHint(false);
                                  }}
                                  className={`w-9 h-9 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                                    chosenSize === sz
                                      ? "bg-[#141414] text-white border-[#141414]"
                                      : "bg-white text-[#141414] border-black/15 hover:border-black"
                                  }`}
                                >
                                  {sz}
                                </button>
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                const sz = chosenSize ?? "S";
                                setSelectedSizes((prev) => ({
                                  ...prev,
                                  [item.product.slug]: sz,
                                }));
                                addToCart({
                                  slug: item.product.slug,
                                  name: item.product.name,
                                  price: item.product.price,
                                  color: item.colorVariant.name,
                                  size: sz,
                                  image: item.colorVariant.image,
                                });
                              }}
                              className="px-4 py-2 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                            >
                              Añadir
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky Bottom Bundle Footer (AOV Booster > S/ 299) */}
          <div className="p-6 bg-white border-t border-black/10 space-y-3.5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#141414] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#5A0E0E]" />
                  Completa el look
                </p>
                <p className="text-[11px] text-[#5C5350] mt-0.5">
                  {purchasableItems.length > 0
                    ? `Lleva ${purchasableItems.length} prendas con ${activeLook.discountPercent}% OFF + Envío Gratis & Gift`
                    : "Edición limitada — únete a la Lista VIP de Restock"}
                </p>
              </div>
              <div className="text-right tabular-nums shrink-0">
                <p className="text-[11px] text-[#5C5350] line-through">
                  {formatPen(bundleOriginalTotal)}
                </p>
                <p className="font-bh-serif text-2xl font-semibold text-[#5A0E0E] leading-none">
                  {formatPen(bundleFinalTotal)}
                </p>
              </div>
            </div>

            {needsSizeHint && (
              <p className="text-[11px] text-[#5A0E0E] bg-[#5A0E0E]/[0.07] px-3 py-2 rounded-xl font-medium">
                Elige tu talla (S, M o L) en las prendas disponibles arriba para añadir el look completo.
              </p>
            )}

            <button
              type="button"
              onClick={handleBundleAdd}
              className="w-full py-3.5 px-5 bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {purchasableItems.length > 0 ? (
                <>
                  Añadir look completo a la bolsa
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <Bell className="w-4 h-4" />
                  Avísame cuando vuelva este look
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
