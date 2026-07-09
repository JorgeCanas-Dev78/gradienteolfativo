import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { searchPerfumes, formatPrice } from "@/data/perfumes";
import { waLink, SITE } from "@/data/site";

export function SearchBar({ compact = false }: { compact?: boolean }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const results = q.trim() ? searchPerfumes(q, 6) : [];

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={ref} className={`relative w-full ${compact ? "" : "max-w-xl"}`}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (q.trim()) {
            navigate({ to: "/pesquisa", search: { q } });
            setOpen(false);
          }
        }}
        className="relative"
      >
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--muted-foreground)]"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Pesquisar perfume, marca..."
          aria-label="Pesquisar perfumes"
          className="w-full rounded-full border border-[color:var(--border)] bg-[color:var(--card)] py-2.5 pl-10 pr-10 text-sm outline-none transition focus:border-[color:var(--gold)] focus:ring-2 focus:ring-[color:var(--gold)]/30"
        />
        {q && (
          <button
            type="button"
            onClick={() => setQ("")}
            aria-label="Limpar pesquisa"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[color:var(--muted-foreground)] hover:text-[color:var(--ink)]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </form>

      {open && q.trim() && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-[color:var(--border)] bg-[color:var(--card)] shadow-2xl">
          {results.length === 0 ? (
            <div className="p-4 text-sm text-[color:var(--muted-foreground)]">
              Nenhum perfume encontrado para "<strong>{q}</strong>". Tente outra palavra ou{" "}
              <a
                href={waLink(`Olá ${SITE.name}, procuro o perfume: ${q}`)}
                className="text-[color:var(--gold)] underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                pergunte pelo WhatsApp
              </a>
              .
            </div>
          ) : (
            <ul className="divide-y divide-[color:var(--border)]">
              {results.map((r) => (
                <li key={r.id}>
                  <Link
                    to="/pesquisa"
                    search={{ q: r.name }}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 p-3 hover:bg-[color:var(--muted)]"
                  >
                    <img
                      src={r.image}
                      alt=""
                      loading="lazy"
                      className="h-12 w-12 shrink-0 rounded-md object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-[color:var(--ink)]">
                        {r.name}
                      </p>
                      <p className="truncate text-xs text-[color:var(--muted-foreground)]">
                        {r.brand} · {r.size}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-[color:var(--ink)]">
                      {formatPrice(r.price)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
