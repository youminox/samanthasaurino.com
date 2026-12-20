"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bell,
  Gift,
  MessageCircle,
  MessageSquareHeart,
  RotateCcw,
  Send,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import {
  BAHAMONDE_PRODUCTS,
  getProductBySlug,
} from "@/content/bahamonde/catalog";
import {
  BAHAMONDE_SITE,
  buildWhatsAppUrl,
  formatPen,
} from "@/content/bahamonde/site";
import { useBahamondeStore } from "./BahamondeStoreContext";

const SUPABASE_CHAT_URL =
  process.env.NEXT_PUBLIC_BAHAMONDE_CHAT_URL ||
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/bahamonde-chat";

// Public publishable key only (safe for browser; OpenAI secret stays inside Supabase Edge Function)
const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_Kj3vuI3fOs1xTVuT6d_Uxg_gEcH7AAX";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendedSlugs?: string[];
  quickReplies?: string[];
  source?: "gpt-4o-mini" | "local";
}

const DEFAULT_QUICK_REPLIES = [
  "✨ Arma mi outfit (Noche / Playa)",
  "📏 ¿Cuál es mi talla?",
  "🔥 Tendencias & En Stock hoy",
  "🚚 Tiempos de envío Perú",
  "🎁 ¿Cómo gano el Gift Sorpresa?",
];

/** Renders bold **text** and simple line breaks cleanly without unsafe HTML */
function renderFormattedText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const isBullet = line.trim().startsWith("•") || line.trim().startsWith("- ");
    return (
      <p
        key={lineIdx}
        className={`${lineIdx > 0 ? "mt-1.5" : ""} ${
          isBullet ? "pl-2.5" : ""
        } leading-relaxed`}
      >
        {parts.map((part, pIdx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={pIdx} className="font-semibold text-[#141414]">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <React.Fragment key={pIdx}>{part}</React.Fragment>;
        })}
      </p>
    );
  });
}

