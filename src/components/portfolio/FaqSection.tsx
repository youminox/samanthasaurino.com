"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import FadeIn from "./FadeIn";
import { portfolioData } from "@/content/portfolio";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: portfolioData.faqs.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div
      id="preguntas-frecuentes"
      className="mx-auto mt-20 max-w-4xl border-t border-[#F3DCE8]/15 pt-16 sm:mt-24 sm:pt-20"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <FadeIn delay={0} y={24} className="text-center">
        <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#D9A7C3]">
          {portfolioData.faqs.eyebrow}
        </span>
        <h2
          className="sam-hero-heading-light mt-3 font-black uppercase leading-tight tracking-tight"
          style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)" }}
        >
          {portfolioData.faqs.heading}
        </h2>
      </FadeIn>

      <div className="mt-10 divide-y divide-[#F3DCE8]/15 border-b border-t border-[#F3DCE8]/15 sm:mt-12">
        {portfolioData.faqs.items.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.question} className="py-5 sm:py-6">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
              >
                <span className="text-base font-medium leading-snug text-[#F3DCE8] transition-colors hover:text-white sm:text-lg md:text-xl">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#F3DCE8]/25 text-[#D9A7C3] transition-colors"
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-3xl pt-3.5 pr-8 text-sm font-light leading-relaxed text-[#F3DCE8]/75 sm:text-base">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
