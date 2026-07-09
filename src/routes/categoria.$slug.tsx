import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, getCategory } from "@/data/categories";
import { byCategory } from "@/data/perfumes";
import { SITE, absUrl } from "@/data/site";
import { ChevronRight } from "lucide-react";

export const Route = createFileRoute("/categoria/$slug")({
  loader: ({ params }) => {
    const cat = getCategory(params.slug);
    if (!cat) throw notFound();
    return { cat };
  },
  head: ({ loaderData, params }) => {
    const cat = loaderData?.cat;
    const title = cat ? `${cat.name} — ${SITE.name}` : `${SITE.name}`;
    const url = absUrl(`/categoria/${params.slug}`);
    return {
      meta: [
        { title },
        { name: "description", content: cat?.description ?? SITE.description },
        { property: "og:title", content: title },
        { property: "og:description", content: cat?.description ?? SITE.description },
        { property: "og:url", content: url },
        { property: "og:image", content: absUrl("/img/gradiente.jpg") },
        { name: "twitter:image", content: absUrl("/img/gradiente.jpg") },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: CategoryPage,
  notFoundComponent: CategoryNotFound,
});

function CategoryNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[color:var(--background)]">
      <Header />
      <main className="container-x flex flex-1 items-center justify-center py-16">
        <div className="text-center">
          <h1 className="font-serif text-3xl text-[color:var(--ink)]">Categoria não encontrada</h1>
          <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
            A categoria que procura não existe ou foi movida.
          </p>
          <Link to="/" className="btn-gold mt-6 inline-flex">
            Voltar ao início
          </Link>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

function CategoryPage() {
  const { cat } = Route.useLoaderData();
  const items = byCategory(cat.slug);
  return (
    <div className="flex min-h-screen flex-col bg-[color:var(--background)]">
      <Header />
      <main>
        <div className="container-x pt-6">
          <nav
            aria-label="breadcrumb"
            className="flex items-center gap-1 text-xs text-[color:var(--muted-foreground)]"
          >
            <Link to="/" className="hover:text-[color:var(--ink)]">
              Início
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-[color:var(--ink)]">{cat.short}</span>
          </nav>
          <header className="mt-4 border-b border-[color:var(--border)] pb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[color:var(--gold)]">
              Coleção
            </p>
            <h1 className="font-serif text-3xl text-[color:var(--ink)] sm:text-4xl">{cat.name}</h1>
            <p className="mt-2 max-w-2xl text-sm text-[color:var(--muted-foreground)]">
              {cat.description}
            </p>
            <p className="mt-2 text-xs text-[color:var(--muted-foreground)]">
              {items.length} produtos
            </p>
          </header>
          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                to="/categoria/$slug"
                params={{ slug: c.slug }}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${c.slug === cat.slug ? "border-[color:var(--gold)] bg-[color:var(--gold)] text-[color:var(--ink)]" : "border-[color:var(--border)] text-[color:var(--ink)] hover:border-[color:var(--gold)]"}`}
              >
                {c.short}
              </Link>
            ))}
          </div>
        </div>
        <div className="container-x mt-6 grid grid-cols-2 gap-3 pb-10 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
