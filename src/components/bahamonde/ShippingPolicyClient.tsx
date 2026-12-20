"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Gift,
  MapPin,
  MessageCircle,
  Package,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";
import { BAHAMONDE_SITE, buildWhatsAppUrl } from "@/content/bahamonde/site";
import { useBahamondeStore } from "./BahamondeStoreContext";

const DELIVERY_MODES = [
  {
    id: "recojo",
    kicker: "1. MISMO DÍA · RECOJO SIN COSTO",
    title: "Recojo en Atelier / Punto PickUp Lima",
    intro:
      "Ideal si deseas tu prenda hoy mismo sin pagar envío y recogerla directamente en Lima previa coordinación.",
    bullets: [
      "Costo de envío: S/ 0 (100% gratis en cualquier monto).",
      "Horario de recojo: Lunes a Sábado de 10:00 a.m. a 7:00 p.m.",
      "Coordinación inmediata por WhatsApp al confirmar tu pedido.",
    ],
    highlighted: true,
    span2: false,
  },
  {
    id: "express",
    kicker: "2. LIMA · MÁS RÁPIDO",
    title: "Servicio Express (Hasta 3 horas)",
    intro:
      "¿Tienes una salida o evento hoy en Lima? Enviamos tu look con motorizado express directamente desde nuestro atelier.",
    bullets: [
      "Entrega en hasta 3 horas dentro de Lima Metropolitana.",
      "Válido para pedidos confirmados de Lunes a Viernes de 8:00 a.m. a 5:00 p.m.",
      "Sujeto a cobertura de distrito y confirmación rápida por WhatsApp.",
    ],
    highlighted: false,
    span2: false,
  },
  {
    id: "same-day",
    kicker: "3. LIMA · MISMO DÍA",
    title: "Servicio Same Day (Lima)",
    intro:
      "Compra durante la mañana y estrena tu prenda BAHAMONDE esa misma tarde o noche en casa u oficina.",
    bullets: [
      "Hora límite de compra (cutoff): antes de las 12:00 p.m. (mediodía).",
      "Ventana de entrega: mismo día entre 2:30 p.m. y 9:00 p.m. (Lun–Vie).",
      "Gratis en pedidos desde S/ 299 (S/ 10 en pedidos menores).",
    ],
    highlighted: false,
    span2: false,
  },
  {
    id: "next-day",
    kicker: "4. LIMA · DÍA SIGUIENTE",
    title: "Servicio Next Day (Lima)",
    intro:
      "Nuestra opción más elegida en Lima Metropolitana: entrega puerta a puerta al día hábil siguiente.",
    bullets: [
      "Compras realizadas hasta las 7:00 p.m. se entregan al día siguiente.",
      "Horarios: Lunes a Viernes 9:00 a.m. – 9:00 p.m. | Sábados 9:00 a.m. – 6:00 p.m.",
      "Domingos no hay reparto a domicilio. Gratis desde S/ 299 (si no, S/ 10).",
    ],
    highlighted: false,
    span2: false,
  },
  {
    id: "provincias",
    kicker: "5. NACIONAL · TODO EL PERÚ",
    title: "Envíos a Provincias (Olva Courier o Shalom)",
    intro:
      "Llegamos a Trujillo, Arequipa, Cusco, Piura, Chiclayo y todas las regiones del Perú con empaque protegido y código de rastreo oficial.",
    bullets: [
      "Cobertura nacional completa vía Olva Courier (domicilio/agencia) o Shalom (agencia).",
      "Tiempo estimado: 2 a 5 días hábiles en ciudades principales (hasta 7 días hábiles en zonas alejadas).",
      "Envío 100% GRATIS + Gift Sorpresa en pedidos desde S/ 299 (tarifa plana S/ 19 en pedidos menores).",
      "Recibes tu código de seguimiento oficial por correo y WhatsApp apenas se despacha.",
    ],
    highlighted: false,
    span2: true,
  },
];

