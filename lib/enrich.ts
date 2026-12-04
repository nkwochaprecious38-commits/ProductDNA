import { z } from "zod";
import type { Enriched, Product } from "./scoring";

export const EnrichedSchema = z.object({
  title: z.string().min(3).max(150),
  description: z.string().min(20).max(1200),
  attributes: z.record(z.string(), z.string()),
  use_cases: z.array(z.string()).max(8),
  search_terms: z.array(z.string()).max(12),
  qa: z.array(z.object({ q: z.string(), a: z.string() })).max(6),
});

const COLORS = ["black", "white", "blue", "red", "green", "gray", "grey", "pink", "yellow", "brown", "beige", "navy", "purple", "orange"];
const MATERIALS = ["cotton", "leather", "wool", "linen", "silk", "denim", "polyester", "nylon", "suede", "fleece", "canvas", "cashmere"];
const FITS = ["slim", "relaxed", "wide", "oversized", "straight", "regular", "cropped", "high rise", "mid rise"];

/** Transparent rules-based fallback used when no GEMINI_API_KEY is set. Not AI. */
export function rulesEnrich(p: Product): Enriched {
  const text = `${p.title} ${p.description || ""}`.toLowerCase();
  const pick = (list: string[]) => list.find((w) => text.includes(w));
  const attributes: Record<string, string> = { ...(p.attributes || {}) };
  const c = pick(COLORS), m = pick(MATERIALS), f = pick(FITS);
  if (c && !attributes.color) attributes.color = c;
  if (m && !attributes.material) attributes.material = m;
  if (f && !attributes.fit) attributes.fit = f;
  if (p.category && !attributes.category) attributes.category = p.category;
  const base = [p.brand, attributes.color, p.title].filter(Boolean).join(" ");
  return {
    title: base.length > 150 ? base.slice(0, 150) : base,
    description: p.description && p.description.length > 60 ? p.description : `${p.title}${p.brand ? ` by ${p.brand}` : ""}${m ? `, made from ${m}` : ""}${c ? ` in ${c}` : ""}. ${f ? `Cut for a ${f} fit. ` : ""}Listed under ${p.category || "general merchandise"}.`,
    attributes,
    use_cases: [p.category ? `everyday ${p.category.toLowerCase()}` : "everyday wear"].concat(m === "wool" || m === "fleece" ? ["cold weather"] : []),
    search_terms: [p.title.toLowerCase(), [c, p.category].filter(Boolean).join(" ")].filter(Boolean),
    qa: [{ q: `What is ${p.title} made of?`, a: m ? `It is made from ${m}.` : "Material is not specified in the source data." }],
    source: "rules",
  };
}

export async function geminiEnrich(p: Product, apiKey: string): Promise<Enriched> {
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const prompt = `You enrich e-commerce product data for search engines and AI shopping agents. Use ONLY facts supported by the input; never invent materials, sizes or claims. If a fact is unknown, omit that attribute.
Product: ${JSON.stringify({ sku: p.sku, title: p.title, brand: p.brand, category: p.category, description: p.description, attributes: p.attributes })}
Return JSON: title (<=150 chars, keyword-rich, accurate), description (2-4 sentences), attributes (string map: color, material, size, fit, style, pattern, occasion, season where supported), use_cases (shopping occasions), search_terms (realistic shopper queries), qa (shopper questions with answers supported by the input).`;
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }),
  });
  if (!res.ok) throw new Error(`Gemini error ${res.status}`);
  const json = await res.json();
  const raw = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!raw) throw new Error("Empty Gemini response");
  const parsed = EnrichedSchema.parse(JSON.parse(raw));
  return { ...parsed, source: "gemini" };
}
