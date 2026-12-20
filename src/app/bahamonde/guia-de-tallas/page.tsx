import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Ruler } from "lucide-react";
import { SIZE_GUIDE_ROWS, buildWhatsAppUrl } from "@/content/bahamonde/site";

export const metadata: Metadata = {
  title: "Guía de Tallas (cm)",
  description:
    "Tabla oficial de medidas en centímetros de BAHAMONDE (tallas S, M y L) para busto, cintura y cadera.",
};

export default function BahamondeSizeGuidePage() {
  return (
    <div className="pt-28 pb-24 bg-[#F8F7F3] min-h-screen">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#5A0E0E]/10 text-[#5A0E0E] text-[10px] font-semibold uppercase tracking-[0.18em]">
            <Ruler className="w-3.5 h-3.5" />
            Medidas Oficiales Atelier
          </span>
          <h1 className="font-bh-serif text-4xl sm:text-5xl text-[#141414] mt-3">
            Guía de Tallas<span className="text-[#5A0E0E]">.</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5350] mt-3">
            Todas las medidas están expresadas en centímetros. Como referencia visual, nuestra modelo mide{" "}
            <strong className="text-[#141414]">1.68 m y usa talla S</strong> en todas las fotos del catálogo.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden bg-white border border-black/[0.08] shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#5A0E0E] text-[#F8F7F3] uppercase tracking-[0.14em] text-[11px]">
              <tr>
                <th className="py-4 px-5">Talla</th>
                <th className="py-4 px-5">Busto</th>
                <th className="py-4 px-5">Cintura</th>
                <th className="py-4 px-5">Cadera</th>
                <th className="py-4 px-5 hidden sm:table-cell">Equivalencia</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.07] tabular-nums">
              {SIZE_GUIDE_ROWS.map((row) => (
                <tr key={row.size} className="hover:bg-[#F8F7F3]">
                  <td className="py-4 px-5 font-bold text-[#5A0E0E] text-base">
                    {row.size}
                  </td>
                  <td className="py-4 px-5">{row.busto}</td>
                  <td className="py-4 px-5">{row.cintura}</td>
                  <td className="py-4 px-5">{row.cadera}</td>
                  <td className="py-4 px-5 hidden sm:table-cell text-[#5C5350]">
                    {row.equivalencia}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: "1. Busto",
              desc: "Rodea con cinta métrica la parte más prominente del busto manteniendo la cinta paralela al piso sin ajustar de más.",
            },
            {
              title: "2. Cintura",
              desc: "Mide la parte más estrecha del torso, ligeramente por encima del ombligo, en posición relajada.",
            },
            {
              title: "3. Cadera",
              desc: "Con los pies juntos, mide alrededor de la zona más amplia de tus caderas y glúteos.",
            },
          ].map((tip) => (
            <div
              key={tip.title}
              className="rounded-2xl bg-white border border-black/[0.08] p-5"
            >
              <h2 className="font-bh-serif text-xl text-[#141414] mb-1.5">
                {tip.title}
              </h2>
              <p className="text-xs text-[#5C5350] leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-[#141414] text-[#F8F7F3] p-7 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <p className="font-bh-serif text-2xl">¿Dudas entre dos tallas?</p>
            <p className="text-xs text-white/70 mt-1">
              Envíanos tus medidas por WhatsApp y te asesoramos en minutos.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={buildWhatsAppUrl(
                "Hola BAHAMONDE! Necesito ayuda para elegir mi talla ideal."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F8F7F3] hover:bg-[#DFC9CA] text-[#141414] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Asesoría WhatsApp
            </a>
            <Link
              href="/bahamonde/catalogo/"
              className="px-5 py-3 rounded-full border border-white/25 text-white text-[11px] font-semibold uppercase tracking-[0.14em]"
            >
              Catálogo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
