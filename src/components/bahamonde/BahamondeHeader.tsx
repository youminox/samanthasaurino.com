"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  X,
  ChevronRight,
} from "lucide-react";
import { BAHAMONDE_SITE } from "@/content/bahamonde/site";
import { BAHAMONDE_COLLECTIONS } from "@/content/bahamonde/catalog";
import { useBahamondeStore } from "./BahamondeStoreContext";

const NAV_LINKS = [
  { label: "NEW CAPSULE", href: "/bahamonde/coleccion/new-capsule/" },
  { label: "CATÁLOGO", href: "/bahamonde/catalogo/" },
  { label: "TOPS", href: "/bahamonde/coleccion/tops/" },
  { label: "VESTIDOS", href: "/bahamonde/coleccion/vestidos/" },
  { label: "FALDAS", href: "/bahamonde/coleccion/faldas/" },
  { label: "BIKINIS", href: "/bahamonde/coleccion/bikinis/" },
  { label: "LA MARCA", href: "/bahamonde/la-marca/" },
];

export function BahamondeHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/bahamonde" || pathname === "/bahamonde/";
  const { totalItems, wishlist, openCart, openSearch } = useBahamondeStore();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [announcementIdx, setAnnouncementIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % BAHAMONDE_SITE.announcements.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top Announcement Bar (#5A0E0E) */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#5A0E0E] text-[#F8F7F3] h-8 flex items-center justify-center px-4 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={announcementIdx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="text-[10px] sm:text-[11px] tracking-[0.14em] uppercase font-medium text-center truncate flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3 shrink-0 text-[#EAD1D1]" />
            <span>{BAHAMONDE_SITE.announcements[announcementIdx]}</span>
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Floating Pill Header (Noct-inspired) */}
      <header
        className={`fixed top-8 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled || !isHome
            ? "py-2.5 bg-[#F8F7F3]/85 backdrop-blur-xl border-b border-black/[0.07]"
            : "py-4 bg-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3">
          {/* Left: Mobile Menu + Brand Wordmark / Search Pill */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menú"
              className="lg:hidden w-10 h-10 rounded-full bg-white/85 backdrop-blur-md border border-black/10 flex items-center justify-center text-[#141414] hover:bg-white transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>

            <Link
              href="/bahamonde/"
              className="flex items-center gap-2 group"
              aria-label="BAHAMONDE Inicio"
            >
              <span className="font-bh-serif text-2xl sm:text-[26px] tracking-[-0.02em] font-medium text-[#5A0E0E] leading-none">
                bahamonde<span className="text-[#141414]">.</span>
              </span>
            </Link>
          </div>

          {/* Center: Detached Search Circle + Floating Glass Pill Nav (Desktop) */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Buscar prendas"
              className="w-10 h-10 rounded-full bg-white/85 hover:bg-white backdrop-blur-md border border-black/[0.08] shadow-[0_4px_20px_rgba(20,20,20,0.05)] flex items-center justify-center text-[#141414] transition-all hover:scale-105 cursor-pointer"
            >
              <Search className="w-4 h-4 stroke-[1.75]" />
            </button>

            <nav
              aria-label="Navegación principal BAHAMONDE"
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-black/[0.08] shadow-[0_4px_24px_rgba(20,20,20,0.06)]"
            >
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 py-1.5 rounded-full text-[10.5px] font-medium tracking-[0.14em] uppercase transition-all ${
                      active
                        ? "bg-[#5A0E0E] text-[#F8F7F3]"
                        : "text-[#141414]/80 hover:text-[#5A0E0E] hover:bg-black/[0.04]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Circular Icon Buttons (Search mobile, Wishlist, Bag) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Buscar"
              className="lg:hidden w-10 h-10 rounded-full bg-white/85 backdrop-blur-md border border-black/10 flex items-center justify-center text-[#141414]"
            >
              <Search className="w-4 h-4 stroke-[1.75]" />
            </button>

            <Link
              href="/bahamonde/catalogo/?favoritos=1"
              aria-label="Favoritos"
              className="relative w-10 h-10 rounded-full bg-white/85 hover:bg-white backdrop-blur-md border border-black/[0.08] shadow-[0_4px_20px_rgba(20,20,20,0.05)] flex items-center justify-center text-[#141414] transition-all hover:scale-105"
            >
              <Heart className="w-4 h-4 stroke-[1.75]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#5A0E0E] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label="Abrir bolsa de compra"
              className="relative h-10 px-3.5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white shadow-[0_6px_20px_rgba(20,20,20,0.16)] flex items-center gap-2 transition-all hover:scale-[1.03] cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
              <span className="text-[11px] font-medium tracking-[0.1em] uppercase hidden sm:inline">
                Bolsa
              </span>
              <span className="min-w-[19px] h-[19px] px-1 rounded-full bg-white text-[#141414] text-[10px] font-bold flex items-center justify-center tabular-nums">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 bottom-0 left-0 z-50 w-[86%] max-w-sm bg-[#F8F7F3] shadow-2xl flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-black/10">
                <span className="font-bh-serif text-2xl text-[#5A0E0E]">
                  bahamonde<span className="text-[#141414]">.</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Cerrar menú"
                  className="w-9 h-9 rounded-full border border-black/10 flex items-center justify-center text-[#141414]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#5C5350] mb-3">
                    Explorar
                  </p>
                  <div className="space-y-1">
                    <Link
                      href="/bahamonde/"
                      className="flex items-center justify-between py-2.5 text-base font-medium text-[#141414] border-b border-black/[0.06]"
                    >
                      <span>Inicio</span>
                      <ChevronRight className="w-4 h-4 opacity-40" />
                    </Link>
                    <Link
                      href="/bahamonde/catalogo/"
                      className="flex items-center justify-between py-2.5 text-base font-medium text-[#5A0E0E] border-b border-black/[0.06]"
                    >
                      <span>Catálogo & Arma tu Look 3D</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#5C5350] mb-3">
                    Colecciones
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {BAHAMONDE_COLLECTIONS.map((col) => (
                      <Link
                        key={col.slug}
                        href={`/bahamonde/coleccion/${col.slug}/`}
                        className="px-3.5 py-2.5 rounded-xl bg-white border border-black/[0.07] text-xs font-medium tracking-[0.06em] uppercase text-[#141414] hover:border-[#5A0E0E] hover:text-[#5A0E0E] transition-colors"
                      >
                        {col.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#5C5350] mb-3">
                    Atelier & Ayuda
                  </p>
                  <div className="flex flex-col gap-2 text-sm text-[#5C5350]">
                    <Link href="/bahamonde/la-marca/" className="py-1 hover:text-[#141414]">
                      La Marca
                    </Link>
                    <Link href="/bahamonde/guia-de-tallas/" className="py-1 hover:text-[#141414]">
                      Guía de Tallas
                    </Link>
                    <Link href="/bahamonde/preguntas-frecuentes/" className="py-1 hover:text-[#141414]">
                      Preguntas Frecuentes
                    </Link>
                    <Link href="/bahamonde/contacto/" className="py-1 hover:text-[#141414]">
                      Contáctanos
                    </Link>
                    <Link href="/bahamonde/libro-de-reclamaciones/" className="py-1 hover:text-[#141414]">
                      Libro de Reclamaciones
                    </Link>
                  </div>
                </div>
              </div>

              <div className="p-5 bg-[#5A0E0E] text-[#F8F7F3] text-xs">
                <p className="font-medium tracking-[0.08em] uppercase mb-1">
                  Envío Gratis + Gift Sorpresa
                </p>
                <p className="text-[#F8F7F3]/80">
                  En todos los pedidos superiores a S/ 299 a Lima y provincias.
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
