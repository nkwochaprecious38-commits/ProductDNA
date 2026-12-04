export type Plan = { id: "starter" | "growth" | "scale"; name: string; price: number; skus: number; credits: number; blurb: string; features: string[]; url: string; popular?: boolean };
export const PLANS: Plan[] = [
  { id: "starter", name: "Starter", price: 47, skus: 500, credits: 500, blurb: "Score and enrich a focused slice of your catalog.", url: process.env.NEXT_PUBLIC_SELAR_STARTER_URL || "https://selar.com/47plan?currency=USD",
    features: ["Up to 500 products", "500 enrichment credits / month", "Feed audit & gap report", "CSV import & export", "Email support"] },
  { id: "growth", name: "Growth", price: 57, skus: 2500, credits: 2500, blurb: "Continuous enrichment plus controlled experiments.", popular: true, url: process.env.NEXT_PUBLIC_SELAR_GROWTH_URL || "https://selar.com/57plan?currency=USD",
    features: ["Up to 2,500 products", "2,500 enrichment credits / month", "A/B experiment tracker", "Conversational attributes & Q&A", "Priority support"] },
  { id: "scale", name: "Scale", price: 97, skus: 10000, credits: 10000, blurb: "For large catalogs and multi-surface teams.", url: process.env.NEXT_PUBLIC_SELAR_SCALE_URL || "https://selar.com/97plan?currency=USD",
    features: ["Up to 10,000 products", "10,000 enrichment credits / month", "All surfaces: Google, Meta, AI, onsite", "Gap analysis & trend terms", "Dedicated onboarding"] },
];
export const FREE = { name: "Free trial", skus: 50, credits: 50 };
