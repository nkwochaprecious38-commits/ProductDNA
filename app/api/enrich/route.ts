import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { geminiEnrich, rulesEnrich } from "@/lib/enrich";
import { scoreProduct, scoreEnrichedProduct, type Product } from "@/lib/scoring";

const Body = z.object({ ids: z.array(z.string().uuid()).min(1).max(25) });

export async function POST(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Select between 1 and 25 products." }, { status: 400 });

  const { data: rows, error } = await sb.from("pdna_products").select("*").in("id", body.data.ids);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const products = (rows || []) as Product[];
  if (!products.length) return NextResponse.json({ error: "No matching products." }, { status: 404 });

  const { data: left, error: cErr } = await sb.rpc("pdna_consume_credits", { n: products.length });
  if (cErr) return NextResponse.json({ error: "Credit check failed. Has the database schema been installed?" }, { status: 500 });
  if (left === -1) return NextResponse.json({ error: "Not enough credits. Upgrade your plan on the Billing page." }, { status: 402 });

  const key = process.env.GEMINI_API_KEY;
  const results: { id: string; source: string; before: number; after: number; error?: string }[] = [];
  for (const p of products) {
    let enriched; let note: string | undefined;
    try { enriched = key ? await geminiEnrich(p, key) : rulesEnrich(p); }
    catch (e) { enriched = rulesEnrich(p); note = `AI unavailable (${(e as Error).message}); used rules engine`; }
    const before = scoreProduct(p).total;
    const after = scoreEnrichedProduct({ ...p, enriched }).total;
    await sb.from("pdna_products").update({ enriched, score_before: before, score_after: after, updated_at: new Date().toISOString() }).eq("id", p.id!);
    results.push({ id: p.id!, source: enriched.source, before, after, error: note });
  }
  await sb.from("pdna_usage_events").insert({ user_id: user.id, kind: "enrich", credits: products.length, meta: { count: products.length, ai: !!key } });
  return NextResponse.json({ results, creditsLeft: left, aiConfigured: !!key });
}
