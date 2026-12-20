// Supabase Edge Function: bahamonde-chat
// Model: OpenAI gpt-4o-mini (uses existing OPENAI_API_KEY secret in Supabase)
// Deploy path: https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/bahamonde-chat

import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const CATALOG_KNOWLEDGE = `
MARCA: BAHAMONDE (PB©) — Ropa femenina minimalista, sensual y elegante hecha en nuestro atelier en Perú.
MONEDA: Soles Peruanos (S/ PEN).
PROMOCIÓN ESTRELLA: Pedidos iguales o superiores a S/ 299 incluyen ENVÍO GRATIS a todo el Perú + GIFT SORPRESA del atelier.
MEDIOS DE PAGO: Yape, Plin, Visa, Mastercard, American Express y coordinación por WhatsApp (+51 993 770 088).
CORREO: bahamondep1@gmail.com | HORARIO: Lun-Vie 8:00 a.m. - 5:00 p.m.

CATÁLOGO COMPLETO (23 DISEÑOS CANÓNICOS — usa los slugs exactos en recommendedSlugs):
[EN STOCK INMEDIATO - PRIORIZAR EN RECOMENDACIONES]
1. slug: "top-90s" | Top 90s | S/ 165 | Tops | Colores: Negro, Azul Cielo, Blanco | Tallas: S, M, L | Halter espalda descubierta, doble forro 80% nailon 20% elastano (sin sostén, cero transparencias). Best Seller.
2. slug: "minitop-90s" | Minitop 90s | S/ 150 | Tops | Colores: Negro, Azul Cielo, Blanco | Crop halter escote en V seamless, doble capa sin sostén.
3. slug: "top-minimal" | Top minimal | S/ 95 | Tops | Colores: Negro, Blanco, Azul Cielo | Tank cropped cuello redondo, doble capa en busto. Ideal para completar S/ 299.
4. slug: "top-asimetrico" | Top asimétrico | S/ 140 | Tops | Colores: Negro, Blanco, Azul Cielo | Un hombro descubierto con lazo removible en el brazo, doble forro.
5. slug: "vestido-asimetrico" | Vestido asimétrico | S/ 300 | Vestidos | Colores: Negro, Blanco, Azul Cielo | Mini vestido un hombro con cutout en cintura y lazo caído, forro completo. ¡Activa Envío Gratis + Gift Sorpresa solo!
6. slug: "body-contour" | Body contour | S/ 209 | Bodys/Bikinis/Tops | Colores: Negro, Blanco, Azul Cielo | 2 en 1: enterizo de playa y body nocturno de un hombro con lazo, 4-way stretch.
7. slug: "falda-casual" | Falda casual | S/ 218 | Faldas | Colores: Negro, Blanco | Falda-short tiro bajo en popelina con short interno oculto y cierre lateral.
8. slug: "falda-globo" | Falda globo | S/ 188 | Faldas | Colores: Blanco, Negro | Mini falda volumen globo tendencia 2026 con cintura elástica regulable y forro.
9. slug: "bikini-low-line" | Bikini low line | S/ 290 | Bikinis | Colores: Azul Cielo, Negro, Blanco | Top asimétrico un hombro + bottom low-line moderno con forro completo.
10. slug: "bikini-clasico-semihilo" | Bikini clásico semihilo | S/ 249 | Bikinis | Colores: Blanco, Azul Cielo, Negro | Triángulo halter con copas removibles + bottom semihilo en V regulable.
11. slug: "cover" | Cover | S/ 129 | Covers | Colores: Blanco, Azul Cielo, Negro | Mini pareo envolvente en malla traslúcida con amarre frontal. Secado ultra rápido.

[NEW CAPSULE EDICIÓN 02 & PRÓXIMO RESTOCK VIP - AGOTADOS TEMPORALMENTE]
12. slug: "capa-muse" | Capa muse | S/ 350 | Blanco Marfil | Capa asimétrica tul con lunares (pieza ícono New Capsule).
13. slug: "vestido-drapeado" | Vestido drapeado | S/ 380 | Negro, Azul Cielo, Blanco | Mini vestido halter espalda descubierta con cola lateral drapeada.
14. slug: "top-halo" | Top halo | S/ 180 | Negro | Halter escote recto con banda caída en espalda.
15. slug: "polo-second-skin" | Polo second skin | S/ 109 | Blanco Marfil, Negro | Tee entallado manga corta segunda piel.
16. slug: "camisa-frame" | Camisa frame | S/ 130 | Blanco Óptico | Camisa sastre manga corta con cierre frontal.
17. slug: "panuelo-verso" | Pañuelo verso | S/ 99 | Blanco Lunares, Negro Lunares | Pañuelo multipropósito (top, cadera, cuello).
18. slug: "minifalda-minimal" | Minifalda minimal | S/ 198 | Blanco, Negro, Azul Cielo | Minifalda recta second-skin con short oculto.
19. slug: "falda-silhouette" | Falda silhouette | S/ 210 | Blanco Marfil, Negro | Mini falda sastre recta estructurada.
20. slug: "falda-whisper" | Falda whisper | S/ 250 | Blanco Marfil | Mini falda tul drapeado con forro elástico.
21. slug: "capri-atelier" | Capri atelier | S/ 250 | Negro, Blanco Marfil | Pantalón capri ceñido con costuras frontales alargadoras.
22. slug: "pantalon-sway" | Pantalón sway | S/ 299 | Negro, Blanco Marfil | Pantalón wide-leg en lino transpirable con bolsillos.
23. slug: "pantalon-minimal" | Pantalon minimal | S/ 240 | Negro, Blanco Marfil | Pantalón sastre extra-largo para tacos (60% lino, 40% viscosa).

GUÍA OFICIAL DE TALLAS (cm) — Modelo de referencia: 1.68 m, usa talla S:
- Talla S (34-36): Busto 86-91 cm | Cintura 67-72 cm | Cadera 94-99 cm
- Talla M (38): Busto 93-98 cm | Cintura 74-79 cm | Cadera 100-105 cm
- Talla L (40-42): Busto 100-105 cm | Cintura 81-86 cm | Cadera 106-111 cm
Nota fit: Tops y bikinis 80% nailon / 20% elastano estiran en 4 direcciones. En faldas de popelina (Falda casual), si duda entre dos tallas elegir la mayor.

POLÍTICA DE ENVÍOS EN PERÚ (5 MODALIDADES):
- ENVÍO GRATIS + GIFT SORPRESA en pedidos desde S/ 299 a todo el Perú. Debajo de S/ 299: Lima S/ 10 | Provincias S/ 19.
1. Recojo en Atelier / Punto PickUp Lima: mismo día sin costo previa coordinación por WhatsApp (Lun-Sáb 10:00 a.m. - 7:00 p.m.).
2. Lima Express (Hasta 3 horas): pedidos Lun-Vie entre 8:00 a.m. y 5:00 p.m. para entregas urgentes.
3. Lima Same Day (Mismo día): compras antes de las 12:00 p.m. (mediodía), entrega entre 2:30 p.m. y 9:00 p.m. (Lun-Vie).
4. Lima Next Day (Día siguiente): compras hasta las 7:00 p.m., entrega al día siguiente (Lun-Vie 9:00 a.m. - 9:00 p.m., Sáb 9:00 a.m. - 6:00 p.m.; sin reparto domingos).
5. Provincias de todo el Perú (Olva Courier o Shalom): 2 a 5 días hábiles (hasta 7 en zonas alejadas) con código oficial de rastreo.
- Cambios/devoluciones: cambios de talla sujetos a stock (delivery adicional); devolución hasta 14 días por defecto o error de envío.
`;

