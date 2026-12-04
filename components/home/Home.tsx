import Link from "next/link";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { BeforeAfter, Measurement, FaqList } from "./Interactive";
import { FAQS } from "@/lib/content";

const SURFACES = ["Google Ads", "Meta Ads", "Gemini", "ChatGPT", "Claude", "AI Overview", "Onsite Search", "Amazon"];
const STATS = [["Google Shopping", "+28%", "Apparel brand revenue lift in a matched-spend A/B test of enriched vs existing feed.", "Illustrative benchmark"], ["Meta Advantage+", "+21.4%", "Footwear retailer ROAS lift at near-identical spend, validated against a holdout.", "Illustrative benchmark"], ["AI discovery", "#1", "Target outcome: ranked first in AI-assistant recommendations for a category query.", "Illustrative benchmark"], ["Onsite search", "+28.3%", "Luxury brand onsite revenue lift from richer attributes in a significance-tested A/B.", "Illustrative benchmark"]];
const PERSONAS = [["Head of E-commerce", "“I need product content that scales without a copy team, and numbers I can defend.”"], ["Performance marketer", "“Better feed data should show up in ROAS. Show me the control.”"], ["Merchandising lead", "“Fill the attributes our filters rely on, and let me review before it ships.”"], ["Agency strategist", "“Audit a prospect's feed in minutes and walk in with real gaps.”"]];

