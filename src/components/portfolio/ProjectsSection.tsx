"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Globe, Smartphone } from "lucide-react";
import FadeIn from "./FadeIn";
import { ContactButton, LiveProjectButton } from "./Buttons";
import {
  CONTACT_EMAIL,
  portfolioData,
  type ProjectItem,
} from "@/content/portfolio";
import { content } from "@/content/content";

function PreviewLink({
  href,
  isExternal,
  ariaLabel,
  className,
  children,
}: {
  href: string;
  isExternal: boolean;
  ariaLabel: string;
  className?: string;
  children: ReactNode;
}) {
  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={className}>
      {children}
    </Link>
  );
}

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function StickyProjectCard({
  project,
  index,
  total,
  progress,
}: StickyProjectCardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const rangeStart = index / total;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div
      className="sticky flex min-h-[78vh] items-start justify-center"
      style={{ top: `${24 + index * 20}px` }}
    >
      <motion.article
        style={{
          scale,
          transformOrigin: "top center",
        }}
        className="relative flex w-full max-w-6xl flex-col gap-5 rounded-[36px] border-2 border-[#F3DCE8]/90 bg-[#231826] p-4 shadow-[0_28px_70px_rgba(0,0,0,0.52)] sm:gap-6 sm:rounded-[46px] sm:p-6 md:rounded-[56px] md:p-8"
      >
        {/* Top Row: Number, Category, Name, Live Site Button */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4 sm:gap-6">
            <span
              className="font-black leading-none text-[#F3DCE8]"
              style={{ fontSize: "clamp(2.4rem, 5.5vw, 5rem)" }}
            >
              {project.number}
            </span>
            <div>
              <span className="block text-xs font-medium uppercase tracking-widest text-[#D9A7C3] sm:text-sm">
                {project.category}
              </span>
              <h3
                className="font-bold uppercase leading-tight tracking-tight text-[#F3DCE8]"
                style={{ fontSize: "clamp(1.35rem, 2.8vw, 2.35rem)" }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton
            label={project.ctaLabel}
            href={project.href}
            isExternal={project.isExternal}
          />
        </div>

        {/* Bottom Row: Website Previews — Left (42% Catalog + Mobile) & Right (58% Main Desktop Browser) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Left Column: Catalog Window + Mobile Responsive Frame */}
          <div className="flex flex-col gap-4 md:col-span-5">
            {/* Top-left: Catalog / Inner Page Mini Browser Preview */}
            <PreviewLink
              href={project.href}
              isExternal={project.isExternal}
              ariaLabel={`Abrir ${project.name} — ${project.previews.catalog.label}`}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-[#F3DCE8]/20 bg-[#1B121F] shadow-lg transition-colors duration-300 hover:border-[#F3DCE8]/45 sm:rounded-[30px]"
            >
              <div className="flex items-center justify-between border-b border-[#F3DCE8]/12 bg-[#2B1D30]/95 px-3.5 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#E5A9C4]/80" />
                  <span className="h-2 w-2 rounded-full bg-[#E8C9B5]/80" />
                  <span className="h-2 w-2 rounded-full bg-[#C9B8E0]/80" />
                </div>
                <span className="text-[10px] font-medium uppercase tracking-wider text-[#F3DCE8]/70">
                  {project.previews.catalog.label}
                </span>
              </div>
              <div
                className="relative overflow-hidden bg-[#170F1A]"
                style={{ height: "clamp(155px, 17vw, 225px)" }}
              >
                <img
                  src={project.previews.catalog.src}
                  alt={project.previews.catalog.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </PreviewLink>

            {/* Bottom-left: Mobile Responsive Device Mockup */}
            <PreviewLink
              href={project.href}
              isExternal={project.isExternal}
              ariaLabel={`Ver versión móvil de ${project.name}`}
              className="group relative flex items-center justify-center overflow-hidden rounded-[24px] border border-[#F3DCE8]/20 bg-gradient-to-br from-[#302036] via-[#26192B] to-[#1A111D] px-5 pt-9 pb-4 shadow-lg transition-colors duration-300 hover:border-[#F3DCE8]/45 sm:rounded-[30px]"
              >
              <span className="absolute left-4 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#F3DCE8]/15 bg-[#231826]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[#F3DCE8]/80 backdrop-blur-xs">
                <Smartphone className="h-3 w-3 text-[#E5A9C4]" />
                Vista Móvil
              </span>

              <div
                className="relative w-[138px] overflow-hidden rounded-[22px] border-[3px] border-[#F3DCE8]/30 bg-[#140D17] shadow-[0_18px_40px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:-translate-y-1 sm:w-[152px]"
                style={{ height: "clamp(190px, 21vw, 255px)" }}
              >
                <div className="mx-auto mt-1.5 mb-1 h-1 w-9 rounded-full bg-[#F3DCE8]/25" />
                <img
                  src={project.previews.mobile.src}
                  alt={project.previews.mobile.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </PreviewLink>
          </div>

          {/* Right Column: Main Desktop Browser Mockup */}
          <PreviewLink
            href={project.href}
            isExternal={project.isExternal}
            ariaLabel={`Abrir vista completa de ${project.name}`}
            className="group flex flex-col overflow-hidden rounded-[24px] border border-[#F3DCE8]/22 bg-[#1A111D] shadow-2xl transition-colors duration-300 hover:border-[#F3DCE8]/50 sm:rounded-[32px] md:col-span-7"
          >
            {/* Browser Top Chrome */}
            <div className="flex items-center justify-between gap-3 border-b border-[#F3DCE8]/12 bg-[#2B1D30] px-4 py-2.5 sm:px-5 sm:py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E5A9C4]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E8C9B5]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#C9B8E0]" />
              </div>

              <div className="flex min-w-0 flex-1 max-w-xs items-center justify-center gap-1.5 rounded-full border border-[#F3DCE8]/15 bg-[#1D1321]/90 px-3 py-1 text-[11px] font-normal tracking-wide text-[#F3DCE8]/85">
                <Globe className="h-3 w-3 flex-shrink-0 text-[#D9A7C3]" />
                <span className="truncate">{project.displayUrl}</span>
              </div>

              <span className="hidden text-[10px] font-medium uppercase tracking-wider text-[#D9A7C3] sm:inline-flex items-center gap-1">
                Web Live
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>

            {/* Live Desktop Website Screenshot */}
            <div className="relative flex-1 min-h-[260px] overflow-hidden bg-[#170F1A] sm:min-h-[360px] md:min-h-[480px]">
              <img
                src={project.previews.desktop.src}
                alt={project.previews.desktop.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
              />

              {/* Subtle Hover Pill */}
              <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3DCE8]/40 bg-[#231826]/90 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#F3DCE8] shadow-xl backdrop-blur-md">
                  Abrir {project.displayUrl}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </PreviewLink>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="proyectos"
      className="relative z-20 -mt-10 rounded-t-[40px] bg-[#231826] px-5 pb-16 pt-20 text-[#F3DCE8] sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn delay={0} y={40}>
          <h2
            className="sam-hero-heading-light mb-14 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-24"
            style={{ fontSize: "clamp(3rem, 11.5vw, 150px)" }}
          >
            {portfolioData.projects.heading}
          </h2>
        </FadeIn>

        {/* Sticky Stacking Cards Container */}
        <div ref={stackRef} className="relative space-y-16 pb-12">
          {portfolioData.projects.items.map((project, index) => (
            <StickyProjectCard
              key={project.number}
              project={project}
              index={index}
              total={portfolioData.projects.items.length}
              progress={scrollYProgress}
            />
          ))}
        </div>

        {/* Closing Contact CTA & Subtle Portfolio Footer */}
        <div className="mt-16 border-t border-[#F3DCE8]/15 pt-14 text-center sm:mt-20 sm:pt-16">
          <FadeIn delay={0} y={24}>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#D9A7C3]">
              ¿Lista para elevar tu marca?
            </p>
            <h3
              className="sam-hero-heading-light mt-3 font-black uppercase leading-tight tracking-tight"
              style={{ fontSize: "clamp(2rem, 5.5vw, 4.25rem)" }}
            >
              Trabajemos juntas
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm font-light text-[#F3DCE8]/75 sm:text-base">
              Escríbeme directamente y conversemos sobre tu proyecto de branding,
              packaging o diseño web.
            </p>
            <div className="mt-7 flex flex-col items-center gap-3">
              <ContactButton label="Contáctame" />
              <span className="text-xs tracking-wider text-[#F3DCE8]/55">
                {CONTACT_EMAIL}
              </span>
            </div>
          </FadeIn>

          <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#F3DCE8]/12 pt-8 text-xs text-[#F3DCE8]/55 sm:flex-row">
            <p>{content.footer.copyright}</p>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <Link
                href="/blog/"
                className="transition-colors hover:text-[#F3DCE8]"
              >
                Blog
              </Link>
              {content.footer.legalLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="transition-colors hover:text-[#F3DCE8]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
}
