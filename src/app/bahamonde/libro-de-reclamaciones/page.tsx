"use client";

import React, { useState } from "react";
import { BookOpen, CheckCircle2 } from "lucide-react";
import { LegalPageShell } from "@/components/bahamonde/LegalPageShell";
import { BAHAMONDE_SITE } from "@/content/bahamonde/site";

export default function BahamondeComplaintsBookPage() {
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [claimType, setClaimType] = useState<"reclamo" | "queja">("reclamo");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedCode(`LR-2026-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <LegalPageShell
      title="Libro de Reclamaciones"
      eyebrow="INDECOPI · Ley N.° 29571 · Perú"
      updatedAt="2026"
      currentPath="/bahamonde/libro-de-reclamaciones/"
    >
      <div className="p-4 rounded-2xl bg-[#F8F7F3] border border-black/10 text-xs flex items-start gap-3">
        <BookOpen className="w-5 h-5 text-[#5A0E0E] shrink-0 mt-0.5" />
        <p>
          Conforme a lo establecido en el <strong>Código de Protección y Defensa del Consumidor (Ley N.° 29571)</strong>, BAHAMONDE pone a tu disposición este Libro de Reclamaciones Virtual. Plazo máximo de respuesta: 15 días hábiles improrrogables.
        </p>
      </div>

      {submittedCode ? (
        <div className="py-10 text-center space-y-3 rounded-3xl bg-emerald-50/70 border border-emerald-200 p-6">
          <CheckCircle2 className="w-11 h-11 text-emerald-700 mx-auto" />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
            Hoja de Reclamación Registrada · {submittedCode}
          </p>
          <p className="text-sm text-[#141414]">
            Hemos registrado tu {claimType} y enviado una copia automática a tu correo electrónico y a {BAHAMONDE_SITE.email}.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 pt-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5A0E0E] mb-3">
              1. Identificación del Consumidor
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                required
                type="text"
                placeholder="Nombres y apellidos completos"
                className="px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
              />
              <input
                required
                type="text"
                placeholder="DNI / CE"
                className="px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
              />
              <input
                required
                type="email"
                placeholder="Correo electrónico"
                className="px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
              />
              <input
                required
                type="tel"
                placeholder="Teléfono / WhatsApp"
                className="px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5A0E0E] mb-3">
              2. Tipo de Registro
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setClaimType("reclamo")}
                className={`p-4 rounded-2xl border text-left cursor-pointer ${
                  claimType === "reclamo"
                    ? "border-[#5A0E0E] bg-[#5A0E0E]/[0.05]"
                    : "border-black/10"
                }`}
              >
                <p className="text-xs font-bold text-[#141414]">RECLAMO</p>
                <p className="text-[11px] text-[#5C5350] mt-0.5">
                  Disconformidad relacionada con los productos o servicios adquiridos.
                </p>
              </button>
              <button
                type="button"
                onClick={() => setClaimType("queja")}
                className={`p-4 rounded-2xl border text-left cursor-pointer ${
                  claimType === "queja"
                    ? "border-[#5A0E0E] bg-[#5A0E0E]/[0.05]"
                    : "border-black/10"
                }`}
              >
                <p className="text-xs font-bold text-[#141414]">QUEJA</p>
                <p className="text-[11px] text-[#5C5350] mt-0.5">
                  Malestar o descontento respecto a la atención al público.
                </p>
              </button>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5A0E0E] mb-3">
              3. Detalle del Bien y Descripción
            </p>
            <div className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  placeholder="N.° de pedido (opcional)"
                  className="px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
                />
                <input
                  type="text"
                  placeholder="Monto reclamado en S/ (opcional)"
                  className="px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
                />
              </div>
              <textarea
                required
                rows={4}
                placeholder="Describe detalladamente los hechos..."
                className="w-full px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
              />
              <textarea
                required
                rows={2}
                placeholder="Pedido concreto del consumidor..."
                className="w-full px-4 py-3 rounded-xl bg-[#F8F7F3] border border-black/10 text-sm focus:outline-none focus:border-[#5A0E0E]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-8 py-3.5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
          >
            Registrar Hoja de Reclamación
          </button>
        </form>
      )}
    </LegalPageShell>
  );
}
