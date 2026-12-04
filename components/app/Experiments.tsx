"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";

type Ex = { id: string; name: string; surface: string; metric: string; control_value: number; variant_value: number; control_n: number; variant_n: number; notes: string | null };
// Deterministic statistics. Conversion-style metrics use a two-proportion z-test; otherwise lift only.
export function analyze(e: { control_value: number; variant_value: number; control_n: number; variant_n: number; metric: string }) {
  const lift = e.control_value ? ((e.variant_value - e.control_value) / e.control_value) * 100 : null;
  let p: number | null = null;
  if (e.metric === "conversion" && e.control_n > 0 && e.variant_n > 0 && e.control_value <= 1 && e.variant_value <= 1) {
    const p1 = e.control_value, p2 = e.variant_value, pp = (p1 * e.control_n + p2 * e.variant_n) / (e.control_n + e.variant_n);
    const se = Math.sqrt(pp * (1 - pp) * (1 / e.control_n + 1 / e.variant_n));
    if (se > 0) { const z = Math.abs(p2 - p1) / se; p = 2 * (1 - cdf(z)); }
  }
  return { lift, p };
}
function cdf(z: number) { const t = 1 / (1 + 0.2316419 * z), d = 0.3989423 * Math.exp(-z * z / 2); return 1 - d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); }

export default function Experiments({ initial }: { initial: Ex[] }) {
  const router = useRouter();
  const [f, setF] = useState({ name: "", surface: "Google Shopping", metric: "revenue", control_value: "", variant_value: "", control_n: "", variant_n: "", notes: "" });
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  async function add(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    const cv = Number(f.control_value), vv = Number(f.variant_value);
    if (!f.name.trim() || !isFinite(cv) || !isFinite(vv) || f.control_value === "" || f.variant_value === "") return setErr("Name, control value and variant value are required.");
    setBusy(true); const { data: { user } } = await supabaseBrowser().auth.getUser();
    const { error } = await supabaseBrowser().from("pdna_experiments").insert({ user_id: user!.id, name: f.name.trim(), surface: f.surface, metric: f.metric, control_value: cv, variant_value: vv, control_n: Number(f.control_n) || 0, variant_n: Number(f.variant_n) || 0, notes: f.notes || null });
    setBusy(false); if (error) return setErr(error.message);
    setF({ ...f, name: "", control_value: "", variant_value: "", control_n: "", variant_n: "", notes: "" }); router.refresh(); setTimeout(() => location.reload(), 50);
  }
  async function del(id: string) { await supabaseBrowser().from("pdna_experiments").delete().eq("id", id); location.reload(); }
  return (
    <div className="max-w-5xl space-y-6">
      <div><h1 className="font-serif text-3xl font-bold">Experiments</h1><p className="text-slate-500">Record control vs. enriched results. Lift is computed for you; conversion metrics also get a significance check.</p></div>
      <form onSubmit={add} className="card grid gap-3 sm:grid-cols-2">
        <input className="field sm:col-span-2" placeholder="Experiment name" value={f.name} onChange={set("name")} required />
        <select className="field" value={f.surface} onChange={set("surface")}>{["Google Shopping", "Meta Advantage+", "AI discovery", "Onsite search"].map((s) => <option key={s}>{s}</option>)}</select>
        <select className="field" value={f.metric} onChange={set("metric")}><option value="revenue">Revenue</option><option value="roas">ROAS</option><option value="conversion">Conversion rate (0–1)</option></select>
        <input className="field" type="number" step="any" placeholder="Control value" value={f.control_value} onChange={set("control_value")} />
        <input className="field" type="number" step="any" placeholder="Variant (enriched) value" value={f.variant_value} onChange={set("variant_value")} />
        <input className="field" type="number" placeholder="Control sample size (optional)" value={f.control_n} onChange={set("control_n")} />
        <input className="field" type="number" placeholder="Variant sample size (optional)" value={f.variant_n} onChange={set("variant_n")} />
        {err && <p role="alert" className="text-sm text-red-600 sm:col-span-2">{err}</p>}
        <button disabled={busy} className="btn-primary sm:col-span-2">{busy ? "Saving…" : "Log experiment"}</button>
      </form>
      <div className="grid gap-4 md:grid-cols-2">{initial.length === 0 && <p className="text-slate-500">No experiments logged yet.</p>}
        {initial.map((x) => { const a = analyze(x); return (
          <div key={x.id} className="card"><div className="flex justify-between"><div><p className="eyebrow">{x.surface} · {x.metric}</p><h3 className="mt-1 font-serif text-xl font-bold">{x.name}</h3></div><button onClick={() => del(x.id)} className="text-xs text-slate-400 hover:text-red-600">Delete</button></div>
            <p className={`mt-3 font-serif text-4xl font-bold ${a.lift != null && a.lift >= 0 ? "text-green-700" : "text-red-600"}`}>{a.lift == null ? "n/a" : `${a.lift >= 0 ? "+" : ""}${a.lift.toFixed(1)}%`}</p>
            <p className="text-sm text-slate-500">Control {x.control_value} → Variant {x.variant_value}</p>
            <p className="mt-2 text-xs text-slate-500">{a.p == null ? "Significance not computed (needs conversion rates and sample sizes)." : a.p < 0.05 ? `Statistically significant (p = ${a.p.toFixed(3)}).` : `Not yet significant (p = ${a.p.toFixed(3)}).`}</p></div>); })}</div>
    </div>
  );
}
