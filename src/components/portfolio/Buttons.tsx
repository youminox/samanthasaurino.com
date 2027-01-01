"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_GMAIL_URL,
  CONTACT_MAILTO,
} from "@/content/portfolio";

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

export function ContactActions({
  label = "Contáctame",
  theme = "dark",
}: {
  label?: string;
  theme?: "dark" | "light";
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = CONTACT_EMAIL;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const secondaryBtnClass =
    theme === "dark"
      ? "inline-flex items-center gap-1.5 rounded-full border border-[#F3DCE8]/25 bg-[#F3DCE8]/6 px-4 py-2 text-xs font-medium tracking-wide text-[#F3DCE8]/90 transition-all hover:border-[#F3DCE8]/50 hover:bg-[#F3DCE8]/12"
      : "inline-flex items-center gap-1.5 rounded-full border border-[#261B29]/20 bg-white/80 px-4 py-2 text-xs font-medium tracking-wide text-[#261B29]/85 transition-all hover:border-[#261B29]/45 hover:bg-white";

  return (
    <div className="flex flex-col items-center gap-4">
      <ContactButton label={label} />

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <a
          href={CONTACT_GMAIL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={secondaryBtnClass}
        >
          <span>Abrir en Gmail</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className={`${secondaryBtnClass} cursor-pointer`}
          aria-live="polite"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#E5A9C4]" />
              <span>¡Correo copiado!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copiar {CONTACT_EMAIL}</span>
            </>
          )}
        </button>
      </div>
    </div>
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
