import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { HeroSlider } from "@/components/HeroSlider";
import { CategorySection } from "@/components/CategorySection";
import { CATEGORIES } from "@/data/categories";
import { SITE, absUrl } from "@/data/site";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: `${SITE.name} — Perfumaria Premium em Angola` },
      {
        name: "description",
        content:
          "Perfumes masculinos, femininos, árabes, de luxo e inspirados nas melhores marcas. Curadoria olfativa com preços justos e entrega em todo o país.",
      },
      { property: "og:title", content: `${SITE.name} — Perfumaria Premium` },
      { property: "og:description", content: SITE.description },
      { property: "og:url", content: absUrl("/") },
      { property: "og:image", content: absUrl("/img/gradiente.jpg") },
      { name: "twitter:image", content: absUrl("/img/gradiente.jpg") },
    ],
    links: [{ rel: "canonical", href: absUrl("/") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Store",
          name: SITE.name,
          description: SITE.description,
          url: SITE.baseUrl,
          image: absUrl("/img/gradiente.jpg"),
          address: {
            "@type": "PostalAddress",
            addressLocality: "Luanda",
            addressCountry: "AO",
          },
          telephone: SITE.whatsappDisplay,
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="flex min-h-screen flex-col bg-[color:var(--background)]">
      <Header />
      <main>
        <HeroSlider />
        <section id="categorias" aria-label="Categorias" className="container-x py-10">
          <h2 className="sr-only">Categorias</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {CATEGORIES.map((c) => (
              <a
                key={c.slug}
                href={`#${c.slug}`}
                className="rounded-lg border border-[color:var(--border)] bg-[color:var(--card)] px-3 py-4 text-center text-sm font-semibold text-[color:var(--ink)] transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
              >
                {c.short}
              </a>
            ))}
          </div>
        </section>
        {CATEGORIES.map((c) => (
          <CategorySection key={c.slug} category={c} limit={8} />
        ))}
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
