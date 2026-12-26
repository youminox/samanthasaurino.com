"use client";

import FadeIn from "./FadeIn";
import AnimatedText from "./AnimatedText";
import { ContactButton } from "./Buttons";
import { portfolioData } from "@/content/portfolio";

export default function AboutSection() {
  return (
    <section
      id="sobre-mi"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#FAF6F8] px-5 py-24 sm:px-8 md:px-10"
    >
      {/* Top-Left Candy Prop: Pastel Rose-Quartz Ring */}
      <div className="pointer-events-none absolute left-[1%] top-[4%] w-[110px] sm:left-[2%] sm:w-[155px] md:left-[4%] md:w-[205px]">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src="/images/candy-ring.png"
            alt=""
            aria-hidden="true"
            className="h-auto w-full select-none object-contain drop-shadow-[0_14px_24px_rgba(152,84,122,0.16)]"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* Bottom-Left Candy Prop: Pastel Peach-Rose Gummy Star */}
      <div className="pointer-events-none absolute bottom-[8%] left-[3%] w-[95px] sm:left-[6%] sm:w-[135px] md:left-[10%] md:w-[175px]">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src="/images/candy-star.png"
            alt=""
            aria-hidden="true"
            className="h-auto w-full select-none object-contain drop-shadow-[0_14px_24px_rgba(152,84,122,0.16)]"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* Top-Right Candy Prop: Pastel Lavender Jelly Cube */}
      <div className="pointer-events-none absolute right-[1%] top-[4%] w-[110px] sm:right-[2%] sm:w-[155px] md:right-[4%] md:w-[205px]">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src="/images/candy-cube.png"
            alt=""
            aria-hidden="true"
            className="h-auto w-full select-none object-contain drop-shadow-[0_14px_24px_rgba(152,84,122,0.16)]"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* Bottom-Right Candy Prop: Pastel Mauve Candy Cursor */}
      <div className="pointer-events-none absolute bottom-[8%] right-[3%] w-[120px] sm:right-[6%] sm:w-[165px] md:right-[10%] md:w-[210px]">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src="/images/candy-arrow.png"
            alt=""
            aria-hidden="true"
            className="h-auto w-full select-none object-contain drop-shadow-[0_14px_24px_rgba(152,84,122,0.16)]"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* Centered Content */}
      <div className="relative z-10 flex flex-col items-center gap-16 text-center sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="sam-hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: "clamp(3rem, 11.5vw, 150px)" }}
            >
              {portfolioData.about.heading}
            </h2>
          </FadeIn>

          <AnimatedText
            text={portfolioData.about.paragraph}
            className="max-w-[580px] text-center font-medium leading-relaxed text-[#261B29]"
            style={{ fontSize: "clamp(1.05rem, 2vw, 1.38rem)" }}
          />
        </div>

        <FadeIn delay={0.2} y={25}>
          <ContactButton label={portfolioData.about.ctaLabel} />
        </FadeIn>
      </div>
    </section>
  );
}