/** Smart local fashion stylist fallback so demo never fails even before Edge Function deploy */
function buildSmartLocalReply(
  userText: string,
  currentProductSlug?: string,
  cartSubtotal = 0
): {
  reply: string;
  recommendedSlugs: string[];
  quickReplies: string[];
} {
  const q = userText.toLowerCase();

  // Shipping & delivery timeframes
  if (
    q.includes("envio") ||
    q.includes("envío") ||
    q.includes("demora") ||
    q.includes("lima") ||
    q.includes("provincia") ||
    q.includes("olva") ||
    q.includes("shalom") ||
    q.includes("recojo")
  ) {
    return {
      reply:
        "¡Enviamos a todo el Perú desde nuestro Atelier! 🚚\n• **Envío GRATIS + Gift Sorpresa** en pedidos desde **S/ 299**.\n• **Lima Express (hasta 3 h)** Lun–Vie 8 a.m.–5 p.m.\n• **Lima Same Day:** compras antes de las 12:00 p.m.\n• **Lima Next Day:** compras hasta las 7:00 p.m. (**S/ 10** debajo de S/ 299).\n• **Provincias (Olva / Shalom):** 2 a 5 días hábiles (**S/ 19** debajo de S/ 299) con código oficial de rastreo.",
      recommendedSlugs: ["vestido-asimetrico"],
      quickReplies: [
        "Ver Política de Envíos",
        "¿Cómo gano el Gift Sorpresa?",
        "Ver prendas En Stock",
      ],
    };
  }

  // Size / measurements guidance
  if (
    q.includes("talla") ||
    q.includes("medida") ||
    q.includes("busto") ||
    q.includes("cintura") ||
    q.includes("cadera") ||
    q.includes("mido")
  ) {
    const nums = q.match(/\d{2,3}/g)?.map(Number) ?? [];
    let personalized = "";
    const bustOrHip = nums.find((n) => n >= 84 && n <= 115);
    if (bustOrHip) {
      if (bustOrHip <= 92) {
        personalized = "Por las medidas que me das, tu calce ideal es **Talla S**. ";
      } else if (bustOrHip <= 99) {
        personalized = "Por tus medidas, te recomiendo **Talla M** para un calce cómodo y estilizado. ";
      } else {
        personalized = "Por tus medidas, tu talla ideal es **Talla L**. ";
      }
    }
    return {
      reply:
        `${personalized}Nuestra guía oficial en cm (modelo **1.68 m usa talla S**):\n• **Talla S:** Busto 86–91 | Cintura 67–72 | Cadera 94–99\n• **Talla M:** Busto 93–98 | Cintura 74–79 | Cadera 100–105\n• **Talla L:** Busto 100–105 | Cintura 81–86 | Cadera 106–111\nNuestros tops **second-skin** estiran en 4 direcciones y llevan doble forro (no necesitas sostén).`,
      recommendedSlugs: currentProductSlug
        ? [currentProductSlug]
        : ["top-90s", "falda-casual"],
      quickReplies: [
        "Arma un look de noche",
        "Prendas que no transparentan",
        "Tiempos de envío Perú",
      ],
    };
  }

  // Gift / S/ 299 threshold
  if (q.includes("gift") || q.includes("gratis") || q.includes("299") || q.includes("regalo")) {
    const missing = Math.max(0, 299 - cartSubtotal);
    return {
      reply:
        missing === 0 && cartSubtotal > 0
          ? "¡Ya superaste los **S/ 299**! Tu bolsa ya incluye **Envío Gratis a todo el Perú + Gift Sorpresa** de nuestro atelier. ✨"
          : `Cada pedido desde **S/ 299** desbloquea automáticamente **Envío Gratis + Gift Sorpresa**.\n• Opción directa: el **Vestido asimétrico (S/ 300)** lo activa solo.\n• O combina **Top 90s (S/ 165) + Falda casual (S/ 218)** = S/ 383 para un total look listo hoy.`,
      recommendedSlugs: ["vestido-asimetrico", "top-90s", "falda-casual"],
      quickReplies: [
        "Ver looks de noche",
        "¿Aceptan Yape y Plin?",
        "Tiempos de envío Perú",
      ],
    };
  }

  // Beach / resort / bikini / summer
  if (
    q.includes("playa") ||
    q.includes("bikini") ||
    q.includes("verano") ||
    q.includes("resort") ||
    q.includes("piscina") ||
    q.includes("body") ||
    q.includes("cover") ||
    q.includes("azul")
  ) {
    return {
      reply:
        "Para playa o beach club en **Punta Hermosa o Asia**, la tendencia **Total Look Azul Cielo** está arrasando 🌊:\n• **Body contour (S/ 209):** 2 en 1 (enterizo de playa y body nocturno).\n• **Cover (S/ 129):** pareo envolvente en malla ligera de secado rápido.\nJuntos suman **S/ 338** y activan **Envío Gratis + Gift Sorpresa**.",
      recommendedSlugs: ["body-contour", "cover", "bikini-low-line"],
      quickReplies: [
        "¿Cuál es mi talla?",
        "Ver looks de noche",
        "Tiempos de envío Perú",
      ],
    };
  }

  // Night out / party / dress / black
  if (
    q.includes("noche") ||
    q.includes("fiesta") ||
    q.includes("vestido") ||
    q.includes("salir") ||
    q.includes("cena") ||
    q.includes("outfit") ||
    q.includes("negro")
  ) {
    return {
      reply:
        "Para una noche minimalista y sensual en Lima te recomiendo dos fórmulas ganadoras **En Stock hoy** ✨:\n• **Vestido asimétrico (S/ 300):** cutout en cintura + lazo lateral (incluye Envío Gratis + Gift).\n• **Combo Silueta 90s:** **Top 90s (S/ 165)** doble forro sin sostén + **Falda casual (S/ 218)** con short interno oculto.",
      recommendedSlugs: ["vestido-asimetrico", "top-90s", "falda-casual"],
      quickReplies: [
        "¿Cuál es mi talla?",
        "Ver opciones de playa",
        "Tiempos de envío Perú",
      ],
    };
  }

  // Trends / New Capsule / stock
  if (
    q.includes("tendencia") ||
    q.includes("nuevo") ||
    q.includes("stock") ||
    q.includes("disponible") ||
    q.includes("moda") ||
    q.includes("falda")
  ) {
    return {
      reply:
        "Las **tendencias 2026** más fuertes que ya tenemos **En Stock en el atelier** 🔥:\n• **Silueta Globo:** nuestra **Falda globo (S/ 188)** con volumen arquitectónico y cintura regulable.\n• **Asimetrías escultóricas:** **Top asimétrico (S/ 140)** con lazo removible en el brazo.\n• **Second-Skin 90s:** **Minitop 90s (S/ 150)** con doble capa sin sostén.",
      recommendedSlugs: ["falda-globo", "top-asimetrico", "minitop-90s"],
      quickReplies: [
        "Arma un look de noche",
        "¿Cuál es mi talla?",
        "¿Cómo gano el Gift Sorpresa?",
      ],
    };
  }

  // Payment methods
  if (q.includes("yape") || q.includes("plin") || q.includes("pago") || q.includes("tarjeta")) {
    return {
      reply:
        "Aceptamos **Yape, Plin, Visa, Mastercard y American Express** con confirmación inmediata. También puedes enviarnos tu bolsa directo por WhatsApp (**+51 993 770 088**) si prefieres atención asistida.",
      recommendedSlugs: currentProductSlug ? [currentProductSlug] : ["top-90s", "vestido-asimetrico"],
      quickReplies: [
        "Tiempos de envío Perú",
        "¿Cómo gano el Gift Sorpresa?",
        "Ver tendencias En Stock",
      ],
    };
  }

  // Default helpful response
  return {
    reply:
      "¡Me encantaría ayudarte a elegir tu próximo look BAHAMONDE! ✨ Cuéntame si buscas algo para **noche/fiesta, playa o día a día**, o dime tus medidas para recomendarte tu talla exacta. Mientras tanto, mira nuestros 3 favoritos **En Stock hoy**:",
    recommendedSlugs: currentProductSlug
      ? [currentProductSlug, "top-90s", "falda-casual"].slice(0, 3)
      : ["vestido-asimetrico", "top-90s", "body-contour"],
    quickReplies: [
      "Arma un look de noche",
      "¿Cuál es mi talla?",
      "Tiempos de envío Perú",
    ],
  };
}

