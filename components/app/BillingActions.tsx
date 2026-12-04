"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase/client";
type P = { id: string; name: string; price: number; features: string[]; url: string; popular?: boolean };
export default function BillingActions({ plans, current }: { plans: P[]; current: string | null | undefined }) {
  const [busy, setBusy] = useState("");
  async function go(p: P) {
    setBusy(p.id);
    const { data: { user } } = await supabaseBrowser().auth.getUser();
    // Log the intent only. Plan activation happens after verified payment confirmation, never from this click.
    await supabaseBrowser().from("pdna_subscription_requests").insert({ user_id: user!.id, plan: p.id, status: "pending" });
    window.open(`${p.url}${p.url.includes("?") ? "&" : "?"}email=${encodeURIComponent(user!.email || "")}`, "_blank", "noopener");
    setBusy("");
  }
  return (
    <div className="grid gap-4 md:grid-cols-3">{plans.map((p) => (
      <div key={p.id} className={`card flex flex-col ${p.popular ? "ring-2 ring-brand" : ""}`}><h3 className="font-serif text-xl font-bold">{p.name}</h3><p className="my-3 font-serif text-4xl font-bold">${p.price}<span className="text-sm font-normal text-slate-500">/mo</span></p>
        <ul className="mb-5 flex-1 space-y-1.5 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check size={15} className="mt-0.5 text-green-600" />{f}</li>)}</ul>
        <button disabled={current === p.id || !!busy} onClick={() => go(p)} className="btn-primary">{current === p.id ? "Current plan" : busy === p.id ? "Opening…" : `Upgrade to ${p.name}`}</button></div>))}</div>
  );
}
