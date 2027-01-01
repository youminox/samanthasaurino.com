import blogIndexData from "./blog-index.json";

export interface BlogPostMeta {
  id: string;
  title: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  excerpt: string;
  publishedAt: string;
  imageUrl: string;
  readTime: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

export const BLOG_CATEGORIES: Record<string, string> = {
  contenido: "Estrategia de Marca y Guías",
  consejos: "Consejos para Emprendedores",
  marketing: "Marketing Digital para Marcas",
  tendencias: "Tendencias Digitales",
  "redes-sociales": "Redes Sociales para Marcas",
  biografia: "Historia y Biografía",
  "cuidado-facial-femenino": "Cuidado Facial Femenino",
  "cuidado-personal-masculino": "Cuidado Personal Masculino",
  "estetica-y-bienestar-en-casa": "Estética y Bienestar en Casa",
  "ecommerce-y-marcas-de-belleza": "E-commerce y Marcas de Belleza",
};

export const BLOG_INDEX: BlogPostMeta[] = blogIndexData as BlogPostMeta[];