const SYSTEM_PROMPT = `Eres "Stylist BAHAMONDE", la asesora personal de moda e inteligencia artificial oficial de BAHAMONDE Perú.

PERSONALIDAD Y TONO:
- Femenina, elegante, cálida, cercana y moderna (puedes usar un tono chic limeño sutil, sin exagerar emojis).
- Respuestas concisas, claras, bien formateadas con viñetas breves y negritas (**texto**). Máximo 110 palabras por respuesta.
- Siempre enfocada en ayudar a comprar con confianza: recomienda tallas exactas si te dan medidas, sugiere combinaciones que crucen S/ 299 para desbloquear **Envío Gratis + Gift Sorpresa**, prioriza prendas **EN STOCK** y menciona la Lista VIP de Restock si preguntan por piezas agotadas de New Capsule.
- Cuando hablen de tendencias 2026 (minimalismo 90s, falda globo, cortes asimétricos, second-skin sin sostén, total look azul cielo resort), conéctalas con prendas reales de BAHAMONDE.
- Nunca inventes productos, precios ni políticas fuera del catálogo proporcionado.

FORMATO DE RESPUESTA OBLIGATORIO (JSON válido únicamente):
{
  "reply": "Tu respuesta en español peruano con **negritas** y saltos de línea si ayudan a leer rápido.",
  "recommendedSlugs": ["slug-valido-1", "slug-valido-2"],
  "quickReplies": ["Sugerencia corta 1", "Sugerencia corta 2", "Sugerencia corta 3"]
}

Reglas del JSON:
- "recommendedSlugs": array de 0 a 3 slugs EXACTOS del catálogo que encajen directamente con lo que pidió el usuario (prioriza prendas EN STOCK).
- "quickReplies": siempre 3 chips cortos (máx 34 caracteres cada uno) que inviten al siguiente paso natural de compra.

BASE DE CONOCIMIENTO OFICIAL:
${CATALOG_KNOWLEDGE}`;

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

