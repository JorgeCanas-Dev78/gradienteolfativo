export type CategorySlug = "masculinos" | "femininos" | "arabes" | "luxo" | "inspirados";

export interface Category {
  slug: CategorySlug;
  name: string;
  short: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: "masculinos",
    name: "Perfumes Masculinos",
    short: "Masculinos",
    description:
      "Fragrâncias marcantes para o homem contemporâneo — amadeirados, cítricos e orientais.",
  },
  {
    slug: "femininos",
    name: "Perfumes Femininos",
    short: "Femininos",
    description: "Florais, frutados e doces que traduzem elegância e presença em cada movimento.",
  },
  {
    slug: "arabes",
    name: "Perfumes Árabes",
    short: "Árabes",
    description:
      "Riqueza olfativa do Oriente — oud, âmbar e especiarias com fixação impressionante.",
  },
  {
    slug: "luxo",
    name: "Perfumes de Luxo",
    short: "Luxo",
    description: "Seleção de alta perfumaria das maisons mais prestigiadas do mundo.",
  },
  {
    slug: "inspirados",
    name: "Inspirados em Marcas Famosas",
    short: "Inspirados",
    description: "Contratipos de alta qualidade com o DNA olfativo das marcas mais desejadas.",
  },
];

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
