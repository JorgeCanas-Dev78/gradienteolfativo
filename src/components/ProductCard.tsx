import type { Perfume } from "@/data/perfumes";
import { formatPrice } from "@/data/perfumes";
import { SITE, waLink } from "@/data/site";
import { ShoppingBag, Zap } from "lucide-react";

export function ProductCard({ p }: { p: Perfume }) {
  const msg = `Olá ${SITE.name}, tenho interesse no perfume *${p.name}* (${p.brand}) — ${formatPrice(p.price)}.`;
  return (
    <article className="card-product flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-[color:var(--muted)]">
        <img
          src={p.image}
          alt={`${p.name} — ${p.brand}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <span className="absolute left-2 top-2 rounded-full bg-[color:var(--ink)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[color:var(--cream)]">
          {p.available === false ? "Esgotado" : "Disponível"}
        </span>
        {p.oldPrice && (
          <span className="absolute right-2 top-2 rounded-full bg-[color:var(--gold)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[color:var(--ink)]">
            Promo
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[color:var(--gold)]">
          {p.brand}
        </p>
        <h3 className="line-clamp-2 text-sm font-semibold text-[color:var(--ink)] sm:text-base">
          {p.name}
        </h3>
        <p className="text-xs text-[color:var(--muted-foreground)]">{p.size}</p>
        <div className="mt-1">
          {p.oldPrice && (
            <p className="text-xs text-[color:var(--muted-foreground)] line-through">
              Antes: {formatPrice(p.oldPrice)}
            </p>
          )}
          <p className="text-base font-bold text-[color:var(--ink)] sm:text-lg">
            {formatPrice(p.price)}
          </p>
          <p className="text-[10px] text-[color:var(--muted-foreground)]">Preço inclui IVA</p>
        </div>
        <div className="mt-auto flex flex-col gap-2 pt-2">
          <a
            href={waLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold w-full text-sm"
          >
            <Zap className="h-4 w-4" aria-hidden="true" /> Comprar Agora
          </a>
          <a
            href={waLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-ink w-full text-sm"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" /> Encomendar
          </a>
        </div>
      </div>
    </article>
  );
}
