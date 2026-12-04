"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Papa from "papaparse";
import { supabaseBrowser } from "@/lib/supabase/client";
import { scoreProduct } from "@/lib/scoring";

type Row = { id: string; sku: string; title: string; brand: string | null; category: string | null; description: string | null; attributes: Record<string, string>; enriched: any; score_before: number | null; score_after: number | null };
const KEYS = ["color", "material", "size", "fit", "style", "pattern", "occasion", "season"];

export default function Catalog({ initial, skuLimit }: { initial: Row[]; skuLimit: number }) {
  const router = useRouter(); const file = useRef<HTMLInputElement>(null);
  const [rows, setRows] = useState<Row[]>(initial); const [sel, setSel] = useState<Set<string>>(new Set());
  const [msg, setMsg] = useState<{ t: "ok" | "err"; s: string } | null>(null); const [busy, setBusy] = useState(false); const [open, setOpen] = useState<Row | null>(null);

  async function reload() { const { data } = await supabaseBrowser().from("pdna_products").select("*").order("created_at", { ascending: false }).limit(500); setRows((data as Row[]) || []); router.refresh(); }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f) return; if (f.size > 5_000_000) return setMsg({ t: "err", s: "File too large (max 5 MB)." });
    Papa.parse<Record<string, string>>(f, { header: true, skipEmptyLines: true, transformHeader: (h) => h.trim().toLowerCase(), complete: async (res) => {
      setBusy(true); setMsg(null);
      const { data: { user } } = await supabaseBrowser().auth.getUser();
      const out = res.data.map((r) => ({ user_id: user!.id, sku: (r.sku || r.id || "").trim(), title: (r.title || r.name || "").trim(), brand: r.brand || null, category: r.category || r.product_type || null, description: r.description || null,
        attributes: Object.fromEntries(KEYS.filter((k) => r[k]).map((k) => [k, r[k]])) })).filter((r) => r.sku && r.title);
      if (!out.length) { setBusy(false); return setMsg({ t: "err", s: "No valid rows. Your CSV needs at least 'sku' and 'title' columns." }); }
      const remaining = skuLimit - rows.length;
      if (remaining <= 0) { setBusy(false); return setMsg({ t: "err", s: `You've reached your plan's ${skuLimit}-product limit. Upgrade on the Billing page.` }); }
      const batch = out.slice(0, remaining);
      const { error } = await supabaseBrowser().from("pdna_products").upsert(batch, { onConflict: "user_id,sku" });
      setBusy(false); if (error) return setMsg({ t: "err", s: error.message });
      setMsg({ t: "ok", s: `Imported ${batch.length} product${batch.length === 1 ? "" : "s"}${batch.length < out.length ? ` (${out.length - batch.length} skipped by plan limit)` : ""}.` }); if (file.current) file.current.value = ""; reload();
    }, error: (er) => setMsg({ t: "err", s: er.message }) });
  }

  async function enrich() {
    setBusy(true); setMsg(null);
    const r = await fetch("/api/enrich", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ids: [...sel].slice(0, 25) }) });
    const j = await r.json().catch(() => ({})); setBusy(false);
    if (!r.ok) return setMsg({ t: "err", s: j.error || "Enrichment failed." });
    const rules = j.results.filter((x: any) => x.source === "rules").length;
    setMsg({ t: "ok", s: `Enriched ${j.results.length} product(s). ${j.creditsLeft} credits left.${!j.aiConfigured ? " Note: no Gemini key configured, so the rules-based engine was used." : rules ? ` ${rules} used the rules fallback.` : ""}` }); setSel(new Set()); reload();
  }
  function exportCsv() {
    const data = rows.map((r) => ({ sku: r.sku, title: r.enriched?.title || r.title, brand: r.brand, category: r.category, description: r.enriched?.description || r.description, ...r.attributes, ...(r.enriched?.attributes || {}), use_cases: (r.enriched?.use_cases || []).join("; "), search_terms: (r.enriched?.search_terms || []).join("; "), score_before: r.score_before, score_after: r.score_after }));
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([Papa.unparse(data)], { type: "text/csv" })); a.download = "productdna-export.csv"; a.click();
  }
  async function del() { if (!confirm(`Delete ${sel.size} product(s)?`)) return; await supabaseBrowser().from("pdna_products").delete().in("id", [...sel]); setSel(new Set()); reload(); }
  const toggle = (id: string) => { const n = new Set(sel); n.has(id) ? n.delete(id) : n.add(id); setSel(n); };

  return (
    <div className="max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><h1 className="font-serif text-3xl font-bold">Catalog</h1><p className="text-slate-500">Import products, score them, and enrich up to 25 at a time.</p></div>
        <div className="flex flex-wrap gap-2"><input ref={file} type="file" accept=".csv" onChange={onFile} className="hidden" />
          <button onClick={() => file.current?.click()} disabled={busy} className="btn-primary">Import CSV</button>
          <button onClick={exportCsv} disabled={!rows.length} className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold disabled:opacity-50">Export CSV</button></div></div>
      <p className="text-xs text-slate-500">CSV columns: <code>sku, title</code> (required), <code>brand, category, description, color, material, size, fit, style, pattern, occasion, season</code>.</p>
      {msg && <p role={msg.t === "err" ? "alert" : "status"} className={`rounded-xl p-4 text-sm ${msg.t === "ok" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>{msg.s}</p>}
      {sel.size > 0 && <div className="flex items-center gap-3 rounded-xl bg-indigo-50 p-3 text-sm"><b>{sel.size} selected</b><button onClick={enrich} disabled={busy} className="rounded-lg bg-brand px-4 py-2 font-semibold text-white">{busy ? "Enriching…" : `Enrich (${Math.min(sel.size, 25)} credits)`}</button><button onClick={del} className="font-semibold text-red-600">Delete</button></div>}
      {rows.length === 0 ? <div className="card text-center text-slate-500">No products yet. Import a CSV to begin.</div> :
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="w-full text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="p-3"><input type="checkbox" aria-label="Select all" checked={sel.size === Math.min(rows.length, 25) && rows.length > 0} onChange={(e) => setSel(e.target.checked ? new Set(rows.slice(0, 25).map((r) => r.id)) : new Set())} /></th><th>SKU</th><th>Title</th><th>Category</th><th>Score</th><th>Status</th></tr></thead>
          <tbody>{rows.map((r) => { const s = r.score_before ?? scoreProduct(r).total; return (
            <tr key={r.id} className="border-t border-slate-100 hover:bg-slate-50"><td className="p-3"><input type="checkbox" aria-label={`Select ${r.sku}`} checked={sel.has(r.id)} onChange={() => toggle(r.id)} /></td><td className="font-mono text-xs">{r.sku}</td>
              <td><button onClick={() => setOpen(r)} className="text-left font-medium hover:text-brand">{r.title}</button></td><td className="text-slate-500">{r.category || "—"}</td>
              <td>{s}{r.score_after != null && <span className="font-semibold text-green-700"> → {r.score_after}</span>}</td><td>{r.enriched ? <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">Enriched · {r.enriched.source}</span> : <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">Original</span>}</td></tr>); })}</tbody></table></div>}
      {open && <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={() => setOpen(null)}><div className="max-h-[85vh] w-full max-w-2xl overflow-auto rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between"><h2 className="font-serif text-2xl font-bold">{open.enriched?.title || open.title}</h2><button onClick={() => setOpen(null)} aria-label="Close">✕</button></div>
        <p className="mt-1 text-xs text-slate-500">SKU {open.sku} · original: {open.title}</p>
        {open.enriched ? <div className="mt-4 space-y-3 text-sm"><p>{open.enriched.description}</p>
          <div><b>Attributes</b><div className="mt-1 flex flex-wrap gap-2">{Object.entries(open.enriched.attributes || {}).map(([k, v]) => <span key={k} className="rounded-full bg-slate-100 px-3 py-1">{k}: {String(v)}</span>)}</div></div>
          <div><b>Use cases:</b> {(open.enriched.use_cases || []).join(", ") || "—"}</div><div><b>Search terms:</b> {(open.enriched.search_terms || []).join(", ") || "—"}</div>
          <div><b>Q&A</b>{(open.enriched.qa || []).map((x: any, i: number) => <p key={i} className="mt-1"><i>{x.q}</i> {x.a}</p>)}</div></div> : <p className="mt-4 text-sm text-slate-600">Not enriched yet. Select this product in the table and click Enrich.</p>}
      </div></div>}
    </div>
  );
}
