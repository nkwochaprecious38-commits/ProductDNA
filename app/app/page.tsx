import Link from "next/link";
import { getAccount, SetupNotice } from "@/lib/account";
import { scoreProduct } from "@/lib/scoring";
export default async function Page() {
  const { sb, user, profile, schemaMissing, plan } = await getAccount();
  if (schemaMissing) return <><h1 className="font-serif text-3xl font-bold">Welcome</h1><div className="mt-6"><SetupNotice /></div></>;
  const { data: products } = await sb.from("pdna_products").select("*");
  const list = products || [];
  const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0);
  const before = avg(list.map((p) => p.score_before ?? scoreProduct(p).total));
  const enriched = list.filter((p) => p.enriched); const after = avg(enriched.map((p) => p.score_after ?? 0));
  const gaps = list.reduce((a, p) => { const s = scoreProduct(p).parts; return { attributes: a.attributes + s.attributes, description: a.description + s.description, useCases: a.useCases + s.useCases, qa: a.qa + s.qa }; }, { attributes: 0, description: 0, useCases: 0, qa: 0 });
  const max = { attributes: 30, description: 20, useCases: 15, qa: 10 }; const n = Math.max(list.length, 1);
  const used = profile?.credits_used ?? 0;
  return (
    <div className="max-w-5xl space-y-8">
      <div><h1 className="font-serif text-3xl font-bold">Hi{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""} 👋</h1><p className="text-slate-500">{user.email}</p></div>
      {list.length === 0 && <div className="card"><h2 className="font-serif text-xl font-bold">Start with your catalog</h2><p className="mt-2 text-slate-600">Import a CSV of your products to get a product intelligence score and gap report.</p><Link href="/app/catalog" className="btn-primary mt-4">Import products</Link></div>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[["Products", String(list.length)], ["Avg score (original)", `${before}/100`], ["Avg score (enriched)", enriched.length ? `${after}/100` : "—"], ["Credits used", `${used} / ${plan.credits}`]].map(([l, v]) => <div key={l} className="card"><p className="text-xs text-slate-500">{l}</p><p className="mt-1 font-serif text-3xl font-bold">{v}</p></div>)}
      </div>
      {list.length > 0 && <div className="card"><h2 className="font-serif text-xl font-bold">Top gaps across your catalog</h2><p className="mb-4 text-sm text-slate-500">Share of the maximum score reached per dimension (lower = bigger gap).</p>
        {(Object.keys(max) as (keyof typeof max)[]).map((k) => { const pct = Math.round(gaps[k] / n / max[k] * 100); return <div key={k} className="mb-3"><div className="mb-1 flex justify-between text-sm"><span className="capitalize">{k.replace("useCases", "use cases")}</span><b>{pct}%</b></div><div className="h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} /></div></div>; })}</div>}
      <p className="text-sm text-slate-500">Plan: <b>{plan.name}</b> · <Link href="/app/billing" className="text-brand font-semibold">Manage billing</Link></p>
    </div>
  );
}