export default function Home() {
  return (
    <>
      <section className="hero-grad">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:py-20">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 rounded-lg bg-white/80 px-3 py-1.5 text-xs font-semibold shadow"><span className="rounded bg-indigo-100 px-1.5 py-0.5 text-brand">NEW</span>Introducing ProductDNA Intelligence</span>
            <h1 className="mt-6 text-5xl font-bold leading-[1.1] sm:text-[3.4rem] lg:text-[3.5rem]">AI can't recommend what it can't understand.</h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed">ProductDNA makes your products understandable to search engines, ad platforms and AI agents that decide what shoppers see.</p>
            <p className="mt-4 max-w-md text-xl leading-relaxed text-slate-500">The product intelligence engine for AI commerce.</p>
            <div className="mt-8 flex flex-wrap items-center gap-6"><Link href="/free-feed-audit" className="btn-primary px-8 py-4">Free Feed Audit</Link><Link href="/book-a-demo" className="btn-ghost">Book a Demo <ArrowRight size={14} /></Link></div>
          </div>
          <div className="reveal rounded-3xl bg-white shadow-card" style={{ animationDelay: ".15s" }}>
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><img src="/logo.png" alt="" className="h-7" /><span className="text-sm font-semibold">ProductDNA Agent</span><span className="flex items-center gap-1.5 text-xs text-slate-500"><span className="h-2 w-2 rounded-full bg-indigo-400" />Working…</span></div>
            <div className="space-y-4 bg-slate-50/60 p-5">
              <p className="flex items-center gap-2 text-sm font-semibold"><span className="grid h-6 w-6 place-items-center rounded-full bg-green-600 text-white"><Check size={14} /></span>Scanning 14,200 SKUs…</p>
              <div className="rounded-2xl border border-slate-100 bg-white p-4"><p className="text-sm font-semibold">Current Product Intelligence Score</p>
                <div className="mt-3 flex items-center gap-4"><div className="h-2.5 flex-1 rounded-full bg-slate-100"><div className="h-full w-[41%] rounded-full bg-accent" /></div><span className="font-serif text-3xl font-bold text-accent">41<span className="text-sm text-slate-400">/100</span></span></div></div>
              <div className="rounded-2xl border border-slate-100 bg-white p-4 text-sm"><p className="mb-3 font-semibold">Top gaps</p>
                {[["Attributes", 33], ["Use cases", 11], ["Trending terms", 8]].map(([n, v]) => <div key={n} className="mb-2 flex items-center gap-3"><span className="w-28">{n}</span><div className="h-1.5 flex-1 rounded-full bg-slate-100"><div className="h-full rounded-full bg-accent" style={{ width: `${v}%` }} /></div><b className="w-9 text-right text-accent">{v}%</b></div>)}
                <div className="flex justify-between"><span>Product details</span><b className="text-accent">Low</b></div><div className="mt-2 flex justify-between"><span>Q&A</span><b className="text-accent">None</b></div></div>
            </div>
            <div className="flex items-center gap-3 border-t border-slate-100 p-4"><div className="flex-1 rounded-full border border-slate-200 px-4 py-2.5 text-sm text-slate-400">Type here to ask</div><div className="grid h-10 w-10 place-items-center rounded-full bg-indigo-300 text-white"><ArrowRight size={16} className="-rotate-90" /></div></div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100 py-14"><p className="eyebrow text-center">Built for teams selling across every AI-mediated surface</p>
        <div className="mx-auto mt-8 flex max-w-5xl flex-wrap justify-center gap-x-10 gap-y-4 px-5 font-serif text-xl font-semibold text-slate-400">{SURFACES.map((s) => <span key={s}>{s}</span>)}</div></section>

      <section className="py-20"><div className="mx-auto max-w-6xl px-5"><div className="mx-auto max-w-3xl text-center"><p className="eyebrow">The shift</p><h2 className="h2 mt-3">Today, your customer is shopping across every AI surface.</h2>
        <p className="mt-4 text-lg text-slate-600">Shoppers describe what they want in plain language. Search engines, assistants and ad systems answer using whatever product data they can read, and thin data loses.</p></div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="card"><p className="eyebrow">Google Shopping</p><p className="mt-3 rounded-full border border-slate-200 px-4 py-2.5 text-sm">wide-leg but flattering sweatpants, not frumpy</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">{["High Rise", "Drawstring", "Cotton", "Petite", "With Pockets", "Ankle"].map((c) => <span key={c} className="rounded-full bg-slate-100 px-3 py-1">{c}</span>)}</div>
            <p className="mt-4 text-sm text-slate-500">Filters only work when products carry the attributes behind them.</p></div>
          <div className="card"><p className="eyebrow flex items-center gap-1"><Sparkles size={13} />Ask an AI assistant</p><p className="mt-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm">What can I help you with today?</p>
            <p className="mt-3 rounded-2xl bg-indigo-50 px-4 py-3 text-sm">Wide-leg sweatpants with a high rise, in a soft cotton fleece, that dress up for travel…</p><p className="mt-4 text-sm text-slate-500">Assistants recommend what they can read, match and quote.</p></div></div></div></section>

      <section className="bg-slate-50 py-20"><div className="mx-auto max-w-6xl px-5"><div className="mx-auto mb-10 max-w-3xl text-center"><p className="eyebrow">Product enrichment</p><h2 className="h2 mt-3">See one product, before and after.</h2><p className="mt-4 text-lg text-slate-600">Flip the toggle: the same SKU, scored and enriched into structured, complete data.</p></div><BeforeAfter /></div></section>

      <section className="py-20"><div className="mx-auto max-w-6xl px-5"><div className="mx-auto mb-10 max-w-3xl text-center"><p className="eyebrow">Agent-ready payload · PDP enrichment</p><h2 className="h2 mt-3">AI can't recommend what it can't read.</h2><p className="mt-4 text-lg text-slate-600">Left: what an agent can pull from a typical product page today, mostly blanks. Right: the same product as a resolvable, validated payload an AI surface can match and act on.</p></div>
        <div className="grid gap-6 md:grid-cols-2">
          <pre className="overflow-auto rounded-2xl bg-slate-900 p-6 text-xs leading-6 text-slate-300"><span className="mb-3 block font-sans text-[11px] font-bold uppercase tracking-widest text-orange-300">Not optimized</span>{`{\n  "name": "Wide Leg Pant",\n  "color": null,\n  "material": null,\n  "fit": null,\n  "useCases": [],\n  "faq": []\n}`}</pre>
          <pre className="overflow-auto rounded-2xl bg-slate-900 p-6 text-xs leading-6 text-emerald-200"><span className="mb-3 block font-sans text-[11px] font-bold uppercase tracking-widest text-emerald-300">Agent optimized</span>{`{\n  "name": "Wide-Leg Cotton Sweatpants, Blue Heather",\n  "color": "blue heather",\n  "material": "cotton fleece",\n  "fit": "wide leg, high rise",\n  "useCases": ["travel", "lounge", "errands"],\n  "faq": [{ "q": "Are they petite friendly?", "a": "…" }]\n}`}</pre></div></div></section>

      <section className="bg-slate-50 py-20"><div className="mx-auto max-w-6xl px-5"><div className="mx-auto mb-10 max-w-3xl text-center"><p className="eyebrow">Measurement</p><h2 className="h2 mt-3">Measure the difference.</h2><p className="mt-4 text-lg text-slate-600">Find the search terms that matter for each product, see the gaps by shopping occasion, and run the experiments that prove the lift.</p></div><Measurement /></div></section>

      <section className="py-20"><div className="mx-auto max-w-6xl px-5"><div className="mx-auto mb-10 max-w-3xl text-center"><p className="eyebrow">Measuring performance</p><h2 className="h2 mt-3">The numbers are the story.</h2><p className="mt-4 text-lg text-slate-600">ProductDNA is built for performance teams that need results they can defend, with controlled experiments and validated outcomes.</p></div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{STATS.map(([s, v, d, n]) => <div key={s} className="card"><p className="eyebrow">{s}</p><p className="my-3 font-serif text-5xl font-bold text-brand">{v}</p><p className="text-sm text-slate-600">{d}</p><p className="mt-3 text-xs text-slate-400">{n}</p></div>)}</div></div></section>

      <section className="bg-slate-50 py-20"><div className="mx-auto max-w-6xl px-5 text-center"><p className="eyebrow">One engine, every AI-mediated surface</p><h2 className="h2 mx-auto mt-3 max-w-3xl">Make your products legible wherever AI sells.</h2>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-600">ProductDNA enriches, evaluates and republishes product data across paid, organic, onsite and agentic surfaces, including Google, Meta, LLMs and retailer-owned systems.</p>
        <div className="mt-12 grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
          <div className="card text-left"><p className="font-semibold">Catalog & performance signals</p><p className="mt-1 text-sm text-slate-500">CSV imports, attributes, search terms and experiment results flow in.</p></div>
          <div className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-brand p-4 text-center text-sm font-semibold text-white shadow-card">Always-on product intelligence</div>
          <div className="grid grid-cols-2 gap-3">{SURFACES.map((s) => <div key={s} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium">{s}<Check size={16} className="text-green-600" /></div>)}</div></div></div></section>

      <section id="testimonials" className="sage-grad py-20"><div className="mx-auto max-w-6xl px-5"><div className="mb-10 max-w-3xl"><p className="eyebrow">Who it's for</p><h2 className="h2 mt-3">Built for the teams building for AI commerce.</h2></div>
        <div className="grid gap-6 md:grid-cols-2">{PERSONAS.map(([r, q]) => <figure key={r} className="rounded-2xl bg-white/80 p-8 shadow-card"><blockquote className="font-serif text-xl leading-relaxed">{q}</blockquote><figcaption className="mt-4 text-sm font-semibold text-slate-500">{r} · the need we design for</figcaption></figure>)}</div></div></section>

      <section className="py-20"><div className="mx-auto max-w-4xl px-5 text-center"><p className="eyebrow">Get started</p><h2 className="h2 mt-3">Start with your product feed. Expand across every AI-mediated surface.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">Create a free account and import up to 50 products. ProductDNA scores your intelligence gaps and shows where richer, AI-ready attributes can improve visibility, conversion and ROAS, without replacing the tools your team already uses.</p>
        <Link href="/free-feed-audit" className="btn-primary mt-8 px-8 py-4">Free Feed Audit</Link></div></section>

      <section className="bg-slate-50 py-20"><div className="mx-auto max-w-6xl px-5"><h2 className="h2 mb-10 text-center">Frequently asked questions</h2><FaqList items={FAQS} /></div></section>
    </>
  );
}
