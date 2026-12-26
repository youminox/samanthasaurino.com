"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/content/portfolio";

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const row1Items = [
    ...portfolioData.marquee.row1,
    ...portfolioData.marquee.row1,
    ...portfolioData.marquee.row1,
  ];
  const row2Items = [
    ...portfolioData.marquee.row2,
    ...portfolioData.marquee.row2,
    ...portfolioData.marquee.row2,
  ];

  return (
    <section
      ref={sectionRef}
      aria-label="Galería visual de marca y diseño"
      className="w-full overflow-hidden bg-[#FAF6F8] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div
          className="flex w-max -ml-[800px] gap-3"
          style={{
            transform: `translate3d(${offset - 200}px, 0, 0)`,
            willChange: "transform",
          }}
        >
          {row1Items.map((item, idx) => (
            <div
              key={`r1-${idx}`}
              className="h-[200px] w-[300px] flex-shrink-0 overflow-hidden rounded-2xl border border-[#261B29]/8 bg-white shadow-sm sm:h-[240px] sm:w-[370px] md:h-[270px] md:w-[420px]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div
          className="flex w-max gap-3"
          style={{
            transform: `translate3d(${-(offset - 200)}px, 0, 0)`,
            willChange: "transform",
          }}
        >
          {row2Items.map((item, idx) => (
            <div
              key={`r2-${idx}`}
              className="h-[200px] w-[300px] flex-shrink-0 overflow-hidden rounded-2xl border border-[#261B29]/8 bg-white shadow-sm sm:h-[240px] sm:w-[370px] md:h-[270px] md:w-[420px]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
