import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BAHAMONDE_PRODUCTS,
  getProductBySlug,
} from "@/content/bahamonde/catalog";
import { ProductDetailClient } from "@/components/bahamonde/ProductDetailClient";

export function generateStaticParams() {
  return BAHAMONDE_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Prenda no encontrada" };

  return {
    title: `${product.name} — S/ ${product.price}`,
    description: `${product.shortTagline} ${product.description}`,
    openGraph: {
      title: `${product.name} | BAHAMONDE Perú`,
      description: product.shortTagline,
      images: [{ url: product.colors[0].image, width: 1200, height: 1500 }],
    },
  };
}

export default async function BahamondeProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.gallery.map((g) => `https://samanthasaurino.com${g}`),
    brand: {
      "@type": "Brand",
      name: "BAHAMONDE",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "PEN",
      price: product.price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `https://samanthasaurino.com/bahamonde/producto/${product.slug}/`,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient product={product} />
    </>
  );
}
