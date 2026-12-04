import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
// Trusted payment confirmation. Requires SELAR_WEBHOOK_SECRET + SUPABASE_SERVICE_ROLE_KEY.
// NOTE: Selar's exact webhook payload must be confirmed in your Selar dashboard; this accepts
// { email, plan, status } with header x-webhook-secret. A redirect from Selar NEVER activates a plan.
export async function POST(req: Request) {
  const secret = process.env.SELAR_WEBHOOK_SECRET, svc = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !svc) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  if (req.headers.get("x-webhook-secret") !== secret) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const b = await req.json().catch(() => null) as { email?: string; plan?: string; status?: string } | null;
  if (!b?.email || !["starter", "growth", "scale"].includes(b.plan || "")) return NextResponse.json({ error: "Bad payload" }, { status: 400 });
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, svc);
  const { error } = await admin.from("pdna_profiles").update({ plan: b.plan, plan_status: b.status === "cancelled" ? "cancelled" : "active", credits_used: 0 }).eq("email", b.email);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
