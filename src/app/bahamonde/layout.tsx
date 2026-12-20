import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./bahamonde.css";
import { BahamondeStoreProvider } from "@/components/bahamonde/BahamondeStoreContext";
import { BahamondeHeader } from "@/components/bahamonde/BahamondeHeader";
import { BahamondeFooter } from "@/components/bahamonde/BahamondeFooter";
import { BahamondeCartDrawer } from "@/components/bahamonde/BahamondeCartDrawer";
import { BahamondeModals } from "@/components/bahamonde/BahamondeModals";
import { BahamondeDemoBadge } from "@/components/bahamonde/BahamondeDemoBadge";
import { BahamondeAiChat } from "@/components/bahamonde/BahamondeAiChat";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-bahamonde-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-bahamonde-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "BAHAMONDE | Ropa minimalista sensual hecha en nuestro atelier en Perú",
    template: "%s | BAHAMONDE Perú",
  },
  description:
    "Descubre BAHAMONDE: ropa de mujer minimalista, sensual y elegante confeccionada en nuestro atelier en Perú. Tops second-skin doble forro, vestidos, faldas y bikinis. Envío gratis + Gift sorpresa desde S/ 299.",
  alternates: {
    canonical: "https://samanthasaurino.com/bahamonde/",
  },
  openGraph: {
    title: "BAHAMONDE | Ropa minimalista sensual para mujer · Perú",
    description:
      "Sensualidad, minimalismo y elegancia hechos en nuestro atelier en Perú. Propuesta interactiva de rediseño e-commerce.",
    url: "https://samanthasaurino.com/bahamonde/",
    siteName: "BAHAMONDE",
    images: [{ url: "/bahamonde/products/vestido-asimetrico-1.jpg", width: 1200, height: 1500 }],
    locale: "es_PE",
    type: "website",
  },
};

export default function BahamondeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`bahamonde-root ${cormorant.variable} ${jakarta.variable}`}
      data-theme="bahamonde"
    >
      <BahamondeStoreProvider>
        <BahamondeHeader />
        <main className="min-h-screen">{children}</main>
        <BahamondeFooter />
        <BahamondeCartDrawer />
        <BahamondeModals />
        <BahamondeDemoBadge />
        <BahamondeAiChat />
      </BahamondeStoreProvider>
    </div>
  );
}
