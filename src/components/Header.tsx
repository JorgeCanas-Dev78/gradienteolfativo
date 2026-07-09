import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { SITE } from "@/data/site";
import { SearchBar } from "./SearchBar";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--border)] bg-[color:var(--background)]/95 backdrop-blur supports-[backdrop-filter]:bg-[color:var(--background)]/80">
      <div className="container-x flex items-center gap-3 py-3 sm:gap-6 sm:py-4">
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label={SITE.name}>
          <img
            src="/img/gradiente.jpg"
            alt={`Logo ${SITE.name}`}
            width={72}
            height={56}
            className="h-14 w-18 rounded object-cover"
          />
          <div className="hidden min-w-0 flex-col leading-tight sm:flex">
            <span className="font-serif text-base font-semibold text-[color:var(--ink)]">
              {SITE.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted-foreground)]">
              {SITE.tagline}
            </span>
          </div>
        </Link>

        <div className="hidden flex-1 md:block">
          <SearchBar />
        </div>

        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Categorias">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to="/categoria/$slug"
              params={{ slug: c.slug }}
              className="rounded-md px-3 py-2 text-sm font-medium text-[color:var(--ink)] transition hover:text-[color:var(--gold)]"
              activeProps={{ className: "text-[color:var(--gold)]" }}
            >
              {c.short}
            </Link>
          ))}
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-md border border-[color:var(--border)] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div className="container-x pb-3 md:hidden">
        <SearchBar />
      </div>

      {open && (
        <nav
          aria-label="Menu"
          className="border-t border-[color:var(--border)] bg-[color:var(--card)] lg:hidden"
        >
          <ul className="container-x flex flex-col py-2">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/categoria/$slug"
                  params={{ slug: c.slug }}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-3 text-sm font-medium text-[color:var(--ink)] hover:bg-[color:var(--muted)]"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
