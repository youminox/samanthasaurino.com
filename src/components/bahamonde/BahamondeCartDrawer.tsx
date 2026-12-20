"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Gift,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { BAHAMONDE_PRODUCTS } from "@/content/bahamonde/catalog";
import { BAHAMONDE_SITE, buildWhatsAppUrl, formatPen } from "@/content/bahamonde/site";
import { useBahamondeStore } from "./BahamondeStoreContext";

export function BahamondeCartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    subtotal,
    discountTotal,
    finalSubtotal,
    remainingForFreeShipping,
    unlockedFreeShippingAndGift,
    updateQuantity,
    removeFromCart,
    addToCart,
  } = useBahamondeStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isCartOpen, closeCart]);

  const progress = Math.min(
    100,
    Math.round((finalSubtotal / BAHAMONDE_SITE.freeShippingThreshold) * 100)
  );

  // Quick upsells (in-stock items not yet in cart)
  const upsellProducts = BAHAMONDE_PRODUCTS.filter(
    (p) => p.inStock && !cart.some((c) => c.slug === p.slug)
  ).slice(0, 2);

  const whatsappCheckoutMessage = () => {
    const lines = cart.map(
      (i) => `• ${i.name} (${i.color}, Talla ${i.size}) x${i.quantity} — ${formatPen(i.price * i.quantity)}`
    );
    return `Hola BAHAMONDE! Quiero finalizar este pedido desde la web:\n\n${lines.join("\n")}\n\nTotal estimado: ${formatPen(finalSubtotal)}${
      unlockedFreeShippingAndGift ? " (¡Con Envío Gratis + Gift Sorpresa!)" : ""
    }`;
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed top-0 bottom-0 right-0 z-50 w-full max-w-md bg-[#F8F7F3] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between bg-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#5A0E0E]" />
                <h2 className="font-bh-serif text-2xl text-[#141414]">Tu Bolsa</h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Cerrar bolsa"
                className="w-9 h-9 rounded-full border border-black/10 hover:bg-black/5 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Gamified S/ 299 Free Shipping + Gift Progress Bar */}
            <div className="px-6 py-4 bg-[#F3ECE9] border-b border-black/[0.08]">
              <div className="flex items-center justify-between text-xs mb-2">
                {unlockedFreeShippingAndGift ? (
                  <span className="font-semibold text-[#5A0E0E] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    ¡Desbloqueaste Envío Gratis + Gift Sorpresa!
                  </span>
                ) : (
                  <span className="text-[#141414]">
                    Te faltan{" "}
                    <strong className="text-[#5A0E0E] tabular-nums">
                      {formatPen(remainingForFreeShipping)}
                    </strong>{" "}
                    para <strong>Envío Gratis + Gift Sorpresa</strong>
                  </span>
                )}
                <span className="text-[11px] font-semibold tabular-nums text-[#5C5350]">
                  {progress}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-black/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  className="h-full rounded-full bg-[#5A0E0E]"
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {cart.length === 0 ? (
                <div className="py-14 text-center">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#EFE7E4] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-6 h-6 text-[#5A0E0E]" />
                  </div>
                  <p className="font-bh-serif text-2xl text-[#141414] mb-1">
                    Tu bolsa está vacía
                  </p>
                  <p className="text-xs text-[#5C5350] max-w-xs mx-auto mb-6">
                    Explora nuestras prendas disponibles en stock y combina tu look para desbloquear envío gratis + gift sorpresa.
                  </p>
                  <Link
                    href="/bahamonde/catalogo/"
                    onClick={closeCart}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141414] text-white text-[11px] tracking-[0.14em] uppercase font-medium hover:bg-[#5A0E0E] transition-colors"
                  >
                    Explorar catálogo
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      className="flex gap-3.5 p-3 rounded-2xl bg-white border border-black/[0.07]"
                    >
                      <Link
                        href={`/bahamonde/producto/${item.slug}/`}
                        onClick={closeCart}
                        className="relative w-20 h-24 rounded-xl overflow-hidden bg-[#F2EDE9] shrink-0"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/bahamonde/producto/${item.slug}/`}
                              onClick={closeCart}
                              className="text-sm font-semibold text-[#141414] hover:text-[#5A0E0E] truncate"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              aria-label="Eliminar prenda"
                              className="text-[#5C5350] hover:text-[#5A0E0E] p-0.5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#5C5350] mt-0.5">
                            {item.color} · Talla {item.size}
                          </p>
                          {item.bundleDiscount ? (
                            <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#5A0E0E]/10 text-[#5A0E0E] text-[10px] font-semibold">
                              Bundle −{formatPen(item.bundleDiscount)} c/u
                            </span>
                          ) : null}
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="inline-flex items-center rounded-full border border-black/15">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              aria-label="Restar cantidad"
                              className="w-7 h-7 flex items-center justify-center hover:bg-black/5 rounded-l-full cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              aria-label="Sumar cantidad"
                              className="w-7 h-7 flex items-center justify-center hover:bg-black/5 rounded-r-full cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#141414] tabular-nums">
                            {formatPen(
                              (item.price - (item.bundleDiscount ?? 0)) * item.quantity
                            )}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Unlocked Gift Row */}
                  {unlockedFreeShippingAndGift && (
                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#5A0E0E]/[0.06] border border-[#5A0E0E]/20">
                      <div className="w-10 h-10 rounded-xl bg-[#5A0E0E] text-white flex items-center justify-center shrink-0">
                        <Gift className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-[#5A0E0E]">
                          Gift Sorpresa Atelier BAHAMONDE
                        </p>
                        <p className="text-[11px] text-[#5C5350]">
                          Incluido automáticamente + Envío Gratis Perú
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#5A0E0E] uppercase">
                        Gratis
                      </span>
                    </div>
                  )}

                  {/* Quick Upsell inside Cart */}
                  {upsellProducts.length > 0 && (
                    <div className="pt-3 border-t border-black/10">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#5C5350] font-semibold mb-2.5">
                        {unlockedFreeShippingAndGift
                          ? "También combina perfecto"
                          : "Completa para activar tu Gift Sorpresa"}
                      </p>
                      <div className="space-y-2">
                        {upsellProducts.map((p) => (
                          <div
                            key={p.slug}
                            className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-black/[0.07]"
                          >
                            <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-[#F2EDE9] shrink-0">
                              <Image
                                src={p.colors[0].image}
                                alt={p.name}
                                fill
                                sizes="48px"
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-[#141414] truncate">
                                {p.name}
                              </p>
                              <p className="text-[11px] text-[#5C5350] tabular-nums">
                                {formatPen(p.price)} · {p.colors[0].name}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                addToCart(
                                  {
                                    slug: p.slug,
                                    name: p.name,
                                    price: p.price,
                                    color: p.colors[0].name,
                                    size: "S",
                                    image: p.colors[0].image,
                                  },
                                  false
                                )
                              }
                              className="px-3 py-1.5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[10px] uppercase tracking-[0.1em] font-medium cursor-pointer transition-colors"
                            >
                              + Añadir
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-6 py-5 bg-white border-t border-black/10 space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#5C5350]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatPen(subtotal)}</span>
                  </div>
                  {discountTotal > 0 && (
                    <div className="flex justify-between text-[#5A0E0E] font-medium">
                      <span>Descuento Bundle Look</span>
                      <span className="tabular-nums">−{formatPen(discountTotal)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5C5350]">
                    <span className="flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5" />
                      Envío estimado
                    </span>
                    <span className="font-medium text-[#141414]">
                      {unlockedFreeShippingAndGift ? "GRATIS" : "Desde S/ 10"}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#141414] pt-2 border-t border-black/10">
                    <span>Total</span>
                    <span className="font-bh-serif text-2xl tabular-nums">
                      {formatPen(finalSubtotal)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/bahamonde/checkout/"
                  onClick={closeCart}
                  className="w-full py-3.5 px-5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-colors"
                >
                  Finalizar Pedido
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={buildWhatsAppUrl(whatsappCheckoutMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-5 rounded-full border border-black/15 hover:border-[#5A0E0E] hover:text-[#5A0E0E] text-[#141414] text-[11px] font-medium uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Finalizar por WhatsApp
                </a>

                <p className="text-[10px] text-center text-[#5C5350] tracking-wide">
                  Aceptamos Yape · Plin · Visa · Mastercard · Amex
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
