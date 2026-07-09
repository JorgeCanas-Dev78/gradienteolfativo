export const SITE = {
  name: "Gradiente Olfativo",
  tagline: "Perfumaria Premium",
  description: "Curadoria olfativa com perfumes originais e inspirados nas marcas mais desejadas.",
  // WhatsApp com DDI Angola (244) — sem '+' e sem espaços (formato wa.me)
  whatsapp: "244922915992",
  whatsappDisplay: "+244 922 915 992",
  email: "gradienteolfativo@gmail.com",
  address: "Luanda, Angola",
  // URL base do site (usada em sitemap, og:url e canonical)
  baseUrl: "https://gradienteolfativo.pages.dev",
  socials: {
    instagram: "https://instagram.com/gradienteolfativo",
    facebook: "https://www.facebook.com/profile.php?id=61591551932048",
    tiktok: "https://www.tiktok.com/@gradienteolfativo",
    whatsapp: "https://wa.me/244922915992",
  },
  currency: "Kz",
} as const;

export const waLink = (msg?: string) =>
  `https://wa.me/${SITE.whatsapp}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;

/** Constrói uma URL absoluta a partir de um caminho relativo (ex.: "/categoria/luxo"). */
export const absUrl = (path: string) =>
  `${SITE.baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