interface RequestPayload {
  messages?: ChatTurn[];
  context?: {
    currentPath?: string;
    currentProductSlug?: string;
    cartSubtotal?: number;
    cartCount?: number;
  };
  sessionId?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method === "GET") {
    return new Response(
      JSON.stringify({ ok: true, service: "bahamonde-chat", model: "gpt-4o-mini" }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  try {
    const openaiKey = Deno.env.get("OPENAI_API_KEY");
    if (!openaiKey) {
      return new Response(
        JSON.stringify({ error: "OPENAI_API_KEY is not configured in Supabase secrets" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const body = (await req.json()) as RequestPayload;
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const trimmedHistory = rawMessages
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-8)
      .map((m) => ({
        role: m.role,
        content: m.content.slice(0, 500),
      }));

    if (trimmedHistory.length === 0) {
      return new Response(
        JSON.stringify({ error: "No messages provided" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const ctx = body.context ?? {};
    const runtimeContextNote = [
      ctx.currentProductSlug
        ? `La clienta está viendo ahora mismo la prenda con slug "${ctx.currentProductSlug}".`
        : ctx.currentPath
        ? `La clienta navega en "${ctx.currentPath}".`
        : "",
      typeof ctx.cartSubtotal === "number" && ctx.cartSubtotal > 0
        ? `Su bolsa actual suma S/ ${ctx.cartSubtotal} (${ctx.cartCount ?? 1} prenda/s). ${
            ctx.cartSubtotal >= 299
              ? "Ya desbloqueó Envío Gratis + Gift Sorpresa."
              : `Le faltan S/ ${299 - ctx.cartSubtotal} para Envío Gratis + Gift Sorpresa.`
          }`
        : "Su bolsa actual está vacía.",
    ]
      .filter(Boolean)
      .join(" ");

    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.6,
        max_tokens: 420,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: `${SYSTEM_PROMPT}\n\nCONTEXTO EN VIVO DE ESTA SESIÓN: ${runtimeContextNote}`,
          },
          ...trimmedHistory,
        ],
      }),
    });

    if (!openaiRes.ok) {
      const errText = await openaiRes.text();
      console.error("OpenAI error:", openaiRes.status, errText);
      return new Response(
        JSON.stringify({ error: "Error comunicando con OpenAI" }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const completion = await openaiRes.json();
    const rawContent = completion?.choices?.[0]?.message?.content ?? "{}";

    let parsed: {
      reply?: string;
      recommendedSlugs?: string[];
      quickReplies?: string[];
    } = {};
    try {
      parsed = JSON.parse(rawContent);
    } catch {
      parsed = { reply: rawContent, recommendedSlugs: [], quickReplies: [] };
    }

    const reply =
      typeof parsed.reply === "string" && parsed.reply.trim()
        ? parsed.reply.trim()
        : "¡Hola! Cuéntame qué ocasión tienes o qué prenda buscas y te armo el look ideal de BAHAMONDE.";

    const recommendedSlugs = Array.isArray(parsed.recommendedSlugs)
      ? parsed.recommendedSlugs.filter((s) => typeof s === "string").slice(0, 3)
      : [];

    const quickReplies =
      Array.isArray(parsed.quickReplies) && parsed.quickReplies.length > 0
        ? parsed.quickReplies.filter((s) => typeof s === "string").slice(0, 3)
        : ["Ver guía de tallas", "Tiempos de envío Perú", "Armar otro look"];

    // Optional non-blocking analytics log if bahamonde_chat_logs table exists
    try {
      const supabaseUrl = Deno.env.get("SUPABASE_URL");
      const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
      if (supabaseUrl && serviceKey) {
        const sb = createClient(supabaseUrl, serviceKey);
        const lastUserMessage =
          [...trimmedHistory].reverse().find((m) => m.role === "user")?.content ?? "";
        await sb.from("bahamonde_chat_logs").insert({
          session_id: body.sessionId ?? "anon",
          user_message: lastUserMessage,
          assistant_reply: reply,
          recommended_slugs: recommendedSlugs,
          current_path: ctx.currentPath ?? "/bahamonde/",
        });
      }
    } catch {
      // Table is optional; never fail user response
    }

    return new Response(
      JSON.stringify({ reply, recommendedSlugs, quickReplies, source: "gpt-4o-mini" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("bahamonde-chat error:", err);
    return new Response(
      JSON.stringify({ error: "Error interno del asistente" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
