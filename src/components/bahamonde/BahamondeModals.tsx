"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, CheckCircle2, Ruler, Search, X } from "lucide-react";
import { BAHAMONDE_PRODUCTS, getProductBySlug } from "@/content/bahamonde/catalog";
import { SIZE_GUIDE_ROWS, formatPen } from "@/content/bahamonde/site";
import { useBahamondeStore } from "./BahamondeStoreContext";

export function BahamondeModals() {
  const {
    isSearchOpen,
    closeSearch,
    isSizeGuideOpen,
    closeSizeGuide,
    waitlistProductSlug,
    closeWaitlist,
    toast,
    showToast,
  } = useBahamondeStore();

  const [query, setQuery] = useState("");
  const [waitlistChannel, setWaitlistChannel] = useState<"whatsapp" | "email">("whatsapp");
  const [waitlistContact, setWaitlistContact] = useState("");
  const [waitlistSize, setWaitlistSize] = useState<"S" | "M" | "L">("S");
  const [waitlistDone, setWaitlistDone] = useState(false);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BAHAMONDE_PRODUCTS.filter((p) => p.inStock).slice(0, 6);
    return BAHAMONDE_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortTagline.toLowerCase().includes(q) ||
        p.collections.some((c) => c.toLowerCase().includes(q)) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
    );
  }, [query]);

  const waitlistProduct = waitlistProductSlug
    ? getProductBySlug(waitlistProductSlug)
    : null;

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistContact.trim()) return;
    setWaitlistDone(true);
    showToast("¡Te avisaremos primero cuando vuelva al stock!");
    window.setTimeout(() => {
      setWaitlistDone(false);
      setWaitlistContact("");
      closeWaitlist();
    }, 1800);
  };

  return (
    <>
      {/* 1. Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-[#F8F7F3] shadow-2xl border border-black/10 overflow-hidden"
            >
              <div className="flex items-center gap-3 px-5 py-4 bg-white border-b border-black/10">
                <Search className="w-4 h-4 text-[#5A0E0E]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Busca Top 90s, Vestido, Bikini, Falda, Azul Cielo..."
                  className="flex-1 bg-transparent text-sm text-[#141414] placeholder:text-[#5C5350]/60 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Cerrar buscador"
                  className="w-8 h-8 rounded-full hover:bg-black/5 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 max-h-[65vh] overflow-y-auto">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#5C5350] mb-3 font-semibold">
                  {query.trim()
                    ? `${searchResults.length} resultado${searchResults.length === 1 ? "" : "s"}`
                    : "Más buscados · Disponibles ahora"}
                </p>

                {searchResults.length === 0 ? (
                  <p className="py-10 text-center text-sm text-[#5C5350]">
                    No encontramos prendas para &ldquo;{query}&rdquo;. Prueba con Tops, Vestidos, Bikinis o Faldas.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {searchResults.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/bahamonde/producto/${p.slug}/`}
                        onClick={closeSearch}
                        className="flex items-center gap-3 p-2.5 rounded-2xl bg-white hover:border-[#5A0E0E] border border-black/[0.07] transition-colors"
                      >
                        <div className="relative w-14 h-16 rounded-xl overflow-hidden bg-[#F2EDE9] shrink-0">
                          <Image
                            src={p.colors[0].image}
                            alt={p.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#141414] truncate">
                            {p.name}
                          </p>
                          <p className="text-[11px] text-[#5C5350] truncate">
                            {p.colors.map((c) => c.name).join(" · ")}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs font-semibold text-[#141414] tabular-nums">
                              {formatPen(p.price)}
                            </span>
                            <span
                              className={`text-[9px] uppercase tracking-[0.12em] px-2 py-0.5 rounded-full font-semibold ${
                                p.inStock
                                  ? "bg-emerald-50 text-emerald-800"
                                  : "bg-[#5A0E0E]/10 text-[#5A0E0E]"
                              }`}
                            >
                              {p.inStock ? "En stock" : "Restock VIP"}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Size Guide Modal */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSizeGuide}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#F8F7F3] p-6 sm:p-8 shadow-2xl border border-black/10"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <Ruler className="w-4 h-4 text-[#5A0E0E]" />
                  <h3 className="font-bh-serif text-2xl text-[#141414]">
                    Guía de Tallas BAHAMONDE
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeSizeGuide}
                  aria-label="Cerrar guía"
                  className="w-8 h-8 rounded-full hover:bg-black/5 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[#5C5350] mb-4">
                Medidas corporales oficiales en centímetros. Nuestra modelo mide{" "}
                <strong className="text-[#141414]">1.68 m y usa talla S</strong>.
              </p>

              <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#5A0E0E] text-white uppercase tracking-[0.12em] text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Talla</th>
                      <th className="py-3 px-4">Busto</th>
                      <th className="py-3 px-4">Cintura</th>
                      <th className="py-3 px-4">Cadera</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.07] tabular-nums">
                    {SIZE_GUIDE_ROWS.map((row) => (
                      <tr key={row.size} className="hover:bg-[#F8F7F3]">
                        <td className="py-3.5 px-4 font-bold text-[#5A0E0E]">
                          {row.size}
                        </td>
                        <td className="py-3.5 px-4 text-[#141414]">{row.busto}</td>
                        <td className="py-3.5 px-4 text-[#141414]">{row.cintura}</td>
                        <td className="py-3.5 px-4 text-[#141414]">{row.cadera}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-[11px] text-[#5C5350] mt-4 leading-relaxed">
                Tip de atelier: Nuestros tops y bikinis en tejido second-skin (80% nailon / 20% elastano) tienen elasticidad en 4 direcciones. Si estás entre dos tallas en faldas de popelina, te recomendamos la mayor.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. VIP Restock Waitlist Modal */}
      <AnimatePresence>
        {waitlistProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeWaitlist}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-[#F8F7F3] p-6 sm:p-7 shadow-2xl border border-black/10"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#5A0E0E]/10 text-[#5A0E0E] text-[10px] font-semibold uppercase tracking-[0.14em]">
                    <Bell className="w-3 h-3" />
                    Lista VIP de Restock
                  </span>
                  <h3 className="font-bh-serif text-2xl text-[#141414] mt-2">
                    {waitlistProduct.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeWaitlist}
                  aria-label="Cerrar"
                  className="w-8 h-8 rounded-full hover:bg-black/5 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {waitlistDone ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto mb-3" />
                  <p className="font-bh-serif text-2xl text-[#141414]">
                    ¡Estás en la lista VIP!
                  </p>
                  <p className="text-xs text-[#5C5350] mt-1">
                    Te avisaremos con 2 horas de acceso anticipado apenas salga el nuevo lote del atelier.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleWaitlistSubmit} className="space-y-4">
                  <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-black/[0.07]">
                    <div className="relative w-14 h-16 rounded-xl overflow-hidden shrink-0">
                      <Image
                        src={waitlistProduct.colors[0].image}
                        alt={waitlistProduct.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#141414]">
                        {waitlistProduct.name} · {formatPen(waitlistProduct.price)}
                      </p>
                      <p className="text-[11px] text-[#5C5350]">
                        Producción limitada en nuestro atelier en Perú.
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.14em] font-semibold text-[#5C5350] mb-2">
                      Tu talla preferida
                    </label>
                    <div className="flex gap-2">
                      {(["S", "M", "L"] as const).map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setWaitlistSize(sz)}
                          className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                            waitlistSize === sz
                              ? "bg-[#141414] text-white border-[#141414]"
                              : "bg-white text-[#141414] border-black/15 hover:border-black"
                          }`}
                        >
                          Talla {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setWaitlistChannel("whatsapp")}
                      className={`flex-1 py-2 rounded-xl text-xs font-medium border cursor-pointer ${
                        waitlistChannel === "whatsapp"
                          ? "bg-[#5A0E0E] text-white border-[#5A0E0E]"
                          : "bg-white text-[#5C5350] border-black/10"
                      }`}
                    >
                      Avisar por WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={() => setWaitlistChannel("email")}
                      className={`flex-1 py-2 rounded-xl text-xs font-medium border cursor-pointer ${
                        waitlistChannel === "email"
                          ? "bg-[#5A0E0E] text-white border-[#5A0E0E]"
                          : "bg-white text-[#5C5350] border-black/10"
                      }`}
                    >
                      Avisar por Correo
                    </button>
                  </div>

                  <input
                    type={waitlistChannel === "email" ? "email" : "tel"}
                    required
                    value={waitlistContact}
                    onChange={(e) => setWaitlistContact(e.target.value)}
                    placeholder={
                      waitlistChannel === "whatsapp"
                        ? "+51 999 999 999"
                        : "tu.correo@ejemplo.com"
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#5A0E0E]"
                  />

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                  >
                    Reservar alerta VIP
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Floating Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-5 py-3 rounded-full bg-[#141414] text-[#F8F7F3] text-xs font-medium shadow-xl border border-white/10 whitespace-nowrap"
          >
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
