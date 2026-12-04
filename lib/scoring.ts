// Deterministic product-intelligence scoring (no AI involved).
export type Product = { id?: string; sku: string; title: string; brand?: string | null; category?: string | null; description?: string | null; attributes?: Record<string, string> | null; enriched?: Enriched | null; };
export type Enriched = { title: string; description: string; attributes: Record<string, string>; use_cases: string[]; search_terms: string[]; qa: { q: string; a: string }[]; source: "gemini" | "rules" };
const CORE = ["color", "material", "size", "fit", "style", "pattern", "occasion", "season"];
export function scoreProduct(p: { title?: string | null; description?: string | null; attributes?: Record<string, string> | null; category?: string | null; brand?: string | null; use_cases?: string[]; qa?: unknown[]; search_terms?: string[] }) {
  const attrs = p.attributes || {};
  const filled = CORE.filter((k) => attrs[k] && String(attrs[k]).trim()).length;
  const parts = {
    attributes: Math.min(30, Math.round((filled / CORE.length) * 30)),
    title: Math.min(15, Math.round(Math.min((p.title || "").length, 70) / 70 * 15)),
    description: Math.min(20, Math.round(Math.min((p.description || "").length, 300) / 300 * 20)),
    useCases: Math.min(15, (p.use_cases?.length || 0) * 5),
    searchTerms: Math.min(10, (p.search_terms?.length || 0) * 2),
    qa: Math.min(10, (p.qa?.length || 0) * 3),
  };
  return { total: Object.values(parts).reduce((a, b) => a + b, 0), parts };
}
export function scoreEnrichedProduct(p: Product) {
  const e = p.enriched;
  return scoreProduct(e ? { ...e, category: p.category, brand: p.brand, attributes: { ...(p.attributes || {}), ...e.attributes } } : p);
}
