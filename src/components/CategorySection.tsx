import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/data/categories";
import { byCategory } from "@/data/perfumes";
import { ProductCard } from "./ProductCard";

export function CategorySection({ category, limit = 8 }: { category: Category; limit?: number }) {
  const items = byCategory(category.slug).slice(0, limit);
  if (!items.length) return null;
  return (
    <section
      id={category.slug}
      aria-labelledby={`title-${category.slug}`}
      className="container-x py-10 sm:py-14"
    >
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[color:var(--border)] pb-4">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[color:var(--gold)]">
            Coleção
          </p>
          <h2
            id={`title-${category.slug}`}
            className="font-serif text-2xl text-[color:var(--ink)] sm:text-3xl"
          >
            {category.name}
          </h2>
          <p className="mt-1 max-w-xl text-sm text-[color:var(--muted-foreground)]">
            {category.description}
          </p>
        </div>
        <Link
          to="/categoria/$slug"
          params={{ slug: category.slug }}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[color:var(--ink)] hover:text-[color:var(--gold)]"
        >
          Ver mais <ArrowRight className="h-4 w-4" />
        </Link>
      </header>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}
