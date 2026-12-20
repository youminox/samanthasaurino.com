"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type PanInfo,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { RUNWAY_HERO_LOOKS } from "@/content/bahamonde/looks";
import { getProductBySlug } from "@/content/bahamonde/catalog";
import { formatPen } from "@/content/bahamonde/site";
import type { BahamondeSize } from "@/content/bahamonde/types";
import { useBahamondeStore } from "./BahamondeStoreContext";

const MODEL_COUNT = RUNWAY_HERO_LOOKS.length;
const CYCLE_SECONDS = 18.5; // Full seamless traversal from far horizon to foreground exit
const STEPS_PER_CYCLE = 12; // Natural runway stride cadence across the stage
const INITIAL_HEAD_T = 0.855; // Places look-1 in hero foreground & look-6 entering at far right
const MOBILE_AUTO_MS = 4200;

const EXPO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

interface RunwayPose {
  leftPct: number;
  bottomPct: number;
  scale: number;
  opacity: number;
  blur: number;
  bobY: number;
  tiltDeg: number;
  shadowScale: number;
  shadowOpacity: number;
}

/**
 * Pure perspective runway projection for normalized loop progress t in [0, 1).
 * t = 0: invisible horizon entrance on far right
 * t = 1: invisible foreground exit past left edge (wraps seamlessly back to 0)
 */
function computeRunwayPose(t: number, modelIdx: number): RunwayPose {
  const u = Math.pow(t, 1.32); // Projective depth curve: slower in distance, faster in foreground
  const leftPct = 92 - 98 * u;
  const bottomPct = 31.5 - 29.5 * u;
  const scale = 0.32 + 0.74 * u;

  // Seamless fade-in at far right & fade-out before left wrap (zero jump/pop)
  const fadeIn = smoothstep(0.0, 0.11, t);
  const fadeOut = 1 - smoothstep(0.88, 0.99, t);
  const opacity = fadeIn * fadeOut;

  // Atmospheric depth-of-field softening in the distance
  const blur = (1 - smoothstep(0.0, 0.28, t)) * 1.5;

  // Biomechanical footstep bounce + subtle runway hip sway
  const stepAngle = t * STEPS_PER_CYCLE * Math.PI * 2 + modelIdx * 1.05;
  const strideLift = Math.abs(Math.sin(stepAngle * 0.5));
  const bobY = -strideLift * (5.2 * scale);
  const tiltDeg = Math.sin(stepAngle * 0.5) * 0.72 - 0.32;
  const shadowScale = 1 - strideLift * 0.14;
  const shadowOpacity = (0.16 + 0.24 * u) * opacity;

  return {
    leftPct,
    bottomPct,
    scale,
    opacity,
    blur,
    bobY,
    tiltDeg,
    shadowScale,
    shadowOpacity,
  };
}

function getModelProgress(phase: number, idx: number): number {
  const raw = INITIAL_HEAD_T - idx / MODEL_COUNT + phase;
  return ((raw % 1) + 1) % 1;
}

