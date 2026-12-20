import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const LEGAL_NAV = [
  { label: "Aviso y Política Legal", href: "/bahamonde/politica-legal/" },
  { label: "Política de Privacidad", href: "/bahamonde/politica-de-privacidad/" },
  { label: "Términos y Condiciones", href: "/bahamonde/terminos-y-condiciones/" },
  { label: "Política de Envíos", href: "/bahamonde/politica-de-envios/" },
  {
    label: "Cambios y Devoluciones",
    href: "/bahamonde/politica-de-envios-y-devoluciones/",
  },
  { label: "Política de Cookies", href: "/bahamonde/politica-de-cookies/" },
  { label: "Libro de Reclamaciones", href: "/bahamonde/libro-de-reclamaciones/" },
];

interface LegalPageShellProps {
  title: string;
  eyebrow: string;
  updatedAt: string;
  currentPath: string;
  children: React.ReactNode;
}

export function LegalPageShell({
  title,
  eyebrow,
  updatedAt,
  currentPath,
  children,
}: LegalPageShellProps) {
  return (
    <div className="pt-28 pb-24 bg-[#F8F7F3] min-h-screen">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        <nav className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#5C5350] mb-8">
          <Link href="/bahamonde/" className="hover:text-[#5A0E0E]">
            Inicio
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          <span className="text-[#141414] font-semibold">{title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Legal Nav */}
          <aside className="lg:col-span-3 lg:sticky lg:top-28 rounded-3xl bg-white border border-black/[0.08] p-5">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#5A0E0E] font-semibold mb-3">
              Centro Legal Perú
            </p>
            <ul className="space-y-1">
              {LEGAL_NAV.map((item) => {
                const active = item.href === currentPath;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                        active
                          ? "bg-[#5A0E0E] text-white"
                          : "text-[#5C5350] hover:bg-[#F8F7F3] hover:text-[#141414]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Content */}
          <article className="lg:col-span-9 rounded-[2rem] bg-white border border-black/[0.08] p-7 sm:p-10 lg:p-12">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#5A0E0E] font-semibold mb-2">
              {eyebrow}
            </p>
            <h1 className="font-bh-serif text-4xl sm:text-5xl text-[#141414] leading-[1.06]">
              {title}
            </h1>
            <p className="text-xs text-[#5C5350] mt-2 pb-6 border-b border-black/10">
              Última actualización: {updatedAt} · Aplicable a compras en Perú (PEN)
            </p>

            <div className="mt-8 space-y-6 text-sm text-[#3F3A38] leading-relaxed [&_h2]:font-bh-serif [&_h2]:text-2xl [&_h2]:text-[#141414] [&_h2]:mt-6 [&_h2]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5">
              {children}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
