import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MessageCircle, Music2, Mail, MapPin } from "lucide-react";
import { SITE } from "@/data/site";
import { CATEGORIES } from "@/data/categories";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-[color:var(--border)] bg-[color:var(--ink)] text-[color:var(--cream)]">
      <div className="container-x grid gap-10 py-12 md:grid-cols-4">
        <div>
          <p className="font-serif text-2xl font-semibold text-[color:var(--gold)]">{SITE.name}</p>
          <p className="mt-3 text-sm text-white/70">{SITE.description}</p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-[color:var(--gold)]">
            Categorias
          </h3>
          <ul className="space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/categoria/$slug"
                  params={{ slug: c.slug }}
                  className="text-white/75 hover:text-[color:var(--gold)]"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-[color:var(--gold)]">
            Contactos
          </h3>
          <ul className="space-y-2 text-sm text-white/75">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {SITE.address}
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0" />
              <a href={`mailto:${SITE.email}`} className="hover:text-[color:var(--gold)]">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <a
                href={SITE.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[color:var(--gold)]"
              >
                {SITE.whatsappDisplay}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-[color:var(--gold)]">
            Siga-nos
          </h3>
          <ul className="flex gap-3">
            <li>
              <a
                aria-label="Instagram"
                href={SITE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </li>
            <li>
              <a
                aria-label="Facebook"
                href={SITE.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </li>
            <li>
              <a
                aria-label="WhatsApp"
                href={SITE.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </li>
            {/* <li>
              <a
                aria-label="TikTok"
                href={SITE.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
              >
                <Music2 className="h-4 w-4" />
              </a>
            </li> */}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-4 text-xs text-white/60 sm:flex-row">
          <p>
            © {year} {SITE.name}. Todos os direitos reservados.
          </p>
          <p>Preços incluem IVA · Entrega em toda a Capital</p>
        </div>
      </div>
    </footer>
  );
}
