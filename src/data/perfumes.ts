import type { CategorySlug } from "./categories";

import { masculinos } from "./categories/masculino";
import { feminino } from "./categories/feminino";
import { arabes } from "./categories/arabe";
import { inspirados } from "./categories/inspirados";
import { luxos } from "./categories/luxo";

export interface Perfume {
  id: string;
  name: string;
  brand: string;
  category: CategorySlug;
  price: number; // em Kz
  oldPrice?: number;
  size: string; // ex: "100 ml"
  image: string; // URL da imagem
  available?: boolean; // default true
  notes?: string[]; // notas olfativas opcionais
}

// Build raw list (preserve original order)
const RAW_PERFUMES: Perfume[] = [
  ...masculinos,
  ...feminino,
  ...arabes,
  ...inspirados,
  ...luxos,
];

// Helper para normalizar nomes (usar para dedupe por nome se preferires)
const normalizeName = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// Dedupe: prefere usar id quando existir, senão normaliza o nome
const byKey = new Map<string, Perfume>();
for (const p of RAW_PERFUMES) {
  const key = p.id?.trim() || normalizeName(p.name);
  if (!byKey.has(key)) {
    byKey.set(key, p);
  }
}

// A família Intense tem preço único; remove também o preço antigo para não
// mostrar uma promoção com valor desatualizado nos cartões ou no WhatsApp.
export const PERFUMES: Perfume[] = Array.from(byKey.values()).map((perfume) =>
  normalizeName(perfume.name).includes("intense")
    ? { ...perfume, price: 13000, oldPrice: undefined }
    : perfume,
);

// ============= HELPERS =============
export const formatPrice = (v: number) =>
  new Intl.NumberFormat("pt-AO", { maximumFractionDigits: 0 }).format(v) + "\u00A0Kz";

export const byCategory = (cat: string) => PERFUMES.filter((p) => p.category === cat);

// Pesquisa fuzzy simples: normaliza acentos, divide em tokens, exige que
// TODOS os tokens da query apareçam em algum campo do produto.
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function searchPerfumes(query: string, limit = 50): Perfume[] {
  const q = normalize(query);
  if (!q) return [];
  const tokens = q.split(" ").filter(Boolean);

  const scored = PERFUMES.map((p) => {
    const hay = normalize(`${p.name} ${p.brand} ${p.category} ${(p.notes ?? []).join(" ")}`);
    let score = 0;
    for (const t of tokens) {
      if (!hay.includes(t)) return { p, score: -1 };
      // bônus por match no nome/marca
      if (normalize(p.name).includes(t)) score += 3;
      if (normalize(p.brand).includes(t)) score += 2;
      score += 1;
    }
    return { p, score };
  })
    .filter((x) => x.score >= 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p);

  // Garantir unicidade final por nome normalizado (evita dupes quando ids diferentes)
  const seen = new Set<string>();
  const unique: Perfume[] = [];
  for (const p of scored) {
    const key = normalizeName(p.name);
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(p);
    }
    if (unique.length >= limit) break;
  }
  return unique;
}
