import { supabaseServer } from "./supabase/server";
import { FREE, PLANS } from "./plans";
export async function getAccount() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const { data: profile, error } = await sb.from("pdna_profiles").select("*").eq("id", user!.id).maybeSingle();
  const schemaMissing = !!error && /does not exist|schema cache|relation/i.test(error.message);
  const active = profile?.plan_status === "active" ? PLANS.find((p) => p.id === profile.plan) : undefined;
  return { sb, user: user!, profile, schemaMissing, plan: active ? { name: active.name, credits: active.credits, skus: active.skus } : { name: FREE.name, credits: FREE.credits, skus: FREE.skus } };
}
export const SetupNotice = () => (
  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900"><b>Database setup needed.</b> Run <code>supabase/migrations/001_schema.sql</code> in your Supabase SQL Editor once, then refresh.</div>
);
