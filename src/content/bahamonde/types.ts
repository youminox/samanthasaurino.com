export type BahamondeSize = "S" | "M" | "L";

export type BahamondeColorName =
  | "Negro"
  | "Blanco"
  | "Azul Cielo"
  | "Blanco Marfil"
  | "Blanco Óptico"
  | "Blanco Lunares"
  | "Negro Lunares";

export interface ProductColorVariant {
  name: BahamondeColorName;
  hex: string;
  image: string;
  secondaryImages?: string[];
  inStock: boolean;
}

export interface BahamondeProduct {
  slug: string;
  name: string;
  price: number;
  currency: "PEN";
  inStock: boolean;
  isNewCapsule?: boolean;
  isBestSeller?: boolean;
  badge?: string;
  collections: string[];
  shortTagline: string;
  description: string;
  highlights: string[];
  composition: string;
  care: string[];
  modelInfo: string;
  fitNotes: string;
  sizes: BahamondeSize[];
  colors: ProductColorVariant[];
  gallery: string[];
  rating: number;
  reviewCount: number;
  completeTheLookSlugs: string[];
}

export interface BahamondeCollection {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  heroImage: string;
  accentNote: string;
  productSlugs: string[];
}

export interface RunwayLook {
  id: string;
  index: number;
  title: string;
  subtitle: string;
  editorialCopy: string;
  image: string; // Transparent PNG silhouette generated via Gemini API
  primaryProductSlug: string;
  defaultColor: BahamondeColorName;
  price: number;
  inStock: boolean;
  badge: string;
  productSlugs: string[];
}

export interface OutfitHotspot {
  pinNumber: 1 | 2 | 3;
  productSlug: string;
  colorName: BahamondeColorName;
  xPercent: number;
  yPercent: number;
  isNew?: boolean;
}

export interface OutfitCarouselLook {
  id: string;
  number: string; // "01".."06"
  title: string;
  occasion: string;
  silhouetteImage: string; // Transparent PNG silhouette
  footOffsetPx?: number;
  discountPercent: number;
  items: OutfitHotspot[];
}

export interface BahamondeReview {
  id: string;
  author: string;
  city: string;
  rating: 5 | 4 | 3;
  title: string;
  body: string;
  productSlug: string;
  productName: string;
  colorName: BahamondeColorName;
  sizeBought: BahamondeSize;
  productImage: string;
  category: "Tops" | "Vestidos" | "Faldas" | "Bikinis" | "Bodys" | "New Capsule";
  verified: boolean;
  dateLabel: string;
  fitSummary?: string;
}

export interface CartItem {
  id: string; // `${slug}__${color}__${size}`
  slug: string;
  name: string;
  price: number;
  color: BahamondeColorName;
  size: BahamondeSize;
  image: string;
  quantity: number;
  bundleDiscount?: number;
}
