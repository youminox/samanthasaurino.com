"use client";

import { useState } from "react";
import { content } from "@/content/content";

type CategoryFilter = "all" | "conversion" | "ux" | "tech";

function CapabilityIcon({ id }: { id: string }) {
  switch (id) {
    case "ia-chat":
      return (
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
          />
        </svg>
      );
    case "upsell":
      return (
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
          />
        </svg>
      );
    case "cross-sell":
      return (
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
          />
        </svg>
      );
    case "ux-3d":
      return (
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
          />
        </svg>
      );
    case "checkout-local":
      return (
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z"
          />
        </svg>
      );
    default:
      return (
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
          />
        </svg>
      );
  }
}

export default function WebPortfolioSection() {
  const portfolio = content.webPortfolioSection;
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");

  const conversionCount = portfolio.capabilities.filter(
    (c) => c.category === "conversion"
  ).length;
  const uxCount = portfolio.capabilities.filter(
    (c) => c.category === "ux"
  ).length;
  const techCount = portfolio.capabilities.filter(
    (c) => c.category === "tech"
  ).length;

  const filters: { id: CategoryFilter; label: string; count: number }[] = [
    {
      id: "all",
      label: "Todas las funciones",
      count: portfolio.capabilities.length,
    },
    {
      id: "conversion",
      label: "IA, Upsell & Cross-Sell",
      count: conversionCount,
    },
    {
      id: "ux",
      label: "UX 3D & Checkout Local",
      count: uxCount,
    },
    {
      id: "tech",
      label: "Arquitectura & SEO",
      count: techCount,
    },
  ];

  const visibleCapabilities =
    activeFilter === "all"
      ? portfolio.capabilities
      : portfolio.capabilities.filter((item) => item.category === activeFilter);

  return (
    <section
      id="portafolio-web"
      className="relative overflow-hidden bg-white py-20 lg:py-28 border-b border-border-light"
    >
      {/* Subtle decorative glow */}
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 -left-20 h-80 w-80 rounded-full bg-navy/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 1. Header del Servicio */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            {portfolio.eyebrow}
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl lg:text-5xl leading-tight">
            {portfolio.title}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-brand-gray sm:text-lg">
            {portfolio.subtitle}
          </p>

          {/* Service specialty pills */}
          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            {portfolio.servicePills.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-light bg-light-bg px-4 py-1.5 text-xs font-bold text-navy sm:text-sm"
              >
                <span className="text-primary">✓</span>
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* 2. Vitrina Principal del Caso Demo: BAHAMONDE */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-navy/15 bg-gradient-to-br from-navy via-navy-dark to-[#14192d] text-white shadow-2xl">
          <div className="grid gap-8 lg:grid-cols-12 items-center p-6 sm:p-8 lg:p-10">
            {/* Left Column: Realistic Browser Mockup */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0f172a] shadow-2xl">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#1e293b]/90 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                  </div>

                  <a
                    href={portfolio.demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 truncate rounded-full bg-black/35 px-3.5 py-1 text-[11px] font-medium text-white/85 transition hover:bg-black/55 hover:text-white"
                  >
                    <svg
                      className="h-3 w-3 text-emerald-400 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                      />
                    </svg>
                    <span className="truncate">
                      samanthasaurino.com/bahamonde/
                    </span>
                  </a>

                  <a
                    href={portfolio.demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 flex-shrink-0 hover:bg-emerald-500/30 transition"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    En vivo ↗
                  </a>
                </div>

                {/* Live Demo Screenshot */}
                <a
                  href={portfolio.demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block overflow-hidden bg-[#ede2e3]"
                >
                  <img
                    src={portfolio.demo.image}
                    alt={portfolio.demo.imageAlt}
                    width={1024}
                    height={640}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-navy-dark/0 opacity-0 transition-all duration-300 group-hover:bg-navy-dark/45 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-navy shadow-xl">
                      Clic para interactuar con el demo en vivo ↗
                    </span>
                  </div>
                </a>
              </div>

              {/* Interactive feature highlight chips under browser */}
              <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-white/90">
                <button
                  type="button"
                  onClick={() => setActiveFilter("conversion")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 transition hover:bg-primary hover:border-primary cursor-pointer"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Stylist IA Activo
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter("conversion")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 transition hover:bg-primary hover:border-primary cursor-pointer"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                  Upsell S/ 299 + Gift Sorpresa
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter("conversion")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 transition hover:bg-primary hover:border-primary cursor-pointer"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Cross-Sell en 1 Clic
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter("ux")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 transition hover:bg-primary hover:border-primary cursor-pointer"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                  Pasarela Viva & Lookbook 3D
                </button>
              </div>
            </div>

            {/* Right Column: Executive Case Summary + Metrics + Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-full border border-primary/40 bg-primary/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-rose-200">
                  {portfolio.demo.badge}
                </span>

                <h3 className="font-serif-display mt-3 text-2xl font-bold text-white sm:text-3xl">
                  {portfolio.demo.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-[15px]">
                  {portfolio.demo.description}
                </p>

                {/* 2x2 Key Metrics */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {portfolio.demo.metrics.map((metric) => (
                    <div
                      key={metric.value}
                      className="rounded-2xl border border-white/12 bg-white/[0.07] p-3.5 backdrop-blur-xs"
                    >
                      <p className="text-sm font-extrabold text-white sm:text-base">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-white/75">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons (always native <a> for /bahamonde/ external app) */}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={portfolio.demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-dark px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Probar Demo en Vivo
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                    />
                  </svg>
                </a>

                <a
                  href={portfolio.demo.catalogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Ver Catálogo ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Radiografía Técnica y Funcional del Demo */}
        <div className="mt-16">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-primary">
                Detalle Funcional, Comercial y Técnico
              </span>
              <h3 className="font-serif-display mt-1.5 text-2xl font-bold text-navy sm:text-3xl">
                ¿Qué incluye este demo por dentro?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-gray sm:text-base">
                Cada módulo está diseñado para resolver objeciones reales del
                comprador, aumentar el ticket promedio y acelerar la conversión
                desde cualquier dispositivo.
              </p>
            </div>

            {/* Interactive Category Filter Pills */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filtrar capacidades del demo"
            >
              {filters.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                      isActive
                        ? "bg-navy text-white shadow-md"
                        : "border border-border-light bg-light-bg text-brand-black hover:border-primary/40 hover:text-primary"
                    }`}
                  >
                    <span>{filter.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-white text-brand-gray"
                      }`}
                    >
                      {filter.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Capabilities Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleCapabilities.map((cap) => (
              <article
                key={cap.id}
                className="group flex flex-col rounded-2xl border border-border-light bg-light-bg/70 p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-white hover:shadow-xl"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white shadow-sm transition-colors group-hover:bg-primary">
                    <CapabilityIcon id={cap.id} />
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-primary">
                    {cap.badge}
                  </span>
                </div>

                <h4 className="mt-5 text-lg font-extrabold leading-snug text-navy font-sans">
                  {cap.title}
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-brand-gray">
                  {cap.description}
                </p>

                <ul className="mt-4 flex-1 space-y-2.5 border-t border-border-light pt-4">
                  {cap.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-brand-black sm:text-[13px]"
                    >
                      <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                        ✓
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-3 border-t border-border-light/80">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-navy/10 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 4. Banner CTA de Contratación del Servicio */}
        <div className="mt-14 rounded-3xl border border-primary/20 bg-gradient-to-r from-light-bg via-white to-light-bg p-7 sm:p-10 shadow-lg">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-navy/10 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-navy">
                Servicio de Desarrollo Web & E-commerce
              </span>
              <h3 className="font-serif-display mt-3 text-2xl font-bold text-navy sm:text-3xl">
                {portfolio.cta.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-gray sm:text-base">
                {portfolio.cta.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 flex-shrink-0">
              <a
                href={portfolio.cta.quoteMailto}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-dark px-7 py-4 text-sm font-bold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                {portfolio.cta.quoteLabel}
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>

              <a
                href={portfolio.demo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-navy bg-white px-6 py-3.5 text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
              >
                {portfolio.cta.demoLabel} ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
