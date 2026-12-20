"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Gift,
  Lock,
  MessageCircle,
  Smartphone,
  Truck,
} from "lucide-react";
import { useBahamondeStore } from "@/components/bahamonde/BahamondeStoreContext";
import {
  BAHAMONDE_SITE,
  buildWhatsAppUrl,
  formatPen,
} from "@/content/bahamonde/site";

export default function BahamondeCheckoutPage() {
  const {
    cart,
    subtotal,
    discountTotal,
    finalSubtotal,
    unlockedFreeShippingAndGift,
    clearCart,
  } = useBahamondeStore();

  const [shippingZone, setShippingZone] = useState<"lima" | "provincia">("lima");
  const [paymentMethod, setPaymentMethod] = useState<"yape" | "card" | "whatsapp">(
    "yape"
  );
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    district: "",
    notes: "",
  });

  const promoDiscount = promoApplied ? Math.round(finalSubtotal * 0.1) : 0;
  const shippingCost = unlockedFreeShippingAndGift
    ? 0
    : shippingZone === "lima"
    ? BAHAMONDE_SITE.shippingLima
    : BAHAMONDE_SITE.shippingProvinces;

  const grandTotal = Math.max(0, finalSubtotal - promoDiscount + shippingCost);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "BEBE10") {
      setPromoApplied(true);
    }
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderCode = `BH-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderCompleted(orderCode);
    clearCart();
  };

  if (orderCompleted) {
    return (
      <div className="pt-32 pb-24 px-4 bg-[#F8F7F3] min-h-screen flex items-center justify-center">
        <div className="max-w-lg w-full rounded-[2rem] bg-white border border-black/[0.08] p-8 sm:p-10 text-center shadow-xl">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mb-5">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#5A0E0E] font-semibold">
            Pedido Demo Confirmado · {orderCompleted}
          </p>
          <h1 className="font-bh-serif text-4xl text-[#141414] mt-2">
            ¡Gracias por tu pedido, {form.fullName || "bebé"}!
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5350] mt-3 leading-relaxed">
            Esta es una simulación funcional del checkout optimizado para{" "}
            <strong>BAHAMONDE</strong>. En producción, aquí se procesa el cobro con Culqi / Izipay / Niubiz (Yape, Plin y Tarjetas) y se dispara el correo + seguimiento automático.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/bahamonde/"
              className="px-6 py-3.5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors"
            >
              Volver al Inicio
            </Link>
            <Link
              href="/bahamonde/catalogo/"
              className="px-6 py-3.5 rounded-full border border-black/15 text-[#141414] text-[11px] font-semibold uppercase tracking-[0.15em]"
            >
              Seguir explorando
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 bg-[#F8F7F3] min-h-screen">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-10">
        <Link
          href="/bahamonde/catalogo/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5350] hover:text-[#5A0E0E] mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Seguir comprando
        </Link>

        <h1 className="font-bh-serif text-4xl sm:text-5xl text-[#141414] mb-8">
          Finalizar Pedido<span className="text-[#5A0E0E]">.</span>
        </h1>

        {cart.length === 0 ? (
          <div className="rounded-3xl bg-white border border-black/[0.08] p-12 text-center">
            <p className="font-bh-serif text-3xl text-[#141414] mb-2">
              Aún no tienes prendas en tu bolsa
            </p>
            <p className="text-xs text-[#5C5350] mb-6">
              Añade tus piezas favoritas desde la pasarela o el catálogo para probar el checkout interactivo.
            </p>
            <Link
              href="/bahamonde/catalogo/"
              className="inline-flex px-7 py-3.5 rounded-full bg-[#141414] text-white text-[11px] font-semibold uppercase tracking-[0.16em]"
            >
              Ir al catálogo
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleCompleteOrder}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Checkout Steps */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Datos de Contacto */}
              <div className="rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 space-y-4">
                <h2 className="font-bh-serif text-2xl text-[#141414]">
                  1. Datos de entrega
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Nombre y apellidos"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Correo electrónico"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="WhatsApp / Celular (+51)"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
                  />
                  <input
                    required
                    type="text"
                    placeholder="Distrito / Ciudad (ej. Miraflores, Trujillo)"
                    value={form.district}
                    onChange={(e) => setForm({ ...form, district: e.target.value })}
                    className="px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
                  />
                </div>
                <input
                  required
                  type="text"
                  placeholder="Dirección exacta y referencia"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
                />
              </div>

              {/* 2. Zona de Envío */}
              <div className="rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 space-y-4">
                <h2 className="font-bh-serif text-2xl text-[#141414]">
                  2. Método de envío
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setShippingZone("lima")}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      shippingZone === "lima"
                        ? "border-[#5A0E0E] bg-[#5A0E0E]/[0.04]"
                        : "border-black/10 hover:border-black/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#141414] flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-[#5A0E0E]" />
                        Lima Metropolitana
                      </span>
                      <span className="text-xs font-bold text-[#5A0E0E]">
                        {unlockedFreeShippingAndGift ? "GRATIS" : "S/ 10"}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5C5350] mt-1">
                      Entrega a domicilio en 1 a 2 días hábiles.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShippingZone("provincia")}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      shippingZone === "provincia"
                        ? "border-[#5A0E0E] bg-[#5A0E0E]/[0.04]"
                        : "border-black/10 hover:border-black/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#141414] flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-[#5A0E0E]" />
                        Provincias del Perú
                      </span>
                      <span className="text-xs font-bold text-[#5A0E0E]">
                        {unlockedFreeShippingAndGift ? "GRATIS" : "S/ 19"}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5C5350] mt-1">
                      Entrega vía Olva / Shalom en 2 a 7 días hábiles.
                    </p>
                  </button>
                </div>
              </div>

              {/* 3. Pago Perú (Yape / Plin / Tarjeta / WhatsApp) */}
              <div className="rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 space-y-4">
                <h2 className="font-bh-serif text-2xl text-[#141414]">
                  3. Método de pago
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      id: "yape",
                      label: "Yape / Plin",
                      desc: "Pago inmediato QR",
                      icon: Smartphone,
                    },
                    {
                      id: "card",
                      label: "Tarjeta",
                      desc: "Visa · Mastercard · Amex",
                      icon: CreditCard,
                    },
                    {
                      id: "whatsapp",
                      label: "WhatsApp",
                      desc: "Asesoría directa",
                      icon: MessageCircle,
                    },
                  ].map((m) => {
                    const Icon = m.icon;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() =>
                          setPaymentMethod(m.id as "yape" | "card" | "whatsapp")
                        }
                        className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                          paymentMethod === m.id
                            ? "border-[#5A0E0E] bg-[#5A0E0E]/[0.05]"
                            : "border-black/10 hover:border-black/30"
                        }`}
                      >
                        <Icon className="w-4 h-4 text-[#5A0E0E] mb-2" />
                        <p className="text-xs font-bold text-[#141414]">{m.label}</p>
                        <p className="text-[10.5px] text-[#5C5350] mt-0.5">{m.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Order Summary */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 space-y-5 shadow-sm">
              <h2 className="font-bh-serif text-2xl text-[#141414]">
                Resumen de tu bolsa ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h2>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="relative w-14 h-16 rounded-xl overflow-hidden bg-[#F2EDE9] shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="56px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#141414] truncate">
                        {item.name} ×{item.quantity}
                      </p>
                      <p className="text-[11px] text-[#5C5350]">
                        {item.color} · Talla {item.size}
                      </p>
                    </div>
                    <span className="text-xs font-semibold tabular-nums">
                      {formatPen((item.price - (item.bundleDiscount ?? 0)) * item.quantity)}
                    </span>
                  </div>
                ))}

                {unlockedFreeShippingAndGift && (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[#5A0E0E]/[0.06] text-xs">
                    <Gift className="w-4 h-4 text-[#5A0E0E] shrink-0" />
                    <span className="flex-1 font-medium text-[#5A0E0E]">
                      Gift Sorpresa Atelier BAHAMONDE
                    </span>
                    <span className="font-bold text-[#5A0E0E]">GRATIS</span>
                  </div>
                )}
              </div>

              {/* Coupon code BEBE10 */}
              <div className="flex gap-2 pt-2 border-t border-black/10">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Código promo (prueba BEBE10)"
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-black/10 text-xs focus:outline-none focus:border-[#5A0E0E]"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 py-2.5 rounded-xl bg-[#141414] text-white text-[10.5px] font-semibold uppercase tracking-[0.12em] cursor-pointer"
                >
                  Aplicar
                </button>
              </div>
              {promoApplied && (
                <p className="text-[11px] text-emerald-700 font-semibold">
                  Código BEBE10 aplicado (−10% de descuento).
                </p>
              )}

              <div className="space-y-2 text-xs pt-3 border-t border-black/10 tabular-nums">
                <div className="flex justify-between text-[#5C5350]">
                  <span>Subtotal</span>
                  <span>{formatPen(subtotal)}</span>
                </div>
                {discountTotal > 0 && (
                  <div className="flex justify-between text-[#5A0E0E]">
                    <span>Descuento Bundle Look</span>
                    <span>−{formatPen(discountTotal)}</span>
                  </div>
                )}
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Cupón BEBE10</span>
                    <span>−{formatPen(promoDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5C5350]">
                  <span>Envío</span>
                  <span>{shippingCost === 0 ? "GRATIS" : formatPen(shippingCost)}</span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-black/10">
                  <span className="text-sm font-semibold text-[#141414]">Total a pagar</span>
                  <span className="font-bh-serif text-3xl text-[#141414]">
                    {formatPen(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                Confirmar Pedido Demo — {formatPen(grandTotal)}
              </button>

              <a
                href={buildWhatsAppUrl(
                  `Hola BAHAMONDE! Quiero confirmar mi pedido por ${formatPen(grandTotal)}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full border border-black/15 hover:border-[#5A0E0E] hover:text-[#5A0E0E] text-center text-[11px] font-semibold uppercase tracking-[0.12em] block transition-colors"
              >
                O coordinar por WhatsApp (+51 993 770 088)
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
