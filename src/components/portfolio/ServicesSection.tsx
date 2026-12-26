"use client";

import FadeIn from "./FadeIn";
import { portfolioData } from "@/content/portfolio";

export default function ServicesSection() {
  return (
    <section
      id="servicios"
      className="relative z-10 rounded-t-[40px] bg-white px-5 py-20 shadow-[0_-18px_50px_rgba(38,27,41,0.05)] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn delay={0} y={35}>
          <h2
            className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#261B29] sm:mb-20 md:mb-28"
            style={{ fontSize: "clamp(3rem, 11.5vw, 150px)" }}
          >
            {portfolioData.services.heading}
          </h2>
        </FadeIn>

        <div className="divide-y divide-[#261B29]/15 border-b border-t border-[#261B29]/15">
          {portfolioData.services.items.map((service, index) => (
            <FadeIn key={service.number} delay={index * 0.1} y={28}>
              <div className="grid grid-cols-1 items-start gap-4 py-8 sm:grid-cols-[minmax(120px,200px)_1fr] sm:items-center sm:gap-8 sm:py-10 md:gap-12 md:py-12">
                <span
                  className="font-black leading-none tracking-tight text-[#261B29]"
                  style={{ fontSize: "clamp(3rem, 9.5vw, 130px)" }}
                >
                  {service.number}
                </span>

                <div className="space-y-2.5 sm:space-y-3">
                  <h3
                    className="font-medium uppercase tracking-wide text-[#261B29]"
                    style={{ fontSize: "clamp(1.1rem, 2.2vw, 2rem)" }}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="max-w-2xl font-light leading-relaxed text-[#261B29]/65"
                    style={{ fontSize: "clamp(0.9rem, 1.55vw, 1.2rem)" }}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
