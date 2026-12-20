"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { BAHAMONDE_SITE, buildWhatsAppUrl } from "@/content/bahamonde/site";

export default function BahamondeContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-28 pb-24 bg-[#F8F7F3] min-h-screen">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#5A0E0E] font-semibold mb-2">
            Atención Personalizada · Atelier Perú
          </p>
          <h1 className="font-bh-serif text-4xl sm:text-5xl text-[#141414]">
            Contáctanos<span className="text-[#5A0E0E]">.</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5350] mt-2.5">
            ¿Dudas con tu talla, seguimiento de envío o pedidos especiales? Nuestro equipo responde directamente desde Perú.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={buildWhatsAppUrl("Hola BAHAMONDE! Quiero hacer una consulta.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 p-5 rounded-3xl bg-white border border-black/[0.08] hover:border-[#5A0E0E] transition-colors"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#5A0E0E] text-white flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#5A0E0E] font-semibold">
                  WhatsApp Directo
                </p>
                <p className="text-base font-semibold text-[#141414] mt-0.5">
                  {BAHAMONDE_SITE.whatsappDisplay}
                </p>
                <p className="text-xs text-[#5C5350] mt-0.5">
                  Asesoría rápida en tallas y pedidos
                </p>
              </div>
            </a>

            <a
              href={`mailto:${BAHAMONDE_SITE.email}`}
              className="flex items-start gap-4 p-5 rounded-3xl bg-white border border-black/[0.08] hover:border-[#5A0E0E] transition-colors"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#EFEAE6] text-[#5A0E0E] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#5C5350] font-semibold">
                  Correo Oficial
                </p>
                <p className="text-base font-semibold text-[#141414] mt-0.5">
                  {BAHAMONDE_SITE.email}
                </p>
              </div>
            </a>

            <div className="p-5 rounded-3xl bg-white border border-black/[0.08] space-y-3 text-xs text-[#5C5350]">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#5A0E0E] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#141414]">Horario de Atención</p>
                  <p>{BAHAMONDE_SITE.schedule}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#5A0E0E] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#141414]">Ubicación</p>
                  <p>{BAHAMONDE_SITE.addressLima}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-[2rem] bg-white border border-black/[0.08] p-7 sm:p-9">
            {sent ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
                <h2 className="font-bh-serif text-3xl text-[#141414]">
                  ¡Mensaje recibido!
                </h2>
                <p className="text-xs sm:text-sm text-[#5C5350] max-w-md mx-auto">
                  Gracias por escribirnos. Te responderemos a la brevedad dentro de nuestro horario de atención.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <h2 className="font-bh-serif text-3xl text-[#141414] mb-2">
                  Escríbenos un mensaje
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Nombre"
                    className="px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
                  />
                  <input
                    required
                    type="text"
                    placeholder="Apellido"
                    className="px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
                  />
                </div>
                <input
                  required
                  type="email"
                  placeholder="Correo electrónico"
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
                />
                <textarea
                  required
                  rows={5}
                  placeholder="Cuéntanos en qué podemos ayudarte (prenda, talla o número de pedido)..."
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
                />
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
