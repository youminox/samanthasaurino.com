import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "La Marca · Atelier BAHAMONDE Perú",
  description:
    "Conoce la historia de BAHAMONDE: sensualidad, minimalismo y elegancia confeccionados en nuestro atelier en Perú.",
};

export default function BahamondeBrandPage() {
  return (
    <div className="pt-28 pb-24 bg-[#F8F7F3] min-h-screen">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
        {/* Hero Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#5A0E0E]/10 text-[#5A0E0E] text-[10px] font-semibold uppercase tracking-[0.18em]">
              <Sparkles className="w-3 h-3" />
              Atelier en Perú · PB©
            </span>
            <h1 className="font-bh-serif text-5xl sm:text-6xl text-[#141414] leading-[1.02]">
              Sensualidad, minimalismo y elegancia<span className="text-[#5A0E0E]">.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#5C5350] leading-relaxed">
              <strong>BAHAMONDE</strong> nace en Perú de una visión personal: crear prendas limpias, femeninas y atrevidas en su justa medida, que celebren la silueta sin excesos y acompañen la confianza real de cada mujer.
            </p>
            <p className="text-sm text-[#5C5350] leading-relaxed">
              Trabajamos cada diseño en nuestro propio atelier con telas de segunda piel —como nuestro emblemático tejido doble forro 80% nailon / 20% elastano, lino transpirable y popelina estructurada— para que sientas soporte, suavidad y libertad desde el primer instante.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/bahamonde/catalogo/"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                Explorar el catálogo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/bahamonde/guia-de-tallas/"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-black/15 hover:border-[#5A0E0E] text-[#141414] text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                Guía de tallas
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-[#EFEAE6] mt-8">
              <Image
                src="/bahamonde/products/capa-muse-1.jpg"
                alt="New Capsule Edición 02 BAHAMONDE"
                fill
                sizes="30vw"
                className="object-cover object-top"
              />
            </div>
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-[#EFEAE6]">
              <Image
                src="/bahamonde/products/vestido-asimetrico-1.jpg"
                alt="Vestido Asimétrico BAHAMONDE"
                fill
                sizes="30vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              num: "01",
              title: "Doble Forro Second-Skin",
              text: "Seleccionamos tejidos elásticos de alta recuperación que sostienen de forma natural y eliminan transparencias incluso en blanco puro.",
            },
            {
              num: "02",
              title: "Producción Local Consciente",
              text: "Cortamos y confeccionamos lotes controlados en nuestro atelier en Perú, cuidando terminaciones, costuras y calce en cada pieza.",
            },
            {
              num: "03",
              title: "Comunidad #BebesMias",
              text: "Diseñamos escuchando a nuestras clientas en Lima y provincias, con asesoría cercana por WhatsApp y detalles sorpresa en cada envío.",
            },
          ].map((p) => (
            <div
              key={p.num}
              className="rounded-3xl bg-white border border-black/[0.08] p-7 space-y-3"
            >
              <span className="font-bh-serif text-3xl text-[#5A0E0E]">{p.num}</span>
              <h2 className="font-bh-serif text-2xl text-[#141414]">{p.title}</h2>
              <p className="text-xs sm:text-sm text-[#5C5350] leading-relaxed">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
