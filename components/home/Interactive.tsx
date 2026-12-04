"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function BeforeAfter() {
  const [on, setOn] = useState(true);
  const before = [["Title", "Wide Leg Pant", "Weak"], ["Color", "—", "Missing"], ["Material", "—", "Missing"], ["Fit", "—", "Missing"], ["Occasion", "—", "Missing"], ["Q&A", "None", "None"]];
  const after = [["Title", "Wide-Leg Cotton Sweatpants, Blue Heather, High Rise", "Strong"], ["Color", "Blue heather", "Added"], ["Material", "Cotton fleece", "Added"], ["Fit", "Wide leg, high rise", "Added"], ["Occasion", "Lounge, travel, errands", "Added"], ["Q&A", "3 shopper questions answered", "Added"]];
  const rows = on ? after : before; const score = on ? 88 : 41;
  return (
    <div className="card mx-auto max-w-3xl">
      <div className="mb-5 flex items-center justify-between">
        <div><p className="text-sm font-semibold">Esso Wideleg Pant — Blue Heather</p><p className="text-xs text-slate-500">SKU CV933-IMXAQ · Pants</p></div>
        <div className="flex rounded-full bg-slate-100 p-1 text-sm font-medium">
          <button onClick={() => setOn(false)} className={`rounded-full px-4 py-1.5 ${!on ? "bg-white shadow" : "text-slate-500"}`}>Original</button>
          <button onClick={() => setOn(true)} className={`rounded-full px-4 py-1.5 ${on ? "bg-brand text-white shadow" : "text-slate-500"}`}>Enriched</button>
        </div>
      </div>
      <div className="mb-5"><div className="mb-1 flex justify-between text-sm"><span className="font-semibold">Product intelligence score</span><span className="font-serif text-xl font-bold text-accent">{score}<span className="text-sm text-slate-400">/100</span></span></div>
        <div className="h-2.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-accent transition-all duration-700" style={{ width: `${score}%` }} /></div></div>
      <ul className="divide-y divide-slate-100 text-sm">{rows.map(([k, v, s]) => (
        <li key={k} className="flex items-center justify-between gap-4 py-2.5"><span className="w-24 shrink-0 text-slate-500">{k}</span><span className="flex-1">{v}</span>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${on ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>{s}</span></li>))}</ul>
    </div>
  );
}

export function Measurement() {
  const tabs = ["AI Performance", "Gap Analysis", "A/B Test Experimentation"]; const [t, setT] = useState(0);
  const terms = [["wide leg sweatpants", "74,000", "12%", "3"], ["petite sweatpants", "33,100", "8%", "5"], ["high rise joggers", "49,500", "6%", "2"], ["lounge pants women", "60,500", "9%", "4"]];
  const gaps = [["Travel", 12, 64], ["Lounge", 28, 80], ["Workout", 9, 55], ["Errands", 6, 48]];
  return (
    <div className="card mx-auto max-w-4xl">
      <div className="mb-6 flex flex-wrap gap-2">{tabs.map((x, i) => <button key={x} onClick={() => setT(i)} className={`rounded-full px-4 py-2 text-sm font-semibold ${t === i ? "bg-brand text-white" : "bg-slate-100 text-slate-600"}`}>{x}</button>)}</div>
      {t === 0 && <div><p className="mb-3 text-sm text-slate-500">High-demand search terms woven into titles and descriptions (sample data)</p>
        <table className="w-full text-left text-sm"><thead className="text-xs uppercase text-slate-400"><tr><th className="py-2">Product term</th><th>Monthly searches</th><th>Impression share</th><th>Products</th></tr></thead>
          <tbody>{terms.map((r) => <tr key={r[0]} className="border-t border-slate-100">{r.map((c, i) => <td key={i} className="py-3 font-medium">{c}</td>)}</tr>)}</tbody></table></div>}
      {t === 1 && <div><p className="mb-4 text-sm text-slate-500">% of sample products tagged for each shopping occasion (sample data)</p>
        {gaps.map(([n, b, a]) => <div key={n as string} className="mb-3"><div className="mb-1 flex justify-between text-sm"><span>{n}</span><span className="text-slate-500">{b}% → <b className="text-green-700">{a}%</b></span></div>
          <div className="relative h-2.5 rounded-full bg-slate-100"><div className="absolute h-full rounded-full bg-green-500/40" style={{ width: `${a}%` }} /><div className="absolute h-full rounded-full bg-accent" style={{ width: `${b}%` }} /></div></div>)}</div>}
      {t === 2 && <div className="grid gap-4 sm:grid-cols-2">{[["Test A (Control)", "+0.0%", "slate"], ["Test B (Enriched)", "+12.4%", "green"]].map(([n, v, c]) => (
        <div key={n} className={`rounded-2xl p-6 ${c === "green" ? "bg-green-50" : "bg-slate-50"}`}><p className="text-sm text-slate-500">{n}</p><p className={`mt-2 font-serif text-4xl font-bold ${c === "green" ? "text-green-700" : ""}`}>{v}</p><p className="text-xs text-slate-500">uplift (sample data)</p></div>))}</div>}
    </div>
  );
}

export function FaqList({ items }: { items: readonly (readonly [string, string])[] }) {
  const [o, setO] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {items.map(([q, a], i) => (
        <div key={q}><button className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold" aria-expanded={o === i} onClick={() => setO(o === i ? null : i)}>{q}<ChevronDown className={`shrink-0 transition ${o === i ? "rotate-180" : ""}`} size={18} /></button>
          {o === i && <p className="px-6 pb-5 text-slate-600">{a}</p>}</div>))}
    </div>
  );
}
