"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { BAHAMONDE_SITE, buildWhatsAppUrl } from "@/content/bahamonde/site";
import { BAHAMONDE_COLLECTIONS } from "@/content/bahamonde/catalog";

export function BahamondeFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#141414] text-[#F8F7F3] border-t border-white/10">
      {/* Club Bahamonde Newsletter Banner */}
      <div className="border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#DFC9CA] font-medium mb-2">
              Club #BebesMias · Acceso Anticipado
            </p>
            <h2 className="font-bh-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] font-normal">
              Únete al Atelier y recibe{" "}
              <span className="italic text-[#DFC9CA]">10% OFF</span> en tu primera prenda
            </h2>
            <p className="text-xs sm:text-sm text-white/65 mt-3 max-w-lg">
              Sé la primera en enterarte de los restocks de New Capsule, drops limitados y sorpresas exclusivas de nuestro atelier en Perú.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="p-5 rounded-2xl bg-[#5A0E0E]/40 border border-[#DFC9CA]/30 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#DFC9CA] shrink-0" />
                <div>
                  <p className="text-sm font-semibold">
                    ¡Bienvenida al Club BAHAMONDE!
                  </p>
                  <p className="text-xs text-white/75 mt-0.5">
                    Usa tu código de bienvenida <strong className="text-[#DFC9CA]">BEBE10</strong> en tu próxima compra.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Tu correo electrónico..."
                  className="flex-1 px-5 py-3.5 rounded-full bg-white/[0.08] border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#DFC9CA]"
                />
                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-full bg-[#F8F7F3] hover:bg-[#DFC9CA] text-[#141414] text-[11px] font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                >
                  Unirme ahora
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-4">
          <Link href="/bahamonde/" className="inline-block">
            <span className="font-bh-serif text-4xl tracking-[-0.02em] text-[#F8F7F3]">
              bahamonde<span className="text-[#DFC9CA]">.</span>
            </span>
          </Link>
          <p className="text-xs text-white/65 leading-relaxed max-w-xs">
            {BAHAMONDE_SITE.tagline}. {BAHAMONDE_SITE.origin}. Diseños de segunda piel creados para realzar tu confianza cada día.
          </p>

          <div className="flex items-center gap-2.5 pt-2">
            <a
              href={buildWhatsAppUrl("Hola BAHAMONDE! Quisiera asesoría sobre sus prendas.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp BAHAMONDE"
              className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#5A0E0E] border border-white/10 flex items-center justify-center transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram BAHAMONDE"
              className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#5A0E0E] border border-white/10 flex items-center justify-center transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href={`mailto:${BAHAMONDE_SITE.email}`}
              aria-label="Correo BAHAMONDE"
              className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#5A0E0E] border border-white/10 flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Collections */}
        <div className="lg:col-span-3">
          <h3 className="font-bh-sans text-[10px] uppercase tracking-[0.2em] text-[#DFC9CA] font-semibold mb-4">
            Colecciones
          </h3>
          <ul className="space-y-2.5 text-xs text-white/70">
            <li>
              <Link href="/bahamonde/catalogo/" className="hover:text-white transition-colors">
                Ver todo el catálogo (23)
              </Link>
            </li>
            {BAHAMONDE_COLLECTIONS.map((col) => (
              <li key={col.slug}>
                <Link
                  href={`/bahamonde/coleccion/${col.slug}/`}
                  className="hover:text-white transition-colors"
                >
                  {col.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Atención al Cliente */}
        <div className="lg:col-span-2">
          <h3 className="font-bh-sans text-[10px] uppercase tracking-[0.2em] text-[#DFC9CA] font-semibold mb-4">
            Atelier & Ayuda
          </h3>
          <ul className="space-y-2.5 text-xs text-white/70">
            <li>
              <Link href="/bahamonde/la-marca/" className="hover:text-white transition-colors">
                La Marca
              </Link>
            </li>
            <li>
              <Link href="/bahamonde/guia-de-tallas/" className="hover:text-white transition-colors">
                Guía de Tallas
              </Link>
            </li>
            <li>
              <Link href="/bahamonde/preguntas-frecuentes/" className="hover:text-white transition-colors">
                Preguntas Frecuentes
              </Link>
            </li>
            <li>
              <Link href="/bahamonde/contacto/" className="hover:text-white transition-colors">
                Contáctanos
              </Link>
            </li>
            <li>
              <Link href="/bahamonde/checkout/" className="hover:text-white transition-colors">
                Finalizar Pedido
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal & Libro de Reclamaciones */}
        <div className="lg:col-span-3 space-y-5">
          <div>
            <h3 className="font-bh-sans text-[10px] uppercase tracking-[0.2em] text-[#DFC9CA] font-semibold mb-4">
              Información Legal
            </h3>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li>
                <Link href="/bahamonde/politica-legal/" className="hover:text-white transition-colors">
                  Aviso y Política Legal
                </Link>
              </li>
              <li>
                <Link href="/bahamonde/politica-de-privacidad/" className="hover:text-white transition-colors">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/bahamonde/terminos-y-condiciones/" className="hover:text-white transition-colors">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/bahamonde/politica-de-envios/" className="hover:text-white transition-colors">
                  Política de Envíos (5 Modalidades)
                </Link>
              </li>
              <li>
                <Link href="/bahamonde/politica-de-envios-y-devoluciones/" className="hover:text-white transition-colors">
                  Cambios y Devoluciones (14 días)
                </Link>
              </li>
              <li>
                <Link href="/bahamonde/politica-de-cookies/" className="hover:text-white transition-colors">
                  Política de Cookies
                </Link>
              </li>
            </ul>
          </div>

          <Link
            href="/bahamonde/libro-de-reclamaciones/"
            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-[#5A0E0E] border border-white/15 text-xs font-medium text-white transition-colors"
          >
            <BookOpen className="w-4 h-4 text-[#DFC9CA]" />
            <span>Libro de Reclamaciones</span>
          </Link>
        </div>
      </div>

      {/* Bottom Payment & Copyright Strip */}
      <div className="border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/55">
          <div className="flex items-center gap-3">
            <span className="font-bh-serif text-base text-white">{BAHAMONDE_SITE.monogram}</span>
            <span>© {new Date().getFullYear()} BAHAMONDE Perú · Todos los derechos reservados.</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {BAHAMONDE_SITE.paymentMethods.map((method) => (
              <span
                key={method}
                className="px-2.5 py-1 rounded-md bg-white/[0.07] border border-white/10 text-[10px] font-semibold tracking-[0.08em] uppercase text-white/80"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
