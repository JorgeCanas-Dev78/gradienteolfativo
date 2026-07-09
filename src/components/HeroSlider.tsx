import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { CategorySlug } from "@/data/categories";

type Slide = {
  image: string;
  eyebrow: string;
  title: string;
  desc: string;
  cta: { slug: CategorySlug; label: string };
};

const SLIDES: Slide[] = [
  {
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=1600&q=80&auto=format&fit=crop",
    eyebrow: "Nova coleção",
    title: "A assinatura olfativa que fica",
    desc: "Perfumes originais e inspirados nas maiores maisons do mundo.",
    cta: { slug: "luxo", label: "Explorar Luxo" },
  },
  {
    image:
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1600&q=80&auto=format&fit=crop",
    eyebrow: "Oriente contemporâneo",
    title: "Perfumes Árabes de alta fixação",
    desc: "Oud, âmbar e especiarias que atravessam o dia.",
    cta: { slug: "arabes", label: "Ver Árabes" },
  },
  {
    image:
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=1600&q=80&auto=format&fit=crop",
    eyebrow: "Feminino",
    title: "Elegância em cada movimento",
    desc: "Florais, frutados e doces para presença marcante.",
    cta: { slug: "femininos", label: "Ver Femininos" },
  },
];

export function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <section aria-label="Destaques" className="relative isolate overflow-hidden">
      <div className="relative h-[64vh] min-h-[420px] w-full sm:h-[70vh]">
        {SLIDES.map((s, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? "opacity-100" : "opacity-0"}`}
            aria-hidden={idx !== i}
          >
            <img
              src={s.image}
              alt=""
              className={`h-full w-full object-cover ${idx === i ? "slide-active" : ""}`}
              loading={idx === 0 ? "eager" : "lazy"}
              fetchPriority={idx === 0 ? "high" : "auto"}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/10" />
          </div>
        ))}
        <div className="container-x relative z-10 flex h-full items-center">
          <div key={i} className="max-w-xl animate-fade-up text-[color:var(--cream)]">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[color:var(--gold)]">
              {SLIDES[i].eyebrow}
            </p>
            <h1 className="font-serif text-3xl leading-tight sm:text-5xl md:text-6xl">
              {SLIDES[i].title}
            </h1>
            <p className="mt-4 max-w-md text-sm text-white/85 sm:text-base">{SLIDES[i].desc}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/categoria/$slug"
                params={{ slug: SLIDES[i].cta.slug }}
                className="btn-gold"
              >
                {SLIDES[i].cta.label}
              </Link>
              <a
                href="#categorias"
                className="btn-outline-ink border-white/40 text-white hover:bg-white/10"
              >
                Ver categorias
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Ir para slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-[color:var(--gold)]" : "w-4 bg-white/50"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