export function ShippingPolicyClient() {
  const { openChat } = useBahamondeStore();

  return (
    <div className="pt-28 pb-24 bg-[#F8F7F3] min-h-screen">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* 1. Dark Editorial Hero Banner (Venzzio architecture adapted to BAHAMONDE) */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative rounded-[26px] overflow-hidden px-6 py-11 sm:px-12 sm:py-14 text-center text-[#F8F7F3] shadow-[0_24px_60px_rgba(20,20,20,0.16)]"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(164, 48, 56, 0.34), transparent 58%), linear-gradient(135deg, #141414 0%, #270D10 58%, #3B1014 100%)",
          }}
        >
          <div className="max-w-[820px] mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F3D9DA]">
              <Truck className="w-3.5 h-3.5" />
              Envío Gratis + Gift Sorpresa desde S/ 299 a Lima y todo el Perú
            </span>

            <h1 className="font-bh-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.04] font-normal">
              Política de Envíos y Modalidades de Entrega
            </h1>

            <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-2xl mx-auto">
              Despachamos directamente desde nuestro{" "}
              <strong className="text-white">Atelier BAHAMONDE en Perú</strong> con seguimiento en tiempo real. Aceptamos{" "}
              <strong className="text-white">
                Yape, Plin, Visa, Mastercard y American Express
              </strong>{" "}
              para procesar tu pedido al instante.
            </p>

            {/* 3 Glassmorphic Highlight Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-3">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white backdrop-blur-md">
                <Zap className="w-3.5 h-3.5 text-[#DFC9CA]" />
                Express Lima hasta 3 horas
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white backdrop-blur-md">
                <Package className="w-3.5 h-3.5 text-[#DFC9CA]" />
                Same Day &amp; Next Day
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white backdrop-blur-md">
                <MapPin className="w-3.5 h-3.5 text-[#DFC9CA]" />
                Provincias vía Olva y Shalom
              </span>
            </div>
          </div>
        </motion.section>

        {/* 2. Full-Width Cost Transparency & Gift Callout Card */}
        <section className="rounded-[22px] bg-[#EFEAE6] border border-black/[0.08] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5A0E0E]/10 text-[#5A0E0E] text-[10px] font-bold uppercase tracking-[0.16em]">
              <Gift className="w-3.5 h-3.5" />
              Tarifas Transparentes + Beneficio Atelier
            </span>
            <h2 className="font-bh-serif text-3xl sm:text-[34px] text-[#141414] leading-tight">
              Envío Gratis + Gift Sorpresa en pedidos desde S/ 299
            </h2>
            <p className="text-xs sm:text-sm text-[#5C5350] leading-relaxed">
              Sin costos ocultos ni sorpresas al finalizar. Si tu compra supera los{" "}
              <strong className="text-[#141414]">S/ 299.00</strong>, tu envío es{" "}
              <strong className="text-[#5A0E0E]">S/ 0 (100% gratis)</strong> a cualquier punto del Perú e incluye un detalle sorpresa de nuestro atelier. En pedidos menores: tarifa plana de{" "}
              <strong>S/ 10 en Lima</strong> y <strong>S/ 19 en provincias</strong>.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 shrink-0 text-center">
            <div className="rounded-2xl bg-white border border-black/[0.08] px-4 py-3.5">
              <p className="text-[9.5px] uppercase tracking-[0.14em] text-[#5C5350] font-semibold">
                &gt; S/ 299
              </p>
              <p className="font-bh-serif text-2xl font-bold text-[#5A0E0E] mt-0.5">
                Gratis
              </p>
              <p className="text-[10px] text-[#5C5350]">+ Gift</p>
            </div>
            <div className="rounded-2xl bg-white border border-black/[0.08] px-4 py-3.5">
              <p className="text-[9.5px] uppercase tracking-[0.14em] text-[#5C5350] font-semibold">
                Lima
              </p>
              <p className="font-bh-serif text-2xl font-bold text-[#141414] mt-0.5">
                S/ 10
              </p>
              <p className="text-[10px] text-[#5C5350]">1–2 días</p>
            </div>
            <div className="rounded-2xl bg-white border border-black/[0.08] px-4 py-3.5">
              <p className="text-[9.5px] uppercase tracking-[0.14em] text-[#5C5350] font-semibold">
                Provincias
              </p>
              <p className="font-bh-serif text-2xl font-bold text-[#141414] mt-0.5">
                S/ 19
              </p>
              <p className="text-[10px] text-[#5C5350]">2–5 días</p>
            </div>
          </div>
        </section>

        {/* 3. 5 Delivery Modalities Grid (Exact Venzzio 3-col + 2-col span card pattern) */}
        <section className="space-y-5 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#5A0E0E] font-semibold">
                Elige cómo recibir tu look
              </p>
              <h2 className="font-bh-serif text-3xl sm:text-4xl text-[#141414] mt-1">
                5 Modalidades de Entrega Disponibles al Comprar
              </h2>
            </div>
            <span className="text-xs text-[#5C5350] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#5A0E0E]" />
              Despacho ágil 1–3 días hábiles · Perú
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DELIVERY_MODES.map((mode) => (
              <div
                key={mode.id}
                className={`rounded-[20px] p-6 border transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between gap-4 ${
                  mode.span2 ? "md:col-span-2" : ""
                } ${
                  mode.highlighted
                    ? "bg-[#FBF6F6] border-[#5A0E0E] shadow-[0_12px_30px_rgba(90,14,14,0.08)]"
                    : "bg-white border-black/[0.1] hover:border-[#141414]"
                }`}
              >
                <div className="space-y-3">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[9.5px] font-bold uppercase tracking-[0.15em] ${
                      mode.highlighted
                        ? "bg-[#5A0E0E] text-white"
                        : "bg-[#5A0E0E]/[0.08] text-[#5A0E0E]"
                    }`}
                  >
                    {mode.kicker}
                  </span>

                  <h3 className="font-bh-serif text-2xl sm:text-[26px] text-[#141414] leading-snug">
                    {mode.title}
                  </h3>

                  <p className="text-xs text-[#5C5350] leading-relaxed">
                    {mode.intro}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {mode.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-xs text-[#141414] leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#5A0E0E] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {mode.highlighted && (
                  <a
                    href={buildWhatsAppUrl(
                      "Hola BAHAMONDE! Quiero coordinar recojo en Atelier / Punto PickUp Lima."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A0E0E] hover:underline underline-offset-4 pt-2"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    Coordinar horario de recojo por WhatsApp →
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 4. Bottom 2-Column Info & Support Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
          {/* Left: Real-Time Tracking */}
          <div className="rounded-[22px] bg-white border border-black/[0.09] p-6 sm:p-8 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5A0E0E]/[0.08] text-[#5A0E0E] text-[10px] font-bold uppercase tracking-[0.16em]">
              <ShieldCheck className="w-3.5 h-3.5" />
              Seguimiento en Tiempo Real
            </span>
            <h2 className="font-bh-serif text-3xl text-[#141414]">
              ¿Cómo sabré dónde está mi pedido?
            </h2>
            <p className="text-xs sm:text-sm text-[#5C5350] leading-relaxed">
              Desde que confirmas tu compra te mantenemos informada paso a paso para que compres con tranquilidad total:
            </p>
            <ul className="space-y-2.5 text-xs text-[#141414]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#5A0E0E] shrink-0 mt-0.5" />
                <span>
                  <strong>Confirmación inmediata:</strong> recibes el resumen de tu pedido por correo electrónico y WhatsApp.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#5A0E0E] shrink-0 mt-0.5" />
                <span>
                  <strong>Entregas en Lima:</strong> te avisamos por WhatsApp cuando tu motorizado está en camino con seguimiento en vivo.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#5A0E0E] shrink-0 mt-0.5" />
                <span>
                  <strong>Envíos a Provincias:</strong> te enviamos el código oficial de rastreo de Olva Courier o Shalom el mismo día del despacho.
                </span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/bahamonde/politica-de-envios-y-devoluciones/"
                className="text-xs font-semibold text-[#5A0E0E] underline underline-offset-4 hover:text-[#141414]"
              >
                Ver también política de cambios y devoluciones (14 días) →
              </Link>
            </div>
          </div>

          {/* Right: Support & Action CTAs */}
          <div className="rounded-[22px] bg-white border border-black/[0.09] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141414]/8 text-[#141414] text-[10px] font-bold uppercase tracking-[0.16em]">
                Atención Oficial · Atelier BAHAMONDE
              </span>
              <h2 className="font-bh-serif text-3xl text-[#141414]">
                ¿Dudas sobre tu entrega o qué look elegir?
              </h2>
              <p className="text-xs sm:text-sm text-[#5C5350] leading-relaxed">
                Si necesitas cambiar tu dirección antes del despacho o consultar un envío urgente en Lima, escríbenos a{" "}
                <a
                  href={`mailto:${BAHAMONDE_SITE.email}`}
                  className="font-semibold text-[#141414] underline underline-offset-2"
                >
                  {BAHAMONDE_SITE.email}
                </a>{" "}
                o a nuestro WhatsApp{" "}
                <a
                  href={buildWhatsAppUrl("Hola BAHAMONDE! Tengo una consulta sobre tiempos de envío.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#5A0E0E] underline underline-offset-2"
                >
                  {BAHAMONDE_SITE.whatsappDisplay}
                </a>
                . Horario: {BAHAMONDE_SITE.schedule}.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/bahamonde/catalogo/"
                className="flex-1 py-3.5 px-5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors"
              >
                Ver Prendas En Stock
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  openChat("¿Cuánto demora el envío a mi distrito y cómo obtengo envío gratis?")
                }
                className="flex-1 py-3.5 px-5 rounded-full border border-[#5A0E0E] text-[#5A0E0E] hover:bg-[#5A0E0E] hover:text-white text-[11px] font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Preguntar al Stylist IA
              </button>
            </div>

            <a
              href={buildWhatsAppUrl("Hola BAHAMONDE! Quisiera consultar por un envío.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-xs text-[#5C5350] hover:text-[#5A0E0E] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Hablar por WhatsApp ({BAHAMONDE_SITE.whatsappDisplay})
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
