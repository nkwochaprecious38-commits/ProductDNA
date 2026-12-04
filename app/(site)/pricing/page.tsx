import Link from "next/link";
import { Check } from "lucide-react";
import { PLANS, FREE } from "@/lib/plans";
import { FaqList } from "@/components/home/Interactive";
export const metadata = { title: "Pricing · ProductDNA" };
const PF = [["Can I try it first?", `Yes. Every account includes a free trial of ${FREE.skus} products and ${FREE.credits} credits.`], ["How do I pay?", "Plans are purchased securely through Selar. Your plan is activated once the payment is verified, which can take a short while."], ["What is a credit?", "One credit enriches one product once. Scoring and importing are free."], ["Can I change plans?", "Yes. Purchase a different plan at any time from the Billing page."]] as const;
export default function Page() {
  return (<>
    <section className="hero-grad"><div className="mx-auto max-w-4xl px-5 py-20 text-center"><p className="eyebrow">Pricing</p><h1 className="mt-3 text-4xl font-bold sm:text-5xl">Simple plans that scale with your catalog</h1><p className="mx-auto mt-5 max-w-2xl text-lg">Start free. Upgrade when you're ready to enrich more of the catalog.</p></div></section>
    <section className="mx-auto max-w-6xl px-5 py-16"><div className="grid gap-6 md:grid-cols-3">
      {PLANS.map((p) => <div key={p.id} className={`card flex flex-col ${p.popular ? "ring-2 ring-brand" : ""}`}>{p.popular && <span className="mb-3 w-fit rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">Most popular</span>}
        <h2 className="font-serif text-2xl font-bold">{p.name}</h2><p className="mt-1 text-sm text-slate-500">{p.blurb}</p>
        <p className="my-5"><span className="font-serif text-5xl font-bold">${p.price}</span><span className="text-slate-500"> / month</span></p>
        <ul className="mb-6 flex-1 space-y-2 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-green-600" />{f}</li>)}</ul>
        <Link href={`/signup?plan=${p.id}`} className="btn-primary">Get {p.name}</Link></div>)}</div>
      <p className="mt-6 text-center text-sm text-slate-500">All paid plans are billed through Selar. Sign in and choose a plan on the Billing page to check out.</p></section>
    <section className="bg-slate-50 py-16"><div className="mx-auto max-w-6xl px-5"><h2 className="h2 mb-8 text-center">Pricing questions</h2><FaqList items={PF} /></div></section></>);
}
