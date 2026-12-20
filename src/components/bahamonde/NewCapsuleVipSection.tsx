"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bell, Sparkles } from "lucide-react";
import { BAHAMONDE_PRODUCTS } from "@/content/bahamonde/catalog";
import { formatPen } from "@/content/bahamonde/site";
import { useBahamondeStore } from "./BahamondeStoreContext";

const CAPSULE_SLUGS = ["capa-muse", "vestido-drapeado", "pantalon-sway", "top-halo"];

export function NewCapsuleVipSection() {
  const { openWaitlist } = useBahamondeStore();
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const items = CAPSULE_SLUGS.map((slug) =>
    BAHAMONDE_PRODUCTS.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      onMouseMove={handleMove}
      className="relative py-20 lg:py-28 bg-[#141414] text-[#F8F7F3] overflow-hidden"
    >
      {/* Interactive cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(164, 52, 58, 0.22), transparent 65%)`,
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#DFC9CA] text-[10px] font-semibold uppercase tracking-[0.18em] mb-3">
              <Sparkles className="w-3 h-3" />
              New Capsule · Edición 02 · Lote Agotado
            </span>
            <h2 className="font-bh-serif text-4xl sm:text-5xl leading-[1.04]">
              Las piezas más deseadas vuelven pronto<span className="text-[#DFC9CA]">.</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/65 mt-3 max-w-xl">
              En vez de dejarte sin opciones, reserva tu alerta VIP por WhatsApp o correo y recibe acceso 2 horas antes de la reposición del atelier.
            </p>
          </div>

          <Link
            href="/bahamonde/coleccion/new-capsule/"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#DFC9CA] hover:text-white underline underline-offset-4 self-start lg:self-auto"
          >
            Ver toda la cápsula
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item) => (
            <div
              key={item.slug}
              className="group rounded-3xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#DFC9CA]/40 overflow-hidden transition-all duration-500 flex flex-col"
            >
              <Link
                href={`/bahamonde/producto/${item.slug}/`}
                className="relative aspect-[3/4] overflow-hidden bg-[#1D1B1B]"
              >
                <Image
                  src={item.colors[0].image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[#DFC9CA] text-[9px] uppercase tracking-[0.15em] font-semibold">
                  Próximo Restock
                </span>
              </Link>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={`/bahamonde/producto/${item.slug}/`}
                      className="font-bh-serif text-2xl text-white hover:text-[#DFC9CA] transition-colors"
                    >
                      {item.name}
                    </Link>
                    <span className="text-sm font-medium text-[#DFC9CA] tabular-nums">
                      {formatPen(item.price)}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/60 mt-1 line-clamp-2">
                    {item.shortTagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openWaitlist(item.slug)}
                  className="w-full py-3 rounded-full bg-[#F8F7F3] hover:bg-[#DFC9CA] text-[#141414] text-[10.5px] font-semibold uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Bell className="w-3.5 h-3.5" />
                  Avísame al volver
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