export function RunwayHero() {
  const { addToCart, toggleWishlist, isWishlisted, openWaitlist } = useBahamondeStore();

  // Desktop focus state: hoveredIndex (from pointer) or lockedIndex (pinned by click/arrows)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [lockedIndex, setLockedIndex] = useState<number | null>(null);
  const [isPausedManually, setIsPausedManually] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Mobile continuous glide state
  const [mobileIndex, setMobileIndex] = useState(0);
  const [mobileAutoPlay, setMobileAutoPlay] = useState(true);
  const [mobileDirection, setMobileDirection] = useState(1);

  const [selectedSize, setSelectedSize] = useState<BahamondeSize>("S");

  const activeIndex = lockedIndex ?? hoveredIndex;

  // Refs for GPU-accelerated 60/120fps runway loop (0 React re-renders per frame)
  const stageRef = useRef<HTMLDivElement | null>(null);
  const modelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shadowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageSizeRef = useRef({ width: 1280, height: 620 });

  const phaseRef = useRef(0);
  const speedRef = useRef(1);
  const focusWeightsRef = useRef<number[]>(RUNWAY_HERO_LOOKS.map(() => 0));
  const anyFocusWeightRef = useRef(0);

  const activeIndexRef = useRef<number | null>(null);
  const isStageHoveredRef = useRef(false);
  const isPausedManuallyRef = useRef(false);
  const prefersReducedMotionRef = useRef(false);
  const lastPointerMoveTimeRef = useRef(0);
  const hoverIntentTimerRef = useRef<number | null>(null);
  const leaveStageTimerRef = useRef<number | null>(null);

  // Keep refs synced with state
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    isPausedManuallyRef.current = isPausedManually;
  }, [isPausedManually]);

  useEffect(() => {
    prefersReducedMotionRef.current = prefersReducedMotion;
  }, [prefersReducedMotion]);

  // Detect OS reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setPrefersReducedMotion(mq.matches);
      if (mq.matches) setMobileAutoPlay(false);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Subtle studio parallax reacting to pointer movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 55, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 55, damping: 24 });
  const stageShiftX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const stageShiftY = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const clearHoverTimers = useCallback(() => {
    if (hoverIntentTimerRef.current !== null) {
      window.clearTimeout(hoverIntentTimerRef.current);
      hoverIntentTimerRef.current = null;
    }
    if (leaveStageTimerRef.current !== null) {
      window.clearTimeout(leaveStageTimerRef.current);
      leaveStageTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearHoverTimers, [clearHoverTimers]);

  const resumeRunway = useCallback(() => {
    clearHoverTimers();
    setLockedIndex(null);
    setHoveredIndex(null);
  }, [clearHoverTimers]);

  // Apply GPU transform to all 6 models for the current frame
  const applyFrameToDom = useCallback(() => {
    const { width: stageW, height: stageH } = stageSizeRef.current;
    if (stageW <= 0 || stageH <= 0) return;

    const currentActive = activeIndexRef.current;
    const anyFocus = anyFocusWeightRef.current;
    const speedFactor = clamp01(speedRef.current * 1.25);

    for (let i = 0; i < MODEL_COUNT; i++) {
      const el = modelRefs.current[i];
      if (!el) continue;

      const t = getModelProgress(phaseRef.current, i);
      const pose = computeRunwayPose(t, i);
      const w = focusWeightsRef.current[i];
      const otherDim = Math.max(0, anyFocus - w);

      // Motion smoothly settles to 0 (completely static) when slowed or focused
      const motionFactor = (1 - w) * (1 - otherDim) * speedFactor;

      const leftPct = lerp(pose.leftPct, 50, w);
      const bottomPct = lerp(pose.bottomPct, 2.5, w);
      const scale = lerp(pose.scale * (1 - 0.06 * otherDim), 1.035, w);
      const opacity = lerp(pose.opacity * (1 - otherDim), 1, w);
      const blur = lerp(pose.blur + 5.5 * otherDim, 0, w);
      const bobY = pose.bobY * motionFactor;
      const tiltDeg = pose.tiltDeg * motionFactor;

      const xPx = (leftPct / 100) * stageW;
      const yPx = -((bottomPct / 100) * stageH) + bobY;

      el.style.transform = `translate3d(${xPx.toFixed(2)}px, ${yPx.toFixed(2)}px, 0) translateX(-50%) scale(${scale.toFixed(4)}) rotate(${tiltDeg.toFixed(3)}deg)`;
      el.style.opacity = opacity.toFixed(3);
      el.style.filter = blur > 0.08 ? `blur(${blur.toFixed(2)}px)` : "none";
      el.style.zIndex = w > 0.12 ? "65" : String(Math.round(10 + t * 50));

      const interactive =
        (currentActive === null || currentActive === i) && opacity > 0.14;
      el.style.pointerEvents = interactive ? "auto" : "none";

      const shadowEl = shadowRefs.current[i];
      if (shadowEl) {
        const sScale = lerp(pose.shadowScale, 1.04, w);
        const sOp = lerp(pose.shadowOpacity * (1 - otherDim), 0.52, w);
        shadowEl.style.transform = `translateX(-50%) scaleX(${sScale.toFixed(3)})`;
        shadowEl.style.opacity = sOp.toFixed(3);
      }
    }
  }, []);

  // Measure desktop stage dimensions synchronously before first paint + on resize
  useLayoutEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const measure = () => {
      const rect = stageEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        stageSizeRef.current = { width: rect.width, height: rect.height };
        applyFrameToDom();
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stageEl);
    return () => ro.disconnect();
  }, [applyFrameToDom]);

  // Continuous 60/120fps requestAnimationFrame runway loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const currentActive = activeIndexRef.current;

      // Determine target runway speed with smooth inertial braking
      let targetSpeed = 1.0;
      if (
        prefersReducedMotionRef.current ||
        isPausedManuallyRef.current ||
        currentActive !== null
      ) {
        targetSpeed = 0;
      } else if (isStageHoveredRef.current) {
        // Gentle magnetic slowdown when cursor enters the runway so hovering a moving girl feels effortless
        targetSpeed = 0.34;
      }

      const speedLerp = 1 - Math.exp(-dt * 7.5);
      speedRef.current += (targetSpeed - speedRef.current) * speedLerp;

      if (speedRef.current > 0.0005) {
        phaseRef.current =
          (phaseRef.current + (dt / CYCLE_SECONDS) * speedRef.current) % 1;
      }

      // Smoothly interpolate focus weights for center glide & surrounding fade
      const focusLerp = 1 - Math.exp(-dt * 7.8);
      const anyTarget = currentActive !== null ? 1 : 0;
      anyFocusWeightRef.current +=
        (anyTarget - anyFocusWeightRef.current) * focusLerp;

      for (let i = 0; i < MODEL_COUNT; i++) {
        const target = currentActive === i ? 1 : 0;
        focusWeightsRef.current[i] +=
          (target - focusWeightsRef.current[i]) * focusLerp;
      }

      applyFrameToDom();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [applyFrameToDom]);

  // Keyboard shortcuts (Escape to resume, Left/Right arrows to switch focused look)
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        resumeRunway();
      } else if (e.key === "ArrowRight") {
        setLockedIndex((prev) => ((prev ?? activeIndex) + 1) % MODEL_COUNT);
      } else if (e.key === "ArrowLeft") {
        setLockedIndex(
          (prev) => ((prev ?? activeIndex) - 1 + MODEL_COUNT) % MODEL_COUNT
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, resumeRunway]);

  // Mobile continuous auto-glide timer
  useEffect(() => {
    if (!mobileAutoPlay || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setMobileDirection(1);
      setMobileIndex((prev) => (prev + 1) % MODEL_COUNT);
    }, MOBILE_AUTO_MS);
    return () => window.clearInterval(id);
  }, [mobileAutoPlay, prefersReducedMotion]);

  const activeLook =
    activeIndex !== null ? RUNWAY_HERO_LOOKS[activeIndex] : null;
  const activeProduct = activeLook
    ? getProductBySlug(activeLook.primaryProductSlug)
    : null;

  const mobileLook = RUNWAY_HERO_LOOKS[mobileIndex];
  const mobileProduct = getProductBySlug(mobileLook.primaryProductSlug);
  const mobilePrevLook =
    RUNWAY_HERO_LOOKS[(mobileIndex - 1 + MODEL_COUNT) % MODEL_COUNT];
  const mobileNextLook = RUNWAY_HERO_LOOKS[(mobileIndex + 1) % MODEL_COUNT];

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    lastPointerMoveTimeRef.current = Date.now();
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageMouseEnter = () => {
    isStageHoveredRef.current = true;
    if (leaveStageTimerRef.current !== null) {
      window.clearTimeout(leaveStageTimerRef.current);
      leaveStageTimerRef.current = null;
    }
  };

  const handleStageMouseLeave = () => {
    isStageHoveredRef.current = false;
    if (hoverIntentTimerRef.current !== null) {
      window.clearTimeout(hoverIntentTimerRef.current);
      hoverIntentTimerRef.current = null;
    }
    // If only hovered (not click-locked), gracefully release back to walking runway
    if (lockedIndex === null && hoveredIndex !== null) {
      leaveStageTimerRef.current = window.setTimeout(() => {
        setHoveredIndex(null);
      }, 240);
    }
  };

  const handleModelMouseEnter = (idx: number) => {
    // Only trigger hover-focus when pointer was actively moved (prevents stationary cursor hijack)
    if (Date.now() - lastPointerMoveTimeRef.current > 520) return;
    if (activeIndexRef.current !== null) return;

    if (hoverIntentTimerRef.current !== null) {
      window.clearTimeout(hoverIntentTimerRef.current);
    }
    hoverIntentTimerRef.current = window.setTimeout(() => {
      setHoveredIndex(idx);
    }, 85);
  };

  const handleModelMouseLeave = () => {
    // Cancel pending hover intent if cursor only grazed a walking model
    if (hoverIntentTimerRef.current !== null) {
      window.clearTimeout(hoverIntentTimerRef.current);
      hoverIntentTimerRef.current = null;
    }
  };

  const handleModelClick = (idx: number) => {
    clearHoverTimers();
    if (lockedIndex === idx) {
      resumeRunway();
    } else {
      setLockedIndex(idx);
      setHoveredIndex(idx);
    }
  };

  const stepActive = (dir: number) => {
    if (activeIndex === null) return;
    const next = (activeIndex + dir + MODEL_COUNT) % MODEL_COUNT;
    setLockedIndex(next);
    setHoveredIndex(next);
  };

  const stepMobile = (dir: number, pauseAuto = true) => {
    if (pauseAuto) setMobileAutoPlay(false);
    setMobileDirection(dir);
    setMobileIndex((prev) => (prev + dir + MODEL_COUNT) % MODEL_COUNT);
  };

  const handleMobileDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -42 || info.velocity.x < -300) {
      stepMobile(1, true);
    } else if (info.offset.x > 42 || info.velocity.x > 300) {
      stepMobile(-1, true);
    }
  };

  const handlePrimaryAction = (
    look: (typeof RUNWAY_HERO_LOOKS)[number],
    product: ReturnType<typeof getProductBySlug>
  ) => {
    if (!product) return;
    if (!product.inStock) {
      openWaitlist(product.slug);
      return;
    }
    const colorObj =
      product.colors.find((c) => c.name === look.defaultColor) ??
      product.colors[0];
    addToCart({
      slug: product.slug,
      name: product.name,
      price: product.price,
      color: colorObj.name,
      size: selectedSize,
      image: colorObj.image,
    });
  };

  return (
    <section
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleStageMouseLeave}
      className="relative w-full min-h-[100svh] bg-[#DFC9CA] overflow-hidden select-none pt-24 pb-12 lg:pb-7 flex flex-col justify-between"
      aria-label="Pasarela interactiva BAHAMONDE"
    >
      {/* Ambient studio radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 55% at 50% 34%, rgba(255,248,246,0.42) 0%, rgba(223,201,202,0) 70%), linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(223,201,202,0) 35%, rgba(90,14,14,0.06) 100%)",
        }}
      />

      {/* Top subtle editorial instruction / Back & Play-Pause control */}
      <div className="relative z-30 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-4 flex items-center justify-between">
        <AnimatePresence mode="wait">
          {activeIndex === null ? (
            <motion.div
              key="idle-cue"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="hidden lg:flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#5A0E0E] font-medium"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#5A0E0E] animate-pulse" />
              <span>Atelier Perú · Acerca el cursor a una modelo para explorar el look</span>
              <button
                type="button"
                onClick={() => setIsPausedManually((p) => !p)}
                aria-label={isPausedManually ? "Reanudar pasarela" : "Pausar pasarela"}
                className="ml-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/55 hover:bg-white/85 border border-black/[0.08] text-[9.5px] tracking-[0.14em] text-[#141414]/80 transition-colors cursor-pointer"
              >
                {isPausedManually ? (
                  <>
                    <Play className="w-2.5 h-2.5 fill-current" />
                    Reanudar
                  </>
                ) : (
                  <>
                    <Pause className="w-2.5 h-2.5 fill-current" />
                    Pausar
                  </>
                )}
              </button>
            </motion.div>
          ) : (
            <motion.button
              key="back-btn"
              type="button"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              onClick={resumeRunway}
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white backdrop-blur-md text-[10px] uppercase tracking-[0.18em] font-medium text-[#141414] shadow-sm transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Volver a la pasarela
            </motion.button>
          )}
        </AnimatePresence>

        <div className="hidden lg:flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-[#141414]/65">
          <span>Colección 2026</span>
          <span>·</span>
          <Link
            href="/bahamonde/catalogo/"
            className="underline underline-offset-4 hover:text-[#5A0E0E] transition-colors"
          >
            Ver los 23 diseños
          </Link>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* DESKTOP CONTINUOUS RUNWAY STAGE (Seamless Loop + Hover-to-Focus)      */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      <motion.div
        ref={stageRef}
        onMouseEnter={handleStageMouseEnter}
        style={{ x: stageShiftX, y: stageShiftY }}
        className="hidden lg:block relative flex-1 w-full max-w-[1440px] mx-auto min-h-[590px]"
      >
        {/* Background click catcher to exit focused state cleanly */}
        {activeIndex !== null && (
          <button
            type="button"
            aria-label="Volver a la pasarela"
            onClick={resumeRunway}
            className="absolute inset-0 z-10 cursor-zoom-out"
          />
        )}

        {RUNWAY_HERO_LOOKS.map((look, i) => {
          const isFocused = activeIndex === i;

          return (
            <button
              key={look.id}
              ref={(el) => {
                modelRefs.current[i] = el;
              }}
              type="button"
              onClick={() => handleModelClick(i)}
              onMouseEnter={() => handleModelMouseEnter(i)}
              onMouseLeave={handleModelMouseLeave}
              aria-label={`Ver ${look.title} — ${formatPen(look.price)}`}
              style={{
                left: 0,
                bottom: 0,
                transformOrigin: "50% 100%",
                willChange: "transform, opacity",
              }}
              className="absolute h-[78vh] max-h-[690px] w-auto flex flex-col items-center justify-end cursor-pointer group focus:outline-none"
            >
              {/* Soft dynamic contact ground shadow */}
              <div
                ref={(el) => {
                  shadowRefs.current[i] = el;
                }}
                className="pointer-events-none absolute -bottom-1.5 left-1/2 w-[56%] h-4 rounded-full blur-md"
                style={{
                  background: "rgba(58, 18, 22, 0.28)",
                  transform: "translateX(-50%)",
                }}
              />

              {/* Full-body optimized WebP silhouette */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={look.image}
                alt={`${look.title} — BAHAMONDE`}
                draggable={false}
                loading="eager"
                decoding="async"
                className={`h-full w-auto max-w-none object-contain object-bottom transition-[filter] duration-300 ${
                  isFocused
                    ? "drop-shadow-[0_20px_32px_rgba(32,12,14,0.16)]"
                    : "drop-shadow-[0_14px_24px_rgba(32,12,14,0.10)]"
                }`}
              />
            </button>
          );
        })}

        {/* Idle Right-Top Editorial Title (Visible while models are walking) */}
        <AnimatePresence>
          {activeIndex === null && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45 }}
              className="pointer-events-none absolute top-6 right-12 max-w-sm text-right z-20"
            >
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#5A0E0E] font-semibold mb-2">
                Sensualidad · Minimalismo · Elegancia
              </p>
              <h1 className="font-bh-serif text-5xl xl:text-[56px] leading-[0.98] text-[#141414] font-normal">
                Siluetas que abrazan tu piel<span className="text-[#5A0E0E]">.</span>
              </h1>
              <p className="text-xs text-[#141414]/70 mt-3 leading-relaxed">
                Acerca el cursor sobre cualquier modelo en movimiento para detenerla, descubrir el precio y elegir tu talla.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FOCUSED PRODUCT OVERLAYS (Flanking Left + Right exactly like Noct) */}
        <AnimatePresence mode="wait">
          {activeLook && activeProduct && (
            <motion.div
              key={activeLook.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute inset-0 z-50"
            >
              {/* Mid-Right Editorial Spec Block */}
              <motion.div
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.42, delay: 0.08, ease: EXPO_EASE }}
                onMouseEnter={handleStageMouseEnter}
                className="pointer-events-auto absolute right-10 xl:right-16 top-[28%] max-w-[295px] space-y-3.5"
              >
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#5A0E0E]/12 text-[#5A0E0E] text-[9.5px] uppercase tracking-[0.16em] font-semibold">
                  <Sparkles className="w-3 h-3" />
                  {activeLook.badge}
                </span>

                <h2 className="font-bh-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#141414]">
                  {activeLook.title}
                </h2>

                <p className="text-[10.5px] leading-[1.7] uppercase tracking-[0.11em] text-[#141414]/75">
                  {activeLook.editorialCopy}
                </p>

                <div className="pt-1 flex items-center gap-5">
                  <Link
                    href={`/bahamonde/producto/${activeLook.primaryProductSlug}/`}
                    className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#141414] underline underline-offset-4 hover:text-[#5A0E0E] transition-colors"
                  >
                    Ver detalles
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Prev/Next look switcher */}
                <div className="pt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepActive(-1)}
                    aria-label="Look anterior"
                    className="w-9 h-9 rounded-full bg-white/80 hover:bg-white border border-black/10 flex items-center justify-center text-[#141414] cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepActive(1)}
                    aria-label="Siguiente look"
                    className="w-9 h-9 rounded-full bg-white/80 hover:bg-white border border-black/10 flex items-center justify-center text-[#141414] cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#141414]/60 ml-1 tabular-nums">
                    0{(activeIndex ?? 0) + 1} / 0{MODEL_COUNT}
                  </span>
                </div>
              </motion.div>

              {/* Bottom-Left Purchase Cluster (exact Noct layout) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.42, delay: 0.08, ease: EXPO_EASE }}
                onMouseEnter={handleStageMouseEnter}
                className="pointer-events-auto absolute left-10 xl:left-16 bottom-12 space-y-4"
              >
                <button
                  type="button"
                  onClick={() => toggleWishlist(activeProduct.slug)}
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] font-medium text-[#141414]/80 underline underline-offset-4 hover:text-[#5A0E0E] cursor-pointer"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      isWishlisted(activeProduct.slug)
                        ? "fill-[#5A0E0E] text-[#5A0E0E]"
                        : ""
                    }`}
                  />
                  {isWishlisted(activeProduct.slug)
                    ? "Guardado en favoritos"
                    : "Guardar en mi lista"}
                </button>

                {/* Size Row */}
                <div className="flex items-center gap-4">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#141414]/55">
                    Talla
                  </span>
                  <div className="flex items-center gap-3.5">
                    {(["S", "M", "L"] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => {
                          setSelectedSize(sz);
                          if (activeIndex !== null) setLockedIndex(activeIndex);
                        }}
                        className={`text-xs tracking-[0.1em] pb-0.5 transition-all cursor-pointer ${
                          selectedSize === sz
                            ? "font-bold text-[#141414] border-b-2 border-[#5A0E0E]"
                            : "text-[#141414]/50 hover:text-[#141414]"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Large Editorial Serif Price */}
                <div className="font-bh-serif text-5xl text-[#141414] leading-none tabular-nums">
                  {formatPen(activeProduct.price)}
                </div>

                {/* Primary Pill CTA */}
                <button
                  type="button"
                  onClick={() => handlePrimaryAction(activeLook, activeProduct)}
                  className="px-7 py-3.5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-[#F8F7F3] text-[10.5px] font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors shadow-[0_12px_28px_rgba(20,20,20,0.2)] cursor-pointer"
                >
                  {activeProduct.inStock ? (
                    <>Añadir a la bolsa</>
                  ) : (
                    <>
                      <Bell className="w-3.5 h-3.5" />
                      Lista VIP de Restock
                    </>
                  )}
                </button>
              </motion.div>

              {/* Subtle Bottom Quick-Look Switcher Strip while focused */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.35, delay: 0.12 }}
                onMouseEnter={handleStageMouseEnter}
                className="pointer-events-auto absolute bottom-3 right-10 xl:right-16 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-black/[0.08] shadow-sm"
              >
                {RUNWAY_HERO_LOOKS.map((l, idx) => (
                  <button
                    key={l.id}
                    type="button"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onClick={() => {
                      setLockedIndex(idx);
                      setHoveredIndex(idx);
                    }}
                    aria-label={`Ver look 0${idx + 1}: ${l.title}`}
                    className={`h-6 px-2 rounded-full text-[9.5px] font-semibold tracking-[0.12em] tabular-nums transition-all cursor-pointer ${
                      activeIndex === idx
                        ? "bg-[#141414] text-[#F8F7F3]"
                        : "text-[#141414]/60 hover:text-[#5A0E0E] hover:bg-black/[0.04]"
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ────────────────────────────────────────────────────────────────────── */}
      {/* MOBILE CONTINUOUS DEPTH RUNWAY STAGE (Auto-Glide + Swipe + Tap)        */}
      {/* ────────────────────────────────────────────────────────────────────── */}
      <div className="lg:hidden relative z-20 flex-1 flex flex-col justify-between px-4 pt-3">
        <div className="text-center mb-1">
          <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#5A0E0E] font-semibold">
            <span
              className={`w-1.5 h-1.5 rounded-full bg-[#5A0E0E] ${
                mobileAutoPlay ? "animate-pulse" : "opacity-40"
              }`}
            />
            <span>Atelier Perú · Pasarela Viva</span>
          </div>
          <h1 className="font-bh-serif text-3xl text-[#141414] mt-1">
            Sensualidad minimalista<span className="text-[#5A0E0E]">.</span>
          </h1>
        </div>

        {/* Depth runway preview with approaching right silhouette & exiting left silhouette */}
        <div className="relative h-[47vh] min-h-[320px] flex items-end justify-center my-1 overflow-visible">
          {/* Exiting previous look (soft left depth echo) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[6%] left-[4%] h-[68%] opacity-25 blur-[1.5px] transition-all duration-700"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={mobilePrevLook.image}
              alt=""
              className="h-full w-auto object-contain object-bottom"
            />
          </div>

          {/* Approaching next look (smaller right horizon depth echo) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[12%] right-[6%] h-[58%] opacity-35 blur-[1px] transition-all duration-700"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={mobileNextLook.image}
              alt=""
              className="h-full w-auto object-contain object-bottom"
            />
          </div>

          {/* Foreground Swipeable Active Model */}
          <AnimatePresence mode="popLayout" custom={mobileDirection}>
            <motion.div
              key={mobileLook.id}
              custom={mobileDirection}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleMobileDragEnd}
              onClick={() => setMobileAutoPlay((prev) => !prev)}
              initial={{
                opacity: 0,
                x: mobileDirection > 0 ? 70 : -70,
                scale: mobileDirection > 0 ? 0.78 : 1.06,
              }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{
                opacity: 0,
                x: mobileDirection > 0 ? -80 : 80,
                scale: mobileDirection > 0 ? 1.08 : 0.76,
              }}
              transition={{ duration: 0.62, ease: EXPO_EASE }}
              className="relative z-10 h-full flex items-end justify-center cursor-grab active:cursor-grabbing touch-pan-y"
            >
              {/* Contact shadow */}
              <div
                className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 w-[54%] h-3.5 rounded-full blur-md"
                style={{ background: "rgba(58, 18, 22, 0.28)" }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mobileLook.image}
                alt={`${mobileLook.title} — BAHAMONDE`}
                draggable={false}
                className="h-full w-auto object-contain object-bottom drop-shadow-[0_14px_22px_rgba(20,20,20,0.14)]"
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            aria-label="Look anterior"
            onClick={() => stepMobile(-1, true)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md border border-black/10 flex items-center justify-center text-[#141414]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Siguiente look"
            onClick={() => stepMobile(1, true)}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md border border-black/10 flex items-center justify-center text-[#141414]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Interactive Purchase Card */}
        <div className="rounded-3xl bg-white/88 backdrop-blur-xl border border-black/[0.08] p-4 shadow-lg space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[9.5px] uppercase tracking-[0.16em] text-[#5A0E0E] font-semibold">
                {mobileLook.subtitle}
              </p>
              <h2 className="font-bh-sans text-xs font-bold uppercase tracking-[0.12em] text-[#141414] mt-0.5">
                {mobileLook.title}
              </h2>
            </div>
            <span className="font-bh-serif text-2xl text-[#141414] tabular-nums shrink-0">
              {formatPen(mobileLook.price)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-[#F8F7F3] rounded-full p-1">
              {(["S", "M", "L"] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => {
                    setSelectedSize(sz);
                    setMobileAutoPlay(false);
                  }}
                  className={`w-8 h-7 rounded-full text-[11px] font-semibold transition-colors ${
                    selectedSize === sz
                      ? "bg-[#141414] text-white"
                      : "text-[#5C5350]"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileAutoPlay(false);
                handlePrimaryAction(mobileLook, mobileProduct);
              }}
              className="flex-1 py-2.5 px-4 rounded-full bg-[#141414] text-white text-[10px] font-semibold uppercase tracking-[0.14em]"
            >
              {mobileProduct?.inStock ? "Añadir a la bolsa" : "Lista VIP"}
            </button>
            <Link
              href={`/bahamonde/producto/${mobileLook.primaryProductSlug}/`}
              className="px-3.5 py-2.5 rounded-full border border-black/15 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#141414]"
            >
              Ver
            </Link>
          </div>

          {/* Mobile Look Dots + Play/Pause control */}
          <div className="flex items-center justify-between pt-0.5">
            <button
              type="button"
              onClick={() => setMobileAutoPlay((p) => !p)}
              aria-label={mobileAutoPlay ? "Pausar desfile" : "Reanudar desfile"}
              className="inline-flex items-center gap-1 text-[9.5px] uppercase tracking-[0.14em] text-[#5C5350]"
            >
              {mobileAutoPlay ? (
                <>
                  <Pause className="w-3 h-3 fill-current" />
                  Desfile
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 fill-current" />
                  Pausado
                </>
              )}
            </button>

            <div className="flex items-center gap-1.5">
              {RUNWAY_HERO_LOOKS.map((l, idx) => (
                <button
                  key={l.id}
                  type="button"
                  aria-label={`Ir al look ${idx + 1}`}
                  onClick={() => {
                    setMobileAutoPlay(false);
                    setMobileDirection(idx >= mobileIndex ? 1 : -1);
                    setMobileIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === mobileIndex ? "w-6 bg-[#5A0E0E]" : "w-1.5 bg-black/20"
                  }`}
                />
              ))}
            </div>

            <span className="text-[9.5px] uppercase tracking-[0.14em] text-[#5C5350] tabular-nums">
              0{mobileIndex + 1} / 0{MODEL_COUNT}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom-Center Signature Wordmark (exact Noct anchor) */}
      <div className="relative z-30 text-center pt-2">
        <span className="font-bh-serif text-3xl sm:text-4xl tracking-[-0.02em] text-[#141414]">
          bahamonde<span className="text-[#5A0E0E]">.</span>
        </span>
      </div>
    </section>
  );
}