export function BahamondeAiChat() {
  const pathname = usePathname();
  const {
    isChatOpen,
    openChat,
    closeChat,
    chatPrefill,
    clearChatPrefill,
    addToCart,
    openCart,
    openWaitlist,
    finalSubtotal,
    totalItems,
    remainingForFreeShipping,
    unlockedFreeShippingAndGift,
  } = useBahamondeStore();

  // Detect if user is currently on a Product Detail Page
  const currentProductSlug = useMemo(() => {
    const match = pathname?.match(/\/bahamonde\/producto\/([^/]+)/);
    return match?.[1];
  }, [pathname]);

  const currentProduct = currentProductSlug
    ? getProductBySlug(currentProductSlug)
    : undefined;

  const welcomeMessage = useMemo<ChatMessage>(
    () => ({
      id: "welcome",
      role: "assistant",
      content: currentProduct
        ? `¡Hola bebé! Veo que estás mirando **${currentProduct.name} (${formatPen(currentProduct.price)})** ✨ ¿Te ayudo con tu talla exacta, con qué combinarlo o los tiempos de envío a tu distrito?`
        : "¡Hola bebé! Soy tu **Stylist Virtual BAHAMONDE** ✨ ¿Te ayudo a armar un outfit, elegir tu talla ideal, ver tendencias o consultar envíos en Perú?",
      quickReplies: currentProduct
        ? [
            `¿Qué talla elijo en ${currentProduct.name}?`,
            `¿Con qué combino ${currentProduct.name}?`,
            "🚚 Tiempos de envío Perú",
            "🎁 ¿Cómo gano el Gift Sorpresa?",
          ]
        : DEFAULT_QUICK_REPLIES,
    }),
    [currentProduct]
  );

  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [showTeaser, setShowTeaser] = useState(false);
  const [teaserDismissed, setTeaserDismissed] = useState(false);
  const sessionIdRef = useRef<string>("");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    sessionIdRef.current = `bh-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }, []);

  // Show proactive teaser pill after 2.6 seconds
  useEffect(() => {
    if (teaserDismissed || isChatOpen) return;
    const t = window.setTimeout(() => setShowTeaser(true), 2600);
    return () => window.clearTimeout(t);
  }, [teaserDismissed, isChatOpen]);

  // Update welcome message if user hasn't started chatting yet and navigates to a PDP
  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === "welcome" ? [welcomeMessage] : prev
    );
  }, [welcomeMessage]);

  // Clear unread badge when opened
  useEffect(() => {
    if (isChatOpen) {
      setHasUnread(false);
      setShowTeaser(false);
    }
  }, [isChatOpen]);

  // Close with Escape
  useEffect(() => {
    if (!isChatOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeChat();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isChatOpen, closeChat]);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading, isChatOpen]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setIsLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== "welcome")
        .slice(-8)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch(SUPABASE_CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_PUBLISHABLE_KEY,
        },
        body: JSON.stringify({
          messages: apiMessages,
          sessionId: sessionIdRef.current,
          context: {
            currentPath: pathname,
            currentProductSlug,
            cartSubtotal: finalSubtotal,
            cartCount: totalItems,
          },
        }),
      });

      if (!res.ok) {
        throw new Error(`Edge Function HTTP ${res.status}`);
      }

      const data = await res.json();
      const validSlugs = Array.isArray(data.recommendedSlugs)
        ? data.recommendedSlugs.filter((slug: string) => Boolean(getProductBySlug(slug)))
        : [];

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content:
            typeof data.reply === "string" && data.reply.trim()
              ? data.reply
              : buildSmartLocalReply(text, currentProductSlug, finalSubtotal).reply,
          recommendedSlugs: validSlugs,
          quickReplies:
            Array.isArray(data.quickReplies) && data.quickReplies.length > 0
              ? data.quickReplies
              : ["¿Cuál es mi talla?", "Tiempos de envío Perú", "Ver En Stock"],
          source: "gpt-4o-mini",
        },
      ]);
    } catch {
      // Seamless local fashion fallback (keeps demo 100% functional even before Edge Function deploy)
      const fallback = buildSmartLocalReply(text, currentProductSlug, finalSubtotal);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: fallback.reply,
          recommendedSlugs: fallback.recommendedSlugs,
          quickReplies: fallback.quickReplies,
          source: "local",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-send prefill prompt when opened from Shipping Policy CTA
  useEffect(() => {
    if (isChatOpen && chatPrefill) {
      const prompt = chatPrefill;
      clearChatPrefill();
      void sendMessage(prompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isChatOpen, chatPrefill]);

  const handleReset = () => {
    setMessages([welcomeMessage]);
    setInput("");
  };

  const lastMessage = messages[messages.length - 1];
  const activeQuickReplies =
    !isLoading && lastMessage?.role === "assistant"
      ? lastMessage.quickReplies ?? []
      : [];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Opened Chat Dialog (inspired by prunex1.com, styled for BAHAMONDE) */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            role="dialog"
            aria-label="Stylist Virtual BAHAMONDE"
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[400px] h-[560px] sm:h-[600px] max-h-[78vh] rounded-3xl bg-white border border-black/12 shadow-[0_24px_65px_rgba(20,20,20,0.28)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div
              className="px-4 py-3.5 text-[#F8F7F3] flex items-center justify-between gap-2 shrink-0"
              style={{
                background: "linear-gradient(135deg, #5A0E0E 0%, #240709 100%)",
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                  <span className="font-bh-serif text-base font-semibold tracking-tight text-[#F8F7F3]">
                    PB
                  </span>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#3C0A0C] animate-pulse" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bh-sans text-[14px] font-bold tracking-wide truncate">
                      Stylist BAHAMONDE
                    </h2>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-300/20 border border-emerald-300/40 text-emerald-200 text-[9px] font-bold uppercase tracking-[0.12em]">
                      En línea
                    </span>
                  </div>
                  <p className="text-[11px] text-[#DFC9CA]/90 truncate">
                    Asesora de Moda IA · Responde al instante
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Nueva conversación"
                    title="Reiniciar chat"
                    className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeChat}
                  aria-label="Cerrar chat"
                  className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Messages Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto bg-[#F8F7F3] px-4 py-4 space-y-3.5 text-[13px]"
            >
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                const recommendedProducts = (msg.recommendedSlugs ?? [])
                  .map((s) => getProductBySlug(s))
                  .filter((p): p is NonNullable<typeof p> => Boolean(p));

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isUser ? "items-end" : "items-start"
                    } gap-2`}
                  >
                    <div
                      className={`max-w-[88%] px-3.5 py-2.5 shadow-sm ${
                        isUser
                          ? "rounded-2xl rounded-tr-sm bg-[#5A0E0E] text-[#F8F7F3]"
                          : "rounded-2xl rounded-tl-sm bg-white border border-black/[0.08] text-[#2A2625]"
                      }`}
                    >
                      {isUser ? msg.content : renderFormattedText(msg.content)}
                    </div>

                    {/* Shoppable Product Cards inside Chat */}
                    {!isUser && recommendedProducts.length > 0 && (
                      <div className="w-[92%] space-y-2">
                        {recommendedProducts.map((prod) => (
                          <div
                            key={`${msg.id}-${prod.slug}`}
                            className="flex items-center gap-3 p-2 rounded-2xl bg-white border border-black/[0.09] shadow-xs hover:border-[#5A0E0E]/40 transition-colors"
                          >
                            <Link
                              href={`/bahamonde/producto/${prod.slug}/`}
                              onClick={closeChat}
                              className="relative w-12 h-14 rounded-xl overflow-hidden bg-[#EFEAE6] shrink-0"
                            >
                              <Image
                                src={prod.colors[0].image}
                                alt={prod.name}
                                fill
                                sizes="48px"
                                className="object-cover object-top"
                              />
                            </Link>

                            <div className="flex-1 min-w-0">
                              <Link
                                href={`/bahamonde/producto/${prod.slug}/`}
                                onClick={closeChat}
                                className="text-xs font-bold text-[#141414] hover:text-[#5A0E0E] truncate block"
                              >
                                {prod.name}
                              </Link>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="text-xs font-semibold text-[#5A0E0E] tabular-nums">
                                  {formatPen(prod.price)}
                                </span>
                                <span className="text-[9.5px] text-[#5C5350]">
                                  · {prod.inStock ? "En stock" : "Restock VIP"}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              {prod.inStock ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    addToCart(
                                      {
                                        slug: prod.slug,
                                        name: prod.name,
                                        price: prod.price,
                                        color: prod.colors[0].name,
                                        size: "S",
                                        image: prod.colors[0].image,
                                      },
                                      false
                                    )
                                  }
                                  className="px-2.5 py-1.5 rounded-full bg-[#141414] hover:bg-[#5A0E0E] text-white text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors"
                                >
                                  + Bolsa
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    closeChat();
                                    openWaitlist(prod.slug);
                                  }}
                                  className="px-2.5 py-1.5 rounded-full bg-[#5A0E0E]/10 hover:bg-[#5A0E0E] text-[#5A0E0E] hover:text-white text-[10px] font-semibold cursor-pointer transition-colors inline-flex items-center gap-1"
                                >
                                  <Bell className="w-3 h-3" />
                                  VIP
                                </button>
                              )}
                              <Link
                                href={`/bahamonde/producto/${prod.slug}/`}
                                onClick={closeChat}
                                aria-label={`Ver ${prod.name}`}
                                className="w-7 h-7 rounded-full border border-black/10 hover:border-[#5A0E0E] flex items-center justify-center text-[#141414]"
                              >
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Typing Indicator (3 bouncing dots) */}
              {isLoading && (
                <div
                  aria-label="Escribiendo"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-tl-sm bg-white border border-black/[0.08] shadow-xs"
                >
                  <span className="w-2 h-2 rounded-full bg-[#5A0E0E] animate-bounce [animation-delay:0ms]" />
                  <span className="w-2 h-2 rounded-full bg-[#5A0E0E]/75 animate-bounce [animation-delay:150ms]" />
                  <span className="w-2 h-2 rounded-full bg-[#5A0E0E]/50 animate-bounce [animation-delay:300ms]" />
                </div>
              )}

              {/* Contextual Quick Reply Chips */}
              {activeQuickReplies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeQuickReplies.map((chip) => {
                    if (chip === "Ver Política de Envíos") {
                      return (
                        <Link
                          key={chip}
                          href="/bahamonde/politica-de-envios/"
                          onClick={closeChat}
                          className="px-3 py-1.5 rounded-full bg-[#5A0E0E] text-white text-[11px] font-semibold hover:bg-[#3F0808] transition-colors inline-flex items-center gap-1"
                        >
                          <Truck className="w-3 h-3" />
                          {chip} ↗
                        </Link>
                      );
                    }
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => void sendMessage(chip)}
                        className="px-3 py-1.5 rounded-full bg-white hover:bg-[#F3E9E8] border border-[#5A0E0E]/25 text-[11px] font-semibold text-[#5A0E0E] transition-colors cursor-pointer"
                      >
                        {chip}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sticky Conversion Strip above Input (inspired by prunex1.com) */}
            <div className="px-3.5 py-2 bg-[#F4EAE8] border-t border-[#5A0E0E]/15 flex items-center justify-between gap-2 text-[11px] shrink-0">
              {totalItems === 0 ? (
                <Link
                  href="/bahamonde/politica-de-envios/"
                  onClick={closeChat}
                  className="w-full flex items-center justify-center gap-1.5 font-semibold text-[#5A0E0E] hover:underline"
                >
                  <Gift className="w-3.5 h-3.5 shrink-0" />
                  <span>Envío Gratis + Gift Sorpresa desde S/ 299 · Ver envíos →</span>
                </Link>
              ) : unlockedFreeShippingAndGift ? (
                <button
                  type="button"
                  onClick={() => {
                    closeChat();
                    openCart();
                  }}
                  className="w-full flex items-center justify-center gap-1.5 font-bold text-[#5A0E0E] cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>
                    ¡Envío Gratis + Gift desbloqueados! Ver Bolsa ({totalItems}) →
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    closeChat();
                    openCart();
                  }}
                  className="w-full flex items-center justify-center gap-1.5 font-semibold text-[#5A0E0E] cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>
                    Te faltan {formatPen(remainingForFreeShipping)} para Gift Sorpresa · Ver Bolsa →
                  </span>
                </button>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input);
              }}
              className="p-3 bg-white border-t border-black/[0.08] flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={400}
                placeholder="Pregúntame por outfits, tallas o envíos..."
                aria-label="Tu mensaje para Stylist BAHAMONDE"
                className="flex-1 px-4 py-2.5 rounded-full bg-[#F8F7F3] border border-black/12 text-xs text-[#141414] placeholder:text-[#5C5350]/70 focus:outline-none focus:border-[#5A0E0E]"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label="Enviar mensaje"
                className="w-10 h-10 rounded-full bg-[#5A0E0E] hover:bg-[#141414] disabled:opacity-40 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {/* Footer Disclaimer + WhatsApp Escalation */}
            <div className="px-3 pb-2.5 bg-white flex items-center justify-between text-[10px] text-[#5C5350]">
              <span>Asistente IA · Catálogo oficial ({BAHAMONDE_PRODUCTS.length} diseños)</span>
              <a
                href={buildWhatsAppUrl("Hola BAHAMONDE! Vengo del chat de la web y quiero hablar con una asesora.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#5A0E0E] hover:underline"
              >
                <MessageCircle className="w-3 h-3" />
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Row: Proactive Teaser Pill + Blinking/Pulsing Eye-Catching FAB */}
      <div className="flex items-center gap-2.5">
        <AnimatePresence>
          {!isChatOpen && showTeaser && !teaserDismissed && (
            <motion.div
              initial={{ opacity: 0, x: 14, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.94 }}
              className="hidden sm:flex items-center gap-2 pl-4 pr-2.5 py-2.5 rounded-full bg-white text-[#141414] border border-[#5A0E0E]/20 shadow-[0_12px_32px_rgba(20,20,20,0.16)]"
            >
              <button
                type="button"
                onClick={() => openChat()}
                className="flex items-center gap-2 text-left cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
                <span className="text-xs font-semibold text-[#141414]">
                  ✨ ¿Buscas tu talla o look ideal?{" "}
                  <span className="text-[#5A0E0E] underline underline-offset-2">
                    Pregúntame
                  </span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTeaserDismissed(true);
                  setShowTeaser(false);
                }}
                aria-label="Cerrar sugerencia"
                className="w-5 h-5 rounded-full hover:bg-black/5 flex items-center justify-center text-[#5C5350] cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Eye-Catching Blinking & Pulsing Chat Button */}
        <div className="relative">
          {!isChatOpen && (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-[#8F1D24]/45 bh-chat-radar-1"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-[#DFC9CA]/60 bh-chat-radar-2"
              />
            </>
          )}

          <button
            type="button"
            onClick={() => (isChatOpen ? closeChat() : openChat())}
            aria-label={isChatOpen ? "Cerrar Stylist IA" : "Abrir Stylist IA BAHAMONDE"}
            className={`relative z-10 h-12 sm:h-14 px-3.5 sm:px-5 rounded-full text-white flex items-center gap-2 sm:gap-2.5 border border-[#DFC9CA]/40 transition-transform duration-200 hover:scale-105 cursor-pointer ${
              isChatOpen ? "bg-[#141414] shadow-xl" : "bh-chat-fab-blink"
            }`}
            style={
              isChatOpen
                ? undefined
                : {
                    background:
                      "linear-gradient(135deg, #5A0E0E 0%, #8F1D24 55%, #4A0B0E 100%)",
                  }
            }
          >
            {isChatOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <>
                <span className="relative flex items-center justify-center">
                  <MessageSquareHeart className="w-5 h-5 text-[#F8F7F3]" />
                  <Sparkles className="w-3 h-3 text-[#FDE68A] absolute -top-1.5 -right-1.5 animate-pulse" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] whitespace-nowrap">
                  Stylist IA
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34D399]" />
              </>
            )}

            {/* Unread notification badge */}
            {!isChatOpen && hasUnread && (
              <span className="absolute -top-1.5 -right-1 w-5 h-5 rounded-full bg-[#FDE68A] text-[#5A0E0E] text-[10px] font-extrabold flex items-center justify-center shadow-md border border-[#5A0E0E]/20 animate-bounce">
                1
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
