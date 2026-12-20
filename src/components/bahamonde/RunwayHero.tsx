"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  ChevronLeft,
  ChevronRight,
  Heart,
  Sparkles,
} from "lucide-react";
import { RUNWAY_HERO_LOOKS } from "@/content/bahamonde/looks";
import { getProductBySlug } from "@/content/bahamonde/catalog";
import { formatPen } from "@/content/bahamonde/site";
import type { BahamondeSize } from "@/content/bahamonde/types";
import { useBahamondeStore } from "./BahamondeStoreContext";

// Diagonal perspective curve replicating Noct (runway-store):
// Lower-left foreground hero -> upper-right distant horizon
const DIAGONAL_SLOTS = [
  { leftPct: 16, bottomPct: 3, scale: 1.0, z: 60 },
  { leftPct: 32, bottomPct: 9.5, scale: 0.84, z: 50 },
  { leftPct: 47, bottomPct: 15.5, scale: 0.69, z: 40 },
  { leftPct: 60.5, bottomPct: 21, scale: 0.56, z: 30 },
  { leftPct: 72.5, bottomPct: 26, scale: 0.45, z: 20 },
  { leftPct: 83, bottomPct: 30.5, scale: 0.36, z: 10 },
];

const EXPO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function RunwayHero() {
  const { addToCart, toggleWishlist, isWishlisted, openWaitlist } = useBahamondeStore();

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<BahamondeSize>("S");

  // Subtle studio parallax reacting to pointer movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 22 });
  const stageShiftX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const stageShiftY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const activeLook =
    selectedIndex !== null ? RUNWAY_HERO_LOOKS[selectedIndex] : null;
  const activeProduct = activeLook
    ? getProductBySlug(activeLook.primaryProductSlug)
    : null;

  const mobileLook = RUNWAY_HERO_LOOKS[mobileIndex];
  const mobileProduct = getProductBySlug(mobileLook.primaryProductSlug);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePrimaryAction = (
    look: (typeof RUNWAY_HERO_LOOKS)[number],
    product: ReturnType<typeof getProductBySlug>
  ) => {
    if (!product) return;
    if (!product.inStock) {
      openWaitlist(product.slug);
      return;
    }
    const colorObj =
      product.colors.find((c) => c.name === look.defaultColor) ?? product.colors[0];
    addToCart({
      slug: product.slug,
      name: product.name,
      price: product.price,
      color: colorObj.name,
      size: selectedSize,
      image: colorObj.image,
    });
  };

  const stepSelected = (dir: number) => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex + dir + RUNWAY_HERO_LOOKS.length) % RUNWAY_HERO_LOOKS.length
    );
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[100svh] bg-[#DFC9CA] overflow-hidden select-none pt-24 pb-16 lg:pb-8 flex flex-col justify-between"
      aria-label="Pasarela interactiva BAHAMONDE"
    >
      {/* Ambient studio radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 55% at 50% 34%, rgba(255,248,246,0.42) 0%, rgba(223,201,202,0) 70%), linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(223,201,202,0) 35%, rgba(90,14,14,0.06) 100%)",
        }}
      />

      {/* Top subtle editorial instruction / Back control */}
      <div className="relative z-30 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-4 flex items-center justify-between">
        <AnimatePresence mode="wait">
          {selectedIndex === null ? (
            <motion.div
              key="idle-cue"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="hidden lg:flex items-center gap-2.5 text-[10px] uppercase tracking-[0.2em] text-[#5A0E0E] font-medium"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#5A0E0E] animate-pulse" />
              <span>Atelier Perú · Toca una silueta para descubrir el look</span>
            </motion.div>
          ) : (
            <motion.button
              key="back-btn"
              type="button"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              onClick={() => setSelectedIndex(null)}
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/75 hover:bg-white backdrop-blur-md text-[10px] uppercase tracking-[0.18em] font-medium text-[#141414] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Volver a la pasarela
            </motion.button>
          )}
        </AnimatePresence>

        <div className="hidden lg:flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-[#141414]/65">
          <span>Colección 2026</span>
          <span>·</span>
          <Link
            href="/bahamonde/catalogo/"
            className="underline underline-offset-4 hover:text-[#5A0E0E] transition-colors"
          >
            Ver los 23 diseños
          </Link>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* DESKTOP DIAGONAL RUNWAY STAGE (Noct Click-to-Isolate Choreography)     */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      <motion.div
        style={{ x: stageShiftX, y: stageShiftY }}
        className="hidden lg:block relative flex-1 w-full max-w-[1440px] mx-auto min-h-[590px]"
      >
        {/* Background click catcher to exit isolated state */}
        {selectedIndex !== null && (
          <button
            type="button"
            aria-label="Volver a la pasarela"
            onClick={() => setSelectedIndex(null)}
            className="absolute inset-0 z-10 cursor-zoom-out"
          />
        )}

        {RUNWAY_HERO_LOOKS.map((look, i) => {
          const slot = DIAGONAL_SLOTS[i];
          const isSelected = selectedIndex === i;
          const isAnySelected = selectedIndex !== null;
          const isBeforeSelected = isAnySelected && i < selectedIndex;
          const isHovered = hoveredIndex === i && !isAnySelected;

          return (
            <motion.button
              key={look.id}
              type="button"
              onClick={() => setSelectedIndex(isSelected ? null : i)}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              aria-label={`Ver ${look.title}`}
              initial={false}
              animate={{
                left: isSelected
                  ? "50%"
                  : isBeforeSelected
                  ? "-12%"
                  : `${slot.leftPct}%`,
                bottom: isSelected ? "2%" : `${slot.bottomPct}%`,
                scale: isSelected ? 1.03 : isHovered ? slot.scale * 1.045 : slot.scale,
                opacity: isAnySelected ? (isSelected ? 1 : 0) : 1,
                filter: isAnySelected && !isSelected ? "blur(4px)" : "blur(0px)",
              }}
              transition={{ duration: 0.78, ease: EXPO_EASE }}
              style={{
                zIndex: isSelected ? 40 : isHovered ? 75 : slot.z,
                transformOrigin: "50% 100%",
                pointerEvents: isAnySelected && !isSelected ? "none" : "auto",
              }}
              className="absolute -translate-x-1/2 h-[78vh] max-h-[690px] w-auto flex flex-col items-center justify-end cursor-pointer group focus:outline-none"
            >
              {/* Soft contact ground shadow */}
              <div
                className="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-[56%] h-4 rounded-full blur-md transition-opacity duration-500"
                style={{
                  background: "rgba(58, 18, 22, 0.24)",
                  opacity: isSelected ? 0.55 : 0.35,
                }}
              />

              {/* Full-body Gemini silhouette PNG */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={look.image}
                alt={`${look.title} — BAHAMONDE`}
                draggable={false}
                className="h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_14px_24px_rgba(32,12,14,0.10)]"
              />

              {/* Subtle floating hover pill when in lineup */}
              <AnimatePresence>
                {isHovered && (
                  <motion.span
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="absolute top-[14%] left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-[#141414]/90 text-[#F8F7F3] text-[9.5px] uppercase tracking-[0.16em] whitespace-nowrap shadow-lg backdrop-blur-md"
                  >
                    {look.title} · {formatPen(look.price)}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}

        {/* Idle Right-Top Editorial Title (Visible when no model is isolated) */}
        <AnimatePresence>
          {selectedIndex === null && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45 }}
              className="pointer-events-none absolute top-6 right-12 max-w-sm text-right z-20"
            >
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#5A0E0E] font-semibold mb-2">
                Sensualidad · Minimalismo · Elegancia
              </p>
              <h1 className="font-bh-serif text-5xl xl:text-[56px] leading-[0.98] text-[#141414] font-normal">
                Siluetas que abrazan tu piel<span className="text-[#5A0E0E]">.</span>
              </h1>
              <p className="text-xs text-[#141414]/70 mt-3 leading-relaxed">
                Haz clic en cualquier modelo de la pasarela para aislar el look, elegir tu talla o explorar la prenda.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ISOLATED PRODUCT OVERLAYS (Flanking Left + Right exactly like Noct) */}
        <AnimatePresence mode="wait">
          {activeLook && activeProduct && (
            <motion.div
              key={activeLook.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="pointer-events-none absolute inset-0 z-50"
            >
              {/* Mid-Right Editorial Spec Block */}
              <motion.div
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EXPO_EASE }}
                className="pointer-events-auto absolute right-10 xl:right-16 top-[32%] max-w-[290px] space-y-3.5"
              >
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#5A0E0E]/12 text-[#5A0E0E] text-[9.5px] uppercase tracking-[0.16em] font-semibold">
                  <Sparkles className="w-3 h-3" />
                  {activeLook.badge}
                </span>

                <h2 className="font-bh-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#141414]">
                  {activeLook.title}
                </h2>

                <p className="text-[10.5px] leading-[1.7] uppercase tracking-[0.11em] text-[#141414]/75">
                  {activeLook.editorialCopy}
                </p>

                <div className="pt-1 flex items-center gap-5">
                  <Link
                    href={`/bahamonde/producto/${activeLook.primaryProductSlug}/`}
                    className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#141414] underline underline-offset-4 hover:text-[#5A0E0E] transition-colors"
                  >
                    Ver detalles
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Prev/Next look switcher */}
                <div className="pt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepSelected(-1)}
                    aria-label="Look anterior"
                    className="w-9 h-9 rounded-full bg-white/75 hover:bg-white border border-black/10 flex items-center justify-center text-[#141414] cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSelected(1)}
                    aria-label="Siguiente look"
                    className="w-9 h-9 rounded-full bg-white/75 hover:bg-white border border-black/10 flex items-center justify-center text-[#141414] cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#141414]/60 ml-1 tabular-nums">
                    0{(selectedIndex ?? 0) + 1} / 0{RUNWAY_HERO_LOOKS.length}
                  </span>
                </div>
              </motion.div>

              {/* Bottom-Left Purchase Cluster (exact Noct layout) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EXPO_EASE }}
                className="pointer-events-auto absolute left-10 xl:left-16 bottom-12 space-y-4"
              >
                <button
                  type="button"
                  onClick={() => toggleWishlist(activeProduct.slug)}
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] font-medium text-[#141414]/80 underline underline-offset-4 hover:text-[#5A0E0E] cursor-pointer"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      isWishlisted(activeProduct.slug)
                        ? "fill-[#5A0E0E] text-[#5A0E0E]"
                        : ""
                    }`}
                  />
                  {isWishlisted(activeProduct.slug)
                    ? "Guardado en favoritos"
                    : "Guardar en mi lista"}
                </button>

                {/* Numeric / Letter Size Row */}
                <div className="flex items-center gap-4">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#141414]/55">
                    Talla
                  </span>
                  <div className="flex items-center gap-3.5">
                    {(["S", "M", "L"] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`text-xs tracking-[0.1em] pb-0.5 transition-all cursor-pointer ${
                          selectedSize === sz
                            ? "font-bold text-[#141414] border-b-2 border-[#5A0E0E]"
                            : "text-[#141414]/50 hover:text-[#141414]"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Large Editorial Serif Price */}
                <div className="font-bh-serif text-5xl text-[#141414] leading-none tabular-nums">
                  {formatPen(activeProduct.price)}
                </div>

                {/* Primary Pill CTA */}
                <button
                  type="button"
                  onClick={() => handlePrimaryAction(activeLook, activeProduct)}
                  className="px-7 py-3.5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-[#F8F7F3] text-[10.5px] font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors shadow-[0_12px_28px_rgba(20,20,20,0.2)] cursor-pointer"
                >
                  {activeProduct.inStock ? (
                    <>Añadir a la bolsa</>
                  ) : (
                    <>
                      <Bell className="w-3.5 h-3.5" />
                      Lista VIP de Restock
                    </>
                  )}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* MOBILE INTERACTIVE RUNWAY STAGE                                        */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      <div className="lg:hidden relative z-20 flex-1 flex flex-col justify-between px-4 pt-4">
        <div className="text-center mb-2">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#5A0E0E] font-semibold">
            Atelier Perú · Pasarela Interactiva
          </p>
          <h1 className="font-bh-serif text-3xl text-[#141414] mt-1">
            Sensualidad minimalista<span className="text-[#5A0E0E]">.</span>
          </h1>
        </div>

        <div className="relative h-[47vh] min-h-[320px] flex items-end justify-center my-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={mobileLook.id}
              initial={{ opacity: 0, x: 24, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -24, scale: 0.96 }}
              transition={{ duration: 0.45, ease: EXPO_EASE }}
              className="relative h-full flex items-end justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mobileLook.image}
                alt={mobileLook.title}
                className="h-full w-auto object-contain object-bottom drop-shadow-[0_12px_20px_rgba(20,20,20,0.12)]"
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            aria-label="Look anterior"
            onClick={() =>
              setMobileIndex(
                (mobileIndex - 1 + RUNWAY_HERO_LOOKS.length) %
                  RUNWAY_HERO_LOOKS.length
              )
            }
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-black/10 flex items-center justify-center text-[#141414]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Siguiente look"
            onClick={() =>
              setMobileIndex((mobileIndex + 1) % RUNWAY_HERO_LOOKS.length)
            }
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-black/10 flex items-center justify-center text-[#141414]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Interactive Card */}
        <div className="rounded-3xl bg-white/85 backdrop-blur-xl border border-black/[0.08] p-4 shadow-lg space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[9.5px] uppercase tracking-[0.16em] text-[#5A0E0E] font-semibold">
                {mobileLook.subtitle}
              </p>
              <h2 className="font-bh-sans text-xs font-bold uppercase tracking-[0.12em] text-[#141414] mt-0.5">
                {mobileLook.title}
              </h2>
            </div>
            <span className="font-bh-serif text-2xl text-[#141414] tabular-nums">
              {formatPen(mobileLook.price)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-[#F8F7F3] rounded-full p-1">
              {(["S", "M", "L"] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`w-8 h-7 rounded-full text-[11px] font-semibold ${
                    selectedSize === sz
                      ? "bg-[#141414] text-white"
                      : "text-[#5C5350]"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => handlePrimaryAction(mobileLook, mobileProduct)}
              className="flex-1 py-2.5 px-4 rounded-full bg-[#141414] text-white text-[10px] font-semibold uppercase tracking-[0.14em]"
            >
              {mobileProduct?.inStock ? "Añadir a la bolsa" : "Lista VIP"}
            </button>
            <Link
              href={`/bahamonde/producto/${mobileLook.primaryProductSlug}/`}
              className="px-3.5 py-2.5 rounded-full border border-black/15 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#141414]"
            >
              Ver
            </Link>
          </div>

          {/* Mobile Look Dots */}
          <div className="flex items-center justify-center gap-1.5 pt-1">
            {RUNWAY_HERO_LOOKS.map((l, idx) => (
              <button
                key={l.id}
                type="button"
                aria-label={`Ir al look ${idx + 1}`}
                onClick={() => setMobileIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === mobileIndex ? "w-6 bg-[#5A0E0E]" : "w-1.5 bg-black/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom-Center Signature Wordmark (exact Noct anchor) */}
      <div className="relative z-30 text-center pt-3">
        <span className="font-bh-serif text-3xl sm:text-4xl tracking-[-0.02em] text-[#141414]">
          bahamonde<span className="text-[#5A0E0E]">.</span>
        </span>
      </div>
    </section>
  );
}
