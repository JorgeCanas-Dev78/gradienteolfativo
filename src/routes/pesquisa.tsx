import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ProductCard } from "@/components/ProductCard";
import { searchPerfumes } from "@/data/perfumes";
import { SITE, waLink } from "@/data/site";
import { MessageCircle } from "lucide-react";

const schema = z.object({
  q: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/pesquisa")({
  validateSearch: zodValidator(schema),
  component: SearchPage,
  head: () => ({
    meta: [
      { title: `Pesquisa — ${SITE.name}` },
      { name: "description", content: "Encontre o seu perfume ideal na nossa curadoria." },
      { name: "robots", content: "noindex,follow" },
    ],
  }),
});

function SearchPage() {
  const { q } = Route.useSearch();
  const results = q.trim() ? searchPerfumes(q, 100) : [];
  return (
    <div className="flex min-h-screen flex-col bg-[color:var(--background)]">
      <Header />
      <main className="container-x py-8">
        <h1 className="font-serif text-2xl text-[color:var(--ink)] sm:text-3xl">
          Resultados da pesquisa
        </h1>
        <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">
          {q ? (
            <>
              Pesquisa por: <strong className="text-[color:var(--ink)]">"{q}"</strong> —{" "}
              {results.length} encontrados
            </>
          ) : (
            "Digite acima para pesquisar."
          )}
        </p>

        {q && results.length === 0 && (
          <div className="mt-8 rounded-xl border border-[color:var(--border)] bg-[color:var(--card)] p-6 text-center">
            <p className="text-base text-[color:var(--ink)]">
              Não encontrámos "<strong>{q}</strong>" na nossa selecção.
            </p>
            <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">
              Fale connosco no WhatsApp — podemos ajudar a encontrar o seu perfume.
            </p>
            <a
              href={waLink(`Olá ${SITE.name}, procuro o perfume: ${q}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-5 inline-flex"
            >
              <MessageCircle className="h-4 w-4" /> Perguntar no WhatsApp
            </a>
            <div className="mt-4">
              <Link to="/" className="text-sm text-[color:var(--gold)] hover:underline">
                ou volte ao início
              </Link>
            </div>
          </div>
        )}

        {results.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {results.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        )}
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
