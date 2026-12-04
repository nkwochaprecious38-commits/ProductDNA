import { getAccount, SetupNotice } from "@/lib/account";
import { PLANS } from "@/lib/plans";
import BillingActions from "@/components/app/BillingActions";
export default async function Page() {
  const { sb, profile, schemaMissing, plan } = await getAccount(); if (schemaMissing) return <SetupNotice />;
  const { data: reqs } = await sb.from("pdna_subscription_requests").select("*").order("created_at", { ascending: false }).limit(5);
  const status = profile?.plan_status ?? "none"; const used = profile?.credits_used ?? 0;
  return (
    <div className="max-w-5xl space-y-8">
      <h1 className="font-serif text-3xl font-bold">Billing & usage</h1>
      <div className="card"><p className="eyebrow">Current plan</p><p className="mt-1 font-serif text-3xl font-bold">{plan.name}</p>
        <p className="text-sm text-slate-500">Status: {status === "active" ? "Active" : status === "pending" ? "Payment awaiting verification" : status === "cancelled" ? "Cancelled" : "Free trial"}</p>
        <div className="mt-4"><div className="mb-1 flex justify-between text-sm"><span>Credits used</span><b>{used} / {plan.credits}</b></div><div className="h-2.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, used / plan.credits * 100)}%` }} /></div></div></div>
      <BillingActions plans={PLANS.map(({ id, name, price, features, url, popular }) => ({ id, name, price, features, url, popular }))} current={status === "active" ? profile?.plan : null} />
      {reqs && reqs.length > 0 && <div className="card"><h2 className="font-serif text-xl font-bold">Checkout history</h2><ul className="mt-3 divide-y text-sm">{reqs.map((r) => <li key={r.id} className="flex justify-between py-2"><span className="capitalize">{r.plan} plan</span><span className="text-slate-500">{new Date(r.created_at).toLocaleDateString()} · {r.status}</span></li>)}</ul></div>}
      <p className="text-xs text-slate-500">Paying on Selar does not activate your plan instantly. We activate it after the payment is confirmed (via a verified webhook or manual review), so it may take a little while. Contact support with your Selar receipt if it takes too long.</p>
    </div>
  );
}
