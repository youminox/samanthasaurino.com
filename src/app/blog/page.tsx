import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogListClient from "./BlogListClient";

export const metadata: Metadata = {
  title:
    "Blog sobre Emprendimiento, Branding, Diseño y Marcas | Samantha Saurino",
  description:
    "Guías prácticas y artículos de Samantha Saurino sobre emprendimiento, construcción de marcas, branding, e-commerce y negocios digitales.",
  alternates: { canonical: "https://samanthasaurino.com/blog/" },
  openGraph: {
    title:
      "Blog sobre Emprendimiento, Branding, Diseño y Marcas | Samantha Saurino",
    description:
      "Guías, estrategias y aprendizajes para emprendedores y marcas que buscan destacar por Samantha Saurino.",
    url: "https://samanthasaurino.com/blog/",
    type: "website",
    locale: "es_PE",
    siteName: "Samantha Saurino",
  },
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-28 pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              Centro de Conocimiento · Samantha Saurino
            </span>
            <h1 className="mt-4 text-4xl font-extrabold text-navy sm:text-5xl">
              Guías y Artículos de{" "}
              <span className="text-primary">
                Emprendimiento, Branding y Marcas
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-gray">
              Estrategias de crecimiento para emprendedores, diseño de marcas,
              e-commerce y lecciones reales construyendo negocios como Belle
              364.
            </p>
          </div>

          <BlogListClient initialCategory="all" />
        </div>
      </main>
      <Footer />
    </>
  );
}
