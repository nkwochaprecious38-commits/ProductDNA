import Link from "next/link";
import { notFound } from "next/navigation";
import { PAGES } from "@/lib/content";
export function generateStaticParams() { return PAGES.map((p) => ({ slug: p.slug.split("/") })); }
export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params; const p = PAGES.find((x) => x.slug === slug.join("/")); if (!p) notFound();
  const legal = p.eyebrow === "Legal";
  return (
    <>
      <section className="hero-grad"><div className="mx-auto max-w-4xl px-5 py-20 text-center"><p className="eyebrow">{p.eyebrow}</p><h1 className="mt-3 text-4xl font-bold sm:text-5xl">{p.title}</h1><p className="mx-auto mt-5 max-w-2xl text-lg">{p.lead}</p>
        {!legal && <div className="mt-8 flex justify-center gap-4"><Link href="/free-feed-audit" className="btn-primary">Free Feed Audit</Link><Link href="/book-a-demo" className="btn-ghost">Book a Demo →</Link></div>}</div></section>
      {p.stats && <section className="mx-auto -mt-8 max-w-3xl px-5">{p.stats.map((s) => <div key={s.v} className="card text-center"><p className="font-serif text-5xl font-bold text-brand">{s.v}</p><p className="mt-1 text-sm text-slate-500">{s.l}</p></div>)}</section>}
      <section className="mx-auto max-w-5xl px-5 py-16"><div className={legal ? "space-y-8" : "grid gap-6 md:grid-cols-2"}>
        {p.blocks.map((b) => <div key={b.h} className={legal ? "" : "card"}><h2 className="font-serif text-2xl font-bold">{b.h}</h2><p className="mt-3 text-slate-600">{b.p}</p></div>)}</div></section>
      {!legal && <section className="sage-grad py-16 text-center"><h2 className="h2 mx-auto max-w-2xl">Ready to see your product intelligence score?</h2><Link href="/signup" className="btn-primary mt-6">Start free trial</Link></section>}
    </>
  );
}
