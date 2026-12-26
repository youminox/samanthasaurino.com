"use client";

import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { CONTACT_MAILTO } from "@/content/portfolio";

interface ContactButtonProps {
  label?: string;
  href?: string;
  className?: string;
}

export function ContactButton({
  label = "Contáctame",
  href = CONTACT_MAILTO,
  className = "",
}: ContactButtonProps) {
  return (
    <a
      href={href}
      className={`sam-contact-btn inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] ${className}`}
    >
      <span>{label}</span>
      <Mail className="h-4 w-4 opacity-90" strokeWidth={2} />
    </a>
  );
}

interface LiveProjectButtonProps {
  label?: string;
  href: string;
  isExternal?: boolean;
  className?: string;
}

export function LiveProjectButton({
  label = "Ver Proyecto",
  href,
  isExternal = false,
  className = "",
}: LiveProjectButtonProps) {
  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#F3DCE8] px-6 py-2.5 sm:px-9 sm:py-3 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-[#F3DCE8] transition-all duration-300 hover:bg-[#F3DCE8]/12 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap ${className}`;

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
      </a>
    );
  }

  return (
    <Link href={href} className={baseClass}>
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
    </Link>
  );
}
