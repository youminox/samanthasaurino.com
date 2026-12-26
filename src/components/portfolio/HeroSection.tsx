"use client";

import FadeIn from "./FadeIn";
import Magnet from "./Magnet";
import { ContactButton } from "./Buttons";
import { portfolioData } from "@/content/portfolio";

export default function HeroSection() {
  return (
    <section
      className="relative flex h-screen min-h-[640px] flex-col justify-between overflow-x-clip bg-[#FAF6F8]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 38%, rgba(232, 184, 208, 0.24) 0%, rgba(250, 246, 248, 0) 60%)",
      }}
    >
      {/* Top Navbar */}
      <FadeIn delay={0} y={-20} className="relative z-20 w-full">
        <nav
          aria-label="Navegación principal"
          className="flex w-full items-center justify-between px-6 pt-6 md:px-10 md:pt-8"
        >
          {portfolioData.navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium uppercase tracking-wider text-[#261B29] transition-opacity duration-200 hover:opacity-65 md:text-lg lg:text-[1.35rem]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Massive Hero Heading */}
      <div className="relative z-0 flex flex-1 flex-col items-center justify-start overflow-hidden px-3 sm:px-6 md:px-8">
        <FadeIn delay={0.15} y={40} className="w-full text-center">
          <h1
            className="sam-hero-heading mt-6 w-full select-none whitespace-nowrap text-[10.5vw] font-black uppercase leading-[0.86] tracking-[-0.025em] sm:mt-4 sm:text-[11.5vw] md:-mt-3 md:text-[12.2vw] lg:text-[12.6vw]"
          >
            {portfolioData.hero.heading}
          </h1>
        </FadeIn>
      </div>

      {/* Centered 3D Glossy Portrait anchored cleanly at bottom with Magnet */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 z-10 w-[300px] max-w-[88vw] -translate-x-1/2 sm:w-[374px] md:w-[458px] lg:w-[540px]">
        <FadeIn delay={0.55} y={30}>
          <div className="pointer-events-auto flex justify-center">
            <Magnet
              padding={150}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
            >
              <img
                src={portfolioData.hero.portraitSrc}
                alt={portfolioData.hero.portraitAlt}
                width={900}
                height={1200}
                fetchPriority="high"
                className="h-auto w-full select-none object-contain drop-shadow-[0_24px_45px_rgba(38,27,41,0.16)]"
                draggable={false}
              />
            </Magnet>
          </div>
        </FadeIn>
      </div>

      {/* Bottom Bar: Tagline + Contact Button */}
      <div className="relative z-20 flex w-full items-end justify-between gap-4 bg-gradient-to-t from-[#FAF6F8]/95 via-[#FAF6F8]/70 to-transparent px-5 pb-7 pt-10 sm:bg-none sm:px-8 sm:pb-8 sm:pt-0 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[175px] font-light uppercase leading-snug tracking-wide text-[#261B29] sm:max-w-[240px] md:max-w-[300px]"
            style={{ fontSize: "clamp(0.75rem, 1.35vw, 1.35rem)" }}
          >
            {portfolioData.hero.tagline}
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton label={portfolioData.hero.ctaLabel} />
        </FadeIn>
      </div>
    </section>
  );
}
